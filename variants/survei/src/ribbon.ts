import {mainEdge, mainHalf, roadHalf, seamX, shoulderWidth, surfaceY} from './section';

// Parametric road mesh. Distances u are measured normal to the alignment.
// A miter has unit projection on both incident normals. Interpolate that
// miter over each segment, including the first sample after a sharp bend.
export function sections(path:number[][],width:number,id:number) {
 const lane=id===1, half=width*.5, sw=shoulderWidth(id);
 const normals=path.slice(1).map(([u,v],i)=>{
   const [x,z]=path[i], len=Math.hypot(u-x,v-z);
   return {x:(z-v)/len,z:(u-x)/len,len};
 });
 function miter(i:number) {
   const a=normals[Math.max(0,i-1)], b=normals[Math.min(normals.length-1,i)];
   const f=Math.max(.75,1+a.x*b.x+a.z*b.z);
   return {x:(a.x+b.x)/f,z:(a.z+b.z)/f};
 }
 let total=0;
 const rows=[];
 for(let i=0;i<normals.length;i++) {
   const n=normals[i], prev=miter(i), next=miter(i+1);
   const [x,z]=path[i];
   const length=lane && i===normals.length-1?(seamX-x)/n.z:n.len;
   const near=Math.min(Math.abs(z),Math.abs(path[i+1][1]))<125;
   const count=Math.ceil(length/(lane?.285:near?.46:1.07));
   for(let j=i?1:0;j<=count;j++){
     const s=j*length/count, t=s/n.len, l=total+s;
     const X=x+n.z*s, Z=z-n.x*s, nx=prev.x+(next.x-prev.x)*t, nz=prev.z+(next.z-prev.z)*t;
     const w=roadHalf(id,half,X,Z);
     const last=lane&&j===count&&i===normals.length-1;
     const taper=lane?Math.max(0,Math.min(1,(X-5.38)/(seamX-5.38))):0;
     const point=(u:number,lift=0):[number,number,number]=>{
       const zz=Z+u*nz;
       const xx=last?mainEdge(zz,-1)+.004:X+u*nx;
       const gap=Math.abs(u)-w;
       let y=surfaceY(id,gap,w);
       if(lane)y+=(surfaceY(0,0,mainHalf)-y)*taper+.0018*taper;
       return [xx,y+lift,zz];
     };
     rows.push({X,Z,nx,nz,point,w,sw,l,seg:i});
   }
   total+=length;
 }
 return rows;
}
