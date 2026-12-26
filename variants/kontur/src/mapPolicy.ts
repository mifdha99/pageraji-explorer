import { settings } from './config';
export function mapProblem(gl: boolean, cfg = settings.maps, online = true) {
  if (cfg.source === 'reconstruction') return '';
  if (cfg.source !== 'google') return 'Sumber peta tidak dikenali.';
  if (!cfg.key.trim()) return 'Kunci Map Tiles API belum diisi.';
  if (!cfg.surveyed || !Number.isFinite(cfg.altitude))
    return 'Cakupan permukaan atau tinggi survei belum terverifikasi.';
  if (!gl) return 'Google 3D memerlukan WebGL 2.';
  if (!online) return 'Google 3D memerlukan internet.';
  return '';
}
export function mapFailure(code?: number) {
  if (code === 401 || code === 403 || code === 400)
    return 'Akses Google Maps ditolak. Periksa kunci, domain, aktivasi API dan billing.';
  if (code === 429) return 'Kuota Google Maps habis.';
  if (code === 408) return 'Waktu tunggu peta Google habis.';
  return 'Data 3D Google gagal dimuat. Periksa koneksi dan cakupan.';
}
