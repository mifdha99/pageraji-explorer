// Original articulated glTF. Local -Z is forward. Y is up, in metres.
import fs from 'node:fs';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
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
    library.set(k, r >= 0.025 ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d));
  return mesh(library.get(k), b, c, x, y, z);
}
const sphere = new T.SphereGeometry(1, 13, 9);
function oval(b, c, x, y, z, w, h, d) {
  const m = mesh(sphere, b, c, x, y, z);
  m.scale.set(w, h, d);
  return m;
}
function cone(b, c, x, y, z, r1, r2, h) {
  return mesh(new T.CylinderGeometry(r1, r2, h, 14), b, c, x, y, z);
}
const skin = '#b66c46',
  black = '#161c26',
  denim = '#26333e',
  blue = '#35434d',
  sole = '#ece3d0',
  hair = '#271f21';
const saffron = '#c67539',
  amber = '#a85026',
  pack = '#303e37',
  canvas = '#536253',
  leather = '#ae582f';
oval(hips, denim, 0, 0.018, 0, 0.188, 0.114, 0.137);
// Jacket, seams, hood and collar.
cone(chest, saffron, 0, 0.233, 0, 0.222, 0.176, 0.454).scale.z = 0.684;
oval(chest, saffron, 0, 0.43, 0, 0.237, 0.103, 0.14);
cone(chest, amber, 0, 0.024, 0, 0.192, 0.195, 0.048).scale.z = 0.72;
box(chest, black, 0, 0.237, -0.146, 0.013, 0.461, 0.014);
box(chest, sole, 0, 0.424, -0.163, 0.023, 0.049, 0.014);
oval(chest, amber, 0, 0.485, 0.111, 0.235, 0.088, 0.151);
oval(chest, saffron, 0, 0.511, 0.113, 0.229, 0.076, 0.144);
cone(chest, skin, 0, 0.544, 0, 0.076, 0.088, 0.146);
const head = joint(chest, 0, 0.546, 0);
oval(head, skin, 0, 0.149, -0.016, 0.144, 0.173, 0.149);
box(head, skin, 0, 0.099, -0.078, 0.209, 0.163, 0.156, 0.069);
oval(head, skin, 0, 0.115, -0.16, 0.026, 0.024, 0.027);
oval(head, hair, 0, 0.204, 0.019, 0.155, 0.149, 0.149);
for (let i = 0; i < 11; i++) {
  const a = (i / 10 - 0.5) * pi * 1.06;
  oval(head, hair, sin(a) * 0.118, 0.106 + 0.013 * cos(5 * i), cos(a) * 0.115 + 0.021, 0.041, 0.062, 0.036);
}
for (const s of [-1, 1]) {
  oval(head, skin, 0.139 * s, 0.122, -0.014, 0.027, 0.042, 0.024);
  oval(head, black, 0.062 * s, 0.151, -0.153, 0.012, 0.016, 0.011);
  box(head, hair, 0.061 * s, 0.181, -0.144, 0.047, 0.009, 0.014).rotation.z = 0.1 * s;
  box(head, hair, 0.14 * s, 0.174, -0.055, 0.018, 0.087, 0.032);
}
box(head, '#744135', 0, 0.069, -0.161, 0.054, 0.006, 0.008);
// Soft baseball cap with curved brim and adjustable band.
oval(head, '#25312f', 0, 0.265, 0.002, 0.169, 0.111, 0.172);
oval(head, pack, 0, 0.247, -0.144, 0.178, 0.021, 0.129).rotation.x = -0.14;
cone(head, '#232e2b', 0, 0.241, 0.004, 0.168, 0.17, 0.054);
box(head, leather, 0, 0.226, 0.174, 0.089, 0.024, 0.013);
oval(head, canvas, 0, 0.373, 0.001, 0.017, 0.01, 0.017);
const bag = joint(chest, 0, 0.251, 0.158);
box(bag, '#172e38', 0, 0, 0.022, 0.37, 0.427, 0.163, 0.074);
box(bag, pack, 0, 0.006, 0.049, 0.35, 0.436, 0.181, 0.069);
box(bag, canvas, 0, 0.136, 0.079, 0.365, 0.156, 0.176, 0.055);
box(bag, '#16343b', 0, 0.062, 0.171, 0.292, 0.011, 0.014);
box(bag, leather, 0, 0.15, 0.171, 0.082, 0.059, 0.009, 0.008);
box(bag, '#f8d693', 0, 0.149, 0.178, 0.042, 0.011, 0.006);
box(bag, canvas, 0, -0.081, 0.142, 0.293, 0.185, 0.084, 0.031);
box(bag, '#0b404a', 0, -0.019, 0.185, 0.217, 0.009, 0.011);
box(bag, '#e6b462', 0.092, -0.038, 0.191, 0.012, 0.039, 0.01);
box(bag, leather, 0, -0.178, 0.048, 0.36, 0.085, 0.187, 0.029);
const limbs = [];
for (const s of [-1, 1]) {
  box(chest, black, s * 0.157, 0.395, -0.008, 0.075, 0.224, 0.3, 0.053).rotation.z = -s * 0.123;
  box(chest, saffron, s * 0.14, 0.362, -0.018, 0.066, 0.201, 0.263, 0.04);
  box(bag, black, s * 0.112, 0.044, 0.18, 0.031, 0.076, 0.019);
  box(bag, '#bcb9a7', s * 0.112, 0.042, 0.193, 0.041, 0.032, 0.013);
  box(bag, pack, s * 0.183, -0.068, 0.055, 0.065, 0.18, 0.134);
  if (s === 1) {
    cone(bag, '#669aa0', 0.181, 0.056, 0.069, 0.039, 0.039, 0.134);
    cone(bag, '#f3cc73', 0.181, 0.133, 0.069, 0.028, 0.028, 0.03);
  }
  const arm = joint(chest, s * 0.236, 0.406, 0);
  arm.rotation.z = s * 0.092;
  oval(arm, saffron, 0, -0.03, 0, 0.098, 0.108, 0.103);
  cone(arm, saffron, 0, -0.151, 0, 0.095, 0.077, 0.259);
  oval(arm, saffron, 0, -0.267, 0, 0.079, 0.083, 0.088);
  const elbow = joint(arm, 0, -0.277, 0);
  cone(elbow, saffron, 0, -0.117, 0, 0.079, 0.061, 0.22);
  cone(elbow, amber, 0, -0.218, 0, 0.066, 0.059, 0.052);
  if (s === -1) cone(elbow, black, 0, -0.251, 0, 0.061, 0.061, 0.039);
  oval(elbow, skin, 0, -0.309, -0.009, 0.049, 0.088, 0.054);
  oval(elbow, skin, -0.026 * s, -0.29, -0.05, 0.025, 0.043, 0.024);
  const thigh = joint(hips, 0.094 * s, -0.008, 0);
  thigh.rotation.z = s * 0.025;
  cone(thigh, denim, 0, -0.188, 0, 0.106, 0.078, 0.375);
  oval(thigh, denim, 0, -0.008, 0, 0.104, 0.117, 0.113);
  box(thigh, blue, s * 0.083, -0.218, 0.007, 0.022, 0.162, 0.14, 0.009);
  box(thigh, denim, s * 0.094, -0.163, 0.009, 0.021, 0.047, 0.15, 0.01);
  const shin = joint(thigh, 0, -0.39, 0);
  oval(shin, denim, 0, 0, 0, 0.079, 0.092, 0.091);
  cone(shin, denim, 0, -0.192, 0, 0.08, 0.057, 0.372);
  cone(shin, blue, 0, -0.335, 0, 0.066, 0.064, 0.061);
  const foot = joint(shin, 0, -0.377, 0);
  box(foot, sole, 0, -0.08, -0.054, 0.15, 0.064, 0.293, 0.028);
  box(foot, '#303b43', 0, -0.036, -0.054, 0.146, 0.091, 0.289, 0.039);
  box(foot, '#404e55', 0, -0.004, -0.019, 0.148, 0.108, 0.209, 0.036);
  box(foot, amber, 0, -0.018, 0.088, 0.067, 0.06, 0.015);
  for (let i = 0; i < 3; i++) box(foot, sole, 0, 0.021 - i * 0.01, -0.077 - i * 0.026, 0.094, 0.011, 0.013);
  limbs.push({ s, arm, elbow, thigh, shin, foot });
}
// Slightly tapered silhouette, fabric seams, smaller skull and hand details.
head.scale.set(0.7, 0.75, 0.73);
head.position.y = 0.56;
bag.scale.set(0.9, 0.97, 0.86);
bag.rotation.x = -0.055;
for (const { s, arm, elbow, thigh, shin } of limbs) {
  arm.position.x = s * 0.215;
  arm.scale.x = 0.874;
  box(arm, amber, 0, -0.134, 0.083, 0.104, 0.047, 0.011, 0.004);
  box(arm, sole, 0, -0.134, 0.09, 0.074, 0.008, 0.006, 0.002);
  for (let j = 0; j < 4; j++) {
    oval(elbow, skin, 0.004, -0.355 + Math.abs(j - 1.5) * 0.01, 0.023 - j * 0.022, 0.039, 0.046, 0.015);
  }
  for (let j = 0; j < 3; j++) {
    const pleat = cone(shin, j === 2 ? blue : denim, 0, -0.28 - j * 0.027, 0, 0.066, 0.063, 0.028);
    pleat.rotation.z = s * 0.08 * (j - 1);
  }
  box(chest, amber, s * 0.164, 0.129, -0.073, 0.018, 0.162, 0.036, 0.004).rotation.z = -s * 0.29;
  box(bag, leather, s * 0.112, -0.02, 0.183, 0.026, 0.131, 0.019, 0.009);
}
// Canvas pack webbing and fabric folds, built into the rig.
for (const s of [-1, 1]) {
  box(bag, '#282b27', s * 0.111, -0.053, 0.188, 0.021, 0.24, 0.012, 0.002);
  box(bag, '#998b6b', s * 0.111, -0.041, 0.196, 0.024, 0.008, 0.008, 0.001);
  box(bag, '#2e342e', s * 0.174, -0.072, 0.122, 0.037, 0.079, 0.025, 0.007);
  box(bag, '#a79a7f', s * 0.165, -0.031, 0.126, 0.018, 0.021, 0.008, 0.004);
  box(bag, '#363b32', s * 0.145, 0.031, 0.144, 0.013, 0.269, 0.018, 0.002);
  box(bag, '#6b6956', s * 0.158, 0.145, 0.146, 0.009, 0.088, 0.009, 0.003);
}
for (const { s, elbow, arm, thigh, shin } of limbs) {
  for (let i = 0; i < 4; i++) {
    const f = cone(
      elbow,
      i % 2 ? '#b36331' : '#bc6937',
      0,
      -0.027 - i * 0.041,
      0,
      0.081 - i * 0.0035,
      0.077 - i * 0.0035,
      0.039,
    );
    f.rotation.z = s * 0.083 * cos(3 * i);
    f.rotation.x = 0.089 * sin(1.7 * i);
    const ankle = cone(
      shin,
      i % 2 ? '#29363f' : '#24333d',
      0,
      -0.226 - i * 0.035,
      0,
      0.074 - i * 0.0014,
      0.071 - i * 0.0013,
      0.031,
    );
    ankle.rotation.x = 0.1 * sin(i * 1.9);
  }
  const cuff = cone(arm, '#ab5b2d', 0, -0.221, 0, 0.087, 0.08, 0.026);
  cuff.rotation.z = s * 0.119;
  box(bag, '#333c32', s * 0.124, -0.197, 0.066, 0.038, 0.049, 0.126, 0.014);
  box(thigh, '#45505b', s * 0.086, -0.203, 0.023, 0.006, 0.221, 0.012, 0.002);
}
const names = ['Root', 'Pelvis', 'Chest', 'Head', 'Rucksack'];
const joints = [actor, hips, chest, head, bag];
for (const { s, arm, elbow, thigh, shin, foot } of limbs) {
  joints.push(arm, elbow, thigh, shin, foot);
  for (const part of ['UpperArm', 'Forearm', 'Thigh', 'Calf', 'Shoe']) names.push(part + (s < 0 ? 'L' : 'R'));
}
joints.forEach((j, i) => (j.name = names[i]));
const compact = new Map();
scene.traverse((o) => {
  if (!o.isMesh) return;
  if (!compact.has(o.geometry)) {
    const g = mergeVertices(o.geometry);
    g.clearGroups();
    compact.set(o.geometry, g);
  }
  o.geometry = compact.get(o.geometry);
});
// Solve both knee chains from ankle targets. The foot on the ground moves
// backwards in local space at the speed at which the root travels forward.
function pose(t, mode) {
  const walk = mode !== 'Idle',
    run = mode === 'Run';
  const q = t * pi * 2;
  const swing = walk ? cos(q) : 0;
  hips.rotation.y = 0;
  hips.position.y = walk
    ? run
      ? 0.76 + 0.059 * sin(q + 0.54) ** 2
      : 0.801 + 0.067 * sin(q) ** 2
    : 0.877 + 0.004 * sin(q);
  hips.position.x = walk ? 0.018 * sin(q) : 0.006 * sin(q);
  chest.rotation.y = -0.19 * swing + (walk ? 0 : 0.05 * sin(q));
  chest.rotation.x = run ? -0.22 : walk ? -0.079 : -0.034;
  chest.rotation.z = walk ? 0.022 * sin(q) : 0.009 * sin(q);
  head.rotation.x = -chest.rotation.x * 0.91 + 0.021 * sin(q * 2);
  head.rotation.y = walk ? 0.105 * swing : 0.19 * sin(q);
  bag.position.y = 0.25 + (walk ? 0.009 * sin(2 * q) : 0);
  for (const { s, arm, elbow, thigh, shin, foot } of limbs) {
    const phase = (t + (s === 1 ? 0 : 0.5)) % 1;
    const contact = run ? 0.328 : 0.5;
    const step = run ? 0.84 : 0.7;
    const air = walk ? Math.max(0, (phase - contact) / (1 - contact)) : 0;
    const lift = walk ? (run ? 0.29 : 0.109) * sin(pi * air) ** 2 : 0;
    const forward = walk ? step * (air ? -0.5 * cos(pi * air) : 0.5 - phase / contact) : 0;
    const y = hips.position.y - 0.008 - 0.112 - lift;
    const a = 0.39,
      b = 0.377;
    const bend = Math.acos(T.MathUtils.clamp((forward ** 2 + y ** 2 - a * a - b * b) / (2 * a * b), -1, 1));
    thigh.rotation.z = 0;
    thigh.rotation.x = Math.atan2(forward, y) + Math.atan2(b * sin(bend), a + b * cos(bend));
    shin.rotation.x = -bend;
    foot.rotation.x = bend - thigh.rotation.x - (run ? 0.55 : 0.24) * sin(pi * air) ** 2;
    arm.rotation.x = -s * swing * (run ? 0.71 : 0.46) - (run ? 0.41 : 0.14);
    elbow.rotation.x = run ? 1.29 : walk ? 0.42 : 0.26 + 0.02 * sin(q);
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
