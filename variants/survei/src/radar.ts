import limits from './boundary.json';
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
  { label: 'Toko GP', x: mainX(-1.5), z: -1.5, yaw: -0.148 },
  { label: 'Gerbang utara', x: mainX(-449), z: -449, yaw: .076 },
  { label: 'Pagar putih', x: mainX(-40.6), z: -40.6, yaw: .034 },
  { label: 'Talud batu', x: mainX(-188), z: -188, yaw: .123 },
];
export function radar(canvas: HTMLCanvasElement, large = false) {
  const c = canvas.getContext('2d')!,
    W = canvas.width,
    R = radius * 1.138;
  const bg = document.createElement('canvas');
  bg.width = bg.height = large? W : 2048;
  const span=large?R:81;
  const b = bg.getContext('2d')!;
  const k=bg.width;
  b.setTransform(k/(2*R),0,0,k/(2*R),k/2,k/2);
  c.setTransform(W/(2*span),0,0,W/(2*span),W/2,W/2);
  b.fillStyle = '#223d3b';
  b.fillRect(-R, -R, 2 * R, 2 * R);
  for (const { points } of homes) {
    b.beginPath();
    points.forEach(([x, z], j) => (j ? b.lineTo(x, z) : b.moveTo(x, z)));
    b.fillStyle = '#71867c';
    b.fill();
  }
  for (const road of roads) {
    b.lineWidth = road.width + (large ? 2 : .65);
    b.lineJoin = 'round';
    b.lineCap = 'round';
    b.strokeStyle = '#fcf2d9';
    b.beginPath();
    road.path.forEach(([x, z], j) => (j ? b.lineTo(x, z) : b.moveTo(x, z)));
    b.stroke();
  }
  if(large){
    b.save(); b.beginPath();b.arc(0,0,500,0,Math.PI*2); b.clip();
    b.beginPath(); b.arc(0,0,100,0,Math.PI*2);
    b.lineWidth=4;b.strokeStyle='#86e8c3';b.stroke();
    b.beginPath();limits.forEach(([x,z],i)=>i?b.lineTo(x,z):b.moveTo(x,z));
    b.lineWidth=5;b.strokeStyle='#ffbb79';b.setLineDash([15,9]);b.stroke();b.restore();
  }
  return (p: Explorer, plain: boolean) => {
    c.save();
    if(!large)c.translate(-p.x,-p.z);
    c.fillStyle='#152c2d';
    c.fillRect(-R,-R,2*R,2*R);
    if (!plain) c.drawImage(bg, -R, -R, 2 * R, 2 * R);
    else {
      c.fillStyle = '#163130';
      c.fillRect(-R, -R, 2 * R, 2 * R);
    }
    c.save();
    c.beginPath();
    c.arc(0, 0, radius, 0, Math.PI * 2);
    c.strokeStyle = p.nearEdge ? '#ff9e49' : '#d9eeebbd';
    c.lineWidth = large ? 3 : 1.45;
    c.setLineDash(large ? [11, 8] : [18, 12]);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(0, 0, large ? 11 : 2.8, 0, Math.PI * 2);
    c.fill();
    c.translate(p.x, p.z);
    c.rotate(p.lookYaw);
    c.scale(large ? 1.7 : .88, large ? 1.7 : .88);
    c.fillStyle = '#ffbc596e';
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, 44, -2.15, -1.0);
    c.fill();
    c.beginPath();
    c.rotate(p.facing-p.lookYaw);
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
      // Four stops share the junction. Separate labels from their map anchors.
      const offsets: Record<number, [number, number]> = {
        0: [-92, 30], 6: [-72, -60], 7: [26, 72], 8: [92, 0],
        10: [67, -41], 11: [-49, 2],
      };
      places.forEach(({ x, z }, i) => {
        const [dx,dz] = offsets[i] ?? [Math.hypot(x - p.x, z - p.z) < 52 ? 53 : 0, 0];
        const u = x+dx, v = z+dz;
        c.strokeStyle = '#ffbc76';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(x,z);
        c.lineTo(u,v);
        c.stroke();
        c.fillStyle = '#ffbc76';
        c.beginPath();
        c.arc(u, v, 32, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#142824';
        c.fillText(String(i + 1), u, v + 3);
      });
    }
    if(pin && !plain){
      const d=Math.hypot(pin.x-p.x,pin.z-p.z);
      const factor=large?1:Math.min(1,67/Math.max(.01,d));
      c.translate(p.x+(pin.x-p.x)*factor,p.z+(pin.z-p.z)*factor);
      c.rotate(Math.PI/4);
      const r=large?17:6;
      c.fillStyle='#ffd647';
      c.strokeStyle='#352009';
      c.lineWidth=large?5:2;
      c.fillRect(-r,-r,2*r,2*r);c.strokeRect(-r,-r,2*r,2*r);
    }
    c.restore();
  };
}

let pin:{x:number,z:number}|null=null;
export function markPoint(x?:number,y?:number){
  if(x===undefined||y===undefined){pin=null;return true;}
  const scale=radius*2*1.138;
  const target={x:(x-.5)*scale,z:(y-.5)*scale};
  if(Math.hypot(target.x,target.z)>radius)return false;
  pin=target;
  return true;
}
// Only display the distance to a marked place on the minimap.
export function distanceLabel(p: Explorer) {
  if(!pin)return '';
  const d=Math.round(Math.hypot(pin.x-p.x,pin.z-p.z));
  return d<=4?'◆ Sampai':'◆ '+d+' m';
}
