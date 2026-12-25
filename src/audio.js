// Audio starts only after explicitly tapping the loudspeaker.
import { roadDistance } from './geo';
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
  steps += travel;
  const run = player.speed > 2.2;
  const stride = run ? 1.28 : 0.7;
  if (steps >= stride) {
    steps %= stride;
    const gap = roadDistance(player.x, player.z);
    const grass = gap > 0.69,
      gravel = gap > 0.03 && !grass;
    const scale = run ? 1.12 : 1;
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
  if (!quiet && t > lastBird) {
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
