import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { assets } from './config';
import { Plot, lamps } from './kit.js';
import { height, slopeAt } from './surface';
import { villageLayout, addVillageObstacles, type Placement } from './villageLayout';

// The pack is optional. A failed download must not leave invisible colliders.
export async function loadVillageAssets() {
  const abort = new AbortController();
  const timeout = setTimeout(() => abort.abort(), 12000);
  try {
    const response = await fetch(assets('desa.glb'), { signal: abort.signal });
    if (!response.ok) throw new Error('desa.glb HTTP ' + response.status);
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const { scene } = await loader.parseAsync(await response.arrayBuffer(), '');
    scene.updateMatrixWorld(true);
    const models = new Map(scene.children.map(child => [child.name, child]));
    const parts: T.Mesh[] = [];
    for (const item of villageLayout) {
      const model = models.get(item.model);
      if (!model) throw new Error('Model hilang: ' + item.model);
      const transform = placementMatrix(item);
      model.traverse(obj => {
        if (!(obj instanceof T.Mesh)) return;
        const g = staticGeometry(obj.geometry, transform.clone().multiply(obj.matrixWorld));
        const part = new T.Mesh(g, obj.material);
        part.matrixAutoUpdate = false;
        part.name = item.model;
        part.castShadow = !obj.material.transparent && item.range >= 30;
        part.receiveShadow = true;
        if (item.range >= 55) part.layers.enable(1);
        part.userData.range = item.range;
        parts.push(part);
      });
    }
    return parts;
  } finally {
    clearTimeout(timeout);
  }
}

function placementMatrix(item: Placement) {
  const m = new T.Matrix4().makeRotationY(item.yaw);
  // The pads, water surfaces and shop floor are level. Other props follow
  // the ground, including both axles of the parked vehicles.
  if (!item.levelBase && item.model !== 'paddy_field' && !item.shopFloor) {
    const slope = slopeAt(item.x, item.z);
    const normal = new T.Vector3(-slope.x,1,-slope.z).normalize();
    const tilt = new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0), normal);
    m.premultiply(new T.Matrix4().makeRotationFromQuaternion(tilt));
  }
  return m.setPosition(item.x,item.y,item.z);
}

// Both renderers use the same world-space buffers. The CPU rasterizer expects
// tightly packed floats and V measured from the bottom, unlike a glTF texture.
function staticGeometry(source: T.BufferGeometry, matrix: T.Matrix4) {
  const g = new T.BufferGeometry();
  for (const key of ['position','normal','color','uv']) {
    const input = source.getAttribute(key);
    if (!input) continue;
    const size = key === 'uv' ? 2 : 3;
    const attr = new T.BufferAttribute(new Float32Array(input.count*size), size);
    for (let i=0; i<input.count; i++) {
      if (size === 2) attr.setXY(i,input.getX(i),input.getY(i));
      else attr.setXYZ(i,input.getX(i),input.getY(i),input.getZ(i));
    }
    g.setAttribute(key,attr);
  }
  g.setIndex(source.index?.clone() ?? null);
  g.applyMatrix4(matrix);
  g.computeBoundingSphere();
  return g;
}

const bulbLocations: Record<string, [number,number]> = {
  warung: [.5, 2.18], guard_post: [0, 2.22], market_stall: [0, 1.89],
};

export function installVillageAssets(scene: T.Scene, parts: T.Mesh[], software: boolean) {
  for (const part of parts) {
    const uv = part.geometry.getAttribute('uv');
    if (software && uv) for (let i=0; i<uv.count; i++) uv.setY(i,1-uv.getY(i));
    scene.add(part);
  }
  addVillageObstacles();
  for (const item of villageLayout) {
    if (!item.block || item.shopFloor) continue;
    const p = new Plot(item.x,item.z,item.yaw);
    const [w,d] = item.block;
    if (item.levelBase) {
      const lift = item.y - height(item.x,item.z);
      p.level = height(item.x,item.z);
      p.box(0, lift/2, 0, w, lift, d, '#948870', 'cement', 1.5);
      // Align existing dusk lighting with the bulbs in the original GLBs.
      const bulb = bulbLocations[item.model];
      if (bulb) {
        const [x,z] = p.xz(0,bulb[0]);
        lamps.push([x,z,item.y + bulb[1] - height(x,z)]);
      }
    }
    p.ao(0,0,w*1.55+.4,d*1.55+.4,.033);
  }
}
