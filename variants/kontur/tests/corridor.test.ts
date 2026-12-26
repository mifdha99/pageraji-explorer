import {test} from 'node:test';
import assert from 'node:assert/strict';
import {lensOf,atmosphereRange,leaveStudio} from '../src/viewpoint';
import {makeClimate,skies} from '../src/climate';
import {advanceTraffic,traffic} from '../src/flow';
import {approach,newRider,riderPose,turnPoint} from '../src/junction';
import {roadDistance,groundY,mainX,foundations} from '../src/geo';
import {filmPose,shots} from '../src/film';
test('Kamera jelajah tetap pada arah serta elevasi studio',()=>{
 for(const {id} of shots)for(const ratio of [4/3,16/9,9/16]){
  const p=filmPose(id,.38),q=lensOf(p,ratio);
  assert.equal(q.heading,p.heading+(ratio<1?p.portraitOffset:0));
  assert(Math.abs(q.pitch*180/Math.PI+p.tilt)<1e-8);
  assert.equal(q.fov,ratio<1?75:ratio>1.55?51:p.fov);
 }
});
test('Keluar memulihkan cuaca, jelajah mempertahankan suasana foto',()=>{
 const save=makeClimate({minute:387,preset:'Kabut',cycle:60});
 const shot=makeClimate({minute:696,preset:'Mendung'});
 const a=leaveStudio(save,shot,false),b=leaveStudio(save,shot,true);
 assert.deepEqual(a,save);assert.deepEqual(b,shot);
 b.values[0]=45;assert.notEqual(shot.values[0],45);assert.equal(a.cycle,60);assert.equal(b.cycle,0);
});
test('Batas jarak pandang mendung, hujan dan kabut berurutan di semua kualitas',()=>{
 for(const q of ['Rendah','Sedang','Tinggi']){
  const keys=['Mendung','Hujan','Kabut'] as const;
  const limits=keys.map(k=>atmosphereRange(skies[k][2]/100,q));
  assert(limits[0].far>limits[1].far&&limits[1].far>limits[2].far);
  assert(limits.every(r=>r.far-r.near>10&&r.near>0));
 }
});
test('Motor dari gang mengikuti jalan, melewati simpang dan menuju utara',()=>{
 foundations();
 let previous=riderPose(-79);
 for(let i=0;i<=1970;i++){
   const p=riderPose(-79+i*.1);
   assert(Number.isFinite(p.pitch) && p.y===groundY(p.x,p.z));
   // At the oblique cut, the distance to the nearest edge resets
   // on the main strip, even though the adjacent lane is also paved.
   // Check the full 72 cm envelope against the union of both surfaces.
   for(let k=-6;k<=6;k++){
     const x=p.x+k*.06*Math.cos(p.yaw), z=p.z-k*.06*Math.sin(p.yaw);
     assert(roadDistance(x,z)<=0,JSON.stringify({p,k}));
   }
   assert(Math.abs(p.y-previous.y)<.02);
   assert(Math.hypot(p.x-previous.x,p.z-previous.z)<.147);
   previous=p;
 }
 assert(Math.abs(previous.x-mainX(previous.z)+1.07)<.0001);
});
test('Motor memberikan jalan kepada pejalan kaki dan antrean',()=>{
 const r=newRider(),pedestrian=turnPoint(-5);
 for(let i=0;i<200;i++)approach(r,1/30,pedestrian,[],0);
 assert(r.m< -6.5&&r.speed<.03);
 const car=traffic().find(v=>v.dir<0)!;car.z=2;car.x=mainX(2)-1.07;
 const observer={x:23,z:21};
 for(let i=0;i<200;i++)approach(r,1/30,observer,[car],0);
 assert(r.m<0&&r.m> -1&&r.speed<.1);
 for(let i=0;i<110;i++)approach(r,1/30,observer,[],0);
 assert(r.m>5.96);
});
test('Lalu lintas utama tidak menabrak pengendara yang sedang masuk',()=>{
 const r=newRider(),queue=traffic(),p={x:20,z:0};
 let min=Infinity;
 for(let j=0;j<660;j++){
   const q=approach(r,1/30,p,queue,.1);
   advanceTraffic(queue,1/30,p.x,p.z,.1,r.m>2?q:undefined);
   if(r.m>2)for(const o of queue)if(o.dir<0)min=Math.min(min,Math.hypot(o.x-q.x,o.z-q.z));
 }
 assert(r.m>15);assert(min>2.1);
});
