import test from 'node:test';
import assert from 'node:assert/strict';
import {filmPose,filmRouteReport,shots} from '../src/film';
test('tiga jalur film tetap di jalan dan radius asli',()=>{
 for(const result of filmRouteReport()){assert.equal(result.unsafe,0);assert.equal(result.offroad,0);assert.equal(result.far,0)}
});
test('kamera bergerak kontinu dan tidak meloncat pada batas pose',()=>{
 for(const shot of shots){let last=filmPose(shot.id,0);for(let i=1;i<=100;i++){const p=filmPose(shot.id,i/100);assert.ok(Math.hypot(p.x-last.x,p.z-last.z)<.6);assert.ok(Number.isFinite(p.y));last=p}}
});
test('titik akhir dan awal perspektif berbeda tanpa mengubah unit meter',()=>{
 for(const shot of shots){const a=filmPose(shot.id,0),b=filmPose(shot.id,1);assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>10)}
});
