import { mainX, shopPlan } from './section';
import { height } from './surface';
import { solid, paddySurface } from './geo';

// Each plot starts at a clear stretch of the road. Local +Z faces the road,
// +X goes to the viewer's right. Distances below are in metres.
export function localPoint(p: { x: number; z: number; yaw: number }, u: number, v: number) {
  const c = Math.cos(p.yaw), s = Math.sin(p.yaw);
  return { x: p.x + c * u + s * v, z: p.z - s * u + c * v };
}

function plot(label: string, z: number, side: number, halfWidth: number, depth: number) {
  const yaw = Math.atan((mainX(z+1) - mainX(z-1)) / 2) - side * Math.PI/2;
  return { label, x: mainX(z), z, yaw, halfWidth, depth };
}

const food = plot('Warung makan', -236, 1, 9, 11);
const post = plot('Pos ronda', -134, -1, 6, 11);
const rice = plot('Sawah & saung', 173, -1, 8, 16);
const market = plot('Pasar kecil', 275, 1, 9, 13);
const plots = [food, post, rice, market];

export const villageStops = plots.map(p => ({
  label: p.label, ...localPoint(p, 0, -1.84), yaw: -p.yaw,
  // In portrait keep the sign or the hut inside the narrower view.
  portraitYaw: -p.yaw + (p === food ? -.33 : p === rice ? .26 : 0),
}));

// Leave the front of each stall and the rice beds clear of procedural trees.
export function inVillageYard(x: number, z: number) {
  for (const p of plots) {
    const dx = x - p.x, dz = z - p.z;
    if (Math.abs(dz) > p.halfWidth + 4) continue;
    const c = Math.cos(p.yaw), s = Math.sin(p.yaw);
    const depth = -dx * s - dz * c;
    if (depth > 2.3 && depth < p.depth && Math.abs(dx*c - dz*s) < p.halfWidth) return true;
  }
  return false;
}

type Footprint = [width: number, depth: number, top: number];
export type Placement = {
  model: string; x: number; y: number; z: number; yaw: number;
  block?: Footprint; levelBase?: boolean; shopFloor?: boolean; range: number;
};
const items: Placement[] = [];

function place(p: typeof food, model: string, u: number, depth: number,
  block?: Footprint, turn = 0, lift = 0, range = 55) {
  const { x, z } = localPoint(p, u, -depth);
  const item: Placement = { model, x, y: height(x,z) + lift, z, yaw: p.yaw + turn, block, range };
  items.push(item);
  return item;
}

// Rest a building on the highest corner. Its concrete skirt meets the slope.
function structure(p: typeof food, model: string, u: number, depth: number, size: Footprint) {
  const item = place(p, model, u, depth, size, 0, 0, 104);
  item.levelBase = true;
  for (const i of [-.5,.5]) for (const j of [-.5,.5]) {
    const q = localPoint(item, i*size[0], j*size[1]);
    item.y = Math.max(item.y, height(q.x,q.z));
  }
  item.y += .025;
}

// The existing shop has a raised floor, a counter and a rail for sachets.
function shop(model: string, u: number, v: number, lift: number, block?: Footprint) {
  items.push({ model, ...localPoint(shopPlan,u,v), y: shopPlan.floor+lift,
    yaw: shopPlan.yaw, block, shopFloor: true, range: 20 });
}
shop('gas_cylinder', -.47, 3.46, .003, [.27,.27,.43]);
shop('water_gallon', -.15, 3.46, .003, [.27,.27,.60]);
shop('tea_bottle', 1.83, 3.32, 1.145);
shop('instant_noodle_cup', .16, 3.32, 1.145);
for (const u of [-.88,-.67]) shop('coffee_sachets',u,3.91,2.22);

// The table and its contents share one plane, including on sloping ground.
structure(food, 'warung', -1.5, 7.8, [3.83,3.25,2.95]);
place(food, 'bakso_cart_aluminium', 2.38, 6.55, [1.62,.87,1.95], -.14);
place(food, 'market_umbrella', 4.48, 7.1, [.48,.48,2.35], 0, 0, 66);
place(food, 'wooden_table', 4.55, 5.97, [1.4,.8,.75]);
place(food, 'plastic_chair', 3.48, 5.89, [.45,.48,.88], 1.34);
place(food, 'wooden_chair', 5.6, 5.92, [.45,.5,.93], -1.48);
place(food, 'plastic_stool', 4.36, 5.11, [.36,.36,.46]);
place(food, 'chili_sauce', 4.62, 6.14, undefined, 0, .75, 17);
place(food, 'iced_tea_glass', 4.07, 5.88, undefined, .3, .75, 17);
place(food, 'instant_noodle_cup', 4.21, 6.03, undefined, 0, .75, 17);
place(food, 'tea_bottle', 5.05, 5.96, undefined, 0, .75, 17);
place(food, 'underbone_motorcycle', -4.86, 4.99, [.62,1.88,1.23], .89);
place(food, 'potted_plant', -3.79, 5.72, [.39,.39,.74]);
place(food, 'banana_plant', -5.47, 8.94, [.47,.47,3.5], .56, -.045, 78);
place(food, 'mango_tree', 5.34, 9.7, [.46,.46,5.5], 1, -.03, 100);

structure(post, 'guard_post', 0, 6.36, [2.94,2.56,3.74]);
place(post, 'becak', -3.33, 4.81, [1.28,2.36,1.6], .95);
place(post, 'potted_plant', 1.94, 4.96, [.38,.38,.7], -.26);
place(post, 'bamboo_clump', 3.8, 8.74, [1.05,1.06,7], .94, -.06, 102);
place(post, 'grass_clump', 2.81, 5.76, undefined, 0, -.035, 32);
place(post, 'plastic_stool', -.76, 4.36, [.36,.36,.46]);

// Small terraced plots. Keep the water horizontal and let the mud banks
// descend into the terrain. The low banks can be crossed on foot.
for (const depth of [7.26,13.29]) {
  place(rice, 'paddy_field', -2.76, depth, undefined, 0, .185, 78);
}
structure(rice, 'paddy_hut', 2.52, 8.74, [2.52,2.39,3.03]);
place(rice, 'rice_sheaf', 1.65, 6.39, [.51,.53,.8], .24);
place(rice, 'rice_sheaf', 2.41, 6.26, [.51,.53,.8], -.44);
for (let i=0; i<3; i++) {
  place(rice, 'rice_plants', 4.84, 5.11 + i*1.39, undefined, i*.7, -.032, 46);
  place(rice, 'rice_growing', 6.16, 5.11 + i*1.39, undefined, i*.36, -.034, 46);
}
place(rice, 'boulders', 4.06, 11.66, [3.12,1.75,1.18], .45, -.11);
place(rice, 'coconut_palm', 1.85, 12.45, [.47,.47,8], .3, -.08, 105);
place(rice, 'grass_clump', .89, 5.48, undefined, .6, -.04, 36);

structure(market, 'market_stall', -.23, 7.32, [3.22,2.55,2.6]);
place(market, 'store_shelf', 2.26, 7.11, [1.24,.42,1.61], -.31, 0, 33);
place(market, 'goods_sack', 2.54, 6.13, [1.18,.51,.8], -.23);
place(market, 'wooden_crate', -2.38, 5.96, [.61,.46,.31], .14);
place(market, 'wooden_crate', -2.96, 6.55, [.61,.46,.31], -.5);
place(market, 'market_umbrella', 2.54, 7.95, [.47,.47,2.34], .48);
place(market, 'pickup_truck', -5.63, 7.79, [1.79,4.12,1.77], .47);
place(market, 'plastic_stool', -1.89, 5.45, [.36,.36,.46]);
place(market, 'underbone_motorcycle', 4.6, 5.69, [.62,1.88,1.23], -.92);
place(market, 'banana_plant', 5.49, 9.55, [.47,.47,3.5], 2.31, -.04, 78);

export const villageLayout: readonly Placement[] = items;
export function addVillageObstacles() {
  for (const item of items) {
    if (item.model === 'paddy_field') paddySurface(item.x,item.z,item.y,item.yaw);
    if (!item.block) continue;
    const [w,d,h] = item.block;
    solid(item.x, item.z, w, d, item.yaw, h + item.y - height(item.x,item.z));
  }
}
