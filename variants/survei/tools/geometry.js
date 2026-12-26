import {landscape} from '../src/landscape';
// Use the same meshes as the explorer, but split houses at OSM boundaries
// before GPU batching. No avatar photos, music, Google layers or survey images.
import {Scene} from 'three';
import {meshes,mats,seedForLayer,flush,textureLoads,textureErrors} from '../src/kit';
import {vergeDetails} from '../src/roadside.js';
import {roadMargins} from '../src/corridor';
import {turnPoint} from '../src/junction';
import {sections} from '../src/ribbon';
import {access} from '../src/section';
import {ground} from '../src/terrain';
import {drainage} from '../src/drainage';
import {house,outerHouse,utilities,junction,fence} from '../src/buildings';
import {shop,edges85} from '../src/gedong';
import {vehicles} from '../src/vehicles';
import {gardens,outerGardens,plantEdges,orchardGaps} from '../src/garden';
import {foundations,homes,originalCount,roads,blockedSamples} from '../src/geo';
import {filmPose,stations,shots,testPaths} from '../src/film';
import boundary from '../src/boundary.json';
import {canopyAnchors,Plant} from '../src/botany';
import {mainX,height,groundY,obstacle} from '../src/geo';
import {regionalHeight} from '../src/surface';
import {area2} from '../src/footprint';
window.extract=async()=>{
 const scene=new Scene();
 foundations();
 const items=[],textures={},plots=[];
 function take(group,id,limit=535){
  flush(scene);
  for(const [obj,name] of meshes){
   if(['shadow','pools','far','cracks','litter'].includes(name))continue;
   const g=obj.geometry,s=g.boundingSphere;
   if(Math.hypot(s.center.x,s.center.z)>limit+s.radius||!g.index.count)continue;
   const key=id||Math.floor(s.center.x/100)+'_'+Math.floor(s.center.z/100);
   items.push({group,key,name,g});
  }
  scene.clear();meshes.length=0;
 }
 function building(b){
  if(b.id<originalCount)house(b);else outerHouse(b);
  const d=Math.hypot(b.x,b.z);
  const field=d<=100?'03 • Tapak 100 m':'04 • Tapak latar';
  take(field,String(b.osm),900);
  const tag=[12,14,15,16,28].includes(b.id)?'Interpretasi 2015':b.id===4?'Kandidat STA 1+100':'Estimasi';
  plots.push({...b,tag,area:Math.abs(area2(b.points))/2,d,elevation:regionalHeight(b.x,b.z)});
 }
 seedForLayer(71979);ground(scene);take('01 • Medan dan jalan');
 seedForLayer(10876);drainage();take('02 • Saluran');
 vergeDetails();take('19 • Detail koridor','Ruas 85');
 roadMargins();take('18 • Tepi dan akses','Ambang, bahu dan akses');
 seedForLayer(126483);homes.slice(0,originalCount).forEach(building);
 fence();junction();take('05 • Simpang','Gang barat');
 shop();take('06 • Toko GP','STA 1+200');
 edges85();take('07 • Tepi jalan','Talud dan pagar');
 utilities();take('08 • Jaringan listrik','Kabel dan tiang');
 vehicles();take('09 • Kendaraan','Sepeda motor');
 seedForLayer(84679);gardens();take('10 • Kebun inti');
 seedForLayer(81481);homes.slice(originalCount).forEach(building);
 seedForLayer(42361);outerGardens();take('11 • Vegetasi latar');
 plantEdges();take('12 • Rumput dan semak',undefined,140);
 seedForLayer(19771);orchardGaps();take('13 • Kebun latar');
 // Static editable versions of the moving WebGL foliage in the 100 m core.
 for(const [i,p] of canopyAnchors().entries()){
  if(Math.hypot(p.x,p.z)>102)continue;
  const plant=new Plant(4201+17*i);
  if(p.kind==='palm')plant.palm(p.h,p.span);else plant.banana(p.h);
  const g=plant.geometry();g.translate(p.x,height(p.x,p.z),p.z);
  items.push({group:'15 • Daun 3D',key:p.kind+' '+i,name:'leaf',g});
 }
 for(let block=-10;block<10;block++){
  const plant=new Plant(45190+block);
  for(let j=0;j<92;j++)for(const sign of [-1,1]){
   const z=block*10+j*10/92;
   if(access(sign,z))continue;
   for(const w of [2.77,3.59]){
    const x=mainX(z)+sign*(w+.085*Math.sin(j*4.16+w));
    if(!obstacle(x,z,.059))plant.grass(x,groundY(x,z)-.02,z,.225+.097*Math.sin(z*1.75+w)+.05*Math.sin(z*17),4);
   }
  }
  if(plant.ix.length)items.push({group:'16 • Rumput 3D',key:String(block),name:'leaf',g:plant.geometry()});
 }
 // Separate coordinates and collections. Never add scenery to village collision tests.
 const trips=[];
 for(const river of [true,false]){
  const {out,trail}=landscape(river);
  const group=river?'20 • Kali Logawa':'21 • Gunung Slamet';
  for(const {g,name,part} of out)items.push({group,key:part,name,g});
  const keys=Array.from({length:161},(_,i)=>{
    const m=i/160*trail.len,p=trail.pose(m),k=Math.max(0,(m-trail.len+12)/12);
    const heading=river?(m<19?.075:p.yaw+.51):p.yaw*(1-k)+3.31*k;
    const tilt=river?-.107:(p.tilt*.68+.064)*(1-k)-k*.124;
    return {x:p.x,y:p.y+1.74,z:p.z,heading:heading*180/Math.PI,tilt:tilt*180/Math.PI,fov:57};
  });
  trips.push({group,keys,points:trail.pts.map(p=>[p.x,-p.z,p.y+.14])});
 }
 await Promise.all(textureLoads);
 if(textureErrors.length)throw Error(textureErrors.join(','));
 for(const {name} of items){
  if(name in textures)continue;
  const tex=mats[name]?.map,im=tex?.image;
  textures[name]={alpha:mats[name]?.alphaTest||0};
  if(im?.src)textures[name].file=im.src.split('/').pop();
  else if(im?.toDataURL)textures[name].png=im.toDataURL('image/png').split(',')[1];
 }
 Object.assign(textures,{upland:{file:'grass_ground.webp',alpha:0},earth:{file:'brown_mud_dry.webp',alpha:0}});
 const coords=p=>[p[0],-p[1],regionalHeight(...p)+.09];
 const markers=stations.map(s=>({...s,camera:filmPose(s.id,0),gps:coords([s.rawX,s.rawZ])}));
 const paths=shots.map(s=>({...s,keys:Array.from({length:49},(_,i)=>filmPose(s.id,i/48))}));
 const guides={};
 for (const i of [0,1]){
   const r=roads[i],rows=sections(r.path,r.width,i);
   for(const side of [-1,1]){
     const name=(i?'Gang':'Gedong Papak')+(side>0?' • A':' • B');
     guides[name]=rows.map(row=>{const [x,h,z]=row.point(side*row.w);return [x,-z,groundY(x,z)+.078]});
   }
   if(!i)for(const m of markers){
      const r=rows.reduce((a,b)=>Math.abs(a.Z-m.z)<Math.abs(b.Z-m.z)?a:b);
      const u=r.w/Math.hypot(r.nx,r.nz);
      guides['Lebar 4,50 m • STA '+m.id]=[-1,1].map(s=>[r.X+s*u*r.nx,-(r.Z+s*u*r.nz),regionalHeight(r.X,r.Z)+.24]);
   }
 }
 const turns=Array.from({length:1971},(_,i)=>turnPoint(-79+i*.1));
 const conflict=turns.filter(p=>obstacle(p.x,p.z,.3));
 const walk=Array.from({length:41},(_,i)=>({x:3.87-2.07*i/40,z:-6.48-1.594*i/40}));
 const visitors=walk.filter(p=>obstacle(p.x,p.z,.236));
 const meta={trips,simulation:{conflict,visitors},guides,textures,plots,markers,paths,boundary:boundary.map(coords),axes:roads.map(r=>r.path.map(coords)),test:testPaths(),roadTest:blockedSamples(),entries:[]};
 let chunk=new Uint8Array(1500000),offset=0;
 async function send(){
  let s='';for(let i=0;i<offset;i+=32768)s+=String.fromCharCode(...chunk.subarray(i,Math.min(i+32768,offset)));
  await window.writePart(btoa(s));offset=0;
 }
 for(const {group,key,name,g} of items){
  const {position,color,uv}=g.attributes;
  meta.entries.push([group,key,name,position.count,g.index.count]);
  for(const field of [position.array,color.array,uv.array,new Uint32Array(g.index.array)]){
   if(!(field instanceof Float32Array||field instanceof Uint32Array))throw Error('format');
   const bytes=new Uint8Array(field.buffer,field.byteOffset,field.byteLength);
   for(let i=0;i<bytes.length;){
    const n=Math.min(bytes.length-i,chunk.length-offset);
    chunk.set(bytes.subarray(i,i+n),offset);offset+=n;i+=n;
    if(offset===chunk.length)await send();
   }
  }
 }
 if(offset)await send();
 return meta;
};
