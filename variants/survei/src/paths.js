// The local trail is an illustrated game route. Positive z points south.
// Elevation is sampled from the DSM, rescaled inside the compact mountain footprint.
import area from './horizon.json';
import dem from './summit.json';
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const lerp=(a,b,k)=>a+(b-a)*k;
export function altitude(x,z){
 const w=dem.half*2+1,u=clamp(x/4+dem.half,0,w-1.00001),v=clamp(z/4+dem.half,0,w-1.00001);
 const i=Math.floor(u),j=Math.floor(v),k=i+j*w,h=dem.heights;
 return lerp(lerp(h[k],h[k+1],u-i),lerp(h[k+w],h[k+w+1],u-i),v-j);
}
const nodes=[[-118,348],[-107,325],[-103,300],[-82,284],[-91,263],[-66,246],[-50,222],[-62,202],[-44,189],[-32,169],[-50,154],[-41,144],[-20,133],[-12,118],[-27,102],[-38,90],[-31,75],[-27,56],[-18,40],[-12,19],[0,0]];
function interp(points,z){
 let i=1;while(i+1<points.length&&points[i][1]>z)i++;
 const a=points[i-1],b=points[i],p=points[Math.max(0,i-2)],q=points[Math.min(points.length-1,i+1)];
 const t=clamp((z-a[1])/(b[1]-a[1]),0,1);
 return lerp(a[0],b[0],t*t*(3-2*t))+t*(1-t)*(b[1]-a[1])*((1-t)*(b[0]-p[0])/(b[1]-p[1])-t*(q[0]-a[0])/(q[1]-a[1]));
}
const channel=area.river.slice().reverse();
export const riverX=z=>interp(channel,z);
export const ridgeX=z=>interp(nodes,z);
export const waterY=z=>-z*.013+.053*Math.sin(.13*z);
export const width=z=>17.6+1.46*Math.sin(z*.059)+1.12*Math.cos(z*.142);
export const riverTrail=z=>riverX(z)-width(z)-3.3-.56*Math.cos(z*.137);
export const bankY=(x,z)=>{
 const g=Math.abs(x-riverX(z))-width(z);
 return waterY(z)+Math.min(1.22,g*.35)+.048*Math.cos(z*.68)+Math.max(0,g-5.4)*(.14+.1*Math.cos(z*.044))+.045*Math.sin(x*1.6+z*.6);
};
export const ridgeY=(x,z)=>(altitude(x,z)-1750)/11.6;
export function elevation(x,z){
 const mid=ridgeX(z),w=clamp((Math.abs(mid-x)-.88)/1.75,0,1);
 return lerp(ridgeY(mid,z),ridgeY(x,z),z<0?1:w);
}
export function makeTrail(river){
 const pts=[],x=river?riverTrail:ridgeX,Y=river?bankY:elevation;
 function add(a,z){
  let y=Y(a,z);
  if(river&&z===0)y=2.85;
  if(river&&z<0)y=lerp(2.85,y,clamp(-z/12,0,1));
  const p=pts.at(-1),d=p?p.d+Math.hypot(a-p.x,y-p.y,z-p.z):0;
  pts.push({x:a,y,z,d});
 }
 if(river)for(let i=0;i<61;i++)add(lerp(1,x(0),i/61),0);
 for(let i=0;i<=(river?448:696);i++){
  const z=(river?0:348)-i*.5;add(x(z),z);
 }
 const len=pts.at(-1).d;
 function at(m){
  m=clamp(m,0,len);let lo=0,hi=pts.length-1;
  while(hi-lo>1){const i=(lo+hi)>>1;if(pts[i].d>m)hi=i;else lo=i}
  const a=pts[lo],b=pts[hi],t=(m-a.d)/(b.d-a.d);
  return {x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),z:lerp(a.z,b.z,t)};
 }
 const stops=river?['Jembatan','Tepi air','Batu besar','Jeram','Hulu']:['Kaki lereng','Hutan','Punggung','Batu lava','Puncak'];
 function pose(t,side=0){
  const p=at(t),q=at(t+4),r=at(t-2),yaw=Math.atan2(q.x-r.x,r.z-q.z);
  if(river&&Math.abs(p.z)<.001){p.z+=side;}else p.x+=side;
  return {...p,yaw,tilt:Math.atan2(q.y-r.y,Math.hypot(q.x-r.x,q.z-r.z))};
 }
 return {pts,at,len,pose,stops,steps:river?[0,.21,.46,.74,1]:[0,.275,.53,.79,1]};
}
