import { shopPlan } from './section';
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
  const cos=Math.cos(shopPlan.yaw),sin=Math.sin(shopPlan.yaw);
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
      // Warm bounce from dry soil at the foot of facades. Keep the light
      // gradient continuous along the asphalt under the measured crowns.
      if(contact&&h>.02&&h<2.55){
        const bounce=(1-h/2.55)*(.8-.36*shade);
        c[i]*=1+.139*bounce;c[i+1]*=1+.084*bounce;c[i+2]*=1+.026*bounce;
      }
      // Distance from the open shop canopy to the dark interior.
      // Approximate lost skylight under the overhang in both web renderers.
      if(x>0 && x<7 && z>-15.7 && z<-10.1 && h<4.4){
        const dx=x-shopPlan.x,dz=z-shopPlan.z;
        const u=dx*cos-dz*sin, v=dx*sin+dz*cos;
        if(Math.abs(u)<2.6&&v>1.76&&v<4.56){
          const shade=1-.74*Math.min(1,(4.56-v)/1.91);
          c[i]*=shade;c[i+1]*=shade;c[i+2]*=shade;
        }
      }
      const foot=contact ? 1-0.27*Math.max(0,1-h/0.85) : 1;
      c[i]*=foot*(1-.52*shade);
      c[i+1]*=foot*(1-.44*shade);
      c[i+2]*=foot*(1-.32*shade);
    }
  }
  cover.fill(0);
}
