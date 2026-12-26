import test from 'node:test';
import assert from 'node:assert/strict';
import { roads, groundY, height, nearestRoad } from '../src/geo';
import { stations } from '../src/film';
import { mainEdge, mainHalf, surfaceY, runs, access } from '../src/section';
import { sections } from '../src/ribbon';

const close=(x:number,y:number,tol=1e-8)=>assert(Math.abs(x-y)<tol,`${x} vs ${y}`);
const rows=(id:number)=>sections(roads[id].path,roads[id].width,id);
test('Lebar terproyeksi pada setiap segmen dan kedua sisi tekukan ruas 85',()=>{
  const sections=rows(0),path=roads[0].path;
  assert(sections.length>1000);
  for(let j=1;j<sections.length;j++){
    const {seg}=sections[j],dx=path[seg+1][0]-path[seg][0],dz=path[seg+1][1]-path[seg][1];
    for(const r of [sections[j-1],sections[j]]){
      for(const [offset,expected] of [[r.w,4.5],[r.w+r.sw,5.18]]){
        const [x,,z]=r.point(offset),[u,,v]=r.point(-offset);
        close(((z-v)*dx-(x-u)*dz)/Math.hypot(dx,dz),expected);
      }
    }
  }
});
test('Bukaan gang bertambah halus dan berakhir pada tepi miring perkerasan',()=>{
  const r=rows(1);
  let w=1.24;
  for(const s of r){
    if(s.X<=4.08)close(s.w,1.24);
    assert(s.w>=w && s.w<=1.820000001);
    w=s.w;
  }
  close(w*2,3.64);
  for(let k=-24;k<=24;k++){
    const [x,y,z]=r.at(-1)!.point(k*(w+.32)/24);
    close(x,mainEdge(z,-1)+.004);
    close(y,surfaceY(0,0,mainHalf)+.0018);
    assert.equal(nearestRoad(x,z).idx,0);
    const [u,,v]=r.at(-2)!.point(k*(r.at(-2)!.w+.32)/24);
    assert(u<mainEdge(v,-1));
  }
});
test('Ketinggian pijakan mengikuti penampang di ketiga sudut DPU',()=>{
  for(const {z} of stations){
    for(const sign of [-1,1]){
      for(const d of [-2.25,-1.42,-.053,0,.11,.34]){
        const x=mainEdge(z,sign,d);
        const p=nearestRoad(x,z);
        assert.equal(p.idx,0);close(p.gap,d,.0001);
        close(groundY(x,z)-height(x,z),surfaceY(0,d,mainHalf),.0001);
      }
    }
  }
});
test('Celah akses dan saluran mengikuti inventaris ruas 85',()=>{
  const hasDitch=(side:number,z:number)=>runs.some(r=>!r.lane&&r.side===side&&z>r.start&&z<r.end);
  assert(!runs.some(r=>!r.lane&&r.side===1&&r.start< -383));
  for(const z of [-178,-100,-45,-3,2])assert(!hasDitch(-1,z));
  for(const [s,z] of [[-1,-3],[-1,-11],[-1,90],[1,88]]){
    assert(access(s,z));assert(!hasDitch(s,z));
  }
  assert(hasDitch(1,-42.5)&&hasDitch(1,-8)&&hasDitch(1,91));
});
