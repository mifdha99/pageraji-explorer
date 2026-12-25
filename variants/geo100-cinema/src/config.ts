import area from './area.json';
export type Quality = 'Rendah' | 'Sedang' | 'Tinggi';
export const settings = {
  location: 'Pageraji',
  region: 'Cilongok, Banyumas',
  center: area.center, // WGS84 [lat, lon]
  radius: 100,
  // Start on the west footway. The default boom ends above the OSM junction.
  spawn: { x: 4.25, z: -3.184, yaw: Math.atan2(-111.79, 19.354) },
  reference: {
    camera: [-7.4009208, 109.1587538],
    junction: { x: 8.39, z: -3.59 },
    heading: 262.37,
    tilt: -5.47,
    pano: '5nDp1aewhBZoSSCHmh_nHQ',
    embed:
      'https://www.google.com/maps/embed?pb=!4v1798145077432!6m8!1m7!1s5nDp1aewhBZoSSCHmh_nHQ!2m2!1d-7.400920849163215!2d109.1587538495102!3f262.37!4f-5.469999999999999!5f0.7820865974627469',
  },
  motion: { walk: 1.58, run: 4.5, acceleration: 13, bodyRadius: 0.33, gravity: 9.81 },
  camera: { distance: 4.05, min: 2.1, max: 7.5, pitch: 0.105, height: 1.34, eye: 1.635 },
  roads: { main: 4.5, west: 2.48 },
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
// Official share embeds stay isolated. Model cameras use an independently
// registered point on the OSM road, never a position sampled from imagery.
export const comparisons = [
  { ...settings.reference, slug: 'gang', label: 'Gang barat' },
  { ...settings.reference, slug: 'gp', label: 'Toko GP · 2025', junction: { x: 8.9, z: -3.1 }, heading: 319.5, tilt: -2.5, pano: '', embed: '' },
  {
    ...settings.reference,
    slug: 'sudut',
    label: 'Rumah sudut',
    heading: 313.1233360172982,
    tilt: -4.4409875186020855,
    embed:
      'https://www.google.com/maps/embed?pb=!4v1798181816281!6m8!1m7!1s5nDp1aewhBZoSSCHmh_nHQ!2m2!1d-7.400920849163215!2d109.1587538495102!3f313.1233360172982!4f-4.4409875186020855!5f0.7820865974627469',
  },
  {
    ...settings.reference,
    slug: 'utama',
    label: 'Jalan utama',
    heading: 3.0238860644386136,
    tilt: -5.004141181572805,
    embed:
      'https://www.google.com/maps/embed?pb=!4v1798181864943!6m8!1m7!1s5nDp1aewhBZoSSCHmh_nHQ!2m2!1d-7.400920849163215!2d109.1587538495102!3f3.0238860644386136!4f-5.004141181572805!5f0.7820865974627469',
  },
  {
    slug: 'merah',
    label: 'Rumah merah',
    pano: 'wL8hdFqRnHeiSLZ6k9eO6A',
    camera: [-7.4012062, 109.1587124],
    junction: { x: 4.2, z: 30.7 },
    heading: 109.15036259830494,
    tilt: 4.226172683309969,
    embed:
      'https://www.google.com/maps/embed?pb=!4v1798181794574!6m8!1m7!1swL8hdFqRnHeiSLZ6k9eO6A!2m2!1d-7.401206177867987!2d109.158712388101!3f109.15036259830494!4f4.226172683309969!5f0.7820865974627469',
  },
];
export const assets = (file: string) => '../assets/' + file;
