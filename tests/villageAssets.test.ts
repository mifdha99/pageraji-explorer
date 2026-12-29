import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Box3, Mesh } from 'three';
import { foundations, obstacle, blockedSamples, roadDistance, groundY, height } from '../src/geo';
import { villageLayout, villageStops, addVillageObstacles } from '../src/villageLayout';
import { places } from '../src/radar';
import { Explorer } from '../src/controller';

test('desa.glb memuat 34 model yang semuanya dipakai, diberi kredit dan dapat didekode', async () => {
  const bin = readFileSync('public/assets/desa.glb');
  const credits = readFileSync('public/assets/asia-3d-CREDITS.txt','utf8');
  const models = new Set(villageLayout.map(o=>o.model));
  assert.equal(models.size, 34);
  assert.equal(villageLayout.length, 51);
  assert.match(credits,/PandhuWibowo/);
  assert.match(credits,/CC BY 4\.0/);
  // Node has no browser image decoder. Use a stub for textures only. Exercise
  // actual mesh decoding here and check the rendered textures in Chromium.
  const env = globalThis as unknown as Record<string,unknown>;
  const previous = [env.self,env.createImageBitmap];
  env.self = globalThis;
  env.createImageBitmap = async () => ({ width:1, height:1 });
  try {
    const bytes = Uint8Array.from(bin).buffer;
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const {scene} = await loader.parseAsync(bytes,'');
    assert.deepEqual(new Set(scene.children.map(c=>c.name)),models);
    for (const node of scene.children) {
      assert(credits.includes('('+node.name+')'));
      const bounds = new Box3().setFromObject(node,true);
      assert(bounds.max.y > .05 && bounds.max.y < 15 && !bounds.isEmpty(),node.name);
      node.traverse(m=>{
        if (!(m instanceof Mesh)) return;
        const g = m.geometry;
        assert(g.index.count >= 3 && g.attributes.color && g.attributes.normal, node.name);
      });
    }
  } finally {
    [env.self,env.createImageBitmap] = previous;
  }
});

test('penghalang desa menjauhi jalan dan tidak menutup tujuan peta', () => {
  foundations();
  for (const item of villageLayout) {
    assert(roadDistance(item.x,item.z) > 1.5, item.model);
    assert(!obstacle(item.x,item.z,.15), item.model);
  }
  addVillageObstacles();
  for (const i of villageLayout) {
    if (i.block) assert(obstacle(i.x,i.z,0),i.model);
    if (i.model === 'paddy_field') assert.equal(groundY(i.x,i.z),i.y);
  }
  const samples = blockedSamples();
  assert(samples.count > 15800);
  assert.equal(samples.blocked,0);
  const explorer = new Explorer();
  explorer.ready();
  assert.equal(villageStops.length,4);
  for (const p of places) assert(explorer.relocate(p), p.label);
  foundations();
  for (const i of villageLayout) {
    if (i.model === 'paddy_field') assert.equal(groundY(i.x,i.z),height(i.x,i.z));
  }
});
