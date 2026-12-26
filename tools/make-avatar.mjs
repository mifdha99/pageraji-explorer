// Original articulated glTF. Local -Z is forward. Y is up, in metres.
import fs from 'node:fs';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
const scene = new T.Scene(),
  { sin, cos, PI: pi } = Math;
const clothes = new Map(),
  library = new Map();
function joint(parent, x = 0, y = 0, z = 0) {
  const obj = new T.Group();
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
const actor = joint(scene),
  hips = joint(actor, 0, 0.897, 0),
  chest = joint(hips, 0, 0.063, 0);
function mesh(g, b, c, x, y, z) {
  if (!clothes.has(c))
    clothes.set(
      c,
      new T.MeshStandardMaterial({
        color: c,
        roughness: c === '#b66c46' ? 0.57 : c === '#ae582f' ? 0.53 : 0.86,
      }),
    );
  const m = new T.Mesh(g, clothes.get(c));
  m.position.set(x, y, z);
  b.add(m);
  return m;
}
function box(b, c, x, y, z, w, h, d, r = 0.02) {
  const k = [w, h, d, r].join();
  if (!library.has(k))
    library.set(k, new RoundedBoxGeometry(w,h,d,1,Math.min(.27*Math.min(w,h,d),r)));
  return mesh(library.get(k), b, c, x, y, z);
}
const sphere = new T.SphereGeometry(1, 16, 10);
function oval(b, c, x, y, z, w, h, d) {
  const m = mesh(sphere, b, c, x, y, z);
  m.scale.set(w, h, d);
  return m;
}
function cone(b, c, x, y, z, r1, r2, h) {
  return mesh(new T.CylinderGeometry(r1, r2, h, 10), b, c, x, y, z);
}
// Garment panels are wrapped around asymmetrical sections in joint coordinates.
// Cell 0 jacket, 1 denim, 2 backpack, 3 woven cap. UVs use a lower-left origin.
const fabric = new T.MeshStandardMaterial({ roughness: 0.8, vertexColors: true });
fabric.name = 'Kain';
const trim = new T.MeshStandardMaterial({ roughness: 0.69, vertexColors: true });
trim.name = 'Jahitan';
const signPow = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e);
function tailor(group, cell, rows, opts = {}) {
  const {
    n = 24,
    round = 0.93,
    wrinkle = 0,
    v0 = 0,
    v1 = 1,
    tone = 1,
    flip = false,
    tint = '#ffffff',
    front = false,
  } = opts;
  const g = new T.BufferGeometry(),
    verts = [],
    uv = [],
    index = [],
    colors = [];
  const C = new T.Color(tint);
  const first = rows[0][0],
    length = rows.at(-1)[0] - first;
  for (let k = 0; k < rows.length; k++) {
    const [y, rx, rz, z = 0, x = 0, r = 1] = rows[k],
      f = (y - first) / length;
    for (let i = 0; i <= n; i++) {
      const a = (i / n - 0.5) * pi * 2,
        xx = signPow(sin(a), round),
        zz = signPow(cos(a), round);
      const w =
        wrinkle * (0.58 * sin(3 * a + f * 24) + 0.42 * cos(k * 2.23 + a * 4) + 0.31 * sin(7 * a + f * 52));
      const u = front ? 0.5 + xx * 0.5 : i / n;
      const col = tone * r * (0.91 + 0.09 * f + 0.84 * w) * (front && zz < 0 ? 0.45 : 1);
      const offset = wrinkle * 0.14 * sin(a * 2 + f * 19);
      verts.push(x + rx * xx * (1 + w), y + offset, z + rz * zz * (1 + w * 0.84));
      colors.push(C.r * col, C.g * col, C.b * col);
      uv.push(
        0.5 * (cell % 2) + 0.005 + 0.49 * (flip ? 1 - u : u),
        cell < 2 ? 0.505 + 0.49 * (v0 + (v1 - v0) * f) : 0.005 + 0.49 * (v0 + (v1 - v0) * f),
      );
      const j = k * (n + 1) + i;
      if (i < n && k > 0) index.push(j - n - 1, j - n, j, j, j - n, j + 1);
    }
  }
  const N = n + 1,
    top = N * (rows.length - 1);
  for (let i = 1; i < n - 1; i++) index.push(0, i+1, i, top, top + i, top + i+1);
  for (const [name, v, size] of [
    ['position', verts, 3],
    ['color', colors, 3],
    ['uv', uv, 2],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(v, size));
  g.setIndex(index);
  g.computeVertexNormals();
  const o = new T.Mesh(g, fabric);
  // Use a separate plain-knit material on the shirt. Preserve wrinkles.
  if (cell===0) {
    const color=g.attributes.color;
    for(let j=0;j<color.count;j++){
      const q=color.getX(j)/tone;
      color.setXYZ(j,q*.84,q*.86,q*.91);
    }
    o.userData.cotton=true;
  }
  group.add(o);
  return o;
}
const skin = '#cfaa92',
  black = '#201f1c',
  rubber = '#312e28',
  brass = '#c0a984',
  warm = '#955026',
  stitch = '#89633e',
  khaki = '#3c4031';
function strap(parent, start, end, w, d, c) {
  const a = new T.Vector3(...start),
    b = new T.Vector3(...end),
    mid = a.clone().lerp(b, 0.5);
  const o = box(parent, c, mid.x, mid.y, mid.z, w, a.distanceTo(b) + 0.005, d);
  o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize());
  return o;
}
tailor(
  hips,
  1,
  [
    [-0.11, 0.147, 0.084, 0.017],
    [-0.068, 0.175, 0.126, 0.01],
    [-0.018, 0.185, 0.136, 0.006],
    [0.074, 0.181, 0.123],
  ],
  { v0: 0.76, tone: .47, round: 0.85 },
);
tailor(
  chest,
  0,
  [
    [-0.052, 0.187, 0.128, 0.004, 0, 0.65],
    [-0.033, 0.204, 0.141, 0.003],
    [-0.012, 0.207, 0.139],
    [0.006, 0.196, 0.132],
    [0.032, 0.205, 0.145],
    [0.074, 0.193, 0.13],
    [0.112, 0.187, 0.129, 0.005],
    [0.161, 0.179, 0.129, 0.013],
    [0.245, 0.194, 0.137, 0.012],
    [0.321, 0.207, 0.146],
    [0.39, 0.217, 0.133, -0.008],
    [0.437, 0.21, 0.115],
    [0.475, 0.157, 0.101],
    [0.486, 0.116, 0.093],
    [0.497, 0.091, 0.076, -.006],
  ],
  { n: 32, tone: 1.33, wrinkle: 0.025 },
);
// Generic neck belongs to the existing articulated chest.
tailor(chest,0,[[.48,.134,.1,-.005,0,.78],[.487,.123,.098,-.006],[.494,.119,.098,-.006],[.505,.102,.092,-.007],[.509,.088,.084,-.007],[.51,.078,.074,-.007,0,.67]],{n:40});
cone(chest, skin, 0, .547, -.015, .059, .071, .114);
const head = joint(chest, 0, 0.535, -0.023);
function profile(parent,c,rows,n=20){
 const o=tailor(parent,3,rows,{n:Math.max(24,n),round:.97});
 o.geometry.deleteAttribute('color');
 o.material=new T.MeshStandardMaterial({color:c});return o;
}
// Original generic sculpted head, independent of photographic material.
profile(head, skin, [
  [0.018, 0.028, 0.038, -0.064],
  [0.032, 0.047, 0.058, -0.047],
  [0.064, 0.071, 0.077, -0.024],
  [0.095, 0.08, 0.091, -0.01],
  [0.127, 0.085, 0.097, -0.007],
  [0.152, 0.083, 0.097, -0.005],
  [0.194, 0.082, 0.094],
  [0.229, 0.063, 0.075],
  [0.248, 0.032, 0.052],
]);
profile(
  head,
  '#221912',
  [
    [0.054, 0.046, 0.039, 0.052],
    [0.069, 0.063, 0.05, 0.05],
    [0.102, 0.084, 0.062, 0.045],
    [0.138, 0.091, 0.085, 0.022],
    [0.179, 0.091, 0.103, 0.005],
    [0.22, 0.086, 0.09],
    [0.257, 0.049, 0.055],
  ],
  18,
);
for (let i = 0; i < 16; i++) {
  const a = (i - 7.5) * 0.181;
  oval(
    head,
    i % 3 ? '#211b17' : '#35221a',
    sin(a) * 0.074,
    0.087 + 0.007 * sin(i * 3),
    cos(a) * 0.081 + 0.013,
    0.011,
    0.031 + 0.006 * cos(i * 7),
    0.012,
  ).rotation.x = 0.24 * cos(a);
}
for (const s of [-1, 1]) {
  oval(head, skin, s * 0.085, 0.11, 0.002, 0.015, 0.031, 0.019);
  oval(head, '#804329', s * 0.096, 0.111, 0.001, 0.005, 0.02, 0.012);
  oval(head, '#563324', s * 0.035, 0.134, -0.096, 0.017, 0.0057, 0.0043);
  oval(head, '#261d17', s * 0.035, 0.134, -0.099, 0.0055, 0.005, 0.004);
  box(head, '#38221d', s * 0.035, 0.148, -0.099, 0.039, 0.006, 0.004).rotation.z = s * 0.093;
}
oval(head, '#b47250', 0, 0.117, -0.104, 0.011, 0.024, 0.01);
oval(head, skin, 0, 0.103, -0.108, 0.015, 0.01, 0.012);
oval(head, '#763e32', 0, 0.077, -0.103, 0.021, 0.004, 0.004);
tailor(
  head,
  3,
  [
    [0.155, 0.096, 0.111, -0.001, 0, 0.54],
    [0.166, 0.098, 0.112],
    [0.177, 0.097, 0.112],
    [0.197, 0.098, 0.108],
    [0.228, 0.092, 0.1],
    [0.254, 0.074, 0.087],
    [0.272, 0.045, 0.057],
    [0.281, 0.015, 0.019],
  ],
  { n: 24, wrinkle: 0.013, tone: 0.63 },
);
oval(head, khaki, 0, 0.165, -0.112, 0.102, 0.008, 0.082).rotation.x = -0.17;
oval(head, '#353931', 0, 0.28, 0, 0.011, 0.004, 0.011);
oval(head, '#211d18', 0, 0.171, 0.111, 0.043, 0.019, 0.003);
box(head, stitch, 0, 0.166, 0.116, 0.083, 0.009, 0.005);
box(head, brass, 0.021, 0.166, 0.12, 0.012, 0.01, 0.005);

const limbs = [];
for (const s of [-1, 1]) {
  const arm = joint(chest, s * 0.208, 0.409, 0.002),
    elbow = joint(arm, 0, -0.288, 0);
  tailor(arm,0,[[-.217,.081,.086,0,0,.71],[-.203,.084,.087],[-.17,.081,.089],
    [-.133,.077,.086],[-.095,.083,.092],[-.012,.082,.089,0,-.018*s],[.037,.059,.067,0,-.025*s],[.063,.021,.033,0,-.042*s]],
    {wrinkle:.036,flip:s<0});
  profile(arm,skin,[[-.333,.03,.031],[-.299,.044,.044],[-.249,.046,.052],[-.153,.057,.063],[-.098,.055,.059]],12);
  profile(elbow,skin,[[-.282,.029,.031],[-.239,.032,.035],[-.139,.043,.046],[-.074,.05,.051],[-.028,.048,.047],[.015,.042,.041],[.038,.023,.024]],14);
  if (s === -1) cone(elbow, black, 0, -0.269, 0, 0.044, 0.044, 0.026);
  oval(elbow, skin, 0, -0.309, -0.004, 0.029, 0.062, 0.044);
  for (let j = 0; j < 4; j++) {
    const finger = oval(
      elbow,
      skin,
      -s * 0.008,
      -0.358 + 0.008 * Math.abs(j - 1),
      -0.032 + 0.018 * j,
      0.012,
      0.039 - 0.005 * Math.abs(j - 1),
      0.011,
    );
    finger.rotation.z = -s * 0.49;
    finger.rotation.x = 0.12 + j * 0.065;
  }
  oval(elbow, skin, -s * 0.021, -0.318, -0.043, 0.015, 0.041, 0.014).rotation.x = 0.42;
  const thigh = joint(hips, s * 0.093, -0.008, 0),
    shin = joint(thigh, 0, -0.39, 0),
    foot = joint(shin, 0, -0.377, 0);
  tailor(
    thigh,
    1,
    [
      [-0.427, 0.071, 0.069],
      [-0.396, 0.078, 0.075],
      [-0.372, 0.074, 0.08],
      [-0.349, 0.083, 0.088],
      [-0.318, 0.079, 0.082],
      [-0.266, 0.084, 0.091],
      [-0.2, 0.087, 0.099],
      [-0.14, 0.092, 0.11],
      [-0.073, 0.098, 0.119],
      [0.014, 0.097, 0.121],
      [0.059, 0.081, 0.109],
    ],
    { flip: s < 0, wrinkle: 0.044, tone: .54, v0: 0.445 },
  );
  tailor(
    shin,
    1,
    [
      [-0.359, 0.059, 0.068],
      [-0.343, 0.072, 0.069],
      [-0.321, 0.061, 0.063],
      [-0.289, 0.068, 0.071],
      [-0.268, 0.055, 0.062],
      [-0.217, 0.061, 0.066, 0.007],
      [-0.155, 0.068, 0.076, 0.014],
      [-0.094, 0.073, 0.078, 0.012],
      [-0.06, 0.08, 0.083],
      [-0.043, 0.072, 0.075],
      [-0.017, 0.082, 0.082],
      [0.016, 0.078, 0.077],
      [0.044, 0.072, 0.071],
    ],
    { wrinkle: 0.066, flip: s < 0, tone: .49, v1: 0.58 },
  );
  const shoe = (color, y, width, len, depth) => box(foot, color, 0, y, -0.056, width, depth, len, 0.028);
  shoe('#342e26', -0.1, 0.135, 0.294, 0.024);
  shoe('#f5f3e7', -0.082, 0.141, 0.299, 0.033);
  profile(
    foot,
    '#262830',
    [
      [-0.072, 0.066, 0.147, -0.056],
      [-0.048, 0.068, 0.149, -0.056],
      [-0.022, 0.065, 0.133, -0.043],
      [0.005, 0.063, 0.104, -0.02],
      [0.043, 0.061, 0.078, 0.01],
      [0.069, 0.058, 0.072, 0.008],
    ],
    16,
  );
  box(foot, stitch, 0, -0.015, 0.081, 0.058, 0.084, 0.012);
  box(foot, black, 0, 0.029, 0.086, 0.023, 0.068, 0.008);
  for (let i = 0; i < 4; i++)
    box(foot, brass, 0, 0.032 - i * 0.013, -0.072 - i * 0.019, 0.079, 0.007, 0.008).rotation.y =
      i % 2 ? 0.1 : -0.1;
  limbs.push({ s, arm, elbow, thigh, shin, foot });
}

const names = ['Root', 'Pelvis', 'Chest', 'Head'];
const joints = [actor, hips, chest, head];
for (const { s, arm, elbow, thigh, shin, foot } of limbs) {
  joints.push(arm, elbow, thigh, shin, foot);
  for (const part of ['UpperArm', 'Forearm', 'Thigh', 'Calf', 'Shoe']) names.push(part + (s < 0 ? 'L' : 'R'));
}
joints.forEach((j, i) => (j.name = names[i]));
// Merge the three material groups independently per articulated part.
for (const j of joints)
  for (const textured of [true, false,'cotton']) {
    const parts = [];
    for (const m of [...j.children]) {
      if (!m.isMesh || (m.userData.cotton ? 'cotton' : m.material === fabric) !== textured) continue;
      m.updateMatrix();
      const g = m.geometry.index ? m.geometry.clone() : mergeVertices(m.geometry);
      g.clearGroups();
      g.applyMatrix4(m.matrix);
      if (!textured) {
        const rgb = new Float32Array(g.attributes.position.count * 3);
        for (let i = 0; i < rgb.length; i += 3) m.material.color.toArray(rgb, i);
        g.setAttribute('color', new T.BufferAttribute(rgb, 3));
      }
      parts.push(g);
      j.remove(m);
    }
    if (parts.length) j.add(new T.Mesh(mergeGeometries(parts, false), textured===true ? fabric : trim));
  }
// Solve both knee chains from ankle targets. The foot on the ground moves
// backwards in local space at the speed at which the root travels forward.
function pose(t, mode) {
  const walk = mode !== 'Idle',
    run = mode === 'Run';
  const q = t * pi * 2;
  const swing = walk ? cos(q) : 0;
  hips.rotation.y = walk ? 0.043 * swing : 0.02 * sin(q);
  hips.position.y = walk
    ? run
      ? 0.76 + 0.059 * sin(q + 0.54) ** 2
      : 0.802 + 0.052 * sin(q) ** 2
    : 0.872 + 0.003 * sin(q);
  hips.position.x = walk ? 0.024 * sin(q) : 0.018 + 0.007 * sin(q);
  chest.rotation.y = -0.19 * swing + (walk ? 0 : 0.05 * sin(q));
  chest.rotation.x = run ? -0.22 : walk ? -0.079 : -0.034;
  chest.rotation.z = walk ? 0.022 * sin(q) : -0.023 + 0.011 * sin(q);
  head.rotation.x = -chest.rotation.x * 0.91 + 0.021 * sin(q * 2);
  head.rotation.y = walk ? 0.105 * swing : 0.09 * sin(q);

  for (const { s, arm, elbow, thigh, shin, foot } of limbs) {
    const phase = (t + (s === 1 ? 0 : 0.5)) % 1;
    const contact = run ? 0.328 : 0.5;
    const step = run ? 0.84 : 0.7;
    const air = walk ? Math.max(0, (phase - contact) / (1 - contact)) : 0;
    const lift = walk ? (run ? 0.29 : 0.09) * sin(pi * air) ** 2 : 0;
    const forward = walk ? step * (air ? -0.5 * cos(pi * air) : 0.5 - phase / contact) : s * 0.059;
    const y = hips.position.y - 0.008 - 0.112 - lift;
    const a = 0.39,
      b = 0.377;
    const bend = Math.acos(T.MathUtils.clamp((forward ** 2 + y ** 2 - a * a - b * b) / (2 * a * b), -1, 1));
    thigh.rotation.z = walk ? -0.023 * s : 0.091 * s - 0.021;
    foot.rotation.z = -thigh.rotation.z;
    foot.rotation.y = walk ? -0.03 * s : -0.129 * s;
    elbow.rotation.z = walk ? 0 : -s * 0.106;
    thigh.rotation.x = Math.atan2(forward, y) + Math.atan2(b * sin(bend), a + b * cos(bend));
    shin.rotation.x = -bend;
    foot.rotation.x = bend - thigh.rotation.x - (run ? 0.55 : 0.24) * sin(pi * air) ** 2;
    arm.rotation.z = s * (run ? 0.154 : walk ? 0.113 : 0.148) + 0.023 * sin(q) + (walk ? 0 : 0.013);
    arm.rotation.x =
      -s * swing * (run ? 0.71 : 0.34) - (run ? 0.41 : walk ? 0.14 : 0.169 + s * 0.074 + 0.021 * sin(q));
    elbow.rotation.x = run ? 1.29 : walk ? 0.42 : 0.345 + s * 0.044 + 0.037 * sin(q);
  }
}
const clips = [];
for (const [name, duration] of [
  ['Idle', 4],
  ['Walk', 1.4 / 1.58],
  ['Run', 0.84 / (0.328 * 4.5)],
]) {
  const times = [],
    channels = joints.slice(1).map((j) => ({ j, p: [], r: [] }));
  for (let i = 0; i <= 48; i++) {
    pose(i / 48, name);
    times.push((duration * i) / 48);
    for (const { j, p, r } of channels) {
      p.push(...j.position.toArray());
      r.push(...j.quaternion.toArray());
    }
  }
  const tracks = channels.flatMap(({ j, p, r }) => [
    new T.VectorKeyframeTrack(j.name + '.position', times, p),
    new T.QuaternionKeyframeTrack(j.name + '.quaternion', times, r),
  ]);
  clips.push(new T.AnimationClip(name, duration, tracks).optimize());
}
pose(0, 'Idle');
console.log(new T.Box3().setFromObject(scene, true).getSize(new T.Vector3()));
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf;
      this.onloadend?.();
    });
  }
};
const out = await new GLTFExporter().parseAsync(scene, { binary: true, animations: clips, trs: true });
fs.writeFileSync(new URL('../public/assets/penjelajah.glb', import.meta.url), new Uint8Array(out));
console.log(out.byteLength, 'bytes');
