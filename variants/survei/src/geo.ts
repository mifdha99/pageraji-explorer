import {clearance, floor, trackName, makeRoute} from './trek.js';
import { needsOutline, footprintDistance } from './footprint';
import area from './area.json';
import outer from './outer.json';
import { height, localOffset } from './surface';
export { height } from './surface';
import { mainX, westZ, roadHalf, mainEdge, mainHalf, surfaceY, crossingHeight, entranceY, courtyard } from './section';
export { mainX, westZ } from './section';
import { settings } from './config';

export const { center, radius } = settings;
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const dist = Math.hypot;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const fromMeters = (x: number, z: number) => [center[0] - z / area.north, center[1] + x / area.east];
export const toMeters = (lat: number, lon: number) => [
  (lon - center[1]) * area.east,
  (center[0] - lat) * area.north,
];
export const originalCount = area.houses.length;
const street = outer.main,
  west = area.west;
export const roads = [
  { path: street, width: settings.roads.main, name: 'Jl. Gedong Papak' },
  { path: west, width: settings.roads.west, name: 'Gang barat' },
  // One shared OSM vertex falls on building 850987561. Limit the inferred
  // playable offset to the immediate surroundings. Preserve unmodified input in outer.json.
  ...outer.others.map(({ id, path }) => ({
    path:
      id === '791331063'
        ? [path[0], [196, -282.33], [211, -279.2], [229, -278.45], [243, -279.85], ...path.slice(2)]
        : path,
    width: id === '626809220' ? 4.5 : id === '788812818' ? 2.75 : 3.4,
    name: 'Jalan lingkungan',
  })),
];
export const hike=makeRoute(roads,50);
export const segments = roads.flatMap((road, idx) =>
  road.path.slice(1).map(([u, v], i) => {
    const [x, z] = road.path[i],
      dx = u - x,
      dz = v - z,
      len = dist(dx, dz);
    return { x, z, dx, dz, len, inv: 1 / (len * len), idx, half: road.width / 2 };
  }),
);
export function nearestRoad(x: number, z: number) {
  let gap = Infinity,
    idx = -1,
    u = 0,
    v = 0;
  for (const s of segments) {
    const t = clamp(((x - s.x) * s.dx + (z - s.z) * s.dz) * s.inv, 0, 1);
    const X = s.x + s.dx * t,
      Z = s.z + s.dz * t;
    const d = (X - x) ** 2 + (Z - z) ** 2;
    const cutoff=gap+s.half+(s.idx===1?.58:0);
    if (d >= cutoff**2 && cutoff >= 0) continue;
    // Clip the branch where it meets the main pavement. Sample the same
    // tapered cross-section here as in the visual mesh.
    if (s.idx===1 && x>5.6 && x>mainEdge(z,-1))continue;
    const test = Math.sqrt(d) - roadHalf(s.idx,s.half,X,Z);
    if (test < gap) {
      gap = test;
      idx = s.idx;
      u = X;
      v = Z;
    }
  }
  return { gap, idx, u, v };
}
export function blockedSamples(step = 0.25) {
  let count = 0,
    blocked = 0;
  for (const s of segments)
    for (let d = 0; d <= s.len; d += step) {
      const x = s.x + (s.dx * d) / s.len,
        z = s.z + (s.dz * d) / s.len;
      if (dist(x, z) > radius) continue;
      count++;
      if (obstacle(x, z)) blocked++;
    }
  return { count, blocked };
}
export function roadDistance(x: number, z: number) {
  return nearestRoad(x, z).gap;
}
export function groundY(x: number, z: number) {
  if(x>=545.296||z<-560||dist(x,z)>576)return floor(x,z);
  const deck=entranceY(x,z);
  if(Number.isFinite(deck))return Math.max(height(x,z)+.04,deck);
  const { gap, idx,u,v } = nearestRoad(x, z);
  if(gap>.19 && gap<1.43 && crossingHeight(x,z))return height(x,z)-localOffset(x,z)+.072;
  const half=roadHalf(idx,roads[idx].width/2,u,v);
  let top=surfaceY(idx,gap,half);
  // The last metre of the west lane slopes into the low edge of
  // the main crown. Approximate the same ramp as the visual ribbon.
  if(idx===1&&x>5.05){
    const t=clamp(1-(mainEdge(z,-1)-x)/.91,0,1);
    top+=(surfaceY(0,0,mainHalf)+.0018-top)*t;
  }
  return height(x,z)+Math.max(courtyard(x,z),top);
}
export function currentRoad(x: number, z: number) {
  const { gap, idx } = nearestRoad(x, z);
  return trackName(x,z) || (gap > 1.8 ? 'Sekitar Pageraji' : roads[idx].name);
}
export function constrain(x: number, z: number): [number, number] {
  const n = dist(x, z);
  return n > radius ? [(x * radius) / n, (z * radius) / n] : [x, z];
}
// Fit a minimum-area rectangle to each OSM polygon. Only the facade choice
// (one of its four sides) is inferred from the direction to the nearer road.
export const homes = [...area.houses, ...outer.houses].map((points, id) => {
  const mx = points.reduce((a, p) => a + p[0], 0) / points.length,
    mz = points.reduce((a, p) => a + p[1], 0) / points.length;
  const onWest = mx < 7 && Math.abs(mz - westZ(mx)) < Math.abs(mx - mainX(mz));
  const { u, v } = nearestRoad(mx, mz);
  const target =
    id >= originalCount
      ? Math.atan2(u - mx, v - mz)
      : id === 28
        ? Math.PI / 2
        : onWest
          ? mz < westZ(mx)
            ? 0
            : Math.PI
          : mx > mainX(mz)
            ? -Math.PI / 2
            : Math.PI / 2;
  const rects = points.map(([px, pz], i) => {
    const [nx, nz] = points[(i + 1) % points.length];
    const line = Math.atan2(pz - nz, nx - px),
      yaw = line + (Math.round((target - line) / (Math.PI / 2)) * Math.PI) / 2;
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    const X = points.map(([x, z]) => x * c - z * s),
      Z = points.map(([x, z]) => x * s + z * c);
    const u = (Math.min(...X) + Math.max(...X)) / 2,
      v = (Math.min(...Z) + Math.max(...Z)) / 2;
    return {
      x: u * c + v * s,
      z: v * c - u * s,
      w: Math.max(...X) - Math.min(...X),
      d: Math.max(...Z) - Math.min(...Z),
      yaw,
      id,
      points,
      osm: area.wayIds[id] ?? outer.wayIds[id - originalCount],
    };
  });
  const rect = rects.sort((a, b) => a.w * a.d - b.w * b.d)[0];
  return { ...rect, outline: needsOutline(rect.points, rect.w, rect.d) };
});
export const corner = homes[28],
  schools = [8, 11, 12];
export const colliders: {
  x: number;
  z: number;
  w: number;
  d: number;
  c: number;
  s: number;
  top: number;
  outline?: number[][];
  r: number;
}[] = [];
const cells = new Map<number, typeof colliders>();
const cell = (a: number) => Math.floor(a / 20);
const cellKey = (x: number, z: number) => x * 4096 + z;
export function solid(x: number, z: number, w: number, d: number, yaw = 0, top = 4, outline?: number[][]) {
  if (!colliders.length) cells.clear();
  const obj = {
    x,
    z,
    w: w / 2,
    d: d / 2,
    c: Math.cos(yaw),
    s: Math.sin(yaw),
    top,
    outline,
    r: dist(w, d) / 2,
  };
  colliders.push(obj);
  // Include the maximum normal walker / camera margin in each cell.
  const reach = obj.r + 4;
  for (let i = cell(x - reach); i <= cell(x + reach); i++)
    for (let j = cell(z - reach); j <= cell(z + reach); j++) {
      const k = cellKey(i, j);
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k)!.push(obj);
    }
}
export function obstacle(x: number, z: number, pad = settings.motion.bodyRadius, h = 0.05) {
  if (!colliders.length) return false;
  const near = pad > 2.7 ? colliders : cells.get(cellKey(cell(x), cell(z)));
  if (!near) return false;
  for (const o of near) {
    const dx = x - o.x,
      dz = z - o.z;
    if (Math.abs(dx) > o.r + pad * 1.42 || Math.abs(dz) > o.r + pad * 1.42 || o.top < h) continue;
    if (Math.abs(dx * o.c - dz * o.s) >= o.w + pad || Math.abs(dx * o.s + dz * o.c) >= o.d + pad) continue;
    if (!o.outline || footprintDistance(o.outline, x, z) <= pad + 0.067) return true;
  }
  return false;
}
// Soft vegetation only shortens the camera arm. It cannot block movement.
const leaves: { x: number; z: number; r: number; top: number }[] = [];
export function shadeVolume(x: number, z: number, r: number, top: number) {
  if (top > 1.42) leaves.push({ x, z, r, top });
}
export function foliageLimit(
  x: number,
  z: number,
  dx: number,
  dz: number,
  eye: number,
  slope: number,
  max: number,
) {
  let limit = max;
  for (const plant of leaves) {
    const u = plant.x - x,
      v = plant.z - z;
    if (Math.abs(u) > limit + plant.r || Math.abs(v) > limit + plant.r) continue;
    const forward = u * dx + v * dz,
      side = u * dz - v * dx;
    if (forward <= 0 || Math.abs(side) >= plant.r) continue;
    const entry = forward - Math.sqrt(plant.r ** 2 - side ** 2);
    const d = Math.max(0.15, entry - 0.15);
    if (d >= limit || eye + slope * d - height(x + dx * d, z + dz * d) > plant.top + 0.11) continue;
    // Avoid pulling inside the actor if already amidst foliage.
    limit = Math.min(limit, Math.max(1.25, d));
  }
  return limit;
}
export function foundations() {
  leaves.length = 0;
  colliders.length = 0;
  for (const b of homes) {
    // Keep the north recess of the red house usable on foot.
    if(b.id===4){
      const c=Math.cos(b.yaw),s=Math.sin(b.yaw);
      solid(b.x,b.z,b.w+.04,b.d+.04,b.yaw,.32);
      solid(b.x-.86*c-.18*s,b.z+.86*s-.18*c,b.w-2.74+.38,b.d+.46,b.yaw,6.1);
    } else if (b.id === 14) {
      const zz = -0.89,
        depth = b.d / 2 - zz,
        v = (b.d / 2 + zz) / 2;
      const c = Math.cos(b.yaw),
        s = Math.sin(b.yaw);
      solid(b.x + 0.86 * c + v * s, b.z - 0.86 * s + v * c, b.w - 1.72 + 0.4, depth + 0.59, b.yaw, 5.46);
      solid(b.x - (depth * s) / 2, b.z - (depth * c) / 2, b.w + 0.4, b.d - depth + 0.44, b.yaw, 5.04);
    } else solid(b.x, b.z, b.w + 0.4, b.d + 0.44, b.yaw, 7.9, b.outline ? b.points : undefined);
  }
}
export function legal(x: number, z: number, dx: number, dz: number, connected=false): [number, number] {
  for (const [a, b] of [
    [x + dx, z + dz],
    [x + dx, z],
    [x, z + dz],
  ]) {
    if(connected && clearance(a,b)>=0){if(!obstacle(a,b))return [a,b];continue}
    if(connected && dist(x,z)>radius)continue;
    const p = constrain(a, b);
    if (!obstacle(...p)) return p;
  }
  return [x, z];
}
