import {street} from "./street.js";
import {passingRadio} from "./audio.js";
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {groundY,mainX,westZ,obstacle,clamp} from './geo';
import {mats} from './kit.js';
import {effects} from './optics.js';
import {newRider,approach} from './junction';
import {traffic,advanceTraffic} from './flow';
import {passing} from './audio.js';

const {PI,sin,cos,atan2,hypot}=Math;
const V=(...p)=>new T.Vector3(...p);
const axis=V(0,1,0);
function group(parent,x=0,y=0,z=0){
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
}
// Each rigid assembly is drawn in one call. Its pieces use actual 3-D
// elliptical cross-sections, so the silhouette holds up from the side.
function shape(parent){
  const pieces=[];
  const add=(g,c,x,y,z)=>{
    const a=new Float32Array(g.attributes.position.count*3),tone=new T.Color(c);
    for(let i=0;i<a.length;i+=3)tone.toArray(a,i);
    g.setAttribute('color',new T.BufferAttribute(a,3));g.clearGroups();
    pieces.push(g.translate(x,y,z));
  };
  const oval=(c,x,y,z,w,h,d,a=0,n=10)=>add(new T.SphereGeometry(1,n,Math.max(5,n/2|0)).scale(w,h,d).rotateX(a),c,x,y,z);
  const rod=(c,a,b,r,q=r,steps=7)=>{
    const dir=V(...b).sub(V(...a));
    const g=new T.CylinderGeometry(q,r,dir.length(),steps);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(axis,dir.normalize()));
    add(g,c,...V(...a).lerp(V(...b),.5).toArray());
  };
  const done=()=>{
    const m=new T.Mesh(mergeGeometries(pieces),new T.MeshLambertMaterial({vertexColors:true}));
    m.name='life';m.receiveShadow=true;parent.add(m);
    pieces.forEach(g=>g.dispose());return m;
  };
  return {oval,rod,add,done};
}
function contact(parent,w,d){
  const m=new T.Mesh(new T.PlaneGeometry(w,d),mats.shadow);
  m.rotation.x=-PI/2;m.position.y=.016;parent.add(m);
}
function scooter(parent,id){
  const root=group(parent),body=group(root);
  const rubber='#1d2022',dark='#292c2d',steel='#b9bab7',metal='#5e6066';
  const colour=['#9e3926','#32464c','#dfd8c6','#404447'][id%4];
  const jacket=['#8b6744','#335657','#5a6578','#6d4741'][id%4];
  const wheels=[];
  for(const z of [-.61,.608]){
    const w=group(body,0,.295,z),g=shape(w);
    for(const [r,d,c] of [[.242,.053,rubber],[.188,.021,steel],[.112,.012,metal]]){
      g.add(new T.TorusGeometry(r,d,7,28).rotateY(PI/2),c,0,0,0);
    }
    for(let i=0;i<7;i++){
      const a=i*PI*2/7;
      g.rod(metal,[0,0,0],[0,.185*sin(a),.185*cos(a)],.019,.008,5);
    }
    g.rod(metal,[-.095,0,0],[.095,0,0],.054);
    g.done();wheels.push(w);
  }
  const {rod,oval,done}=shape(body);
  oval(colour,0,.62,-.403,.202,.171,.534,-.19,16);
  oval(rubber,0,.765,-.359,.194,.077,.449,-.11,14);
  oval(dark,0,.335,-.255,.149,.153,.28,.04);
  oval(dark,0,.321,.164,.21,.059,.31);
  oval(colour,0,.644,.421,.225,.365,.113,.31,14);
  oval(colour,0,.601,.617,.102,.053,.242,.085);
  oval(colour,0,1.002,.51,.215,.116,.157,.13,14);
  oval('#fdf4d7',0,1.006,.633,.14,.073,.05);
  oval('#e74927',0,.723,-.886,.122,.055,.042);
  rod(metal,[0,.74,.47],[0,1,.439],.044);
  rod(metal,[-.39,.974,.329],[.39,.974,.329],.022);
  rod(metal,[.144,.21,-.787],[.145,.25,-.166],.063);
  // Rider sitting over the middle of the saddle with a closed helmet.
  oval('#313436',0,.861,-.18,.19,.134,.18);
  oval(jacket,0,1.142,-.12,.237,.33,.167,.17,14);
  oval('#383c40',0,1.348,-.076,.188,.079,.138);
  oval(id%3===1?'#c7c4ad':'#292e36',0,1.535,-.031,.154,.18,.163,-.08,16);
  oval('#203038',0,1.544,.055,.15,.099,.101);
  oval('#414348',0,1.434,.05,.125,.056,.093);
  for(const s of [-1,1]){
    rod(metal,[.083*s,.295,.608],[s*.061,.843,.414],.023);
    rod(metal,[.094*s,.295,-.61],[.09*s,.345,-.17],.022);
    rod(steel,[.265*s,.96,.367],[.345*s,1.206,.343],.008);
    oval(dark,.346*s,1.202,.34,.083,.042,.019);
    const hip=[.121*s,.843,-.168],knee=[.181*s,.713,.206],shoe=[.161*s,.444,.097];
    rod('#344052',hip,knee,.104,.081);oval('#344052',...knee,.082,.084,.08);
    rod('#324055',knee,shoe,.078,.057);
    oval('#29262b',s*.162,.402,.157,.069,.044,.127);
    const shoulder=[s*.191,1.306,-.079],elbow=[s*.28,1.036,.046],hand=[s*.313,.99,.322];
    oval(jacket,...shoulder,.08,.08,.08);rod(jacket,shoulder,elbow,.079,.061);
    oval(jacket,...elbow,.06,.062,.068);rod(jacket,elbow,hand,.062,.042);
    oval(dark,...hand,.049,.045,.061);
  }
  done();
  const lamp=new T.Mesh(new T.SphereGeometry(1,10,6),new T.MeshBasicMaterial({color:'#fff4be'}));
  lamp.scale.set(.114,.059,.036);lamp.position.set(0,1.01,.662);body.add(lamp);
  contact(root,1.05,2.82);
  const beam=new T.Mesh(new T.PlaneGeometry(3.18,6.9),mats.pools.clone());
  beam.name='pools';
  beam.material.color.setRGB(1,.99,.82);
  beam.rotation.x=-PI/2;beam.position.set(0,.023,3.18);root.add(beam);
  return {root,body,wheels,lamp,beam};
}
function hen(parent,id){
  const root=group(parent),bird=group(root,0,.201,0),face=group(bird,0,.082,.122);
  const colour=['#995226','#e6cd9c','#553b30','#b87539'][id%4];
  const base=shape(bird),creast=shape(face);
  base.oval(colour,0,0,0,.109,.116,.176,.11,12);
  for(const s of [-1,1]){
    base.oval(id%2?'#ae703c':'#6b4229',s*.078,0,-.027,.043,.083,.141,.17);
    for(let i=0;i<3;i++)base.oval(i%2?'#293a36':'#392820',(.026+i*.009)*s,.078+i*.019,-.159,.023,.029,.118,.53+.27*i);
    creast.oval('#2f241f',s*.042,.071,.049,.008,.008,.009);
  }
  creast.oval(colour,0,.02,.014,.055,.105,.056,.3);
  creast.oval(colour,0,.071,.036,.047,.051,.052);
  creast.rod('#dba343',[0,.063,.067],[0,.052,.129],.022,.002);
  creast.oval('#b43220',0,.12,.033,.012,.025,.039);
  creast.oval('#aa241a',0,.032,.077,.013,.025,.011);
  base.done();creast.done();
  const feet=[-1,1].map(s=>{
    const leg=group(root,s*.043,.144,0),g=shape(leg);
    g.rod('#b68241',[0,0,0],[0,-.129,.004],.01,.007);
    for(const a of [-1,1])g.rod('#b98241',[0,-.129,.004],[.021*a,-.133,.054],.006,.002);
    g.done();return leg;
  });
  contact(root,.42,.58);
  return {root,bird,face,feet};
}
function swift(parent){
  const obj=group(parent),g=shape(obj);
  g.oval('#2b3332',0,0,0,.032,.031,.136);
  g.done();
  const wings=[-1,1].map(s=>{
    const wing=group(obj),w=shape(wing);
    w.rod('#29312e',[0,0,.031],[s*.12,.03,0],.031,.021,4);
    w.rod('#29312e',[s*.12,.03,0],[s*.247,0,-.102],.024,.001,4);
    w.done();return wing;
  });
  return {obj,wings};
}
export function village(scene,model){
  const root=group(scene),fleet=traffic(),motos=Array.from({length:4},(_,i)=>scooter(root,i));
  const entering=scooter(root,5),rider=newRider();
  const hens=[[-3.22,1],[-6.27,1],[-2.15,-1],[-19,1],[.32,-1],[-.48,-1],[-42,-1],[-63,1]].map(([x,s],i)=>{
    const b=hen(root,i);
    if(i%3===1)b.root.scale.setScalar(.73);
    return {...b,x,z:i===4||i===5?-8.31:westZ(x)+s*1.02,phase:3*i};
  });
  const flock=Array.from({length:6},()=>swift(root));
  const glow=new T.MeshBasicMaterial({color:0xffef98});
  const fireflies=Array.from({length:29},(_,i)=>{
    const m=new T.Mesh(new T.SphereGeometry(.013,5,4),glow);
    root.add(m);const x=-27+35*Math.abs(sin(i*8.1)),z=westZ(x)+(i%2?1:-1)*(2.8+1.3*sin(i));
    return {m,x,z,y:groundY(x,z)+1.41+sin(i*.78)*.75};
  });
  const roadside=street(root,model);
  let clock=0,wasPlaying=false;
  return (player,camera,dt,c,study,simulate=false)=>{
    const active=(simulate||player.cinema||effects.life)&&!study;
    root.visible=active;
    if(!active){passing(0,0,0);passingRadio(0,0);return;}
    clock+=dt;const t=clock;
    if(player.cinema&&!wasPlaying){clock=0;fleet.splice(0,fleet.length,...traffic());fleet[3].z=-34;fleet[3].speed=fleet[3].desired=5.88;}
    wasPlaying=player.cinema;
    const q=approach(rider,dt,player,fleet,c.rain);
    const distance=hypot(q.x-player.x,q.z-player.z);
    entering.root.visible=distance<68 && hypot(q.x-camera.position.x,q.z-camera.position.z)>1;
    if(entering.root.visible){
      entering.root.position.set(q.x,q.y+.01,q.z);
      entering.root.rotation.set(q.pitch,q.yaw,0,'YXZ');
      entering.body.rotation.z=rider.m>0&&rider.m<5.96?.084*sin(rider.m/5.96*PI)*Math.min(1,rider.speed*.45):0;
      entering.wheels.forEach(w=>w.rotation.x=rider.travel/.295);
      entering.lamp.material.color.setRGB(1,.88,.61).multiplyScalar(.86+c.glow*2.3);
      entering.beam.visible=c.glow>.04;entering.beam.material.opacity=c.glow*.61;
    }
    advanceTraffic(fleet,dt,player.x,player.z,c.rain,rider.m>2?q:undefined);
    player.autoX=fleet[3].x;player.autoZ=fleet[3].z;
    roadside(player,camera,t,dt,c,fleet[3]);
    let n=0,closest=45,pan=0,speed=0;
    for(const car of fleet){
      if(car===fleet[3])continue;
      const {x,z,dir}=car,dx=x-player.x,dz=z-player.z,dist=hypot(dx,dz);
      if(dist>88||n>=motos.length)continue;
      const {root:m,body,wheels,lamp,beam}=motos[n++];
      const angle=atan2((mainX(z+.7)-mainX(z-.7))*dir,1.4*dir);
      const dy=groundY(x+.6*sin(angle),z+.6*cos(angle))-groundY(x-.6*sin(angle),z-.6*cos(angle));
      // Hide at the lens instead of filling it with the back of a helmet.
      m.visible=hypot(camera.position.x-x,camera.position.z-z)>.92;
      m.position.set(x,groundY(x,z)+.009,z);
      m.rotation.set(-atan2(dy,1.2),angle,0,'YXZ');
      body.rotation.z=.014*sin(2.2*t+dir);
      lamp.material.color.setRGB(1,.88,.61).multiplyScalar(.85+c.glow*2.5);
      beam.visible=c.glow>.04;beam.material.opacity=c.glow*.65;
      wheels.forEach(w=>w.rotation.x=car.distance/.295);
      if(dist<closest){closest=dist;pan=(dx*camera.matrixWorld.elements[0]+dz*camera.matrixWorld.elements[2])/Math.max(1,dist);speed=car.speed;}
    }
    for(;n<motos.length;n++)motos[n].root.visible=false;
    if(distance<closest){
      closest=distance;speed=rider.speed;
      pan=((q.x-player.x)*camera.matrixWorld.elements[0]+(q.z-player.z)*camera.matrixWorld.elements[2])/Math.max(1,distance);
    }
    passing(closest>=45?0:1/(1+.105*closest*closest),pan,speed);
    hens.forEach(({root:m,bird,face,feet,x,z,phase},i)=>{
      const u=t*.68+phase,hop=cos(u),step=t*11+phase;
      const dx=x-player.x,dz=z-player.z,r=hypot(dx,dz);
      m.visible=r<31&&c.day>.18&&c.rain<.58;
      if(!m.visible)return;
      const flee=clamp(2.32-r,0,1);
      let X=x+.72*sin(u)+flee*dx/(r+.25),Z=z+.19*sin(2*u)+flee*dz/(r+.25);
      if(obstacle(X,Z,.095)){X=x;Z=z;}
      m.position.set(X,groundY(X,Z),Z);
      const a=atan2(.72*hop,.38*cos(u*2));
      m.rotation.y+=atan2(sin(a-m.rotation.y),cos(a-m.rotation.y))*(1-Math.exp(-dt*7));
      const peck=Math.max(0,1-Math.abs(hop)*2.8)*(.5+.5*cos(13*t));
      bird.rotation.x=peck*1.03+.04*sin(step);
      bird.position.y=.201+.009*Math.abs(sin(step)*hop);
      face.rotation.x=.82*peck+.1*sin(step);
      feet.forEach((l,j)=>l.rotation.x=(j?1:-1)*.5*sin(step)*Math.abs(hop));
    });
    flock.forEach(({obj,wings},i)=>{
      const q=.34*t+i*.19;
      const x=9+22*sin(q)+i*1.3,z=-7+23*cos(q)-i*1.9;
      obj.visible=c.day>.32&&c.rain<.45&&hypot(x-player.x,z-player.z)<75;
      const lift=clamp((clock-1.38-i*.102)/6,0,1),fly=lift*lift*(3-2*lift);
      const bx=6.78-.244*i,bz=-5.3-.32*i;
      const up=groundY(bx,bz)+.141;
      obj.position.set(bx+(x-bx)*fly,up+(12.3+.58*i+1.3*sin(q*3.1)-up)*lift,bz+(z-bz)*fly);
      obj.rotation.set(-.13*cos(3.1*q),q+PI/2,.21*sin(q*2),'YXZ');
      wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*(.13+.82*cos(t*39+i)*Math.max(0,sin(t*2.9+i))));
    });
    fireflies.forEach(({m,x,y,z},i)=>{
      const pulse=sin(t*2.61+i*3.64);
      m.visible=c.night>.28&&c.rain<.27&&pulse>.02;
      if(!m.visible)return;
      m.position.set(x+sin(t*.66+i),y+.3*sin(t*.93+i),z+.6*cos(t*.45+i));m.scale.setScalar(pulse);
    });
  };
}
