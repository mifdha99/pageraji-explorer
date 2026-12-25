import area from './area.json';
export type Quality = 'Rendah' | 'Sedang' | 'Tinggi';
export const settings = {
  location: 'Pageraji',
  region: 'Cilongok, Banyumas',
  center: area.center, // WGS84 [lat, lon]
  radius: 500,
  // Start on the west footway. The default boom ends above the OSM junction.
  spawn: { x: 4.25, z: -3.184, yaw: Math.atan2(-111.79, 19.354) },
  reference: {
    camera: [-7.4009208, 109.1587538],
    junction: { x: 7.55, z: -3.68 },
    heading: 262.37,
    tilt: -5.47,
    pano: '5nDp1aewhBZoSSCHmh_nHQ',
    embed:
      'https://www.google.com/maps/embed?pb=!4v1798145077432!6m8!1m7!1s5nDp1aewhBZoSSCHmh_nHQ!2m2!1d-7.400920849163215!2d109.1587538495102!3f262.37!4f-5.469999999999999!5f0.7820865974627469',
  },
  motion: { walk: 1.58, run: 4.5, acceleration: 13, bodyRadius: 0.33, gravity: 9.81 },
  camera: { distance: 4.05, min: 2.1, max: 7.5, pitch: 0.105, height: 1.34, eye: 1.635 },
  roads: { main: 4.25, west: 2.78 },
  quality: {
    Rendah: { ratio: 0.88, pixels: 680000, detail: 33, shadow: 768 },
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
