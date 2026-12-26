import { grading, drainXZ, runs } from './section';
import terrain from './medan.json';
// Precomputed from the BIG DEMNAS overview and Copernicus. Four metres is
// mesh spacing, not survey resolution. Each row restarts at an absolute mm value.
export const pitchM=terrain.step,extent=terrain.extent;
export const datum=terrain.datum;
const side=2*extent/pitchM+1,data=new Float32Array(side*side);
if(terrain.mm.length!==data.length)throw new Error('Data medan terpotong');
for(let j=0;j<side;j++){
 let h=0;
 for(let i=0;i<side;i++){const k=i+j*side;h+=terrain.mm[k];data[k]=h*.001}
}
export function regionalHeight(x: number, z: number) {
  const u = Math.min(side - 1, Math.max(0, (x + extent) / pitchM)),
    v = Math.min(side - 1, Math.max(0, (z + extent) / pitchM));
  const i = Math.min(side - 2, Math.floor(u)),
    j = Math.min(side - 2, Math.floor(v)),
    s = u - i,
    t = v - j;
  const k = i + j * side;
  return s + t <= 1
    ? data[k] * (1 - s - t) + data[k + 1] * s + data[k + side] * t
    : data[k + side + 1] * (s + t - 1) + data[k + 1] * (1 - t) + data[k + side] * (1 - s);
}
export function slopeAt(x: number, z: number) {
  return { x: (height(x + 1, z) - height(x - 1, z)) * 0.5, z: (height(x, z + 1) - height(x, z - 1)) * 0.5 };
}

// Subdivide only the cells with a modelled bank or ditch.
// Offsets vanish on the perimeter. The original diagonal is retained.
const n = 16,
  s = n + 1,
  stepFine = pitchM / n;
const codes = new Map<number, Float32Array>();
export const cuts: { x: number; z: number; step: number; n: number }[] = [];
const tiles=new Map<number,[number,number]>();
function addTile(u:number,v:number) {
  const x=Math.floor(u/pitchM)*pitchM, z=Math.floor(v/pitchM)*pitchM;
  tiles.set(x*2048+z,[x,z]);
}
for(let x=-24;x<12;x+=pitchM)for(let z=-32;z<16;z+=pitchM)addTile(x,z);
// Include the whole raised plots and a spare cell beyond the toes.
for(let x=-32;x<=16;x+=4)for(let z=56;z<100;z+=4)addTile(x,z);
for(let x=-8;x<=20;x+=4)for(let z=-72;z<=-28;z+=4)addTile(x,z);
for(const run of runs)for(let t=run.start-1;t<=run.end+1;t+=1)
  for(let q=-1.5;q<=6;q+=1.5)addTile(...drainXZ(run,t,q));
for (const [x,z] of tiles.values()) {
    const d = new Float32Array(s * s);
    let total = 0;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= n; j++) {
        const h = grading(x + i * stepFine, z + j * stepFine);
        d[i + j * s] = h;
        total += Math.abs(h);
      }
    if (!total) continue;
    codes.set(x * 2048 + z, d);
    cuts.push({ x, z, step: stepFine, n });
  }
export function subdivided(x: number, z: number) {
  return codes.has(x * 2048 + z);
}
export function localOffset(x: number, z: number) {
  if (x < -108 || x >= 84 || z < -464 || z >= 484) return 0;
  const X = Math.floor(x / pitchM) * pitchM,
    Z = Math.floor(z / pitchM) * pitchM;
  const d = codes.get(X * 2048 + Z);
  if (!d) return 0;
  const u = (x - X) / stepFine,
    v = (z - Z) / stepFine,
    i = Math.floor(u),
    j = Math.floor(v),
    k = i + j * s,
    a = u - i,
    b = v - j;
  return a + b <= 1
    ? d[k] * (1 - a - b) + d[k + 1] * a + d[k + s] * b
    : d[k + s + 1] * (a + b - 1) + d[k + 1] * (1 - b) + d[k + s] * (1 - a);
}
export function height(x: number, z: number) {
  return regionalHeight(x, z) + localOffset(x, z);
}
