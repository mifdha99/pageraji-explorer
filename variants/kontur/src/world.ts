import {loadPBR} from './pbr.js';
import {loadAsia,accents,updateAsia} from './asia.js';
import {adjust,maxScale} from './phone';
import { joinValley } from './valley.js';
import { peak,river } from './trek.js';
import {riverX} from './paths.js';
import {atmosphereRange} from './viewpoint';
import {lensOf} from './viewpoint';
import type {FilmPose} from './film';
import {botany} from "./botany.js";
import { neighbourhood } from './audio.js';
import { village } from './village.js';
import { effects,lens } from './optics.js';
import { bakeDaylight } from './daylight.js';
import * as T from 'three';
import { settings, type Quality } from './config';
import { Explorer } from './controller';
import { avatar } from './avatar';
import { vehicles } from './vehicles.js';
import { roadMirror } from './reflections.js';
import { atmosphere } from './atmosphere.js';
import { buildings, utilities, outerHomes } from './buildings.js';
import {vergeDetails} from './roadside.js';
import { roadMargins } from './corridor.js';
import { drainage } from './drainage.js';
import { gardens, outerGardens, plantEdges, orchardGaps } from './garden.js';
import { ground, lights, sky } from './terrain.js';
import { mats, meshes, seedForLayer, flush, textureErrors, textureLoads } from './kit.js';
import { colliders, foundations, groundY, blockedSamples } from './geo';
import { mapFailure, mapProblem } from './mapPolicy';
export async function createWorld(
  canvas: HTMLCanvasElement,
  player: Explorer,
  quality: Quality,
  report: (s: string) => void,
  warn: (s: string) => void,
) {
  const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  const next = async (s: string) => {
    report(s);
    await frame();
  };
  const options = {
    antialias: !matchMedia('(pointer:coarse)').matches,
    alpha: false,
    powerPreference: 'high-performance' as const,
  };
  // Use the software path directly on hosts with emulated GPUs. A separate
  // temporary canvas keeps the output canvas available to Canvas2D.
  const probe = document.createElement('canvas').getContext('webgl2');
  const debug = probe?.getExtension('WEBGL_debug_renderer_info');
  const emulated =
    debug &&
    /SwiftShader|llvmpipe|softpipe|software/i.test(probe!.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  probe?.getExtension('WEBGL_lose_context')?.loseContext();
  const context =
    emulated && settings.maps.source !== 'google' && import.meta.env.VITE_FORCE_GL !== '1'
      ? null
      : (canvas.getContext('webgl2', options) as WebGL2RenderingContext | null);
  const gpu = context ? new T.WebGLRenderer({ canvas, context, ...options }) : null;
  const renderer = gpu ?? (await import('./cpu.js')).software(canvas);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(55, 1, 0.055, 2850);
  await next('Membentuk jalan dan permukaan tanah…');
  const finishes=gpu?loadPBR(mats,meshes,canvas):null;
  const packageAsia=loadAsia(scene,canvas);
  foundations();
  const clouds = sky(scene),
    light = lights(scene, renderer, true);
  ground(scene);
  seedForLayer(10876);
  drainage();
  roadMargins();vergeDetails();
  flush(scene);
  await next('Menempatkan bangunan dan penghalang…');
  seedForLayer(126483);
  await packageAsia;
  buildings();
  utilities();
  vehicles();
  flush(scene);
  seedForLayer(84679);
  await next('Menata pohon pisang, kelapa dan semak…');
  gardens();
  flush(scene);
  await next('Menyiapkan jalan dan rumah hingga 500 m…');
  seedForLayer(81481);
  outerHomes();
  flush(scene);
  await next('Menyiapkan kebun dan lampu jalan…');
  seedForLayer(42361);
  outerGardens();
  flush(scene);
  await next('Merapikan bahu jalan dan rumput…');
  plantEdges();
  flush(scene);
  seedForLayer(19771);
  orchardGaps();
  flush(scene);
  accents(canvas,!!gpu);
  const wetMaterials=await finishes;
  bakeDaylight(meshes);
  const weather = atmosphere(scene, clouds, light, gpu);
  const leaves=botany(scene,gpu);
  const mirror = roadMirror(gpu, scene, clouds);
  await next('Menata Kali Logawa dan batuan sungai…');
  const expedition=await joinValley(scene,!!gpu,next);
  let panorama=false;
  function aerial(on:boolean){panorama=on}
  Reflect.get(mats,'far').depthWrite=false;
  const skyline = meshes.filter(([, name]) => name === 'far').map(([mesh]) => mesh as T.Mesh);
  await next('Memuat karakter dan animasi…');
  const actor = await avatar((x:number,z:number)=>({
    x:groundY(x+.5,z)-groundY(x-.5,z),z:groundY(x,z+.5)-groundY(x,z-.5)
  }));
  const life=village(scene,actor.pedestrian);
  scene.add(actor.root);
  const sun = scene.children.find((s): s is T.DirectionalLight => s instanceof T.DirectionalLight)!;
  const optics=lens(gpu,scene,sun);
  let balance={k:1,good:0};
  let scale = 1,
    viewRadius = 60,
    lastX = Infinity,
    lastZ = Infinity;
  let shadowTick=-1;
  let study = false,
    phase = 0,
    sway = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let film:FilmPose|undefined;
  let framing=4/3,simulation=false;
  let matched:{fov:number,bias:number,x:number,z:number,zoom:number,portrait:boolean}|undefined;
  function matchView(p:FilmPose,ratio:number){
    matched={fov:lensOf(p,ratio).fov,bias:p.y-groundY(p.x,p.z)-settings.camera.eye,x:p.x,z:p.z,zoom:player.zoom,portrait:ratio<1};
  }
  function filmView(p?:FilmPose,ratio=4/3,life=false){
    simulation=life;if(p)matched=undefined;
    const changed=!!film!==!!p||ratio!==framing;
    film=p;framing=ratio;
    if(changed){lastX=Infinity;resize()}
  }
  function updateLens() {
    const portrait = camera.aspect <= 1;
    if(matched && (!player.firstPerson||player.zoom!==matched.zoom||player.riding||study))matched=undefined;
    const fov = film ? lensOf(film,framing).fov : !study && player.portrait ? (portrait ? 47 : 33) : study
      ? portrait
        ? 77
        : Math.min(76, (360 / Math.PI) * Math.atan(1.072 / camera.aspect))
      : player.firstPerson
        ? (matched && matched.portrait===portrait ? matched.fov : (portrait ? 81 : 69) + (player.zoom - settings.camera.distance) * 5)
        : portrait
          ? 64
          : 55;
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }
  let viewpoint = settings.reference.junction;
  let azimuth = settings.reference.heading,
    elevation = settings.reference.tilt;
  function panStudy(dx: number, dy: number) {
    if (!study) return;
    azimuth -= dx * 0.13;
    elevation = Math.max(-62, Math.min(64, elevation + dy * 0.117));
  }
  function studyView(on: boolean, ref = settings.reference) {
    viewpoint = ref.junction;
    azimuth = ref.heading;
    elevation = ref.tilt;
    study = on;
    lastX = Infinity;
    resize();
  }
  function resize() {
    if(film){
      const panel=document.getElementById('stage')!.getBoundingClientRect();
      const width=Math.min(panel.width,panel.height*framing);
      for(const el of [canvas,document.getElementById('weatherFX')!]){
        Object.assign(el.style,{inset:'auto',left:(panel.left+(panel.width-width)/2)+'px',top:(panel.top+(panel.height-width/framing)/2)+'px',width:width+'px',height:width/framing+'px'});
      }
    }else for(const el of [canvas,document.getElementById('weatherFX')!])for(const name of ['inset','left','top','width','height'])el.style.removeProperty(name);
    const w = canvas.clientWidth || innerWidth,
      h = canvas.clientHeight || innerHeight;
    camera.aspect = w / h;
    updateLens();
    camera.updateProjectionMatrix();
    const q = settings.quality[quality];
    if ('setMotionBudget' in renderer)
      renderer.setMotionBudget(quality === 'Tinggi' ? 282000 : quality === 'Sedang' ? 76000 : 73500);
    scale=gpu?maxScale(quality,w,h,devicePixelRatio)*balance.k:Math.min(q.ratio,devicePixelRatio);
    renderer.setPixelRatio(scale);
    renderer.setSize(w, h, false);
  }
  function change(level: Quality) {
    lastX = Infinity;
    quality = level;balance={k:1,good:0};
    const q = settings.quality[level];
    scale = Math.min(devicePixelRatio, q.ratio);
    viewRadius = gpu ? q.detail : Math.min(q.detail, 36);
    if (gpu) {
      const porch=Reflect.get(mats,'teras') as T.MeshLambertMaterial;
      porch.bumpMap=level==='Rendah'?null:porch.map;
      porch.bumpScale=.006;
      const S = sun.shadow;
      S.map?.dispose();
      S.map = null;
      S.mapSize.setScalar(q.shadow || 512);
      gpu.shadowMap.enabled = true;
      gpu.shadowMap.type = level === 'Rendah' ? T.PCFShadowMap : T.PCFSoftShadowMap;
      gpu.shadowMap.needsUpdate = true;
      scene.traverse((o) => {
        if (o instanceof T.Mesh) o.material.needsUpdate = true;
      });
    }
    if (scene.fog instanceof T.Fog) scene.fog.far = level === 'Rendah' ? 98 : level === 'Sedang' ? 122 : 139;
    resize();
  }
  change(quality);
  addEventListener('resize', resize);
  const detail = (meshes as [T.Mesh, string][]).filter(([, name]) => name !== 'far');
  function lod(playerPos: { x: number; z: number }) {
    if (Math.hypot(lastX - playerPos.x, lastZ - playerPos.z) < 2) return;
    lastX = playerPos.x;
    lastZ = playerPos.z;
    for (const [obj, name] of detail) {
      const b = obj.geometry.boundingSphere!;
      const range =
        name === 'verge' || name === 'litter'
          ? Math.min(viewRadius, gpu ? (quality === 'Tinggi' ? 55 : 38) : 24)
          : ['meadow', 'meadowSoil', 'leaf', 'shadow', 'vehicle', 'cracks'].includes(name)
            ? viewRadius
            : gpu
              ? quality === 'Rendah'
                ? 98
                : quality === 'Sedang'
                  ? 122
                  : 146
              : 91;
      obj.visible = Math.hypot(b.center.x - playerPos.x, b.center.z - playerPos.z) < range + b.radius;
    }
  }
  let stream: ReturnType<typeof import('./tiles').createStream> | undefined;
  const configError = mapProblem(!!gpu, settings.maps, navigator.onLine);
  function fallback(msg: string) {
    scene.add(actor.root);
    stream?.dispose();
    stream = undefined;
    warn(msg + ' Menggunakan rekonstruksi.');
  }
  if (configError) fallback(configError);
  else if (settings.maps.source === 'google' && gpu) {
    await next('Menghubungkan Google Maps…');
    try {
      stream = (await import('./tiles')).createStream(gpu, camera, report);
      stream.scene.add(actor.root);
    } catch {
      fallback(mapFailure());
    }
  }
  const offline = () => {
    if (stream) fallback('Koneksi terputus.');
  };
  addEventListener('offline', offline);
  let elapsed = 0,
    frames = 0;
  function draw(dt: number, t: number) {
    updateLens();
    const focus = film ?? (study ? viewpoint : player);
    actor.root.visible = !study && !film;
    if(film){
      // Reframe narrow shots towards the subject rather than cropping out the facade.
      const a=lensOf(film,framing).heading*Math.PI/180;
      camera.position.set(film.x,film.y,film.z);
      camera.lookAt(film.x+Math.sin(a),film.y+Math.tan(film.tilt*Math.PI/180),film.z-Math.cos(a));
    }else if (study) {
      const yaw = (azimuth * Math.PI) / 180;
      camera.position.set(focus.x, groundY(focus.x, focus.z) + 2.26, focus.z);
      camera.lookAt(
        focus.x + Math.sin(yaw),
        camera.position.y + Math.tan((elevation * Math.PI) / 180),
        focus.z - Math.cos(yaw),
      );
    } else if(player.portrait) {
      actor.update(player,dt,false);
      const a = player.facing+player.orbit;
      const y = player.y+(player.riding?1.628:1.596), d=player.portraitZoom;
      camera.position.set(player.x+Math.sin(a)*d,y+player.portraitTilt*d,player.z-Math.cos(a)*d);
      camera.lookAt(player.x,y,player.z);
    } else if (player.firstPerson) {
      phase = player.stride * Math.PI * 2;
      sway += (Math.min(1, player.speed / 1.55) - sway) * (1 - Math.exp(-16 * dt));
      const eye = player.eyePose(phase, reduced.matches || sway < 0.01 ? 0 : sway);
      if(matched?.bias){
        const d=Math.hypot(player.x-matched.x,player.z-matched.z);
        const bias=matched.bias*Math.max(0,1-d/1.6);
        eye.y+=bias;eye.ty+=bias;
        if(d>1.6)matched.bias=0;
      }
      camera.position.set(eye.x, eye.y, eye.z);
      camera.lookAt(eye.tx, eye.ty, eye.tz);
      actor.update(player, dt, true);
    } else {
      const pose = player.camera(dt,camera.aspect);
      camera.position.set(pose.x, pose.y, pose.z);
      if(!reduced.matches&&!pose.hide){
        const weight=Math.min(1,player.speed/1.53)*(1-player.prone)*(player.riding?0:1);
        const wave=player.stride*Math.PI*2;
        const horizontal=.024*Math.sin(wave)*weight+(player.cinema?.008*Math.sin(t*2.83):0);
        camera.position.x+=Math.cos(player.lookYaw)*horizontal;
        camera.position.z+=Math.sin(player.lookYaw)*horizontal;
        camera.position.y+=.019*weight*Math.sin(2*wave)+(player.cinema?.008*Math.sin(t*2.1):0);
      }
      camera.lookAt(pose.tx, pose.target, pose.tz);
      actor.update(player, dt, pose.hide);
    }
    if (stream) {
      try {
        if (stream.update()) {
          renderer.render(stream.scene, camera);
          return true;
        }
      } catch (e) {
        fallback(
          e instanceof Error && /^(Akses|Kuota|Waktu|Data)/.test(e.message) ? e.message : mapFailure(),
        );
      }
      if (stream) return false;
    }
    const overhead=panorama&&!film&&!study;
    const watch=overhead && player.z < -525;
    if(overhead){
      actor.root.visible=false;
      const bank=player.x>river.x-70 && player.z>-180;
      const x=bank ? river.x+riverX(player.z-river.z-34) : player.x;
      const z=player.z-(bank?34:0);
      const r=watch?162:bank?42:66,a=player.lookYaw+.22*Math.sin(t*.08);
      camera.position.set(x-r*Math.sin(a),player.y+r*(.78+player.lookPitch*.44),z+r*Math.cos(a));
      camera.lookAt(x,player.y+2,z);
    }
    lod(focus);
    for (const mesh of skyline) {
      mesh.renderOrder=-4;mesh.visible=camera.position.y<70;
      mesh.position.copy(camera.position);
      mesh.updateMatrix();
    }
    camera.updateMatrixWorld();
    const conditions = weather(focus, camera, t, quality, study);
    if(scene.fog instanceof T.Fog){
      const range=atmosphereRange(conditions.fog,quality);
      const k=Math.min(1,Math.max(0,(Math.hypot(focus.x,focus.z)-470)/110));
      scene.fog.near=range.near;
      scene.fog.far=overhead?Math.max(range.far,watch?440:235):range.far+(165-range.far)*k*(1-conditions.fog);
    }
    wetMaterials?.(conditions.water);
    expedition(camera,conditions,t,overhead);
    updateAsia(focus,t,conditions,quality,!!gpu);
    leaves(focus,t,conditions,quality);
    life(film?{x:film.x,z:film.z,cinema:false}:player,camera,dt,conditions,study||!!film&&!simulation,!!film&&simulation);
    neighbourhood(focus,camera,conditions,!study&&(film?simulation:effects.life));
    actor.shadows(conditions.dir, conditions.shadow,conditions.day);
    if(gpu && t-shadowTick>(quality==='Tinggi'?.1:quality==='Sedang'?.24:.45)){
      gpu.shadowMap.needsUpdate=true;
      shadowTick=t;
    }

    clouds.position.copy(camera.position);
    const tier=film||study?1:balance.k;
    const passQuality=tier<.84?'Rendah':quality;
    const enabled=!!gpu&&effects.natural;
    const reflected=mirror.update(camera,conditions,t,passQuality,enabled&&effects.reflections&&tier>.67);
    let post='off';
    if(optics&&enabled){
      post=optics.draw(scene,camera,conditions,passQuality,scale,reduced.matches?0:player.turning,tier>.67);
    }else renderer.render(scene,camera);
    if(canvas.dataset.mirror!==reflected)canvas.dataset.mirror=reflected;
    if(canvas.dataset.light!==post)canvas.dataset.light=post;
    if (gpu && !film && !study && t>1) {
      elapsed += dt;
      frames++;
      if (elapsed > 2.4) {
        const old=balance.k;
        balance=adjust(old,frames/elapsed,balance.good);
        if (Math.abs(balance.k-old)>.001) resize();
        elapsed=0;frames=0;
      }
    }
    return true;
  }
  await next('Memeriksa material dan jalur awal…');
  let timeout: number | undefined;
  const complete = await Promise.race([
    Promise.all(textureLoads).then(() => true),
    new Promise<false>((r) => (timeout = window.setTimeout(() => r(false), 9500))),
  ]);
  clearTimeout(timeout);
  if (!complete || textureErrors.length)
    warn('Sebagian tekstur belum termuat. Periksa koneksi dan muat ulang untuk detail penuh.');
  await next('Menyiapkan tampilan 3D…');
  while (!draw(0.016, 0)) await frame();
  player.connected=!stream;
  player.ready();
  return {
    draw,aerial,
    studyView,filmView,matchView,
    panStudy,
    change,
    get mode() {
      return stream ? 'Google Maps 3D' : 'Rekonstruksi · Perkiraan';
    },
    get credits() {
      return stream?.credits();
    },
    backend: gpu ? 'WebGL 2' : 'Canvas CPU',
    diagnostics() {
      const { blocked } = blockedSamples();
      return { blocked, obstacles: colliders.length, ground: groundY(player.x, player.z) };
    },
    dispose() {
      removeEventListener('resize', resize);
      removeEventListener('offline', offline);
      actor.dispose();
      scene.add(actor.root);
      stream?.dispose();
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh || obj instanceof T.LineSegments) {
          if(obj instanceof T.InstancedMesh)obj.dispose();
          obj.geometry.dispose();
          obj.material.map?.dispose();
          obj.material.normalMap?.dispose();
          obj.material.roughnessMap?.dispose();
          obj.material.dispose();
        }
      });
      meshes.length = 0;
      optics?.dispose();
      mirror.dispose();
      sun.shadow.dispose();
      gpu?.dispose();
      scene.clear();
    },
  };
}
