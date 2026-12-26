// Audio starts only after explicitly tapping the loudspeaker.
import {runs as channels} from './section';
import { effects } from './optics.js';
import { assets } from './config';
import { mainX,roadDistance } from './geo';
let wetness = 0,
  night = false,
  lastInsect = 0;
let rainGain,
  windGain,
  quiet = false;
let ac,
  gain,
  noise,
  active = false,
  steps = 0,
  lastBird = 0;
function hiss(filter, freq, volume) {
  const source = ac.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const eq = ac.createBiquadFilter();
  eq.type = filter;
  eq.frequency.value = freq;
  source.connect(eq);
  eq.connect(volume);
  volume.connect(gain);
  source.start();
  return source;
}
export async function toggleAudio() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    gain = ac.createGain();
    gain.gain.value = 0.58;
    gain.connect(ac.destination);
    noise = ac.createBuffer(1, 3 * ac.sampleRate, ac.sampleRate);
    const a = noise.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    windGain = ac.createGain();
    windGain.gain.value = 0.042;
    hiss('lowpass', 635, windGain);
    rainGain = ac.createGain();
    rainGain.gain.value = 0;
    hiss('bandpass', 2350, rainGain);
    setupVillage();
  }
  active = !active;
  if (active) {
    await ac.resume();
    lastBird = ac.currentTime + 0.1;
  } else await ac.suspend();
  return active;
}
export function hush(pause) {
  if (active && ac) {
    if (pause) ac.suspend();
    else ac.resume();
  }
}
// Return short-lived sources to the audio graph only for their envelope.
function impact(t, type, hz, level, duration) {
  const vol = ac.createGain();
  vol.gain.setValueAtTime(0.0001, t);
  vol.gain.exponentialRampToValueAtTime(level, t + 0.01);
  vol.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  const src = hiss(type, hz, vol);
  src.stop(t + duration + 0.01);
  src.onended = () => {
    src.disconnect();
    vol.disconnect();
  };
}
export function soundStep(travel, player) {
  if (!active || !ac) return;
  const t = ac.currentTime;

  if(player.airborne)return;
  if(player.riding)steps += travel;else steps=0;
  const run = player.speed > 2.2;
  if (player.riding && steps>=.54) {
    steps%=.54;
    impact(t,'highpass',2600,.014,.044);
    if(roadDistance(player.x,player.z)>.08) impact(t,'bandpass',740,.085,.11);
  } else if (!player.riding && player.footfall) {
    const gap = roadDistance(player.x, player.z);
    const grass = gap > 0.69,
      gravel = gap > 0.03 && !grass;
    const scale = player.prone>.5?.2:player.duck>.5?.53:run ? 1.12 : 1;
    const roll = 0.87 + 0.25 * Math.random();
    impact(t, 'lowpass', (grass ? 252 : 394) * roll, scale * (grass ? 0.265 : 0.41), 0.151);
    if (grass || gravel)
      impact(t + 0.018, 'bandpass', (grass ? 2230 : 1580) * roll, scale * (grass ? 0.096 : 0.17), 0.185);
    else impact(t + 0.032, 'highpass', 2250 * roll, 0.039 * scale, 0.073);
    if (wetness > 0.22 && !grass) impact(t + 0.019, 'bandpass', 3210 * roll, 0.188 * wetness * scale, 0.218);
  }
  if (night && t > lastInsect) {
    lastInsect = t + 1.1 + Math.random() * 3.2;
    const tone = ac.createOscillator(),
      v = ac.createGain(),
      frequency = 3230 + Math.random() * 440;
    tone.frequency.value = frequency;
    v.gain.value = 0.00001;
    for (let k = 0; k < 5; k++) {
      const start = t + k * 0.066;
      v.gain.setValueAtTime(0.00001, start);
      v.gain.exponentialRampToValueAtTime(0.012, start + 0.013);
      v.gain.exponentialRampToValueAtTime(0.00001, start + 0.05);
    }
    tone.connect(v);
    v.connect(gain);
    tone.start(t);
    tone.stop(t + 0.36);
    tone.onended = () => {
      tone.disconnect();
      v.disconnect();
    };
  }
  if (!hasMorning && !quiet && t > lastBird) {
    lastBird = t + 2.7 + Math.random() * 6;
    const pitch = 1950 + 1400 * Math.random();
    for (let i = 0; i < 3; i++) {
      const ts = t + i * 0.18,
        tone = ac.createOscillator(),
        v = ac.createGain();
      tone.frequency.setValueAtTime(pitch * (1 + i * 0.045), ts);
      tone.frequency.exponentialRampToValueAtTime(pitch * 1.27, ts + 0.052);
      tone.frequency.exponentialRampToValueAtTime(pitch * 0.91, ts + 0.118);
      v.gain.setValueAtTime(0.0001, ts);
      v.gain.exponentialRampToValueAtTime(0.028, ts + 0.029);
      v.gain.exponentialRampToValueAtTime(0.0001, ts + 0.137);
      tone.connect(v);
      v.connect(gain);
      tone.start(ts);
      tone.stop(ts + 0.14);
      tone.onended = () => {
        tone.disconnect();
        v.disconnect();
      };
    }
  }
}
export function weatherAudio(c, thunder = false) {
  if (!active || !ac) return;
  const t = ac.currentTime;
  wetness = c.water;
  const dusk=Math.min(1,1.55*c.gold+.39*c.water);
  morning.gain.setTargetAtTime(effects.life?(.86-.55*c.rain)*c.day*(1-.8*dusk):0,t,.8);
  evening.gain.setTargetAtTime(effects.life?dusk*(1-.64*c.rain)*(.28+.74*c.day):0,t,.6);
  night = c.night > 0.48 && c.rain < 0.16;
  quiet = c.night > 0.3 || c.rain > 0.28;
  const rain = c.rain * 0.225,
    wind = 0.025 + c.wind * 0.105;
  if (Math.abs(rainGain.gain.value - rain) > 0.002) rainGain.gain.setTargetAtTime(rain, t, 0.13);
  if (Math.abs(windGain.gain.value - wind) > 0.002) windGain.gain.setTargetAtTime(wind, t, 0.2);
  if (thunder) {
    const vol = ac.createGain();
    vol.gain.setValueAtTime(0.0001, t);
    vol.gain.exponentialRampToValueAtTime(0.93, t + 0.38);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + 3.75);
    const src = hiss('lowpass', 155, vol);
    src.stop(t + 4);
    src.onended = () => {
      src.disconnect();
      vol.disconnect();
    };
  }
}

// Daytime field ambience crossfades into procedural crickets and weather.
// A two-harmonic engine follows wheel speed and distance to the closest rider.
let morning,hasMorning=false,motor,panNode,bass,combustion;
let evening,radio,radioPan,market,marketPan,stream,streamPan;
export function neighbourhood(listener,camera,c,open){
  if(!active||!market)return;
  const {x,z}=listener,axes=camera.matrixWorld.elements,t=ac.currentTime;
  const locate=(sink,pan,dx,dz,peak,falloff)=>{
    const r=Math.hypot(dx,dz);
    sink.gain.setTargetAtTime(peak/(1+falloff*r*r),t,.22);
    pan?.pan.setTargetAtTime(Math.min(.95,Math.max(-.95,(dx*axes[0]+dz*axes[2])/Math.max(1,r))),t,.12);
  };
  locate(market,marketPan,1.695-x,-9.46-z,open&&c.minute>355&&c.minute<1245&&c.rain<.8?.68:0,.042);
  // Local runoff sound from the nearest open channel, strongest after rain.
  let d=Infinity,xx=0,zz=0;
  for(const r of channels){
   if(r.lane||z<r.start-6||z>r.end+6)continue;
   const u=Math.min(r.end,Math.max(r.start,z)),a=mainX(u)+r.offset*r.side;
   const m=(x-a)**2+(z-u)**2;
   if(m<d){d=m;xx=a-x;zz=u-z;}
  }
  locate(stream,streamPan,xx,zz,d<64?.043*c.water*(.76+.2*Math.sin(2.23*t)+.04*Math.cos(13.67*t)):0,.77);
}
function loopBed(path,sink){
  fetch(path).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(buf=>{
    const channel=ac.createBufferSource();
    channel.buffer=buf;channel.loop=true;channel.connect(sink);channel.start();
  }).catch(()=>{});
}
export function passingRadio(power,pan){
  if(!active||!radio)return;
  radio.gain.setTargetAtTime(effects.life?power*1.23:0,ac.currentTime,.18);
  radioPan?.pan.setTargetAtTime(Math.max(-.94,Math.min(.94,pan)),ac.currentTime,.09);
}
function setupVillage(){
  market=ac.createGain();market.gain.value=0;marketPan=ac.createStereoPanner?.();
  if(marketPan){market.connect(marketPan);marketPan.connect(gain)}else market.connect(gain);
  stream=ac.createGain();stream.gain.value=0;
  streamPan=ac.createStereoPanner?.();
  const rush=ac.createBufferSource();rush.buffer=noise;rush.loop=true;rush.playbackRate.value=.91;
  const band=ac.createBiquadFilter();band.type='bandpass';band.frequency.value=988;band.Q.value=.74;
  rush.connect(band);band.connect(stream);
  if(streamPan){stream.connect(streamPan);streamPan.connect(gain)}else stream.connect(gain);
  rush.start();
  loopBed(assets('warung.mp3'),market);
  evening=ac.createGain();evening.gain.value=0;evening.connect(gain);
  radio=ac.createGain();radio.gain.value=0;
  radioPan=ac.createStereoPanner?.();
  if(radioPan){radio.connect(radioPan);radioPan.connect(gain);}else radio.connect(gain);
  loopBed(assets('senja.mp3'),evening);
  loopBed(assets('radio.mp3'),radio);
  morning=ac.createGain();morning.gain.value=0;morning.connect(gain);
  fetch(assets('pagi.mp3')).then(r=>r.arrayBuffer()).then(buf=>ac.decodeAudioData(buf)).then(buf=>{
    const channel=ac.createBufferSource();
    channel.buffer=buf;channel.loop=true;
    channel.connect(morning);channel.start();hasMorning=true;
  }).catch(()=>{hasMorning=false;});
  motor=ac.createGain();motor.gain.value=0;
  panNode=ac.createStereoPanner?.();
  if(panNode){motor.connect(panNode);panNode.connect(gain);}
  else motor.connect(gain);
  const filter=ac.createBiquadFilter();
  filter.type='lowpass';filter.frequency.value=320;filter.connect(motor);
  bass=ac.createOscillator();bass.type='triangle';bass.connect(filter);bass.start();
  combustion=ac.createOscillator();combustion.type='sawtooth';
  const high=ac.createGain();high.gain.value=.29;
  combustion.connect(high);high.connect(filter);combustion.start();
}
export function passing(power,pan,speed){
  if(!active||!motor)return;
  const t=ac.currentTime;
  motor.gain.setTargetAtTime(.21*power,t,.16);
  panNode?.pan.setTargetAtTime(Math.max(-.95,Math.min(.95,pan)),t,.13);
  const hz=46+speed*5.9+1.7*Math.sin(4.3*t);
  bass.frequency.setTargetAtTime(hz,t,.13);
  combustion.frequency.setTargetAtTime(hz*2.013,t,.15);
}
