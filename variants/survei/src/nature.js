// A track-constrained excursion launched separately to keep the village light.
import * as T from 'three';
import {Explorer} from './controller';
import {avatar} from './avatar';
import {valley} from './valley';
import {altitude,clamp,riverX} from './paths';
export async function openNature(river){
 const el=id=>document.getElementById(id),title=river?'Kali Logawa':'Gunung Slamet';
 document.title=title+' • Pageraji Explorer';
 const canvas=el('view'),ui=document.createElement('section');
 ui.id='outing';document.body.append(ui);
 ui.innerHTML=`<div id="tripLoad">Menyiapkan ${title}…</div>
  <div id="tripBar"><a href="?sta=1200" aria-label="Kembali ke desa">‹ Desa</a>
   <div><small>PAGERAJI  /  JELAJAH ALAM</small><strong>${title}</strong></div>
   <a href="?alam=${river?'slamet':'logawa'}">${river?'△ Daki Slamet':'≈ Logawa'} ›</a></div>
  <div id="tripMenu"><select id="sun" aria-label="Cahaya"><option>Pagi</option><option>Siang</option><option>Senja</option><option>Kabut</option></select>
  <button id="drone" aria-pressed="false">Panorama</button><button id="cameraMode">FPP</button><button id="hideTrip" aria-label="Sembunyikan tombol" title="Ketuk layar dua kali untuk kembali">◉</button></div>
  <div id="tripDock">
   <div class="tripLine"><b id="tripStop"></b><span id="tripDesc"></span></div>
   <input id="meter" type="range" min="0" max="10000" value="0" aria-label="Posisi di sepanjang lintasan"/>
   <div id="postList"></div>
   <div class="tripButtons">
    <button id="prevTrip" aria-label="Mundur">−</button><button id="goTrip">▷ Jalan otomatis</button><button id="nextTrip" aria-label="Maju">+</button>
    <button id="recenter" aria-label="Arah jalur">◎</button>
    <button id="recordTrip" aria-label="Rekam video">● Rekam</button><a id="downloadTrip" hidden>Unduh</a>
   </div>
   <small>Simulasi · ${river?'Batu dan jembatan ilustratif':'Jalur ringkas, bukan panduan pendakian'} · © OSM, Copernicus</small>
  </div><div id="tipTrip">Geser untuk melihat sekitar · Tahan + untuk maju</div>`;
 const {scene,cam,trail,draw,light,resize,slope}=await valley(canvas,river);
 const player=new Explorer(),model=await avatar(slope);
 scene.add(model.root);const qs=new URLSearchParams(location.search);
 let drone=qs.get("panorama")==="1";
 let idx=clamp(Number(qs.get('pos'))||0,0,4)|0;
 let distance=trail.len*trail.steps[idx],yaw=0,pitch=0,side=0,auto=false,hold=0,
     third=qs.get('kamera')==='tpp',prev=0,dt=0,elapsed=0,record=null,download,arrived=false,dirty=true;
 const keys=new Set(),meter=el('meter'),b=el('goTrip'),dock=el('tripDock');
 const list=trail.stops.map((s,i)=>{
  const a=document.createElement('button');a.textContent=s;
  a.onclick=()=>{distance=trail.len*trail.steps[i];resetLook();pause();dirty=true};
  el('postList').append(a);return a;
 });
 function resetLook(){yaw=pitch=side=0;el('tipTrip').hidden=true;}
 function pause(){auto=false;hold=0;keys.clear();dirty=true}
 function sync(){
  const f=distance/trail.len,p=trail.at(distance);
  idx=trail.steps.reduce((n,t,i)=>f>=t-.00001?i:n,0);
  list.forEach((a,i)=>a.setAttribute('aria-current',i===idx?'step':'false'));
  el('tripStop').textContent=trail.stops[idx]+' · '+Math.round(f*100)+'%';
  el('tripDesc').textContent=river?Math.round(distance)+' / '+Math.round(trail.len)+' m':Math.round(altitude(p.x,p.z)).toLocaleString('id-ID')+' m · DEM';
  b.textContent=auto?'Ⅱ  Jeda':f>=1?'↺  Ulangi':'▷  Jalan otomatis';
  b.classList.toggle('walking',auto);meter.value=String(Math.round(f*10000));
  meter.style.setProperty('--fill',f*100+'%');el('cameraMode').textContent=drone?'Jalan':third?'TPP':'FPP';
  el('drone').setAttribute('aria-pressed',String(drone));
  arrived=f===1;dirty=false;
 }
 meter.oninput=()=>{distance=+meter.value/10000*trail.len;pause();resetLook()};
 el('cameraMode').onclick=()=>{if(drone){drone=false;resetLook()}else third=!third;dirty=true};
 el('drone').onclick=()=>{drone=!drone;resetLook();dirty=true};
 const def=clamp(Number(qs.get('jam'))||0,0,3)|0;
 el('sun').selectedIndex=def;light(def);el('sun').onchange=e=>light(e.target.selectedIndex);
 b.onclick=()=>{if(distance>=trail.len){distance=0;resetLook()}auto=!auto;dirty=true};
 el('recenter').onclick=resetLook;
 el('hideTrip').onclick=()=>{ui.hidden=true};
 for(const [id,sign] of [['prevTrip',-1],['nextTrip',1]]){
  const a=el(id);
  a.onpointerdown=e=>{a.setPointerCapture(e.pointerId);pause();hold=sign;distance=clamp(distance+sign*.47,0,trail.len)};
  a.onlostpointercapture=()=>hold=0;
  a.onclick=e=>{if(e.detail===0){pause();distance=clamp(distance+sign*1.5,0,trail.len)}};
 }
 let drag=null,lastTap=0;
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,moved:false};el('tipTrip').hidden=true};
 canvas.onpointermove=e=>{
  if(!drag)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  yaw+=x*.005;pitch=clamp(pitch+y*.004,-1.1,.94);
  drag={x:e.clientX,y:e.clientY,moved:drag.moved||Math.abs(x)+Math.abs(y)>3};
 };
 canvas.onlostpointercapture=()=>{
  if(drag&&!drag.moved){const now=performance.now();if(now-lastTap<360){ui.hidden=!ui.hidden;lastTap=0}else lastTap=now}
  drag=null;
 };
 addEventListener('keydown',e=>{
  if(e.target instanceof HTMLSelectElement||e.target===meter&&e.code.startsWith('Arrow'))return;
  if(e.repeat)return;
  if(e.code==='Space'){e.preventDefault();b.click()}
  if(e.code==='KeyH')ui.hidden=!ui.hidden;
  if(e.code==='KeyV')el('cameraMode').click();
  if(e.code==='Escape'){ui.hidden=false;pause()}
  if(e.code==='KeyR')resetLook();
  if(e.code==='KeyS'||e.code==='ArrowDown')pause();
  keys.add(e.code);
 });
 addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',pause);
 addEventListener('resize',resize);
 const rec=el('recordTrip'),link=el('downloadTrip');
 if(!canvas.captureStream||!window.MediaRecorder)rec.hidden=true;
 rec.onclick=()=>{
  if(record){record.stop();return}
  try{
   const parts=[],stream=canvas.captureStream(24),r=new MediaRecorder(stream,{videoBitsPerSecond:5300000});
   record=r;rec.textContent='■ Stop';link.hidden=true;
   r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
   r.onstop=()=>{
    stream.getTracks().forEach(t=>t.stop());record=null;rec.textContent='● Rekam';
    if(!parts.length){rec.textContent='Coba lagi';return}
    if(download)URL.revokeObjectURL(download);
    download=URL.createObjectURL(new Blob(parts,{type:r.mimeType}));
    link.download=(river?'Logawa':'Slamet')+(r.mimeType.includes('mp4')?'.mp4':'.webm');
    link.href=download;link.hidden=false;
   };
   r.start(450);
  }catch{record=null;rec.textContent='Gagal'}
 };
 const anchor=new T.Vector3();
 const key=(a,b)=>Number(keys.has(a)||keys.has(b));
 function frame(now){
  dt=prev?Math.min((now-prev)/1000,.1):0;prev=now;elapsed+=dt;
  const move=hold||key('KeyW','ArrowUp')-key('KeyS','ArrowDown')||Number(auto);
  const d=clamp(distance+move*dt*(keys.has('ShiftLeft')||auto?4.45:2.58),0,trail.len);
  if(d!==distance)dirty=true;
  side=clamp(side+(key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'))*dt*1.3,-.67,.67);
  const speed=dt?Math.abs(d-distance)/dt:0;distance=d;
  if(d===trail.len&&!arrived){pause();resetLook()}
  if(dirty)sync();
  const p=trail.pose(d,side),k=clamp((d-trail.len+12)/12,0,1);
  const bearing=river?(d<19?.145+p.yaw*.044:p.yaw+.59):p.yaw;
  const final=river?bearing:3.31;
  const blend=river?clamp((d-14)/8,0,1):0;
  const dir=river&&d<22?(.126*(1-blend)+(p.yaw+.59)*blend):bearing;
  const look=dir+(final-dir)*k+yaw;
  const tilt=clamp((river?(d<21?-.111:-.125):p.tilt*.68+.064)*(1-k)-k*.124+pitch,-1.37,1.28);
  const face=move<0?p.yaw+Math.PI:p.yaw;
  player.x=p.x;player.y=p.y+(river&&p.z>=-1.3?.01:.091);player.z=p.z;
  player.facing=face;player.speed=speed;player.stride=(player.stride+speed*dt/(speed>3?2.75:1.63))%1;
  model.root.visible=third&&!drone;
  if(third&&!drone)model.update(player,dt,false);
  const x=Math.sin(look),z=-Math.cos(look),rad=third?3.15:0;
  let cy=player.y+(third?2.02:1.66)+(third?-2.13*Math.sin(tilt):0);
  if(third&&!river)cy=Math.max(cy,(altitude(p.x-x*rad,p.z-z*rad)-1750)/11.6+1.1);
  anchor.set(p.x,player.y,p.z);cam.position.set(p.x-x*rad,cy,p.z-z*rad);
  cam.lookAt(cam.position.x+x,cy+Math.tan(tilt-(third?.155:0)),cam.position.z+z);
  if(drone){
   // Float over the river bend, or orbit the DSM at a constant distance.
   const bend=Math.atan2(riverX(p.z-42)-riverX(p.z-6),36);
   const a=yaw+(river?bend:.44)+.16*Math.sin(elapsed*.097);
   const r=river?28:385;
   const cx=river?riverX(p.z-34):0,cz=river?p.z-34:0;
   const lift=river?19:203;
   const theta=clamp(pitch,-.19,.81);
   cam.position.set(cx-r*Math.sin(a),lift+(river?p.y:0)+r*Math.sin(theta),cz+r*Math.cos(a));
   cam.lookAt(cx,river?p.y+5:88,cz);
  }
  draw(elapsed,anchor);requestAnimationFrame(frame);
 }
 if(qs.get('jalan')==='1')auto=true;
 if(qs.get('bersih')==='1')ui.hidden=true;
 el('tripLoad').remove();dock.dataset.ready='1';frame(performance.now());
 setTimeout(()=>el('tipTrip').hidden=true,5400);
}
