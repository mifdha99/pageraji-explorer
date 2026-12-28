import {batchStatic} from './instances.js';
// Asia 3D Assets by PandhuWibowo, CC BY 4.0. Provenance and adaptations in ASIA.md.
// One shared material. Each object type retains just one indexed buffer on the GPU.
import * as T from 'three';
import {gunzipSync} from 'three/addons/libs/fflate.module.js';
import {groundY, height, mainX, obstacle, roadDistance} from './geo';
import {river,field} from './trek.js';
import {riverX,width,waterY} from './paths.js';

const sources = new Map();
let layer, material, refresh;
const clock={value:0}, wind={value:0};
function unpack(input){
 const a=gunzipSync(input);
 const bytes=new DataView(a.buffer,a.byteOffset,a.byteLength), size=bytes.getUint32(0,true);
 const table=JSON.parse(new TextDecoder().decode(a.subarray(4,4+size)));
 let ptr=4+size;
 function data(type,count){
   const s=ptr;ptr+=type.BYTES_PER_ELEMENT*count;
   if(ptr>a.length)throw new Error('Data aset tidak lengkap');
   return new type(a.slice(s,ptr).buffer);
 }
 for(const [key,[n,m,lo,range]] of Object.entries(table)){
   const p=data(Uint16Array,3*n),uv=data(Uint16Array,2*n),norm=data(Int8Array,3*n);
   const col=data(Uint8Array,3*n),flex=data(Uint8Array,n),idx=data(Uint16Array,m);
   const g=new T.BufferGeometry(),attr=(name,v,s)=>g.setAttribute(name,new T.BufferAttribute(v,s));
   attr('position',Float32Array.from(p,(x,i)=>lo[i%3]+x*range[i%3]/65535),3);
   attr('normal',Float32Array.from(norm,x=>x/127),3);
   // Ambient occlusion under the shop awning. The front of each shelf gets
   // more daylight than the recessed goods. Use the same colours in Canvas.
   const shade=key==='store_shelf'?.27:['goods_sack','gas_cylinder','wooden_crate','plastic_stool'].includes(key)?.38:
     ['tea_bottle','coffee_sachets','energy_drink','instant_noodle_pack','instant_noodle_cup','water_gallon','condensed_milk'].includes(key)?.61:1;
   const rgb=Float32Array.from(col,x=>(x/255)**2*shade);
   for(let j=0;j<n;j++){
     const v=3*j, y=lo[1]+range[1]*p[v+1]/65535;
     if(key==='banana_plant' && flex[j]===0 && y<3.2 && rgb[v+1]>rgb[v]){
       // Dry, fibrous sheaths at the base of living pseudostems.
       const fade=Math.min(1,Math.max(0,(2.65-y)*.49));
       rgb[v]*=1+fade*.35;rgb[v+1]*=1-fade*.53;rgb[v+2]*=1-fade*.24;
     }
     if(key==='store_shelf')for(let k=0;k<3;k++)rgb[v+k]*=.45+.55*p[v+2]/65535;
   }
   attr('color',rgb,3);
   attr('uv',Float32Array.from(uv,x=>x/65535),2);
   g.setAttribute('sway',new T.BufferAttribute(flex,1,true));
   g.setIndex(new T.BufferAttribute(idx,1));g.computeBoundingSphere();g.name=key;
   sources.set(key,g);
 }
 if(ptr!==a.length || sources.size!==29)throw new Error('Versi aset berbeda');
}
export async function loadAsia(scene,canvas){
 const ac=new AbortController(),id=setTimeout(()=>ac.abort(),14000);
 sources.clear();layer=refresh=undefined;
 try{
   const [geo,img]=await Promise.all([
     fetch(new URL('./asia.bin',import.meta.url),{signal:ac.signal}),
     fetch(new URL('./asia.webp',import.meta.url),{signal:ac.signal})]);
   if(!geo.ok||!img.ok)throw new Error('Paket belum tersedia');
   const [buffer,blob]=await Promise.all([geo.arrayBuffer(),img.blob()]);
   const url=URL.createObjectURL(blob);let map;
   try{map=await new T.TextureLoader().loadAsync(url)}finally{URL.revokeObjectURL(url)}
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;
   unpack(new Uint8Array(buffer));
   material=new T.MeshLambertMaterial({side:T.DoubleSide,map,vertexColors:true,alphaTest:.37});
   material.onBeforeCompile=shader=>{
     Object.assign(shader.uniforms,{villageTime:clock,villageWind:wind});
     shader.vertexShader='attribute float sway; uniform float villageTime, villageWind;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
       #include <begin_vertex>
       vec4 anchor=vec4(position,1.);
       #ifdef USE_INSTANCING
         anchor=instanceMatrix*anchor;
       #endif
       vec3 ptA=(modelMatrix*anchor).xyz;
       float phaseA=dot(ptA.xz,vec2(.59,.28))+villageTime*1.33;
       float strengthA=sway*(.045+.18*villageWind)*(.73*sin(phaseA)+.27*sin(2.9*phaseA));
       transformed.xz+=strengthA*vec2(.79,.46);
       transformed.y-=abs(strengthA)*.15;
     `);
   };
   layer=new T.Group();layer.name='Asia 3D Assets • PandhuWibowo';scene.add(layer);
   canvas.dataset.asia=String(sources.size);
 }catch(e){
   sources.clear();canvas.dataset.asia='fallback';console.warn('Menggunakan bentuk lokal Pageraji.',e);
 }finally{clearTimeout(id)}
}
export const readyAsia=()=>!!layer && sources.size>0;
export function place(key,x,y,z,yaw=0,size=1,range=40,parent=layer){
 if(!readyAsia())return null;
 const g=sources.get(key);
 if(!g)throw new Error('Model tidak dikenal '+key);
 const o=new T.Mesh(g,material);
 o.name='Asia/'+key;o.castShadow=true;o.receiveShadow=true;
 o.position.set(x,y,z);o.rotation.order='YXZ';o.rotation.y=yaw;
 o.scale.setScalar(size);o.userData.range=range;
 parent.add(o);return o;
}
// GP faces south. All local offsets follow the existing foundation and its yaw.
export function goods(p){
 if(!readyAsia())return;
 const add=(name,u,h,v,s=1,yaw=0,r=17)=>{
  const [x,z]=p.xz(u,v);
  return place(name,x,p.level+.24+h,z,p.yaw+yaw,s,r)
 };
 add('store_shelf',-1.17,0,2.29,1.23,0,28);
 add('goods_sack',-1.40,0,2.917,.82,.08);
 add('wooden_crate',-.25,0,2.67,.86,-.12);
 add('plastic_stool',1.77,0,2.36,.93);
 add('gas_cylinder',-.30,0,3.18,1.0);
 for(let i=0;i<3;i++)add('water_gallon',-1.61+i*.35,.005,3.46,1.06);
 for(let i=0;i<5;i++)add('coffee_sachets',-1.84+.182*i,2.128,3.84,1.05);
 const stock=['tea_bottle','tea_bottle','energy_drink','energy_drink','condensed_milk',
   'instant_noodle_pack','instant_noodle_cup','fish_sauce','chili_sauce','tea_bottle'];
 stock.forEach((k,i)=>add(k,.25+i*.17,1.145,3.17+.046*Math.sin(3*i),1,0,15));
 for(let i=0;i<3;i++)add('instant_noodle_pack',.39+i*.154,1.145,3.404,1,-.12,13);
}
export function parked(p,helmet){
 if(!readyAsia() || (p.x!==5.64 && p.x!==-8.12))return false;
 // Heading of the catalogue is +Z. The old bike uses a longitudinal X axis.
 const yaw=p.yaw-Math.PI/2,ax=.62*Math.sin(yaw),az=.62*Math.cos(yaw);
 const a=groundY(p.x+ax,p.z+az),b=groundY(p.x-ax,p.z-az);
 const bike=place(helmet?'maxi_scooter_elegant':'underbone_motorcycle',p.x,(a+b)/2+.009,p.z,yaw,helmet?.96:1,49);
 bike.rotation.x=-Math.atan2(a-b,1.24);
 if(helmet)place('ojol_helmet',p.x-.27*Math.sin(yaw),bike.position.y+.87,p.z-.27*Math.cos(yaw),yaw+.18,.93,23);
 return true;
}
export function accents(canvas,gpu){
 if(!readyAsia())return;
 // Groupings match the left verge near the green house, bank, GP and white wall.
 for(const [z,offset,scale] of [[90,-3.45,.47],[89,-3.74,.4],[87,-4.25,.89],[86.4,-4,.97],[85.8,-4.3,.91],[84.7,-4.19,.73],
 [93,3.67,.47],[88,3.73,.35],[87.28,4,.69],[83.41,3.18,.54],[80.4,3.31,.51],
 [-.12,3.16,.41],[-1.18,3.42,.76],[-1.67,3.28,.65],[-2.16,3.46,.53],[-2.59,3.62,.44],[-4.25,3.38,.94],[-5,3.4,.86],
 [-43.3,3.53,.77],[-44.5,3.59,.79],[-46.7,-3.1,.33],[-51.6,-3.05,.37],[-52.75,-3.09,.35]]){
   const x=mainX(z)+offset;
   if(roadDistance(x,z)>.65&&!obstacle(x,z,.18))place('grass_clump',x,height(x,z)-.04,z,z*.77,scale,25);
 }
 // Keep the surveyed poles and continuous sagging wires. Only fit hardware at the service heads.
 for(const z of [-44.1,-18,66]){
   const x=mainX(z)-(z===-44.1?3.48:2.87);
   const head=place('utility_pole',x,height(x,z),z,Math.PI/2,.79,34);
   head.scale.set(.83,.795,.86);
 }
 // River is deliberately compressed. Put irregular stone groups by the existing rapids, never on the bridge.
 for(const [v,u,s] of [[-7,4.2,1.44],[-12,-11,1.76],[-19,-3.8,1.2],[-28,9,1.24],[-39,-6,1.71],[-51,1,1.5],[-62,7,1.85],[-78,3,1.15],[-94,-6,1.73],[-125,3,1.36],[-148,-4,1.44],[-176,6,1.55],[-207,-8,1.32],[9,-7,1.56],[16,2,1.3]]){
   const rock=place('boulders',river.x+riverX(v)+u,river.y+waterY(v)-.34,river.z+v,v*1.36,s,124);rock.scale.y*=1.18;
 }
 for(const [v,side,off,key,s] of [[-14,1,6,'bamboo_clump',1.15],[-26,-1,9,'mango_tree',1.22],[-38,1,4,'rain_tree',1.38],[-59,-1,10,'bamboo_clump',1.12],[-80,1,6,'mango_tree',1.2],[-101,-1,9,'rain_tree',1.1],[-125,1,6,'bamboo_clump',.99],[-166,-1,11,'rain_tree',1.26],[-205,1,7,'bamboo_clump',1.05],[12,-1,9,'mango_tree',1.13]]){
   const x=river.x+riverX(v)+side*(width(v)+off),z=river.z+v;
   place(key,x,field(x,z)-.16,z,v*.39,s,112);
 }
 if(gpu)refresh=batchStatic(layer,canvas);
}
export function updateAsia(focus,t,climate,q,gpu){
 if(!layer)return;
 clock.value=t;wind.value=climate.wind;
 const factor=gpu?(q==='Tinggi'?1.25:q==='Sedang'?1.05:.85):.75;
 refresh?.(focus,q,factor);
 for(const m of layer.children){
   if(m.isInstancedMesh)continue;
   const d2=(m.position.x-focus.x)**2+(m.position.z-focus.z)**2;
   m.visible=d2<(m.userData.range*factor)**2;
   m.castShadow=gpu && d2<(q==='Tinggi'?36:19)**2;
 }
}
