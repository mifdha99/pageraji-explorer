// raw is the text on each DPU frame. The lens is fitted independently to the
// OSM centre line and the visible landmarks. Do not move the basemap to the GPS.
import { toMeters, mainX, westZ, groundY, obstacle, roadDistance } from './geo';
export const stations = [
 {id:'1100',title:'Rumah hijau',raw:[-7.4017076,109.1585063],minute:695,z:97.2,offset:.36,heading:2.15,tilt:3.80,fov:60,eye:1.56,
  note:'Atap pelana di kiri, talud dan pagar tanaman di kanan. Tapak rumah masih dugaan.'},
 {id:'1200',title:'Toko GP',raw:[-7.4008282,109.1586699],minute:696,z:5.25,offset:.42,heading:9.28,tilt:3.30,fov:62,eye:1.58,
  note:'Toko di mulut gang, papan merah dan dinding berventilasi. Denah toko ditaksir terpisah dari rumah lama.'},
 {id:'1300',title:'Pagar putih',raw:[-7.4005421,109.1587141],minute:697,z:-36.3,offset:.46,heading:6.90,tilt:5.32,fov:62,eye:1.42,
  note:'Pagar bersegmen di kiri dan tajuk rapat di kanan. Panjang, tinggi dan posisi ujung pagar diperkirakan.'}
].map(s=>{
 const [x,z]=toMeters(s.raw[0],s.raw[1]);
 const cameraX=mainX(s.z)+s.offset;
 return {...s,x:cameraX,rawX:x,rawZ:z,delta:Math.hypot(cameraX-x,s.z-z)};
});
export const shots=[...stations.map(s=>({id:s.id,label:'1+'+s.id.slice(1)+' · '+s.title,duration:12})),
 {id:'west',label:'Gang barat',duration:16},{id:'north',label:'Jalan ke utara',duration:22}];
const smooth=(t:number)=>t*t*(3-2*t);
const rad=180/Math.PI;
export function filmPose(id:string,t:number){
 const k=smooth(Math.max(0,Math.min(1,t))),s=stations.find(q=>q.id===id);
 if(s){
  const z=s.z-k*(id==='1200'?9:13), x=mainX(z)+s.offset;
  const heading=id==='1200'?s.heading-46*k*k:s.heading+(id==='1100'?-12: -10)*k;
  return {portraitOffset:id==='1200'?-16*(1-k):id==='1100'?-10:-7,x,z,y:groundY(x,z)+s.eye,heading,tilt:s.tilt+(id==='1200'?1.36:-2.4)*k,fov:s.fov};
 }
 const lane=id==='west',z=lane?westZ(4-25*k):-9-51*k,x=lane?4-25*k:mainX(z);
 const heading=lane?270+Math.atan((westZ(x)-westZ(x-3))/3)*rad:Math.atan((mainX(z-3)-x)/3)*rad;
 return {portraitOffset:0,x,z,y:groundY(x,z)+1.66,heading,tilt:-1.4,fov:54};
}
export type FilmPose=ReturnType<typeof filmPose>;
export function testPaths(){
 return shots.map(({id})=>{
  let blocked=0;
  for(let i=0;i<=200;i++){
   const {x,z}=filmPose(id,i/200);
   if(obstacle(x,z,.2)||roadDistance(x,z)>0||Math.hypot(x,z)>100)blocked++;
  }
  return {id,blocked};
 });
}
