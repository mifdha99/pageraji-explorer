import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { assets, settings } from './config';
import { clamp } from './geo';
import { canvasMap, imageMap } from './kit.js';
import type { Explorer } from './controller';
import { slopeAt } from './surface';
export async function avatar() {
  const ctrl = new AbortController(),
    timer = setTimeout(() => ctrl.abort(), 18000);
  try {
    const res = await fetch(assets('penjelajah.glb'), { signal: ctrl.signal });
    if (!res.ok) throw Error();
    const file = await new GLTFLoader().parseAsync(await res.arrayBuffer(), '');
    const model = file.scene,
      mixer = new T.AnimationMixer(model);
    const cloth = imageMap('kain');
    model.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.receiveShadow = true;
        if (o.material.name === 'Kain') {
          o.material.map = cloth;
          o.material.needsUpdate = true;
        }
      }
    });
    // The walk cycle was authored on a flat floor. Align shoes to the terrain
    // tangent at the root, counter-rotating the upper body to retain balance.
    const upright = new T.Vector3(0, 1, 0),
      align = new T.Quaternion();
    const yaw = new T.Quaternion(),
      correction = new T.Quaternion(),
      chest = model.getObjectByName('Chest')!;
    const upZ = new T.Vector3(0, 0, 1),
      normal = new T.Vector3();
    const originalChest = chest.quaternion.clone();
    let slope = slopeAt(0, 0);
    const [idle, walk, run] = ['Idle', 'Walk', 'Run'].map((name) =>
      mixer.clipAction(T.AnimationClip.findByName(file.animations, name)!).play(),
    );
    // A compact contact shadow follows the same slope as the walking plane.
    const contact = new T.Mesh(
      new T.PlaneGeometry(1.26, 1.07),
      new T.MeshBasicMaterial({
        map: canvasMap(96, 96, (c: CanvasRenderingContext2D) => {
          const g = c.createRadialGradient(48, 48, 0, 48, 48, 48);
          g.addColorStop(0, '#151323cc');
          g.addColorStop(0.52, '#211d2c66');
          g.addColorStop(1, '#16132200');
          c.fillStyle = g;
          c.fillRect(0, 0, 96, 96);
        }),
        transparent: true,
        depthWrite: false,
      }),
    );
    contact.quaternion.setFromUnitVectors(
      new T.Vector3(0, 0, 1),
      new T.Vector3(-slope.x, 1, -slope.z).normalize(),
    );
    // Project a soft, articulated silhouette onto the local ground tangent.
    const root = new T.Group();
    root.add(model, contact);
    const ink = canvasMap(128, 128, () => {});
    ink.name = 'cast';
    const silhouette = new T.Mesh(
      new T.PlaneGeometry(3.2, 3.2),
      new T.MeshBasicMaterial({ map: ink, transparent: true, depthWrite: false, opacity: 0.38 }),
    );
    silhouette.quaternion.copy(contact.quaternion);
    silhouette.position.set(-0.7, 0.019 - 0.7 * slope.x - 0.35 * slope.z, -0.35);
    root.add(silhouette);
    const pen = (ink.image as HTMLCanvasElement).getContext('2d', { willReadFrequently: true })!;
    const paths: [string[], number][] = [
      [['Pelvis', 'Chest', 'Head'], 16],
      [['Rucksack', 'Chest'], 19],
      [['Head'], 13],
    ];
    for (const side of ['L', 'R']) {
      paths.push(
        [['Thigh' + side, 'Calf' + side, 'Shoe' + side], 6.5],
        [['UpperArm' + side, 'Forearm' + side], 6],
      );
    }
    const limbs = paths.map(([names, size]) => ({
      nodes: names.map((n) => model.getObjectByName(n)!),
      size,
    }));
    const v = new T.Vector3();
    let previous = -1;
    let sx = 0.84,
      sz = 0.4;
    function shadows(direction: T.Vector3, intensity: number) {
      silhouette.material.opacity = 0.38 * intensity;
      const x = direction.x / Math.max(0.85, direction.y),
        z = direction.z / Math.max(0.85, direction.y);
      if (x === sx && z === sz) return;
      sx = x;
      sz = z;
      silhouette.position.set(-0.88 * x, 0.019 - 0.88 * (x * slope.x + z * slope.z), -0.88 * z);
      previous = -1;
      project();
    }
    function project() {
      if (current < 0.02 && previous >= 0 && previous < 0.02) return;
      previous = current;
      root.updateMatrixWorld(true);
      pen.clearRect(0, 0, 128, 128);
      pen.strokeStyle = '#121924';
      pen.lineCap = 'round';
      pen.lineJoin = 'round';
      for (const { nodes, size } of limbs) {
        pen.beginPath();
        pen.lineWidth = size;
        nodes.forEach((n, i) => {
          v.setFromMatrixPosition(n.matrixWorld).sub(root.position);
          const extra = n.name === 'Head' ? 0.155 : 0;
          const x = 64 + 40 * (v.x - sx * (v.y + extra - 0.88)),
            y = 64 + 40 * (v.z - sz * (v.y + extra - 0.88));
          if (i) pen.lineTo(x, y);
          else {
            pen.moveTo(x, y);
            pen.lineTo(x + 0.1, y);
          }
        });
        pen.stroke();
      }
      ink.needsUpdate = true;
    }
    let current = 0;
    function update(p: Explorer, dt: number, hide: boolean) {
      if (root.position.x !== p.x || root.position.z !== p.z) {
        slope = slopeAt(p.x, p.z);
        contact.quaternion.setFromUnitVectors(upZ, normal.set(-slope.x, 1, -slope.z).normalize());
        align.setFromUnitVectors(upright, normal);
        silhouette.quaternion.copy(contact.quaternion);
        silhouette.position.set(-0.88 * sx, 0.019 - 0.88 * (sx * slope.x + sz * slope.z), -0.88 * sz);
      }
      root.position.set(p.x, p.y + 0.003, p.z);
      yaw.setFromAxisAngle(upright, -p.facing);
      model.quaternion.copy(align).multiply(yaw);
      model.visible = !hide;
      contact.position.y = 0.013;
      current += (p.speed - current) * (1 - Math.exp(-dt * 23));
      const move = clamp(current / 0.48, 0, 1),
        fast = clamp((current - 1.8) / 1.9, 0, 1);
      idle.weight = 1 - move;
      walk.weight = move * (1 - fast);
      run.weight = move * fast;
      walk.timeScale = clamp(current / settings.motion.walk, 0.23, 1.3);
      run.timeScale = clamp(current / settings.motion.run, 0.54, 1.12);
      chest.quaternion.copy(originalChest);
      mixer.update(dt);
      originalChest.copy(chest.quaternion);
      correction.copy(yaw).invert().multiply(align).multiply(yaw).invert();
      chest.quaternion.premultiply(correction);
      project();
    }
    return {
      root,
      update,
      shadows,
      dispose() {
        mixer.stopAllAction();
        mixer.uncacheRoot(model);
      },
    };
  } catch {
    throw new Error('Karakter 3D gagal dimuat. Periksa koneksi lalu coba lagi.');
  } finally {
    clearTimeout(timer);
  }
}
