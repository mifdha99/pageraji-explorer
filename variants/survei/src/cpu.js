// Small software renderer for browsers without WebGL 2. The same indexed
// geometry, camera, textures and rig are drawn using a depth buffer in Canvas.
import { effects, canvasResolve } from './optics.js';
import * as T from 'three';

const frame = new T.Matrix4(),
  mv = new T.Matrix4();
const temp = new T.Vector3(),
  NEAR = 0.072;
const rgb = new Float32Array(4096);
for (let i = 0; i < 4096; i++) rgb[i] = 1.055 * Math.pow(i / 1024, 1 / 2.4) - 0.055;
const gamma = (x) => (x < 0.00313 ? 12.92 * x : rgb[Math.min(4095, (x * 1024) | 0)]);
const imageData = new WeakMap(),
  blocks = new WeakMap();
let generation = 0;
function pixels(map) {
  if (!map?.image?.width) return null;
  const img = map.image;
  if (img.width === 128 && img.height === 128 && map.name === 'cast') {
    const ctx = img.getContext('2d');
    return { w: 128, h: 128, p: ctx.getImageData(0, 0, 128, 128).data };
  }
  if (map.name === 'liveSky' && imageData.get(img)?.version !== map.version) imageData.delete(img);
  if (!imageData.has(img)) {
    const canvas = document.createElement('canvas');
    const w = (canvas.width = img.width),
      h = (canvas.height = img.height);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const pixels = { w, h, version: map.version, p: ctx.getImageData(0, 0, w, h).data };
    // One reduced mip for CPU movement, with the full map restored at rest.
    if (w > 512 && h > 512) {
      const mw = (canvas.width = 384),
        mh = (canvas.height = Math.round((384 * h) / w));
      ctx.imageSmoothingQuality = 'medium';
      ctx.drawImage(img, 0, 0, mw, mh);
      pixels.mip = { w: mw, h: mh, p: ctx.getImageData(0, 0, mw, mh).data };
    }
    imageData.set(img, pixels);
    generation++;
  }
  return imageData.get(img);
}
function block(mesh) {
  const g = mesh.geometry,
    m = mesh.material,
    attr = g.attributes;
  if (!blocks.has(g)) {
    if (!g.boundingSphere) g.computeBoundingSphere();
    const pos = attr.position.array,
      uv = attr.uv?.array ?? new Float32Array(2*attr.position.count);
    const idx = g.index?.array || Uint32Array.from({ length: pos.length / 3 }, (_, i) => i);
    blocks.set(g, {
      pos,
      uv,
      idx,
      c: attr.color?.array,
      normal: attr.normal.array,
      buf: new Float32Array(pos.length),
      sphere: g.boundingSphere,
    });
  }
  const b = blocks.get(g);
  b.tex = pixels(m.map);
  return b;
}

export function software(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  let w,
    h,
    rendered,
    buf,
    Z,
    cached,
    cachedZ,
    fl,
    dirty = true,
    scale = 1,
    prev = '',
    r,
    g,
    b,
    alpha,
    tex,
    cut,
    shadeFog, skyDome, relief,
    shadowed,
    worldMat;
  const visible = new T.Frustum(),
    projection = new T.Matrix4();
  const staticParts = [],
    moving = [];
  const sunSize = 2048,
    sun = new Float32Array(sunSize * sunSize);
  let originX = 1e6,
    originZ = 1e6,
    sx = 0.73,
    sz = 0.33,
    weather,
    fr,
    fg,
    fb,
    nearFog,
    depthFog,
    road,
    pool;
  let smoothShade=false,gainU=0,gainV=0;
  const maps = new Set();
  const at = (x, y, z) => [1024 + 8 * (x - originX - sx * y), 1024 + 8 * (z - originZ - sz * y), y];
  function bake(m) {
    if (!m.castShadow) return;
    const sphere = m.geometry.boundingSphere;
    if (sphere && Math.hypot(sphere.center.x - originX, sphere.center.z - originZ) > 158 + sphere.radius)
      return;
    const blockData = block(m),
      { pos, idx } = blockData;
    const v = new Float32Array(pos.length);
    for (let i = 0; i < pos.length; i += 3) {
      const p = at(pos[i], pos[i + 1], pos[i + 2]);
      v[i] = p[0];
      v[i + 1] = p[1];
      v[i + 2] = p[2];
    }
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i] * 3,
        d = idx[i + 1] * 3,
        e = idx[i + 2] * 3;
      const x = v[a],
        y = v[a + 1],
        ux = v[d] - x,
        uy = v[d + 1] - y,
        vx = v[e] - x,
        vy = v[e + 1] - y;
      const det = ux * vy - uy * vx;
      if (Math.abs(det) < 0.1) continue;
      const y0 = Math.max(0, Math.ceil(Math.min(y, y + uy, y + vy))),
        y1 = Math.min(sunSize - 1, Math.max(y, y + uy, y + vy));
      const x0 = Math.max(0, Math.ceil(Math.min(x, x + ux, x + vx))),
        x1 = Math.min(sunSize - 1, Math.max(x, x + ux, x + vx));
      for (let j = y0; j <= y1; j++)
        for (let k = x0; k <= x1; k++) {
          const u = ((k - x) * vy - (j - y) * vx) / det,
            l = ((j - y) * ux - (k - x) * uy) / det;
          if (u < 0 || l < 0 || u + l > 1) continue;
          if (blockData.tex && m.material.alphaTest) {
            const uv = blockData.uv,
              tx = blockData.tex;
            const tu = uv[(a / 3) * 2] * (1 - u - l) + uv[(d / 3) * 2] * u + uv[(e / 3) * 2] * l,
              tv = uv[(a / 3) * 2 + 1] * (1 - u - l) + uv[(d / 3) * 2 + 1] * u + uv[(e / 3) * 2 + 1] * l;
            if (tx.p[4 * (((tx.w * tu) | 0) + ((tx.h * (1 - tv)) | 0) * tx.w) + 3] < 125) continue;
          }
          const n = j * sunSize + k;
          sun[n] = Math.max(sun[n], v[a + 2] * (1 - u - l) + v[d + 2] * u + v[e + 2] * l);
        }
    }
  }
  // Project, depth-test and interpolate UVs using reciprocal camera space Z.
  function triangle(ax, ay, az, au, av, bx, by, bz, bu, bv, cx, cy, cz, cu, cv) {
    const qa = 1 / az,
      qb = 1 / bz,
      qc = 1 / cz;
    ax = w * 0.5 + ax * fl * qa;
    ay = h * 0.5 - ay * fl * qa;
    bx = w * 0.5 + bx * fl * qb;
    by = h * 0.5 - by * fl * qb;
    cx = w * 0.5 + cx * fl * qc;
    cy = h * 0.5 - cy * fl * qc;
    const minX = Math.max(0, Math.ceil(Math.min(ax, bx, cx))),
      maxX = Math.min(w - 1, Math.max(ax, bx, cx));
    const minY = Math.max(0, Math.ceil(Math.min(ay, by, cy))),
      maxY = Math.min(h - 1, Math.max(ay, by, cy));
    if (minX > maxX || minY > maxY) return;
    const e1x = bx - ax,
      e1y = by - ay,
      e2x = cx - ax,
      e2y = cy - ay;
    const det = e1x * e2y - e1y * e2x;
    if (Math.abs(det) < (motion ? 0.45 : 0.18)) return;
    const du = e2y / det,
      dv = -e1y / det,
      dx = minX - ax;
    au *= qa;
    av *= qa;
    bu = bu * qb - au;
    bv = bv * qb - av;
    cu = cu * qc - au;
    cv = cv * qc - av;
    const rt = tex ? r : r * 255,
      gt = tex ? g : g * 255,
      bt = tex ? b : b * 255;
    const tx = tex?.p,
      tw = tex?.w,
      th = tex?.h,
      world = worldMat;
    for (let y = minY; y <= maxY; y++) {
      const dy = y - ay;
      let u = du * dx - (e2x * dy) / det,
        v = dv * dx + (e1x * dy) / det;
      // Clip each row against the triangle edges before testing depth. This
      // avoids scanning a full screen for long narrow ground strips.
      let left = minX,
        right = maxX;
      if (maxX - minX > 32) {
        const min = -0.000003;
        if (du > 1e-12) left = Math.max(left, minX + Math.ceil((min - u) / du));
        else if (du < -1e-12) right = Math.min(right, minX + (min - u) / du);
        if (dv > 1e-12) left = Math.max(left, minX + Math.ceil((min - v) / dv));
        else if (dv < -1e-12) right = Math.min(right, minX + (min - v) / dv);
        if (du + dv > 1e-12) right = Math.min(right, minX + (1 - min - u - v) / (du + dv));
        else if (du + dv < -1e-12) left = Math.max(left, minX + Math.ceil((1 - min - u - v) / (du + dv)));
        u += du * (left - minX);
        v += dv * (left - minX);
      }
      let o = y * w + left;
      for (let x = left; x <= right; x++, o++, u += du, v += dv) {
        if (u < -0.000003 || v < -0.000003 || u + v > 1.000003) continue;
        const q = qa + u * (qb - qa) + v * (qc - qa);
        if (q <= Z[o] || (skyDome && Z[o]>0)) continue;
        const depth = 1 / q;
        let R = rt,
          G = gt,
          B = bt,
          A = alpha;
        if (tx) {
          const U = (au + u * bu + v * cu) * depth,
            V = (av + u * bv + v * cv) * depth;
          const k =
            (((tw * (U - Math.floor(U))) | 0) + tw * ((th * (1 - (V - Math.floor(V)) - 0.00000001)) | 0)) * 4;
          if (tx[k + 3] < cut) continue;
          R *= tx[k];
          G *= tx[k + 1];
          B *= tx[k + 2];
          if (cut === 0) A *= tx[k + 3] / 255;
          if(road){
            // Reduce the repeating dark cracks of the source scan on
            // well-maintained asphalt. Retain illumination and wetness.
            R=.39*R+.61*rt*140;
            G=.39*G+.61*gt*132;
            B=.39*B+.61*bt*114;
          }
          if (road && weather.water > 0.02) {
            const patch =
              Math.sin(U * 14 + V * 5) + Math.sin(V * 13 - U * 2) + Math.sin(U * 67 + V * 38) * 0.19;
            const a =
              weather.water * Math.min(0.44, Math.max(0, patch - 1.02) * 0.31) * Math.min(1, depth * 0.145);
            R += (fr - R) * a;
            G += (fg - G) * a;
            B += (fb - B) * a;
          }
        }
        if (smoothShade) {
          const light=1+u*gainU+v*gainV;
          R*=light;G*=light;B*=light;
        }
        if (shadowed && depth < (motion ? 22 : 60)) {
          const vx = ((x - w * 0.5) * depth) / fl,
            vy = ((h * 0.5 - y) * depth) / fl;
          const X = world[0] * vx + world[4] * vy - world[8] * depth + world[12];
          const Y = world[1] * vx + world[5] * vy - world[9] * depth + world[13];
          const Z0 = world[2] * vx + world[6] * vy - world[10] * depth + world[14];
          const uS = 1024 + 8 * (X - originX - sx * Y),
            vS = 1024 + 8 * (Z0 - originZ - sz * Y);
          const ix = uS | 0,
            iz = vS | 0,
            k = ix + sunSize * iz,
            l = Y + 0.245;
          // Bilinear PCF with a coarser single lookup during motion.
          let darkness = +(sun[k] > l);
          if (!motion && ix > 0 && iz > 0 && ix < sunSize - 1 && iz < sunSize - 1) {
            const a = uS - ix,
              b = vS - iz;
            darkness =
              (1 - b) * (darkness * (1 - a) + a * +(sun[k + 1] > l)) +
              b * ((1 - a) * +(sun[k + sunSize] > l) + a * +(sun[k + sunSize + 1] > l));
          }
          darkness *= weather.shadow;
          R *= 1 - darkness * 0.418;
          G *= 1 - darkness * 0.376;
          B *= 1 - darkness * 0.285;
        }
        if (relief && depth>35) {
          const t=Math.min(.99, (.1+weather.fog*1.12+depth*.00024)*Math.min(1,(depth-35)/78));
          R+=(fr*.75-R)*t;G+=(fg*.89-G)*t;B+=(fb-B)*t;
        }
        if (shadeFog && depth > nearFog) {
          let t = Math.min(1, (depth - nearFog) / depthFog);
          t = t * t * (3 - 2 * t);
          R += (fr - R) * t;
          G += (fg - G) * t;
          B += (fb - B) * t;
        }
        const k = o * 4;
        if (pool) {
          buf[k] += R * A;
          buf[k + 1] += G * A;
          buf[k + 2] += B * A;
        } else if (A < 1) {
          buf[k] += (R - buf[k]) * A;
          buf[k + 1] += (G - buf[k + 1]) * A;
          buf[k + 2] += (B - buf[k + 2]) * A;
        } else {
          buf[k] = R;
          buf[k + 1] = G;
          buf[k + 2] = B;
          if(!skyDome) Z[o] = q;
        }
      }
    }
  }
  function clipped(a, d, e) {
    const input = [a, d, e],
      out = [];
    let last = e;
    for (const point of input) {
      if (last[2] < NEAR !== point[2] < NEAR) {
        const t = (NEAR - last[2]) / (point[2] - last[2]);
        out.push(last.map((v, i) => v + (point[i] - v) * t));
      }
      if (point[2] >= NEAR) out.push(point);
      last = point;
    }
    if (out.length >= 3) triangle(...out[0], ...out[1], ...out[2]);
    if (out.length === 4) triangle(...out[0], ...out[2], ...out[3]);
  }
  function paint(mesh) {
    const data = block(mesh),
      m = mesh.material;
    const { pos, idx, uv, normal, buf: vs, sphere } = data;
    const M = mv.multiplyMatrices(frame, mesh.matrixWorld).elements;
    temp.copy(sphere.center).applyMatrix4(mv);
    const rad = sphere.radius * mesh.matrixWorld.getMaxScaleOnAxis();
    if (
      temp.z > rad ||
      (m.fog && temp.z < -(motion ? 65 : 102) - rad) ||
      Math.abs(temp.x) > (Math.max(0, -temp.z) * w) / (2 * fl) + rad * 2 ||
      Math.abs(temp.y) > (Math.max(0, -temp.z) * h) / (2 * fl) + rad * 2
    )
      return;
    tex = motion && data.tex?.mip ? data.tex.mip : data.tex;
    cut = m.alphaTest * 255;
    alpha = m.opacity;
    shadeFog = m.fog;
    // Match the renderer's background layer. A 490 m sky sphere must
    // never occlude the shared ridge while looking north from the village.
    skyDome = m.side === T.BackSide;
    relief = !!mesh.userData.relief;
    road = mesh.name === 'asphalt';
    pool = mesh.name === 'pools';
    if (alpha === 0) return;
    shadowed =
      !!data.c &&
      mesh.receiveShadow &&
      !m.isMeshBasicMaterial &&
      !(motion && (mesh.name === 'foliage' || mesh.name === 'fronds' || mesh.name==='botany'));
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i],
        y = pos[i + 1],
        z = pos[i + 2];
      vs[i] = M[0] * x + M[4] * y + M[8] * z + M[12];
      vs[i + 1] = M[1] * x + M[5] * y + M[9] * z + M[13];
      vs[i + 2] = -(M[2] * x + M[6] * y + M[10] * z + M[14]);
    }
    const reach = motion ? 64 : 103;
    const shortRange =
      mesh.name === 'vehicle'
        ? 11
        : ['verge', 'litter', 'meadow'].includes(mesh.name)
          ? 8
          : mesh.name === 'solid'
            ? 40
            : mesh.name === 'palm'
              ? 42
              : reach;
    const c = data.c,
      mat = m.color,
      elem = mesh.matrixWorld.elements;
    // Interpolate illumination over the animated skin, cotton and bodywork.
    // Skip the additional per-vertex work for distant geometry.
    const smooth=effects.natural&&!mesh.userData.fixed&&!m.isMeshBasicMaterial&&temp.z>-13;
    if(smooth){
      const light=data.light??=new Float32Array(pos.length/3);
      const L=weather.dir,ambient=weather.hemi*.316+(m.emissiveMap?m.emissive.g:0);
      const x=L.x*elem[0]+L.y*elem[1]+L.z*elem[2];
      const y=L.x*elem[4]+L.y*elem[5]+L.z*elem[6];
      const z=L.x*elem[8]+L.y*elem[9]+L.z*elem[10];
      const gain=weather.power*.265/(Math.sqrt(x*x+y*y+z*z)||1);
      for(let j=0,i=0;j<pos.length;j+=3,i++){
        light[i]=Math.sqrt(Math.max(.06,ambient+gain*Math.max(0,x*normal[j]+y*normal[j+1]+z*normal[j+2])));
      }
    }
    for (let k = 0; k < idx.length; k += 3) {
      const a = 3 * idx[k],
        d = 3 * idx[k + 1],
        e = 3 * idx[k + 2];
      const az = vs[a + 2],
        dz = vs[d + 2],
        ez = vs[e + 2];
      if (az < NEAR && dz < NEAR && ez < NEAR) continue;
      if (m.fog && az > reach && dz > reach && ez > reach) continue;
      const ax = vs[a],
        ay = vs[a + 1],
        dx = vs[d],
        dy = vs[d + 1],
        ex = vs[e],
        ey = vs[e + 1];
      const maxZ = Math.max(az, dz, ez),
        rx = (maxZ * w * 0.5) / fl,
        ry = (maxZ * h * 0.5) / fl;
      if (
        Math.min(ax, dx, ex) > rx ||
        Math.max(ax, dx, ex) < -rx ||
        Math.min(ay, dy, ey) > ry ||
        Math.max(ay, dy, ey) < -ry
      )
        continue;
      if (motion && m.fog && c && az > shortRange && dz > shortRange && ez > shortRange) continue;
      if (motion && m.fog && az > 6 && dz > 6 && ez > 6 && c) {
        const u = dx * az - ax * dz,
          v = dy * az - ay * dz,
          U = ex * az - ax * ez,
          V = ey * az - ay * ez;
        if (Math.abs(u * V - U * v) * fl * fl < 1.43 * az * az * ez * dz) continue;
      }
      if (
        motion &&
        c &&
        az > 14 &&
        mesh.name === 'solid' &&
        Math.max(Math.abs(dx - ax), Math.abs(dy - ay), Math.abs(ex - ax), Math.abs(ey - ay)) < az * 0.005
      )
        continue;
      smoothShade=smooth&&az>=NEAR&&dz>=NEAR&&ez>=NEAR;
      if(smoothShade){
        const base=data.light[idx[k]];
        gainU=data.light[idx[k+1]]/base-1;
        gainV=data.light[idx[k+2]]/base-1;
      }
      let sr = 1,
        sg = 1,
        sb = 1;
      if (!m.isMeshBasicMaterial) {
        const nx = normal[a],
          ny = normal[a + 1],
          nz = normal[a + 2];
        const X = nx * elem[0] + ny * elem[4] + nz * elem[8],
          Y = nx * elem[1] + ny * elem[5] + nz * elem[9],
          V = nx * elem[2] + ny * elem[6] + nz * elem[10];
        const len = Math.sqrt(X * X + Y * Y + V * V) || 1;
        const L = weather.dir;
        const lambert = (L.x * X + L.y * Y + L.z * V) / len;
        const dir =
          mesh.name === 'foliage' || mesh.name === 'fronds' || mesh.name==='botany'
            ? 0.59 + 0.31 * Math.abs(lambert)
            : Math.max(0, lambert);
        const hemi = weather.hemi * 0.316,
          light = weather.power * 0.265 * dir;
        sr = hemi * weather.ambient.r + light * weather.sun.r;
        sg = hemi * weather.ambient.g + light * weather.sun.g;
        sb = hemi * weather.ambient.b + light * weather.sun.b;
        if (m.emissiveMap && mesh.name!=='windows') {
          sr+=m.emissive.r; sg+=m.emissive.g; sb+=m.emissive.b;
        }
        if (mesh.name === 'windows') {
          sr += weather.glow * 4.95;
          sg += weather.glow * 2.3;
          sb += weather.glow * 0.7;
        }
      }
      r = gamma(sr * mat.r * (c ? (c[a] + c[d] + c[e]) / 3 : 1));
      g = gamma(sg * mat.g * (c ? (c[a + 1] + c[d + 1] + c[e + 1]) / 3 : 1));
      b = gamma(sb * mat.b * (c ? (c[a + 2] + c[d + 2] + c[e + 2]) / 3 : 1));
      const A = idx[k] * 2,
        D = idx[k + 1] * 2,
        E = idx[k + 2] * 2;
      if (az < NEAR || dz < NEAR || ez < NEAR)
        clipped(
          [ax, ay, az, uv[A], uv[A + 1]],
          [dx, dy, dz, uv[D], uv[D + 1]],
          [ex, ey, ez, uv[E], uv[E + 1]],
        );
      else triangle(ax, ay, az, uv[A], uv[A + 1], dx, dy, dz, uv[D], uv[D + 1], ex, ey, ez, uv[E], uv[E + 1]);
    }
  }
  // Render full detail when stationary. While moving, use a smaller buffer
  // to limit pixel fill on CPU-only browsers. Restore full detail at rest.
  let resolved;
  let maxPixels = 92000,
    fullX = 0,
    fullY = 0,
    motion = false,
    steady = 0,
    lastPose = '';
  function resize(x, y) {
    fullX = x;
    fullY = y;
    const sc = Math.min(1.3, Math.sqrt((motion ? maxPixels : 815000) / (x * y)), scale);
    w = canvas.width = Math.round(x * sc);
    h = canvas.height = Math.round(y * sc);
    dirty = true;
    rendered = ctx.createImageData(w, h);
    resolved=ctx.createImageData(w,h);
    buf = rendered.data;
    Z = new Float32Array(w * h);
    cached = new Uint8ClampedArray(w * h * 4);
    cachedZ = new Float32Array(w * h);
  }
  function render(scene, camera) {
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    frame.copy(camera.matrixWorldInverse);
    worldMat = camera.matrixWorld.elements;
    const pose = frame.elements.map((v) => Math.round(v * 3000)).join(',');
    if (pose !== lastPose) {
      if (lastPose && !motion) {
        motion = true;
        resize(fullX, fullY);
      }
      lastPose = pose;
      steady = 0;
    } else if (motion && ++steady > 5) {
      motion = false;
      resize(fullX, fullY);
    }
    fl = (h * camera.projectionMatrix.elements[5]) / 2;
    if (!staticParts.length) {
      sun.fill(-999);
      scene.traverse((obj) => {
        if (!obj.isMesh || obj.parent !== scene) return;
        if (obj.geometry.attributes.color || obj.material.side === T.BackSide) {
          staticParts.push(obj);
          if (obj.material.map) maps.add(obj.material.map);
          obj.userData.fixed = true;
        }
      });
    }
    for (const map of maps) pixels(map);
    weather = scene.userData.weather;
    const D = weather.dir;
    const ux = D.x / Math.max(D.y, 0.45),
      uz = D.z / Math.max(D.y, 0.45);
    if (
      Math.abs(worldMat[12] - originX) > 44 ||
      Math.abs(worldMat[14] - originZ) > 44 ||
      Math.hypot(ux - sx, uz - sz) > 0.16
    ) {
      originX = worldMat[12];
      originZ = worldMat[14];
      sx = ux;
      sz = uz;
      sun.fill(-999);
      for (const obj of staticParts) bake(obj);
    }
    nearFog = scene.fog.near;
    depthFog = Math.max(2, Math.min(scene.fog.far, motion ? 71 : 106) - nearFog);
    fr = gamma(weather.mist.r) * 255;
    fg = gamma(weather.mist.g) * 255;
    fb = gamma(weather.mist.b) * 255;
    const current = pose + '|' + fl + '|' + generation + '|' + weather.key;
    if (dirty || current !== prev) {
      visible.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix, frame));
      buf.fill(255);
      Z.fill(0);
      // Front-to-back first for early depth rejection in the software path.
      const queue = staticParts.filter((obj) => obj.visible && visible.intersectsObject(obj));
      for (const obj of queue) {
        const ctr = block(obj).sphere.center;
        obj.userData.sortKey =
          (obj.material.transparent
            ? 1e6
            : !obj.material.fog
              ? 5e5
              : obj.name === 'grass'
                ? 3e5
                : obj.name === 'asphalt'
                  ? -110
                  : obj.name === 'gravel'
                    ? 1e5
                    : 0) + Math.hypot(ctr.x - worldMat[12], ctr.z - worldMat[14]);
      }
      queue.sort((a, b) => a.userData.sortKey - b.userData.sortKey);
      for (const obj of queue) {
        const { center, radius } = block(obj).sphere;
        if (motion && obj.material.fog) {
          const far = Math.hypot(center.x - worldMat[12], center.z - worldMat[14]) - radius;
          if (
            far > 62 ||
            (far > 14 && obj.name === 'vehicle') ||
            (far > 16 && ['meadow', 'shadow', 'leaf', 'verge', 'litter'].includes(obj.name)) ||
            (far > 60 && ['solid', 'foliage', 'fronds'].includes(obj.name))
          )
            continue;
        }
        paint(obj);
      }
      cached.set(buf);
      cachedZ.set(Z);
      prev = current;
      dirty = false;
    } else {
      buf.set(cached);
      Z.set(cachedZ);
    }
    scene.traverseVisible((obj) => {
      if (obj.isMesh && !obj.userData.fixed && (!obj.frustumCulled || visible.intersectsObject(obj))) paint(obj);
    });
    if(effects.natural){
      canvasResolve(buf,resolved.data,w,h);
      ctx.putImageData(resolved,0,0);
    }else ctx.putImageData(rendered,0,0);
  }
  return {
    shadowMap: {},
    render,
    setMotionBudget(n) {
      maxPixels = n;
    },
    setPixelRatio(n) {
      scale = n;
    },
    setSize: resize,
  };
}
