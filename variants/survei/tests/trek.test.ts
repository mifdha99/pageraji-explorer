import test from 'node:test';
import assert from 'node:assert/strict';
import {hike,foundations,obstacle,groundY,roads,mainX} from '../src/geo';
import {Explorer,rest} from '../src/controller';
import {clearance,peak,river,station} from '../src/trek.js';
import {guide} from '../src/guide';
test('Satu medan kontinu dari Pageraji ke jembatan dan ke puncak',()=>{
 foundations();
 assert(Math.abs(Math.atan2(peak.x,-peak.z)*180/Math.PI-20.7)<.1);
 let last=groundY(mainX(50),50);
 for(let d=0;d<hike.len;d+=.15){
  const {x,z}=hike.at(d),y=groundY(x,z);
  assert.ok(!obstacle(x,z)&&clearance(x,z)>=0,'halangan '+d);
  assert.ok(Math.abs(last-y)<.34,'patahan '+d+' / '+(y-last));last=y;
 }
 assert.equal(groundY(river.x,river.z),river.y+2.86);
 assert(groundY(peak.x,peak.z)>425);
 assert(clearance(river.x,river.z+6)<0);
 assert.ok(roads.length>13);
 for(const a of ['logawa','slamet'])for(let i=0;i<5;i++){
   const p=station(a,i);assert.ok(clearance(p.x,p.z)>=0);
 }
});
for (const dt of [.045,.175])test('Kaki bolak-balik tanpa pemindahan atau pemulihan, dt '+dt,()=>{
 foundations();
 const p=new Explorer();p.ready();p.connected=true;
 assert(p.relocate({...hike.at(0),yaw:.24}));
 const g=guide(p);
 for(const sign of [1,-1]){
  assert(g.start(sign));let n=0,msg='';
  while(g.direction&&n++<2000/dt){
   const {x,z}=p;
   p.step(dt,g.drive(dt,rest(),s=>msg=s));
   assert(Math.hypot(x-p.x,z-p.z)<4.51*dt);
   assert.equal(p.recoveries,0);
  }
  const last=hike.at(sign===1?hike.len:0);
  assert(Math.hypot(p.x-last.x,p.z-last.z)<1,JSON.stringify([g.distance,p.x,p.z,msg]));
 }
});
test('Keluar dari tengah jembatan melalui papan tanpa teleportasi',()=>{
 foundations();
 const p=new Explorer();p.ready();p.connected=true;
 assert(p.relocate(station('logawa',0)));
 const g=guide(p);assert(g.start());
 for(let i=0;i<260;i++)p.step(.1,g.drive(.1,rest(),()=>{}));
 assert(p.z<river.z-10&&g.direction&&p.recoveries===0);
});
