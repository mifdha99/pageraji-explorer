import {androidVideo} from './androidVideo';
import {lensOf,leaveStudio} from './viewpoint';
import {climate,makeClimate,skies,times} from './climate';
import {filmPose,stations,shots,testPaths} from './film';
import type {createWorld} from './world';
const el=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T;
const button=(id:string)=>el<HTMLButtonElement>(id), select=(id:string)=>el<HTMLSelectElement>(id);
export function studio(world:Awaited<ReturnType<typeof createWorld>>,reset:()=>void,walk:(pose:ReturnType<typeof filmPose>,ratio:number,life:boolean)=>void){
 const box=el('studio'),shot=select('shot'),aspect=select('aspect'),sky=select('mood'),hour=select('movieHour');
 const activity=select('filmLife');
 const play=button('runFilm'),save=button('saveFilm'),seek=el<HTMLInputElement>('scrub'),link=el<HTMLAnchorElement>('saved');
 const view=el<HTMLCanvasElement>('view'),fx=el<HTMLCanvasElement>('weatherFX');
 const msg=(s:string)=>el('movieState').textContent=s;
 let on=false,playing=false,position=0,duration=12,prev=0,backup=makeClimate(),url='';
 let rec:MediaRecorder|undefined,ctx:CanvasRenderingContext2D|null=null;
 for(const s of shots)shot.add(new Option(s.label,s.id));
 for(const m of Object.keys(skies))sky.add(new Option(m,m));
 for(const [k,v] of Object.entries(times))hour.add(new Option(k,String(v)));
 const invalid=testPaths().filter(r=>r.blocked);
 if(invalid.length)console.error('Jalur terhalang',invalid);
 for(const o of shot.options)o.disabled=invalid.some(r=>r.id===o.value);
 function applyMood(){
  Object.assign(climate,makeClimate({minute:Number(hour.value),preset:sky.value}));
 }
 function update(){
  const id=shot.value;
  const s=stations.find(q=>q.id===id);
  duration=shots.find(q=>q.id===id)!.duration;
  el('sceneNote').textContent=s?s.note+' Selisih GPS ke kamera '+s.delta.toFixed(1).replace('.',',')+' m.':'Lintasan mengikuti sumbu jalan OSM. Vegetasi dan fasad merupakan perkiraan.';
  el<HTMLAnchorElement>('dpu').hidden=!s;
  el<HTMLAnchorElement>('dpu').href='https://drive.google.com/file/d/14S-GLZCGOcI5ie27oNWDeloshmxx9Rov/view#page='+(id==='1100'?3:4);
  position=0;playing=false;
  hour.options[0].value=String(s?.minute??696);
  hour.options[0].text= 'Survei · '+(s?.minute===695?'11.35':s?.minute===697?'11.37':'11.36');
  applyMood();before();
 }
 function before(){
  if(!on)return;
  const now=performance.now();
  if(playing&&prev)position=Math.min(duration,position+Math.min(.5,(now-prev)*.001));
  prev=now;
  world.filmView(filmPose(shot.value,position/duration),Number(aspect.value),activity.value==='on');
  seek.value=String(Math.round(1000*position/duration));
  el('readFilm').textContent=position.toFixed(1)+' / '+duration+' dtk';
  play.textContent=playing?'Jeda':'Putar';
 }
 function after(){
  if(!on)return;
  if(ctx&&rec?.state==='recording'){
   const {width,height}=ctx.canvas;
   ctx.drawImage(view,0,0,width,height);
   if(fx.width&&fx.height)ctx.drawImage(fx,0,0,width,height);
  }
  if(position>=duration){playing=false;stop()}
 }
 function stop(){
  if(rec?.state==='recording'){rec.stop();save.disabled=true;msg('Menyiapkan video…')}
 }
 function open(id='1200'){
  if(on||invalid.some(r=>r.id===id))return;
  reset();backup=makeClimate(climate);on=true;
  box.hidden=false;document.body.classList.add('filming');
  shot.value=shots.some(s=>s.id===id)?id:'1200';
  sky.value='Mendung';hour.selectedIndex=0;aspect.selectedIndex=0;
  const params=new URLSearchParams(location.search);
  if(params.get('desa')==='1')activity.value='on';
  if(params.get('rasio')==='16x9')aspect.selectedIndex=1;
  if(params.get('rasio')==='9x16')aspect.selectedIndex=2;
  update();msg(activity.value==='on'?'Warga dan kendaraan merupakan simulasi.':'19 September 2025 · Arah dan lensa perkiraan');shot.focus();
 }
 function close(walking=false){
  if(!on)return;
  if(rec){playing=false;stop();return}
  on=false;playing=false;box.hidden=true;document.body.classList.remove('filming');
  Object.assign(climate,leaveStudio(backup,climate,walking));world.filmView();reset();
 }
 function lock(value:boolean){
  for(const o of [shot,aspect,activity,hour,sky,play,seek,button('walkFilm'),button('leaveFilm')])o.disabled=value;
 }
 function record(){
  if(rec){playing=false;stop();return}
  if(!view.captureStream||!window.MediaRecorder){msg('Peramban belum mendukung ekspor. Coba Chrome.');return}
  let stream:MediaStream|undefined;
  try{
   const mime=['video/webm;codecs=vp8','video/webm','video/mp4'].find(m=>MediaRecorder.isTypeSupported(m));
   const copy=document.createElement('canvas'),ratio=Number(aspect.value);
   const size=ratio<1?[720,1280]:ratio>1.55?[1280,720]:[960,720];
   [copy.width,copy.height]=size;
   ctx=copy.getContext('2d',{alpha:false});if(!ctx)throw Error('video');
   stream=copy.captureStream(24);
   const r=new MediaRecorder(stream,{...(mime?{mimeType:mime}:{}),videoBitsPerSecond:4800000});
   const parts:Blob[]=[];let failed=false;
   r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
   r.onerror=()=>{failed=true;stop()};
   r.onstop=()=>{
    stream!.getTracks().forEach(tr=>tr.stop());
    rec=undefined;ctx=null;lock(false);save.disabled=false;save.textContent='Rekam video';
    if(!parts.length||failed){msg('Ekspor gagal. Coba lagi di Chrome.');return}
    const type=r.mimeType||parts[0].type;
    const file=new Blob(parts,{type});if(url)URL.revokeObjectURL(url);
    link.href=url=URL.createObjectURL(file);link.hidden=false;
    link.download='Pageraji-'+shot.value+'-'+copy.width+'x'+copy.height+(type.includes('mp4')?'.mp4':'.webm');
    androidVideo(link,file,msg);
    link.textContent='Unduh · '+(file.size/1048576).toFixed(1)+' MB';msg('Video tanpa audio siap disimpan.');
   };
   position=0;prev=0;r.start(500);rec=r;playing=true;lock(true);link.hidden=true;save.textContent='Stop rekam';msg('Merekam tanpa audio · '+size.join(' × '));
  }catch{stream?.getTracks().forEach(tr=>tr.stop());ctx=null;rec=undefined;lock(false);msg('Tidak dapat merekam di peramban ini.')}
 }
 shot.onchange=update;sky.onchange=hour.onchange=applyMood;
 aspect.onchange=()=>{before();window.dispatchEvent(new Event('resize'))};
 play.onclick=()=>{if(position>=duration)position=0;playing=!playing;prev=performance.now()};
 seek.oninput=()=>{position=Number(seek.value)*duration/1000;playing=false};
 save.onclick=record;button('leaveFilm').onclick=()=>close();
 activity.onchange=()=>{before();msg(activity.value==='on'?'Warga dan kendaraan merupakan simulasi.':'Tampilan perbandingan tanpa aktivitas.');};
 button('walkFilm').onclick=()=>{const p=filmPose(shot.value,position/duration);const ratio=Number(aspect.value);close(true);walk({...p,heading:lensOf(p,ratio).heading,portraitOffset:0},ratio,activity.value==='on')};
 addEventListener('keydown',e=>{if(!on)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}},true);
 document.addEventListener('visibilitychange',()=>{prev=0;if(document.hidden&&rec){playing=false;stop()}});
 return {open,close,before,after,get active(){return on}};
}
