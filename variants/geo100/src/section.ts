import area from './area.json';
import outer from './outer.json';
const street = outer.main,
  west = area.west;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const mainX = (z: number) => {
  const i =
    z >= street.at(-1)![1]
      ? street.length - 1
      : Math.max(
          1,
          street.findIndex((p) => p[1] > z),
        );
  const a = street[i - 1],
    b = street[i];
  return lerp(a[0], b[0], (z - a[1]) / (b[1] - a[1]));
};
export const westZ = (x: number) =>
  lerp(west[0][1], west[1][1], (x - west[0][0]) / (west[1][0] - west[0][0]));

// Cross-sections are design estimates tied to OSM axes. Negative values
// excavate open swales. Keep both roadway crowns at the DSM level.
const ramp = (value: number, a: number, b: number) => Math.max(0, Math.min(1, (value - a) / (b - a)));
const notch = (d: number, center: number, w: number) => ramp(Math.abs(d - center), w, 0.11);
export function grading(x: number, z: number) {
  const m = mainX(z) - x,
    l = westZ(x) - z;
  const yard = 0; // 2025 STA 1+200 shows open ground-level shop forecourt. No 2015 raised platform at GP.
  const gutter = 0.3 * notch(l, 2.37, 0.57) * ramp(x, -21, -13) * ramp(m, 2.33, 2.95);
  const ditch =
    0.215 * notch(m, 2.67, 0.45) * ramp(z, -29, -23) * ramp(z, 13, 9) * ramp(Math.abs(l), 1.94, 2.47);
  return yard - Math.max(gutter, ditch);
}
