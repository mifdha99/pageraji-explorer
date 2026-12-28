import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {splitMaps,finishes} from '../src/pbr.js';
import {batchStatic,shoots} from '../src/instances.js';
import {mainX,roadDistance} from '../src/geo';
import {keepClear} from '../src/section';

test('Enam pasang normal dan AO/kekasaran, paket terpotong atau berlebih ditolak',()=>{
 const raw=readFileSync('src/materials.bin'),copy=Uint8Array.from(raw);
 const maps=splitMaps(copy.buffer);
 assert.equal(Object.keys(finishes).length,6);
 assert.equal(maps.length,12);
 assert(maps.every(b=>b.size>512&&b.type==='image/webp'));
 assert.throws(()=>splitMaps(copy.slice(0,-1).buffer));
 assert.throws(()=>splitMaps(Uint8Array.from([...copy,1]).buffer));
});

test('Rumpun mengikuti bahu dan tetap di luar jalur masuk',()=>{
 let count=0;
 for(const [z,dx] of [[90,-3.45],[87,-4.25],[-1.18,3.42],[-51.6,-3.05]]){
   const x=mainX(z)+dx;
   const result=shoots(x,z,.77);
   assert.deepEqual(result,shoots(x,z,.77));
   for(const [a,b,c,yaw,s,d] of result){
     assert([a,b,c,yaw,s,d].every(Number.isFinite));
     assert(roadDistance(a,c)>.65&&!keepClear(a,c));
     assert(Math.abs(c-z)<.5&&s>0&&d>=1&&d<=3);
     count++;
   }
 }
 assert(count>0);
});

test('Instancing menjaga posisi, kemiringan, skala dan jangkauan',()=>{
 const layer=new T.Group(),geom=new T.BoxGeometry(),mat=new T.MeshBasicMaterial();
 const info={dataset:{} as Record<string,string>};
 const matrices:T.Matrix4[]=[];
 for(const x of [2,5,100]){
   const m=new T.Mesh(geom,mat);
   m.position.set(x,2,-1);m.rotation.set(.06,.12,.08);m.scale.set(1.3,2,.7);
   m.userData.range=20;m.updateMatrix();matrices.push(m.matrix.clone());layer.add(m);
 }
 const refresh=batchStatic(layer,info);
 assert.equal(layer.children.length,1);
 const mesh=layer.children[0] as T.InstancedMesh;
 assert(mesh.isInstancedMesh&&mesh.layers.isEnabled(1));
 refresh({x:0,z:0},'Tinggi',1);assert.equal(mesh.count,2);
 const m=new T.Matrix4();mesh.getMatrixAt(1,m);
 assert(m.elements.every((v,i)=>Math.abs(v-matrices[1].elements[i])<1e-5));
 refresh({x:100,z:0},'Rendah',.85);assert.equal(mesh.count,1);
 mesh.getMatrixAt(0,m);assert.equal(m.elements[12],100);
 refresh({x:210,z:0},'Rendah',.85);assert.equal(mesh.visible,false);
 assert.equal(info.dataset.activeInstances,'0');
});

test('Kepadatan bertingkat saat kamera tetap di tempat',()=>{
 const layer=new T.Group(),geom=new T.BoxGeometry(),mat=new T.MeshBasicMaterial();
 geom.name='grass_clump';
 for(const z of [-1.18,-1.67]){
   const o=new T.Mesh(geom,mat);o.position.set(mainX(z)+3.42,0,z);
   o.userData.range=25;layer.add(o);
 }
 const refresh=batchStatic(layer,{dataset:{}});
 const counts=['Rendah','Sedang','Tinggi','Rendah'].map(q=>{
   refresh({x:0,z:0},q,1);return (layer.children[0] as T.InstancedMesh).count;
 });
 assert(counts[0]>2&&counts[0]<counts[1]&&counts[1]<counts[2]);
 assert.equal(counts[0],counts[3]);
});
