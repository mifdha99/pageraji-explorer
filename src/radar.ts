import { radius, homes, roads } from './geo';
import type { Explorer } from './controller';
export function radar(canvas: HTMLCanvasElement) {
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
    b.lineWidth = road.width + 2;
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
    c.lineWidth = 2;
    c.setLineDash([5, 5]);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(0, 0, 3.5, 0, Math.PI * 2);
    c.fill();
    c.translate(p.x, p.z);
    c.rotate(p.yaw);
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
  };
}
