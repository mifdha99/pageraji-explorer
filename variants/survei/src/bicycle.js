import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const V=(...a)=>new T.Vector3(...a);
const {sin,cos,PI}=Math;
const steel='#b2b8b6', tyre='#191d22', frame='#e9642f', black='#243038', amber='#ffa329';
const up=V(0,1,0);
function assembly(parent){
  const group=new T.Group(),parts=[];
  parent.add(group);
  function put(g,c,at){
    g.clearGroups();
    const a=new Float32Array(g.attributes.position.count*3),tint=new T.Color(c);
    for(let j=0;j<a.length;j+=3)tint.toArray(a,j);
    g.setAttribute('color',new T.BufferAttribute(a,3));
    g.translate(...at);
    parts.push(g);
  }
  function tube(a,b,r,c=frame,n=8){
    const d=V(...b).sub(V(...a)),mid=V(...a).lerp(V(...b),.5);
    const g=new T.CylinderGeometry(r,r,d.length(),n);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize()));
    put(g,c,mid.toArray());
  }
  function torus(r,w,c,at=[0,0,0],seg=36){
    put(new T.TorusGeometry(r,w,7,seg).rotateY(PI/2),c,at);
  }
  function box(at,size,c){put(new T.BoxGeometry(...size),c,at)}
  function finish(){
    const m=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.16}));
    m.receiveShadow=true;group.add(m);
    for(const g of parts)g.dispose();
    return group;
  }
  return {group,tube,torus,box,put,finish};
}
function wheel(parent,z){
  const w=assembly(parent);
  w.torus(.317,.028,tyre);
  w.torus(.289,.014,steel);
  w.torus(.283,.007,black);
  w.tube([-.079,0,0],[.079,0,0],.024,steel);
  w.torus(.071,.006,steel,[-.041,0,0],18);
  for(let i=0;i<22;i++){
    const a=2*PI*i/22;
    w.tube([i%2?.036:-.036,0,0],[0,.286*cos(a),.286*sin(a)],.00165,'#929da4',4);
  }
  for(const s of [-1,1])w.box([0,s*.224,0],[.024,.046,.087],amber);
  const m=w.finish();m.position.set(0,.345,z);return m;
}
export function bicycle(model){
  const vehicle=new T.Group();model.add(vehicle);
  const f=assembly(vehicle),crank=[0,.304,.052],seat=[0,.745,.168],neck=[0,.789,-.397];
  f.tube(crank,[0,.693,-.437],.038);
  f.tube(seat,neck,.026);
  f.tube(crank,seat,.03);
  f.tube(seat,[0,.85,.19],.019,steel);
  f.tube([0,.666,-.438],[0,.85,-.38],.034);
  f.tube([-.07,.304,.052],[.07,.304,.052],.041,black);
  f.torus(.096,.009,black,[.063,.304,.052],26);
  f.torus(.048,.008,steel,[.063,.345,.55],20);
  for(const s of [-1,1]){
    const rear=[s*.062,.345,.55];
    f.tube([s*.037,.304,.052],rear,.016);
    f.tube(seat,rear,.014);
    f.tube([.066,.304+s*.095,.052],[.066,.345+s*.048,.55],.005,black,5);
  }
  f.put(new T.SphereGeometry(1,14,7).scale(.084,.032,.123),tyre,[0,.851,.19]);
  f.box([0,.845,.1],[.074,.038,.133],tyre);
  f.box([0,.795,.223],[.063,.035,.024],'#ea2316');
  f.tube([0,.48,-.122],[0,.587,-.223],.04,'#fff1cd');
  f.finish();
  const fork=assembly(vehicle);
  fork.group.position.z=-.535;
  for(const s of [-1,1]){
    fork.tube([.059*s,.345,0],[.047*s,.676,.095],.018,black);
    fork.tube([.047*s,.676,.095],[0,.691,.1],.019,black);
    fork.tube([0,.98,.065],[.203*s,1.011,.083],.014,steel);
    fork.tube([.194*s,1.01,.083],[.315*s,1.01,.101],.021,tyre);
    fork.tube([.184*s,1.011,.072],[.274*s,.99,.024],.008,black);
  }
  fork.tube([0,.808,.145],[0,.951,.167],.018,steel);
  fork.tube([0,.951,.167],[0,.98,.065],.021,black);
  fork.box([0,.947,.048],[.063,.041,.038],'#fff8d4');
  fork.finish();
  const front=wheel(fork.group,0),rear=wheel(vehicle,.55);
  const pedals=[-1,1].map(s=>{
    const pedal=assembly(vehicle);
    pedal.box([0,0,0],[.112,.024,.088],black);
    pedal.box([0,0,.046],[.079,.012,.005],amber);
    const arm=assembly(vehicle);
    arm.tube([0,0,0],[0,.164,0],.012,steel);
    arm.group.position.set(s*.081,.304,.052);
    return {s,foot:pedal.finish(),lever:arm.finish()};
  });
  const obj=name=>model.getObjectByName(name);
  const hips=obj('Pelvis'),body=obj('Chest'),head=obj('Head');
  const bones=pedals.map(({s})=>['Thigh','Calf','Shoe','UpperArm','Forearm'].map(id=>obj(id+(s<0?'L':'R'))));
  const phaseTarget = new T.Vector3();
  // Inverse kinematics in each limb's sagittal plane.
  function solve(a,b,l,r,down,forward,sign) {
    const bend=sign*Math.acos(T.MathUtils.clamp((down*down+forward*forward-l*l-r*r)/(2*l*r),-1,1));
    const pitch=Math.atan2(forward,down)-Math.atan2(r*sin(bend),l+r*cos(bend));
    a.rotation.set(pitch,0,0); b.rotation.set(bend,0,0);
    return pitch+bend;
  }
  let rest=1;
  function animate(p,dt){
    vehicle.visible=p.riding;
    if(!p.riding){rest=1;return;}
    // Lower one shoe to support the bicycle at rest, then lift it to
    // the pedal as the rider pushes off.
    rest+=((p.speed<.22?1:0)-rest)*(1-Math.exp(-dt*13));
    const theta=p.pedalPhase, power=Math.min(1,p.speed/2.4);
    const sway=.012*power*sin(theta);
    front.rotation.x=rear.rotation.x=-p.odometer/.345;
    fork.group.rotation.y=-p.steering*.41;
    hips.position.set(sway-.024*rest,.955+.006*power*cos(theta*2)-.079*rest,.177-.069*rest);
    hips.rotation.set(0,0,sway*1.2);
    const tilt=-.5-.11*power;
    body.rotation.set(tilt,sway*1.8,-sway*1.8);
    head.rotation.set(-tilt*.92,-p.steering*.28,sway);
    for(let i=0;i<2;i++){
      const {s,foot,lever}=pedals[i];
      const [thigh,shin,shoe,arm,forearm]=bones[i];
      const q=theta+(s===1?0:PI);
      lever.rotation.x=-q;
      foot.position.set(.114*s,.304+.164*cos(q),.052-.164*sin(q));
      const support=i===0?rest:0;
      const down=hips.position.y-.008-T.MathUtils.lerp(foot.position.y+.126,.113,support);
      const reach=T.MathUtils.lerp(hips.position.z-foot.position.z-.081,.061,support);
      const heel=solve(thigh,shin,.39,.377,down,reach,-1);
      thigh.rotation.z=(.034+.147*support)*s;
      shoe.rotation.set(-heel,0,-thigh.rotation.z);
      // Grip centres follow the steering column; convert into chest space.
      phaseTarget.set(.254*s,1.01,.092).applyQuaternion(fork.group.quaternion)
        .add(fork.group.position).sub(hips.position).applyAxisAngle(V(0,0,1),-hips.rotation.z)
        .sub(body.position).applyAxisAngle(V(1,0,0),-tilt).sub(arm.position);
      solve(arm,forearm,.288,.308,-phaseTarget.y,-phaseTarget.z,1);
      arm.rotation.z=s*.088;
    }
  }
  return {animate,vehicle};
}
