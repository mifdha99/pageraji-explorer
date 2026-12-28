import test from 'node:test';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {groundY,mainX,roadDistance} from '../src/geo';
import {riverX,riverTrail} from '../src/paths.js';
test('Paket 29 model, indeks, panjang blok dan UV',()=>{
 const b=gunzipSync(readFileSync('src/asia.bin'));
 let j=4+b.readUInt32LE();
 const models:Record<string,[number,number,number[],number[]]>=JSON.parse(b.toString('utf8',4,j));
 assert.equal(Object.keys(models).length,29);
 for(const [n,m,min,size] of Object.values(models)){
   assert(n>0&&m>0&&n<65536&&m%3===0);
   assert(min.every(Number.isFinite)&&size.every(s=>s>0&&Number.isFinite(s)));
   for(let i=0;i<2*n;i++)assert(b.readUInt16LE(j+6*n+i*2)>0);
   j+=n*17;
   for(let i=0;i<m;i++,j+=2)assert(b.readUInt16LE(j)<n);
 }
 assert.equal(j,b.length);
 assert.equal(readFileSync('src/asia.webp').toString('ascii',8,12),'WEBP');
});
test('Parkir dan tanaman utama tetap di luar lajur Gedong Papak',()=>{
 for(const [x,z] of [[5.64,-8.94],[mainX(-1.33)+4.93,-1.33],[mainX(-45.2)-5,-45.2],[mainX(86.5)+7,86.5]]){
  assert(roadDistance(x,z)>1);assert(Number.isFinite(groundY(x,z)));
 }
 for(const z of [-7,-19,-51,-94,-176])assert(Math.abs(riverX(z)-riverTrail(z))>16);
});
