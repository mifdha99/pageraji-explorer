import { height } from './surface';

// Approximate the loss of skylight beneath overlapping crowns. Accumulate
// density at 50 cm intervals once, then bake a gradient into static colours.
// Keep the physics and the seeded generation of plants independent of this map.
const side = 512;
const cover = new Float32Array(side * side);
export function crown(x, z, radius, opacity) {
  const u = 256 + 2*x, v = 256 + 2*z, r = radius*2;
  const inv = 1/(r*r);
  for (let j = Math.max(0, Math.ceil(v-r)); j <= Math.min(511,v+r); j++) {
    for (let i = Math.max(0, Math.ceil(u-r)); i <= Math.min(511,u+r); i++) {
      const k = Math.max(0, 1 - ((i-u)**2 + (j-v)**2)*inv);
      cover[j*side+i] += opacity*k*k;
    }
  }
}
function density(x,z) {
  const u = 256+2*x, v = 256+2*z;
  const i = Math.floor(u), j = Math.floor(v), a = u-i, b = v-j;
  const k = j*side+i;
  const d = (1-b)*(cover[k]*(1-a)+cover[k+1]*a)
    + b*(cover[k+side]*(1-a)+cover[k+side+1]*a);
  const fade = Math.min(1,(127-Math.max(Math.abs(x),Math.abs(z)))/16);
  return fade*d/(1+d);
}
const ignored = new Set(['far','shadow','bulbs','pools','meadow']);
const masonry = new Set(['cement','teras','solid','palm']);
export function bakeDaylight(meshes) {
  for (const [mesh, id] of meshes) {
    if (ignored.has(id)) continue;
    const g = mesh.geometry, bounds = g.boundingSphere;
    if (Math.max(Math.abs(bounds.center.x),Math.abs(bounds.center.z)) > 127+bounds.radius) continue;
    const pos = g.attributes.position.array, c = g.attributes.color.array;
    const contact = masonry.has(id);
    for (let i=0; i<pos.length; i+=3) {
      const x=pos[i], z=pos[i+2];
      if (Math.abs(x)>=127 || Math.abs(z)>=127) continue;
      const h=Math.max(0,pos[i+1]-height(x,z));
      const shade=density(x,z)*Math.max(0,1-h/7);
      const foot=contact ? 1-0.27*Math.max(0,1-h/0.85) : 1;
      c[i]*=foot*(1-.52*shade);
      c[i+1]*=foot*(1-.44*shade);
      c[i+2]*=foot*(1-.32*shade);
    }
  }
  cover.fill(0);
}
