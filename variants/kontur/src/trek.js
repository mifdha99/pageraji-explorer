// One right-handed world in metres. Only the original circle is registered to
// the survey. Preserve bearings but shorten long journeys outside the circle.
import {regionalHeight} from './surface';
import {bankY,clamp,lerp,riverTrail,riverX,width,elevation,ridgeX,makeTrail} from './paths.js';
import horizon from './horizon.json';
const {sin,cos,hypot,abs}=Math;
export const river={x:746,z:117,y:-32};
export const peak={x:1100*horizon.east/horizon.north,z:-1100,y:296};
export function ease(v,a,b){const k=clamp((v-a)/(b-a),0,1);return k*k*(3-2*k)}
const delta=(x,z)=>abs(x-river.x-riverX(z-river.z))-width(z-river.z);
const knot=riverTrail(0);
const base=peak.z+348,exit=river.z-224;
const walks=[makeTrail(true),makeTrail(false)];
// The footpath leaves the surveyed road at its last vertex. The climb winds
// west on the approach, meeting the south ridge with a matching tangent.
export function approach(x){
 const u=clamp((x-545.296)/(river.x-48-545.296),0,1);
 return lerp(182.421,river.z,ease(u,0,1))+7.7*sin(u*3*Math.PI)*sin(u*Math.PI);
}
export function ascent(z){
 const u=clamp((exit-z)/(exit-base),0,1);
 const t=ease(u,0,1),p=river.x+riverTrail(-224),q=peak.x-118;
 return lerp(p,q,t)+146*sin(Math.PI*u)**2+sin(Math.PI*u)*(24*sin(7*Math.PI*u)+12*sin(14*Math.PI*u))
    +.84*(exit-z)*Math.exp(-u*42)-.48*(z-base)*Math.exp(-(1-u)*32);
}
function hillside(x,z){
 const v=z-peak.z,u=x-peak.x;
 const r=hypot(u,v);
 // A belt of foothills tapers to the lowlands. The summit retains its
 // measured relief, with a skirt beyond the detailed Copernicus grid.
 const ring=clamp((1014-r)/654,0,1);
 let y=6+303*ring+(.5+.5*ring)*(7*sin(.018*x+.005*z)+6*cos(.029*z)+2.5*sin(.044*x-.034*z));
 if(v<=420&&v>=-420&&abs(u)<491){
  const w=(1-ease(abs(u),255,488))*(1-ease(abs(v),351,419));
  if(w>0)y=lerp(y,peak.y+elevation(u,v),w);
 }
 return y+94*(1-ease(r,14,721))-144*ease(r,0,449)*(1-ease(r,478,1014));
}
export function field(x,z){
 const d=hypot(x,z);
 if(d<576)return regionalHeight(x,z);
 const k=ease(d,576,735);
 let h=lerp(regionalHeight(x,z),hillside(x,z),k);
 const u=x-river.x,v=z-river.z;
 if(v<197&&v>-410&&abs(u)<406){
  const g=delta(x,z);
  const w=(1-ease(g,14,144))*(1-ease(v,135,193))*(1-ease(-v,336,405));
  if(w>0)h=lerp(h,river.y+bankY(u,v),w);
 }
 // Blend the two banks into the abutments at road level.
 if(abs(v)<6&&abs(u)<45){
  h=lerp(h,river.y+2.815,(1-ease(abs(v),1.48,5.4))*(1-ease(abs(u),24.2,42))*ease(abs(u),22.7,24.3));
 }
 return h;
}
// Floor includes the wooden bridge and its exit ramp, both above the water.
export function floor(x,z){
 const u=x-river.x,v=z-river.z;
 if(abs(v)<=1.46&&abs(u)<=24.54)return river.y+2.86;
 if(v<0&&v>=-12&&abs(u-riverTrail(v))<1.34)
  return river.y+lerp(2.85,bankY(riverTrail(v),v),-v/12)+.072;
 if(v>=-224&&v<-12&&abs(u-riverTrail(v))<1.18)return river.y+bankY(u,v)+.082;
 if(z<=base&&z>=peak.z-1&&abs(x-peak.x-ridgeX(z-peak.z))<.96)return field(x,z)+.082;
 if((x>=545.296&&x<river.x-24.3&&abs(z-approach(x))<1.55)||
    (z<=exit&&z>base&&abs(x-ascent(z))<1.24))return field(x,z)+.086;
 return field(x,z);
}
// Signed clearance, including the entire original exploration disk, a
// generous forest belt and the much narrower bridge. Continuous in both directions.
export function clearance(x,z){
 const d=500-hypot(x,z);
 if(d>8||x<210||z>232||z<peak.z-21)return d;
 let room=d;
 if(x>=445&&x<river.x-23.7){
  const road=x<545.296?182.421+.331*(x-545.296):approach(x);
  const half=lerp(19,1.02,ease(x,river.x-56,river.x-26));
  room=Math.max(room,half-abs(z-road));
 }
 const u=x-river.x,v=z-river.z;
 if(abs(u)<24.6)room=Math.max(room,Math.min(1.01-abs(v),24.25-u));
 if(v<=.5&&v>=-225)room=Math.max(room,Math.min(v+225,.5-v,(v>-13?.89:1.52)-abs(u-riverTrail(v))));
 if(z<=exit+1.4&&z>=base-1.7){
  const w=1.47+14*ease(exit-z,4,66)*ease(z-base,1,44);
  room=Math.max(room,Math.min(w-abs(x-ascent(z)),exit+1.4-z,z-base+1.7));
 }
 if(z<=base+1.5&&z>=peak.z-12){
  const a=z-peak.z;
  room=Math.max(room,Math.min(1.32-abs(x-peak.x-ridgeX(a)),base+1.5-z,a+1.5),10-hypot(x-peak.x,z-peak.z-2));
 }
 return room;
}
export function trackName(x,z){
 if(hypot(x,z)<=500)return '';
 if(z<=base)return z<=peak.z+10?'Puncak Slamet':'Gunung Slamet';
 if(z<exit)return 'Hutan lereng selatan';
 if(x>river.x-38)return 'Kali Logawa';
 return 'Jalan ke Logawa';
}
export const segmentsOut=[
 Array.from({length:409},(_,i)=>{const x=lerp(545.296,river.x-24.1,i/408);return [x,approach(x)]}),
 Array.from({length:1401},(_,i)=>{const z=lerp(exit,base,i/1400);return [ascent(z),z]})
];
export function station(area,index){
 const isBank=area==='logawa',t=walks[isBank?0:1],origin=isBank?river:peak;
 const i=clamp(Math.trunc(index)||0,0,4),p=t.pose(t.len*t.steps[i]);
 return {x:origin.x+p.x,z:origin.z+p.z,yaw:isBank?(i===0?.09:p.yaw+.43):i===4?3.33:p.yaw,
  pitch:isBank?.08:i===4?.10:-p.tilt*.57,label:t.stops[i]};
}
export function makeRoute(roads,startZ){
 const pts=[],stops=[];
 let len=0;
 function stop(name){stops.push({name,d:len})}
 function point(x,z){
  const p=pts.at(-1),d=p?hypot(x-p.x,z-p.z):0;
  if(p&&d<.001)return;
  len+=d;pts.push({x,z,d:len});
 }
 const main=roads[0].path;
 const i=main.findIndex(p=>p[1]>startZ),a=main[i-1],b=main[i];
 point(lerp(a[0],b[0],(startZ-a[1])/(b[1]-a[1])),startZ);stop('Desa Pageraji');
 for(const [x,z] of main.slice().reverse())if(z<startZ&&z>=-289.487)point(x,z);
 stop('Simpang timur');
 for(const [x,z] of roads[13].path)point(x,z);
 stop('Jalan lingkungan');
 for(const [x,z] of roads[12].path.slice(0,7).reverse())point(x,z);
 stop('Jalan ke Logawa');
 for(const [x,z] of segmentsOut[0])point(x,z);
 point(river.x+knot,river.z);stop('Kali Logawa');
 for(const p of walks[0].pts)if(p.z<0)point(river.x+p.x,river.z+p.z);
 stop('Hulu');
 for(const [x,z] of segmentsOut[1])point(x,z);
 stop('Kaki lereng');
 for(const p of walks[1].pts)point(peak.x+p.x,peak.z+p.z);
 stop('Puncak Slamet');
 const legs=pts.slice(1).map((p,i)=>{
  const a=pts[i],l=p.d-a.d;return {...a,l,u:(p.x-a.x)/l,v:(p.z-a.z)/l};
 });
 function at(d){
  d=clamp(d,0,len);
  let lo=0,hi=legs.length;
  while(hi-lo>1){const i=(hi+lo)>>1;if(legs[i].d>d)hi=i;else lo=i}
  const p=legs[lo];return {x:p.x+p.u*(d-p.d),z:p.z+p.v*(d-p.d)};
 }
 function nearest(x,z,around=NaN){
  let d=0,dist=Infinity;
  for(const p of legs){
   if(Number.isFinite(around)&&(p.d>around+10||p.d+p.l<around-10))continue;
   const dx=x-p.x,dz=z-p.z,t=clamp(dx*p.u+dz*p.v,0,p.l);
   const sq=(dx-p.u*t)**2+(dz-p.v*t)**2;
   if(sq<dist){d=p.d+t;dist=sq}
  }
  return {d,dist:Math.sqrt(dist)};
 }
 return {pts,stops,len,at,nearest};
}
