import area from './area.json';
import gradient from './gradient.json';
import { settings } from './config';

export const { center, radius } = settings;
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const dist = Math.hypot;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const height = (x: number, z: number) => x * gradient.x + z * gradient.z;
export const fromMeters = (x: number, z: number) => [center[0] - z / area.north, center[1] + x / area.east];
export const toMeters = (lat: number, lon: number) => [
  (lon - center[1]) * area.east,
  (center[0] - lat) * area.north,
];
const street = area.main,
  west = area.west;
export const roads = [
  { path: street, width: settings.roads.main, name: 'Jl. Gedong Papak' },
  { path: west, width: settings.roads.west, name: 'Gang barat' },
];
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
export function roadDistance(x: number, z: number) {
  return Math.min(
    Math.abs(x - mainX(z)) - roads[0].width / 2,
    dist(Math.max(x - west[1][0], 0), z - westZ(x)) - roads[1].width / 2,
  );
}
export const groundY = (x: number, z: number) =>
  height(x, z) + (roadDistance(x, z) <= 0.08 ? 0.035 : roadDistance(x, z) < 0.8 ? 0.016 : x > 49 ? 0.025 : 0);
export function currentRoad(x: number, z: number) {
  if (roadDistance(x, z) > 1.8) return 'Sekitar Pageraji';
  return x < 7 && Math.abs(z - westZ(x)) < Math.abs(x - mainX(z)) ? roads[1].name : roads[0].name;
}
export function constrain(x: number, z: number): [number, number] {
  const n = dist(x, z);
  return n > radius ? [(x * radius) / n, (z * radius) / n] : [x, z];
}
// Fit a minimum-area rectangle to each OSM polygon. Only the facade choice
// (one of its four sides) is inferred from the direction to the nearer road.
export const homes = area.houses.map((points, id) => {
  const mx = points.reduce((a, p) => a + p[0], 0) / points.length,
    mz = points.reduce((a, p) => a + p[1], 0) / points.length;
  const onWest = mx < 7 && Math.abs(mz - westZ(mx)) < Math.abs(mx - mainX(mz));
  const target =
    id === 28 ? 0 : onWest ? (mz < westZ(mx) ? 0 : Math.PI) : mx > mainX(mz) ? -Math.PI / 2 : Math.PI / 2;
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
      osm: area.wayIds[id],
    };
  });
  return rects.sort((a, b) => a.w * a.d - b.w * b.d)[0];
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
  r: number;
}[] = [];
export function solid(x: number, z: number, w: number, d: number, yaw = 0, top = 4) {
  colliders.push({ x, z, w: w / 2, d: d / 2, c: Math.cos(yaw), s: Math.sin(yaw), top, r: dist(w, d) / 2 });
}
export function obstacle(x: number, z: number, pad = settings.motion.bodyRadius, h = 0.05) {
  for (const o of colliders) {
    const dx = x - o.x,
      dz = z - o.z;
    if (Math.abs(dx) > o.r + pad * 1.42 || Math.abs(dz) > o.r + pad * 1.42 || o.top < h) continue;
    if (Math.abs(dx * o.c - dz * o.s) < o.w + pad && Math.abs(dx * o.s + dz * o.c) < o.d + pad) return true;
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
    // Reserve the plinth, porch, and roof as solid. Conservative at concave corners.
    solid(b.x, b.z, b.w + 0.4, b.d + 0.44, b.yaw, 7.9);
    if (b === corner) {
      const u = b.d / 2 + 0.66;
      solid(b.x + Math.sin(b.yaw) * u, b.z + Math.cos(b.yaw) * u, 9.8, 1.35, b.yaw, 3.25);
    }
  }
}
export function legal(x: number, z: number, dx: number, dz: number): [number, number] {
  for (const [a, b] of [
    [x + dx, z + dz],
    [x + dx, z],
    [x, z + dz],
  ]) {
    const p = constrain(a, b);
    if (!obstacle(...p)) return p;
  }
  return [x, z];
}
