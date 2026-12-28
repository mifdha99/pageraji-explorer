import {place,readyAsia} from './asia.js';
import {pseudostem} from './roadside.js';
import {shrub,frond} from "./botany.js";
import { access } from './section';
import { localOffset } from './surface';
import { crown } from './daylight.js';
import { height, mainX, westZ, segments, obstacle, shadeVolume, roadDistance, dist } from './geo';
import { root, Plot, rnd, sample, cos, sin, pi, tau, shade } from './kit.js';
// Each cluster uses a different part of one alpha atlas. Planes stay fixed in
// world space. Folded wings and staggered depth prevent rotation with the camera.
function sprig(x, y, z, w, h, angle, lean, cell, tint, fold = 0, tex = 'foliage') {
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
  shrub(x,z,h,red,base);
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
      w*.83,
      h*.81,
      a,
      rnd(-0.26, 0.26) * h,
      red ? 2 : 3,
      shade(color, 0.8),
      h > 0.95 ? 0.15 * h : 0,
    );
  }
}
function banana(x, z, h) {
  // Explicit photographed clusters only. Preserve all obstacle and random-stream calls.
  const detailed=readyAsia()&&[-1.33,-43.66,86.5,84,-45.2,-47.2,-53,-5.87,-11,-28,-49.1,1.045,-4.42,72].includes(z);
  if(detailed){
    const yaw=z===-1.33?-1.12:z*.78;
    const plant=place('banana_plant',x,height(x,z)-.024,z,yaw,h/4.85,79);
    if(z===-1.33)plant.scale.multiplyScalar(1.12);
  }else frond(x,z,h,"banana",0);
  if(dist(x,z)<103&&Math.abs(x-mainX(z))<9)pseudostem(x,z,h);
  crown(x, z, h * 0.85, 0.75);
  shadeVolume(x, z, h * 0.524, h);
  const a = rnd(0, pi);
  for (let k = 0; k < 2; k++) {
    const yaw = a + (k * pi) / 2;
    const w = h * rnd(0.81, 1.13);
    const H=h*rnd(.91,1.06),sway=rnd(-.094,.094)*h;
    if(!detailed&&dist(x,z)>18)sprig(x,0,z,w*.67,H*.8,yaw,sway,1,[.87,.85,.78],.05*h);
  }
  if(!detailed)root.rod([x, 0, z], [x + 0.07, 1.19, z], 0.125, 0.076, '#a59856', 6, 'palm');
  root.ao(x, z, h * 0.77, h * 0.82);
  root.block(x, z, 0.21, 0.21, 1.6);
}
function tree(x, z, h, detail = true) {
  const X = x + rnd(-0.56, 0.56),
    Z = z + rnd(-0.6, 0.62),
    Y = h * rnd(0.34, 0.458),
    r = h * rnd(0.017, 0.027) * (dist(x, z) < 26 ? 0.648 : 1);
  crown(X, Z, h * 0.55, 1.4);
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
    const bark = [0.586, 0.528, 0.461];
    if(detail&&dist(x,z)<101&&Math.abs(mainX(z)-x)<9&&i%2===0){
      const k=midY*.72,dx=.47*sin(a+z),dz=.77*cos(a+z);
      // Lower lateral branches break up the otherwise repeated fork.
      const tip=[elbow[0]+dx,k+.6,elbow[2]+dz];
      root.rod(fork,tip,r*.42,.018,bark,5,'palm');
      for(let j=0;j<3;j++){
        const ang=a+j*1.81;
        sprig(tip[0]+.47*sin(ang),tip[1]-.63,tip[2]+.58*cos(ang),size*.57,size*.54,ang,
          .15,3,[.51,.56,.53],.22,'fronds');
      }
    }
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
  const dx = rnd(-0.13, 0.13) * h,
    dz = rnd(-0.11, 0.11) * h,
    X = x + dx,
    Z = z + dz;
  root.block(x, z, 0.33, 0.33, h);
  if(readyAsia()&&[79.2,69,54,-51.3,-69,-78,-97,-22.15,-9.13,6.9,-33.2].includes(z)){
    const palmNew=place('coconut_palm',x,height(x,z)-.035,z,Math.atan2(-dz,dx),h/9.76,132);
    palmNew.scale.x*=.93;palmNew.scale.z*=.93;
    crown(X,Z,h*.51,.88);return;
  }
  const mid = [x + dx * 0.62, h * 0.56, z + dz * 0.62];
  root.rod([x, -0.03, z], mid, 0.22, 0.16, '#d9cbbc', 8, 'palm', h * 0.28);
  root.rod(mid, [X, h, Z], 0.16, 0.121, '#c1b7ae', 8, 'palm', h * 0.23);
  const span = Math.min(8.75, h * 0.79);
  frond(X,Z,h+height(x,z)-height(X,Z),"palm",span);
  crown(X, Z, span * 0.68, 0.88);
  for (let j = 0; j < 3; j++) {
    const a = (pi * j) / 3;
    sprig(X, h-span*.32, Z, span*.62,span*.61,a,0,0,[.62,.69,.56],0,"fronds");
  }
  for (let j = 0; j < 4; j++)
    root.bulb(X + sin(j * 2) * 0.17, h - 0.26, Z + cos(j * 2) * 0.15, 0.14, 0.185, 0.14, '#677142');
}
// Stem layer under the leaf crowns on the retaining bank.
function cassava(x, z, h) {
  const Y = h * 0.44;
  for (let j = 0; j < 4; j++) {
    const px = x + rnd(-0.31, 0.28),
      pz = z + rnd(-0.32, 0.31);
    root.rod([px, 0, pz], [px + rnd(-0.13, 0.19), Y + 0.28, pz + 0.065], 0.025, 0.019, '#887557', 4);
  }
  bush(x, z, h - Y, false, Y - 0.117);
  sprig(x, Y - 0.191, z, h * 0.64, h * 0.61, pi * 0.44, 0.083, 0, [0.74, 0.87, 0.58], 0.117);
}
// New planting in the three photographed road views is keyed to fixed offsets.
// Outside these strips the old peripheral generator remains in use.
const observed=(x,z)=>z>=-103 && z<=103 && Math.abs(x-mainX(z))<11.5;
const court = (x, z) =>
  observed(x,z) ||
  (x>3.8&&x<8.4&&Math.abs(z-westZ(x))<1.93) ||
  localOffset(x,z)<-.05 ||
  (x > 0 && x < 8.4 && z < -5.1 && z > -21) ||
  (x > 65 && x < 75 && z < -459 && z > -476) ||
  (z > 26 && z < 39.5 && x > mainX(z) + 2.3 && x < 22);
function sapling(x, z, h) {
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
// Fixed clusters visible on the outside of the two verges. Individual
// leaf angles and shoot heights are procedural detail, never GPS points.
function fringe(){
 const tuft=(side,z,gap,h,span,red=false)=>{
   const x=mainX(z)+side*gap;
   const p=new Plot(x,z,0);
   p.level=height(x,z);
   for(let i=0;i<17;i++){
     const a=i*2.4+z*1.65, tall=h*(.69+.27*cos(i*4.177)+.065*sin(i*3+z));
     const r=span*(.32+.67*i/16);
     const leaf=t=>{
       const width=(red?.058:.022)*(.06+.94*sin(pi*t)**.66);
       const y=.02+tall*(1.3*t-.46*t*t)-t*t*t*.76*r;
       return [-1,1].map(s=>[r*t*t*cos(a)+s*width*sin(a),y,r*t*t*sin(a)-s*width*cos(a)]);
     };
     const base=red?['#913441','#b74949','#9e4056'][i%3]:['#67803b','#638a49','#95a54b','#62753c'][i%4];
     for(let j=0;j<4;j++){
       const [L,R]=leaf(j/4),[U,V]=leaf((j+1)/4);
       const c=shade(base,.34+j*.24);
       p.face(L,R,V,U,[c,shade(c,.91),shade(c,1.2),shade(c,1.36)],'leaf');
     }
   }
 };
 // STA 1+100. Clipped hedge on top of the return, coarse leaves in the
 // opening by the green house, lower vegetation in front of the stone.
 for(let j=0;j<10;j++)bush(mainX(86.27)+3.98+.49*j,86.27-.071*j,.91+.07*cos(j),false,.59);
 for(let j=0;j<10;j++)bush(mainX(87.2)-4.3-.43*j,87.2-.061*j,.79+.09*sin(j),false,.06);
 for(const [s,z,o,h,r,red] of [
   [-1,91.82,3.11,.38,.28],[-1,92.18,3.68,.56,.36],[-1,92.49,4.07,.61,.3],[-1,83.6,3.9,1.63,.83],[-1,84.3,4.38,1.58,.8],[-1,83.2,4.75,1.53,.74],
   [1,90.27,4.28,.71,.58],[1,90.78,4.45,.51,.71],[1,91.4,3.89,.55,.45],
   [-1,-.46,4.73,1.39,.54,true],[-1,-.02,4.6,1.05,.47,true],
   [1,2.17,3.45,.92,.54],[1,1.8,3.63,1.04,.53],[1,-.1,3.41,.65,.46],
   [1,-3.99,4.26,1.26,.71],[1,-3.34,3.79,.84,.64],[1,-2.99,4.11,1.12,.61],
   [1,-2.02,3.72,.76,.52],[1,-1.61,4.41,.95,.61],[1,-.96,4.08,.86,.68],[1,-.68,3.86,.78,.59],
   [1,-5.68,3.49,.78,.53],[1,-6.21,3.58,.81,.57],[1,-11.27,3.37,1.29,.47],
   [1,-42.02,4.08,1.35,.54,true],[1,-42.89,4.1,1.11,.54,true],
   [1,-43.35,3.62,.87,.53],[-1,-45.15,4.23,1.13,.54],[-1,-39.94,3.42,1.18,.53],
 ])tuft(s,z,o,h,r,red);
 // Projecting banks, interrupted at the visible concrete return and sign.
 // Ground-cover grows from the outer lip and never on the carriageway.
 for(const [s,a,b,h] of [[1,89.6,99,.43],[1,72,85.62,.52],[-1,72.5,87.8,.67],
   [1, -5.93,4.36,.46],[1,-13.18,-7.58,1.04],[1,-23.7,-15.44,.98],
   [1,-37.9,-26.3,.56],[1,-63,-42.98,.97],[-1,-43,-37.2,.81],
   [-1,-56.8,-45.25,.32],[1,-94,-69,.61],[-1,14,24,.51],[1,44,68,.71],[-1,91.73,96.6,.42]]){
    for(let z=a;z<b;z+=.51){
      const x=mainX(z)+s*(3.46+.085*sin(z*4.02));
      if(obstacle(x,z,.09))continue;
      const opening=s>0 && z> -15.9 && z< -4.55 ? .48:1;
      const v=h*opening*(.89+.18*cos(z*1.92)+.19*sin(3.88*z));
      bush(x,z,v,false,.012);
      if(v>.48) sprig(x-s*.34,.09,z,1.12,v*.78,.76*sin(z*4),-.14,3,[1.16,1.21,.96],.14);
    }
 }
 // Low ground cover each side of the access at the green gable,
 // stopping short of both the concrete shoulder and the open entrance.
 for(const [s,a,b] of [[-1,91.55,97.3],[-1,86.54,88.29],[1,89.87,96.4]]){
   for(let z=a;z<b;z+=.183)for(let i=0;i<5;i++){
     const d=(s>0?3.49:2.77)+i*.333+.066*cos(z*15);
     const x=mainX(z)+s*d;
     const h=.22+.091*cos(z*4+i*5)+.043*sin(z*17);
     sprig(x,-.017,z,.65,h,.9*sin(z*8.61+i),.027,1,[.78,.94,.66],.079,'verge');
   }
 }
 // Grouped understorey around the pier and beside the open shop frontage.
 for(const [s,z,o,h,w] of [[1,-44,3.91,1.92,2.18],[1,-44.45,4.23,2.4,2.52],[-1,-41.22,4.32,2.43,2.08],
   [-1,-43.71,4.23,3.11,2.54],[1,-6.3,5.4,1.75,2.14],[1,-3.48,5.35,1.12,1.71],
   [1,-1.31,6.24,.93,1.67],[1,1.43,4.96,.79,1.26],[-1,82.42,4.69,2.65,2.02]]){
   for(let j=0;j<3;j++)sprig(mainX(z)+s*o,-.018,z,w,h,.48+j*1.05,.15,3,[.55,.65,.58],.159,'fronds');
 }
 for(let n=0;n<37;n++){
    const z=-4.65+n*.161,x=mainX(z)+3.83+.22*sin(n);
    sprig(x,-.05,z,1.21,.67+.18*cos(n*.85),n*.818,.082,3,[.57,.65,.57],.131,'fronds');
 }
 // Spaced cover on the bank along the white fence and the entrance.
 for(let j=0;j<19;j++){
    const z=-44.64-j*1.015;
    bush(mainX(z)-5.1,z,2.72+.49*cos(j*2.21),false,.23);
 }
}
export function gardens() {
  const ok = (x, z, r = 1) => !court(x,z) && roadDistance(x, z) > r && !obstacle(x, z, Math.min(0.97, r));
  const plant = (x, z, h, fn) => {
    if ((!observed(x,z)&&ok(x,z,.39)) || (observed(x,z)&&z<46&&z>-39&&roadDistance(x,z)>.69&&!obstacle(x,z,.33))) fn(x,z,h);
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
    [13.21, -4.42, 4.74],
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
  sapling(-1.52, westZ(-1.52) - 3.774, 4.396);
  for (let j = 0; j < 26; j++) {
    const x = -9.77+.39*j,
      z = westZ(x) - 3.09;
    bush(x, z, rnd(0.26, 0.595));
  }
  for (let j = 0; j < 195; j++) {
    const x = -11.84+(j%65)*.2,
      z = westZ(x) - (2.91+.58*Math.floor(j/65));
    // Keep two RNG draws per cluster so the rest of the village stays fixed.
    const size = rnd(0.225, 0.61), yaw = rnd(0, pi);
    if(x+.84*size>.27)continue; // Stop at the shop driveway.
    const lush = 0.81 + 0.19 * sin(1.86*x - 0.96*z);
    sprig(x, -0.035, z, size*1.68, size*lush, yaw, 0.15*cos(j*2.4), 2,
      [0.51*lush, 0.72*lush, 0.62*lush], 0.084, 'meadow');
    if (j % 3 === 0)
      sprig(x, -0.035, z, size*1.32, size*0.83, yaw + pi/2, -0.07, 2,
        [0.42, 0.59, 0.51], 0.06, 'meadow');
  }
  for (let j = 0; j < 26; j++) {
    const x = rnd(-8.8, 5.28);
    bush(x, westZ(x) + rnd(2.08, 2.45), rnd(0.57, 1.126), false, rnd(0.186, 0.332));
  }
  for (const x of [-0.33, 1.23, 1.91, 2.84]) {
    bush(x, westZ(x) + 2.16, rnd(0.89, 1.319), true, 0.341);
  }
  for (let z = -24; z < -21.4; z += 0.776) {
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
    // The legacy verge continued through the shop apron. Turn its end
    // along the planted boundary while retaining all other plant anchors.
    const edge = i>0?-.37-.14*cos(i*3):i;
    if (i < -6.19 || i > 2.15) bush(edge, westZ(edge) - rnd(3.81, 4.07) - Math.max(0,i)*.79, rnd(0.412, 1.186));
    if (i < 3.3) bush(edge, westZ(edge) - rnd(2.741, 3.28) - Math.max(0,i)*.72, rnd(0.23, 0.517));
  }
  // Near margins visible at the three reference stations.
 for(const [z,o,h] of [[-1.33,4.93,3.68],[-43.66,6.21,3.01],[86.5,7,4.4]])banana(mainX(z)+o,z,h);
 for(const [z,o,h] of [[83.6,-5.56,2.43],[83.7,-6.3,1.8],[84,-4.8,1.63],[-1.2,-4.3,1.45],[-.5,-4,1.44],[.3,-4.35,1.17],[1,-4,1.05],[-39.5,-4.1,1.81],[-40.2,4,1.84],[-43.8,4.5,1.34]])bush(mainX(z)+o,z,h,z===-.5);
 for(let z=92.9;z<97.2;z+=.51)bush(mainX(z)-5.65,z,.97,false,.045);
 for(let z=77.4;z<86.4;z+=.56)bush(mainX(z)+4.44,z,1.14,false,.34);
  // Lateral offsets from Gedong Papak. Only side and grouping are observed.
  const put=(fn,z,off,h)=>{const x=mainX(z)+off;if(!obstacle(x,z,.23))fn(x,z,h)};
  for(const [z,o,h] of [[3.9,7.45,11.9],[-12,7.8,10],[-45,6.4,10.4],[-54.3,-5.6,9.9],[87.9,8,11],[82,6,8.3],[74.5,-6.35,7.5],[72,6,10],[61,5,8],[52,-6,9.6],[47,7,12],
     [-5.3,5.4,9],[-14,5.9,9.3],[-26,5.5,11],[-35,6.4,9.7],[-44.5,4.95,13.15],[-50.6,5.3,9.6],[-56,6,9.4],[-68,5,12],[-76,-7,11],[-86,4.9,9],[-95,-6,9]])put(tree,z,o,h);
  for(const [z,o] of [[79.2,7.2],[69,-9],[54,6],[-51.3,-6.65],[-69,7],[-78,8],[-97,-6]])put(palm,z,o,12.8);
  for(const [z,o,h] of [[.25,7.77,4.6],[-48.8,5,4.7],[84,7,4.2],[72,4.9,4],[57,-4,4.5],[-5.87,5.64,3.92],[-11,4.5,4],
     [-23,4.8,4.9],[-28,-4.5,4.1],[-45.2,-5,5.3],[-47.2,5.78,5.15],[-53,-5,4.8],[-59,-6,4.1],[-71,5.6,4.3],[-98,6,4.9]])put(banana,z,o,h);
  for(const [a,b,o,h] of [[84,88,-6.1,.75],[68,80,-4.6,1.12],[51,76,4.2,1.42],[47,61,-4.5,1.3],
   [-24,3,4.73,1.57],[-42,-24,4.73,1.41],[-90,-53,4.3,1.94],[-53,-42,4.6,1.33],[-97,-72,-4.1,1.6],
   [-42,-36,-4,1.2],[-65,-56.92,-5.17,2.01],[-35,-25,-5.2,1.42],[2,14,-3.9,1.5],[23,35,-3.9,1.5]]){
    for(let z=a;z<=b;z+=.72){
      const gap=z> -5.9 && z<1.13 && o>0;
      const x=mainX(z)+o+(gap?1.67:.18*cos(z*1.24));
      const size=gap?(.84+.54*cos(z*1.87)):h*(.96+.17*cos(z*1.8)+.13*sin(z*.84)+.073*cos(z*3.8));
      if(!obstacle(x,z,.11))bush(x,z,size,false,0);
    }
  }
  // Open left driveway at the white fence and clipped two-tone leaf borders.
  for(const [a,b,o,h] of [[84,87.41,-5.37,.95],[10.32,16.2,4.19,.72],[72.62,78.13,4.43,1.28],[-55,-48,-4.34,.65]]){
   for(let z=a;z<b;z+=.55)bush(mainX(z)+o,z,h+.051*sin(z*6),false,.012);
  }
  for(const [z,o,h] of [[77.76,-5.94,3.57],[81.21,-5.47,2.89],[-49.1,5.8,4.71],[9.3,5.44,4.12],[15.11,-5.67,5.46]])put(banana,z,o,h);
  for(let z=-99;z<=99;z+=.38)for(const side of [-1,1]){
   if(access(side,z))continue;
   const x=mainX(z)+side*(2.76+.067*cos(2*z));
   if(roadDistance(x,z)>.22&&!obstacle(x,z,.12))
    sprig(x,-.021,z,.64,.155+.065*cos(z*3),1.14+1.7*sin(z*6.8),.08,2,[.6,.76,.54],.06,'meadow');
  }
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
      if (court(x,z)) continue;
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
    const off = sample([-1, 1]) * (rnd(0.13, 1.73) + (m ? 2.25 : 1.24));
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
  fringe();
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
    if (z < -457 && z > -475 && Math.abs(x-70)<8) return false;
    return dist(x, z) > 114 && dist(x, z) < 563 && !obstacle(x, z, 1.45) && roadDistance(x, z) > 1.5;
  }
  // Distant backdrop. Keep detailed planting close to the roads.
  for (let j = 0; j < 1300; j++) {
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
        if (court(u,v) || roadDistance(u, v) < 0.15 || obstacle(u, v, 0.13)) continue;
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
  // Stagger canopy, young bananas and understorey along the road corridors.
  // Overlapping roadside belts share one spacing grid. Behind the first
  // two rows the lower foliage uses two crossed planes per clump.
  const occupied=new Set();
  for (const {x,z,dx,dz,len,half,idx} of segments) {
    for(const dir of [-1,1])for(let band=0;band<(idx<2?5:4);band++){
      const spacing=[4.3,5.4,6.3,7.8,9.1][band];
      for(let t=rnd(.1,spacing);t<len;t+=spacing*rnd(.76,1.15)){
        const along=t/len, off=dir*(half+[4.4,9.9,16.8,25.6,37][band]+rnd(-1.7,1.7))/len;
        const u=x+dx*along-dz*off, v=z+dz*along+dx*off;
        if(dist(u,v)>539 || court(u,v) || roadDistance(u,v)<2.42 || obstacle(u,v,1.48))continue;
        if((u>-25 && u<23 && v>-32 && v<39) && band===0)continue;
        const cell=Math.floor(u/3.88)*4096+Math.floor(v/3.88);
        if(occupied.has(cell))continue;
        occupied.add(cell);
        const h=rnd(6.9,12.4)+band*1.16;
        if(band<2 && rnd()<.26)banana(u,v,rnd(3.2,5.6));
        else{
          canopy(u,v,h);
          if(dist(u,v)<137)crown(u,v,h*.45,.57);
        }
        // A low layer closes gaps under the taller tree crowns.
        const count=band===0?3:2;
        for(let j=0;j<count;j++){
          const px=u+rnd(-2.41,2.41),pz=v+rnd(-2.41,2.41);
          if(court(px,pz)||obstacle(px,pz,.59)||roadDistance(px,pz)<1.48)continue;
          const a=rnd(0,pi),size=rnd(1.5,3.2)+.5*band;
          const tint=shade([.73,.86,.73],rnd(.67,1.06));
          const cell=sample([0,1,3,3]);
          for(const yaw of [a,a+pi/2])sprig(px,-.067,pz,size*1.45,size,yaw,
            .16,cell,tint,band===0?.16:0);
        }
      }
    }
  }

}

// Only a light understorey is needed between the dense roadside belts.
// A jittered grid prevents long, straight bare sightlines in the gaps.
export function orchardGaps(){
  for(let i=-536;i<536;i+=9)for(let j=-536;j<536;j+=9){
    const x=i+rnd(-3.5,3.5),z=j+rnd(-3.5,3.5);
    if(dist(x,z)>540||court(x,z)||roadDistance(x,z)<26||obstacle(x,z,1.7))continue;
    const yaw=rnd(0,pi),h=rnd(4.7,9.1),tint=shade([.63,.75,.68],rnd(.83,1.14));
    const cell=rnd()<.31?1:0;
    for(const a of [yaw,yaw+pi/2])sprig(x,-.09,z,h*1.28,h,a,.27,cell,tint);
    const u=x+3.6,v=z+rnd(-4,4);
    if(!obstacle(u,v,.64)&&!court(u,v))
      for(const a of [yaw,yaw+pi/2])sprig(u,-.075,v,5.3,h*.45,a,.19,3,[.71,.79,.69]);
  }
}

function roadsidePlanting() {
  for (const [a,b] of [[-102,-55],[-225,-165],[-330,-301],[92,121]]) {
    for(let z=a;z<b;z+=.88) for(const side of [-1,1]){
      const x=mainX(z)+side*rnd(3.57,4.42);
      if(court(x,z)||obstacle(x,z,.48) || roadDistance(x,z)<1.08) continue;
      if(rnd()<.06) tree(x,z,rnd(7.1,11.9),false);
      else if(rnd()<.09) banana(x,z,rnd(2.69,4.7));
      else bush(x,z,rnd(.72,1.85));
    }
  }
}
export function plantEdges() {
  roadsidePlanting();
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
        if (clump > 0.56 && localOffset(...p.xz(0,side*(depth+.48)))>-.025) {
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
          if (court(px,pz) || roadDistance(px, pz) < 0.12 || obstacle(px, pz, 0.17)) continue;
          // A clump may be wider than its anchor. Keep the entire card
          // outside the water and the concrete lip.
          const [ax,az]=p.xz(0,side*(d+.30));
          const [bx,bz]=p.xz(0,side*(d-.30));
          if(localOffset(ax,az)<-.025||localOffset(bx,bz)<-.025)continue;
          const high = h * rnd(0.67, 1.28) * (k === 0 ? 0.68 : 1);
          const weed = k > 0 && clump < 0.27;
          sprig(
            px,
            -high * (weed ? 0.15 : 0.061),
            pz,
            high * (weed ? 1.21 : 1.06),
            high*.71,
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
          if (court(px,pz) || roadDistance(px, pz) < 0.95 || obstacle(px, pz, 0.79)) continue;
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
