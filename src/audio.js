// Audio starts only after explicitly tapping the loudspeaker.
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
export function soundStep(travel) {
  if (!active || !ac) return;
  const t = ac.currentTime;
  steps += travel;
  if (steps > 0.8) {
    steps = 0;
    const vol = ac.createGain();
    vol.gain.setValueAtTime(0.001, t);
    vol.gain.exponentialRampToValueAtTime(0.46, t + 0.012);
    vol.gain.exponentialRampToValueAtTime(0.001, t + 0.159);
    const source = hiss('lowpass', 350 + 180 * Math.random(), vol);
    source.stop(t + 0.16);
    source.onended = () => {
      source.disconnect();
      vol.disconnect();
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
    }
  }
}
export function weatherAudio(c, thunder = false) {
  if (!active || !ac) return;
  const t = ac.currentTime;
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
