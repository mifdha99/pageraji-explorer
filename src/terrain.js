import * as T from 'three';
import { height, roadDistance, obstacle, dist, roads, radius } from './geo';
import { imageMap, Plot, root, lamplight, rnd, sin, cos, tau, sample, shade, material } from './kit.js';

export function sky(scene) {
  const mesh = new T.Mesh(
    new T.SphereGeometry(490, 64, 42),
    new T.MeshBasicMaterial({
      map: imageMap('kloofendal_48d_partly_cloudy_puresky'),
      side: T.BackSide,
      fog: false,
      depthWrite: false,
      color: new T.Color(1.12, 1.28, 1.38),
    }),
  );
  mesh.rotation.y = -1.15;
  mesh.renderOrder = -5;
  scene.add(mesh);
  scene.background = new T.Color(0xa6ddfa);
  scene.fog = new T.Fog(0xc8d3cd, 31, 103);
  // Several distant layers of the central Java skyline.
  material('far', { fog: false }, true);
  for (let layer = 0; layer < 3; layer++) {
    const steps = 168,
      r = 300 - layer * 46,
      points = [];
    for (let i = 0; i <= steps; i++) {
      const a = (tau * i) / steps;
      const peak = Math.pow(Math.max(0, cos(a - 0.38)), 16);
      const elev =
        0.028 +
        (2 - layer) * 0.024 +
        (0.156 - 0.044 * layer) * peak +
        0.011 * sin(14 * a + layer) +
        rnd(-0.012, 0.012);
      const x = sin(a) * r,
        z = -cos(a) * r;
      points.push([
        [x, -70, z],
        [x, r * elev - height(x, z), z],
      ]);
      if (i) {
        const b = points[i - 1],
          d = points[i],
          c = ['#aec9d6', '#95b6c3', '#85aba8'][layer];
        root.face(b[0], d[0], d[1], b[1], ['#d6e7e1', '#d6e7e1', c, c], 'far');
      }
    }
  }
  return mesh;
}
// Continuous UVs follow distance along the centerline. Shared join vertices
// miter the two shoulder strips, even through a change in direction.
function strip({ path, width }, id) {
  const half = width / 2;
  let total = 0,
    prev;
  const normals = path.slice(1).map(([u, v], i) => {
    const [x, z] = path[i],
      len = dist(u - x, v - z);
    return { x: (z - v) / len, z: (u - x) / len, len };
  });
  const crown = [
    -half - 0.72,
    -half,
    -half + 0.135,
    -half * 0.69,
    -half * 0.52,
    -half * 0.32,
    0,
    half * 0.34,
    half * 0.52,
    half * 0.69,
    half - 0.135,
    half,
    half + 0.72,
  ];
  const tint = [0.45, 0.79, 1.02, 0.91, 0.79, 0.94, 0.99, 0.9, 0.79, 0.92, 0.99, 0.74, 0.46];
  const y = id === 0 ? 0.042 : id === 1 ? 0.039 : 0.034 - id * 0.00034;
  const base = id === 1 ? [1.49, 1.4, 1.26] : [1.31, 1.29, 1.27];
  let lamp = 19;
  for (let i = 0; i < normals.length; i++) {
    const [x, z] = path[i],
      n = normals[i];
    const count = Math.ceil(n.len / (id < 2 ? 1.15 : 1.89));
    for (let j = i ? 1 : 0; j <= count; j++) {
      const t = j / count,
        l = total + n.len * t;
      let a = n.x,
        b = n.z;
      if (j === count && normals[i + 1]) {
        const next = normals[i + 1],
          q = Math.max(0.8, 1 + n.x * next.x + n.z * next.z);
        a = (a + next.x) / q;
        b = (b + next.z) / q;
      }
      const X = x + n.z * n.len * t,
        Z = z - n.x * n.len * t;
      const pt = (u, v = 0, h = y) => [X + a * u + n.z * v, h, Z + b * u - n.x * v];
      const row = crown.map((u, k) => {
        const shoulder = k <= 2 || k >= 10;
        const p = u + rnd(-1, 1) * (shoulder ? 0.054 : 0.031) + 0.041 * sin(l * 0.91 + k * 0.065);
        const tone =
          (0.98 + 0.055 * sin(0.86 * l + u) + 0.041 * cos(l * 0.36 - u * 3.9) + rnd(-0.034, 0.034)) * tint[k];
        return { u: p, l, point: pt(p), color: shade(base, tone) };
      });
      if (prev)
        for (let k = 0; k < row.length - 1; k++) {
          const gravel = k === 0 || k === row.length - 2;
          const verts = [prev[k], prev[k + 1], row[k + 1], row[k]];
          const data = verts.map(({ point: [x, h, z] }) => [x, gravel ? 0.016 : h, z]);
          const tex = gravel ? 2.2 : 5.6;
          root.face(
            ...data,
            verts.map((p) => (gravel ? shade([1.32, 1.13, 0.97], rnd(0.94, 1.05)) : p.color)),
            gravel ? 'gravel' : 'asphalt',
            null,
            verts.map((p) => [p.u / tex, p.l / tex]),
          );
        }
      // Small, uneven aggregates at the boundary where gravel meets bitumen.
      if (prev && dist(X, Z) < 121)
        for (const side of [-1, 1]) {
          const edge = side * half;
          for (let g = 0; g < 7; g++) {
            const along = (-g * n.len) / (count * 7),
              deep = rnd(0.02, 0.105);
            const mid = edge + side * (0.032 * sin(l * 5.73 + g) + rnd(-0.034, 0.03));
            const u = mid - side * deep,
              v = mid + side * rnd(0.02, 0.15);
            root.face(
              pt(u, along, y + 0.002),
              pt(v, along + 0.08, y + 0.002),
              pt(v, along - 0.179, y + 0.002),
              pt(mid, along - 0.084, y + 0.002),
              shade([0.82, 0.76, 0.64], rnd(0.8, 1.38)),
              'gravel',
              [0.13, 0.162],
            );
          }
        }
      // Broken seams, tiny stones and patchy shoulder aggregate at real scale.
      if (rnd() < 0.105 && j > 0) {
        let u = rnd(-0.72, 0.72) * half,
          v = -0.65;
        const slope = rnd(-0.4, 0.4);
        for (let f = 0; f < 10; f++) {
          const U = Math.min(half - 0.07, Math.max(-half + 0.07, u + rnd(-0.126, 0.13) + slope * 0.23)),
            V = v + rnd(0.055, 0.214);
          const w = rnd(0.003, 0.014);
          root.face(
            pt(u - w, v, y + 0.002),
            pt(u + w, v, y + 0.002),
            pt(U + w, V, y + 0.002),
            pt(U - w, V, y + 0.002),
            '#383839',
            'cracks',
          );
          u = U;
          v = V;
        }
      }
      if (id < 2 || j % 2 === 0)
        for (let k = 0; k < (id < 2 ? 5 : 2); k++) {
          const u = (rnd() > 0.5 ? -1 : 1) * (half + rnd(-0.22, 0.58));
          const [sx, h, sz] = pt(u, rnd(-0.54, 0.54), y + 0.008),
            w = rnd(0.008, 0.046);
          if (roadDistance(sx, sz) < -0.28) continue;
          root.face(
            [sx - w, h, sz],
            [sx, h + 0.005, sz + w * 0.6],
            [sx + w, h, sz - w * 0.55],
            null,
            sample(['#827767', '#69635c', '#a39888', '#544e42']),
            'leaf',
          );
        }
      if (l > lamp) {
        lamp = l + 36;
        if (dist(X, Z) > 137) {
          const [px, , pz] = pt(half + 0.68);
          if (roadDistance(px, pz) > 0.28 && !obstacle(px, pz, 0.4)) {
            const pole = new Plot(px, pz, Math.atan2(-n.x, -n.z));
            pole.post(0, 0, 0.102, 6.2, '#928473', 6);
            pole.block(0, 0, 0.19, 0.19, 6.2);
            pole.rod([0, 5.6, 0], [0, 6, 1.72], 0.045, 0.04, '#534e43', 5);
            pole.box(0, 5.99, 1.8, 0.43, 0.12, 0.62, '#494b49');
            lamplight(pole, 0, 1.8, 5.9);
          }
        }
      }
      prev = row;
    }
    total += n.len;
  }
}
export function ground() {
  material('cracks');
  material('meadowSoil');
  for (let x = -672; x < 672; x += 16)
    for (let z = -672; z < 672; z += 16) {
      if (dist(x, z) > 682) continue;
      const val = (x, z) => [
        1.22 + 0.28 * sin(x * 0.27 + z * 0.21),
        1.54 + 0.31 * sin(0.21 * x) * cos(0.06 * z),
        0.82,
      ];
      root.face(
        [x, 0, z + 16],
        [x + 16, 0, z + 16],
        [x + 16, 0, z],
        [x, 0, z],
        [val(x, z + 16), val(x + 16, z + 16), val(x + 16, z), val(x, z)],
        'grass',
        [2.6, 2.6],
      );
    }
  roads.forEach(strip);
  const ticks = Math.ceil((radius * tau) / 2.32);
  for (let i = 0; i < ticks; i++) {
    const a = (i * tau) / ticks;
    new Plot((radius - 0.18) * sin(a), (radius - 0.18) * cos(a), a).ground(
      0,
      0,
      1.45,
      0.16,
      '#ffcd75',
      'solid',
      0.068,
    );
  }
  // Estimated crop plots occupy only patches clear of roads and nearby facades.
  for (let i = -42; i < 42; i++)
    for (let j = -29; j < 30; j++) {
      const x = 55 + i * 12,
        z = -120 + j * 18;
      if (
        dist(x, z) > 552 ||
        (x < 49 && dist(x, z) < 134) ||
        (sin(x * 0.031) + cos(z * 0.025) < -0.28 && dist(x, z) > 140)
      )
        continue;
      if (roadDistance(x, z) < 12 || obstacle(x, z, 8)) continue;
      const p = new Plot(x, z, -0.016);
      p.ground(0, 0, 11.7, 17.6, sample(['#82a045', '#8fa545', '#acaf49', '#779538']), 'solid', 0.014);
      p.ground(5.75, 0, 0.34, 18, '#856f44', 'solid', 0.021);
      for (let k = 0; k < 9; k++) p.ground(-5 + k * 1.23, 0, 0.11, 17.5, '#738f36', 'meadowSoil', 0.023);
    }
}
export function lights(scene, renderer, small) {
  const hemisphere = new T.HemisphereLight(0xe7eeff, 0xf1dac0, 1.26);
  const sun = new T.DirectionalLight(0xffefda, 3.15);
  scene.add(hemisphere, sun, sun.target);
  sun.castShadow = true;
  const width = small ? 19 : 25;
  Object.assign(sun.shadow.camera, {
    left: -width,
    right: width,
    top: width,
    bottom: -width,
    near: 1,
    far: 113,
  });
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.025;
  sun.shadow.radius = 2;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  let prevX = 1000,
    prevZ = 1000;
  return (x, z, c, force = false) => {
    hemisphere.color.copy(c.ambient);
    hemisphere.groundColor.copy(c.ground);
    hemisphere.intensity = c.hemi;
    sun.color.copy(c.sun);
    sun.intensity = c.power;
    if (!force && dist(x - prevX, z - prevZ) < 5) return;
    prevX = x;
    prevZ = z;
    sun.position.set(x, height(x, z), z).addScaledVector(c.dir, 57);
    sun.target.position.set(x, height(x, z), z);
    renderer.shadowMap.needsUpdate = true;
  };
}
