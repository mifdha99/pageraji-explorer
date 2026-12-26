import test from 'node:test';
import assert from 'node:assert/strict';
import {datum,pitchM,extent,regionalHeight} from '../src/surface';
import {mainX,westZ,groundY} from '../src/geo';
import {localLevel,reliefAhead} from '../src/topography';
import grid from '../src/medan.json';

test('Setiap titik grid dan diagonal mengikuti segitiga terrain yang sama',()=>{
 let k=0;
 for(let z=-extent;z<=extent;z+=pitchM){
  let mm=0;
  for(let x=-extent;x<=extent;x+=pitchM){
   mm+=grid.mm[k++];
   assert.ok(Math.abs(regionalHeight(x,z)-mm/1000)<.00001);
   if(z<extent&&x<extent){
    const m=(regionalHeight(x+pitchM,z)+regionalHeight(x,z+pitchM))/2;
    assert.ok(Math.abs(regionalHeight(x+pitchM/2,z+pitchM/2)-m)<.00001);
   }
  }
 }
 assert.equal(k,grid.mm.length);
});
test('Elevasi desa berhenti pada batas 500 m dan nol lokal berada di pin',()=>{
 assert.equal(localLevel(0,0),datum);
 assert.equal(Math.round(datum),232);
 assert.equal(reliefAhead(0,501,0),null);
 assert.equal(reliefAhead(0,-490,0)?.length,10);
 assert.equal(reliefAhead(0,-500,0)?.length,0);
 assert.equal(localLevel(300,-400.1),null);
});
test('Profil 60 m mengikuti arah pandang di empat arah mata angin',()=>{
 for (const [yaw,dx,dz] of [[0,0,-60],[Math.PI,0,60],[Math.PI/2,60,0],[-Math.PI/2,-60,0]]){
  const p=reliefAhead(0,0,yaw)!;
  assert.equal(p.length,60);assert.equal(p.values.length,61);
  assert.ok(Math.abs(p.rise-regionalHeight(dx,dz))<.00001);
 }
});
test('Punggung jalan di selatan, cekungan sebelum simpang, kenaikan ke utara dan barat',()=>{
 const y=(z:number)=>groundY(mainX(z),z);
 assert.ok(y(40)-y(100)>2.8&&y(40)-y(100)<3.1);
 assert.ok(y(40)-y(10)>.52&&y(40)-y(10)<.75);
 assert.ok(y(-100)-y(10)>2.3&&y(-100)-y(10)<2.6);
 const lane=(x:number)=>groundY(x,westZ(x));
 assert.ok(lane(-60)-lane(5)>3.6&&lane(-60)-lane(5)<4.0);
});
test('Kontinuitas pada kedua koridor inti memenuhi ambang halus 0,18 mm',()=>{
 for(let i=0;i<=2000;i++){
  const z=100-i/10,x=5-i*65/2000;
  for(const [u,v] of [[mainX(z),z],[x,westZ(x)]])
   assert.ok(Math.abs(regionalHeight(u,v)-regionalHeight(u+.001,v-.001))<.00018);
 }
});
import {pinLevel,markPoint} from '../src/radar';
test('Penanda di pusat membaca elevasi, lalu nilai hilang saat tujuan dihapus',()=>{
 assert.ok(markPoint(.5-170/1796,.5+305/1796));
 assert.ok(Math.abs(pinLevel()!-datum)<.001);
 assert.ok(markPoint());
 assert.equal(pinLevel(),null);
});
