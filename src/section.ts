import area from './area.json';
import outer from './outer.json';
const street = outer.main,
  west = area.west;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const mainX = (z: number) => {
  const i =
    z >= street.at(-1)![1]
      ? street.length - 1
      : Math.max(
          1,
          street.findIndex((p) => p[1] > z),
        );
  const a = street[i - 1],
    b = street[i];
  return lerp(a[0], b[0], (z - a[1]) / (b[1] - a[1]));
};
export const westZ = (x: number) =>
  lerp(west[0][1], west[1][1], (x - west[0][0]) / (west[1][0] - west[0][0]));

// Cross-sections are design estimates tied to OSM axes. Negative values
// excavate open swales. Keep both roadway crowns at the DSM level.
const ramp = (value: number, a: number, b: number) => Math.max(0, Math.min(1, (value - a) / (b - a)));
const notch = (d: number, center: number, w: number) => ramp(Math.abs(d - center), w, 0.11);
export function grading(x: number, z: number) {
  const m = mainX(z) - x,
    l = westZ(x) - z;
  const yard = 0.93 * ramp(m, 2.98, 3.63) * ramp(l, 2.77, 5.2) * ramp(z, -30, -20) * ramp(x, -22, -13);
  const gutter = 0.3 * notch(l, 2.37, 0.57) * ramp(x, -21, -13) * ramp(m, 2.58, 2.99);
  const ditch =
    0.215 * notch(m, 2.97, 0.39) * ramp(z, -29, -23) * ramp(z, 13, 9) * ramp(Math.abs(l), 1.94, 2.47);
  // The shop apron crosses the old drainage line. Keep the higher house yard
  // intact to its west, but grade the entrance down towards the lane.
  const apron = ramp(x, 0.1, 1.5) * ramp(z,-23,-20) * ramp(z,-4.8,-7);
  return roadsides(x,z,m,l) + yard*(1-.88*apron) - Math.max(gutter, ditch)*(1-apron);
}

// The survey notes a wider paved section at the northern junction. Only
// the endpoint widths are known. The taper and lane bellmouth are inferred.
export function roadHalf(id:number, half:number, x:number, z:number) {
  if(id===0)return half+.25*ramp(-z,428,458);
  if(id===1){
    const k=ramp(x,3.7,6.72);
    return half+.64*k*k*k;
  }
  return half;
}
export function roadDrop(id:number, lateral:number, half:number) {
  return (id===0?.022:id===1?.016:.01)*Math.min(1,Math.abs(lateral)/half)**1.65;
}

// Signed offset from the road axis. Breaks leave room for access across
// the verge. All vertical and horizontal dimensions below are estimates.
export interface Run {lane:boolean; side:number; start:number; end:number; offset:number; depth:number}
export const runs:Run[]=[];
function reach(lane:boolean,side:number,intervals:number[][]){
  for (const [start,end] of intervals)
    runs.push({lane,side,start,end,offset:lane?2.10:3.06,depth:lane?.316:.377});
}
reach(false,1,[[-443,-411],[-393,-341],[-318,-298],[-276,-245],[-225,-211],[-191,-173],[-141,-107],
 [-100,-76],[-72,-42],[-38,-17],[-13,5],[9,22],[42,65],[69,90],[119,158],[163,211],
 [237,265],[292,336],[360,409],[419,437],[456,477]]);
reach(false,-1,[[-405,-353],[-284,-264],[-242,-216],[-170,-143],[-128,-111],[-78,-63],[-59,-32],
 [38,62],[94,123],[138,157],[190,211],[258,292],[334,374],[416,439]]);
reach(true,-1,[[-101,-74],[-70,-48],[-44,-23]]);
reach(true,1,[[-90,-64],[-59,-34],[-31,-18]]);
export function drainXZ(r:Run,t:number,q=0):[number,number] {
  const offset=r.side*(r.offset+q);
  return r.lane?[t,westZ(t)+offset]:[mainX(t)+offset,t];
}
export function drainScale(r:Run,t:number) {
  return ramp(Math.min(t-r.start,r.end-t),0,.8);
}
function roadsides(x:number,z:number,m:number,l:number) {
  let bank=0;
  for(const r of runs){
    const t=r.lane?x:z;
    if(t<r.start || t>r.end)continue;
    const d=-(r.lane?l:m)*r.side-r.offset;
    if(d<-.48||d>4.75)continue;
    const wet=notch(d,0,r.lane?.45:.47)*r.depth;
    const shoulder=(.37+.18*Math.sin(t*.29)+.11*Math.cos(t*.55+r.side))*
      ramp(d,.46,1.65)*ramp(d,4.75,2.48)*ramp(Math.min(t-r.start,r.end-t),0,3);
    bank+=shoulder-drainScale(r,t)*wet;
  }
  return bank;
}

// The crossing is a separate, walkable surface above the open water.
export const crossings=runs.filter(r=>r.end-r.start>=13).map((r,i)=>({
  r, t:Math.round(r.start+(r.end-r.start)*(i%2?.58:.39)),half:i%3===1?.58:1.25,grate:i%3===1
}));
export function crossingHeight(x:number,z:number) {
  for(const {r,t,half} of crossings) {
    if(Math.abs((r.lane?x:z)-t)>half)continue;
    const d=(r.lane?z-westZ(x):x-mainX(z))*r.side-r.offset;
    if(Math.abs(d)<=.505)return .072;
  }
  return 0;
}

// Entrance coordinates and step tops in the local reconstruction. The base
// of the shop is tied to the highest front corner above the original DSM.
export const shopPlan={x:3.94,z:-15.86,yaw:-.13,floor:1.139,steps:4,tread:.292,rise:.143};
export function entranceY(x:number,z:number){
  const p=shopPlan,dx=x-p.x,dz=z-p.z;
  if(Math.abs(dx)>4||dz<1||dz>6)return -Infinity;
  const u=dx*Math.cos(p.yaw)-dz*Math.sin(p.yaw);
  const v=dz*Math.cos(p.yaw)+dx*Math.sin(p.yaw);
  if(v<2.6||v>4.06+p.tread*p.steps||Math.abs(u)>2.7)return -Infinity;
  if(v<=4.06)return p.floor;
  if(Math.abs(u-.14)>1.63)return -Infinity;
  return p.floor-Math.min(p.steps,1+Math.floor((v-4.06)/p.tread))*p.rise;
}
