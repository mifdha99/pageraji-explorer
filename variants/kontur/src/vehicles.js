import {parked} from './asia.js';
import { Plot, shade, cos, sin, tau, pi } from './kit.js';
import { mainX, westZ } from './geo';
const rubber = '#191a1c',
  alloy = '#a6a9aa',
  steel = '#525657',
  lamp = '#f5efc6',
  seat = '#303033';
function bike(x, z, yaw, paint, helmet = false) {
  const p = new Plot(x, z, yaw);
  const tube = (a, b, r, col = steel, n = 6) => p.rod(a, b, r, r, col, n, 'vehicle');
  const box = (x, y, z, w, h, d, c) => p.box(x, y, z, w, h, d, c, 'vehicle');
  p.block(0, 0, 1.925, 0.55, 1.24);
  p.ao(0, 0, 2.82, 1.31, 0.049);
  if(parked(p,helmet))return;
  // Cross-sections lofted from rear to front. Upward highlights break up the curved surfaces.
  function shell(sections, color, n = 12) {
    let prev;
    for (const [x, y, h, d, z = 0] of sections) {
      const ring = Array.from({ length: n }, (_, k) => [
        x,
        y + h * cos((k * tau) / n),
        z + d * sin((k * tau) / n),
      ]);
      if (prev)
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          const a = shade(color, 0.79 + 0.32 * cos((i * tau) / n)),
            b = shade(color, 0.79 + 0.32 * cos((j * tau) / n));
          p.face(prev[i], prev[j], ring[j], ring[i], [a, b, b, a], 'vehicle');
        }
      prev = ring;
    }
  }
  function rim(x, r, depth, thick, tint, n = 22) {
    for (let i = 0; i < n; i++) {
      const a = (tau * i) / n,
        b = (tau * (i + 1)) / n;
      for (const sign of [-1, 1]) {
        const point = (u, k, v) => [x + cos(u) * k, 0.328 + sin(u) * k, sign * v];
        p.face(
          point(a, r - thick, depth * 0.82),
          point(b, r - thick, depth * 0.82),
          point(b, r, depth),
          point(a, r, depth),
          tint,
          'vehicle',
        );
        p.face(
          point(a, r, depth),
          point(b, r, depth),
          point(b, r + thick * 0.31, 0),
          point(a, r + thick * 0.31, 0),
          tint,
          'vehicle',
        );
      }
    }
  }
  for (const u of [-0.624, 0.624]) {
    p.ao(u, 0, 0.42, 0.31, 0.05);
    rim(u, 0.269, 0.057, 0.069, rubber);
    rim(u, 0.21, 0.039, 0.019, alloy);
    tube([u, 0.328, -0.084], [u, 0.328, 0.084], 0.056, steel, 10);
    for (let i = 0; i < 10; i++) {
      const a = (i * tau) / 10;
      tube([u, 0.328, 0], [u + 0.205 * cos(a), 0.328 + 0.205 * sin(a), 0], 0.01, alloy, 4);
    }
    for (const d of [-1, 1]) {
      box(u, 0.329, d * 0.087, 0.035, 0.038, 0.016, alloy);
      if (u > 0) tube([u, 0.33, d * 0.078], [0.442, 0.846, d * 0.079], 0.027, alloy);
      else {
        tube([u, 0.33, d * 0.082], [-0.42, 0.664, d * 0.113], 0.031, '#814536');
        tube([u, 0.33, d * 0.086], [-0.089, 0.319, d * 0.091], 0.039, steel);
      }
    }
  }
  shell(
    [
      [-0.93, 0.757, 0, 0],
      [-0.772, 0.718, 0.079, 0.126],
      [-0.433, 0.618, 0.15, 0.183],
      [-0.173, 0.553, 0.176, 0.175],
      [0.073, 0.417, 0.045, 0.117],
      [0.143, 0.368, 0, 0],
    ],
    paint,
  );
  shell(
    [
      [-0.89, 0.817, 0, 0],
      [-0.784, 0.811, 0.05, 0.132],
      [-0.54, 0.806, 0.074, 0.174],
      [-0.279, 0.763, 0.071, 0.178],
      [-0.098, 0.746, 0.05, 0.116],
      [-0.051, 0.734, 0, 0],
    ],
    seat,
  );
  shell(
    [
      [-0.92, 0.72, 0, 0],
      [-0.905, 0.734, 0.045, 0.119],
      [-0.783, 0.725, 0.043, 0.112],
    ],
    '#bd1d1a',
    8,
  );
  shell(
    [
      [-0.151, 0.413, 0, 0],
      [0.047, 0.383, 0.084, 0.148],
      [0.289, 0.4, 0.084, 0.14],
      [0.389, 0.482, 0.12, 0.16],
      [0.469, 0.671, 0.19, 0.194],
      [0.55, 0.815, 0.111, 0.146],
      [0.595, 0.846, 0, 0],
    ],
    paint,
  );
  shell(
    [
      [0.334, 0.516, 0, 0],
      [0.446, 0.584, 0.054, 0.096],
      [0.67, 0.618, 0.049, 0.085],
      [0.831, 0.573, 0, 0],
    ],
    paint,
    8,
  );
  shell(
    [
      [0.302, 0.982, 0, 0],
      [0.413, 1.014, 0.115, 0.188],
      [0.598, 1.019, 0.116, 0.197],
      [0.664, 1.01, 0, 0],
    ],
    paint,
    10,
  );
  shell(
    [
      [0.58, 1.031, 0.086, 0.135],
      [0.642, 1.023, 0.073, 0.123],
      [0.674, 1.022, 0, 0],
    ],
    lamp,
    10,
  );
  tube([0.373, 0.487, 0], [0.437, 1.009, 0], 0.055, rubber);
  tube([0.482, 1, 0], [0.342, 0.983, -0.384], 0.025, rubber);
  tube([0.482, 1, 0], [0.342, 0.983, 0.384], 0.025, rubber);
  tube([-0.205, 0.389, -0.144], [-0.205, 0.389, 0.144], 0.121, steel, 12);
  box(-0.222, 0.326, 0, 0.33, 0.147, 0.289, rubber);
  tube([-0.84, 0.349, 0.153], [-0.123, 0.254, 0.153], 0.061, steel, 12);
  tube([-0.802, 0.352, 0.185], [-0.276, 0.285, 0.185], 0.048, alloy, 9);
  tube([-0.19, 0.37, -0.125], [-0.339, 0.034, -0.314], 0.018, steel);
  box(-0.844, 0.557, 0, 0.036, 0.146, 0.245, rubber);
  box(0.62, 0.828, 0, 0.043, 0.097, 0.275, rubber);
  for (const sign of [-1, 1]) {
    const q = sign * 0.182;
    tube([0.426, 1.052, q], [0.417, 1.261, q * 1.83], 0.009, steel);
    shell(
      [
        [0.38, 1.27, 0, 0, q * 1.85],
        [0.397, 1.27, 0.052, 0.087, q * 1.85],
        [0.441, 1.27, 0.043, 0.076, q * 1.85],
        [0.451, 1.27, 0, 0, q * 1.85],
      ],
      rubber,
      8,
    );
    tube([0.52, 1.01, q], [0.577, 1.01, q], 0.038, '#db932e');
    tube([-0.682, 0.699, q * 0.76], [-0.23, 0.615, q * 1.02], 0.012, '#c8c6b6', 4);
    tube([-0.166, 0.319, 0], [-0.166, 0.319, q * 1.35], 0.019, rubber, 5);
  }
  if (helmet) {
    shell(
      [
        [-0.71, 0.986, 0, 0],
        [-0.65, 0.997, 0.107, 0.118],
        [-0.522, 1.021, 0.156, 0.16],
        [-0.394, 1, 0.13, 0.125],
        [-0.352, 1, 0.084, 0.069],
        [-0.341, 0.953, 0, 0],
      ],
      '#dcdfd7',
    );
    shell(
      [
        [-0.476, 1.015, 0.063, 0.163],
        [-0.383, 1.021, 0.081, 0.142],
        [-0.323, 1.015, 0.053, 0.074],
        [-0.32, 1.019, 0, 0],
      ],
      '#33434e',
    );
  }
}
export function vehicles() {
  // A still parked bike on the planted edge. Centre of the road stays clear.
  // Parked silhouette beside the porch in the survey. Keep a path to
  // the steps and avoid extending any collider into the lane.
  bike(5.64,-8.94,.134,'#493b38');
  bike(-8.12, westZ(-8.12) + 1.118, -0.173, '#394857', true);
  bike(mainX(-124) + 4.8, -124, pi * 0.48, '#853326');
  bike(mainX(39) - 2.72, 39, -pi * 0.62, '#283333', true);
  bike(-34.6, westZ(-34.6) + 1.91, -0.58, '#873836');
}
