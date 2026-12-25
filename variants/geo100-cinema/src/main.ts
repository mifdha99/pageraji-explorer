import { Explorer } from './controller';
import { get, inputs } from './input';
import { currentRoad, fromMeters, radius } from './geo';
import { settings, comparisons, type Quality } from './config';
import { radar, places } from './radar';
import { advance } from './climate';
import { atmospherePanel } from './panel';

import type { createWorld } from './world';
const player = new Explorer();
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
  : query.matches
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
  const d = player.distance;
  get('meters').textContent = d.toFixed(1).replace('.', ',') + ' m';
  get('street').textContent = currentRoad(player.x, player.z);
  get('edge').hidden = !player.nearEdge;
  sources();
  drawMap(player, world?.credits !== undefined);
  if (debug.checked && world) {
    const { x, z, y, yaw, speed } = player;
    diagnostic.textContent = [
      fps.toFixed(1) + ' FPS · ' + world.backend,
      quality + ' · ' + view.width + '×' + view.height,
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
  game && !study && !panel.open && !atmosphereDialog.open && !travel.open && ready && !document.hidden;
function reset() {
  input.clear();
  player.reset();
  hud();
  notice('Kembali ke titik awal', 1400);
}
function street() {
  const [lat, lon] = fromMeters(player.x, player.z);
  for (const link of document.querySelectorAll<HTMLAnchorElement>('.nearby')) {
    link.href =
      'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=' +
      lat.toFixed(7) +
      '%2C' +
      lon.toFixed(7) +
      '&heading=' +
      Math.round(((((player.yaw * 180) / Math.PI) % 360) + 360) % 360);
  }
}
const qualityButtons = [...document.querySelectorAll<HTMLButtonElement>('#quality button')];
function syncQuality() {
  qualityButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === quality)));
}
function menu() {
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
  const dpu = ref.slug === 'gp';
  get('original').hidden = dpu;
  get('googleLink').setAttribute('aria-label', dpu ? 'Buka dokumen survei DPU 2025' : 'Buka Juni 2015 di Google Maps');
  const subtitle=document.querySelector('.studyTitle small');
  if (subtitle) subtitle.textContent=dpu ? 'Pageraji · Survei DPU 2025 (fasad)' : 'Pageraji · Juni 2015';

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
  if (dpu) get<HTMLAnchorElement>('googleLink').href='https://drive.google.com/file/d/14S-GLZCGOcI5ie27oNWDeloshmxx9Rov/preview';
  if (study) showStudy(dpu ? false : photo);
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
  original = original && Boolean(ref.embed);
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
  input.clear();
};
get('original').onclick = () => {
  if (navigator.onLine) showStudy(true);
  else notice('Street View memerlukan koneksi internet.');
};
get('local').onclick = () => showStudy(false);
const input = inputs(player, active, reset, menu);
const pov = get<HTMLButtonElement>('pov');
function switchView() {
  if (!active()) return;
  player.switchView();
  pov.setAttribute('aria-pressed', String(player.firstPerson));
  pov.querySelector('span')!.textContent = player.firstPerson ? 'Orang ketiga' : 'Orang pertama';
  notice(player.firstPerson ? 'Kamera orang pertama' : 'Kamera orang ketiga', 1200);
}
pov.onclick = switchView;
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
  if (dialog === travel) largeMap(player, false);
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
places.forEach((place, i) => {
  const el = document.createElement('button');
  el.innerHTML = '<b>' + (i + 1) + '</b>' + place.label;
  el.onclick = () => {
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
get('audio').hidden = true;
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
play.onclick = () => {
  if (!ready) return;
  game = true;
  document.body.dataset.screen = 'game';
  prev = benchStart = performance.now();
  frameCount = 0;
  hud();
};
function fail(s: string) {
  ready = false;
  game = false;
  disposed = true;
  cancelAnimationFrame(frameId);
  document.body.dataset.screen = 'home';
  load.hidden = true;
  play.querySelector('span')!.textContent = 'Coba lagi';
  play.disabled = false;
  play.onclick = () => location.reload();
  notice(s, 0);
}
function loop(now: number) {
  if (disposed || !world) return;
  const rawDt = (now - prev) / 1000;
  const dt = Math.min(0.18, Math.max(0.0001, rawDt));
  prev = now;
  if (!document.hidden && !photo && !travel.open && (!panel.open || !game)) {
    if (!study) {
      advance(Math.min(1, Math.max(0, rawDt)), Date.now());
      syncAtmosphere();
    }
    if (active()) player.step(dt, input.read(dt));
    elapsed += dt;
    if (!world.draw(dt, elapsed)) {
      ready = false;
      notice('Menunggu permukaan peta…', 1200);
    } else ready = true;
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
    get<HTMLButtonElement>('skyButton').disabled = false;
    for (const btn of buttons) btn.disabled = world.credits !== undefined;
    const slug = new URLSearchParams(location.search).get('lihat');
    const target = comparisons.findIndex((v) => v.slug === slug);
    if (target >= 0 && world.credits === undefined) {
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
    console.error('Gagal menyiapkan 3D', e instanceof Error ? e.name : '');
  }
}
void start();
