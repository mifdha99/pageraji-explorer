// Signed distance to the complete ring, in metres. Covers reflex corners and
// narrow passages which a minimum rectangle would fill. Negative = indoors.
export function footprintDistance(points: number[][], x: number, z: number) {
  let inside = false,
    min = Infinity;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, az] = points[j],
      [bx, bz] = points[i],
      dx = bx - ax,
      dz = bz - az;
    if (az > z !== bz > z && x < ax + ((z - az) * dx) / dz) inside = !inside;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    min = Math.min(min, (x - ax - dx * t) ** 2 + (z - az - dz * t) ** 2);
  }
  return Math.sqrt(min) * (inside ? -1 : 1);
}
export function area2(points: number[][]) {
  return points.reduce((a, [x, z], i) => {
    const [u, v] = points[(i + 1) % points.length];
    return a + x * v - z * u;
  }, 0);
}
// Any extra vertex or loss of at least 4% in the fitted box triggers contour
// geometry. Well aligned rectangles keep the more detailed porch renderer.
export function needsOutline(points: number[][], w: number, d: number) {
  return points.length > 4 || Math.abs(area2(points)) * 0.5 < w * d * 0.96;
}
