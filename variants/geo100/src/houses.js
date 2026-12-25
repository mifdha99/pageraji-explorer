// Hand-built massing hypotheses, in metres, relative to independent OSM plots.
// Local +Z faces the street. The rear and the occluded sides are inferred.
import { Plot, pi, shade, wall, panel, canvasMap, material } from './kit.js';

const timber = '#65412c',
  zinc = '#989588',
  cream = '#f0e8d2';
function room(p, w, d, y, h, color) {
  p.box(0, y / 2, 0, w + 0.09, y, d + 0.09, '#868071', 'cement', 1.6);
  p.box(0, (h + y) / 2, 0, w, h - y, d, color);
  for (const [angle, face, width] of [
    [0, d / 2, w],
    [pi, d / 2, w],
    [pi / 2, w / 2, d],
    [-pi / 2, w / 2, d],
  ]) {
    const s = p.at(0, 0, angle);
    wall(s, 0, y, face + 0.012, width, h - y, false, shade(color, 1.48));
    wall(s, 0, 0, face + 0.058, width + 0.08, y, true, [0.93, 0.88, 0.81]);
  }
}
// Timber-framed openings with a separate overlight and a deep reveal.
function opening(p, x, z, y, w, h, n = 1, frame = timber, door = false) {
  p.box(x, y + h / 2, z + 0.038, w + 0.13, h + 0.13, 0.088, frame);
  const cell = w / n;
  for (let i = 0; i < n; i++) {
    const X = x + cell * (i + 0.5 - n / 2);
    p.box(X, y + h / 2, z + 0.085, cell - 0.052, h, 0.031, '#252425');
    if (door) panel(p, X, y + 0.018, z + 0.104, cell - 0.06, h - 0.29, 0, [0.91, 0.73, 0.62]);
    else {
      p.box(X, y + 0.435 * h, z + 0.105, cell - 0.098, 0.81 * h, 0.024, '#34413e');
      p.box(X, y + 0.445 * h, z + 0.121, cell - 0.062, 0.036, 0.029, frame);
      p.box(X, y + 0.81 * h, z + 0.126, cell - 0.09, 0.027, 0.02, '#887a61');
    }
    p.box(X, y + h - 0.236, z + 0.122, cell, 0.056, 0.056, frame);
    p.box(X, y + h - 0.118, z + 0.124, 0.03, 0.214, 0.023, frame);
  }
  p.box(x, y - 0.042, z + 0.109, w + 0.21, 0.074, 0.18, frame);
}
// Ridge parallel to local Z. The triangle and all eaves are real geometry.
function gable(p, w, d, eave, rise, end, paint = '#bda392', apex = 0, wingDrop = 0) {
  const L = -w / 2,
    R = w / 2,
    H = eave + rise,
    F = d / 2 + 0.52;
  for (const s of [-1, 1]) {
    const edge = s < 0 ? L : R,
      low = eave - (s > 0 ? wingDrop : 0);
    const x = edge + 0.46 * s,
      y = low - ((H - low) * 0.46) / Math.abs(edge - apex);
    const z = F * s;
    p.face([x, y, z], [x, y, -z], [apex, H, -z], [apex, H, z], shade(paint, 1.29), 'roof', [
      (2 * F) / 3.6,
      Math.hypot(apex - x, H - y) / 3.6,
    ]);
    p.box(x, y - 0.075, 0, 0.095, 0.17, F * 2 + 0.05, '#50372b');
    for (const a of [-F, F]) {
      p.rod([x, y - 0.04, a], [apex, H - 0.04, a], 0.102, 0.102, timber, 6);
      p.rod([x, y + 0.04, a], [apex, H + 0.04, a], 0.05, 0.064, '#986047', 7);
    }
    const f = p.at(0, (s * d) / 2, s < 0 ? pi : 0);
    f.face([s * L, eave - wingDrop, 0], [s * R, eave - wingDrop, 0], [apex * s, H, 0], null, end);
    if (wingDrop) f.face([s * L, eave - wingDrop, 0], [apex * s, H, 0], [s * L, eave, 0], null, end);
    p.box(0, eave - wingDrop - 0.015, (s * d) / 2, w, 0.115, 0.11, timber);
  }
  p.rod([apex, H, -F - 0.11], [apex, H, F + 0.11], 0.112, 0.112, '#995338', 8);
}
function awning(p, x, wallZ, depth, width, frontHeight, rise, metal = true) {
  const q = p.at(x, wallZ),
    X = width / 2,
    H = frontHeight + rise;
  q.face(
    [-X, frontHeight, depth],
    [X, frontHeight, depth],
    [X, H, 0],
    [-X, H, 0],
    metal ? zinc : '#d4ad99',
    metal ? 'solid' : 'roof',
    [width / 3.1, depth / 3.1],
  );
  q.box(0, frontHeight - 0.064, depth, width + 0.06, 0.123, 0.097, metal ? '#898578' : '#764533');
  const n = Math.ceil(width / (metal ? 0.135 : 0.44));
  for (let i = 0; i <= n; i++) {
    const u = width * (i / n - 0.5),
      y = metal ? 0.006 : -0.094;
    q.rod(
      [u, H + y, 0],
      [u, frontHeight + y, depth],
      metal ? 0.017 : 0.05,
      metal ? 0.017 : 0.05,
      metal ? '#b5b3a9' : timber,
      4,
    );
  }
  q.box(0, frontHeight - 0.128, depth - 0.49, width - 0.15, 0.145, 0.102, '#514436');
}
function post(p, x, z, base, h, w = 0.19, colour = cream) {
  p.box(x, (h + base) / 2, z, w, h - base, w, colour);
  for (const [y, th, add] of [
    [base + 0.17, 0.34, 0.095],
    [base + 0.368, 0.056, 0.123],
    [h - 0.169, 0.162, 0.062],
    [h - 0.058, 0.057, 0.138],
  ])
    p.box(x, y, z, w + add, th, w + add, colour);
}
function cornerHouse(p, w, d, roof) {
  const y = 0.36,
    h = 3.58,
    f = d / 2,
    porch = 2.14,
    front = f - porch;
  const body = p.at(0, -porch / 2);
  room(body, w, d - porch, y, h, '#e2c597');
  roof(body, h, w, d - porch, 1.95, '#b29582');
  // Southern side facing the lane, boards and windows not a second porch.
  const side = p.at(-w / 2, -porch / 2, -pi / 2),
    l = d - porch;
  side.box(0, y + 0.2, 0.034, l, 0.402, 0.082, '#8d7b60');
  for (let i = 0; i < 77; i++) {
    const a = (i + 0.5) / 77 - 0.5;
    side.box(l * a, 2.09, 0.027, 0.013, 2.62, 0.018, i % 3 ? '#a0825e' : '#907252');
  }
  for (const x of [-4.32, -2.76, 0.47, 3.63]) opening(side, x, 0.043, 1.32, 0.69, 1.49, 1, '#5c3b25');
  for (const x of [-3.75, -1.05, 1.65, 3.75])
    opening(p, x, front, x === -1.05 ? y : 1.13, 1.15, x === -1.05 ? 2.23 : 1.47, 2, timber, x === -1.05);
  p.box(0, y / 2, f - porch / 2, w + 0.15, y, porch + 0.075, '#b5a590');
  p.box(-0.97, 0.086, f + 0.22, 1.83, 0.172, 0.424, '#978c75');
  p.box(-w / 2 + 0.91, 0.072, f + 0.207, 1.871, 0.144, 0.404, '#a79886');
  p.block(-w / 2 + 0.91, f + 0.207, 1.871, 0.404, 0.144);
  p.block(-0.97, f + 0.22, 1.83, 0.423, 0.18);
  const xx = [-w / 2 + 0.16, -1.9, 0.05, 2.41, w / 2 - 0.16];
  for (const [i, x] of xx.entries()) {
    post(p, x, f - 0.12, y, 2.97, i === 0 ? 0.35 : 0.243);
    if (i === 2 || !i) continue;
    const mid = (x + xx[i - 1]) / 2,
      len = x - xx[i - 1];
    p.box(mid, y + 0.378, f - 0.12, len, 0.756, 0.18, '#e6dfcc');
    p.box(mid, y + 0.78, f - 0.12, len, 0.088, 0.218, '#9b8064');
  }
  p.box(-w / 2 + 0.124, y + 0.39, f - porch / 2, 0.217, 0.78, porch, '#d0c7b3');
  p.box(-w / 2 + 0.124, y + 0.811, f - porch / 2, 0.26, 0.068, porch, '#7d694e');
  awning(p, 0, front - 0.035, 2.79, w + 1.06, 3.05, 0.51);
}
function redHouse(p, w, d) {
  // Offset front volume, rear room and the unbuilt recess along the north side.
  const f = d / 2,
    B = 0.29,
    rear = -0.89,
    front = f - 1.43,
    W = w - 1.72;
  const a = p.at(0.86, (front + rear) / 2);
  room(a, W, front - rear, B, 3.03, '#c14d36');
  const q = p.at(0.86, front);
  // Upper gable is slightly asymmetric, with a long slope at the south end.
  gable(a, W, front - rear, 3.67, 1.63, '#4c4a38', '#bd9982', -0.98, 0.64);
  q.box(-0.98, 3.372, 0.012, 5.42, 0.695, 0.052, '#9f4432');
  for (let i = 0; i < 8; i++) q.box(-0.98, 3.76 + i * 0.145, 0.047, 5.1 - 0.45 * i, 0.052, 0.058, '#785636');
  for (const [x, y, u, v] of [
    [-3.67, 3.69, 1.67, 3.69],
    [-3.63, 3.69, -0.98, 5.256],
    [-0.98, 5.256, 1.63, 3.69],
    [-0.98, 3.69, -0.98, 5.2],
    [-2.37, 3.69, -2.37, 4.39],
    [0.35, 3.69, 0.35, 4.4],
    [-2.34, 4.39, -0.98, 3.7],
    [0.35, 4.39, -0.98, 3.7],
  ]) {
    q.rod([x, y, 0.102], [u, v, 0.102], 0.055, 0.055, '#c19665', 4);
  }
  q.box(-1, 3.05, 0.08, 5.51, 0.166, 0.144, '#6e3928');
  opening(q, -2.75, 0.018, 1.008, 0.87, 1.62, 1, '#9e6338');
  opening(q, 0.42, 0.018, B + 0.033, 1.02, 2.31, 1, '#824526', true);
  opening(q, 2.49, 0.018, 0.885, 1.69, 1.74, 2, '#c38b54');
  for (const x of [-3.69, 1.491, 3.691]) q.box(x, 1.681, 0.031, 0.075, 2.719, 0.089, '#8e3c29');
  q.box(-1.05, 0.146, 0.77, 5.52, 0.292, 1.65, '#ce8873');
  q.box(-1.05, 0.075, 1.712, 5.74, 0.15, 0.32, '#a36958');
  q.box(-1.05, 0.284, 1.573, 5.56, 0.053, 0.097, '#e4a086');
  for (const x of [-3.556, 1.37]) post(q, x, 1.283, B, 2.777, 0.181, '#f6ebd8');
  awning(q, -1.062, -0.083, 1.97, 6.011, 2.883, 0.543, false);
  const back = p.at(-0.156, (rear - f) / 2);
  room(back, w - 0.312, f + rear, 0.203, 3.058, '#e3ab86');
  gable(back, w - 0.312, f + rear, 3.058, 1.69, '#b66f53');
  const r = back.at(0, (f + rear) / 2);
  opening(r, -3.81, 0.015, 0.91, 1.31, 1.52, 2, '#964333');
  opening(r, -2.39, 0.016, 0.21, 0.959, 2.26, 1, '#8a3725', true);
  awning(r, -2.78, 0, 1.41, 4.23, 2.694, 0.358);
  post(r, -4.18, 1.04, 0.205, 2.65, 0.125);
  r.box(-3.55, 0.106, 0.566, 1.89, 0.212, 1.196, '#c29c87');
  r.block(-3.55, 0.566, 1.89, 1.196, 0.214);
  // Slim clothes poles along the far side of the forecourt.
  for (const x of [2.89, 4.53]) {
    q.rod([x, 0, 4.15], [x + 0.065, 2.25, 4.15], 0.041, 0.029, timber);
    q.block(x, 4.15, 0.08, 0.08, 2.25);
  }
  q.rod([2.95, 2.04, 4.15], [4.6, 2.1, 4.15], 0.012, 0.012, '#66563f', 4);
}
function brickHouse(p, w, d) {
  const wing = 2.38,
    width = w - wing,
    F = d / 2,
    H = 3.52;
  const b = p.at(wing / 2, 0);
  room(b, width, d, 0.44, H, '#b7694a');
  gable(b.at(0, 0, pi / 2), d, width, H, 2.49, '#ac5e40', '#b6937e');
  const side = b.at(width / 2, 0, pi / 2);
  for (let j = 0; j < 55; j++) {
    const y = 0.47 + j * 0.099;
    const len = Math.min(d, Math.max(0, ((6 - y) / 2.49) * d));
    side.box(0, y, 0.025, len, 0.012, 0.016, '#bd9077');
    for (let i = -6; i <= 6; i++) {
      const x = i * 0.891 + (j % 2) * 0.448;
      if (Math.abs(x) < len / 2) side.box(x, y + 0.045, 0.027, 0.012, 0.089, 0.009, '#a57e61');
    }
  }
  for (const x of [-5.738, -2.69, 0.34, 3.326, 5.738]) side.box(x, 1.82, 0.06, 0.145, 3.64, 0.162, '#a29683');
  for (const x of [0.98, 3.96]) opening(side, x, 0.061, 1.491, 0.78, 1.196, 1, '#6d513b');
  wall(b, 0, 0.44, F + 0.032, width, H - 0.44, false, [1.48, 1.21, 0.85]);
  for (let x = -3.43; x < 3.8; x += 0.66) b.box(x, 3.023, F + 0.051, 0.471, 0.22, 0.072, '#49342b');
  b.box(-1.15, 1.54, F + 0.08, 1.61, 2.37, 0.115, '#352d26');
  for (const x of [-2.03, -0.27]) b.box(x, 1.54, F + 0.167, 0.114, 2.52, 0.188, '#945138');
  b.box(-1.15, 0.181, F + 0.194, 1.87, 0.362, 0.411, '#a39176');
  opening(b, 2.05, F + 0.041, 1.131, 1.609, 1.532, 2);
  const a = p.at(-width / 2, -0.4);
  room(a, wing, d - 0.8, 0.313, 3.071, '#d5b995');
  gable(a.at(0, 0, pi / 2), d - 0.8, wing, 3.071, 1.823, '#b88963');
  opening(a, 0, F - 0.4, 0.985, 1.31, 1.47, 2);
}
function longPorch(p, w, d, roof, white = false) {
  const depth = white ? 1.707 : 2.321,
    F = d / 2,
    z = F - depth,
    H = white ? 3.89 : 3.348,
    base = 0.29;
  const a = p.at(0, -depth / 2);
  room(a, w, d - depth, base, H, white ? '#faf6e8' : '#b2d7bd');
  roof(a, H, w, d - depth, white ? 2.311 : 2.14, white ? '#cba893' : '#a28a78');
  p.box(0, base / 2, F - depth / 2, w, base, depth, '#898277');
  for (let k = -2; k <= 2; k++) {
    const x = (k * w) / 5;
    if (k === 0) p.box(0, base + 1.154, z + 0.039, 1.049, 2.31, 0.106, '#352e29');
    else {
      opening(p, x, z, 0.914, 1.223, 1.59, 2, timber);
      p.box(x, 0.642, F - 0.144, w / 5, 0.701, 0.153, white ? '#ccc9b6' : '#88877d');
      p.box(x, 1.014, F - 0.144, w / 5 + 0.007, 0.097, 0.186, '#a7a79d');
    }
  }
  for (let k = 0; k < 6; k++) post(p, (k / 5 - 0.5) * (w - 0.223), F - 0.147, base, 2.843, 0.132);
  awning(p, 0, z - 0.03, depth + 0.573, w + 0.904, 2.943, 0.485, !white);
}
// Neutral original procedural concrete texture for the 2025 GP façade. Existing Explorer cement atlas
// has heavy green weathering; the surveyed shop's above-ground blockwork is pale gray.
material('gpConcrete',{map:canvasMap(160,160,(ctx,w,h)=>{
 let img=ctx.createImageData(w,h),seed=33117;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const v=213 + 8*Math.sin(x*.14)*Math.cos(y*.11) + ((seed>>>25)-64)*.19;
  let i=(y*w+x)*4;img.data[i]=v;img.data[i+1]=v+1;img.data[i+2]=v+1;img.data[i+3]=255;
 }ctx.putImageData(img,0,0);
})});
// 2025 DPU STA 1+200 - manual architectural geometry, not a photo texture.
// Actual OSM footprint remains independent. Hidden faces and dimensions estimated.
// Local +Z is the south-facing entrance to Toko GP; return wall faces east to main road.
function tokoGP(b){
  const a=b.points[1], c=b.points[2], r=b.points[3];
  const w=Math.hypot(c[0]-a[0], c[1]-a[1]), d=Math.hypot(r[0]-c[0],r[1]-c[1]);
  const x=b.points.reduce((v,p)=>v+p[0],0)/4, z=b.points.reduce((v,p)=>v+p[1],0)/4;
  const yaw=-Math.atan2(c[1]-a[1],c[0]-a[0]);
  const p=new Plot(x,z,yaw);
  p.levelHouse(w,d,.18);
  p.ao(0,0,w*1.2,d*1.2,.027);
  const front=p.at(0,d/2);
  const right=w/2, shopW=Math.min(8.7,w*.66), left=right-shopW, mid=(left+right)/2;
  const h=4.0, plaster='#e3e1db', concrete='#deddd7', steel='#565c5b', charcoal='#383b38';
  // Flat parapet and asymmetrical shallow metal awning. Store opening clear, interior remains generic.
  p.box(0,.09,0,w+.10,.18,d+.08,[.99,.96,.90],'gpConcrete',2.2);
  p.box(0,h-.13,0,w,.18,d,steel);
  p.box(0,h/2,-d/2+.12,w,h-.18,.22,plaster,'gpConcrete',2.2);
  p.box(-w/2+.1,h/2,0,.20,h-.18,d,concrete,'gpConcrete',2.3);
  p.box(w/2-.12,h/2,0,.24,h-.18,d,concrete,'gpConcrete',2.3);
  front.box((-w/2+left)/2,h/2,-.1,w-shopW,h-.18,.2,plaster,'gpConcrete',2.2);
  front.box(mid,3.55,-.10,shopW,0.90,.22,'#a3a9ac','gpConcrete',2.5);
  front.box(mid,3.99,.01,shopW+.10,.12,.27,'#686e70');
  front.box(mid,3.12,.01,shopW+.08,.13,.25,steel);
  // Surface inside is recessed; do not depict any particular inventoried goods.
  front.box(mid,1.60,-2.14,shopW-.18,2.82,.20,'#282e2b');
  front.box(left+.14,1.54,-1.02,.19,2.74,2.0,charcoal);
  front.box(right-.15,1.54,-1.02,.20,2.74,2.0,charcoal);
  front.box(mid,.13,.05,shopW+.35,.18,2.3,[.90,.87,.79],'gpConcrete',2.4);
  const roofEdge=front.at(mid+.12,-.04);
  awning(roofEdge,0,0,1.47,shopW+.44,2.89,.19);
  front.box(mid,2.66,.19,shopW*.92,.33,.06,'#754943');
  for (const x of [left+.14,mid+.32,right-.12]) front.box(x,1.54,.12,.105,2.78,.105,steel);
  // Name uses simple original neutral lettering; no original advertisement, logo or photo pixels.
  const signX=right-1.31, signY=2.66, signZ=.235;
  front.plane(signX,signY,signZ,2.13,.296,'#eee5d9');
  const glyph={T:['11111','00100','00100','00100','00100','00100','00100'],O:['01110','10001','10001','10001','10001','10001','01110'],K:['10001','10010','10100','11000','10100','10010','10001'],G:['01110','10001','10000','10111','10001','10001','01110'],P:['11110','10001','10001','11110','10000','10000','10000'],' ':['00000','00000','00000','00000','00000','00000','00000']};
  const word='TOKO GP', pix=.028;
  for(let k=0;k<word.length;k++)for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(glyph[word[k]][j][i]==='1')
    front.plane(signX+(k*6+i-(word.length*6-1)/2)*pix,signY+(3-j)*pix,signZ+.002,pix*.90,pix*.91,'#343736');
  // Recessed shelves and counter represented solely as shadow silhouettes.
  front.box(right-1.05,.66,-.82,1.28,.96,.49,'#4b4030');
  for(let i=0;i<3;i++){let X=left+.97+i*1.09;front.box(X,1.20,-1.91,.83,2.04,.18,'#504638');
    for(let j=0;j<4;j++)front.box(X,.38+j*.46,-1.78,.85,.065,.32,'#554b3b');}
  // Individual pale concrete block faces and staggered mortar seam geometry.
  const side=p.at(w/2,0,pi/2);
  const colors=['#dedfdb','#d3d5d3','#e0e1dd','#e6e6e0','#d4d6d4'];
  for(let j=0;j<12;j++)for(let i=0, u=-d/2+.34+(j%2)*.31;u<d/2-.19;u+=.68,i++){
    const W=Math.min(.64, (d/2-u)*2);
    if(W>.09)side.plane(u,.28+j*.294,.126,W,.266,colors[(i*11+j*7+i*j)%colors.length],'gpConcrete',[W/1.8,.16]);
  }
  for(let j=1;j<=12;j++)side.plane(0,.13+j*.294,.129,d-.17,.013,'#999c98');
  for(const u of [-d/2+.15,d/2-.14,-.62])side.box(u,2.06,.159,.12,3.67,.065,'#8e9595');
  side.box(0,3.96,.16,d,.12,.10,steel);
}
export function specialHouse(b, roof) {
  if (b.osm === '869932817') { tokoGP(b); return true; }
  if (![12, 14, 15, 16].includes(b.id)) return false;
  const p = new Plot(b.x, b.z, b.yaw);
  p.levelHouse(b.w, b.d, 0.29);
  p.ao(0, 0, b.w * 1.32, b.d * 1.24);
  if (b.id === 28) cornerHouse(p, b.w, b.d, roof);
  else if (b.id === 14) redHouse(p, b.w, b.d);
  else if (b.id === 15) brickHouse(p, b.w, b.d);
  else longPorch(p, b.w, b.d, roof, b.id === 12);
  return true;
}
