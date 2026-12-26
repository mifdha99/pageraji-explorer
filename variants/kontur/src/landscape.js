// Renderable and editable geometry shared by the web player and Blender.
// Batches are authored relative to local anchors. The track, boulders, width,
// vegetation and bridge are illustrative and excluded from survey geometry.
import * as T from 'three';
import {altitude,clamp,lerp,waterY,riverX,riverTrail,ridgeX,bankY,width,elevation,makeTrail} from './paths.js';
import {skyline} from './ridge.js';
import region from './horizon.json';
const {cos,sin,hypot,PI}=Math, tau=2*PI;
const color=(s,k=1)=>new T.Color(s).multiplyScalar(k).toArray();
const add=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k);
const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
export function landscape(river,joined=false){
 const trail=makeTrail(river),all=new Map(),out=[];
 let seed=river?5214:2629;
 const rand=(a=0,b=1)=>a+(b-a)*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function batch(name,part){
  const key=name+part;
  if(!all.has(key))all.set(key,{name,part,p:[],c:[],u:[],ix:[]});
  return all.get(key);
 }
 function pt(b,p,c,u,v){
  b.p.push(...p);b.c.push(...c);b.u.push(u,v);return b.p.length/3-1;
 }
 function quad(b,a,d,e,f,c,uv=[0,0,1,1],top=c){
  const [u,v,U,V]=uv,k=pt(b,a,c,u,v);
  pt(b,d,c,U,v);pt(b,e,top,U,V);pt(b,f,top,u,V);
  b.ix.push(k,k+1,k+2,k,k+2,k+3);
 }
 function grid(b,us,vs,fn){
  for(let j=0;j<vs.length;j++)for(let i=0;i<us.length;i++){
   const a=fn(us[i],vs[j],i,j),k=pt(b,...a),w=us.length;
   if(i*j)b.ix.push(k-w-1,k-1,k,k-w-1,k,k-w);
  }
 }
 const range=(start,end,n)=>Array.from({length:n+1},(_,i)=>lerp(start,end,i/n));
 function rod(a,b,r,s,c,mat='palm'){
  const v=new T.Vector3(...b).sub(new T.Vector3(...a)),l=v.length();v.normalize();
  const u=new T.Vector3(0,0,1);if(Math.abs(v.z)>.9)u.set(1,0,0);
  u.cross(v).normalize();const w=v.clone().cross(u);
  function ring(t){return u.clone().multiplyScalar(cos(t)).addScaledVector(w,sin(t)).toArray()}
  const group=batch(mat,'Struktur');
  for(let i=0;i<7;i++){
   const m=ring(i*tau/7),n=ring((i+1)*tau/7);
   quad(group,add(a,m,r),add(a,n,r),add(b,n,s),add(b,m,s),c,[i/7,0,(i+1)/7,l*.5]);
  }
 }
 function stone(x,y,z,r,h,wet=false,near=false){
  const b=batch('lava',wet?'Bongkah':'Andesit');
  const a=rand(0,tau),e=rand(.55,1.12),n=near?14:r>.54?9:5,m=near?8:r>.54?6:3;
  const s=rand(.42,1.29),tint=color(river?'#928e88':'#8d8383',s),cx=rand(-.27,.27);
  const phi=range(0,1,m),dist=range(0,tau,n);
  grid(b,dist,phi,(q,v)=>{
    const k=.9+.095*sin(3*q+a)+.102*cos(2*q-3*v+a)+.05*sin(5*q+v*2);
    const rad=Math.pow(Math.max(0,sin(v*PI)),.41+.2*cos(a))*r*k;
    const u=cos(q)*rad+cx*r*v,w=sin(q)*rad*e;
    const Y=y+h*(-cos(PI*v)+.18*sin(q*2+a)*sin(v*PI)+.085*cos(q*4-a)*sin(v*PI)+.17*cx);
    const dark=wet?lerp(.31,1,clamp((Y-waterY(z)-.1)/.24,0,1)):.62+.44*v;
    return [[x+u*cos(a)-w*sin(a),Y,z+u*sin(a)+w*cos(a)],tint.map(t=>t*dark*k),q*r*.36,v*h*.83];
  });
  if(wet&&r>.56){
   const b=batch('froth','Buih');
   grid(b,range(0,tau,16),[.58,1,1.23],(q,v)=>{
     const R=r*v*(.95+.136*cos(3*q+a)),X=x+cos(q)*R,Z=z+sin(q)*R*e+.26*r;
     return [[X,waterY(Z)+.049,Z],color('#def5ee',v===1?.94:.055),q*r,v];
   });
  }
 }
 function sprig(x,y,z,h,cell,w=h,dim=1,rot=rand(0,PI)){
  const b=batch('fronds',h>3?'Tajuk':'Semak');
  if(!river&&cell<4)cell=cell===2?1:2;
  if(!river)w=Math.min(w,Math.max(1,Math.abs(x-ridgeX(z))*1.25-1.36));
  // 'tajuk' is the 2×2 atlas. Frame the entire crown without a seam.
  const tile=cell>=4?3:cell===0&&river?0:1;
  const u=tile%2*.5,v=tile<2?.5:0;
  for(let j=0;j<2;j++){
   const a=rot+PI*j/2,X=w*.5*cos(a),Z=w*.5*sin(a);
   quad(b,[x-X,y,z-Z],[x+X,y,z+Z],[x+X,y+h,z+Z],[x-X,y+h,z-Z],
     color('#cacfc3',dim*.64),[u+.003,v+.005,u+.494,v+.495],color('#fffef8',dim*1.13));
  }
 }
 function grass(x,y,z,h,dry){
  const b=batch('leaf','Rumpun'),c=dry?'#c8a169':'#8fa345';
  for(let i=0;i<7;i++){
   const a=rand(0,tau),dx=cos(a),dz=sin(a),w=h*.036,r=h*rand(.25,.87);
   const X=x+.19*h*dx,Z=z+.19*h*dz;
   const k=pt(b,[X+w*dz,y,Z-w*dx],color('#453d24'),0,0);
   pt(b,[X-w*dz,y,Z+w*dx],color('#51442d'),0,1);
   pt(b,[X+r*dx,y+h*rand(.45,1.23),Z+r*dz],color(c,rand(.78,1.42)),1,1);
   b.ix.push(k,k+1,k+2);
  }
 }
 const terrain=batch('upland','Lereng'),soil=batch('earth','Jalur');
 if(river){
  // The banks follow the OSM centre line. The first trail section runs
  // along the wooden deck, then descends to the western bank.
  grid(batch('current','Arus'),range(-1,1,38),range(-392,186,289),(u,z)=>{
   const x=riverX(z)+u*(width(z)+.84);
   return [[x,waterY(z),z],color('#377572',1+.44*u*u+.12*cos(z*.5+u*4)),x,z];
  });
  for(const side of [-1,1]){
   grid(terrain,range(-1.1,76,54),range(-392,186,395),(g,z)=>{
    const x=riverX(z)+side*(width(z)+g),y=bankY(x,z);
    return [[x,y,z],color(g<2?'#95867a':'#80a443',rand(.53,1.12)),x/4,z/4];
   });
   for(let j=0;j<760;j++){
    const z=rand(-350,130),off=rand(1,42),x=riverX(z)+side*(width(z)+off);
    if(Math.abs(x-riverTrail(z))<2.15||Math.abs(z)<2.4)continue;
    if(joined&&side<0&&(z<-220&&z>-321 || x<-22&&Math.abs(z)<6))continue;
    const y=bankY(x,z),type=rand();
    if(off<5||type<.26){sprig(x,y-.21,z,rand(.93,3.1),rand()>.16?5:6);continue}
    const h=rand(5.7,14.6)*Math.min(1,.44+off/14);
    const nearPath=Math.abs(x-riverTrail(z))<8.4;
    sprig(x,y-.57,z,h,nearPath?2:[0,1,2,2,3][j%5],Math.min(h*rand(.66,1),1.45*Math.abs(x-riverTrail(z))-1.8),rand(.63,.98));
    if(j%2===0)rod([x,y-.3,z],[x+.067,y+h*.58,z],.12,.06,color('#957452'));
   }
   for(let i=0;i<790;i++){
    const z=rand(-272,97),x=riverX(z)+side*(width(z)+rand(-.12,2.11));
    if(Math.abs(x-riverTrail(z))>1.42)grass(x,bankY(x,z)-.06,z,rand(.22,.84),false);
   }
  }
  // Varied split leaves near the walkable bank, plus a fan of palm fronds.
  for(const [z,s,h] of [[-9,-1,10],[-22,1,11.3],[-46,-1,13.5],[-37,1,9.6],[-74,-1,11],[-109,1,13],[-135,-1,11],[-165,1,12],[-204,-1,13]]){
   const x=riverX(z)+s*(width(z)+2.15),y=bankY(x,z),tip=[x-1.26*s,y+h,z+.5];
   rod([x,y-.4,z],tip,.192,.087,color('#fff0c9'));
   const b=batch('leaf','Palem');
   for(let k=0;k<18;k++){
    const a=k*2.4,r=rand(2.1,4.35),c=color(k>14?'#97864e':'#729331',rand(.63,1.28));
    const P=t=>add(tip,[r*t*cos(a),r*t*(1.7-k/18)-r*t*t*1.15,r*t*sin(a)]);
    for(let j=0;j<16;j++){
     const p=P(j/16),q=P((j+1)/16);
     for(const dir of [-1,1]){
      const W=(.12+.6*sin(PI*j/16))*dir,d=[-W*sin(a)+.35*cos(a),-.36*Math.abs(W),W*cos(a)+.35*sin(a)];
      quad(b,p,q,add(q,d,.88),add(p,d),c,[0,0,1,1],c.map(v=>v*.6));
     }
    }
   }
  }
  for(let i=0;i<440;i++){
   const z=rand(-316,98),k=rand(-.99,.99),x=riverX(z)+k*width(z),r=rand(.38,2.23);
   if(Math.abs(z)<4||Math.abs(x-riverTrail(z))<r+1.1)continue;
   stone(x,waterY(z)-r*.14,z,r,r*rand(.51,1.05),true,r>1.26);
  }
  for(const [x,z,r] of [[-5,-10,3],[7,-15,2.7],[1,-22,2.55],[-9,-29,2.1],[8,-45,3.1],[-6,-74,3.9],[4,-91,3.2],[-10,-115,3.1],[1,-163,3.9]]){
   stone(riverX(z)+x,waterY(z)-.31,z,r,.76*r,true,true);
  }
  const plank=batch('palm','Jembatan');
  for(let j=-90;j<91;j++){
   const a=j*.271;
   quad(plank,[a,2.85,1.46],[a+.268,2.85,1.46],[a+.268,2.85,-1.46],[a,2.85,-1.46],color('#dfbd95',rand(.55,1.36)),[0,0,.74,2.5]);
  }
  for(const s of [-1,1]){
   const wood=color('#e3c291');
   for(let x=-24;x<=24;x+=3)if(!(s<0&&x>=-21&&x<=-18)){
    rod([x,2.51,s*1.32],[x,3.86,s*1.32],.086,.077,wood);
    if(x%12===0)rod([x,-.7,s*1.21],[x,2.85,s*1.21],.23,.19,wood);
   }
   for(const y of [2.74,3.28,3.80]){
    const r=y<3?.165:y<3.4?.031:.067;
    rod([s<0&&y>3?-20.84:-24,y,s*1.32],[24,y,s*1.32],r,r,wood);
    if(s<0&&y>3)rod([-24,y,-1.32],[-23.74,y,-1.32],r,r,wood);
   }
  }
  grid(soil,[-1.15,0,1.15],range(-1.29,-12.6,36),(u,z)=>{
   const x=riverTrail(z)+u,y=lerp(2.85,bankY(riverTrail(z),z),clamp(-z/12,0,1));
   return [[x,y+.072,z],color('#e0bb8a'),u/2,z/3];
  });
  for(let i=0;i<2;i++)for(const y of [.09,.87]){
   const s=i?1:-1;
   for(let j=1;j<=11;j++){
    const p=z=>[riverTrail(-z)+s*1.14,lerp(2.85,bankY(riverTrail(-z),-z),z/12)+y,-z];
    rod(p(j),p(j+1),.062,.061,color('#f1c59d'));
    if(j%3===1&&y<.15)rod(p(j),add(p(j),[0,.83,0]),.069,.064,color('#f2cca4'));
   }
  }
  if(!joined)out.push({name:'skyline',part:'Slamet',g:skyline(true).geometry});
 }else{
  const offsets=[...range(-540,-16,66),...range(-15,-3,12),...range(-2.5,2.5,10),...range(3,15,12),...range(16,540,66)];
  const rows=[...range(-420,-6,70),...range(-5,358,484),...range(360,420,12)];
  grid(terrain,offsets,rows,(a,z)=>{
   const x=ridgeX(z)+a,y=elevation(x,z),h=altitude(x,z);
   const d=clamp((Math.abs(a)-1.24)/1.53,0,1);
   const rock=clamp((h-2630+71*cos(.2*x)+48*sin(.25*z))/428,0,1);
   const c=mix(color('#84a053'),color('#98827c'),rock);
   const noise=rand(-.14,.16)+.1*sin(x*2+z*3);
   return [[x,y+noise*d,z],c.map(t=>t*(1+noise*1.9)),x/4.25,z/4.25];
  });
  if(!joined){
  const {half:n,heights:h,step}=region.overview;
  grid(batch('hills','Punggung'),range(-n,n,2*n),range(-n,n,2*n),(i,j)=>{
   const x=i*step/10,z=j*step/10,el=h[Math.round((j+n)*(2*n+1)+i+n)];
   return [[x,(el-1750)/11.6-9,z],color(el>2860?'#786863':'#42604b',rand(.85,1.14)),i,j];
  });
  // Lower distant skyline provides a continuous horizon below the mist.
  grid(batch('hills','Lembah'),range(0,tau,154),[-1,0,1],(a,k)=>{
   const r=941-60*k;
   return [[sin(a)*r,k===-1?-375:-48+68*k+20*sin(4*a)+5*cos(14*a),cos(a)*r],color('#638477'),a,k];
  });
  }
  for(let i=0;i<1850;i++){
   const z=rand(-51,381),offset=rand(1.8,76)*(i%2?1:-1),x=ridgeX(z)+offset;
   const el=altitude(x,z),y=elevation(x,z);if((z<13&&z>-7&&Math.abs(x)<10)||(joined&&z>347&&Math.abs(offset)<26))continue;
   if(el<2670&&Math.abs(offset)>3&&i%2===0){
    const h=rand(2.4,9.3)*clamp((2830-el)/600,.45,1);
    sprig(x,y-.58,z,h,i%3?2:1,h*1.04,rand(.54,.91));
   }else if(el<3050&&i%3!==1){
    const h=rand(.69,3.55)*clamp((3350-el)/622,.49,1);
    sprig(x,y-.17,z,h,5,h*1.55,rand(.48,.91));
   }else{
    const r=Math.min(rand(.28,2.61),Math.abs(offset)-1.47);
    stone(x,y-r*.27,z,r,r*rand(.52,1.05));
   }
  }
  for(let j=0;j<3200;j++){
   const z=rand(-3,358),x=ridgeX(z)+(j%2?1:-1)*rand(1.22,7.4),y=elevation(x,z);
   if(z>98&&rand()>.08)grass(x,y-.092,z,rand(.23,.85),z<175);
   else{const r=rand(.078,.45);stone(x,y,z,r,r*.63)}
  }
  // Marker poles are fictional. No coordinates or route guidance are inferred.
  for(const t of trail.steps){
   const p=trail.at(t*trail.len),a=t===1?[-4.35,elevation(-4.35,7.7)-.3,7.7]:[p.x-1.32,p.y-.4,p.z];
   rod(a,add(a,[0,t===1?5.85:2.21,0]),.06,.052,color('#bfb39b'));
   if(t===1){
    for(let j=0;j<2;j++){
     const b=batch('flag','Merah Putih');
     grid(b,range(0,1,22),[0,1],(u,v)=>[[a[0]-2.34*u,a[1]+5.79-.74*(j+1-v)-.17*u,a[2]+.32*sin(u*8)*u],color(j?'#f9f5ed':'#dc1920'),u,v]);
    }
   }else{
    for(let j=0;j<3;j++)rod(add(a,[0,1.52+j*.2,0]),add(a,[0,1.72+j*.2,0]),.073,.073,color(j%2?'#ffffff':'#d4602b'),'solid');
   }
  }
 }
 const start=river?-11.8:352,end=river?-245:-1;
 grid(soil,[-1,-.86,-.32,.31,.78,1],range(start,end,Math.ceil((start-end)*2)),(u,z)=>{
  const X=river?riverTrail(z):ridgeX(z),w=river?1.11:.84+.1*sin(z*.29),x=X+u*(w+.064*sin(z*1.7)+.061*cos(z*.51));
  const y=(river?bankY(x,z):elevation(x,z))+.082+(river?0:.014*sin(z*1.08));
  return [[x,y,z],color(river?'#be9e76':z>93?'#d5b48b':'#9d948b',(.93+.28*cos(4*u))*rand(.84,1.25)),u*.4,z/3];
 });
 for(let j=0;j<1550;j++){
  const z=rand(end,river?-13:start),u=rand(-.98,.98),x=(river?riverTrail(z):ridgeX(z))+u;
  const y=river?bankY(riverTrail(z),z):elevation(x,z);
  const r=rand(.024,.091);stone(x,y+.065,z,r,r*.53);
 }
 for(const {name,part,p,c,u,ix} of all.values()){
  const g=new T.BufferGeometry();
  for(const [key,array,size] of [['position',p,3],['color',c,3],['uv',u,2]])g.setAttribute(key,new T.Float32BufferAttribute(array,size));
  g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
  out.push({name,part,g});
 }
 return {out,trail};
}
