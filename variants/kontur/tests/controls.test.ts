import test from 'node:test';
import assert from 'node:assert/strict';
import { Explorer, rest } from '../src/controller';
import { colliders, solid, groundY } from '../src/geo';
import { markPoint } from '../src/radar';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { readFileSync } from 'node:fs';
import { locomotion } from '../src/locomotion';
import { Vector3 } from 'three';

function actor(){
  colliders.length=0;
  solid(554,555,1,1);
  const p=new Explorer();
  p.ready();
  p.facing=p.yaw=p.view=0;
  return p;
}
const wait=(p:Explorer,count:number,right=0,forward=0,run=false)=>{
  for(let i=0;i<count;i++)p.step(1/60,{right,forward,run});
};
test('8 arah, hadap stabil, perpindahan sesuai input dan berhenti',()=>{
  for(const right of [-1,0,1])for(const forward of [-1,0,1]){
    if(!(right||forward))continue;
    const p=actor(),x=p.x,z=p.z;
    wait(p,36,right,forward);
    assert.equal(p.facing,0);
    assert.equal(Math.sign(p.x-x),right);
    assert.equal(Math.sign(z-p.z),forward);
    assert(p.speed<=1.581 && p.speed>.9);
    wait(p,40);
    assert(p.speed<.0001);
  }
});
test('menengok saat berlari, kamera kembali tanpa membelokkan pemain',()=>{
  const p=actor(),x=p.x;
  p.glance(1.5,.48);
  wait(p,30,0,1,true);
  assert.equal(p.x,x);assert.equal(p.yaw,0);
  assert(p.lookYaw>1.4 && p.eyePose(0,0).tx>x+.9);
  assert(p.camera(.1).x<x-2);
  p.looking=false;
  wait(p,60,0,1,true);
  assert(p.lookYaw<.001&&Math.abs(p.lookPitch-p.pitch)<.001);
});
test('lompat tunggal, pengaruh gravitasi, pijakan dan pemulihan',()=>{
  const p=actor();
  assert(p.jump());
  p.step(1/60,rest());
  assert(!p.jump()&&!p.mount()&&!p.posture('duck'));
  let max=0,landed=false;
  for(let i=0;i<66;i++){
    p.step(1/60,{forward:1,right:0,run:true});
    max=Math.max(p.lift,max);
    if(p.airborne)assert.equal(p.footfall,false);
    if(p.landing>.1)landed=true;
  }
  assert(max>.64&&max<.75&&landed);
  assert(!p.airborne && p.lift===0 && p.y===groundY(p.x,p.z));
  assert(p.jump());p.reset();assert(!p.airborne&&!p.landing);
});
test('jongkok, merayap dan naik sepeda mengubah kecepatan serta pandangan',()=>{
  const p=actor(),y=p.eyePose(0,0).y;
  assert(p.posture('duck'));
  wait(p,45,0,1,true);
  const height=p.eyePose(0,0).y;
  assert(height<y-.27 && p.speed<1.1);
  assert(p.posture('prone'));
  wait(p,60,0,1,true);
  assert(p.eyePose(0,0).y<height-.7 && p.speed<.61);
  assert(p.mount());assert.equal(p.stance,'stand');
  assert(!p.jump()&&!p.posture('duck'));
  assert(p.mount());
  assert(p.posture('duck'));assert(p.posture('duck'));assert.equal(p.stance,'stand');
});
test('kaki menapak saat diam dan berpindah bergantian ketika melangkah menyamping',async()=>{
  const file=readFileSync('../../public/assets/penjelajah.glb');
  const model=(await new GLTFLoader().parseAsync(new Uint8Array(file).buffer,'')).scene;
  const pose=locomotion(model),p=actor(),v=new Vector3();
  const shoes=['ShoeL','ShoeR'].map(n=>model.getObjectByName(n)!);
  const joints=['Pelvis','Chest','Head','ThighL','ThighR','CalfL','CalfR','ShoeL','ShoeR','UpperArmL','UpperArmR','ForearmL','ForearmR']
    .map(n=>model.getObjectByName(n)!).map(j=>({j,q:j.quaternion.clone(),pos:j.position.clone()}));
  let left=0,right=0;
  for(let i=0;i<270;i++){
    if(i===90)p.posture('duck');
    if(i===140)p.posture('prone');
    if(i===190)p.posture('prone');
    if(i===225)p.jump();
    wait(p,1,1,0);
    for(const {j,q,pos} of joints){j.position.copy(pos);j.quaternion.copy(q);}
    pose(p,1/60);
    const [l,r]=shoes.map(j=>j.getWorldPosition(v).y);
    for(const {j} of joints)assert(Math.abs(j.quaternion.length()-1)<.0001);
    if(i>25&&i<90){
      if(l-r>.05)left++;
      if(r-l>.05)right++;
      assert(Math.min(l,r)<.15);
    }
  }
  assert(left>6&&right>6);
});
test('penanda peta menerima titik dalam radius dan menolak luar radius',()=>{
  assert(markPoint(.5,.5));assert(!markPoint(.99,.99));assert(markPoint());
});
