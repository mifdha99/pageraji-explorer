import { Explorer } from './controller';
import { get, inputs } from './input';
import { currentRoad, fromMeters, radius } from './geo';
import { settings, type Quality } from './config';
import { radar } from './radar';
import { toggleAudio, hush, soundStep } from './audio.js';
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
const active = () => game && !panel.open && ready && !document.hidden;
function reset() {
  input.clear();
  player.reset();
  hud();
  notice('Kembali ke titik awal', 1400);
}
function street() {
  const [lat, lon] = fromMeters(player.x, player.z);
  for (const link of document.querySelectorAll<HTMLAnchorElement>('.streetLink')) {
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
const input = inputs(player, active, reset, menu);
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
  const dt = Math.min(0.18, Math.max(0.0001, (now - prev) / 1000));
  prev = now;
  if (!document.hidden && (!panel.open || !game)) {
    if (active()) soundStep(player.step(dt, input.read(dt)));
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
