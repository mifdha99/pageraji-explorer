import {test} from 'node:test';
import assert from 'node:assert/strict';
import {filmPose,stations,testPaths,shots} from '../src/film';
import {fromMeters,homes,foundations,mainX,roadDistance} from '../src/geo';
import {runs} from '../src/section';
test('Acuan mentah tetap terpisah dari tiga kamera visual',()=>{
 assert.deepEqual(stations.map(s=>s.id),['1100','1200','1300']);
 assert.equal(homes.filter(b=>Math.hypot(b.x,b.z)<=100).length,23);
 for(const s of stations){
  assert.deepEqual(fromMeters(s.rawX,s.rawZ).map(v=>+v.toFixed(7)),s.raw);
  assert(Math.hypot(s.rawX,s.rawZ)<=100&&s.delta>10);
  assert(Math.abs(s.x-mainX(s.z))<.5);
 }
});
test('Lima lintasan, 201 sampel per lintasan di aspal dan bebas tapak',()=>{
 foundations();
 assert(testPaths().every(r=>r.blocked===0));
 for(const s of shots)for(let i=0;i<=200;i++){
  const p=filmPose(s.id,i/200);
  assert(Object.values(p).every(Number.isFinite));assert(roadDistance(p.x,p.z)<0);
 }
});
test('Tanpa saluran kiri ruas utama STA 1200–1400',()=>{
 assert(!runs.some(r=>!r.lane&&r.side<0&&r.start<12&&r.end> -187));
});
