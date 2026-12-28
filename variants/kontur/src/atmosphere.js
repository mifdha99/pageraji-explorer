import * as T from 'three';
import { mats, surface, lamps, canvasMap } from './kit.js';
import { height } from './geo';
import { atmosphereRange } from './viewpoint';
import { climate, describe } from './climate';
import { showers } from './showers.js';
import { weatherAudio } from './audio.js';

const mix = (a, b, t) => new T.Color(a).lerp(new T.Color(b), t);

const clamp = (v) => Math.max(0, Math.min(1, v));
const full = 2 * Math.PI;
const animated = { seconds: { value: 0 }, strength: { value: 0.14 } };
const vegetation = ['foliage', 'fronds', 'meadow', 'verge'];
function windShader(shader) {
  // A leaf card contains many blade orientations. Transmit light from both sides,
  // but let opaque geometry and other crowns shadow the card in world space.
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <lights_lambert_pars_fragment>',
    T.ShaderChunk.lights_lambert_pars_fragment.replace(
      'saturate( dot( geometryNormal, directLight.direction ) )',
      '.59 + .31 * abs(dot(geometryNormal,directLight.direction))',
    ),
  );
  shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',T.ShaderChunk.fog_fragment.replace('fogColor, fogFactor','fogColor * vec3(.72,.84,.86), fogFactor'));
  Object.assign(shader.uniforms, animated);
  shader.vertexShader =
    'uniform float seconds; uniform float strength;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
 #include <begin_vertex>
 float weight=smoothstep(.03,.95,fract(uv.y*2.));
 float phase=dot(position.xz,vec2(.47,.26))+seconds*(1.9+strength);
 float gust=.65+.22*sin(dot(position.xz,vec2(.13,.19))-.87*seconds)+.13*sin(dot(position.xz,vec2(.23,-.08))-.42*seconds);
 transformed.xz+=weight*strength*vec2(.24,.108)*gust*(sin(phase)+.36*sin(2.91*phase));
 transformed.y+=weight*strength*.051*gust*cos(phase*1.7);
 `,
    );
}
// Retain the equirectangular cloud detail, relight it on changes of minute or weather.
// All sky lighting is synthetic. No satellite or Street View pixels are sampled.
function skyPainter(sphere) {
  const original = sphere.material.map;
  const map = canvasMap(1536, 768, () => {});
  const canvas = map.image,
    ctx = canvas.getContext('2d'),
    w = canvas.width,
    h = canvas.height;
  map.name = 'liveSky';
  sphere.material.color.set(0xffffff);
  // Align sky reflections to the same yaw as the sky sphere. Limit the
  // response to dark panes and keep the emissive interior visible at night.
  mats.windows.onBeforeCompile = (shader) => {
    shader.uniforms.skyGlass = { value: map };
    shader.uniforms.skyYaw = { value: sphere.rotation.y };
    shader.fragmentShader = 'uniform sampler2D skyGlass; uniform float skyYaw;\n' +
      shader.fragmentShader.replace('#include <opaque_fragment>', `
        vec3 eyeDir = normalize(vViewPosition);
        vec3 ray = inverseTransformDirection(reflect(-eyeDir, normal), viewMatrix);
        vec2 skyUv = vec2(fract((atan(ray.z,-ray.x)-skyYaw)/6.2831853+1.0),
                          0.5+asin(clamp(ray.y,-1.,1.))/3.14159265);
        float glass = 1.-smoothstep(.05,.22,dot(diffuseColor.rgb, vec3(.21,.72,.07)));
        float glint = .058 + .37*pow(1.-clamp(dot(eyeDir,normal),0.,1.),5.);
        outgoingLight += texture2D(skyGlass,skyUv).rgb * glass * glint * smoothstep(-.08,.28,ray.y);
        #include <opaque_fragment>
      `);
  };
  let last = '';
  return (c) => {
    const key = c.key + '-' + !!original.image;
    if (key === last) return;
    last = key;
    const { gold, day, night, cloud, fog, dir } = c;
    const dark = 1 - day;
    const zenith = mix(0x145dba, 0xc4ceda, cloud).lerp(new T.Color(0x050c24), dark);
    const horizon = c.mist
      .clone()
      .lerp(new T.Color(0xff9c52), gold * 0.76)
      .lerp(new T.Color(0x283857), night * 0.6);
    const g = ctx.createLinearGradient(0, 0, 0, 0.56 * h);
    g.addColorStop(0, zenith.getStyle());
    g.addColorStop(0.53, zenith.clone().lerp(horizon, 0.21).getStyle());
    g.addColorStop(0.89, horizon.getStyle());
    g.addColorStop(1, c.mist.getStyle());
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    if (original.image?.width > 4) {
      ctx.globalAlpha = (0.82 - 0.32 * gold - cloud*.47*(1-c.rain)) * (0.13 + day * 0.87) * (1 - 0.72 * fog);
      ctx.filter =
        'saturate(' + Math.max(0.01, 1 - cloud * 1.05) + ') brightness(' + (1.12 + cloud * 0.17 - .46*c.rain) + ')';
      ctx.drawImage(original.image, 0, 0, w, h);
      ctx.filter = 'none';
      ctx.globalAlpha = 1;
    }
    if (night > 0.1 && cloud < 0.8) {
      for (let i = 1; i < 720; i++) {
        const r = Math.sin(i * 78.298) * 5261.133;
        ctx.fillStyle = 'rgba(234,243,255,' + night * (1 - cloud) * (0.23 + 0.65 * (r - Math.floor(r))) + ')';
        ctx.fillRect(
          (i * 271.147) % w,
          Math.abs(Math.cos(i * 31.181)) * h * 0.449,
          i % 7 ? 1 : 1.74,
          i % 7 ? 1 : 1.74,
        );
      }
    }
    const local = dir.clone().applyAxisAngle(new T.Vector3(0, 1, 0), -sphere.rotation.y);
    const u = ((Math.atan2(local.z, -local.x) / full + 1) % 1) * w;
    const v = h * (0.5 - Math.asin(local.y) / Math.PI);
    ctx.globalAlpha = (1 - cloud * 0.99) * (1 - fog) * clamp(day + night + 0.1);
    for (const x of [u - w, u, u + w]) {
      const halo = ctx.createRadialGradient(x, v, 1, x, v, night > 0.6 ? 64 : 170);
      halo.addColorStop(0, night > 0.6 ? '#f8faff' : '#fff8da');
      halo.addColorStop(0.11, night > 0.6 ? '#9abced87' : '#ffdc867d');
      halo.addColorStop(1, night > 0.6 ? '#73a5fc00' : '#ffab4700');
      ctx.fillStyle = halo;
      ctx.fillRect(x - 180, v - 180, 360, 360);
      ctx.fillStyle = night > 0.6 ? '#e1edff' : '#fff7d9';
      ctx.beginPath();
      ctx.ellipse(x, v, 5.4 / Math.max(0.23, Math.hypot(dir.x, dir.z)), 5.4, 0, 0, full);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    map.needsUpdate = true;
    sphere.material.map = map;
  };
}
export function illumination(c) {
  const { altitude, cloud, day, gold, night, fog, rain, sun, heat } = c;
  const direction = altitude < -0.09 ? -1 : 1;
  const dir = new T.Vector3(
    direction * Math.cos(c.a),
    Math.max(0.07, altitude * direction),
    0.145 + 0.14 * Math.cos(c.a),
  ).normalize();
  const mist = mix(0xcfe0df, 0xbfcad1, cloud)
    .lerp(new T.Color(0xffb583), gold * 0.75)
    .lerp(new T.Color(0x24364f), 1 - day);
  const ambient = mix(0xe7efff, 0xecf1fa, cloud)
    .lerp(new T.Color(0xffc9a5), gold * 0.47)
    .lerp(new T.Color(0x91aedb), 1 - day);
  const ground = mix(0xf4dcc4, 0xeadcca, cloud).lerp(new T.Color(0x778cb2), 1 - day);
  const beam = mix(0xfff4e7, 0xff8b47, gold).lerp(new T.Color(0xa5caff), 1 - day);
  const power = day * sun * 3.12 * heat + night * 0.32 * (1 - cloud * 0.79);
  const hemi = 0.625 + day * (0.73 + cloud * 1.19 - 1.02 * rain - 0.2 * gold);
  const tint = mix(0xf6f9f7, 0xe3e8ef, cloud)
    .lerp(new T.Color(0xfda775), gold * 0.66)
    .lerp(new T.Color(0x829dd3), 1 - day)
    .multiplyScalar(0.16 + day * (0.91 - 0.25 * cloud - 0.22 * rain) * heat);
  return {
    ...c,
    dir,
    mist,
    hemi,
    power,
    tint,
    ambient,
    ground,
    sun: beam,
    glow: Math.max(night, 1 - day),
    shadow: clamp(power / 2.4),
  };
}
export function atmosphere(scene, sphere, light, gpu) {
  const sky = skyPainter(sphere);
  let last = '',
    c,
    previous = '';
  const spread = canvasMap(96, 96, (ctx, w, h) => {
    const glow = ctx.createRadialGradient(48, 48, 1, 48, 48, 48);
    glow.addColorStop(0, '#fffcef');
    glow.addColorStop(0.14, '#ffde9ca1');
    glow.addColorStop(0.38, '#ffae5d3b');
    glow.addColorStop(1, '#ff993300');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  });
  const halos = Array.from({ length: 7 }, () => {
    const obj = new T.Mesh(
      new T.PlaneGeometry(3.85, 3.85),
      new T.MeshBasicMaterial({
        map: spread,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    obj.visible = false;
    scene.add(obj);
    return obj;
  });
  const warm = new T.PointLight(0xffba6a, 0, 12, 1.87);
  const lamp = new T.PointLight(0xffbf74, 0, 11, 1.78);
  if (gpu) scene.add(lamp, warm);
  for (const v of vegetation) {
    mats[v].onBeforeCompile = windShader;
  }
  const rain = precipitation(gpu ? showers(scene) : null);
  const frame = (focus, camera, t, quality, study) => {
    const key = study ? 'ref' : Math.floor(climate.minute) + climate.preset + climate.values.join('/');
    const changed = key !== last || quality !== previous;
    if (changed) {
      last = key;
      previous = quality;
      c = illumination(
        describe(study ? { minute: 555, values: [8, 0, 0, 17, 0], preset: 'Cerah' } : climate),
      );
      scene.userData.weather = c;
      Object.assign(scene.fog,atmosphereRange(c.fog,quality));
      scene.fog.color.copy(c.mist);
      scene.background.copy(c.mist);
      mats.far.color.copy(c.mist).multiplyScalar(1.23);
      mats.far.color.r *= 1.24;
      mats.far.color.lerp(c.mist,.5);
      // Keep the three horizon bands close to the sky in humid conditions.
      mats.far.color.multiplyScalar(1.02+.29*c.cloud*c.day);
      for (const id of vegetation) {
        const m = mats[id];
        if (m.isMeshBasicMaterial) m.color.copy(c.tint).multiplyScalar(0.86);
        else m.color.setRGB(0.91, 0.91, 1.13).multiplyScalar(1.02 + c.cloud * 0.19 + c.night * 0.09);
      }
      mats.asphalt.roughness = 1 - 0.39 * c.water;
      mats.asphalt.normalScale.setScalar(0.57 - 0.27 * c.water);
      mats.asphalt.color.setScalar(1 - 0.16 * c.water);
      surface.water.value = c.water;
      surface.haze.value.copy(c.mist);
      mats.wrap.emissive.setRGB(1.06,.7,.38).multiplyScalar(.025+.58*c.glow);
      mats.windows.emissive.setRGB(5.6, 2.24, 0.58).multiplyScalar(c.glow);
      mats.pools.opacity = c.glow * (gpu ? 0.38 : 0.68);
      mats.bulbs.color.setRGB(0.72 + 1.5 * c.glow, 0.69 + 0.71 * c.glow, 0.57 + 0.31 * c.glow);
      if(gpu)mats.bulbs.color.multiplyScalar(1+2.15*c.glow);
      animated.strength.value = c.wind;
    }
    sky(c);
    light(focus.x, focus.z, c, changed);
    if (c.glow > 0.015) {
      const active = [];
      for (const [x, z, h] of lamps) {
        const d = Math.hypot(x - focus.x, z - focus.z);
        if (d < 58) active.push({ x, z, y: height(x, z) + h, d });
      }
      active.sort((a, b) => a.d - b.d);
      for (let k = 0; k < halos.length; k++) {
        const lens = halos[k],
          pos = active[k];
        lens.visible = !!pos;
        if (pos) {
          lens.position.set(pos.x, pos.y - 0.066, pos.z);
          lens.quaternion.copy(camera.quaternion);
          lens.material.opacity = c.glow * 0.81 * clamp((58 - pos.d) / 22);
        }
        if (k > 1 || !gpu) continue;
        const light = k === 0 ? lamp : warm;
        if (pos) {
          light.position.set(pos.x, pos.y - 0.18, pos.z);
          light.intensity = c.glow * (k ? 50 : 55) * clamp((27 - pos.d) / 7);
        } else light.intensity = 0;
      }
    } else {
      lamp.intensity = warm.intensity = 0;
      for (const lens of halos) lens.visible = false;
    }
    surface.rainClock.value.set(t, c.rain);
    animated.seconds.value = t;
    rain(c, t, quality, camera);
    return c;
  };
  return frame;
}
// WebGL uses a 3D shower. Retain a lightweight screen pass for the CPU mode.
function precipitation(volume) {
  const canvas = document.getElementById('weatherFX'),
    ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const drops = Array.from({ length: 860 }, () => [
    Math.random(),
    Math.random(),
    Math.random(),
    Math.random(),
  ]);
  let next = 6,
    lightning = -100,
    wasDry = true;
  return (c, t, quality, camera) => {
    if (volume) volume(c, t, quality, reduced);
    if (c.rain <= 0) {
      if (!wasDry) ctx.clearRect(0, 0, canvas.width, canvas.height);
      wasDry = true;
      next = t + 5;
      weatherAudio(c);
      return;
    }
    const scale = Math.min(quality === 'Rendah' ? 1 : 1.35, devicePixelRatio);
    const w = Math.ceil(innerWidth * scale),
      h = Math.ceil(innerHeight * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    wasDry = false;
    let thunder = false;
    if (c.storm && t > next) {
      next = t + 6 + Math.random() * 9;
      lightning = t;
      thunder = true;
    }
    if (c.storm && !reduced && t - lightning < 0.29) {
      ctx.fillStyle = 'rgba(204,220,255,' + 0.19 * (1 - (t - lightning) / 0.29) + ')';
      ctx.fillRect(0, 0, w, h);
    }
    weatherAudio(c, thunder);
    if (volume) return;
    const count = Math.min(
      drops.length,
      (quality === 'Rendah' ? 344 : quality === 'Sedang' ? 584 : 850) * (reduced ? 0.52 : 1) * c.rain,
    );
    const slant = c.wind * 0.47 * (0.85 + 0.15 * Math.sin(t * 0.56));
    ctx.lineCap = 'round';
    for (let group = 0; group < 3; group++) {
      ctx.lineWidth = (0.62 + 0.35 * group) * scale;
      ctx.strokeStyle = 'rgba(209,227,243,' + (0.16 + group * 0.084) * (0.68 + c.day * 0.32) + ')';
      ctx.beginPath();
      for (let i = group; i < count; i += 3) {
        const [a, b, d, m] = drops[i],
          speed = 0.64 + group * 0.63 + 0.48 * d;
        const p = t * speed + b,
          phase = p % 1;
        const x = ((a + (slant * p * h) / (w + 80) + Math.floor(p) * 0.431) % 1) * (w + 80) - 40,
          y = phase * (h + 60) - 30;
        const l = (5 + 5.4 * group + 7 * m) * (c.rain * 0.57 + 0.62) * scale;
        ctx.moveTo(x, y);
        ctx.lineTo(x + slant * l, y + l);
      }
      ctx.stroke();
    }
    const horizon = clamp(0.53 + camera.matrixWorld.elements[9] * camera.projectionMatrix.elements[5] * 0.5);
    ctx.lineWidth = scale;
    ctx.strokeStyle = 'rgba(218,231,242,.24)';
    ctx.beginPath();
    for (let i = 0; i < count * 0.16; i++) {
      const [a, b, d, m] = drops[i],
        f = t * 2.8 + a,
        age = f % 1;
      if (age > 0.57) continue;
      const y = h * (horizon + (1 - horizon) * (0.21 + d * 0.79)),
        x = w * ((b + Math.floor(f) * 0.192) % 1);
      if (Math.abs(x - w * 0.5) < w * 0.084 && y < h * 0.91) continue;
      ctx.moveTo(x + age * 12 * d, y);
      ctx.ellipse(x, y, age * 12 * d, age * 2.7 * d, 0, 0, full);
    }
    ctx.stroke();
  };
}
