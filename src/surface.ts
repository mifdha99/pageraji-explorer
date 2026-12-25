import relief from './relief.json';
// Smooth DSM samples are resampled once. Physics and geometry then use the
// very same two triangles per cell, including points on the diagonal.
export const pitchM = 4,
  extent = 672;
const { cm, half, step } = relief,
  stride = 2 * half + 1;
const side = (2 * extent) / pitchM + 1,
  data = new Float32Array(side * side);
function interp(a: number, b: number, c: number, d: number, t: number) {
  const m = (c - a) * 0.5,
    n = (d - b) * 0.5;
  return b + t * (m + t * (3 * (c - b) - 2 * m - n + t * (m + n + 2 * (b - c))));
}
function line(idx: number, t: number) {
  return interp(cm[idx - 1], cm[idx], cm[idx + 1], cm[idx + 2], t);
}
for (let j = 0; j < side; j++)
  for (let i = 0; i < side; i++) {
    const u = (i * pitchM - extent) / step + half,
      v = (j * pitchM - extent) / step + half;
    const a = Math.floor(u),
      b = Math.floor(v),
      dx = u - a,
      k = a + b * stride;
    data[i + side * j] =
      interp(line(k - stride, dx), line(k, dx), line(k + stride, dx), line(k + 2 * stride, dx), v - b) * 0.01;
  }
export function height(x: number, z: number) {
  const u = Math.min(side - 1, Math.max(0, (x + extent) / pitchM)),
    v = Math.min(side - 1, Math.max(0, (z + extent) / pitchM));
  const i = Math.min(side - 2, Math.floor(u)),
    j = Math.min(side - 2, Math.floor(v)),
    s = u - i,
    t = v - j;
  const k = i + j * side;
  return s + t <= 1
    ? data[k] * (1 - s - t) + data[k + 1] * s + data[k + side] * t
    : data[k + side + 1] * (s + t - 1) + data[k + 1] * (1 - t) + data[k + side] * (1 - s);
}
export function slopeAt(x: number, z: number) {
  return { x: (height(x + 1, z) - height(x - 1, z)) * 0.5, z: (height(x, z + 1) - height(x, z - 1)) * 0.5 };
}
