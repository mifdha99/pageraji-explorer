import {localLevel} from './topography';
import {androidVideo} from './androidVideo';
import {get} from './input';
import {hike,mainX,groundY,clamp} from './geo';
import {station,peak} from './trek.js';
import {altitude} from './paths.js';
import {guide} from './guide';
import type {Explorer} from './controller';
import type {createWorld} from './world';
type World=Awaited<ReturnType<typeof createWorld>>;
const button=(id:string)=>get<HTMLButtonElement>(id);
export function journey(player:Explorer,world:World,clear:()=>void,notice:(s:string)=>void){
 const auto=guide(player),bar=get('hikeBar'),sheet=get('routeSheet'),go=button('goTrip');
 const meter=get<HTMLInputElement>('meter'),drone=button('drone');
 const start={x:mainX(50)-1.31,z:50,yaw:.263,pitch:innerWidth<innerHeight?-.164:-.11,label:'Pageraji'};
 bar.hidden=!player.connected;
 let flying=false;
 function aerial(on:boolean){
   world.aerial(on);flying=on;
   drone.setAttribute('aria-pressed',String(on));
   drone.textContent=on?'Turun':'Panorama';
 }
 function pause(){auto.pause()}
 function stop(){pause();sheet.hidden=true;aerial(false)}
 function position(p:typeof start){
   clear();stop();
   if(!player.relocate(p)){notice('Posisi terhalang. Pilih pos lain.');return}
   player.pitch=player.tilt=p.pitch;
 }
 function follow(sign:number){
   clear();
   if(!auto.start(sign))notice('Dekati garis kuning di peta untuk mengikuti jalur.');
   sheet.hidden=true;
 }
 function sync(){
   const d=auto.direction?auto.distance:hike.nearest(player.x,player.z).d;
   const done=d>hike.len-1;
   const next=auto.direction<0?'Desa':d<hike.stops[4].d?'Logawa':'Puncak';
   const text=auto.direction?'Ⅱ Jeda · '+next:done?'▷ Turun ke desa':'▷ Jalan otomatis';
   if(go.textContent!==text)go.textContent=text;
   go.classList.toggle('walking',!!auto.direction);
   go.setAttribute('aria-pressed',String(!!auto.direction));
   bar.dataset.metres=String(Math.round(d));
   if(sheet.hidden)return;
   const i=hike.stops.reduce((j,s,k)=>d>=s.d-.5?k:j,0);
   get('tripStop').textContent=hike.stops[i].name;
   const level=localLevel(player.x,player.z);
   get('tripDesc').textContent=Math.round(d).toLocaleString('id-ID')+' / '+Math.round(hike.len).toLocaleString('id-ID')+' m · '+(player.z<=peak.z+348 ? Math.round(altitude(player.x-peak.x,player.z-peak.z)).toLocaleString('id-ID')+' m DEM':level===null?'Desa — Logawa — Slamet':'≈ '+Math.round(level)+' m dpl · estimasi');
   if(document.activeElement!==meter)meter.value=String(Math.round(d/hike.len*10000));
 }
 function open(){sheet.hidden=!sheet.hidden;sync()}
 go.onclick=()=>{if(auto.direction)pause();else follow(hike.nearest(player.x,player.z).d>hike.len-1?-1:1);sync()};
 button('inbound').onclick=()=>follow(-1);
 button('trekPanel').onclick=open;
 button('closeSheet').onclick=()=>{sheet.hidden=true};
 drone.onclick=()=>{aerial(!flying);sheet.hidden=true};
 function select(d:number){
   const a=hike.at(d),b=hike.at(d+3);
   if(d>=hike.len-.1){position(station('slamet',4));return}
   position({...a,yaw:Math.atan2(b.x-a.x,a.z-b.z),pitch:clamp(.05-Math.atan2(groundY(b.x,b.z)-groundY(a.x,a.z),3)*.65,-.5,.66),label:'Jalur'});
 }
 meter.onchange=()=>{select(+meter.value*hike.len/10000);meter.blur()};
 for(const p of [start,...['logawa','slamet'].flatMap(area=>[0,1,2,3,4].map(i=>station(area,i)))]){
   const b=document.createElement('button');b.textContent=p.label;
   b.onclick=()=>position(p);get('postList').append(b);
 }
 const canvas=get<HTMLCanvasElement>('view'),rec=button('recordTrip'),link=get<HTMLAnchorElement>('downloadTrip');
 let recording:MediaRecorder|undefined,url='';
 if(!canvas.captureStream||!window.MediaRecorder)rec.hidden=true;
 rec.onclick=()=>{
   if(recording){if(recording.state!=='inactive')recording.stop();return}
   try{
    const chunks:Blob[]=[],stream=canvas.captureStream(24),r=new MediaRecorder(stream,{videoBitsPerSecond:5300000});
    recording=r;rec.textContent='■ Stop';rec.setAttribute('aria-pressed','true');link.hidden=true;
    let bytes=0;
    r.ondataavailable=e=>{if(e.data.size){chunks.push(e.data);bytes+=e.data.size;if(bytes>96*1024*1024&&r.state==='recording'){r.stop();notice('Rekaman disimpan sementara. Buka Rute untuk mengunduh.')}}};
    const stopIfHidden=()=>{if(document.hidden&&r.state==='recording')r.stop()};
    document.addEventListener('visibilitychange',stopIfHidden);
    r.onstop=()=>{
      document.removeEventListener('visibilitychange',stopIfHidden);stream.getTracks().forEach(t=>t.stop());recording=undefined;rec.textContent='● Rekam';rec.setAttribute('aria-pressed','false');
      if(!chunks.length){notice('Belum ada bingkai yang terekam.');return}
      if(url)URL.revokeObjectURL(url);
      const file=new Blob(chunks,{type:r.mimeType});url=URL.createObjectURL(file);link.href=url;
      link.download='Pageraji-Slamet'+(r.mimeType.includes('mp4')?'.mp4':'.webm');link.hidden=false;androidVideo(link,file,notice);
    };
    r.start(500);sheet.hidden=true;notice('Rekaman dimulai. Buka Rute untuk berhenti.');
   }catch{recording=undefined;notice('Rekaman tidak didukung di peramban ini.')}
 };
 function init(q:URLSearchParams){
  const a=q.get('alam');
  if(a==='logawa'||a==='slamet')position(station(a,Number(q.get('pos'))));
  else position(start);
  if(q.get('panorama')==='1')aerial(true);
  if(q.get('jalan')==='1')follow(1);
  sync();
 }
 return {stop,pause,sync,open,init,drive:auto.drive,follow,aerial,position};
}
