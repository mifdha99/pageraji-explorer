import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { AnimationMixer, Box3, Vector3 } from 'three';
import { places } from '../src/radar';
import { skies, advance, makeClimate, describe, clock } from '../src/climate';
import { Explorer, rest } from '../src/controller';
import { footprintDistance } from '../src/footprint';
import { settings, comparisons } from '../src/config';
import { regionalHeight, localOffset, cuts } from '../src/surface';
import {
  colliders,
  blockedSamples,
  segments,
  roads,
  constrain,
  foundations,
  fromMeters,
  groundY,
  height,
  homes,
  mainX,
  obstacle,
  radius,
  roadDistance,
  solid,
  shadeVolume,
  toMeters,
  westZ,
} from '../src/geo';
import { mapProblem, mapFailure } from '../src/mapPolicy';
import { ecefToLocal } from '../src/tiles';
const approx = (a: number, b: number, tol = 1e-6) => assert(Math.abs(a - b) < tol, a + ' vs ' + b);
function free() {
  colliders.length = 0;
  solid(551, 555, 1, 1);
  const p = new Explorer();
  p.ready();
  return p;
}
test('pin WGS84, arah utara, meter dan titik simpang', () => {
  assert.deepEqual(settings.center, [-7.4009092, 109.1586991]);
  assert.equal(radius, 500);
  assert.equal(homes.length, 393);
  assert.equal(homes.filter((h) => Math.hypot(h.x, h.z) < radius).length, 288);
  approx(mainX(-2.444), 8.523);
  approx(westZ(8.523), -2.444);
  const [lat, lon] = fromMeters(100, -100);
  assert(lat > settings.center[0] && lon > settings.center[1]);
  const [x, z] = toMeters(lat, lon);
  approx(x, 100);
  approx(z, -100);
  approx(100 / (lat - settings.center[0]), 110593, 2);
  approx(100 / (lon - settings.center[1]), 110398, 2);
  const m = ecefToLocal([0, 0], 40);
  const q = new Vector3(6378180, 2, 4).applyMatrix4(m);
  approx(q.x, 2);
  approx(q.y, 3);
  approx(q.z, -4);
});
test('diam sampai collider tersedia, titik awal aman dan jalur jalan terbuka', () => {
  colliders.length = 0;
  const p = new Explorer();
  p.step(0.1, { ...rest(), forward: 1 });
  approx(p.x, settings.spawn.x);
  approx(p.z, settings.spawn.z);
  assert.throws(() => p.ready());
  foundations();
  p.ready();
  assert(roadDistance(p.x, p.z) < -1);
  for (let k = -100; k <= 100; k += 0.1) {
    if (k <= 8.52) assert(!obstacle(k, westZ(k)));
    assert(!obstacle(mainX(k), k));
  }
});
test('jalan → lari → berputar → berhenti → reset', () => {
  const p = free();
  for (let i = 0; i < 40; i++) p.step(1 / 50, { ...rest(), forward: 1 });
  approx(p.speed, settings.motion.walk, 0.002);
  const yaw = p.yaw;
  p.rotate(1.5, 0);
  p.step(0.016, { ...rest(), forward: 1 });
  assert(p.yaw > yaw && p.yaw < yaw + 1.5 && Math.abs(p.facing - yaw) < 0.3);
  for (let i = 0; i < 48; i++) p.step(0.02, { ...rest(), forward: 1, run: true });
  approx(p.speed, settings.motion.run, 0.002);
  approx(p.facing, yaw + 1.5, 0.002);
  for (let i = 0; i < 50; i++) p.step(0.02, rest());
  approx(p.speed, 0, 0.001);
  p.reset();
  approx(p.x, settings.spawn.x);
  approx(p.z, settings.spawn.z);
  approx(p.yaw, yaw);
});
test('batas 500 m, 72 arah dan gerak diagonal, berjalan maupun berlari', () => {
  for (let i = 0; i < 72; i++) {
    const p = free(),
      a = (i * Math.PI) / 36;
    p.x = (radius - 3) * Math.sin(a);
    p.z = -(radius - 3) * Math.cos(a);
    p.y = groundY(p.x, p.z);
    p.view = p.yaw = a - (i % 2 ? Math.PI / 4 : 0);
    for (let j = 0; j < 38; j++) {
      p.step(0.09, { right: i % 2, forward: 1, run: i % 3 !== 0 });
      assert(p.distance <= radius + 1e-9);
      approx(p.y, groundY(p.x, p.z));
    }
    assert(p.nearEdge);
    approx(p.distance, radius);
    approx(Math.hypot(...constrain(800 * Math.cos(a), 800 * Math.sin(a))), radius);
  }
});
test('pijakan, gravitasi dan pemulihan otomatis', () => {
  const p = free();
  p.y += 1;
  p.step(0.1, rest());
  assert(p.vy < 0 && p.y > groundY(p.x, p.z));
  for (let i = 0; i < 30; i++) p.step(0.02, rest());
  approx(p.y, groundY(p.x, p.z));
  p.x = NaN;
  p.step(0.02, rest());
  approx(p.x, settings.spawn.x);
  p.z = radius + 55;
  p.step(0.02, rest());
  assert(p.distance < 100);
  p.y = -100;
  p.step(0.02, rest());
  approx(p.y, groundY(p.x, p.z));
  assert.equal(p.recoveries, 3);
});
test('penghalang putar, kamera memendek, karakter tidak menembus dinding tipis', () => {
  const p = free();
  p.view = p.yaw = 0;
  solid(p.x, p.z + 1.5, 4, 0.03, 0.25, 4);
  const pos = p.camera(0.02);
  assert(p.boom < 1.5 && !obstacle(pos.x, pos.z, 0.1, pos.y - height(pos.x, pos.z)));
  p.dolly(-50);
  approx(p.zoom, settings.camera.min);
  p.dolly(50);
  approx(p.zoom, settings.camera.max);
  solid(p.x, p.z - 1.5, 8, 0.02, 0, 4);
  for (let i = 0; i < 160; i++) {
    p.step(0.18, { ...rest(), forward: 1, run: true });
    assert(!obstacle(p.x, p.z));
    assert(p.z > settings.spawn.z - 1.5);
  }
  assert(p.z < settings.spawn.z - 1);
  foundations();
  for (const b of homes) {
    if (!b.outline || footprintDistance(b.points, b.x, b.z) <= 0)
      assert(obstacle(b.x, b.z), 'tengah ' + b.id);
    for (const [i, [x, z]] of b.points.entries()) {
      if (b.id === 14 && i === 0) assert(!obstacle(x, z, 0), 'akses samping rumah merah');
      else assert(obstacle(x, z, 0), b.osm + ' ' + i);
    }
  }
});
test('lintasan utama menuju pertigaan utara dan batas selatan', () => {
  for (const sign of [-1, 1]) {
    const p = new Explorer();
    foundations();
    p.ready();
    for (let i = 0; i < 3600; i++) {
      const next = p.z + sign * 0.4;
      p.view = Math.atan2(mainX(next) - p.x, p.z - next);
      p.step(1 / 30, { ...rest(), forward: 1, run: true });
      assert(!obstacle(p.x, p.z));
      approx(p.y, groundY(p.x, p.z));
      assert(p.distance <= radius + 1e-9);
      if (p.distance >= radius - 0.001 || p.z <= -459) break;
    }
    assert(sign > 0 ? p.distance > radius - 0.01 : p.z <= -459);
    assert.equal(p.recoveries, 0);
  }
});
test('kesalahan sumber, key, cakupan, jaringan dan kuota', () => {
  const config = { ...settings.maps, source: 'google', key: '' };
  assert.match(mapProblem(true, config), /Kunci/);
  config.key = 'simulasi';
  assert.match(mapProblem(true, config), /verifikasi/);
  config.surveyed = true;
  config.altitude = 25;
  assert.equal(mapProblem(true, config), '');
  assert.match(mapProblem(false, config), /WebGL/);
  assert.match(mapProblem(true, config, false), /internet/);
  assert.match(mapFailure(403), /ditolak/);
  assert.match(mapFailure(429), /Kuota/);
  assert.match(mapFailure(408), /tunggu/);
});
test('GLB benar-benar dimuat, tinggi dan tiga animasi valid, telapak menyentuh tanah', async () => {
  const bytes = fs.readFileSync('../../public/assets/penjelajah.glb');
  const g = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '');
  assert.deepEqual(
    g.animations.map((c) => c.name),
    ['Idle', 'Walk', 'Run'],
  );
  const size = new Box3().setFromObject(g.scene, true).getSize(new Vector3());
  assert(size.y > 1.72 && size.y < 1.85);
  const mixer = new AnimationMixer(g.scene);
  for (const clip of g.animations) {
    mixer.stopAllAction();
    mixer.clipAction(clip).play();
    let max = 0,
      min = 0;
    for (let k = 0; k < 60; k++) {
      mixer.update(clip.duration / 60);
      g.scene.updateMatrixWorld(true);
      const foot = Math.min(
        ...['ShoeL', 'ShoeR'].map((n) => new Box3().setFromObject(g.scene.getObjectByName(n)!, true).min.y),
      );
      max = Math.max(max, foot);
      min = Math.min(min, foot);
    }
    assert(min > -0.02 && max < 0.08, clip.name + ' ' + min + '/' + max);
  }
});

test('panorama Juni 2015, titik pembanding dan 100 meter pertama jalur barat', () => {
  const { reference } = settings;
  const [x, z] = toMeters(...(reference.camera as [number, number]));
  approx(x, 6.04, 0.01);
  approx(z, 1.283, 0.01);
  assert(reference.embed.includes(reference.pano));
  assert(reference.embed.includes('!3f' + reference.heading + '!'));
  assert(roadDistance(reference.junction.x, reference.junction.z) < -0.3);
  foundations();
  const p = new Explorer();
  p.ready();
  approx(westZ(p.x), p.z, 0.002);
  for (let k = 0; k < 810; k++) {
    p.step(1 / 30, { ...rest(), run: true, forward: 1 });
    assert(p.distance <= radius + 1e-9);
    approx(p.y, groundY(p.x, p.z));
    assert(Math.abs(westZ(p.x) - p.z) < 0.005);
    assert(!obstacle(p.x, p.z));
    if (p.distance >= 100) break;
  }
  assert(p.distance >= 100 && p.distance < 100.2);
  assert.equal(p.recoveries, 0);
});

test('tajuk pisang memendekkan lengan kamera tanpa menghalangi pejalan', () => {
  foundations();
  const p = new Explorer();
  p.ready();
  shadeVolume(p.x, p.z + 3.9, 1.34, 4.7);
  p.yaw = p.view = 0;
  const close = p.camera(0.04);
  assert(!close.hide && p.boom > 2 && p.boom < 2.56);
  assert(!obstacle(p.x, p.z + 3.9));
  p.yaw = p.view = Math.PI;
  for (let i = 0; i < 45; i++) p.camera(0.04);
  approx(p.boom, p.zoom, 0.001);
  foundations();
});
test('semua titik jalan dan titik pindah aman', () => {
  foundations();
  const p = new Explorer();
  p.ready();
  assert.equal(roads.length, 16);
  assert.equal(
    segments.length,
    roads.reduce((n, r) => n + r.path.length - 1, 0),
  );
  const sampled = blockedSamples();
  assert.equal(sampled.blocked, 0);
  assert(sampled.count > 15800);
  for (const place of places) {
    assert(p.relocate(place), place.label);
    assert(p.distance <= 500);
    assert(!obstacle(p.x, p.z));
    approx(p.y, groundY(p.x, p.z));
    p.step(0.05, rest());
    assert.equal(p.recoveries, 0);
  }
  assert(!p.relocate({ x: 0, z: 502, yaw: 0 }));
  assert(!p.relocate({ ...homes[0] }));
  p.reset();
  approx(p.distance, Math.hypot(settings.spawn.x, settings.spawn.z));
});
test('preset cuaca, genangan, waktu WIB dan siklus otomatis melewati tengah malam', () => {
  assert.equal(Object.keys(skies).length, 12);
  const d = makeClimate({ minute: 1439, preset: 'Badai', cycle: 10 });
  assert.equal(describe(d).storm, true);
  assert.equal(describe(d).night, 1);
  advance(5, 0, d);
  assert.equal(clock(d.minute), '00.11');
  d.cycle = -1;
  advance(0, Date.UTC(2026, 0, 1, 19, 23), d);
  assert.equal(clock(d.minute), '02.23');
  for (const preset of Object.keys(skies)) {
    const { rain, water, day, wind } = describe(makeClimate({ preset, minute: 720 }));
    assert.equal(day, 1);
    assert(rain >= 0 && rain <= 1 && water >= rain * 0.88 && wind >= 0);
  }
  assert.equal(makeClimate({ preset: 'hilang' }).preset, 'Cerah');
  assert.equal(describe(makeClimate({ preset: 'Usai hujan' })).rain, 0);
  assert.equal(describe(makeClimate({ preset: 'Usai hujan' })).water, 0.96);
});

test('relief kontinu, tidak datar, tinggi jalan di atas tanah dan slope stabil', () => {
  approx(height(0, 0), 0);
  let lo = 0,
    hi = 0;
  for (let x = -500; x <= 500; x += 2)
    for (let z = -500; z <= 500; z += 2) {
      if (Math.hypot(x, z) > 500) continue;
      const y = height(x, z);
      assert(Number.isFinite(y));
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
      // The old smoothed 32 m source omitted steep east-facing slopes.
      // Permit a 25% gradient along this sqrt(2) mm diagonal, and verify
      // exact triangle joins and road-specific limits separately.
      assert(Math.abs(regionalHeight(x, z) - regionalHeight(x + 0.001, z - 0.001)) < 0.000354);
      const graded = localOffset(x,z)!==0 || localOffset(x+.001,z-.001)!==0;
      assert(Math.abs(y - height(x + 0.001, z - 0.001)) < (graded ? 0.003 : 0.000354));
    }
  assert(lo < -28 && lo > -29 && hi > 22 && hi < 24 && hi - lo < 53);
  for (const { x, z, dx, dz, len, idx } of segments) {
    const count = Math.ceil(len / (idx < 2 ? 1.15 : 1.89));
    for (let j = 1; j <= count; j++) {
      const X = x + (dx * j) / count,
        Z = z + (dz * j) / count;
      if (Math.hypot(X, Z) > 500) continue;
      const u = X - (dx / count) * 0.5,
        v = Z - (dz / count) * 0.5;
      const floor = height(u, v);
      const mid = (height(X, Z) + height(X - dx / count, Z - dz / count)) * 0.5;
      assert(Math.abs(floor - mid) < 0.006);
      assert(groundY(u, v) > floor && groundY(u, v) <= floor + 0.043);
    }
  }
});
test('kamera mata sejajar arah jalan, kendali saat menanjak, reset dan pergantian mode', () => {
  const p = free();
  p.switchView();
  assert(p.firstPerson);
  const eye = p.eyePose(0, 0);
  approx(eye.y - groundY(p.x, p.z), 1.635);
  approx(Math.atan2(eye.tx - eye.x, eye.z - eye.tz), p.yaw);
  p.rotate(0.07, 5);
  for (let i = 0; i < 850; i++) {
    p.step(1 / 60, { forward: 1, right: 0, run: true });
    const pose = p.eyePose(i * 0.1, 1);
    assert(Math.abs(pose.y - groundY(pose.x, pose.z) - settings.camera.eye) < 0.061);
    assert(Math.hypot(pose.x - p.x, pose.z - p.z) <= 0.01801);
  }
  assert.equal(p.tilt, 1.25);
  p.switchView();
  assert(!p.firstPerson);
  assert(p.pitch <= 0.92 && p.tilt <= 0.92);
  p.switchView();
  p.reset();
  assert(p.firstPerson);
  assert(p.relocate(places[2]));
  assert(p.firstPerson);
  assert.equal(p.recoveries, 0);
});

test('penampang gang, cekungan, halaman tinggi dan pijakan melintasi lereng', () => {
  assert(cuts.length > 250 && cuts.length < 1100);
  for (const x of [-8, -5, -1, 1, 3]) {
    if (x < 0) {
      assert(localOffset(x, westZ(x) - 2.37) < -0.255);
      assert(localOffset(x, westZ(x) - 5.44) > 0.88);
    } else {
      assert(localOffset(x, westZ(x) - 5.44) < 0.6);
    }
    for (let z = -1.3; z < 1.31; z += 0.05) approx(localOffset(x, westZ(x) + z), 0);
  }
  for (let z = -38; z < 17; z += 0.125) {
    approx(localOffset(mainX(z), z), 0);
    approx(localOffset(mainX(z) - 2.25, z), 0);
  }
  const p = free();
  p.x = -1;
  p.z = westZ(1);
  p.y = groundY(p.x, p.z);
  p.view = p.yaw = 0;
  let low = 1,
    high = -1;
  for (let i = 0; i < 48; i++) {
    p.step(1 / 30, { ...rest(), forward: 1, run: true });
    approx(p.y, groundY(p.x, p.z), 0.006);
    low = Math.min(low, localOffset(p.x, p.z));
    high = Math.max(high, localOffset(p.x, p.z));
  }
  assert(low < -0.24 && high > 0.9 && p.recoveries === 0);
});
test('arah teras rumah sudut, lebar jalan dan empat arah pembanding', () => {
  foundations();
  assert(Math.abs(homes[28].yaw - Math.PI / 2) < 0.18);
  approx(roads[0].width, 4.5);
  approx(roads[1].width, 2.48);
  assert.equal(comparisons.length, 4);
  for (const {
    junction: { x, z },
    pano,
    embed,
    heading,
  } of comparisons) {
    assert(!obstacle(x, z, 0.55));
    assert(roadDistance(x, z) < -0.98);
    assert(embed.includes(pano) && embed.includes('!3f' + heading + '!'));
  }
  assert(!obstacle(16.8, 31.07, 0.15));
  assert(obstacle(16.8, 34.1, 0.15));
});

test('tapak tak beraturan, sudut dalam dan garis dinding mengikuti poligon', () => {
  foundations();
  const irregular = homes.filter((b) => b.outline);
  assert.equal(irregular.length, 65);
  assert.equal(irregular.filter((b) => b.points.length > 4).length, 41);
  for (const b of irregular) {
    b.points.forEach(([x, z], i) => {
      const [u, v] = b.points[(i + 1) % b.points.length];
      for (const f of [0.05, 0.25, 0.5, 0.75, 0.95]) {
        const X = x * (1 - f) + u * f,
          Z = z * (1 - f) + v * f;
        approx(footprintDistance(b.points, X, Z), 0);
        assert(obstacle(X, Z, 0));
      }
    });
  }
  for (const id of [30, 210, 251, 357]) {
    const b = homes[id];
    assert(footprintDistance(b.points, b.x, b.z) > 0.4);
    assert(!obstacle(b.x, b.z), 'cekungan tapak ' + b.osm);
  }
});

import {runs,drainXZ,crossings,roadHalf,grading} from '../src/section';
test('lebar simpang, penampang saluran, lereng kebun dan pelat penyeberangan',()=>{
  approx(roadHalf(0,2.25,0,-100)*2,4.5);
  // 5 m applies at STA 0+000 outside the scene, not 1+700.
  approx(roadHalf(0,2.25,0,-459)*2,4.5);
  approx(roadHalf(1,1.24,-32,0)*2,2.48);
  assert(roadHalf(1,1.24,6,0)>1.4);
  assert(runs.length>30);
  for(const r of runs){
    const t=r.start+(r.end-r.start)*.25;
    assert(localOffset(...drainXZ(r,t))<-.24);
    assert(localOffset(...drainXZ(r,t,1.98))>.055);
    const [x,z]=drainXZ(r,t,-r.offset);
    approx(localOffset(x,z),0);
    assert(groundY(x,z)>groundY(...drainXZ(r,t)));
    for(let k=r.start;k<r.end;k+=.5)for(let q=-.6;q<5;q+=.75){
      const [u,v]=drainXZ(r,k,q),X=Math.round(u*4)/4,Z=Math.round(v*4)/4;
      approx(localOffset(X,Z),grading(X,Z),.0001);
    }
  }
  for(const {r,t} of crossings){
    const [x,z]=drainXZ(r,t);
    approx(groundY(x,z)-regionalHeight(x,z),.072);
    assert(groundY(x,z)-height(x,z)>.26);
  }
});
test('sepeda mengayuh, meluncur, mengerem, berbelok, turun dan kembali jalan',()=>{
  const p=free(),h=1/60;
  assert(p.mount() && p.riding);
  const phase=p.pedalPhase;
  for(let i=0;i<240;i++)p.step(h,{...rest(),forward:1});
  assert(p.pedalPhase>phase+5 && p.odometer>12 && p.speed>5.3);
  const before=p.speed,angle=p.facing,coast=p.pedalPhase;
  p.step(.17,{...rest(),right:1});
  assert(p.facing>angle && p.lean<0 && p.speed>0 && p.speed<before);
  approx(p.pedalPhase,coast);
  for(let i=0;i<90;i++)p.step(h,{...rest(),forward:-1});
  approx(p.speed,0);
  assert(p.mount() && !p.riding);
  for(let i=0;i<70;i++)p.step(h,{...rest(),forward:1});
  approx(p.speed,1.58,.01);
  assert(!p.recoveries);
});
test('sepeda berhenti di penghalang tipis, menolak ruang sempit dan menghormati batas peta',()=>{
  const p=free();
  p.view=p.yaw=p.facing=0;
  solid(p.x,p.z-4,7,.05);
  assert(p.mount());
  for(let i=0;i<100;i++)p.step(.045,{right:0,forward:1,run:true});
  assert(p.z>settings.spawn.z-3.1 && p.z<settings.spawn.z-2.7);
  approx(p.speed,0);
  p.reset();
  assert(!p.riding);
  solid(p.x-.67,p.z,.16,.45);
  assert(!p.mount());
  const a=free();
  assert(a.relocate(places[3]) && a.mount());
  for(let k=0;k<140;k++)a.step(1/30,{right:0,forward:1,run:true});
  assert(a.distance<=500 && a.distance>499 && a.recoveries===0);
});
