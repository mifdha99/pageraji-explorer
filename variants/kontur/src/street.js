import {place,readyAsia} from './asia.js';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mainX, height, groundY, clamp } from './geo';
import { canvasMap, mats } from './kit.js';
import { passingRadio } from './audio.js';
const {PI,sin,cos,hypot}=Math;
const group=(parent,x=0,y=0,z=0)=>{
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
};
const material=(color,roughness=.7,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const glow=color=>new T.MeshBasicMaterial({color});
const mesh=(parent,g,m,x=0,y=0,z=0)=>{
  const part=new T.Mesh(g,m);parent.add(part);part.position.set(x,y,z);
  part.receiveShadow=!m.isMeshBasicMaterial;part.castShadow=part.receiveShadow;
  part.layers.enable(1);return part;
};
function box(p,m,x,y,z,w,h,d,r=.025){
  return mesh(p,new RoundedBoxGeometry(w,h,d,1,r),m,x,y,z);
}
function shadow(p,w,d){
  const blob=mesh(p,new T.PlaneGeometry(w,d),mats.shadow,0,.017,0);
  blob.rotation.x=-PI/2;return blob;
}
function car(root){
  const base=group(root),body=group(base),wheels=[];
  const paint=material(0x648b8c,.28,.31), glass=material(0x233944,.18,.28), trim=material(0x151c20),rubber=material(0x111316,.94);
  const chrome=material(0xd4d8d7,.31,.59), white=glow(0xffebbb),red=glow(0xe42b12);
  // Sample transverse sections with narrower upper shoulders at the roof.
  function shell(rows,mat){
    const pos=[],idx=[],n=24;
    rows.forEach(([z,w,low,top],j)=>{
      for(let i=0;i<n;i++){
        const a=i*PI*2/n,b=Math.sign(sin(a))*Math.abs(sin(a))**.42;
        pos.push(w*(1-.12*Math.max(b,0))*Math.sign(cos(a))*Math.abs(cos(a))**.36,
          (low+top+(top-low)*b)/2,z);
        const k=n*j+i,next=j*n+(i+1)%n;
        if(j)idx.push(k-n,next-n,k,k,next-n,next);
        if(j===0&&i>=2)idx.push(0,i,i-1);
        if(j===rows.length-1&&i>=2)idx.push(j*n,k-1,k);
      }
    });
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
    mat.side=T.DoubleSide;mesh(body,g,mat);
  }
  shell([[-2.04,.65,.37,.81],[-1.99,.753,.31,.96],[-1.73,.82,.28,1.04],[-1.27,.84,.25,1.03],
    [.42,.83,.24,.94],[1.12,.84,.26,.93],[1.74,.804,.27,.84],[1.98,.73,.3,.745],[2.04,.6,.34,.62]],paint);
  shell([[-1.84,.705,.91,1],[-1.34,.745,.91,1.42],[-1.04,.75,.92,1.48],[.17,.738,.89,1.45],
    [.42,.741,.89,1.4],[1.12,.764,.86,.93]],glass);
  shell([[-1.46,.58,1.372,1.405],[-1.14,.655,1.425,1.514],[.19,.65,1.403,1.49],[.46,.595,1.38,1.412]],paint);
  box(body,trim,0,.497,2.008,1.22,.252,.103,.046);
  box(body,chrome,0,.6,2.064,1.13,.019,.012);
  box(body,trim,0,.34,-1.99,1.46,.096,.11);
  for(const z of [-2.063,2.074])box(body,chrome,0,.476,z,.424,.13,.012);
  for(const s of [-1,1]){
    box(body,white,s*.585,.701,1.956,.34,.112,.078,.035).rotation.y=.39*s;
    box(body,red,s*.594,.791,-1.987,.354,.15,.097,.032).rotation.y=-.28*s;
    box(body,glass,s*.849,.965,.759,.229,.11,.164,.052);
    box(body,trim,s*.745,1.165,-.391,.056,.525,.101).rotation.z=.147*s;
    box(body,paint,s*.712,1.196,-1.419,.079,.63,.137).rotation.x=.61;
    box(body,paint,s*.711,1.164,.739,.069,.85,.065).rotation.x=-.95;
    for(const z of [-.94,-.232])box(body,chrome,s*.818,.81,z,.043,.038,.16);
    for(const z of [-1.285,1.27]){
      const axle=group(base,.792*s,.323,z),disk=group(axle);
      const tire=mesh(disk,new T.TorusGeometry(.253,.072,8,26),rubber);
      tire.rotation.y=PI/2;
      mesh(disk,new T.CylinderGeometry(.209,.209,.152,22),trim).rotation.z=PI/2;
      const ring=mesh(disk,new T.TorusGeometry(.183,.013,6,22),chrome,.091*s,0,0);ring.rotation.y=PI/2;
      const spokes=Array.from({length:6},(_,i)=>new T.BoxGeometry(.024,.181,.032)
        .translate(.094*s,.091,0).rotateX(i*PI/3));
      mesh(disk,mergeGeometries(spokes),chrome);
      spokes.forEach(g=>g.dispose());
      wheels.push({axle,disk,z,s});
    }
  }
  const shade=shadow(base,2.72,5.1);
  let offset=0,velocity=0,prev=0;
  return (o,p,cam,dt,c)=>{
    const {x,z,dir}=o,dx=x-p.x,dz=z-p.z,d=hypot(dx,dz);
    const pan=(dx*cam.matrixWorld.elements[0]+dz*cam.matrixWorld.elements[2])/Math.max(.5,d);
    passingRadio(d<28?.93/(1+.06*d*d):0,pan);
    base.visible=d<66&&hypot(cam.position.x-x,cam.position.z-z)>1.21;
    if(!base.visible)return;
    const a=Math.atan2((mainX(z+.75)-mainX(z-.75))*dir,1.5*dir);
    const y=groundY(x,z);
    base.position.set(x,y,z);base.rotation.y=a;
    let avg=0,tilt=0,roll=0;
    for(const w of wheels){
      const X=x+w.s*.765*cos(a)+w.z*sin(a),Z=z+w.z*cos(a)-w.s*.765*sin(a);
      const rise=groundY(X,Z)-y+.0045*sin(o.distance*3.31+w.z);
      w.axle.position.y=.325+rise;
      avg+=rise*.25;tilt+=Math.sign(w.z)*rise/5.1;roll+=w.s*rise/3.06;
      w.disk.rotation.x=o.distance/.325;
    }
    const braking=prev>o.speed+.008||o.speed<.1;
    prev=o.speed;
    const target=avg+.012*sin(o.distance*1.68)*Math.min(1,o.speed/3);
    for(let t=dt;t>0;t-=.01){
      const h=Math.min(.01,t);
      velocity+=((target-offset)*136-velocity*15)*h;
      offset+=velocity*h;
    }
    body.position.y=offset;
    body.rotation.x+=(-tilt+(braking?.029:0)-body.rotation.x)*(1-Math.exp(-dt*9));
    body.rotation.z+=(roll-body.rotation.z)*(1-Math.exp(-dt*7));
    shade.rotation.x=-PI/2-tilt;
    red.color.setRGB(braking?3.4:1.2,.034,.015);
    white.color.setRGB(1.7,1.48,.99).multiplyScalar(.69+c.gold+c.glow);
  };
}
function stall(parent){
  const cx=readyAsia()?2.14:1.695;
  const root=group(parent,cx,groundY(cx,-9.46)+.011,-9.46);
  root.rotation.y=.29;
  const timber=material(0x805336), metal=material(0x98a19e,.4,.39),red=material(0x7d3627);
  const light=glow(0xffbe6b);
  const imported=readyAsia();
  if(imported){
    place('bakso_cart_aluminium',0,.01,0,0,.94,30,root);
    // Furnish the existing simulated stall only during its opening hours.
    const side=group(parent,4.87,groundY(4.87,-7.49)-.012,-7.49);
    side.rotation.y=1.56;
    // Slope across the apron. Fit chair feet separately from the table.
    const seatY=x=>groundY(side.position.x+x*cos(side.rotation.y),side.position.z-x*sin(side.rotation.y))-side.position.y-.012;
    place('wooden_table',0,0,0,0,.76,18,side);
    place('plastic_chair',.79,seatY(.79),0,-1.48,.96,18,side);
    place('plastic_chair',-.79,seatY(-.79),0,1.6,.96,18,side);
    place('fish_sauce',.14,.57,.09,0,.82,18,side);
    place('chili_sauce',.24,.57,.08,0,.94,18,side);
  }
  let label;
  if(!imported){
  for(const x of [-.57,.57]){
    for(const z of [-.27,.27])box(root,timber,x,1.02,z,.047,2.05,.047);
  }
  box(root,red,0,.51,0,1.19,.773,.63);
  box(root,timber,0,.91,0,1.34,.074,.71);
  box(root,red,0,2,0,1.55,.073,1.13).rotation.x=.09;
  const sign=canvasMap(512,116,(c,w,h)=>{
    c.fillStyle='#331f18';c.fillRect(0,0,w,h);
    c.strokeStyle='#ff895a';c.lineWidth=6;c.strokeRect(7,7,w-14,h-14);
    c.font='bold 73px sans-serif';c.textAlign='center';c.fillStyle='#ffda83';c.shadowColor='#fa6824';c.shadowBlur=11;
    c.fillText('BAKSO',256,84);
  });
  label=new T.MeshBasicMaterial({map:sign,side:T.DoubleSide});
  mesh(root,new T.PlaneGeometry(1.33,.301),label,0,1.818,.544);
  box(root,light,0,1.833,.189,1.11,.035,.058);
  mesh(root,new T.CylinderGeometry(.202,.186,.295,20),metal,.306,1.09,0);
  mesh(root,new T.TorusGeometry(.2,.012,6,22),metal,.306,1.242,0).rotation.x=PI/2;
  for(let i=0;i<4;i++)mesh(root,new T.CylinderGeometry(.107,.062,.069,16),metal,-.316,1+i*.046,0);
  }else box(root,light,0,1.51,.06,.7,.024,.034);
  const vapor=canvasMap(64,64,(c)=>{
    const grad=c.createRadialGradient(32,32,0,32,32,32);
    grad.addColorStop(0,'#fffaf2dd');grad.addColorStop(1,'#fffaf200');
    c.fillStyle=grad;c.fillRect(0,0,64,64);
  });
  const steam=Array.from({length:8},()=>mesh(root,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
    side:T.DoubleSide,transparent:true,depthWrite:false,map:vapor,opacity:.15
  })));
  shadow(root,2.1,1.16);
  return (t,c,cam)=>{
    const power=clamp(c.gold+c.glow*2,0,1);
    const pulse=.68+power*(.8+.05*sin(t*2.17));
    light.color.setRGB(1,.59,.32).multiplyScalar(pulse);
    if(label)label.color.setRGB(1,.96,.87).multiplyScalar(pulse);
    steam.forEach((m,i)=>{
      const f=(i/8+t*.59)%1;
      m.position.set(.31+.14*f*sin(7*f+t)+c.wind*f*.31,1.25+.55*f,.066*sin(t*3+f*6));
      m.scale.setScalar(.126+.32*f);
      m.material.opacity=.28*sin(f*PI);m.lookAt(cam.position);
    });
  };
}
function people(parent,model,id){
  const r=model.clone(true),phone=id===1, x=[1.73,2.63,3.38][id],z=[-10.15,-8.71,-7.31][id];
  parent.add(r);r.scale.setScalar([.97,1.025,.935][id]);
  r.position.set(x,groundY(x,z)+.016,z);r.rotation.y=[-3.05,1.02,.91][id];
  const bone=n=>r.getObjectByName(n);
  r.traverse(m=>{
    if(!m.isMesh)return;
    m.layers.enable(1);m.receiveShadow=true;m.castShadow=true;
    if(m.parent.name==='Chest'||(m.parent.name.startsWith('UpperArm')&&m.geometry.attributes.color.getZ(0)>m.geometry.attributes.color.getX(0))){
      m.material=m.material.clone();m.material.color.set([0x9c5542,0x486a75,0xcca758][id]);
    }
  });
  const head=bone('Head'),chest=bone('Chest'),hips=bone('Pelvis');
  const skin=material([0x975d3e,0xb67e56,0xc79470][id]),hair=material(0x221b18);
  head.clear();
  mesh(head,new T.CylinderGeometry(.061,.066,.16,10),skin,0,.042,0);
  mesh(head,new T.SphereGeometry(1,16,12),skin,0,.151,-.009).scale.set(.093,.124,.101);
  mesh(head,new T.SphereGeometry(1,14,10),hair,0,.208,.015).scale.set(.104,.094,.112);
  mesh(head,new T.SphereGeometry(1,10,7),skin,0,.143,-.104).scale.set(.017,.025,.019);
  for(const s of [-1,1])mesh(head,new T.SphereGeometry(1,8,5),hair,.038*s,.164,-.101).scale.set(.013,.004,.004);
  const lips=material(0x8c4739);
  mesh(head,new T.SphereGeometry(1,10,7),lips,0,.112,-.101).scale.set(.024,.005,.006);
  for(const sign of [-1,1]){
    mesh(head,new T.SphereGeometry(1,9,7),skin,.089*sign,.15,.007).scale.set(.019,.032,.021);
    mesh(head,new T.SphereGeometry(1,9,7),hair,.037*sign,.183,-.1).scale.set(.022,.005,.006);
  }
  mesh(head,new T.SphereGeometry(1,12,9),hair,0,.169,.066).scale.set(.09,.101,.065);
  if(id===1){
    const cap=material(0x202e36);
    mesh(head,new T.SphereGeometry(1,14,9),cap,0,.236,-.003).scale.set(.114,.083,.128);
    mesh(head,new T.SphereGeometry(1,13,7),cap,0,.216,-.113).scale.set(.102,.009,.084);
  }
  if(id===2)mesh(head,new T.SphereGeometry(1,12,8),hair,0,.218,.132).scale.set(.058,.068,.064);
  const arm=bone('UpperArmR'),elbow=bone('ForearmR'),other=bone('UpperArmL');
  if(phone){
    box(elbow,hair,0,-.34,0,.076,.148,.014,.007).rotation.x=-1.49;
    box(elbow,glow(0x779dac),0,-.33,.005,.07,.138,.01,.006).rotation.x=-1.49;
  }
  shadow(r,1,.8);
  // A visitor steps up to the cart, waits and turns back. Keep the
  // feet on the apron and remain off both the steps and travel lane.
  const legs=['L','R'].map(side=>[bone('Thigh'+side),bone('Calf'+side),bone('Shoe'+side)]);
  const base=hips.position.y;
  return (t,cam)=>{
    if(id===2){
      const u=t%17;
      const out=clamp(u/3,0,1),back=clamp((u-9)/3,0,1);
      const q=out-back,w=clamp(6*Math.min(q,1-q),0,1);
      const px=3.87-2.07*q,pz=-6.48-1.594*q;
      r.position.set(px,groundY(px,pz)+.014,pz);
      r.rotation.y=.915+PI*clamp((u-7.96)/1.03,0,1)+PI*clamp((u-15.8)/1.15,0,1)-.73*clamp((u-3)/.8,0,1)*(1-clamp((u-7.42)/.54,0,1));
      const phase=q*4*PI;
      hips.position.y=base+.032*w*Math.abs(sin(phase));
      legs.forEach(([leg,calf,shoe],i)=>{
        const a=phase+PI*i;
        leg.rotation.x=w*.46*sin(a);
        calf.rotation.x=-w*.51*Math.max(0,cos(a)*(u>9?-1:1));
        shoe.rotation.x=-leg.rotation.x-calf.rotation.x;
      });
    }
    const near=Math.hypot(r.position.x-cam.position.x,r.position.z-cam.position.z);
    r.visible=near<20&&near>.49;
    if(!r.visible)return;
    const a=t+id*1.4;
    hips.position.x=.019*sin(a);chest.rotation.y=sin(.77*a)*.086;
    head.rotation.x=phone?-.31+.13*sin(a):-.065+.06*sin(a*2.6);
    head.rotation.y=.19*cos(a*.88);
    arm.rotation.x=phone?.28:.12+.125*sin(a*1.82);
    elbow.rotation.x=phone?1.95:.99+.55*sin(a*1.67);
    other.rotation.x=-.17+.1*sin(a);
  };
}
export function street(root,model){
  const auto=car(root),shops=group(root),booth=stall(shops);
  const folk=[0,1,2].map(i=>people(shops,model,i));
  const paper=material(0xb9a27c);
  const litter=Array.from({length:11},()=>mesh(shops,new T.PlaneGeometry(.102,.061,2,1),paper));
  paper.side=T.DoubleSide;
  return (p,cam,t,dt,c,traffic)=>{
    auto(traffic,p,cam,dt,c);
    shops.visible=hypot(p.x-5,p.z+9)<31;
    if(!shops.visible)return;
    const open=c.minute>355&&c.minute<1245&&c.rain<.8;
    shops.visible=open;
    if(!open)return;
    booth(t,c,cam);folk.forEach(fn=>fn(t,cam));
    litter.forEach((m,i)=>{
      const z=-12+i*1.54+.8*sin(i+t*.44);
      const x=mainX(z)+((i%2)?1:-1)*(1.96+c.wind*sin(1.38*t+i)*1.28);
      const flutter=Math.max(0,sin(t*2.44+i*1.263));
      m.position.set(x,groundY(x,z)+.017+c.wind*flutter*.12,z);
      m.rotation.set(-1.56+flutter*.33,i,.48*sin(i+t*1.9));
    });
  };
}
