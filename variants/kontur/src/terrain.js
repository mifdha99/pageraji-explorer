import {clearance,field} from './trek.js';
import { paving } from './corridor';
import { roadTop, roadDrop, shoulderWidth as verge } from './section';
import * as T from 'three';
import { mats, meshes } from './kit.js';
import { extent, pitchM, slopeAt, cuts, subdivided, localOffset } from './surface';
import relief from './relief.json';
import { groundY, height, roadDistance, obstacle, dist, roads, radius } from './geo';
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
  // Three apparent skyline bands relative to the centre. No additional buildings
  // or terrain data are inferred beyond the local walking surface.
  material('far', { fog: false }, true);
  relief.ridges.forEach((line, layer) => {
    const r = 326 - layer * 53;
    let previous;
    for (let i = 0; i <= line.length; i++) {
      const a = (tau * i) / line.length,
        x = sin(a) * r,
        z = -cos(a) * r,
        y = (line[i % line.length] * r) / 10000 - height(x, z);
      const pair = [
        [x, -95 - height(x, z), z],
        [x, y, z],
      ];
      if (previous) {
        const base = ['#a7bac8', '#849eac', '#678b86'][layer];
        const slope = line[(i + 1) % line.length] - line[(i + line.length - 1) % line.length];
        const top = shade(base, 1 + Math.max(-0.11, Math.min(0.11, slope * 0.0016)));
        root.face(previous[0], pair[0], pair[1], previous[1], ['#f2f0dc', '#f2f0dc', top, top], 'far');
      }
      previous = pair;
    }
  });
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
  const shoulderWidth = verge(id);
  const crown = [
    -half - shoulderWidth,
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
    half + shoulderWidth,
  ];
  const tint = [0.45, 0.79, 1.02, 0.91, 0.79, 0.94, 0.99, 0.9, 0.79, 0.92, 0.99, 0.74, 0.46];
  const y = roadTop(id);
  const base = [1.57, 1.34, 1.08];
  let lamp = 19;
  for (let i = 0; i < normals.length; i++) {
    const [x, z] = path[i],
      n = normals[i];
    const count = Math.ceil(n.len / 1.89);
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
      const edgeWidth=half;
      const pt = (u, v = 0, h = y) => [X + a * u + n.z * v, (h-roadDrop(id,u,edgeWidth)) * Math.min(1, Math.max(0, (half+shoulderWidth-Math.abs(u))/shoulderWidth)), Z + b * u - n.x * v];
      const row = crown.map((u, k) => {
        const shoulder = k <= 2 || k >= 10;
        const edge = k===0 || k===12;
        const variation =
          rnd(-1,1)*(edge?.064:shoulder?.024:.031)+.023*sin(l*.91+k*.065)+
          (edge?Math.sign(u)*.056*cos(l*.57+k):0);
        const tone =
          (0.98 + 0.055 * sin(0.86 * l + u) + 0.041 * cos(l * 0.36 - u * 3.9) + rnd(-0.034, 0.034)) * tint[k];
        const p=k===1||k===11||edge?u:u+variation;
        return { u: p, l, point: pt(p), color: shade(base, tone) };
      });
      if (prev)
        for (let k = 0; k < row.length - 1; k++) {
          const gravel = k === 0 || k === row.length - 2;
          const verts = [prev[k], prev[k + 1], row[k + 1], row[k]];
          const data = verts.map(v=>v.point);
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
          const edge = side * edgeWidth;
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
      if (j % 2 === 0)
        for (let k = 0; k < 2; k++) {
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
          const [px, , pz] = pt(edgeWidth + 1.42);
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
function soil(scene) {
  const size = 56,
    n = size / pitchM;
  for (let x = -extent; x < extent; x += size)
    for (let z = -extent; z < extent; z += size) {
      if(x>=560||z< -560||x< -560||z>=560)continue;
      const v = [],
        cols = [],
        uv = [],
        index = [],
        normals = [];
      for (let j = 0; j <= n; j++)
        for (let i = 0; i <= n; i++) {
          const X = x + i * pitchM,
            Z = z + j * pitchM;
          const grad = slopeAt(X, Z),
            scale = 1 / Math.hypot(grad.x, 1, grad.z);
          const shade = 0.86 + 0.14 * cos(0.123 * X + 0.059 * Z) + 0.06 * sin(0.33 * Z) * sin(0.22 * X);
          v.push(X, dist(X,Z)>576?field(X,Z):height(X, Z), Z);
          // Cooler greens in hollows and warmer exposed soil on steep banks.
          const face=Math.min(1,Math.max(0,(Math.hypot(grad.x,grad.z)-.075)*6.6));
          cols.push((1.18+.2*face)*shade, (1.33-.19*face)*shade, (.97-.23*face)*shade);
          uv.push(X / 6.08, -Z / 6.08);
          normals.push(-grad.x * scale, scale, -grad.z * scale);
          const k = i + j * (n + 1);
          if (i < n && j < n && !subdivided(X, Z))
            index.push(k, k + n + 1, k + 1, k + n + 1, k + n + 2, k + 1);
        }
      const g = new T.BufferGeometry();
      for (const [key, array, stride] of [
        ['position', v, 3],
        ['normal', normals, 3],
        ['color', cols, 3],
        ['uv', uv, 2],
      ])
        g.setAttribute(key, new T.Float32BufferAttribute(array, stride));
      g.setIndex(index);
      g.computeBoundingSphere();
      const tile = new T.Mesh(g, mats.grass);
      tile.receiveShadow = true;
      tile.matrixAutoUpdate = false;
      tile.name = 'grass';
      scene.add(tile);
      meshes.push([tile, 'grass']);
    }
}
export function ground(scene) {
  material('cracks');
  soil(scene);
  // Small tiles follow the actual cross-section instead of putting a
  // dark rectangle on flat turf. Batch nearby 4 m subtiles to reduce
  // draw calls, keeping the original diagonal and shared edge heights.
  const blocks=new Map();
  for (const { x, z, n, step } of cuts) {
    const key=Math.floor(x/16)*2048+Math.floor(z/16);
    if(!blocks.has(key))blocks.set(key,{v:[],color:[],uv:[],index:[]});
    const {v,color,uv,index}=blocks.get(key),start=v.length/3;
    for (let j = 0; j <= n; j++)
      for (let i = 0; i <= n; i++) {
        const X = x + i * step,
          Z = z + j * step,
          offset = localOffset(X, Z);
        const wet = Math.min(1, -Math.min(0, offset) * 4),
          dry = Math.min(1, Math.max(0, offset) * 2),
          edge=Math.min(1,Math.hypot(localOffset(X+.125,Z)-localOffset(X-.125,Z),
           localOffset(X,Z+.125)-localOffset(X,Z-.125))*4.2);
        v.push(X, dist(X,Z)>576?field(X,Z):height(X, Z), Z);
        uv.push(X / 6.08, -Z / 6.08);
        const m = 0.86 + 0.14 * cos(0.123 * X + 0.059 * Z) + 0.06 * sin(0.33 * Z) * sin(0.22 * X);
        color.push(
          m * (1.18 - wet * 0.94 + dry * 0.14 + edge*.21),
          m * (1.33 - wet * 0.94 - dry * 0.26 - edge*.22),
          m * (0.97 - wet * 0.56 - dry * 0.06 - edge*.24),
        );
        const k = start+j * (n + 1) + i;
        if (i < n && j < n) index.push(k, k + n + 1, k + 1, k + n + 1, k + n + 2, k + 1);
      }
  }
  for(const {v,color,uv,index} of blocks.values()){
    const g = new T.BufferGeometry();
    for (const [key, array, stride] of [
      ['position', v, 3],
      ['color', color, 3],
      ['uv', uv, 2],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(array, stride));
    g.setIndex(index);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const tile = new T.Mesh(g, mats.grass);
    tile.receiveShadow = true;
    tile.matrixAutoUpdate = false;
    tile.name = 'grass';
    scene.add(tile);
    meshes.push([tile, 'grass']);
  }
  paving(roads);
  roads.forEach((r,i)=>{if(i>1)strip(r,i)});
  const ticks = Math.ceil((radius * tau) / 2.32);
  for (let i = 0; i < ticks; i++) {
    const a = (i * tau) / ticks;
    if(clearance(radius*sin(a),radius*cos(a))>0.1)continue;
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
    sun.position.set(x, groundY(x, z), z).addScaledVector(c.dir, 57);
    sun.target.position.set(x, groundY(x, z), z);
    renderer.shadowMap.needsUpdate = true;
  };
}
