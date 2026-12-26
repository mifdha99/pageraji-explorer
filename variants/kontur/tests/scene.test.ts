import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mainX} from '../src/geo';
import {traffic,advanceTraffic} from '../src/flow';
import {canvasResolve} from '../src/optics.js';

test('pengendara di kiri arah perjalanan, berhenti sebelum pemain lalu melanjutkan',()=>{
  for(const dir of [-1,1]){
    const queue=traffic(),s=queue.find(a=>a.dir===dir&&Math.abs(a.z)<55)!;
    const dt=.05;
    let closest=Infinity;
    for(let i=0;i<340;i++){
      advanceTraffic(queue,dt,mainX(0)+dir*1.07,0,0);
      closest=Math.min(closest,Math.abs(s.z));
      assert(s.z*dir<0);
      assert((s.x-mainX(s.z))*dir>.8);
    }
    assert(closest>=1.93&&closest<2.6);
    assert(s.speed<.02);
    for(let i=0;i<95;i++)advanceTraffic(queue,dt,mainX(0)-dir*2.18,0,0);
    assert(s.z*dir>5&&s.speed>3);
  }
});
test('hujan memperlambat laju dan posisi motor stabil sepanjang putaran',()=>{
  const q=traffic(),v=q[0].speed;
  for(let i=0;i<4600;i++){
    advanceTraffic(q,.083,-340,22,1);
    for(const s of q){
      assert(Number.isFinite(s.x+s.speed+s.distance));
      assert(s.z>=-489&&s.z<=529);
      assert(Math.abs(s.x-mainX(s.z))<=1.5);
    }
  }
  assert(q[0].speed<v);
});
test('filter ringan melembutkan tepi tanpa mengubah buffer asal',()=>{
  const px=new Uint8ClampedArray(8*8*4);
  for(let i=0;i<64;i++)px.set([i%8<4?8:244, i%8<4?8:244, i%8<4?8:244,255],i*4);
  const dst=px.slice(),copy=px.slice();
  canvasResolve(px,dst,8,8);
  assert.deepEqual(px,copy);
  assert(dst[4*27]>px[4*27]&&dst[4*28]<px[4*28]);
  assert(dst[4*27+3]===255);
});
import {groundY} from '../src/geo';
import {shopPlan} from '../src/section';
test('ambang dan empat anak tangga sama tinggi dengan permukaan pijakan',()=>{
  const p=shopPlan;
  for(let i=0;i<=p.steps;i++){
    const z=4.06+(i-.5)*p.tread;
    const top=groundY(p.x+z*Math.sin(p.yaw),p.z+z*Math.cos(p.yaw));
    assert(Math.abs(top-(p.floor-i*p.rise))<.002);
  }
});
test('mobil berhenti dengan ruang cukup untuk kap dan melaju lagi ketika jalan kosong',()=>{
  const flow=traffic(),car=flow.find(o=>o.auto)!;
  for(let i=0;i<480;i++)advanceTraffic(flow,1/30,mainX(0)+1.07,0,0);
  assert(car.z<=-2.49 && car.z>-2.7 && car.speed<.025);
  for(let i=0;i<175;i++)advanceTraffic(flow,1/30,mainX(0)-1.71,0,0);
  assert(car.z>8&&car.speed>4.5);
});
