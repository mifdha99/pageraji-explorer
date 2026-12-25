import * as T from 'three';
import { settings, type Quality } from './config';
import { Explorer } from './controller';
import { avatar } from './avatar';
import { vehicles } from './vehicles.js';
import { roadMirror } from './reflections.js';
import { atmosphere } from './atmosphere.js';
import { buildings, utilities, outerHomes } from './buildings.js';
import { gardens, outerGardens, plantEdges, ricePlots } from './garden.js';
import { ground, lights, sky } from './terrain.js';
import { meshes, seedForLayer, flush, textureErrors, textureLoads, sin } from './kit.js';
import { colliders, foundations, groundY, height, blockedSamples, solid, westZ } from './geo';
import { mapFailure, mapProblem } from './mapPolicy';
function flag(scene: T.Scene, x: number, z: number, w: number, h: number) {
  solid(x, z, 0.12, 0.12, 0, h);
  const mast = new T.Mesh(
    new T.CylinderGeometry(0.025, 0.042, h, 7),
    new T.MeshLambertMaterial({ color: '#f0ede5' }),
  );
  mast.position.set(x, height(x, z) + h / 2, z);
  scene.add(mast);

  const mesh = new T.Group();
  for (let i = 0; i < 2; i++) {
    const g = new T.PlaneGeometry(w, w * 0.317, 18, 2);
    const m = new T.Mesh(
      g,
      new T.MeshLambertMaterial({ color: i ? '#fffaf3' : '#ec2932', side: T.DoubleSide }),
    );
    m.position.y = -i * w * 0.317;
    mesh.add(m);
  }
  mesh.position.set(x, height(x, z) + h - w * 0.18, z);
  mesh.rotation.y = 0.36;
  scene.add(mesh);
  return (t: number) =>
    mesh.children.forEach((m) => {
      const g = (m as T.Mesh).geometry,
        a = g.attributes.position;
      for (let k = 0; k < a.count; k++) {
        const u = (k % 19) / 18;
        a.setXYZ(
          k,
          u * w,
          -(Math.floor(k / 19) - 1) * w * 0.1585 - u * 0.164 + 0.04 * u * sin(u * 6 - t * 3),
          0.157 * sin(u * 8.5 - t * 3.64) * Math.sqrt(u),
        );
      }
      a.needsUpdate = true;
      g.computeVertexNormals();
    });
}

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
    camera = new T.PerspectiveCamera(55, 1, 0.045, 650);
  await next('Membentuk jalan dan permukaan tanah…');
  foundations();
  const clouds = sky(scene),
    light = lights(scene, renderer, true);
  ground(scene);
  seedForLayer(10876);
  ricePlots();
  flush(scene);
  await next('Menempatkan bangunan dan penghalang…');
  seedForLayer(126483);
  buildings();
  utilities();
  vehicles();
  flush(scene);
  const flags = [flag(scene, -39, westZ(-39) - 4.3, 1.24, 6.7)];
  await next('Menata pohon pisang, kelapa dan semak…');
  gardens();
  flush(scene);
  await next('Menyiapkan jalan dan rumah hingga 500 m…');
  outerHomes();
  flush(scene);
  await next('Menyiapkan kebun dan lampu jalan…');
  outerGardens();
  flush(scene);
  await next('Merapikan bahu jalan dan rumput…');
  plantEdges();
  flush(scene);
  const weather = atmosphere(scene, clouds, light, gpu);
  const mirror = roadMirror(gpu, scene, clouds);
  const skyline = meshes.filter(([, name]) => name === 'far').map(([mesh]) => mesh as T.Mesh);
  await next('Memuat karakter dan animasi…');
  const actor = await avatar();
  scene.add(actor.root);
  const sun = scene.children.find((s): s is T.DirectionalLight => s instanceof T.DirectionalLight)!;
  let scale = 1,
    viewRadius = 60,
    lastX = Infinity,
    lastZ = Infinity;
  let study = false,
    phase = 0,
    sway = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function updateLens() {
    const portrait = camera.aspect <= 1;
    const fov = study
      ? portrait
        ? 73
        : 65
      : player.firstPerson
        ? (portrait ? 81 : 69) + (player.zoom - settings.camera.distance) * 5
        : portrait
          ? 64
          : 55;
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }
  const viewpoint = settings.reference.junction;
  let azimuth = settings.reference.heading,
    elevation = settings.reference.tilt;
  function panStudy(dx: number, dy: number) {
    if (!study) return;
    azimuth -= dx * 0.13;
    elevation = Math.max(-62, Math.min(64, elevation + dy * 0.117));
  }
  function studyView(on: boolean) {
    if (!on) {
      azimuth = settings.reference.heading;
      elevation = settings.reference.tilt;
    }
    study = on;
    lastX = Infinity;
    resize();
  }
  function resize() {
    const w = canvas.clientWidth || innerWidth,
      h = canvas.clientHeight || innerHeight;
    camera.aspect = w / h;
    updateLens();
    camera.updateProjectionMatrix();
    const q = settings.quality[quality];
    if ('setMotionBudget' in renderer)
      renderer.setMotionBudget(quality === 'Tinggi' ? 188000 : quality === 'Sedang' ? 76000 : 73500);
    renderer.setPixelRatio(Math.min(scale, Math.sqrt(q.pixels / (w * h))));
    renderer.setSize(w, h, false);
  }
  function change(level: Quality) {
    lastX = Infinity;
    quality = level;
    const q = settings.quality[level];
    scale = Math.min(devicePixelRatio, q.ratio);
    viewRadius = gpu ? q.detail : Math.min(q.detail, 36);
    if (gpu) {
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
        name === 'verge' || name === 'padi' || name === 'litter'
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
    const focus = study ? viewpoint : player;
    actor.root.visible = !study;
    if (study) {
      const yaw = (azimuth * Math.PI) / 180;
      camera.position.set(focus.x, groundY(focus.x, focus.z) + 2.18, focus.z);
      camera.lookAt(
        focus.x + Math.sin(yaw),
        camera.position.y + Math.tan((elevation * Math.PI) / 180),
        focus.z - Math.cos(yaw),
      );
    } else if (player.firstPerson) {
      phase += (Math.min(4.5, player.speed) * dt * Math.PI) / (player.speed > 2.1 ? 1.28 : 0.7);
      sway += (Math.min(1, player.speed / 1.55) - sway) * (1 - Math.exp(-16 * dt));
      const eye = player.eyePose(phase, reduced.matches || sway < 0.01 ? 0 : sway);
      camera.position.set(eye.x, eye.y, eye.z);
      camera.lookAt(eye.tx, eye.ty, eye.tz);
      actor.update(player, dt, true);
    } else {
      const pose = player.camera(dt);
      camera.position.set(pose.x, pose.y, pose.z);
      camera.lookAt(player.x, pose.target, player.z);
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
    lod(focus);
    for (const mesh of skyline) {
      mesh.position.copy(camera.position);
      mesh.updateMatrix();
    }
    camera.updateMatrixWorld();
    const conditions = weather(focus, camera, t, quality, study);
    actor.shadows(conditions.dir, conditions.shadow);
    for (const move of flags) move(t * (0.43 + conditions.wind * 2.54));
    clouds.position.copy(camera.position);
    mirror.update(camera, conditions, t, quality, scale);
    renderer.render(scene, camera);
    if (!study && player.speed > 0.15) {
      elapsed += dt;
      frames++;
      if (elapsed > 2.4) {
        if (gpu && frames / elapsed < 27 && scale > 0.64) {
          scale = Math.max(0.64, scale * 0.84);
          resize();
        }
        elapsed = 0;
        frames = 0;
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
  player.ready();
  return {
    draw,
    studyView,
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
          obj.geometry.dispose();
          obj.material.map?.dispose();
          obj.material.normalMap?.dispose();
          obj.material.roughnessMap?.dispose();
          obj.material.dispose();
        }
      });
      meshes.length = 0;
      mirror.dispose();
      sun.shadow.dispose();
      gpu?.dispose();
      scene.clear();
    },
  };
}
