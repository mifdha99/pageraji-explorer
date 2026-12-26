import {groundY,mainX,segments,height,westZ} from '../src/geo'
import {regionalHeight,localOffset,datum} from '../src/surface'
import {shopPlan} from '../src/section'
let max=0, count=0, worst:number[]=[];
for(const {x,z,dx,dz,len,idx} of segments){
 const n=Math.ceil(len/(idx<2?1.15:1.89));
 for(let j=1;j<=n;j++){
  const X=x+dx*j/n,Z=z+dz*j/n;if(Math.hypot(X,Z)>500)continue;
  const u=X-dx/n*.5,v=Z-dz/n*.5,err=Math.abs(height(u,v)-.5*(height(X,Z)+height(X-dx/n,Z-dz/n)));
  if(err>max){max=err;worst=[u,v,idx,localOffset(u,v)]}
  if(err>=.006)count++;
 }
}
console.log({datum,max,count,worst});
const g=(x:number,z:number)=>Number(groundY(x,z).toFixed(3)),y=(z:number)=>g(mainX(z),z);
console.log('south to north',Array.from({length:21},(_,i)=>y(100-i*10)));
console.log('lane',Array.from({length:15},(_,i)=>g(5-i*5,westZ(5-i*5))));
console.log('shop',g(3.83,-15.08),g(3.83,-9.47),g(2,-9.57),g(5,-9.6),shopPlan.floor);
let mx=0,mi=0,loc:number[]=[];
for(let z=-500;z<=500;z+=2)for(let x=-500;x<=500;x+=2){
 if(Math.hypot(x,z)>500)continue;
 const e=Math.abs(regionalHeight(x,z)-regionalHeight(x+.001,z-.001));
 if(e>mx){mx=e;loc=[x,z]}
 if(e>.00018)mi++;
}
console.log({mx,mi,loc})
