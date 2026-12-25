import { mainX, westZ, groundY, obstacle, roadDistance, radius } from './geo';
export type Shot = 'gp'|'north'|'west';
export type FilmPose = { x:number; z:number; y:number; heading:number; tilt:number };
export const shots = [
 {id:'gp' as const,label:'Toko GP · senja',duration:18,detail:'Simpang dan fasad Toko GP, acuan DPU 2025 STA 1+200'},
 {id:'north' as const,label:'Jalan Desa · teduh',duration:22,detail:'Arah utara menuju dinding putih, acuan STA 1+300'},
 {id:'west' as const,label:'Gang · sore',duration:20,detail:'Gang barat sekitar simpang; geometri rekonstruksi asli'},
];
const smooth=(v:number)=> {const t=Math.max(0,Math.min(1,v));return t*t*(3-2*t)};
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
const wrap=(h:number)=>((h%360)+360)%360;
export function filmPose(shot:Shot,t:number):FilmPose {
 const q=smooth(t);
 let x=0,z=0,heading=0,tilt=-1.6;
 if(shot==='gp'){
   z=lerp(-3.1,-15,q); x=mainX(z)+.12;
   // Gentle glance toward the surveyed west-facing storefront, then forward.
   heading=wrap(lerp(319.5,284,q));tilt=-2.2;
 }else if(shot==='north'){
   z=lerp(-20,-45,q);x=mainX(z);
   heading=wrap(Math.atan2(mainX(z-3)-x,3)*180/Math.PI);
 }else{
   x=lerp(4,-21,q);z=westZ(x);heading=wrap(270+Math.atan2(westZ(x-3)-z,3)*180/Math.PI);tilt=-1;
 }
 return {x,z,y:groundY(x,z)+(shot==='gp'?1.95:1.66),heading,tilt};
}
export function filmRouteReport(){
 return shots.map(({id})=>{
   let unsafe=0,offroad=0,far=0;
   for(let i=0;i<=100;i++){const p=filmPose(id,i/100);if(obstacle(p.x,p.z,.12))unsafe++;if(roadDistance(p.x,p.z)>.15)offroad++;if(Math.hypot(p.x,p.z)>radius)far++}
   return {id,unsafe,offroad,far};
 });
}
