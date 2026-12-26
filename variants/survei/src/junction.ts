import {mainX,westZ,clamp,groundY,obstacle} from './geo';
import type {Scooter} from './flow';

// Simulation only. Follow the left side of the lane, yield at its mouth,
// then turn north. The same centreline is used for steering and road checks.
const start=4.38,end=-6.98,len=5.96,exit=mainX(end)-1.07;
export function turnPoint(m:number){
  if(m<0)return {x:start+m,z:westZ(start+m)-.475};
  if(m>len){const z=end-(m-len);return {x:mainX(z)-1.07,z}}
  const t=m/len,u=1-t;
  const x=u*u*u*start+3*u*u*t*6.78+3*u*t*t*(exit-.235)+t*t*t*exit;
  const z=u*u*u*(westZ(start)-.475)+3*u*u*t*(westZ(6.78)-.475)+3*u*t*t*(end+1.8)+t*t*t*end;
  return {x,z};
}
export function riderPose(m:number){
  const p=turnPoint(m),a=turnPoint(m-.48),b=turnPoint(m+.48);
  const width=Math.hypot(b.z-a.z,b.x-a.x);
  const yaw=Math.atan2(b.x-a.x,b.z-a.z);
  const pitch=-Math.atan2(groundY(b.x,b.z)-groundY(a.x,a.z),width);
  return {...p,yaw,pitch,y:groundY(p.x,p.z)};
}
export const newRider=()=>({m:-13,speed:2.45,travel:0});
export function approach(r:ReturnType<typeof newRider>,dt:number,p:{x:number;z:number},cars:Scooter[],rain:number){
  const {x,z,yaw}=riderPose(r.m);
  const target=(r.m< -6?3.45:r.m<len?2.64:6.3)*(1-.34*rain);
  const forward=(u:number,v:number)=>(u-x)*Math.sin(yaw)+(v-z)*Math.cos(yaw);
  const across=(u:number,v:number)=>Math.abs((u-x)*Math.cos(yaw)-(v-z)*Math.sin(yaw));
  let clearance=Infinity;
  if(r.m<0&&cars.some(c=>c.dir<0&&c.z>=end-4&&c.z<19))clearance=Math.max(0,-r.m-.34);
  if(across(p.x,p.z)<.89&&forward(p.x,p.z)>-.33)clearance=Math.min(clearance,forward(p.x,p.z)-1.72);
  for(const c of cars){
    const d=forward(c.x,c.z);
    if(d>0&&across(c.x,c.z)<1.27)clearance=Math.min(clearance,d-(c.auto?3.8:2.66));
  }
  for(const d of [1.16,2.1,3.6]){
    const q=turnPoint(r.m+d);
    if(obstacle(q.x,q.z,.29))clearance=Math.min(clearance,d-1.16);
  }
  const distance=Math.max(0,clearance);
  const v=Math.min(target,Math.sqrt(5.2*distance));
  r.speed+=clamp(v-r.speed,-dt*5.1,dt*1.7);
  const step=Math.min(distance,r.speed*dt);
  r.m+=step;r.travel+=step;
  if(step===0)r.speed=0;
  if(r.m>118&&Math.hypot(x-p.x,z-p.z)>75&&Math.hypot(start-79-p.x,westZ(start-79)-p.z)>73){r.m=-79;r.speed=2.68}
  return riderPose(r.m);
}
