import * as T from 'three';

// NormalGL + packed AO (R), roughness (G). These are linear data, unlike base colour.
export const finishes = {roof:.63,palm:.78,gravel:.65,grass:.49,cement:.37,asphalt:.57};
export function splitMaps(buffer){
 const bytes=new DataView(buffer), images=[];
 let p=0;
 for(let i=0;i<2*Object.keys(finishes).length;i++){
   const n=bytes.getUint32(p,true);p+=4;
   if(n<12 || n>buffer.byteLength-p || bytes.getUint32(p+8)!==0x57454250)
     throw Error('Data WebP rusak');
   images.push(new Blob([new Uint8Array(buffer,p,n)],{type:'image/webp'}));p+=n;
 }
 if(p!==buffer.byteLength)throw Error('Versi material berbeda');
 return images;
}
async function decode(blob){
 const url=URL.createObjectURL(blob);
 try{
   const t=await new T.TextureLoader().loadAsync(url);
   t.colorSpace=T.NoColorSpace;
   t.wrapS=t.wrapT=T.RepeatWrapping;
   t.anisotropy=2;
   return t;
 }finally{URL.revokeObjectURL(url)}
}
export async function loadPBR(mats,meshes,canvas){
 const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),9000);
 try{
   const r=await fetch(new URL('./materials.bin',import.meta.url),{signal:abort.signal});
   if(!r.ok)throw Error(String(r.status));
   const maps=await Promise.all(splitMaps(await r.arrayBuffer()).map(decode));
   let i=0;
   for(const [key,strength] of Object.entries(finishes)){
     const base=mats[key];
     // Preserve the road's custom rain and puddle shader.
     const mat=base.isMeshStandardMaterial?base:new T.MeshStandardMaterial({
       map:base.map,side:base.side,vertexColors:true,metalness:0,color:base.color
     });
     if(mat!==base){
       mats[key]=mat;
       for(const [o] of meshes)if(o.material===base)o.material=mat;
       base.dispose();
     }
     mat.normalMap=maps[i++];mat.normalScale.setScalar(strength);
     mat.roughnessMap=mat.aoMap=maps[i++];mat.aoMapIntensity=.58;
     mat.needsUpdate=true;
   }
   canvas.dataset.pbr=String(i/2);
   let previous=-1;
   return wet=>{
     if(previous===wet)return;
     previous=wet;
     for(const key of ['gravel','grass','roof','cement','palm']){
       const absorb=key==='gravel'?.27:key==='roof'?.10:.16;
       mats[key].color.setScalar(1-wet*absorb);
       mats[key].roughness=1-wet*(key==='roof'?.31:.19);
     }
   };
 }catch(err){
   canvas.dataset.pbr='fallback';
   console.warn('Menggunakan material dasar.',err);
 }finally{clearTimeout(timeout)}
}
