import assert from 'node:assert/strict';
import {test} from 'node:test';
import {makeTrail,riverX,width,waterY,altitude,riverTrail,ridgeX} from '../src/paths.js';
import {landscape} from '../src/landscape.js';
import region from '../src/horizon.json';

test('Slamet berada di sektor utara timur laut dan arah tetap terdaftar terhadap pin desa',()=>{
 const az=Math.atan2(region.east,region.north)*180/Math.PI;
 assert(az>19&&az<22);
 assert(Math.abs(Math.hypot(region.east,region.north)-19182)<2);
 assert.equal(altitude(0,0),3425);
 assert.equal(ridgeX(0),0);
});
test('Pusat sungai mengikuti simpul OSM dan mengalir ke hilir',()=>{
 for(const [x,z] of region.river)assert.ok(Math.abs(x-riverX(z))<1e-6);
 for(let i=-316;i<=160;i++){
  assert.ok(waterY(i+1)<waterY(i));
  assert.ok(riverTrail(i)<riverX(i)-width(i)-2.6);
 }
});
for(const river of [true,false]){
 const area=river?'Kali Logawa':'Slamet';
 test(area+' · lima posisi dan seluruh sampel dapat dilalui',()=>{
  const {len,steps,at,pose}=makeTrail(river);
  assert.equal(steps.length,5);assert(len>(river?250:460)&&len<(river?270:490));
  for(let i=0;i<=5000;i++){
   const d=i*len/5000,p=pose(d),q=at(d+.1);
   assert.ok(Object.values(p).every(Number.isFinite));
   assert.ok(Math.hypot(q.x-p.x,q.z-p.z,q.y-p.y)<.101);
   if(river)assert(p.y>waterY(p.z)+.8);
  }
  if(!river)assert(altitude(at(len).x,at(len).z)>altitude(at(0).x,at(0).z)+1350);
 });
 test(area+' · mesh, warna, UV dan indeks valid untuk Blender dan Three.js',()=>{
  const {out}=landscape(river);
  for(const {g} of out){
   assert(g.index&&g.index.count%3===0);
   for(const k of ['position','uv','color','normal'])assert(g.attributes[k].array.every(Number.isFinite));
   assert(g.index.array.every((i:number)=>i<g.attributes.position.count));
  }
  assert(out.some(a=>a.name===(river?'current':'flag')));
 });
}
