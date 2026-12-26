// All readings are simulation parameters, independent of local weather services.
export const skies = {
  Cerah: [8, 0, 0, 17, 0],
  Terik: [0, 0, 0, 7, 0],
  Berawan: [49, 0, 8, 32, 0],
  Mendung: [91, 0, 19, 39, 0],
  Kabut: [68, 0, 94, 6, 14],
  Berangin: [34, 0, 4, 95, 0],
  Gerimis: [76, 19, 22, 23, 44],
  Hujan: [88, 55, 30, 43, 78],
  'Hujan deras': [100, 92, 57, 56, 100],
  Badai: [100, 100, 68, 94, 100],
  'Hujan panas': [16, 33, 10, 18, 61],
  'Usai hujan': [38, 0, 12, 16, 96],
} as const;
export type Sky = keyof typeof skies;
export const times = { Fajar: 330, Pagi: 450, Siang: 735, Sore: 990, Senja: 1060, Malam: 1200 };
export const clock = (m: number) =>
  [Math.floor(m / 60), Math.floor(m % 60)].map((n) => String(n).padStart(2, '0')).join('.');
const bound = (n: number, max: number) => (Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : 0);
export const storageKey = 'langkah-atmosfer-1';
export function makeClimate(raw: any = {}) {
  const preset: Sky = Object.hasOwn(skies, raw?.preset) ? raw.preset : 'Cerah';
  const values = skies[preset].map((v, i) => Math.round(bound(raw?.values?.[i] ?? v, 100)));
  return {
    minute: bound(raw?.minute ?? 555, 1439),
    cycle: [-1, 0, 10, 30, 60].includes(raw?.cycle) ? Number(raw.cycle) : 0,
    preset,
    values,
  };
}
function read() {
  try {
    return makeClimate(JSON.parse(localStorage.getItem(storageKey) || '{}'));
  } catch {
    return makeClimate();
  }
}
export const climate = read();
export function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(climate));
  } catch {}
}
export function advance(dt: number, now: number, s = climate) {
  if (s.cycle === -1) s.minute = (Math.floor(now / 60000) + 420) % 1440;
  else if (s.cycle > 0) s.minute = (s.minute + (dt * 24) / s.cycle) % 1440;
}
export function describe(s = climate) {
  const minute = Math.floor(s.minute);
  const [cloud, rain, fog, wind, wet] = s.values.map((v) => v / 100);
  const a = ((minute - 360) * Math.PI) / 720,
    altitude = Math.sin(a);
  const smooth = (x: number) => {
    const k = bound(x, 1);
    return k * k * (3 - 2 * k);
  };
  const day = smooth((altitude + 0.22) / 0.46);
  const gold = Math.exp(-(((altitude - 0.055) / 0.28) ** 2)) * (1 - cloud * 0.85);
  const night = 1 - smooth((altitude + 0.2) / 0.23);
  const sun = Math.max(0, 1 - cloud * 0.97 - fog * 0.57);
  const water = Math.max(wet, rain * 0.88);
  const heat = s.preset === 'Terik' ? 1.22 : 1;
  return {
    key: [minute, s.preset, ...s.values].join('-'),
    minute,
    a,
    altitude,
    day,
    gold,
    night,
    sun,
    heat,
    cloud,
    rain,
    fog,
    wind,
    water,
    storm: s.preset === 'Badai' && rain > 0,
  };
}
