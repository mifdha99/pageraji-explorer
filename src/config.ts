import area from './area.json';
export type Quality = 'Rendah' | 'Sedang' | 'Tinggi';
export const settings = {
  location: 'Pageraji',
  region: 'Cilongok, Banyumas',
  center: area.center, // WGS84 [lat, lon]
  radius: 100,
  spawn: { x: 7.55, z: 5, yaw: 0.126 },
  motion: { walk: 1.58, run: 4.5, acceleration: 13, bodyRadius: 0.33, gravity: 9.81 },
  camera: { distance: 4.35, min: 2.1, max: 7.5, pitch: 0.145, height: 1.46 },
  roads: { main: 4.25, west: 2.72 },
  quality: {
    Rendah: { ratio: 0.88, pixels: 680000, detail: 33, shadow: 0 },
    Sedang: { ratio: 1.3, pixels: 1500000, detail: 52, shadow: 1024 },
    Tinggi: { ratio: 1.7, pixels: 2400000, detail: 85, shadow: 2048 },
  },
  maps: {
    source: import.meta.env?.VITE_MAP_SOURCE || 'reconstruction',
    key: import.meta.env?.VITE_MAP_TILES_KEY || '',
    surveyed: import.meta.env?.VITE_SURFACE_VERIFIED === 'true',
    altitude: Number(import.meta.env?.VITE_SURVEY_WGS84_M || NaN),
    timeLimit: 18000,
  },
};
export const assets = (file: string) => (import.meta.env?.BASE_URL || './') + 'assets/' + file;
