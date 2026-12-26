import { get } from './input';
import { skies, times, clock, climate, advance, persist, makeClimate, type Sky } from './climate';
const sun =
  '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>';
const cloud = '<path d="M5 16a4 4 0 0 1 0-8 6 6 0 0 1 11-1 4.5 4.5 0 1 1 2 9Z"/>';
const rain = '<path d="m8 19-1 2m6-2-1 2m6-2-1 2"/>';
const moon = '<path d="M21 14a9.35 9.35 0 1 1-11-11 8 8 0 0 0 11 11Z"/>';
const sunCloud =
  '<g transform="translate(6,-2) scale(.72)">' +
  sun +
  '</g><g transform="translate(1,7) scale(.76)" fill="#213632">' +
  cloud +
  '</g>';
const icons: Record<Sky, string> = {
  Cerah: sun,
  Terik: sun + '<circle cx="12" cy="12" r="2.3" fill="currentColor"/>',
  Berawan: sunCloud,
  Mendung: cloud,
  Kabut: '<path d="M4 6h15M1 10h15m4 0h2M5 14h16M3 18h10m4 0h2"/>',
  Berangin: '<path d="M2 8h10a3 3 0 1 0-3-3M4 12h15a3 3 0 1 0-3-3M2 16h11a3 3 0 1 1-3 3"/>',
  Gerimis: cloud + '<path d="M9 20v.2m6 0v.2"/>',
  Hujan: cloud + rain,
  'Hujan deras': cloud + '<path d="m7 18-2 4m7-4-2 4m7-4-2 4m6-4-2 4"/>',
  Badai: cloud + '<path d="M14 11 8 18h5l-2 5 7-8h-5z" fill="currentColor"/>',
  'Hujan panas': sunCloud + rain,
  'Usai hujan': '<path d="M12 2Q5 11 5 14a7 7 0 0 0 14 0q0-3-7-12M8 14q0 3 3 3"/>',
};
function glyph(content: string) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + content + '</svg>';
}
function choice(box: string, label: string, icon: string, action: () => void) {
  const button = document.createElement('button');
  button.innerHTML = icon + label;
  button.onclick = action;
  get(box).appendChild(button);
  return button;
}
export function atmospherePanel() {
  const hour = get<HTMLInputElement>('minute'),
    cycle = get<HTMLSelectElement>('cycle');
  const timeControls = Object.entries(times).map(([title, minute]) =>
    choice('times', title, '', () => setTime(minute)),
  );
  const weatherControls = (Object.keys(skies) as Sky[]).map((name) =>
    choice('skies', name, glyph(icons[name]), () => {
      climate.preset = name;
      climate.values = [...skies[name]];
      change();
    }),
  );
  const parameters = ['Tutupan awan', 'Hujan', 'Kabut', 'Angin', 'Aspal basah'].map((name, i) => {
    const id = 'parameter' + i;
    get('intensity').insertAdjacentHTML(
      'beforeend',
      '<label class="row" for="' +
        id +
        '">' +
        name +
        '<output id="' +
        id +
        'Out"></output></label><input id="' +
        id +
        '" type="range" min="0" max="100" step="1"/>',
    );
    const control = get<HTMLInputElement>(id);
    control.oninput = () => {
      climate.values[i] = +control.value;
      change();
    };
    return control;
  });
  let last = '';
  function setTime(minute: number) {
    climate.minute = minute;
    climate.cycle = 0;
    change();
  }
  function change() {
    persist();
    sync();
  }
  function sync() {
    const { minute, values, preset } = climate;
    const stamp = clock(minute) + preset + values.join('-') + climate.cycle;
    if (stamp === last) return;
    last = stamp;
    const dark = minute < 335 || minute >= 1080;
    get('skyGlyph').innerHTML = glyph(dark && values[1] < 8 ? moon : icons[preset]);
    get('quickHour').textContent = clock(minute);
    const custom = values.some((v, i) => v !== skies[preset][i]);
    get('skyLabel').textContent = custom ? 'Kustom' : preset;
    get('skyButton').title = 'Waktu & cuaca · ' + clock(minute) + ' · ' + get('skyLabel').textContent;
    get('hour').textContent = clock(minute);
    hour.value = String(Math.floor(minute));
    cycle.value = String(climate.cycle);
    timeControls.forEach((el, i) =>
      el.setAttribute('aria-pressed', String(Object.values(times)[i] === Math.floor(minute))),
    );
    weatherControls.forEach((el) =>
      el.setAttribute('aria-pressed', String(!custom && el.textContent === preset)),
    );
    parameters.forEach((p, i) => {
      p.value = String(values[i]);
      get(p.id + 'Out').textContent = values[i] + '%';
    });
  }
  cycle.onchange = () => {
    climate.cycle = +cycle.value;
    advance(0, Date.now());
    change();
  };
  hour.oninput = () => setTime(+hour.value);
  get('defaultSky').onclick = () => {
    Object.assign(climate, makeClimate());
    change();
  };
  get('doneSky').onclick = () => get<HTMLDialogElement>('skyPanel').close();
  advance(0, Date.now());
  sync();
  return sync;
}
