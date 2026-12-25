import { settings, comparisons } from './config';
import { radius, homes, roads, mainX } from './geo';
import type { Explorer } from './controller';
export const places = [
  { label: 'Simpang awal', ...settings.spawn },
  { label: 'Jalur utara', x: mainX(-248), z: -248, yaw: 0.133 },
  { label: 'Jalur timur', x: 386.802, z: -124.461, yaw: 0.078 },
  { label: 'Jalur selatan', x: mainX(485), z: 485, yaw: Math.PI - 0.149 },
  { label: 'Jalur barat', x: -192.391, z: -20.327, yaw: Math.PI + 0.2 },
  { label: 'Barat laut', x: -316.401, z: -305.214, yaw: -1.46 },
  ...[comparisons[1], comparisons[3]].map(({ label, junction, heading }) => ({
    label,
    ...junction,
    yaw: (heading * Math.PI) / 180,
  })),
];
export function radar(canvas: HTMLCanvasElement, large = false) {
  const c = canvas.getContext('2d')!,
    W = canvas.width,
    R = radius * 1.138;
  const bg = document.createElement('canvas');
  bg.width = bg.height = W;
  const b = bg.getContext('2d')!;
  for (const ctx of [b, c]) ctx.setTransform(W / (2 * R), 0, 0, W / (2 * R), W / 2, W / 2);
  b.fillStyle = '#223d3b';
  b.fillRect(-R, -R, 2 * R, 2 * R);
  for (const { points } of homes) {
    b.beginPath();
    points.forEach(([x, z], j) => (j ? b.lineTo(x, z) : b.moveTo(x, z)));
    b.fillStyle = '#71867c';
    b.fill();
  }
  for (const road of roads) {
    b.lineWidth = road.width + (large ? 2 : 6.4);
    b.lineJoin = 'round';
    b.lineCap = 'round';
    b.strokeStyle = '#fcf2d9';
    b.beginPath();
    road.path.forEach(([x, z], j) => (j ? b.lineTo(x, z) : b.moveTo(x, z)));
    b.stroke();
  }
  return (p: Explorer, plain: boolean) => {
    if (!plain) c.drawImage(bg, -R, -R, 2 * R, 2 * R);
    else {
      c.fillStyle = '#163130';
      c.fillRect(-R, -R, 2 * R, 2 * R);
    }
    c.save();
    c.beginPath();
    c.arc(0, 0, radius, 0, Math.PI * 2);
    c.strokeStyle = p.nearEdge ? '#ff9e49' : '#d9eeebbd';
    c.lineWidth = large ? 3 : 6;
    c.setLineDash(large ? [11, 8] : [18, 12]);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(0, 0, 11, 0, Math.PI * 2);
    c.fill();
    c.translate(p.x, p.z);
    c.rotate(p.yaw);
    c.scale(large ? 1.7 : 3.35, large ? 1.7 : 3.35);
    c.fillStyle = '#ffbc596e';
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, 44, -2.15, -1.0);
    c.fill();
    c.beginPath();
    c.moveTo(0, -15);
    c.lineTo(11, 11);
    c.lineTo(0, 6);
    c.lineTo(-11, 11);
    c.closePath();
    c.strokeStyle = 'white';
    c.lineJoin = 'round';
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = '#ff782d';
    c.fill();
    c.restore();
    if (large) {
      c.font = 'bold 46px sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      places.forEach(({ x, z }, i) => {
        const u = Math.hypot(x - p.x, z - p.z) < 52 ? x + 49 : x;
        c.fillStyle = '#ffbc76';
        c.beginPath();
        c.arc(u, z, 32, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#142824';
        c.fillText(String(i + 1), u, z + 3);
      });
    }
  };
}
