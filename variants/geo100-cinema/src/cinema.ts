import { Explorer } from './controller';
import { createWorld } from './world';
import { climate, makeClimate } from './climate';
import { filmPose, shots, filmRouteReport, type Shot } from './film';
import type { Quality } from './config';
const $=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T;
const canvas=$<HTMLCanvasElement>('view'), viewer=canvas.parentElement!;
const load=$('loading'), notice=$('notice'), play=$<HTMLButtonElement>('play'), record=$<HTMLButtonElement>('record'), reset=$<HTMLButtonElement>('reset'), scrub=$<HTMLInputElement>('scrub');
const shotSelect=$<HTMLSelectElement>('shot'), mood=$<HTMLSelectElement>('mood'), aspect=$<HTMLSelectElement>('aspect'), q=$<HTMLSelectElement>('quality'), download=$<HTMLAnchorElement>('download');
const player=new Explorer();let world:Awaited<ReturnType<typeof createWorld>>;let shot:Shot='gp',duration=18,t=0,last=0,playing=false,running=false,rec:MediaRecorder|null=null,parts:Blob[]=[];let elapsed=0,frames=0,fps=0,bench=0,url='';
let warning='';let capture:HTMLCanvasElement|null=null;let captureCtx:CanvasRenderingContext2D|null=null;const fx=$<HTMLCanvasElement>('weatherFX');
for(const s of shots){const opt=document.createElement('option');opt.value=s.id;opt.textContent=s.label;shotSelect.append(opt)}
const status=(s:string)=>notice.textContent=s;
function display(){
 const spec=shots.find(s=>s.id===shot)!;$('shotTitle').textContent=spec.label;$('shotInfo').textContent=spec.detail;
 $('readout').textContent=Math.floor(t)+'s / '+duration+'s · '+canvas.width+'×'+canvas.height+' · '+(fps?fps.toFixed(0)+' fps':'—');
 scrub.value=String(Math.round(1000*t/duration));play.textContent=playing?'⏸ Jeda':'▶ Putar';
}
function preset(){
 const map={sunset:{minute:1058,preset:'Cerah',values:[22,0,11,32,0]},morning:{minute:485,preset:'Cerah',values:[8,0,5,20,0]},overcast:{minute:725,preset:'Mendung'},fog:{minute:420,preset:'Kabut'},rain:{minute:1010,preset:'Gerimis'}} as const;
 Object.assign(climate,makeClimate({...(map[mood.value as keyof typeof map]||map.sunset),cycle:0})); 
}
function setEditing(disabled:boolean){for(const el of [shotSelect,mood,aspect,q,scrub,play,reset])el.disabled=disabled}
function stopRecord(){
 if(rec?.state==='recording'){rec.stop();record.textContent='Menyiapkan file…';record.disabled=true;}
}
function loop(now:number){
 if(!running)return;
 if(!last)last=now;const dt=Math.min(.15,Math.max(.001,(now-last)/1000));last=now;elapsed+=dt;
 if(playing){t=Math.min(duration,t+dt);if(t===duration){playing=false;stopRecord()}}
 world.filmView(filmPose(shot,t/duration));world.draw(dt,elapsed);
 if(capture && captureCtx && rec?.state==='recording'){captureCtx.drawImage(canvas,0,0,capture.width,capture.height);if(fx.width&&fx.height)captureCtx.drawImage(fx,0,0,capture.width,capture.height);}
 frames++;if(now-bench>1000){fps=frames*1000/(now-bench);frames=0;bench=now}
 display();requestAnimationFrame(loop);
}
play.onclick=()=>{if(!running)return;if(t>=duration)t=0;playing=!playing;display()};
reset.onclick=()=>{playing=false;t=0;display()};
scrub.oninput=()=>{playing=false;t=duration*Number(scrub.value)/1000};
shotSelect.onchange=()=>{shot=shotSelect.value as Shot;duration=shots.find(s=>s.id===shot)!.duration;t=0;playing=false;display()};
mood.onchange=()=>{preset();status('Suasana simulasi diubah.')};
aspect.onchange=()=>{viewer.classList.toggle('portrait',aspect.value==='portrait');window.dispatchEvent(new Event('resize'))};
q.onchange=()=>world.change(q.value as Quality);
record.onclick=()=>{
 if(rec?.state==='recording'){playing=false;stopRecord();return}
 if(!canvas.captureStream||!window.MediaRecorder){status('Browser ini belum mendukung ekspor video. Gunakan perekam layar.');return}
 try{
  const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s));
  capture=document.createElement('canvas');capture.width=canvas.width;capture.height=canvas.height;captureCtx=capture.getContext('2d');if(!captureCtx)throw Error('capture canvas unavailable');captureCtx.drawImage(canvas,0,0,capture.width,capture.height);
  const stream=capture.captureStream(24);
  rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:4_000_000}:undefined);
  parts=[];download.hidden=true;if(url)URL.revokeObjectURL(url);
  rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  rec.onstop=()=>{for(const track of stream.getTracks())track.stop();const type=rec?.mimeType||'video/webm';const blob=new Blob(parts,{type});url=URL.createObjectURL(blob);download.href=url;download.download='Pageraji-'+shot+'-'+mood.value+(type.includes('mp4')?'.mp4':'.webm');download.hidden=false;download.textContent='Unduh video ('+(blob.size/1024/1024).toFixed(1)+' MB)';record.textContent='● Buat video';record.disabled=false;capture=null;captureCtx=null;setEditing(false);status('Video selesai. Resolusi dan kelancaran mengikuti kemampuan perangkat.');rec=null};
  rec.onerror=()=>{playing=false;if(rec?.state==='recording')rec.stop();setEditing(false);record.disabled=false;status('Perekaman tidak berhasil. Coba kualitas Ringan.')};
  t=0;setEditing(true);record.textContent='■ Stop rekam';status('Merekam kamera virtual tanpa audio…');rec.start(250);playing=true;
 }catch{setEditing(false);status('Browser tidak dapat memulai perekaman.')}
};
async function start(){
 try{
  preset();
  world=await createWorld(canvas,player,q.value as Quality,s=>load.textContent=s,s=>warning=s);
  const routes=filmRouteReport();console.log('FILM_ROUTE',JSON.stringify(routes));
  if(routes.some(r=>r.unsafe||r.offroad||r.far))throw Error('Jalur kamera tidak lolos cek');
  world.filmView(filmPose(shot,0));world.draw(.016,0);
  load.hidden=true;running=true;[play,record,reset].forEach(e=>e.disabled=false);
  status((warning?warning+' · ':'')+world.backend+' · siap. Pilih suasana, kamera dan format.');
  requestAnimationFrame(loop);
 }catch(e){load.textContent='Gagal memuat scene. Muat ulang halaman.';console.error(e)}
}
void start();
