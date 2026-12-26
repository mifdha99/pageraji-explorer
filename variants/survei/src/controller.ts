import {clearance} from './trek.js';
import { settings } from './config';
import {
  clamp,
  colliders,
  dist,
  foliageLimit,
  groundY,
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
  connected = false;
  outside(x:number,z:number) {
    return this.connected ? clearance(x,z)<-1e-6 : dist(x,z)>radius+1e-6;
  }
  riding = false;
  steering = 0;
  cruise = 0;
  pedalPhase = .8;
  odometer = 0;
  lean = 0;
  turning = 0;
  // The view is independent of the travelling direction during a held glance.
  peekX = 0;
  peekY = 0;
  looking = false;
  get lookYaw() { return this.yaw + this.peekX; }
  get lookPitch() {
    return clamp(this.pitch + this.peekY, this.firstPerson ? -1.15 : this.connected ? -.64 : -.32, this.firstPerson ? 1.25 : .98);
  }
  glance(dx:number,dy:number) {
    if(this.portrait) return;
    this.looking = true;
    this.peekX = clamp(this.peekX + dx,-Math.PI,Math.PI);
    this.peekY = clamp(this.peekY + dy,-.7,.7);
  }
  stance: 'stand'|'duck'|'prone' = 'stand';
  duck = 0;
  prone = 0;
  airborne = false;
  lift = 0;
  landing = 0;
  localRight = 0;
  localForward = 0;
  stride = 0;
  footfall = false;
  get lowered() {return .34*this.duck + .86*this.prone;}
  stand() {
    this.stance='stand';
  }
  posture(name:'duck'|'prone') {
    if(!this.active || this.riding || this.airborne || this.portrait) return false;
    if(name==='prone' && this.stance!==name && !this.bikeFits(this.x,this.z,this.facing)) return false;
    this.stance = this.stance===name ? 'stand' : name;
    return true;
  }
  jump() {
    if(!this.active || this.riding || this.airborne || this.portrait || this.landing>.52) return false;
    if(this.stance==='prone'){this.stand();return false;}
    if(Math.abs(this.y-groundY(this.x,this.z))>.08 || this.prone>.15)return false;
    this.stand();
    this.airborne=true;
    this.vy=3.72;
    return true;
  }
  mount() {
    if(!this.active || this.airborne)return false;
    if(!this.riding && !this.bikeFits(this.x,this.z,this.facing))return false;
    this.stand();
    this.duck=this.prone=this.lift=this.landing=0;
    this.localRight=this.localForward=0;
    this.riding=!this.riding;
    this.portrait=false;
    this.speed=this.cruise=this.steering=this.vx=this.vz=this.vy=this.lean=this.turning=0;
    if(this.riding) this.view=this.yaw=this.facing;
    return true;
  }
  bikeFits(x:number,z:number,a:number) {
    for(const v of [-.67,-.33,0,.33,.67]){
      const u=x+Math.sin(a)*v,w=z-Math.cos(a)*v;
      if(obstacle(u,w,.29)||this.outside(u,w))return false;
    }
    return !obstacle(x,z);
  }
  private ride(dt:number,input:Input) {
    const n=Math.ceil(dt*90),h=dt/n;
    let travel=0;
    for(let i=0;i<n;i++){
      const pedal=clamp(input.forward,0,1);
      this.steering=approach(this.steering,clamp(input.right,-1,1),8,h);
      const a=this.facing, s=Math.sin(a),c=-Math.cos(a);
      const grade=groundY(this.x+s*.5,this.z+c*.5)-groundY(this.x-s*.5,this.z-c*.5);
      const onRoad=roadDistance(this.x,this.z)<.18;
      const top=onRoad?(input.run?8.8:5.6):3.2;
      const force=pedal*(input.run?4:3.15) - this.cruise*(onRoad?.13:.61)
        - (this.cruise>0?.39:0) - 7*clamp(grade,-.36,.36);
      const brake=input.forward<-.06?9.1:0;
      this.cruise=clamp(this.cruise+h*(force-brake),0,Math.max(top,this.cruise-h*2.5));
      if(!pedal&&this.cruise<.085)this.cruise=0;
      const turn=this.steering*(.85+Math.min(.99,this.cruise*.33))*h;
      const next=this.bikeFits(this.x,this.z,a+turn)?a+turn:a;
      this.view+=next-a;
      this.facing=next;
      this.view=next+angle(this.view-next)*Math.exp(-h*(this.cruise>.6?2.45:0));
      this.yaw=approach(this.yaw,this.view,13,h);
      this.pitch=approach(this.pitch,this.tilt,14,h);
      this.lean=approach(this.lean,-this.steering*Math.min(.28,this.cruise*.047),7,h);
      const length=this.cruise*h;
      const x=this.x+length*Math.sin(next),z=this.z-length*Math.cos(next);
      if(this.bikeFits(x,z,next)){
        this.x=x;this.z=z;this.y=groundY(x,z);
        this.last=[x,z];travel+=length;
        this.odometer+=length;
        if(pedal)this.pedalPhase+=length*1.12;
      }else this.cruise=0;
    }
    this.speed=travel/dt;
    return travel;
  }

  cinema=false;
  autoX=0;
  autoZ=0;
  firstPerson = false;
  portrait = false;
  orbit = 0;
  portraitZoom = .86;
  portraitTilt = .04;
  switchView() {
    this.portrait = false;
    this.firstPerson = !this.firstPerson;
    const pitch = clamp(this.pitch, this.firstPerson ? -1.15 : this.connected ? -.58 : -0.19, this.firstPerson ? 1.25 : 0.92);
    this.pitch = this.tilt = pitch;
  }
  eyePose(phase: number, strength: number) {
    if(this.riding || this.airborne)strength=0;
    strength*=1-.68*this.prone;
    const a = this.lookYaw,
      side = 0.018 * strength * Math.sin(phase);
    const x = this.x + side * Math.cos(a),
      z = this.z + side * Math.sin(a);
    const y = this.y + camera.eye - this.lowered - .09*this.landing - (this.riding?.068:0) - 0.017 * strength * Math.cos(phase * 2);
    return { x, y, z, tx: x + Math.sin(a), ty: y - Math.tan(this.lookPitch), tz: z - Math.cos(a) };
  }
  recoveries = 0;
  last = [this.x, this.z];
  get distance() {
    return dist(this.x, this.z);
  }
  get nearEdge() {
    return this.connected ? clearance(this.x,this.z)<.13 : this.distance > radius - 6;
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
    Object.assign(this, new Explorer(), { active, recoveries, connected:this.connected, firstPerson: this.firstPerson });
  }
  relocate({ x, z, yaw }: { x: number; z: number; yaw: number }) {
    if (!this.active || this.outside(x,z) || (dist(x,z)<=radius && roadDistance(x, z) > -0.38) || obstacle(x, z, 0.45))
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
    if (Number.isFinite(x + z) && !this.outside(x,z) && !obstacle(x, z)) {
      this.x = x;
      this.z = z;
      this.y = groundY(x, z);
    }
    this.recoveries++;
  }
  rotate(x: number, y: number) {
    if(this.portrait) {
      this.orbit += x;
      this.portraitTilt=clamp(this.portraitTilt+y,-.38,.46);
      return;
    }
    this.view += x;
    this.tilt = clamp(this.tilt + y, this.firstPerson ? -1.15 : this.connected ? -.58 : -0.19, this.firstPerson ? 1.25 : 0.92);
  }
  dolly(delta: number) {
    if(this.portrait) {
      this.portraitZoom = clamp(this.portraitZoom+delta*.21,.48,2.7);
      return;
    }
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
          this.vy + this.cruise + this.steering + this.pedalPhase + this.lean +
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
      this.outside(this.x,this.z) ||
      obstacle(this.x, this.z) ||
      Math.abs(this.y - groundY(this.x, this.z)) > 2.5
    ) {
      this.recover();
      return 0;
    }
    const dt = clamp(time, 0, 0.18);
    if (!dt) return 0;
    this.footfall=false;
    if(!this.looking) {
      this.peekX=approach(this.peekX,0,12,dt);
      this.peekY=approach(this.peekY,0,12,dt);
    }
    if(this.riding)return this.ride(dt,input);
    const x0=this.x,z0=this.z;
    const previousFacing=this.facing;
    const n = Math.ceil(dt * 90),
      h = dt / n;
    let travelled = 0;
    const crawl=this.stance==='prone', low=this.stance==='duck';
    const scale = Math.max(1, dist(input.right, input.forward));
    const lateral = Math.abs(input.right)/scale, reverse = Math.max(0,-input.forward/scale);
    const pace=crawl?.59:low?1.09:input.run?motion.run:motion.walk;
    const magnitude = pace*(1-.25*reverse-.13*lateral*lateral)/scale;
    for (let i = 0; i < n; i++) {
      this.yaw = approach(this.yaw, this.yaw + angle(this.view - this.yaw), 23, h);
      this.pitch = approach(this.pitch, this.tilt, 21, h);
      this.duck=approach(this.duck,low||crawl?1:0,11,h);
      this.prone=approach(this.prone,crawl?1:0,8,h);
      this.landing=approach(this.landing,0,9,h);
      const s = Math.sin(this.yaw),
        c = Math.cos(this.yaw);
      const dx = (s * input.forward + c * input.right) * magnitude,
        dz = (s * input.right - c * input.forward) * magnitude;
      const rate = this.airborne ? 2.6 : dx || dz ? motion.acceleration : 21;
      this.vx = approach(this.vx, dx, rate, h);
      this.vz = approach(this.vz, dz, rate, h);
      let [x, z] = legal(this.x, this.z, this.vx * h, this.vz * h,this.connected);
      // Strafe and backpedal in the camera frame. Crawl checks the whole body.
      const face=this.facing+angle(this.yaw-this.facing)*(1-Math.exp(-h*15));
      if(crawl || this.prone>.42){
        if(this.bikeFits(this.x,this.z,face))this.facing=face;
        else this.stand();
        if(!this.bikeFits(x,z,this.facing)){x=this.x; z=this.z;}
      } else this.facing=face;
      const length = dist(x - this.x, z - this.z);
      travelled += length;
      this.x = x;
      this.z = z;
      const floor = groundY(x, z);
      this.vy -= motion.gravity * h;
      this.y += this.vy * h;
      // Feet adhere to mild slopes and changes in road thickness up to 5 cm.
      if (this.airborne ? (this.vy<=0 && this.y<=floor) :
          (this.y <= floor + 0.05 || (this.vy >= -motion.gravity * h - 1e-5 && this.y <= floor + 0.125))) {
        if(this.airborne)this.landing=1;
        this.airborne=false;
        this.y = floor;
        this.vy = 0;
        this.last = [x, z];
      }
      this.lift=Math.max(0,this.y-floor);
    }
    // Measure actual movement after collisions, so pushing into a wall stops the feet.
    const dx=(this.x-x0)/dt, dz=(this.z-z0)/dt, c=Math.cos(this.facing),s=Math.sin(this.facing);
    this.localRight=dx*c+dz*s;
    this.localForward=dx*s-dz*c;
    if(!this.airborne){
      const speed=travelled/dt, fast=clamp((speed-1.8)/1.9,0,1);
      const side=Math.abs(this.localRight)/Math.max(.1,speed);
      const cycle=(1.4+1.16*fast-.42*this.duck-.28*this.prone)*(1-.41*side*side);
      const next=this.stride+Math.max(travelled/cycle,Math.abs(this.facing-previousFacing)*.29);
      this.footfall = travelled>.001 && Math.floor(next*2)!==Math.floor(this.stride*2);
      this.stride=next%1;
    }
    this.turning=approach(this.turning,clamp((this.facing-previousFacing)/dt,-5,5),9,dt);
    this.odometer+=travelled;
    this.speed = travelled / dt;
    return travelled;
  }
  shoulder = 0;
  camera(dt: number,aspect=1.75) {
    const sx = Math.sin(this.lookYaw),
      cz = Math.cos(this.lookYaw);
    const target = this.y + camera.height - (this.riding?.19:0) - .65*this.lowered - .47*this.lift - .047*this.landing;
    const slope = Math.tan(this.lookPitch+(this.riding?.057:.097*this.prone));
    let limit = foliageLimit(this.x, this.z, -sx, cz, target, slope, this.zoom);
    // Swept safety margin is wider than a sample interval and the near plane.
    for (let d = 0.05; d <= limit + 0.07; d += 0.065) {
      const x = this.x - sx * d,
        z = this.z + cz * d,
        h = target + slope * d - groundY(x, z);
      if (h < 0.34 || obstacle(x, z, 0.18, h - 0.2)) {
        limit = Math.min(limit, Math.max(0.06, d - 0.1));
        break;
      }
    }
    this.boom = Math.min(limit, approach(this.boom, limit, 7, dt));
    // Pull the shoulder offset in near walls. Keep the original centred sweep
    // as a fallback when even part of the offset camera path is obstructed.
    let offset=this.riding?0:Math.min(clamp((aspect-.45)*.52,0,.34), Math.max(0,(this.boom-1)*.15));
    for(let d=0;offset && d<=this.boom+.09;d+=.09){
      const u=this.x+cz*offset-sx*d,v=this.z+sx*offset+cz*d;
      const h=target+slope*d-groundY(u,v);
      if(h<.3 || obstacle(u,v,.22,h-.18))offset=0;
    }
    offset=this.shoulder=Math.min(offset,approach(this.shoulder,offset,10,dt));
    const tx=this.x+cz*offset,tz=this.z+sx*offset;
    return {
      tx,tz,
      x: tx - sx * this.boom,
      y: target + slope * this.boom,
      z: tz + cz * this.boom,
      target,
      hide: this.boom < 0.72,
    };
  }
}
