import { settings } from './config';
import {
  clamp,
  colliders,
  dist,
  foliageLimit,
  groundY,
  height,
  legal,
  obstacle,
  radius,
  roadDistance,
} from './geo';

export type Input = { right: number; forward: number; run: boolean };
export const rest = (): Input => ({ right: 0, forward: 0, run: false });
const { motion, camera, spawn } = settings;
const approach = (a: number, b: number, k: number, dt: number) =>
  Math.abs(b - a) < 1e-5 ? b : b + (a - b) * Math.exp(-k * dt);
const angle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
export class Explorer {
  x = spawn.x;
  z = spawn.z;
  y = groundY(this.x, this.z);
  facing = spawn.yaw;
  yaw = spawn.yaw;
  pitch = camera.pitch;
  zoom = camera.distance;
  boom = camera.distance;
  view = spawn.yaw;
  tilt = camera.pitch;
  speed = 0;
  vx = 0;
  vz = 0;
  vy = 0;
  active = false;
  firstPerson = false;
  switchView() {
    this.firstPerson = !this.firstPerson;
    const pitch = clamp(this.pitch, this.firstPerson ? -1.15 : -0.19, this.firstPerson ? 1.25 : 0.92);
    this.pitch = this.tilt = pitch;
  }
  eyePose(phase: number, strength: number) {
    const a = this.yaw,
      side = 0.018 * strength * Math.sin(phase);
    const x = this.x + side * Math.cos(a),
      z = this.z + side * Math.sin(a);
    const y = this.y + camera.eye - 0.017 * strength * Math.cos(phase * 2);
    return { x, y, z, tx: x + Math.sin(a), ty: y - Math.tan(this.pitch), tz: z - Math.cos(a) };
  }
  recoveries = 0;
  last = [this.x, this.z];
  get distance() {
    return dist(this.x, this.z);
  }
  get nearEdge() {
    return this.distance > radius - 6;
  }
  ready() {
    if (
      !colliders.length ||
      this.distance > radius ||
      roadDistance(this.x, this.z) > -0.38 ||
      obstacle(this.x, this.z, 0.5) ||
      !Number.isFinite(this.y)
    )
      throw new Error('Titik awal atau permukaan jalan belum aman.');
    this.active = true;
  }
  reset() {
    const active = this.active,
      recoveries = this.recoveries;
    Object.assign(this, new Explorer(), { active, recoveries, firstPerson: this.firstPerson });
  }
  relocate({ x, z, yaw }: { x: number; z: number; yaw: number }) {
    if (!this.active || dist(x, z) > radius || roadDistance(x, z) > -0.38 || obstacle(x, z, 0.45))
      return false;
    this.reset();
    this.x = x;
    this.z = z;
    this.y = groundY(x, z);
    this.yaw = this.view = this.facing = yaw;
    this.last = [x, z];
    return true;
  }
  private recover() {
    const [x, z] = this.last;
    this.reset();
    if (Number.isFinite(x + z) && dist(x, z) <= radius && !obstacle(x, z)) {
      this.x = x;
      this.z = z;
      this.y = groundY(x, z);
    }
    this.recoveries++;
  }
  rotate(x: number, y: number) {
    this.view += x;
    this.tilt = clamp(this.tilt + y, this.firstPerson ? -1.15 : -0.19, this.firstPerson ? 1.25 : 0.92);
  }
  dolly(delta: number) {
    this.zoom = clamp(this.zoom + delta, camera.min, camera.max);
  }
  step(time: number, input: Input) {
    if (!this.active) return 0;
    if (
      !Number.isFinite(
        this.x +
          this.y +
          this.z +
          this.vx +
          this.vy +
          this.vz +
          this.facing +
          this.yaw +
          this.pitch +
          this.tilt +
          this.view +
          this.zoom +
          this.boom +
          time +
          input.right +
          input.forward,
      ) ||
      this.distance > radius + 0.00001 ||
      obstacle(this.x, this.z) ||
      Math.abs(this.y - groundY(this.x, this.z)) > 2.5
    ) {
      this.recover();
      return 0;
    }
    const dt = clamp(time, 0, 0.18);
    if (!dt) return 0;
    const n = Math.ceil(dt * 90),
      h = dt / n;
    let travelled = 0;
    const magnitude = (input.run ? motion.run : motion.walk) / Math.max(1, dist(input.right, input.forward));
    for (let i = 0; i < n; i++) {
      this.yaw = approach(this.yaw, this.yaw + angle(this.view - this.yaw), 23, h);
      this.pitch = approach(this.pitch, this.tilt, 21, h);
      const s = Math.sin(this.yaw),
        c = Math.cos(this.yaw);
      const dx = (s * input.forward + c * input.right) * magnitude,
        dz = (s * input.right - c * input.forward) * magnitude;
      const rate = dx || dz ? motion.acceleration : 23;
      this.vx = approach(this.vx, dx, rate, h);
      this.vz = approach(this.vz, dz, rate, h);
      const [x, z] = legal(this.x, this.z, this.vx * h, this.vz * h);
      const length = dist(x - this.x, z - this.z);
      if (length > 0.00003)
        this.facing += angle(Math.atan2(x - this.x, this.z - z) - this.facing) * (1 - Math.exp(-h * 14));
      travelled += length;
      this.x = x;
      this.z = z;
      const floor = groundY(x, z);
      this.vy -= motion.gravity * h;
      this.y += this.vy * h;
      // Feet adhere to mild slopes and changes in road thickness up to 5 cm.
      if (this.y <= floor + 0.05 || (this.vy >= -motion.gravity * h - 1e-5 && this.y <= floor + 0.125)) {
        this.y = floor;
        this.vy = 0;
        this.last = [x, z];
      }
    }
    this.speed = travelled / dt;
    return travelled;
  }
  camera(dt: number) {
    const sx = Math.sin(this.yaw),
      cz = Math.cos(this.yaw);
    const target = this.y + camera.height;
    const slope = Math.tan(this.pitch);
    let limit = foliageLimit(this.x, this.z, -sx, cz, target, slope, this.zoom);
    // Swept safety margin is wider than a sample interval and the near plane.
    for (let d = 0.05; d <= limit + 0.07; d += 0.065) {
      const x = this.x - sx * d,
        z = this.z + cz * d,
        h = target + slope * d - height(x, z);
      if (h < 0.34 || obstacle(x, z, 0.18, h - 0.2)) {
        limit = Math.min(limit, Math.max(0.06, d - 0.1));
        break;
      }
    }
    this.boom = Math.min(limit, approach(this.boom, limit, 7, dt));
    return {
      x: this.x - sx * this.boom,
      y: target + slope * this.boom,
      z: this.z + cz * this.boom,
      target,
      hide: this.boom < 0.72,
    };
  }
}
