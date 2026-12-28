import * as T from 'three';
import {mainX,height,roadDistance,obstacle} from './geo';
import {keepClear} from './section';

// Short paired shoots along recorded verges, never across a driveway.
// Stable order means a quality change adds density without moving any stem.
export function shoots(x0,z0,scale){
 const offset=x0-mainX(z0),points=[];
 for(let i=0;i<6;i++){
   const a=z0*3.93+i*2.39996;
   const z=z0+(i%2?-1:1)*(.145+.061*i);
   const x=mainX(z)+offset+.135*Math.sin(a);
   if(roadDistance(x,z)<=.65||keepClear(x,z)||obstacle(x,z,.18))continue;
   points.push([x,height(x,z)-.024,z,a,scale*(.49+.18*Math.cos(a)),1+(i>>1)]);
 }
 return points;
}
export function batchStatic(layer,canvas){
 const groups=new Map(), batches=[];
 for(const o of layer.children){
   if(!o.isMesh||!o.userData.range)continue;
   o.layers.enable(1);
   if(!groups.has(o.geometry))groups.set(o.geometry,[]);
   groups.get(o.geometry).push(o);
 }
 let total=0,extra=0;
 for(const [geom,items] of groups){
   if(items.length<2)continue;
   const entries=[];
   for(const o of items){
     o.updateMatrix();
     entries.push({world:o.matrix.clone(),range:o.userData.range,min:0});
     if(geom.name==='grass_clump'){
       for(const [x,y,z,a,s,min] of shoots(o.position.x,o.position.z,o.scale.x)){
         const world=new T.Matrix4().makeRotationY(a).scale(new T.Vector3(s,s,s)).setPosition(x,y,z);
         entries.push({world,range:18,min});extra++;
       }
     }
     layer.remove(o);
   }
   const mesh=new T.InstancedMesh(geom,items[0].material,entries.length);
   mesh.name=items[0].name;
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
   mesh.receiveShadow=true; mesh.layers.enable(1);
   layer.add(mesh);batches.push({mesh,entries});total+=entries.length;
 }
 canvas.dataset.instances=String(total);canvas.dataset.batches=String(batches.length);
 canvas.dataset.shoots=String(extra);
 let lastX=Infinity,lastZ=0,prev='';
 return (focus,q,factor)=>{
   if(q===prev && (lastX-focus.x)**2+(lastZ-focus.z)**2<.49)return;
   lastX=focus.x;lastZ=focus.z;prev=q;
   const density=q==='Tinggi'?3:q==='Sedang'?2:1;
   let visible=0;
   for(const {mesh,entries} of batches){
     let count=0,near=Infinity;
     for(const {world,range,min} of entries){
       if(min>density)continue;
       const e=world.elements,d=(e[12]-lastX)**2+(e[14]-lastZ)**2;
       if(d>(range*factor)**2)continue;
       near=Math.min(near,d);mesh.setMatrixAt(count++,world);
     }
     mesh.visible=count>0;
     mesh.count=count;visible+=count;
     if(count){
       mesh.instanceMatrix.needsUpdate=true;
       mesh.computeBoundingSphere();
       mesh.boundingSphere.radius+=.3;
       mesh.castShadow=near<(q==='Tinggi'?36:19)**2;
     }
   }
   canvas.dataset.activeInstances=String(visible);
 };
}
