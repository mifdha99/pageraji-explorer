import {settings} from './config';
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
  // Ruas 85 stripmap 2025, STA 1200–1400. No left drain recorded.
  // The shop apron crosses the old drainage line. Keep the higher house yard
  // intact to its west, but grade the entrance down towards the lane.
  const apron = ramp(x, 0.1, 1.5) * ramp(z,-23,-20) * ramp(z,-4.8,-7);
  let bank=roadsides(x,z,m,l);
  // DPU 1+100 shows a raised plot behind the L-shaped retaining wall.
  // Use wall-local coordinates so its return stays clear of the driveway.
  // Outside the wall, ramp the green house yard up from the existing apron.
  if(z>61 && z<96){
    const d=x-mainX(81.8)-3.53, v=z-81.8;
    const u=d*.14746-v*.98907, back=d*.98907+v*.14746;
    const pad=ramp(u,-4.84,-4.12)*ramp(u,7.7,4.55)*ramp(back,.095,.59)*ramp(back,10.45,5.2);
    bank=lerp(bank,.506+.008*u,pad);
    const porch=ramp(z,61,69)*ramp(z,95,84.4)*ramp(m,4.44,9.75)*ramp(m,21,14);
    bank=lerp(bank,.43+.012*(z-78),porch);
  }
  // Retain the ledge visible behind the white wall at 1+300. No fill is
  // allowed in the opening or the paved shoulder.
  if(z< -30 && z> -69){
    const rear=ramp(m,4.46,5.9)*ramp(m,13.4,9);
    bank=lerp(bank,.33,ramp(z,-69,-58)*ramp(z,-31,-39)*rear);
  }
  return bank + yard*(1-.88*apron) - gutter*(1-apron);
}

// Stripmap 85 (2025) shows 4.50 m between STA 0+100 and 1+700.
// Only the southern 0+000–0+100 is 5 m wide, outside the model extent.
// The western lane flares into an inferred 3.64 m opening at the main edge.
export const mainHalf = settings.roads.main / 2;
export const laneHalf = settings.roads.west / 2;
export const seamX = west[1][0] - mainHalf;
const ease=(k:number)=>k*k*(3-2*k);
export function roadHalf(id:number, half:number, x:number, _z:number) {
  return id===1?half+.58*ease(ramp(x,4.08,seamX)):half;
}
export const shoulderWidth=(id:number)=>id===0?.34:id===1?.32:.52;
export const roadTop=(id:number)=>id===0?.042:id===1?.039:.034-id*.00034;
export function roadDrop(id:number, lateral:number, half:number) {
  return (id===0?.022:id===1?.016:.01)*Math.min(1,Math.abs(lateral)/half)**1.65;
}
export function surfaceY(id:number, gap:number, half:number) {
  const h=roadTop(id)-roadDrop(id,half+gap,half);
  return gap<=0?h:h*ramp(gap,shoulderWidth(id)+.04,0);
}
// Main road runs north–south. Convert a perpendicular offset to easting
// at a fixed northing, including on sloped sections of the alignment.
export function mainEdge(z:number,side:number,extra=0) {
 const slope=(mainX(z+.02)-mainX(z-.02))/.04;
 return mainX(z)+side*(mainHalf+extra)*Math.hypot(1,slope);
}
export const access=(side:number,z:number)=>side<0?
   (z>-22.8&&z<.35)||(z>87.45&&z<92.9)||(z>-28.5&&z< -24.9):
   (z>86.35&&z<89.85)||(z>26&&z<40);
export function keepClear(x:number,z:number){
  const side=Math.sign(x-mainX(z));
  return access(side,z)&&Math.abs(x-mainX(z))<7.15;
}
// Surface changes at the shop are separate from the paved main road.
export function courtyard(x:number,z:number) {
 if(z< -13 || z> -4 || x<.1 || x>8)return 0;
 const gap=mainEdge(z,-1)-x;
 const d=westZ(x)-z;
 if(d<roadHalf(1,laneHalf,x,z)*1.015)return 0;
 return .032*ramp(gap,0,.46)*ramp(x,.1,1.15)*ramp(-z,12.4,11.7);
}

// Signed offset from the road axis. Breaks leave room for access across
// the verge. All vertical and horizontal dimensions below are estimates.
export interface Run {lane:boolean; side:number; start:number; end:number; offset:number; depth:number}
export const runs:Run[]=[];
function reach(lane:boolean,side:number,intervals:number[][]){
  for (const [start,end] of intervals)
    runs.push({lane,side,start,end,offset:lane?2.10:3.06,depth:lane?.316:.33});
}
reach(false,1,[[-382,-341],[-318,-298],[-276,-245],[-225,-211],[-191,-173],[-141,-107],
 [-100,-76],[-72,-42],[-38,-17],[-13,5],[9,22],[42,65],[69,86.82],[89.48,97.4],[119,158],[163,211],
 [237,265],[292,336],[360,409],[419,437],[456,477]]);
reach(false,-1,[[-405,-353],[-284,-264],[-242,-216],[-208,-189],
 [13,34],[38,62],[65,87.55],[92.9,123],[138,157],[190,211],[258,292],[334,374],[416,439]]);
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
    const wet=notch(d,0,r.lane?.45:.425)*r.depth;
    const shoulder=(.37+.18*Math.sin(t*.29)+.11*Math.cos(t*.55+r.side))*
      ramp(d,.46,1.65)*ramp(d,4.75,2.48)*ramp(Math.min(t-r.start,r.end-t),0,3);
    // Smooth the bank into the garden, retain a wider, grassy top on the
    // right of the shop and fence. Leave headroom for the pedestrian edge.
    bank+=shoulder-drainScale(r,t)*wet;
  }
  return bank;
}

// The crossing is a separate, walkable surface above the open water.
export const crossings=runs.filter(r=>r.end-r.start>=13 && (r.lane||r.end < -188 || r.start>110)).map((r,i)=>({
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
export const shopPlan={x:3.83,z:-15.08,yaw:-.13,floor:1.01,steps:4,tread:.292,rise:.143};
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
