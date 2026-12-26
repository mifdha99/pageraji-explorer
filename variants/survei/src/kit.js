import * as T from 'three';
import { height, solid } from './geo';
let seed = 71979;
export function seedForLayer(n) {
  seed = n;
}
export function rnd(a = 0, b = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return a + ((b - a) * seed) / 4294967296;
}
export const sample = (a) => a[Math.floor(rnd(0, a.length))];
export const pi = Math.PI,
  tau = pi * 2,
  sin = Math.sin,
  cos = Math.cos;
export function canvasMap(w, h, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d');
  paint(c, w, h);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
const loader = new T.TextureLoader();
export const textureLoads = [];
export const textureErrors = [];
export function imageMap(name) {
  let finish;
  textureLoads.push(new Promise((r) => (finish = r)));
  const m = loader.load(import.meta.env.BASE_URL + '../assets/' + name + '.webp', finish, undefined, () => {
    textureErrors.push(name);
    const pixel = document.createElement('canvas');
    pixel.width = pixel.height = 1;
    const ctx = pixel.getContext('2d');
    ctx.fillStyle = '#ccc';
    ctx.fillRect(0, 0, 1, 1);
    m.image = pixel;
    m.needsUpdate = true;
    finish();
  });
  m.colorSpace = T.SRGBColorSpace;
  m.anisotropy = 4;
  m.wrapS = m.wrapT = T.RepeatWrapping;
  return m;
}
export const mats = {};
export function material(key, options = {}, basic = false) {
  const P = basic ? T.MeshBasicMaterial : T.MeshLambertMaterial;
  return (mats[key] = new P({ side: T.DoubleSide, vertexColors: true, ...options }));
}
material('solid');
material('cement', { map: imageMap('beton') });
material('litter', { map: imageMap('serasah') });
const grasses = imageMap('pematang');
grasses.anisotropy = 1;
material('verge', { map: grasses, alphaTest: 0.46 }, true);
// Atlases keep nearby window frames, doors, walls and planting in the same draw calls.
material('teras', { map: imageMap('teras') });
// Only canopy and large leaves receive dynamic lighting. The smallest tufts use prelit colour.
for (const [id, file] of [
  ['foliage', 'kebun'],
  ['fronds', 'tajuk'],
  ['meadow', 'tajuk'],
]) {
  const map = id === 'meadow' ? mats.fronds.map : imageMap(file);
  map.anisotropy = 1;
  material(id, { map, alphaTest: id === 'meadow' ? 0.72 : 0.52 }, id === 'meadow');
}
export function panel(p, x, y, z, w, h, cell, color = '#fff') {
  const u = (cell % 2) * 0.5,
    v = cell < 2 ? 0.5 : 0;
  const u0 = u + 0.006,
    u1 = u + 0.494,
    v0 = v + 0.006,
    v1 = v + 0.494;
  p.face(
    [x - w / 2, y, z],
    [x + w / 2, y, z],
    [x + w / 2, y + h, z],
    [x - w / 2, y + h, z],
    color,
    cell === 1 ? 'windows' : 'teras',
    null,
    [
      [u0, v0],
      [u1, v0],
      [u1, v1],
      [u0, v1],
    ],
  );
}
// Weathered facing split into masonry courses or stucco bays, mirrored at joins.
export function wall(p, x, y, z, w, h, stone = false, tint = [1.14, 1.12, 1.1]) {
  const n = Math.max(1, Math.round(w / (stone ? 1.44 : 3.3)));
  const f = stone ? 0 : 0.5;
  for (let i = 0; i < n; i++) {
    const x0 = x + w * (i / n - 0.5),
      x1 = x0 + w / n;
    const u = f + (i % 2 ? 0.494 : 0.006),
      u1 = f + (i % 2 ? 0.006 : 0.494),
      v = 0.006 + Math.min(0.488, h * (stone ? 0.32 : 0.135));
    const low = shade(tint, 0.61);
    p.face([x0, y, z], [x1, y, z], [x1, y + h, z], [x0, y + h, z], [low, low, tint, tint], 'teras', null, [
      [u, 0.006],
      [u1, 0.006],
      [u1, v],
      [u, v],
    ]);
  }
}
material('leaf');
material('vehicle');
material('grass', { map: imageMap('grass_ground') });
material('windows', { map: mats.teras.map, emissiveMap: mats.teras.map });
material('bulbs', {}, true);
material(
  'pools',
  {
    map: canvasMap(96, 96, (ctx, w, h) => {
      const g = ctx.createRadialGradient(48, 48, 1, 48, 48, 48);
      g.addColorStop(0, 'rgba(255,191,110,.73)');
      g.addColorStop(0.44, 'rgba(255,159,76,.36)');
      g.addColorStop(1, 'rgba(254,171,78,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }),
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    opacity: 0,
  },
  true,
);
const grooves = imageMap('worn_asphalt_nor_gl'),
  rough = imageMap('worn_asphalt_rough');
grooves.colorSpace = rough.colorSpace = T.NoColorSpace;
export const surface = {
  sheet: { value: null },
  mirrorProjection: { value: new T.Matrix4() },
  reflection: { value: 0 },
  water: { value: 0 },
  rainClock: { value: new T.Vector2() },
  haze: { value: new T.Color() },
  aggregate: { value: imageMap('worn_asphalt') },
};
const paving = (mats.asphalt = new T.MeshStandardMaterial({
  map: imageMap('aerial_asphalt_01'),
  normalMap: grooves,
  normalScale: new T.Vector2(0.52, 0.52),
  roughnessMap: rough,
  roughness: 1,
  vertexColors: true,
  side: T.DoubleSide,
}));
paving.map.anisotropy = 8;
paving.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, surface);
  shader.vertexShader =
    'varying vec4 mirrorCoord; uniform mat4 mirrorProjection;\n' +
    shader.vertexShader.replace(
      '#include <project_vertex>',
      `
 #include <project_vertex>
 mirrorCoord=mirrorProjection*modelMatrix*vec4(transformed,1.);
 `,
    );
  shader.fragmentShader =
    `
 varying vec4 mirrorCoord;
 uniform sampler2D sheet;
 uniform float reflection;
 uniform sampler2D aggregate;
 uniform float water;
 uniform vec2 rainClock;
 uniform vec3 haze;
 float grit(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float patchAt(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(grit(i),grit(i+vec2(1,0)),f.x),mix(grit(i+vec2(0,1)),grit(i+1.),f.x),f.y);
 }
 ` +
    shader.fragmentShader
      .replace(
        '#include <map_fragment>',
        `
 #include <map_fragment>
 vec2 p=vMapUv;
 vec3 worn=texture2D(aggregate,p*1.73+vec2(.37,.05)).rgb;
 float stone=dot(worn, vec3(.24,.66,.10));
 float noiseField=patchAt(p*vec2(4.,1.8))*.6+patchAt(p*vec2(11.,6.))*.26+patchAt(p*58.)*.14;
 float puddle=water*smoothstep(.435,.64,noiseField-.092*stone);
 float tone=dot(diffuseColor.rgb, vec3(.22,.68,.10));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(tone*1.073,tone,tone*.898),.54);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.184,.158,.126)*vColor.rgb,.22);
 diffuseColor.rgb*=clamp(.60+stone*4.4+noiseField*.34,.59,1.62)*(1.-water*.28-puddle*.23);
 `,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `
 #include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.105,puddle);
 `,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `
 #include <normal_fragment_maps>
 normal=normalize(mix(normal,nonPerturbedNormal,puddle*.90));
 `,
      )
      .replace(
        '#include <opaque_fragment>',
        `
 float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 if(water>.01){
   vec3 reflected=haze*.67;
   if(reflection>.0 && mirrorCoord.w>.01){
     vec2 uv=mirrorCoord.xy/mirrorCoord.w*.5+.5;
     float horizon=smoothstep(.0,.055,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
     vec2 wave=(normal.xy-nonPerturbedNormal.xy)*.043+vec2(stone-.05,noiseField-.5)*vec2(.016,.021);
     vec3 mirrored=texture2D(sheet,clamp(uv+wave,.002,.998)).rgb;
     reflected=mix(reflected,mirrored,reflection*horizon);
   }
   // Small wave fronts on wet asphalt follow the surface UVs, not the screen.
   if(rainClock.y>.001 && puddle>.18 && length(vViewPosition)<19.){
     vec2 cell=p*vec2(28.,32.);
     float seed=grit(floor(cell)+.369);
     float age=fract(rainClock.x*2.85+seed*16.);
     vec2 drop=fract(cell)-.5+vec2(.18-seed*.36,.15-fract(seed*5.)*.3);
     float ring=length(drop)-age*(.202+.145*seed);
     float wavelet=(1.-smoothstep(.006,.035+fwidth(ring),abs(ring)))*(1.-age);
     reflected+=(vec3(.061,.081,.099)+.31*reflected)*rainClock.y*wavelet*step(seed,.62);
   }
   float amount=(.12+.82*fres)*(.85*puddle+.14*water);
   outgoingLight=mix(outgoingLight,reflected,amount);
 }
 #include <opaque_fragment>
 `,
      );
};
export function lamplight(p, x, z, y = 5.86) {
  p.bulb(x, y, z, 0.264, 0.076, 0.145, '#fff7d6', 'bulbs', 0);
  p.face(
    [x - 4.9, 0.061, z + 5.4],
    [x + 4.9, 0.061, z + 5.4],
    [x + 4.9, 0.061, z - 5.4],
    [x - 4.9, 0.061, z - 5.4],
    '#fff',
    'pools',
  );
  lamps.push([...p.xz(x, z), y]);
}
export const lamps = [];
material('gravel', { map: imageMap('brown_mud_dry') });
material('roof', { map: imageMap('roof_tiles') });
material('palm', { map: imageMap('palm_tree_bark') });
material(
  'shadow',
  {
    map: canvasMap(128, 128, (c, w, h) => {
      const g = c.createRadialGradient(64, 64, 3, 64, 64, 64);
      g.addColorStop(0, '#1b1720b0');
      g.addColorStop(0.55, '#1b17204a');
      g.addColorStop(1, '#1b172000');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }),
    transparent: true,
    depthWrite: false,
  },
  true,
);
const colors = new Map();
export function shade(color, k = 1) {
  if (typeof color !== 'string') return k === 1 ? color : color.map((v) => v * k);
  if (!colors.has(color)) colors.set(color, new T.Color(color).toArray());
  const a = colors.get(color);
  return k === 1 ? a : [a[0] * k, a[1] * k, a[2] * k];
}
const boxGeo = new T.BoxGeometry(),
  icoGeo = new T.IcosahedronGeometry(1, 0);
const smoothStone=new T.IcosahedronGeometry(1,1);
// Reuse the 24 face vertices on a box. Inset each face in its own plane,
// then stitch twelve bevel strips and close the eight corner triangles.
// Shared edge normals give plaster, timber and cast concrete rounded highlights.
const rimIndices=(()=>{
  const p=boxGeo.attributes.position,n=boxGeo.attributes.normal;
  const result=Array.from(boxGeo.index.array),vertices=[],corners=[];
  for(let i=0;i<24;i++){
    const v=new T.Vector3().fromBufferAttribute(p,i),axis=new T.Vector3().fromBufferAttribute(n,i);
    const key=+(v.x>0)+2*(v.y>0)+4*(v.z>0);
    (corners[key]??=[]).push(i);
    vertices.push(v.multiplyScalar(.82).addScaledVector(axis,.09));
  }
  function tri(a,b,c){
    const A=vertices[a],ab=vertices[b].clone().sub(A),ac=vertices[c].clone().sub(A);
    if(ab.cross(ac).dot(A)<0)result.push(a,c,b);
    else result.push(a,b,c);
  }
  for(let k=0;k<8;k++){
    tri(...corners[k]);
    for(let axis=0;axis<3;axis++){
      if(k&(1<<axis))continue;
      const pair=q=>corners[q].filter(i=>!n.getComponent(i,axis));
      const [a,b]=pair(k),[c,d]=pair(k|(1<<axis));
      tri(a,b,d);tri(a,d,c);
    }
  }
  return result;
})();
export const meshes = [];
// Bake the static scenery once, per material and neighbourhood. Grouping by
// neighbourhood allows frustum culling even on mobile WebGL implementations.
const batches = new Map();
export function flush(scene) {
  for (const [key, b] of batches) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(b.v, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(b.col, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(b.uv, 2));
    g.setIndex(b.i);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const m = new T.Mesh(g, mats[b.name]);
    m.castShadow = ![
      'asphalt',
      'stream',
      'gravel',
      'shadow',
      'grass',
      'far',
      'meadow',
      'litter',
      'verge',
      'pools',
      'bulbs',
      'cracks',
    ].includes(b.name);
    m.receiveShadow = true;
    m.name = b.name;
    m.matrixAutoUpdate = false;
    scene.add(m);
    meshes.push([m, b.name]);
    batches.delete(key);
  }
}
function batch(name, x, z) {
  const sz =
    name === 'verge' || name === 'litter'
      ? 23
      : name === 'far'
        ? 999
        : Math.abs(x) > 125 || Math.abs(z) > 125
          ? 56
          : ['solid', 'vehicle', 'leaf', 'foliage', 'meadow', 'fronds', 'palm'].includes(name)
            ? 21
            : 73;
  const key = name + Math.floor(x / sz + 0.5) + '_' + Math.floor(z / sz + 0.5);
  if (!batches.has(key)) batches.set(key, { name, v: [], col: [], uv: [], i: [] });
  return batches.get(key);
}
export class Plot {
  constructor(x = 0, z = 0, yaw = 0) {
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.c = cos(yaw);
    this.s = sin(yaw);
  }
  xz(x, z) {
    return [this.x + x * this.c + z * this.s, this.z + z * this.c - x * this.s];
  }
  at(x, z, yaw = 0) {
    const child = new Plot(...this.xz(x, z), this.yaw + yaw);
    child.level = this.level;
    return child;
  }
  // A level plinth and roof, with a skirt descending to the local ground.
  levelHouse(w, d, base) {
    this.level = height(this.x, this.z);
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        this.level = Math.max(this.level, height(...this.xz((s * w) / 2, (t * d) / 2)) - base + 0.16);
  }
  block(x, z, w, d, top = 4) {
    solid(...this.xz(x, z), w, d, this.yaw, top);
  }
  vertex(b, x, y, z, col, u, v) {
    const X = this.x + x * this.c + z * this.s,
      Z = this.z + z * this.c - x * this.s;
    const building = this.level !== undefined && !['shadow', 'gravel'].includes(b.name);
    const altitude = building && y > 0.009 ? this.level : height(X, Z) - (building ? 0.07 : 0);
    b.v.push(X, y + altitude, Z);
    b.col.push(col[0], col[1], col[2]);
    b.uv.push(u, v);
  }
  face(a, b, c, d, color, tex = 'solid', tiling = [1, 1], uvs) {
    const ba = batch(tex, ...this.xz(a[0], a[2])),
      i = ba.v.length / 3,
      [u, v] = tiling || [1, 1];
    const uv = uvs || [
        [0, 0],
        [u, 0],
        [u, v],
        [0, v],
      ],
      gradient = Array.isArray(color) && typeof color[0] !== 'number';
    const ps = d ? [a, b, c, d] : [a, b, c];
    for (let j = 0; j < ps.length; j++) {
      const p = ps[j];
      this.vertex(ba, p[0], p[1], p[2], shade(gradient ? color[j] : color), uv[j][0], uv[j][1]);
    }
    ba.i.push(i, i + 1, i + 2);
    if (d) ba.i.push(i, i + 2, i + 3);
  }
  plane(x, y, z, w, h, color, key = 'solid', tiles) {
    this.face(
      [x - w / 2, y - h / 2, z],
      [x + w / 2, y - h / 2, z],
      [x + w / 2, y + h / 2, z],
      [x - w / 2, y + h / 2, z],
      color,
      key,
      tiles,
    );
  }
  ground(x, z, w, d, color, key = 'solid', y = 0.012, tile = 1) {
    this.face(
      [x - w / 2, y, z + d / 2],
      [x + w / 2, y, z + d / 2],
      [x + w / 2, y, z - d / 2],
      [x - w / 2, y, z - d / 2],
      color,
      key,
      [w / tile, d / tile],
    );
  }
  ao(x, z, w, d, y = 0.038) {
    this.ground(x, z, w, d, '#ffffff', 'shadow', y, 1);
    const b = batch('shadow', ...this.xz(x - w / 2, z + d / 2));
    b.uv.splice(-8, 8, 0, 0, 1, 0, 1, 1, 0, 1);
  }
  box(x, y, z, w, h, d, color, key = 'solid', tile = 1) {
    const b = batch(key, ...this.xz(x, z)),
      i = b.v.length / 3,
      g = boxGeo.attributes;
    const thin=Math.min(w,h,d);
    const nearby=Math.abs(this.x)<132&&Math.abs(this.z)<142;
    const r=thin>.018&&(nearby||thin>.19&&Math.abs(this.x)<88)?
        Math.min(.22*thin,thin>.58?.065:.032):0;
    const base = shade(color),
      low = shade(base, y <= h * 0.52 ? 0.64 : 0.91);
    for (let k = 0; k < 24; k++) {
      const u = g.position.getX(k),
        v = g.position.getY(k),
        q = g.position.getZ(k);
      this.vertex(
        b,
        x + u * (w - (k<8?0:2*r)),
        y + v * (h - (k>=8&&k<16?0:2*r)),
        z + q * (d - (k>=16?0:2*r)),
        v < 0 ? low : base,
        (g.uv.getX(k) * (k < 8 ? d : w)) / tile,
        (g.uv.getY(k) * (k >= 8 && k < 16 ? d : h)) / tile,
      );
    }
    for (const k of r?rimIndices:boxGeo.index.array) b.i.push(i + k);
  }
  bulb(x, y, z, w, h, d, color, key = 'leaf', jitter = 0.08) {
    const b = batch(key, ...this.xz(x, z)),
      g = (Math.max(w,h,d)>.067 && Math.hypot(this.x+x,this.z+z)<102 ? smoothStone : icoGeo).attributes.position,
      i = b.v.length / 3;
    const c = shade(color),
      j = rnd(-1, 1);
    for (let k = 0; k < g.count; k++) {
      const u = g.getX(k),
        v = g.getY(k),
        q = g.getZ(k),
        f = 1 + jitter * sin(21 * u - 56 * v + 93 * q + 5 * j);
      this.vertex(b, x + u * w * f, y + v * h * f, z + q * d * f, shade(c, 0.87 + 0.28 * v + 0.06 * f), u, v);
      b.i.push(i + k);
    }
  }
  rod(a, b, r, q, color, n = 6, key = 'solid', repeat = 1) {
    if(n>=5 && Math.max(r,q)>=.041 && Math.abs(this.x+a[0])<95 && Math.abs(this.z+a[2])<123)
      n=Math.max(n,Math.max(r,q)>.085?14:10);
    const dir = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    const A = new T.Vector3(Math.abs(dir.x) < 0.8 ? 1 : 0, Math.abs(dir.x) < 0.8 ? 0 : 1, 0)
      .cross(dir)
      .normalize();
    const B = new T.Vector3().crossVectors(dir, A),
      ba = batch(key, ...this.xz(a[0], a[2])),
      i = ba.v.length / 3;
    const c = shade(color),
      lo = shade(c, 0.86);
    for (let k = 0; k <= n; k++) {
      const u = cos((tau * k) / n),
        v = sin((tau * k) / n),
        x = u * A.x + v * B.x,
        y = u * A.y + v * B.y,
        z = u * A.z + v * B.z;
      this.vertex(ba, a[0] + x * r, a[1] + y * r, a[2] + z * r, lo, k / n, 0);
      this.vertex(ba, b[0] + x * q, b[1] + y * q, b[2] + z * q, c, k / n, repeat);
      let j = i + k * 2;
      if (k < n) ba.i.push(j, j + 2, j + 1, j + 2, j + 3, j + 1);
    }
  }
  post(x, z, r, h, c, n = 7, key = 'solid') {
    this.rod([x, 0, z], [x, h, z], r, r * 0.88, c, n, key, Math.max(h / 3, 1));
  }
}
export const root = new Plot();
export function label(key, lines, bg, color, ratio = 3, extra = null) {
  const map = canvasMap(1024, Math.round(1024 / ratio), (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = color;
    c.lineWidth = 5;
    c.strokeRect(12, 12, w - 24, h - 24);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = color;
    for (const [line, pos, size, fg] of lines) {
      c.fillStyle = fg || color;
      c.font = 'bold ' + Math.round(h * size) + 'px sans-serif';
      c.fillText(line, w / 2, h * pos, w * 0.91);
    }
    if (extra) extra(c, w, h);
  });
  material(key, { map });
  return key;
}
