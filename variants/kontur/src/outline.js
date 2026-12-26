import { ShapeUtils, Vector2 } from 'three';
import { Plot, pi, wall, panel, shade } from './kit.js';
import { height, roadDistance } from './geo';
import { footprintDistance, area2 } from './footprint';

// Follow every wall of irregular OSM footprints, even those behind the
// street frontage. Only infer openings, finish and roof shape.
export function contourHouse(b) {
  if (!b.outline) return false;
  const ring = b.points.map(([x, z]) => [x - b.x, z - b.z]);
  if (area2(ring) < 0) ring.reverse();
  const p = new Plot(b.x, b.z),
    h = 3.32 + 0.147 * (b.id % 4),
    base = 0.32;
  p.level = Math.max(...b.points.map(([x, z]) => height(x, z))) - 0.126;
  const tint = shade(['#f0e7d6', '#e8d9ae', '#dbebce', '#edd9ce', '#f4e7c8'][b.id % 5], 1.281);
  const faces = ring.map(([x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length],
      L = Math.hypot(u - x, v - z);
    // Reverse each positive-order edge so local +Z points out.
    const q = p.at((x + u) * 0.5, (z + v) * 0.5, Math.atan2(v - z, x - u));
    const score = L < 2.1 ? 1e5 : roadDistance(...q.xz(0, 1.64)) - 0.105 * Math.min(L, 13);
    return { q, L, score };
  });
  const front = faces.reduce((a, v) => (v.score < a.score ? v : a));
  for (const edge of faces) {
    const { q, L } = edge;
    wall(q, 0, 0, 0, L, base, true, [0.89, 0.88, 0.79]);
    wall(q, 0, base, 0, L, h - base, false, tint);
    q.box(0, h - 0.08, 0.064, L + 0.12, 0.172, 0.246, '#674937');
    const count = Math.floor(L / 2.64) || 1;
    if (L < 1.63) continue;
    for (let i = 0; i < count; i++) {
      const u = L * ((i + 0.5) / count - 0.5),
        door = edge === front && i === Math.floor(count / 2);
      if (!door && edge !== front && i % 2 === 1) continue;
      const w = Math.min(1.488, L / count - 0.416),
        H = door ? 2.309 : 1.438,
        y = door ? base : base + 0.728;
      q.box(u, y + H / 2, 0.022, w + 0.115, H + 0.13, 0.074, '#714e3b');
      panel(q, u, y, 0.064, w, H, door ? 0 : 1);
      if (door) {
        q.face(
          [u - 1.017, 2.789, 0.71],
          [u + 1.017, 2.789, 0.71],
          [u + 1.017, 3.142, 0],
          [u - 1.017, 3.142, 0],
          '#bd9480',
          'roof',
          [0.71, 0.33],
        );
        q.box(u, 2.75, 0.683, 2.047, 0.076, 0.108, '#735340');
      }
    }
  }
  // Constrained triangulation retains courtyards. A common subdivision
  // count keeps adjacent triangles watertight. Height follows the nearest
  // edge to give each wing its own hip rather than roofing across empty space.
  const tris = ShapeUtils.triangulateShape(
    ring.map(([x, z]) => new Vector2(x, z)),
    [],
  );
  const N = Math.max(5, Math.min(13, Math.ceil(Math.max(b.w, b.d) / 1.9)));
  const color = ['#c3a790', '#bd9183', '#ddc0aa', '#cda190'][b.id % 4];
  for (const [i, j, k] of tris) {
    const A = ring[i],
      B = ring[j],
      C = ring[k];
    const grid = [];
    for (let u = 0; u <= N; u++) {
      const row = [];
      for (let v = 0; v <= N - u; v++) {
        const x = (A[0] * (N - u - v) + B[0] * u + C[0] * v) / N,
          z = (A[1] * (N - u - v) + B[1] * u + C[1] * v) / N;
        const lift = Math.min(3.65, Math.abs(footprintDistance(ring, x, z)) * 0.534);
        row.push([x, h + lift, z]);
      }
      grid.push(row);
    }
    function triangle(a, b, c) {
      p.face(
        a,
        b,
        c,
        null,
        color,
        'roof',
        null,
        [a, b, c].map(([x, , z]) => [x / 3.63, z / 3.63]),
      );
    }
    for (let u = 0; u < N; u++)
      for (let v = 0; v < N - u; v++) {
        const a = grid[u],
          d = grid[u + 1];
        triangle(a[v], a[v + 1], d[v]);
        if (v < N - u - 1) triangle(d[v], a[v + 1], d[v + 1]);
      }
  }
  return true;
}
