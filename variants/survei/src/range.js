// World-space geometry used by the renderer, the map and the Blender exporter.
import * as T from 'three';
import {landscape} from './landscape.js';
import {river,peak,ease,approach,ascent,field,segmentsOut} from './trek.js';
import {riverX,bankY,width,elevation,ridgeX} from './paths.js';
const {abs,cos,sin,hypot}=Math;
function finish(g){
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
function buffer(){
 const p=[],uv=[],c=[],indices=[];
 function add(x,y,z,color,u,v){
  p.push(x,y,z);c.push(...color);uv.push(u,v);return p.length/3-1;
 }
 function face(a,b,d,e){indices.push(a,b,d,a,d,e)}
 function build(){
  const g=new T.BufferGeometry();
  for(const [key,values,n] of [['position',p,3],['uv',uv,2],['color',c,3]])g.setAttribute(key,new T.Float32BufferAttribute(values,n));
  g.setIndex(indices);
  return finish(g);
 }
 function triangles(...ix){indices.push(...ix)}
 return {add,face,build,triangles};
}
export function localBatches(isRiver){
 const origin=isRiver?river:peak;
 const {out}=landscape(isRiver,true);
 for(const {g,part} of out){
  const pos=g.attributes.position;
  const land=part==='Lereng';
  for(let i=0;i<pos.count;i++){
   const u=pos.getX(i),v=pos.getZ(i),x=origin.x+u,z=origin.z+v;
   let y=origin.y+pos.getY(i);
   if(isRiver){
    if(land){
     const off=abs(u-riverX(v))-width(v);
     y=field(x,z)-4*ease(off,48,76)-4*ease(abs(v+103),251,288);
    }else if(!['Arus','Buih','Jembatan','Bongkah','Struktur','Jalur'].includes(part)){
     y+=field(x,z)-river.y-bankY(u,v);
    }
   }else{
    y+=field(x,z)-peak.y-elevation(u,v);
    if(land)y-=7*ease(abs(u-ridgeX(v)),476,537)+6*ease(abs(v),396,420);
   }
   pos.setXYZ(i,x,y,z);
  }
  finish(g);
 }
 return out;
}
export function surroundings(){
 const out=[];
 // Match the 4 m DSM triangles at the outer edges of the survey square.
 // Only the ground underneath the detailed slopes and banks is recessed.
 const tile=buffer();
 const step=4,x0=-720,x1=1200,z0=-1664,z1=560,n=(x1-x0)/step+1;
 for(let z=z0;z<=z1;z+=step)for(let x=x0;x<=x1;x+=step){
  const u=x-river.x,v=z-river.z,g=abs(u-riverX(v))-width(v);
  const bank=(1-ease(g,20,46))*(1-ease(abs(v+103),212,250));
  const ridge=(1-ease(abs(z-peak.z),365,393))*(1-ease(abs(x-peak.x-ridgeX(z-peak.z)),367,431));
  const d=field(x,z),h=d-5.2*bank-7*ridge;
  const l=.83+.081*sin(.088*x+.14*z)+.12*sin(.056*x-.09*z)+.06*cos(.317*x+z*.02);
  const a=tile.add(x,h,z,[.28*l,.42*l,.145*l],x/5,z/5);
  if(z>z0&&x>x0&&!(x>-560&&x<=560&&z>-560&&z<=560))tile.triangles(a-n-1,a-1,a-n,a-1,a,a-n);
 }
 // Same shared diagonal used by the village mesh.
 const base=tile.build();
out.push({g:base,name:'upland',part:'Perbukitan'});
 const soil=buffer(),green=buffer(),trees=buffer(),posts=buffer(),tufts=buffer();
 let seed=6349;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function crown(x,z,h,shrub){
  const y=field(x,z)-Math.min(.7,.1*h),k=rand()*3,dim=.48+.48*rand(),w=(.33+rand()*.145)*h;
  const u=.5,v=shrub?0:.5;
  for(let j=0;j<2;j++){
   const a=k+j*1.570796,dx=w*cos(a),dz=w*sin(a);
   const c=[.32*dim,.41*dim,.33*dim],top=[dim,dim,.9*dim];
   const i=trees.add(x-dx,y,z-dz,c,u+.004,v+.005);
   trees.add(x+dx,y,z+dz,c,u+.493,v+.005);
   trees.add(x+dx,y+h,z+dz,top,u+.493,v+.495);
   trees.add(x-dx,y+h,z-dz,top,u+.004,v+.495);
   trees.face(i,i+1,i+2,i+3);
  }
 }
 function post(x,z){
  const y=field(x,z);
  for(let j=0;j<6;j++){
   const side=(a,t)=>[x+cos(a)*.084,y+t,z+sin(a)*.084];
   for(const [low,high,c] of [[-.23,.73,[.22,.132,.06]],[.73,.84,[.96,.7,.2]],[.84,.96,[.66,.215,.046]]]){
    const a=j*1.047198,b=a+1.047198;
    const i=posts.add(...side(a,low),c,0,0);posts.add(...side(a,high),c,0,1);
    posts.add(...side(b,high),c,1,1);posts.add(...side(b,low),c,1,0);
    posts.face(i,i+1,i+2,i+3);
   }
  }
 }
 segmentsOut.forEach((path,up)=>{
  const ground=[-16,-11,-8,-6,-4,-3,-2,-1,0,1,2,3,4,6,8,11,16];
  const road=[-1,-.91,-.6,-.25,.15,.53,.92,1];
  const at=(x,z,a)=>up?[x+a,z]:[x,z+a];
  let d=0,last=-4;
  for(let i=0;i<path.length;i++){
   const [x,z]=path[i],w=up?1.23:1.55;
   if(i)d+=hypot(x-path[i-1][0],z-path[i-1][1]);
   const ramp=ease(i,0,12)*ease(path.length-1-i,0,14);
   for(const strip of [ground,road]){
    const verge=strip===ground,g=verge?green:soil;
    for(let j=0;j<strip.length;j++){
     const a=strip[j],offset=verge?a:a*(w+.073*sin(d*1.8)+.06*cos(d*.84));
     const [X,Z]=at(x,z,offset),h=field(X,Z);
     const tint=.8+rand()*.24+.084*cos(d*.68)+(verge?0:.27*cos(a*3));
     const color=verge?[.31*tint,.51*tint,.111*tint]:[.69*tint,.455*tint,.237*tint];
     const Y=h+(verge?(.024-1.4*ease(abs(a),10,16)-.66*(1-ramp)):.085);
     const k=g.add(X,Y,Z,color,offset/3,d/3);
     if(j&&i){const n=strip.length;g.face(k-n-1,k-1,k,k-n)}
    }
   }
   if(i<18||i>=path.length-25)continue;
   if(d>last+24){post(...at(x,z,-w-.42));last=d}
   for(const side of [-1,1]){
    const [tx,tz]=at(x,z,side*(w+.5+rand()*1.51)),ty=field(tx,tz)-.05;
    for(let j=0;j<6;j++){
     const a=j*2.4,r=.1+rand()*.35,xx=tx+.12*cos(a),zz=tz+.12*sin(a);
     const k=tufts.add(xx-.022,ty,zz,[.06,.11,.023],0,0);
     tufts.add(xx+.022,ty,zz,[.063,.14,.029],1,0);
     tufts.add(xx+r*cos(a),ty+r*1.46,zz+r*sin(a),[.36,.5,.095],.5,1);
     tufts.triangles(k,k+1,k+2);
    }
    if(rand()>.53)crown(...at(x,z,side*(w+1.45+rand()*3)),.63+2*rand(),true);
    if(rand()>.63){
     const off=6+rand()*63;
     crown(...at(x,z,side*off),Math.min(off*.91,5+rand()*12),false);
    }
   }
  }
 });
 // Distant forest is confined to the illustrative band beyond recorded plots.
 for(let i=0;i<6500;i++){
  const x=rand()*1260-215,z=-924+rand()*1250;
  if(hypot(x,z)<583||abs(x-river.x-riverX(z-river.z))<65||abs(x-ascent(z))<27||
     abs(z-approach(x))<20||abs(x-peak.x-ridgeX(z-peak.z))<19)continue;
  crown(x,z,6+rand()*13,false);
 }
 for(const [buf,name,part] of [[soil,'earth','Setapak'],[green,'upland','Bahu'],[trees,'fronds','Rimba'],[posts,'solid','Patok'],[tufts,'leaf','Ilalang']])
  out.push({name,part,g:buf.build()});
 return out;
}
