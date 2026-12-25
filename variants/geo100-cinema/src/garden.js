import { mainX, westZ, segments, obstacle, shadeVolume, roadDistance, dist } from './geo';
import { root, Plot, rnd, sample, cos, sin, pi, tau, shade } from './kit.js';
// The DPU 2025 photo shows an open forecourt at Toko GP, unlike the previous 2015 garden layout.
const gpCourt=(x,z)=>x>-15.2&&x<6.2&&z>-12.8&&z<westZ(x)-.58;
const gpReturn=(x,z)=>x>-.65&&x<5.8&&z>-23.7&&z<-11.2;
// Each cluster uses a different part of one alpha atlas. Planes stay fixed in
// world space. Folded wings and staggered depth prevent rotation with the camera.
function sprig(x, y, z, w, h, angle, lean, cell, tint, fold = 0, tex = 'foliage') {
  if(gpCourt(x,z) || (gpReturn(x,z) && h>1.1))return;
  const p = new Plot(x, z, angle),
    a = (cell % 2) * 0.5,
    b = cell < 2 ? 0.5 : 0,
    low = shade(tint, cell === 0 ? 0.76 : 0.48),
    hi = shade(tint, 1.19);
  const count = fold ? 2 : 1;
  for (let j = 0; j < count; j++) {
    const left = j / count,
      right = (j + 1) / count;
    const pt = (t, k) => [(t - 0.5) * w, y + k * h, fold * (1 - Math.abs(2 * t - 1)) + k * lean];
    const u = a + 0.006 + 0.488 * left,
      v = a + 0.006 + 0.488 * right;
    p.face(pt(left, 0), pt(right, 0), pt(right, 1), pt(left, 1), [low, low, hi, hi], tex, null, [
      [u, b + 0.006],
      [v, b + 0.006],
      [v, b + 0.494],
      [u, b + 0.494],
    ]);
  }
}
function bush(x, z, h, red = false, base = 0) {
  if(gpCourt(x,z) || (gpReturn(x,z) && h>1.1))return;
  const angle = rnd(0, pi),
    w = h * rnd(1.09, 1.49);
  shadeVolume(x, z, 0.334 * w, base + h);
  if (base < 0.08 && h > 0.65) root.ao(x, z, w * 1.22, w * 0.95, 0.025);
  const color = red
    ? [1.17, 1.11, 1.23]
    : sample([
        [0.83, 0.88, 0.96],
        [0.77, 0.86, 1.17],
        [1, 0.97, 0.91],
        [0.82, 0.91, 1.03],
      ]);
  for (let j = 0; j < 2; j++) {
    const a = angle + (j * pi) / 2;
    sprig(
      x,
      base - 0.056,
      z,
      w,
      h,
      a,
      rnd(-0.26, 0.26) * h,
      red ? 2 : 3,
      shade(color, 0.8),
      h > 0.95 ? 0.15 * h : 0,
    );
  }
}
function banana(x, z, h) {
  if(gpCourt(x,z) || (gpReturn(x,z) && h>1.1))return;
  shadeVolume(x, z, h * 0.524, h);
  const a = rnd(0, pi);
  for (let k = 0; k < 2; k++) {
    const yaw = a + (k * pi) / 2;
    const w = h * rnd(0.81, 1.13);
    sprig(x, 0, z, w, h * rnd(0.91, 1.06), yaw, rnd(-0.094, 0.094) * h, 1, [1.1, 1.12, 0.97], 0.05 * h);
  }
  root.rod([x, 0, z], [x + 0.07, 1.19, z], 0.125, 0.076, '#a59856', 6, 'palm');
  root.ao(x, z, h * 0.77, h * 0.82);
  root.block(x, z, 0.21, 0.21, 1.6);
}
function tree(x, z, h, detail = true) {
  if(gpCourt(x,z) || (gpReturn(x,z) && h>1.1))return;
  const X = x + rnd(-0.56, 0.56),
    Z = z + rnd(-0.6, 0.62),
    Y = h * rnd(0.34, 0.458),
    r = h * rnd(0.017, 0.027) * (dist(x, z) < 26 ? 0.648 : 1);
  const tone = sample([
    [1.25, 1.18, 1.28],
    [1.38, 1.29, 0.94],
    [1.3, 1.44, 1.66],
    [1.15, 1.24, 1.19],
  ]);
  root.rod([x, -0.05, z], [X, Y, Z], r, r * 0.64, [0.8, 0.747, 0.71], 7, 'palm', Y / 2.6);
  root.block(x, z, r * 1.87, r * 1.87, Y);
  if (detail) {
    root.ao(x, z, 4.5, 4.5);
    if (dist(x, z) < 32)
      for (let j = 0; j < 5; j++) {
        root.rod(
          [x + sin(j * 2.4) * r * 2.84, 0.014, z + cos(j * 2.4) * r * 2.84],
          [x, r * 3.8, z],
          0.026,
          0.121,
          '#574b35',
          5,
        );
      }
  }
  const count = detail ? 5 : 3;
  const sunny = rnd() > 0.41,
    tint = sunny ? [0.587, 0.61, 0.6] : [0.861, 0.828, 0.786];
  for (let i = 0; i < count; i++) {
    const a = i * 2.4,
      rr = h * (i ? rnd(0.13, 0.269) : 0.02),
      th = h * (i ? rnd(0.53, 0.74) : 0.84);
    const ex = X + rr * sin(a),
      ez = Z + rr * cos(a),
      size = h * rnd(0.365, 0.514);
    const k = 0.52 + 0.2 * sin(i * 7.91 + x),
      forkY = Y * k,
      midY = forkY + (th - forkY) * 0.69;
    const fork = [x + (X - x) * k, forkY, z + (Z - z) * k];
    const elbow = [
      X + (ex - X) * 0.68 + 0.422 * sin(x + i * 4.811),
      midY,
      Z + (ez - Z) * 0.59 + 0.3 * cos(z + i),
    ];
    const bark = [0.746, 0.648, 0.568];
    if (detail && dist(x, z) < 55) {
      root.rod(fork, elbow, r * 0.706, r * 0.39, bark, 6, 'palm', 1.56);
      root.rod(elbow, [ex, th, ez], r * 0.39, r * 0.085, bark, 5, 'palm');
      if (i % 2 === 1) {
        const twig = [elbow[0] + 0.86 * cos(a), midY + 1.07, elbow[2] - 0.62 * sin(a)];
        root.rod(elbow, twig, r * 0.25, 0.023, bark, 4, 'palm');
        sprig(
          twig[0],
          twig[1] - 0.77,
          twig[2],
          size * 0.6,
          size * 0.57,
          a + 1.78,
          0.24,
          3,
          [0.47, 0.5, 0.49],
          0,
          'fronds',
        );
      }
    } else root.rod([X, Y - 0.12, Z], [ex, th, ez], r * 0.61, r * 0.115, bark, 4, 'palm');
    const n = 2;
    for (let j = 0; j < n; j++) {
      const b = a + (j * pi) / n,
        spread = size * rnd(-0.18, 0.2);
      const newCrown = sunny || i === 0;
      sprig(
        ex + spread * sin(b),
        th - 0.31 * size,
        ez + spread * cos(b),
        size * (detail ? 1.04 : 1.5),
        size * rnd(0.83, 1.22),
        b,
        rnd(-0.38, 0.38) * size,
        newCrown ? (i % 2 ? 1 : 3) : 0,
        newCrown ? shade(tint, rnd(0.71, 1.11)) : shade(tone, 0.774),
        0,
        newCrown ? 'fronds' : 'foliage',
      );
    }
  }
}
function palm(x, z, h) {
  if(gpCourt(x,z) || (gpReturn(x,z) && h>1.1))return;
  const dx = rnd(-0.13, 0.13) * h,
    dz = rnd(-0.11, 0.11) * h,
    X = x + dx,
    Z = z + dz;
  root.block(x, z, 0.33, 0.33, h);
  const mid = [x + dx * 0.62, h * 0.56, z + dz * 0.62];
  root.rod([x, -0.03, z], mid, 0.22, 0.16, '#d9cbbc', 8, 'palm', h * 0.28);
  root.rod(mid, [X, h, Z], 0.16, 0.121, '#c1b7ae', 8, 'palm', h * 0.23);
  const span = Math.min(8.75, h * 0.79);
  for (let j = 0; j < 3; j++) {
    const a = (pi * j) / 3;
    sprig(X, h - span * 0.49, Z, span, span * 0.91, a, 0, 0, [0.76, 0.861, 0.795], 0, 'fronds');
  }
  for (let j = 0; j < 4; j++)
    root.bulb(X + sin(j * 2) * 0.17, h - 0.26, Z + cos(j * 2) * 0.15, 0.14, 0.185, 0.14, '#677142');
}
// Stem layer under the leaf crowns on the retaining bank.
function cassava(x, z, h) {
  if(gpCourt(x,z) || (gpReturn(x,z) && h>1.1))return;
  const Y = h * 0.44;
  for (let j = 0; j < 4; j++) {
    const px = x + rnd(-0.31, 0.28),
      pz = z + rnd(-0.32, 0.31);
    root.rod([px, 0, pz], [px + rnd(-0.13, 0.19), Y + 0.28, pz + 0.065], 0.025, 0.019, '#887557', 4);
  }
  bush(x, z, h - Y, false, Y - 0.117);
  sprig(x, Y - 0.191, z, h * 0.64, h * 0.61, pi * 0.44, 0.083, 0, [0.74, 0.87, 0.58], 0.117);
}
const court = (x, z) => gpCourt(x,z) || (z > 26 && z < 39.5 && x > mainX(z) + 1.84 && x < 22);
function sapling(x, z, h) {
  if(gpCourt(x,z) || (gpReturn(x,z) && h>1.1))return;
  root.rod([x, 0, z], [x + 0.067, h * 0.82, z + 0.25], 0.059, 0.013, '#7d7355', 5);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      y = h * (0.59 + 0.059 * i),
      X = x + 0.73 * sin(a),
      Z = z + 0.71 * cos(a);
    root.rod([x + 0.044, y - 0.72, z + 0.164], [X, y, Z], 0.022, 0.009, '#786d56', 4);
    sprig(X, y - 0.27, Z, 1.46, 0.89, a, 0.1, 0, [0.77, 0.86, 0.54], 0.125);
  }
  root.block(x, z, 0.084, 0.094, h * 0.9);
}
export function gardens() {
  const ok = (x, z, r = 1) => roadDistance(x, z) > r && !obstacle(x, z, Math.min(0.97, r)) && !(x>-12 && x<6 && z>-11.3 && z<-3.8);
  const plant = (x, z, h, fn) => {
    if (ok(x, z, 0.39)) fn(x, z, h);
  };
  // Keep sightlines across the raised yard and the passage between buildings.
  for (const [x, z, h] of [
    [-6.17, -1.95, 9.63],
    [-12.21, -2.38, 11.56],
    [-21.08, -3.9, 9.18],
    [-41.54, -13.58, 9.67],
    [-45, -6.95, 11.6],
    [-22.72, -13.1, 9.95],
    [-35, 1.2, 8.2],
    [13.98, -6.8, 8.6],
    [14.56, 1.6, 9.14],
    [14.6, 8.74, 8.25],
    [16.55, -19, 11],
    [1.6, -30.15, 10.6],
    [-7.45, 9.21, 10],
    [-16.77, 20, 9.55],
    [29.4, 2.9, 12],
    [18.15, 43.75, 11.2],
    [9.71, 42.7, 8.45],
    [3.1, 15, 7.62],
    [-52, -9, 11],
    [19.1, -26.5, 8.91],
    [20, -14.26, 13.31],
    [-19.95, -7.27, 8.53],
    [36.91, 34.5, 8.914],
    [32.3, 31.87, 11.7],
  ])
    plant(x, z, h, tree);
  for (const [x, z, h] of [
    [-2.62, 6.9, 12.45],
    [-10.7, -9.13, 11.87],
    [-17.2, -22.15, 11.5],
    [2.48, -15.61, 12.3],
    [2.68, -19.35, 10.84],
    [17, -7, 13],
    [19, 1, 10.4],
    [-24, -16, 13],
    [-28, 3, 12],
    [-0.28, 12, 9.8],
    [13.8, 12, 13.1],
    [-1.52, -24.36, 12],
    [-27, -19, 13],
    [-23, -4.2, 10.7],
    [4.65, -33.2, 14.9],
    [14.7, 44.9, 10.71],
    [3.76, 39.54, 10.51],
  ])
    plant(x, z, h, palm);
  for (const [x, z, h] of [
    [2.44, 1.045, 4.13],
    [0.032, 0.137, 3.93],
    [3.58, 3.31, 4.6],
    [-2, 1.17, 4.49],
    [-4.85, 0.23, 3.87],
    [-0.55, 2.69, 4.37],
    [4.01, -9.451, 4.08],
    [1.53, -23.62, 4.25],
    [14.29, 2.54, 3.9],
    [15.29, -12.15, 4.1],
    [-13, -1.46, 4.18],
    [-21, 1, 4.5],
    [3.31, -24.3, 4.41],
    [10.89, 35.354, 2.729],
    [9.48, 39.75, 4.08],
    [10.7, 21.75, 3.88],
    [12.44, 14.65, 4.011],
    [14.8, -23.4, 4.41],
    [3.35, 7.44, 4.125],
    [1.29, 17.47, 3.96],
  ])
    plant(x, z, h, banana);
  sapling(-3.61, westZ(-3.61) - 3.8, 4.561);
  sapling(2.83, westZ(2.83) - 3.774, 4.396);
  for (let j = 0; j < 26; j++) {
    const x = rnd(-9.77, 4.85),
      z = westZ(x) - rnd(2.81, 3.47);
    bush(x, z, rnd(0.26, 0.595));
  }
  for (let j = 0; j < 195; j++) {
    const x = rnd(-11.84, 4.67),
      z = westZ(x) - rnd(2.32, 4.621);
    sprig(x, -0.045, z, 0.73, rnd(0.234, 0.58), rnd(0, pi), 0.127, 2, [0.58, 0.75, 0.53], 0, 'meadow');
  }
  for (let j = 0; j < 26; j++) {
    const x = rnd(-8.8, 5.28);
    bush(x, westZ(x) + rnd(2.08, 2.45), rnd(0.57, 1.126), false, rnd(0.186, 0.332));
  }
  for (const x of [-0.33, 1.23, 1.91, 2.84]) {
    bush(x, westZ(x) + 2.16, rnd(0.89, 1.319), true, 0.341);
  }
  for (let z = -24; z < -10.35; z += 0.776) {
    bush(mainX(z) - 4.64, z, rnd(1.46, 2.227), false, 0.345);
    bush(mainX(z) - 3.59, z, rnd(0.312, 0.688));
  }
  for (let z = 38; z < 45; z += 0.87) bush(10.8, z, rnd(1.13, 2.224));
  for (let j = 0; j < 11; j++) bush(28 + 0.64 * j, 31.235, rnd(1.05, 2.244));
  sapling(11.49, 26.256, 4.47);
  for (let i = 0; i < 7; i++) bush(4.44 + 0.57 * cos(i), -1.117 + 0.85 * sin(i), 1.157, false, 0.129);
  for (let z = 26.7; z < 39.2; z += 0.615) {
    if (z > 28.6 && z < 36.7) continue;
    bush(mainX(z) + 4.293, z, 0.47);
  }
  for (let i = -11.79; i < 4.39; i += 0.88) {
    bush(i, westZ(i) + rnd(2.51, 2.89), rnd(0.91, 1.53), false, 0.358);
    if (i > -5) cassava(i, westZ(i) + rnd(3.53, 3.97), rnd(1.99, 2.93));
  }
  for (const x of [3.75, -3.79, -8.76]) bush(x, westZ(x) + 2.25, rnd(0.71, 1.255), true, 0.326);
  for (let i = -18; i < 5; i += 0.773) {
    if (i < -6.19 || i > 2.15) bush(i, westZ(i) - rnd(3.81, 4.07), rnd(0.412, 1.186));
    if (i < 3.3) bush(i, westZ(i) - rnd(2.741, 3.28), rnd(0.23, 0.517));
  }
  for (let z = -40; z < 48; z += 0.93) {
    if (z < 2.7 || z > 39.7 || (z > 12.84 && z < 17.561) || (z > 19.5 && z < 23.24))
      bush(mainX(z) + rnd(2.791, 3.577), z, rnd(0.766, 1.39));
    if (z < -27.4 || (z > -24.1 && z < -8.47) || (z > -0.021 && z < 35.3)) {
      const x = mainX(z) - rnd(3.872, 4.462);
      if (z > 0 || z < -10.38) cassava(x, z, z < 0 ? rnd(1.67, 2.173) : rnd(2.05, 2.76));
      if (z > 1.1) bush(mainX(z) - 3.461, z, rnd(0.795, 1.27), z < 2, 0.381);
    }
  }
  for (let z = -14; z < 3; z += 0.83) bush(mainX(z) + rnd(4.96, 5.639), z, rnd(1.45, 2.465));
  for (let i = 0; i < 176; i++) {
    const x = rnd(-124, 61),
      z = rnd(-123, 124);
    if (!ok(x, z, 3.4) || (x > -25 && x < 26 && z > -42 && z < 45)) continue;
    if (i % 4 === 0) palm(x, z, rnd(8, 15));
    else tree(x, z, rnd(7, 14), dist(x, z) < 78);
  }
  for (let i = 0; i < 82; i++) {
    const a = i * 2.4,
      r = rnd(113, 144);
    if (ok(sin(a) * r, cos(a) * r, 1.4)) tree(sin(a) * r, cos(a) * r, rnd(10, 19), false);
  }
  for (const m of [false, true])
    for (let k = -107; k < (m ? 109 : -16); k += 1.56)
      for (const s of [-1, 1]) {
        if (m && k > -41 && k < 47) continue;
        const x = m ? mainX(k) + s * rnd(3.44, 6.37) : k;
        const z = m ? k : westZ(k) + s * rnd(2.43, 5.41);
        if (!ok(x, z, 0.74)) continue;
        const u = rnd();
        if (u < 0.113) tree(x, z, rnd(6.5, 11.81));
        else if (u < 0.158) palm(x, z, rnd(7, 14));
        else if (u < 0.266) banana(x, z, rnd(2.9, 4.76));
        else if (u < 0.88) bush(x, z, rnd(0.77, 1.87), u < 0.321);
      }
  for (let i = -76; i < -38; i += 4.6)
    for (const side of [-1, 1]) {
      const z = westZ(i) + side * 3.05;
      if (ok(i, z, 0.51)) tree(i, z, 8.32 + 1.72 * cos(i), false);
      bush(i, westZ(i) + side * 2.71, 1.93);
    }
  // Groundcover softens the gravel / grass join.
  for (let i = 0; i < 83; i++) {
    const x = 5 - i * 0.365;
    for (const s of [-1, 1]) {
      const z = westZ(x) + s * (1.702 + 0.185 * sin(i * 4.251 + s));
      sprig(
        x,
        -0.016,
        z,
        0.384 + 0.13 * cos(i * 5),
        0.168 + 0.08 * sin(i * 2),
        pi * (0.4 + 0.354 * cos(i * 7.6 + s)),
        0.015,
        2,
        [0.48, 0.53, 0.45],
        0,
        'meadow',
      );
    }
  }
  for (let i = 0; i < 1710; i++) {
    const m = rnd() < 0.61,
      t = i < 668 ? rnd(-21, 5) : m ? rnd(-108, 108) : rnd(-110, 4);
    const off = sample([-1, 1]) * (rnd(0.13, 1.73) + (m ? 1.775 : 1.24));
    const x = m ? mainX(t) + off : t,
      z = m ? t : westZ(t) + off;
    if (court(x, z) || roadDistance(x, z) < 0.13) continue;
    const h = rnd(0.103, 0.387),
      a = rnd(0, pi);
    sprig(x, -0.026, z, 0.47, h, a, 0.023, 2, [0.55, 0.7, 0.53], 0, 'meadow');
    if (i < 360) sprig(x, -0.015, z, 0.51, h, a + pi / 2, 0, 2, [0.51, 0.58, 0.47], 0, 'meadow');
  }
  for (const x of [-62, -64, -69, -74, -80, -88, -93, -98, -111]) {
    for (const side of [-1, 1]) {
      const z = westZ(x) + side * 3.12;
      sprig(x, 0, z, 6.81, 6.62, pi / 2 + 0.22 * side, 0.4, 0, [0.7, 0.82, 0.73], 0);
      sprig(x, 0, z, 4.75, 3.81, pi / 2 - 0.27 * side, 0.15, 3, [0.78, 0.8, 0.73], 0);
    }
  }
}
// Crossed, world-space leaf clusters plus solid trunks. Keep roads clear.
export function outerGardens() {
  function canopy(x, z, h) {
    const r = 0.017 * h,
      a = rnd(0, pi),
      palm = rnd() > 0.78;
    const b = h * (palm ? 0.54 : 0.34),
      w = h * (palm ? 0.68 : 0.85);
    root.rod([x, 0, z], [x, b + 0.18 * h, z], r, r * 0.62, [0.79, 0.73, 0.65], 5, 'palm', h / 4);
    root.block(x, z, r * 1.9, r * 1.9, b + 0.12 * h);
    root.ao(x, z, 3.1, 3.1, 0.024);
    const cell = palm ? 0 : sample([1, 3]);
    const tint = shade([0.61, 0.64, 0.57], rnd(0.88, 1.27));
    for (let j = 0; j < 3; j++)
      sprig(x, b - h * 0.08, z, w, h - b, a + (j * pi) / 3, rnd(-0.46, 0.46), cell, tint, 0, 'fronds');
    if (!palm) sprig(x, b - h * 0.16, z, w * 0.77, h * 0.53, a + pi * 0.57, 0.47, 0, [0.74, 0.81, 0.74]);
  }
  function clear(x, z) {
    return dist(x, z) > 114 && dist(x, z) < 563 && !obstacle(x, z, 1.45) && roadDistance(x, z) > 1.5;
  }
  for (let j = 0; j < 2600; j++) {
    const x = rnd(-555, 555),
      z = rnd(-555, 555);
    if (!clear(x, z)) continue;
    canopy(x, z, rnd(5.8, 14.7));
    if (j % 4 === 0 && clear(x + 4, z + 3)) canopy(x + 4, z + 3, rnd(6, 12));
  }
  for (const { x, z, len, dx, dz, half } of segments) {
    for (let s = 0.32; s < len; s += rnd(0.65, 1.63)) {
      const X = x + (dx * s) / len,
        Z = z + (dz * s) / len;
      if (dist(X, Z) < 106 || dist(X, Z) > 536) continue;
      for (const dir of [-1, 1]) {
        const line = (u) => [X - (dz * u * dir) / len, Z + (dx * u * dir) / len];
        const [u, v] = line(half + rnd(0.23, 1.57));
        if (roadDistance(u, v) < 0.15 || obstacle(u, v, 0.13)) continue;
        const angle = rnd(0, pi);
        sprig(u, -0.01, v, rnd(0.58, 1.56), rnd(0.15, 0.65), angle, 0.18, 2, [0.6, 0.68, 0.54], 0, 'meadow');
        const [a, b] = line(half + rnd(2.2, 5.67));
        if (!clear(a, b)) continue;
        const q = rnd();
        if (q < 0.066) canopy(a, b, rnd(6.7, 13.5));
        else if (q < 0.087) banana(a, b, rnd(3.5, 4.8));
        else if (q < 0.36) {
          const h = rnd(0.77, 1.84);
          for (let i = 0; i < 2; i++)
            sprig(a, 0, b, h * 1.68, h, angle + pi * 0.5 * i, 0.05, 3, [0.85, 1, 0.87]);
        }
      }
    }
  }
}

// Estimated paddies in open spaces. Rows stop before the independent road
// corridor and house footprints, regardless of the planting seed.
export function ricePlots() {
  for (let x = -520; x <= 520; x += 14)
    for (let z = -520; z <= 520; z += 14) {
      if (dist(x, z) > 536 || (x < 49 && dist(x, z) < 120)) continue;
      if (x < 292 && sin(x * 0.031) + cos(z * 0.025) < 0.23) continue;
      const gap = roadDistance(x, z);
      if (gap < 10.25 || gap > 38 || obstacle(x, z, 9.72)) continue;
      const hue = sample([
        [0.7, 0.81, 0.52],
        [0.6, 0.8, 0.61],
        [0.75, 0.91, 0.72],
        [0.87, 0.82, 0.62],
      ]);
      const maturation = rnd(0.77, 1.12);
      const a = rnd(-0.24, 0.22);
      for (let i = -4; i <= 4; i++)
        for (let j = -5; j <= 5; j++) {
          const px = x + i * 1.47 + rnd(-0.09, 0.09),
            pz = z + j * 1.225 + rnd(-0.074, 0.074);
          const h = maturation * rnd(0.86, 1.12);
          sprig(
            px,
            -0.081 * h,
            pz,
            1.92,
            h,
            a + ((i + j) % 2) * pi * 0.42,
            rnd(0.09, 0.26),
            0,
            shade(hue, rnd(0.68, 0.88)),
            0,
            'padi',
          );
        }
    }
}
export function plantEdges() {
  for (const { x, z, len, dx, dz, half } of segments) {
    const yaw = Math.atan2(-dz, dx);
    for (let at = 0; at < len; at += rnd(1.27, 2.37)) {
      const X = x + (dx * at) / len,
        Z = z + (dz * at) / len;
      if (dist(X, Z) > 528) continue;
      const nearby = dist(X, Z) < 132;
      for (const side of [-1, 1]) {
        const p = new Plot(X, Z, yaw);
        const depth = half + rnd(0.23, 0.56);
        const [sx, sz] = p.xz(0, depth * side);
        if (court(sx, sz) || roadDistance(sx, sz) < 0.14 || obstacle(sx, sz, 0.18)) continue;
        const h = rnd(0.14, 0.54),
          clump = rnd();
        if (clump > 0.56) {
          const w = rnd(0.68, 1.56),
            v = depth * side;
          p.face(
            [-w * 0.55, 0.022, v + side * 0.54],
            [w * 0.5, 0.019, v + side * 0.47],
            [w * 0.36, 0.021, v - side * 0.21],
            [-w * 0.23, 0.019, v - side * 0.1],
            [
              [0.67, 0.68, 0.46],
              [0.61, 0.59, 0.46],
              [0.87, 0.79, 0.72],
              [0.87, 0.76, 0.54],
            ],
            'litter',
            [w * 0.42, 0.41],
          );
        }
        for (let k = 0; k < (nearby ? 5 : 3); k++) {
          const d = depth + (0.53 * k) / 3;
          const [px, pz] = p.xz(rnd(-0.61, 0.61), side * d);
          if (roadDistance(px, pz) < 0.12 || obstacle(px, pz, 0.17)) continue;
          const high = h * rnd(0.67, 1.28) * (k === 0 ? 0.68 : 1);
          const weed = k > 0 && clump < 0.27;
          sprig(
            px,
            -high * (weed ? 0.15 : 0.061),
            pz,
            high * (weed ? 1.6 : 1.46),
            high,
            yaw + rnd(-1.34, 1.34),
            high * rnd(-0.13, 0.12),
            weed ? 2 : 1,
            shade([0.74, 0.79, 0.84], rnd(0.53, 0.99)),
            0,
            'verge',
          );
        }
        if (clump > 0.83) {
          const [px, pz] = p.xz(0, side * rnd(half + 1.26, half + 2.27));
          if (roadDistance(px, pz) < 0.95 || obstacle(px, pz, 0.79)) continue;
          const h = rnd(0.94, 2.12);
          root.ao(px, pz, h * 0.87, h * 0.83, 0.022);
          for (let j = 0; j < 2; j++)
            sprig(px, -0.099 * h, pz, h, h, yaw + j * pi * 0.5, 0.08, 3, [0.52, 0.64, 0.67], 0.06, 'verge');
        }
        if (nearby && clump > 0.4)
          for (let j = 0; j < 5; j++) {
            const u = rnd(-0.9, 0.91),
              v = side * (half + rnd(-0.29, 0.26));
            const q = p.at(u, v, rnd(0, pi)),
              w = rnd(0.03, 0.097);
            const C = sample(['#b08d46', '#735236', '#7e6b44', '#a78c56', '#826949']);
            q.face(
              [-w, 0.047, 0],
              [0, 0.048, 0.48 * w],
              [w, 0.054, 0],
              [0.15 * w, 0.053, -0.31 * w],
              [C, C, shade(C, 0.63), shade(C, 0.48)],
              'leaf',
            );
          }
      }
    }
  }
}

// CONTEXT, DPU 2025 STA 1+200/1+300: east verge has a dense green screen,
// with banana leaves and tall canopy. Placement is an estimate off the road.
export function surveyGreenery(){
 for(let z=-15,n=0;z>-56;z-=3.2,n++){
  const x=mainX(z)+4.2;
  if(roadDistance(x,z)>1.2&&!obstacle(x,z,.45)){
   bush(x,z,n%3?1.42:1.86);
   if(n%3===0&&!obstacle(x+1.8,z,.5))banana(x+1.8,z,3.1);
  }
  if(n%4===1&&roadDistance(x+3.1,z)>2.6&&!obstacle(x+3.1,z,.65))tree(x+3.1,z,8.1,true);
 }
}
