import {showProfile} from './topography';
import {fastPhone,phoneName} from './phone';
import {journey} from './journey';
let trip:ReturnType<typeof journey>|undefined;
import {studio} from './studio';
let film:ReturnType<typeof studio>|undefined;
import { cleanScreen } from './cleanScreen';
import { effects,grades } from './optics.js';
import { Explorer } from './controller';
import { get, inputs } from './input';
import { currentRoad, fromMeters, radius, mainX } from './geo';
import { settings, comparisons, type Quality } from './config';
import { radar, places, distanceLabel, markPoint, pinLevel } from './radar';
import { advance, climate, makeClimate } from './climate';
import { atmospherePanel } from './panel';
import { toggleAudio, hush, soundStep } from './audio.js';
import type { createWorld } from './world';
const player = new Explorer();
const destination=get('destination');
const view = get<HTMLCanvasElement>('view'),
  play = get<HTMLButtonElement>('play'),
  panel = get<HTMLDialogElement>('panel');
const load = get('loading'),
  msg = get('notice'),
  diagnostic = get('performance'),
  debug = get<HTMLInputElement>('debug');
const zoom = get<HTMLInputElement>('zoom'),
  drawMap = radar(get<HTMLCanvasElement>('map'));
const atmosphereDialog = get<HTMLDialogElement>('skyPanel'),
  travel = get<HTMLDialogElement>('travel');
const syncAtmosphere = atmospherePanel(),
  largeMap = radar(get<HTMLCanvasElement>('largeMap'), true);
const query = matchMedia('(pointer:coarse), (max-width:780px)');
const saved = () => {
  try {
    return localStorage.getItem('langkah-quality');
  } catch {
    return null;
  }
};
const preference = saved() || import.meta.env.VITE_QUALITY;
let quality: Quality = Object.hasOwn(settings.quality, preference)
  ? preference
  : query.matches&&!fastPhone
    ? 'Rendah'
    : 'Sedang';
let world: Awaited<ReturnType<typeof createWorld>> | undefined;
let study = false,
  photo = false;
let game = false,
  ready = false,
  disposed = false,
  frameId = 0,
  warning = 0;
let fps = 0,
  frameCount = 0,
  benchStart = 0,
  lastHUD = 0,
  prev = 0,
  elapsed = 0;
let checks = { ground: 0, blocked: 0, obstacles: 0 };
const report = (s: string) => {
  load.textContent = s;
};
function notice(s: string, duration = 5400) {
  clearTimeout(warning);
  msg.textContent = s;
  msg.hidden = false;
  if (duration) warning = window.setTimeout(() => (msg.hidden = true), duration);
}
function sources() {
  if (!world) return;
  const google = world.credits !== undefined;
  for (const el of document.querySelectorAll('.source')) el.textContent = world.mode;
  get('osm').hidden = google;
  for (const id of ['skyButton', 'climateMenu', 'mapMenu']) get(id).hidden = google;
  get<HTMLButtonElement>('locate').disabled = google;
  for (const b of buttons) b.hidden = google;
  get('google').hidden = !google;
  if (google) {
    get('providers').textContent = world.credits || '';
    get('accuracy').textContent =
      'Google Maps 3D menampilkan permukaan visual. Navigasi menggunakan permukaan dan penghalang independen. Penempatan dan tumbukan bersifat perkiraan. Data navigasi © OpenStreetMap contributors.';
  }
}
function hud() {
  trip?.sync();
  const d = player.distance;
  const bike=get('bike'), speed=get('velocity');
  const riding=player.riding;
  if (bike.dataset.mode!==String(riding)) {
    bike.dataset.mode=String(riding);
    bike.setAttribute('aria-pressed',String(riding));
    bike.setAttribute('aria-label',riding?'Turun dari sepeda':'Naik sepeda');
    bike.querySelector('span')!.textContent=riding?'Turun':'Sepeda';
    get('run').querySelector('span')!.textContent=riding?'Cepat':'Lari';
    get('run').setAttribute('aria-label',riding?'Kayuh cepat':'Lari otomatis');
  }
  const target=distanceLabel(player);
  destination.hidden=!target;
  if(target!==destination.textContent)destination.textContent=target;
  get('moves').hidden=riding||player.portrait;
  get('glance').hidden=player.portrait;
  get('duck').setAttribute('aria-pressed',String(player.stance==='duck'));
  get('prone').setAttribute('aria-pressed',String(player.stance==='prone'));
  get('jump').setAttribute('aria-pressed',String(player.airborne));
  speed.hidden=!riding || player.portrait;
  if(riding) speed.textContent=Math.round(player.speed*3.6)+' km/j';
  get('portrait').setAttribute('aria-pressed',String(player.portrait));
  get('meters').textContent = d.toFixed(1).replace('.', ',') + ' m';
  get('street').textContent = currentRoad(player.x, player.z);
  get('edge').hidden = !player.nearEdge;
  sources();
  drawMap(player, world?.credits !== undefined);
  if (debug.checked && world) {
    const { x, z, y, lookYaw:yaw, speed } = player;
    diagnostic.textContent = [
      fps.toFixed(1) + ' FPS · ' + world.backend,
      quality + ' · ' + view.width + '×' + view.height,
      ...(world.backend==='WebGL 2'?[
        'PBR '+(view.dataset.pbr??'–')+' · Instans '+(view.dataset.activeInstances??'–')+' / '+(view.dataset.instances??'–'),
        (view.dataset.light||'–')+' · Pantulan '+(view.dataset.mirror||'–')
      ]:[]),
      'X ' + x.toFixed(2) + '  Z ' + z.toFixed(2) + '  Y ' + y.toFixed(2),
      'Kamera ' +
        (((((yaw * 180) / Math.PI) % 360) + 360) % 360).toFixed(1) +
        '° · ' +
        speed.toFixed(2) +
        ' m/s',
      checks.obstacles + ' penghalang · jalur terhalang ' + checks.blocked,
      'Pemulihan ' + player.recoveries,
    ].join('\n');
  }
}
const active = () =>
  game && !film?.active && !study && !panel.open && !atmosphereDialog.open && !travel.open && ready && !document.hidden;
function reset() {
  input.clear();
  if(trip)trip.init(new URLSearchParams());else player.reset();
  hud();
  notice('Kembali ke titik awal', 1400);
}
function street() {
  const [lat, lon] = fromMeters(player.x, player.z);
  for (const link of document.querySelectorAll<HTMLAnchorElement>('.nearby')) {
    link.hidden=player.distance>radius;
    link.href =
      'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=' +
      lat.toFixed(7) +
      '%2C' +
      lon.toFixed(7) +
      '&heading=' +
      Math.round(((((player.yaw * 180) / Math.PI) % 360) + 360) % 360);
  }
}
const preview=new URLSearchParams(location.search).get('visual')==='sinema';
const optical=get<HTMLFieldSetElement>('optical');
const grade=get<HTMLSelectElement>('grade');
try{
  const stored=localStorage.getItem('pageraji-grade');
  if(stored&&grades.includes(stored))effects.grade=stored;
}catch{}
if(preview)effects.grade='Sinema';
grade.value=effects.grade;
grade.onchange=()=>{
  effects.grade=grade.value;
  try{localStorage.setItem('pageraji-grade',grade.value)}catch{}
};
for(const key of ['natural','life','reflections','bloom','volume'] as const){
  const option=get<HTMLInputElement>(key);
  try{const value=localStorage.getItem('pageraji-'+key);if(value)effects[key]=value==='on';}catch{}
  if(preview&&key!=='life')effects[key]=true;
  option.checked=effects[key];
  option.onchange=()=>{
    effects[key]=option.checked;
    try{localStorage.setItem('pageraji-'+key,option.checked?'on':'off');}catch{}
    if(key==='natural')optical.disabled=!option.checked||world?.backend==='Canvas CPU';
  };
}
optical.disabled=!effects.natural;
get('pocoInfo').textContent='Profil '+(query.matches?phoneName:'WebGL')+' · Target 30 FPS · Resolusi otomatis';
const qualityButtons = [...document.querySelectorAll<HTMLButtonElement>('#quality button')];
function syncQuality() {
  qualityButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === quality)));
}
function menu() {
  if(film?.active){ film.close();return; }
  if (atmosphereDialog.open) {
    atmosphereDialog.close();
    return;
  }
  if (travel.open) {
    travel.close();
    return;
  }
  if (study) {
    leaveStudy();
    return;
  }
  if (panel.open) {
    panel.close();
    return;
  }
  input.clear();
  street();
  syncQuality();
  zoom.value = String(player.zoom);
  get('zoomOut').textContent = player.zoom.toFixed(1) + ' m';
  get('resume').textContent = game ? 'Lanjut Jelajah' : 'Kembali';
  panel.showModal();
  panel.scrollTop = 0;
}
// The external frame is created only on request. Its pixels never enter the renderer.
const directions = get('directions');
let ref = comparisons[0];
function chooseDirection(i: number) {
  ref = comparisons[i];
  get('reference').replaceChildren();
  Array.from(directions.children).forEach((button, k) =>
    button.setAttribute('aria-pressed', String(i === k)),
  );
  get<HTMLAnchorElement>('googleLink').href =
    'https://www.google.com/maps/@' +
    ref.camera.join(',') +
    ',231a,75y,' +
    ref.heading +
    'h,' +
    (90 + ref.tilt) +
    't/data=!3m8!1e1!3m6!1s' +
    ref.pano +
    '!2e0!5s20150601T000000!7i13312!8i6656';
  if (study) showStudy(photo);
}
comparisons.forEach(({ label }, i) => {
  const button = document.createElement('button');
  button.textContent = label;
  button.onclick = () => chooseDirection(i);
  directions.appendChild(button);
});
chooseDirection(0);
const buttons = [...document.querySelectorAll<HTMLButtonElement>('.compare')];
function showStudy(original: boolean) {
  photo = original;
  const frame = get('reference');
  frame.hidden = !original;
  get('caption').hidden = original;
  document.body.classList.toggle('photo', original);
  get('local').setAttribute('aria-pressed', String(!original));
  get('original').setAttribute('aria-pressed', String(original));
  if (original && !frame.firstChild) {
    const embed = document.createElement('iframe');
    embed.title = 'Google Street View · Jl. Gedong Papak · Juni 2015';
    embed.referrerPolicy = 'strict-origin-when-cross-origin';
    embed.allowFullscreen = true;
    embed.src = ref.embed;
    frame.appendChild(embed);
  }
  if (!original) world?.studyView(true, ref);
}
// Separate camera controls keep the walker where they left off.
let drag: { id: number; x: number; y: number } | undefined;
view.addEventListener('pointerdown', (e) => {
  if (!study || photo || drag) return;
  view.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
});
view.addEventListener('pointermove', (e) => {
  if (!study || photo || !drag || drag.id !== e.pointerId) return;
  world?.panStudy(e.clientX - drag.x, e.clientY - drag.y);
  drag.x = e.clientX;
  drag.y = e.clientY;
});
view.addEventListener('lostpointercapture', (e) => {
  if (drag?.id === e.pointerId) drag = undefined;
});
function leaveStudy() {
  drag = undefined;
  study = false;
  photo = false;
  get('reference').replaceChildren();
  document.body.classList.remove('photo');
  document.body.dataset.screen = game ? 'game' : 'home';
  get('study').hidden = true;
  world?.studyView(false);
  prev = benchStart = performance.now();
  frameCount = 0;
  hud();
  get(game ? 'menu' : 'streetView').focus();
}
for (const b of buttons)
  b.onclick = () => {
    if (!ready || !world || world.credits !== undefined) return;
    if (panel.open) panel.close();
    input.clear();
    trip?.stop();
    study = true;
    get('study').hidden = false;
    document.body.dataset.screen = 'study';
    showStudy(false);
    get('local').focus();
  };
get('leaveStudy').onclick = leaveStudy;
get('exploreHere').onclick = () => {
  if (!study || photo || !ready) return;
  if (!player.relocate({ ...ref.junction, yaw: (ref.heading * Math.PI) / 180 })) {
    notice('Posisi belum aman. Kembali ke simpang awal.', 2500);
    player.reset();
  }
  game = true;
  leaveStudy();
  hideControls.start();
  input.clear();
};
get('original').onclick = () => {
  get('googleLink').click();
};
get('local').onclick = () => showStudy(false);
const input = inputs(player, active, reset, menu, notice);
const hideControls=cleanScreen(active,view);
const pov = get<HTMLButtonElement>('pov');
function switchView() {
  if (!active()) return;
  trip?.aerial(false);
  player.switchView();
  pov.setAttribute('aria-pressed', String(player.firstPerson));
  pov.querySelector('span')!.textContent = player.firstPerson ? 'TPP' : 'FPP';
  pov.setAttribute('aria-label',player.firstPerson?'Kamera orang ketiga':'Kamera orang pertama');
  notice(player.firstPerson ? 'Kamera orang pertama' : 'Kamera orang ketiga', 1200);
}
pov.onclick = switchView;
function toggleBike(){
  if(!active())return;
  input.clear();
  trip?.stop();
  if(!player.mount()) {notice('Cari ruang yang lebih lebar untuk naik sepeda.',2000);return;}
  if(player.riding&&player.firstPerson)switchView();
  notice(player.riding ? (query.matches?'Atas untuk kayuh · Kiri/kanan belok · Bawah rem':'W kayuh · A/D belok · S rem · Shift cepat'):'Jalan kaki',2400);
  hud();
}
get('bike').onclick=toggleBike;
addEventListener('keydown',e=>{
  if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&e.code==='KeyB')toggleBike();
});
function inspectCharacter(){
  if(!active())return;
  if(player.airborne)return;
  trip?.stop();
  player.stand();
  player.prone=player.duck=player.landing=0;
  player.cruise=player.vx=player.vz=player.speed=0; player.orbit=0; player.portraitTilt=.04;player.portraitZoom=.86;
  player.portrait=!player.portrait;
  input.clear();
  hud();
}
get('portrait').onclick=inspectCharacter;
addEventListener('keydown',e=>{
  if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&e.code==='KeyC')inspectCharacter();
});
addEventListener('keydown', (event) => {
  if (event.code === 'KeyV' && !event.repeat && !event.ctrlKey && !event.metaKey && !event.altKey)
    switchView();
});
panel.onclose = () => {
  prev = performance.now();
  get<HTMLDetailsElement>('info').open = false;
  hud();
};
zoom.min = String(settings.camera.min);
zoom.max = String(settings.camera.max);
zoom.oninput = () => {
  player.zoom = Number(zoom.value);
  get('zoomOut').textContent = player.zoom.toFixed(1) + ' m';
};
debug.onchange = () => {
  diagnostic.hidden = !debug.checked;
  hud();
};
for (const btn of qualityButtons)
  btn.onclick = () => {
    quality = btn.textContent as Quality;
    try {
      localStorage.setItem('langkah-quality', quality);
    } catch {}
    world?.change(quality);
    syncQuality();
  };
get('resume').onclick = () => panel.close();
get('menu').onclick = menu;
function openTool(dialog: HTMLDialogElement) {
  if (!ready || world?.credits !== undefined) return;
  input.clear();
  if (panel.open) panel.close();
  if (dialog === travel) {largeMap(player, false);showProfile(player.x,player.z,player.lookYaw);}
  syncAtmosphere();
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.toggle('preview', dialog === atmosphereDialog);
}
for (const dialog of [travel, atmosphereDialog]) {
  dialog.onclose = () => {
    document.body.classList.remove('preview');
    prev = benchStart = performance.now();
    frameCount = 0;
    hud();
  };
  dialog.onclick = (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  };
}
get('skyButton').onclick = get('climateMenu').onclick = () => openTool(atmosphereDialog);
get('mapMenu').onclick = get('locate').onclick = () => {
  if (game) openTool(travel);
};
const mapCanvas=get<HTMLCanvasElement>('largeMap');
mapCanvas.onclick=e=>{
  const box=mapCanvas.getBoundingClientRect();
  if(!markPoint((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height)){
    get('pinLabel').textContent='Pilih area desa atau garis jalur kuning.';return;
  }
  const level=pinLevel();
  get('pinLabel').textContent=level===null?'Tujuan ditandai di minimap':'Tujuan ≈ '+Math.round(level)+' m dpl · estimasi';
  get('unpin').hidden=false;
  largeMap(player,false);
};
get('unpin').onclick=()=>{
  markPoint();get('unpin').hidden=true;
  get('pinLabel').textContent='Ketuk desa untuk melihat tinggi dan menandai tujuan.';
  largeMap(player,false);
};
places.forEach((place, i) => {
  const el = document.createElement('button');
  el.innerHTML = '<b>' + (i + 1) + '</b>' + place.label;
  el.onclick = () => {
    trip?.stop();
    const ok = player.relocate(place);
    travel.close();
    hud();
    notice(ok ? place.label : 'Jalur ini belum aman. Pilih titik lain.', 1650);
  };
  get('places').appendChild(el);
});
get('reset').onclick = reset;
get('data').onclick = () => {
  menu();
  const info = get<HTMLDetailsElement>('info');
  info.open = true;
  info.scrollIntoView({ block: 'start' });
};
get('audio').onclick = async () => {
  try {
    const state = await toggleAudio();
    get('audio').setAttribute('aria-pressed', String(state));
    get('audio')
      .querySelector('use')!
      .setAttribute('href', state ? '#i-sound' : '#i-muted');
  } catch {
    notice('Suara tidak tersedia di browser ini.');
  }
};
get('full').hidden = !document.fullscreenEnabled;
get('full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    notice('Layar penuh tidak diizinkan browser.');
  }
};
for (const el of document.querySelectorAll('.radius')) el.textContent = radius + ' m';
street();
let introTime=0;
function endIntro(){
  if(!player.cinema)return;
  player.cinema=false;
  document.body.classList.remove('cinema');
  input.clear();
}
addEventListener('pointerdown',endIntro,true);
addEventListener('keydown',endIntro,true);
get('route85').onclick = () => {
  if (!ready) return;
  play.click();
  trip?.stop();
  const z=-1.43;
  const start={x:mainX(z)+1.71,z,yaw:-1.29};
  if(!player.relocate(start)) {player.relocate(places[8]);return;}
  Object.assign(climate,makeClimate({preset:'Usai hujan',minute:1045,values:[21,0,18,43,98]}));
  syncAtmosphere();
  if(player.firstPerson)switchView();
  player.cinema=true;introTime=0;
  document.body.classList.add('cinema');
  if(get('audio').getAttribute('aria-pressed')!=='true')get('audio').click();
  hud();
};
function intro(dt:number){
  introTime+=dt;
  const t=introTime;
  if(t>2.87){
    const heading=Math.atan2(player.autoX-player.x,player.z-player.autoZ);
    const end=-.35,blend=Math.min(1,Math.max(0,(t-7.45)/1.98));
    const desired=heading+(end-heading)*blend*blend*(3-2*blend);
    const delta=Math.atan2(Math.sin(desired-player.view),Math.cos(desired-player.view));
    player.view+=delta*(1-Math.exp(-dt*(t<4.2?2.48:5.2)));
  }
  if(t>10.4)endIntro();
  return {forward:t>.36&&t<2.77?1:0,right:0,run:false};
}
play.onclick = () => {
  if (!ready) return;
  game = true;
  document.body.dataset.screen = 'game';
  hideControls.start();
  prev = benchStart = performance.now();
  frameCount = 0;
  hud();
};
function fail(s: string) {
  ready = false;
  game = false;
  disposed = true;
  hideControls.restore();
  cancelAnimationFrame(frameId);
  document.body.dataset.screen = 'home';
  load.hidden = true;
  play.querySelector('span')!.textContent = 'Coba lagi';
  play.disabled = false;
  play.onclick = () => location.reload();
  notice(s, 0);
}
let due=0;
function loop(now: number) {
  if (disposed || !world) return;
  if(now+1.3<due){frameId=requestAnimationFrame(loop);return}
  const step=1000/30;
  due=(now-due>step?now:due)+step;
  const rawDt = (now - prev) / 1000;
  const dt = Math.min(0.18, Math.max(0.0001, rawDt));
  prev = now;
  if (!document.hidden && !photo && !travel.open && (!panel.open || !game)) {
    if(film?.active)film.before();
    else if (!study) {
      advance(Math.min(1, Math.max(0, rawDt)), Date.now());
      syncAtmosphere();
    }
    if (active()) {
      const motion=player.cinema?intro(dt):input.read(dt);
      if (motion.forward || motion.right) player.portrait=false;
      soundStep(player.step(dt,trip&&!player.cinema?trip.drive(dt,motion,notice):motion),player);
    }
    elapsed += dt;
    if (!world.draw(dt, elapsed)) {
      ready = false;
      notice('Menunggu permukaan peta…', 1200);
    } else ready = true;
    film?.after();
    frameCount++;
    if (now - benchStart >= 1200) {
      fps = (frameCount * 1000) / (now - benchStart);
      benchStart = now;
      frameCount = 0;
    }
    if (now - lastHUD > 66) {
      hud();
      lastHUD = now;
    }
  }
  frameId = requestAnimationFrame(loop);
}
view.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  fail('Grafis terputus. Tekan Coba lagi untuk memuat ulang.');
});
document.addEventListener('visibilitychange', () => {
  prev = benchStart = performance.now();
  frameCount = 0;
  input.clear();
  hush(document.hidden);
});
window.addEventListener('pagehide', (e) => {
  if (!e.persisted) {
    disposed = true;
    cancelAnimationFrame(frameId);
    world?.dispose();
  }
});
async function start() {
  try {
    const mod = await import('./world');
    world = await mod.createWorld(view, player, quality, report, (s) => notice(s, 9500));
    if (disposed) return;
    checks = world.diagnostics();
    hud();
    ready = true;
    load.hidden = true;
    play.disabled = false;
    if(world.backend==='Canvas CPU'){
      optical.disabled=true;
      get('pocoInfo').textContent='Profil Canvas CPU · Resolusi otomatis';
      get('lightingInfo').textContent='Mode Canvas CPU aktif. Paket grafis lengkap memerlukan WebGL 2.';
    }
    get('route85').hidden = world.credits !== undefined;
    get<HTMLButtonElement>('skyButton').disabled = false;
    for (const btn of buttons) btn.disabled = world.credits !== undefined;
    if(world.credits===undefined){
      trip=journey(player,world,input.clear,s=>notice(s,2600));
      const params=new URLSearchParams(location.search);
      const nature=params.get('alam')==='logawa'||params.get('alam')==='slamet';
      const direct=nature||params.get('rute')==='desa';
      if(!params.has('sta')&&!params.has('lihat'))trip.init(direct?params:new URLSearchParams());
      const hikeButton=get<HTMLButtonElement>('trekStart');
      hikeButton.disabled=false;
      hikeButton.onclick=()=>{play.click();trip?.init(new URLSearchParams('jalan=1'))};
      get('trailMenu').onclick=()=>{panel.close();trip?.open()};
      if(direct&&!params.has('sta')){
        play.click();
        if(nature&&params.get('kamera')!=='tpp'||params.get('kamera')==='fpp')switchView();
        if(params.get('panorama')==='1')trip.aerial(true);
        if(params.has('jam')){
          const hour=Number(params.get('jam'))||0;
          Object.assign(climate,makeClimate({minute:[480,740,1050,540,1200][hour]??480,preset:params.get('basah')==='1'?'Usai hujan':hour===3?'Kabut':'Cerah'}));
          syncAtmosphere();
        }
        if(params.get('bersih')==='1'&&!document.body.classList.contains('clean'))get('visibility').click();
      }
      film=studio(world,()=>{input.clear();hideControls.restore();prev=performance.now();syncAtmosphere()},(p,ratio,life)=>{
        if(!player.relocate({x:p.x,z:p.z,yaw:p.heading*Math.PI/180})){notice('Lokasi terhalang.');return}
        // Match the current session without overwriting the saved preference.
        effects.life=life;
        get<HTMLInputElement>('life').checked=life;
        if(!game)play.click();
        if(!player.firstPerson)switchView();
        player.pitch=player.tilt=-p.tilt*Math.PI/180;
        world?.matchView(p,ratio);
        hud();
      });
      for(const id of ['beginFilm','studioMenu']){
        const b=get<HTMLButtonElement>(id);b.disabled=false;
        b.onclick=()=>{if(panel.open)panel.close();trip?.stop();film?.open()};
      }
      const id=new URLSearchParams(location.search).get('sta');
      if(id)film.open(id);
    }
    const slug = new URLSearchParams(location.search).get('lihat');
    const target = comparisons.findIndex((v) => v.slug === slug);
    if (!film?.active && target >= 0 && world.credits === undefined) {
      chooseDirection(target);
      get('streetView').click();
    }
    prev = benchStart = performance.now();
    frameId = requestAnimationFrame(loop);
  } catch (e) {
    fail(
      e instanceof Error && /^(Titik |Karakter )/.test(e.message)
        ? e.message
        : 'Lingkungan 3D gagal dimuat. Periksa jaringan dan dukungan grafis browser.',
    );
    console.error('Gagal menyiapkan 3D', e instanceof Error ? e.stack : '');
  }
}
void start();
