import { mainX, westZ, originalCount, homes, schools, corner, dist } from './geo';
import { root, Plot, sample, rnd, pi, cos, sin, shade, label, wall, panel, lamplight } from './kit.js';

const ivory = '#c7bca8',
  wood = '#78412b';
const colors = ['#f0daaf', '#eedebf', '#c7d8bf', '#f8e4b4', '#eceacb', '#a0cdbd', '#ffd692', '#c5e2e3'];
function roof(p, y, w, d, rise, paint, simple = false) {
  const W = w / 2 + 0.55,
    D = d / 2 + 0.56;
  const A = [-W, y, D],
    B = [W, y, D],
    C = [W, y, -D],
    E = [-W, y, -D];
  const u = Math.max(0.24, W - Math.min(D * 0.84, W * 0.74)),
    L = [-u, y + rise, 0],
    R = [u, y + rise, 0];
  const du = (2 * W) / 3.7,
    v = (2 * D) / 3.7,
    lr = (W - u) / 3.7,
    deep = Math.hypot(D, rise) / 3.7;
  const side = Math.hypot(W - u, rise) / 3.7;
  const tint = shade(paint, 1.35);
  p.face(A, B, R, L, tint, 'roof', null, [
    [0, 0],
    [du, 0],
    [du - lr, deep],
    [lr, deep],
  ]);
  p.face(C, E, L, R, tint, 'roof', null, [
    [0, 0],
    [du, 0],
    [du - lr, deep],
    [lr, deep],
  ]);
  p.face(B, C, R, null, tint, 'roof', null, [
    [0, 0],
    [v, 0],
    [v / 2, side],
  ]);
  p.face(E, A, L, null, tint, 'roof', null, [
    [0, 0],
    [v, 0],
    [v / 2, side],
  ]);
  if (simple) {
    p.box(0, y - 0.095, 0, W * 2, 0.2, D * 2, ivory);
    return;
  }
  for (const [a, b] of [
    [A, L],
    [B, R],
    [C, R],
    [E, L],
    [L, R],
  ])
    p.rod(a, b, 0.099, 0.098, '#854e3e');
  p.box(0, y - 0.102, 0, W * 2, 0.205, D * 2, '#714630');
  p.box(0, y - 0.09, 0, W * 2 + 0.04, 0.085, D * 2 + 0.04, ivory);
}
function windowFrame(p, x, y, z, w, h, c) {
  p.box(x, y, z + 0.027, w + 0.13, h + 0.14, 0.13, '#574233');
  panel(p, x, y - h / 2, z + 0.103, w, h, 1, [1.1, 1.08, 1.06]);
  for (const dir of [-1, 1]) p.box(x + dir * (w / 2 + 0.017), y, z + 0.1, 0.065, h + 0.08, 0.083, c);
  p.box(x, y - h / 2 - 0.064, z + 0.112, w + 0.28, 0.098, 0.23, '#b3a698');
  p.box(x, y + h / 2 + 0.056, z + 0.083, w + 0.18, 0.08, 0.157, c);
}
function house(b) {
  const { x, z, yaw, w, d, id } = b,
    p = new Plot(x, z, yaw),
    special = b === corner;
  const tk = schools.includes(id),
    f = d / 2,
    wide = dist(x, z) < 51;
  const base = special ? 0.92 : rnd(0.19, 0.47),
    h = base + (tk ? 3.48 : special ? 3.11 : rnd(2.83, 3.47));
  const porch = special ? 1.98 : Math.min(d * 0.25, rnd(1.24, 2.13)),
    face = f - porch;
  p.levelHouse(w, d, base);
  const paint = special ? '#f7f2dd' : tk ? '#edcc92' : sample(colors);
  const frame = tk ? '#447260' : sample([wood, '#5b473c', '#876348', '#607772', '#4c564a']);
  const body = shade(paint, 1.17);
  p.box(0, (h + base) / 2 - 0.059, -porch / 2, w, h - base - 0.08, d - porch, '#bdb4a1');
  p.box(0, base / 2, 0, w + 0.27, base, d + 0.19, [0.76, 0.67, 0.55], 'cement', 2.25);
  p.box(0, base - 0.045, 0, w + 0.35, 0.114, d + 0.3, [1.35, 1.31, 1.17], 'cement', 2.5);
  p.ao(0, 0, w * 1.6, d * 1.5);
  const endH = h - 0.18;
  wall(p, 0, base, face + 0.014, w, endH - base, false, shade(body, 0.68));
  if (base > 0.3) wall(p, 0, 0, f + 0.104, w + 0.245, base - 0.098, true);
  const back = p.at(0, -f, pi);
  wall(back, 0, base, 0.014, w, endH - base, false, body);
  for (const sign of [-1, 1]) {
    const flank = p.at((sign * w) / 2, -porch / 2, (sign * pi) / 2);
    wall(flank, 0, base, 0.014, d - porch, endH - base, false, body);
    if (wide) wall(flank, (sign * -porch) / 2, 0, 0.14, d + 0.185, base - 0.088, true);
    if (wide || d > 13)
      for (const u of [-1, 1])
        windowFrame(flank, u * (d - porch) * 0.226, base + 1.585, 0.021, 1.47, 1.53, frame);
    if (id % 2 === 0)
      flank.box(0, base + 0.19, 0.027, d - porch, 0.38, 0.056, special ? '#a19982' : '#807465');
  }
  roof(
    p,
    h,
    w,
    d,
    Math.min(3.28, Math.min(w, d) * (special ? 0.205 : rnd(0.21, 0.32))),
    sample(['#d1aca3', '#d6c1ab', '#c7aba3', '#cda692', '#d8c0aa']),
  );
  if (dist(x, z) > 112) return;
  const count = Math.max(2, Math.round(w / (special ? 3.65 : 3.5)));
  const col = tk ? '#538471' : special ? '#e3dfd1' : sample(['#dad1bc', '#a6987c', '#d7c8b0', '#786459']);
  const skirting = tk ? '#4e8065' : special ? '#685049' : '#877461';
  for (let i = 0; i <= count; i++) {
    const X = (w - 0.45) * (i / count - 0.5);
    p.box(X, (base + h) / 2 - 0.08, f - 0.16, 0.2, h - base - 0.09, 0.22, col);
    p.box(X, base + 0.34, f - 0.16, 0.28, 0.68, 0.3, skirting);
    p.box(X, base + 0.697, f - 0.16, 0.32, 0.095, 0.36, '#d7c9b4');
    p.box(X, h - 0.36, f - 0.16, 0.28, 0.24, 0.34, frame);
    if (i === count) continue;
    const mid = (w - 0.45) * ((i + 0.5) / count - 0.5);
    if (wide) {
      const rail = h - 0.52;
      // Slatted ventilation, recessed into a dark lintel.
      if (rail - 0.165 > base + 2.45) {
        p.box(mid, rail, face + 0.03, 1.28, 0.235, 0.063, '#3a322a');
        for (let k = -1; k <= 1; k++) p.box(mid, rail + 0.082 * k, face + 0.074, 1.32, 0.039, 0.08, frame);
      }
    }
    if (i === Math.floor(count / 2) || (tk && i % 2 === 1)) {
      p.box(mid, base + 1.225, face + 0.044, 1.67, 2.45, 0.151, '#514339');
      panel(p, mid, base + 0.01, face + 0.127, 1.57, 2.39, 0, [1.22, 1.16, 1.1]);
      for (const side of [-1, 1])
        p.box(mid + side * 0.124, base + 1.14, face + 0.154, 0.032, 0.188, 0.056, '#af9155');
      if (wide) {
        // Hanging porch light and woven mat.
        const line = f - 0.7;
        p.rod([mid, h - 0.16, line], [mid, h - 0.47, line], 0.014, 0.014, '#39382e', 5);
        p.rod([mid, h - 0.55, line], [mid, h - 0.43, line], 0.179, 0.046, '#475142', 10);
        p.bulb(mid, h - 0.574, line, 0.063, 0.085, 0.063, '#f1e7bb', 'bulbs', 0);
        p.ground(mid, face + 0.48, 1.03, 0.55, '#8e643d', 'solid', base + 0.023);
        for (const k of [-1, 1])
          p.ground(mid + 0.39 * k, face + 0.48, 0.041, 0.54, '#443927', 'solid', base + 0.027);
      }
      const n = Math.max(1, Math.ceil(base / 0.18) - 1);
      for (let j = 1; j <= n; j++) {
        const hh = base * (1 - j / (n + 1));
        p.box(mid, hh / 2, f + 0.12 + j * 0.274, 2.06, hh, 0.287, [1.08, 1.06, 1.02], 'cement', 1.55);
        p.box(mid, hh - 0.016, f + 0.134 + j * 0.274, 2.09, 0.037, 0.303, [1.65, 1.65, 1.53], 'cement', 1.55);
      }
      p.block(mid, f + 0.23 + n * 0.138, 2.09, 0.29 * n + 0.16, base);
    } else {
      windowFrame(p, mid, base + 1.54, face + 0.02, Math.min(w / count - 0.6, 2.04), 1.66, frame);
      if (wide && (special || i % 2 === 0)) {
        const y = base + (special ? 0.698 : 0.021),
          depth = f - (special ? 0.16 : 0.52);
        // Small clay planters placed on the ledge or porch slab.
        for (const s of [-1, 1]) {
          const cx = mid + s * 0.59,
            cz = depth,
            q = p.at(cx, cz, 0.14 * i);
          const pot = s === -1 ? '#9a5540' : '#77543a';
          q.rod([0, y, 0], [0, y + 0.247, 0], 0.109, 0.163, pot, 9);
          q.rod([0, y + 0.212, 0], [0, y + 0.26, 0], 0.177, 0.177, '#b56f4d', 9);
          q.bulb(0, y + 0.24, 0, 0.16, 0.039, 0.16, '#332e20', 'solid', 0);
          const k = 0.59 + 0.126 * Math.sin(i + id + s);
          for (let a = 0; a < 3; a++) {
            const plant = q.at(0, 0, (a * pi) / 3);
            plant.face(
              [-k * 0.66, y + 0.15, 0],
              [k * 0.66, y + 0.15, 0],
              [k * 0.66, y + 0.15 + k, 0.035],
              [-k * 0.66, y + 0.15 + k, 0.035],
              [
                [0.38, 0.39, 0.33],
                [0.38, 0.39, 0.33],
                [0.85, 0.84, 0.78],
                [0.85, 0.84, 0.78],
              ],
              'verge',
              null,
              [
                [0.008, 0.005],
                [0.492, 0.005],
                [0.492, 0.493],
                [0.008, 0.493],
              ],
            );
          }
        }
      }
      if (special) {
        p.box(mid, base + 0.31, f - 0.16, (w - 0.45) / count - 0.16, 0.62, 0.17, '#a29980');
        p.box(mid, base + 0.654, f - 0.16, (w - 0.45) / count - 0.14, 0.072, 0.237, '#5d4338');
      }
    }
  }
  if (wide) {
    p.box(0, h - 0.29, f - 0.13, w + 0.14, 0.22, 0.25, skirting);
    for (let u = -w / 2; u < w / 2; u += 0.53)
      p.box(u, h - 0.235, f - porch / 2, 0.082, 0.124, porch + 0.81, '#5d4b3a');
    const gutter = p.at(0, f + 0.4);
    gutter.rod([-w / 2 - 0.54, h - 0.133, 0], [w / 2 + 0.56, h - 0.133, 0], 0.054, 0.054, '#746d62');
    gutter.rod([w / 2 - 0.15, 0, -0.51], [w / 2 - 0.15, h - 0.13, 0], 0.051, 0.051, '#7a756e');
  }
  if (!tk) p.ground(0, f + 1.37, w + 0.48, 2.74, [1.47, 1.43, 1.3], 'gravel', 0.013, 3.9);
}
// Short, segmented retaining walls. Angles follow the independent street centre lines.
function bank(x, z, yaw, len, h, cap = false) {
  const p = new Plot(x, z, yaw);
  p.box(0, h / 2 - 0.03, 0, len, h + 0.06, 0.32, '#6e695d');
  for (const dir of [0, pi]) wall(p.at(0, 0, dir), 0, 0, 0.166, len, h, true, [0.916, 0.978, 0.93]);
  for (const side of [-1, 1])
    wall(p.at(side * (len / 2 + 0.003), 0, (side * pi) / 2), 0, 0, 0, 0.324, h, true, [0.82, 0.865, 0.87]);
  if (cap) p.box(0, h, 0, len + 0.01, 0.072, 0.363, [1, 1.04, 1.02], 'cement', 1.66);
  p.block(0, 0, len, 0.326, h + 0.04);
}
function junction() {
  const lane = -Math.atan2(19.354, 111.79);
  bank(-3.76, westZ(-3.76) + 2.08, lane, 16, 0.52);
  bank(mainX(7) - 3.48, 7, pi / 2 - 0.129, 14.35, 0.52);
  bank(-6.7, westZ(-6.7) - 3.94, lane, 11.84, 0.64, true);
  bank(mainX(-13.21) - 3.04, -13.21, pi / 2 - 0.129, 13.8, 0.67);
  const wallAngle = pi / 2 - 0.129;
  for (const z of [-5.36, 0.33]) {
    const p = new Plot(mainX(z) - 2.41, z, wallAngle);
    p.box(0, 0.29, 0, 1.5, 0.57, 0.24, '#b3b0a7');
    wall(p, 0, 0.03, 0.134, 1.5, 0.532, false, [0.99, 1.03, 1.13]);
    p.block(0, 0, 1.53, 0.25, 0.6);
  }
  // Dark bed of a roadside swale. The verge remains level for the controller.
  const swale = new Plot(0.77, westZ(0.77) - 2.48, lane);
  swale.ground(0, 0, 9.33, 0.79, [0.42, 0.51, 0.49], 'gravel', 0.021, 1.95);
  for (let k = 0; k < 48; k++) {
    const x = rnd(-4.66, 4.62),
      s = rnd(0.071, 0.174);
    swale.bulb(
      x,
      0.042,
      sample([-1, 1]) * rnd(0.32, 0.43),
      s,
      s * 0.75,
      s * 0.91,
      sample(['#797563', '#615c4e', '#737751']),
      'leaf',
      0.22,
    );
  }
  const gate = new Plot(-17, westZ(-17) + 2.53, lane);
  for (const x of [-1.41, 1.41]) {
    gate.box(x, 1.06, 0, 0.38, 2.12, 0.38, '#965338');
    gate.box(x, 2.075, 0, 0.54, 0.139, 0.52, '#815034');
    gate.box(x, 2.207, 0, 0.47, 0.135, 0.47, '#c99771');
    gate.block(x, 0, 0.41, 0.41, 2.3);
  }
}

function fence() {
  const p = new Plot(-36, westZ(-36) - 2.51, -0.19);
  const list = ['#c9b98b', '#b79073', '#98a691', '#c6b693', '#bd8776'];
  for (let i = 0; i < 12; i++) {
    if (i === 5) continue;
    const x = (i - 5.5) * 3.18;
    p.box(x, 0.31, 0, 3.18, 0.62, 0.19, '#777c70');
    p.box(x, 0.807, 0, 3.18, 0.38, 0.169, list[i % 5]);
    p.box(x, 1.03, 0, 3.22, 0.07, 0.213, '#72795a');
    p.box(x - 1.54, 0.556, 0, 0.175, 1.11, 0.257, '#977155');
    p.block(x, 0, 3.18, 0.18, 1.08);
  }
  const sp = p.at(2.3, 0.2);
  for (const x of [-1.23, 1.23]) sp.post(x, 0, 0.05, 3.12, '#52504c');
  label(
    'tk',
    [
      ['TK MUSLIMAT NU', 0.22, 0.13],
      ['DIPONEGORO 30', 0.47, 0.207],
      ['P A G E R A J I', 0.68, 0.136],
      ['Cilongok   •   Banyumas', 0.852, 0.108, '#ffd479'],
    ],
    '#245e4f',
    '#f9f2cd',
    2.06,
  );
  sp.block(0, 0, 2.71, 0.15, 3.18);
  sp.plane(0, 2.42, 0, 2.76, 1.34, '#fff8e8', 'tk');
}
// Reuse the same materials on the outer blocks, with fewer pieces per facade.
export function outerHomes() {
  for (const { x, z, w, d, yaw, id } of homes.slice(originalCount)) {
    const p = new Plot(x, z, yaw),
      base = rnd(0.16, 0.5),
      h = base + rnd(2.95, 3.62);
    const f = d / 2,
      porch = Math.min(d * 0.23, 1.38),
      face = f - porch;
    p.levelHouse(w, d, base);
    const tint = shade(sample(colors), 1.04);
    p.box(0, base / 2, 0, w + 0.19, base, d + 0.2, [1.01, 0.98, 0.9], 'cement', 2.5);
    p.ao(0, 0, w * 1.52, d * 1.5);
    wall(p, 0, base, face, w, h - base, false, shade(tint, 0.74));
    wall(p.at(0, 0, pi), 0, base, f, w, h - base, false, tint);
    panel(p, 0, base, face + 0.023, Math.min(1.55, w * 0.45), 2.36, 0);
    for (const s of [-1, 1]) {
      const side = p.at((s * w) / 2, -porch / 2, (s * pi) / 2);
      wall(side, 0, base, 0, d - porch, h - base, false, tint);
      if (d > 4.5) panel(side, 0, base + 0.71, 0.026, 1.48, 1.49, 1);
      if (w > 5.5) panel(p, s * w * 0.304, base + 0.71, face + 0.027, Math.min(1.85, w * 0.236), 1.49, 1);
      p.box(s * (w / 2 - 0.21), h / 2, f - 0.14, 0.19, h, 0.19, id % 3 === 0 ? '#8e7250' : '#e8ddc2');
    }
    roof(
      p,
      h,
      w,
      d,
      Math.min(3.18, Math.min(w, d) * rnd(0.21, 0.35)),
      sample(['#d2c1af', '#d1a897', '#b09188', '#cd9780']),
      true,
    );
  }
}
export function buildings() {
  homes.slice(0, originalCount).forEach(house);
  fence();
  junction();
}
export function utilities() {
  const sequences = [
    [-145, -111, -84, -51, -25, -7.27, 17, 38, 65, 94, 120, 143].map((z) => [mainX(z) - 2.87, z]),
    [-117, -93, -63, -39, -15].map((x) => [x, westZ(x) + 2.37]),
  ];
  for (const list of sequences)
    list.forEach(([x, z], i) => {
      const p = new Plot(x, z);
      p.post(0, 0, 0.152, 7.42, '#958d77', 9);
      p.block(0, 0, 0.23, 0.23, 7.42);
      p.box(0, 6.92, 0, 1.03, 0.073, 0.12, '#4a5051');
      p.box(0, 5.41, 0, 0.38, 0.42, 0.33, '#5a5851');
      for (let n = 0; n < 4; n++) {
        const c = n === 3 ? '#eae2ca' : n % 2 ? '#41454a' : '#d4513e';
        p.rod([0, 0.31 * n, 0], [0, 0.31 * n + 0.305, 0], 0.153, 0.154, c, 8);
      }
      const lane = list === sequences[1];
      if (i % 2 === 1 || lane) {
        const arm = lane ? p.at(0, 0, Math.PI * 0.5) : p;
        const baseY = lane ? 4.63 : 5.8;
        arm.rod([0, baseY, 0], [1.67, baseY + 0.5, 0], 0.037, 0.037, '#504d44');
        arm.bulb(1.8, baseY + 0.476, 0, 0.38, 0.11, 0.19, '#464645');
        lamplight(arm, 1.852, 0, baseY + 0.401);
      }
      if (!i) return;
      for (let k = 0; k < 4; k++) {
        const dx = (k - 1.5) * 0.264,
          H = k < 3 ? 7.03 : 5.43;
        p.box(dx, H, 0, 0.085, 0.196, 0.093, '#362f2e');
        const [x0, z0] = list[i - 1];
        let prev;
        for (let j = 0; j <= 7; j++) {
          const t = j / 7,
            a = [x0 + (x - x0) * t + dx, H - (k === 3 ? 3.8 : 2.17) * t * (1 - t), z0 + (z - z0) * t];
          if (prev) root.rod(prev, a, k === 3 ? 0.022 : 0.012, k === 3 ? 0.022 : 0.012, '#322d2c', 3);
          prev = a;
        }
      }
    });
}
