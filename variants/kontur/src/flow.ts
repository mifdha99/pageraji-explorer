import {mainX,clamp} from './geo';
// +Z is south. Southbound traffic keeps to the east side of the centreline.
// A simple moving queue with a speed-dependent braking envelope.
export type Scooter={auto?:boolean,z:number,dir:number,speed:number,desired:number,x:number,offset:number,distance:number};
export function traffic(){
  const queue:Scooter[]=[];
  for(const dir of [1,-1])for(let i=0;i<6;i++){
    const z=(dir===1?-42:33)+(i-3)*155,offset=dir*1.07;
    const desired=5.25+((i*11+(dir+1)*7)%17)*.145;
    queue.push({auto:dir===1&&i===3,z,x:mainX(z)+offset,speed:desired,dir,desired,offset,distance:0});
  }
  return queue;
}
export function advanceTraffic(queue:Scooter[],dt:number,x:number,z:number,rain:number,joining?:{x:number;z:number}){
  for(const car of queue){
    const {dir}=car,along=(z-car.z)*dir,lateral=x-mainX(z);
    const separation=Math.abs(lateral-car.offset);
    const near=along>-.7&&along<15;
    const line=dir*(near&&!car.auto&&Math.abs(lateral)<.75?1.46:1.07);
    car.offset+=clamp(line-car.offset,-dt*.82,dt*.82);
    let margin=near&&separation<(car.auto?1.17:.91)?along-(car.auto?2.56:1.94):Infinity;
    if(joining&&dir===-1&&car.z>joining.z&&Math.abs(joining.x-mainX(joining.z)-car.offset)<1.29)
      margin=Math.min(margin,car.z-joining.z-3.23);
    for(const other of queue){
      if(other===car||other.dir!==dir)continue;
      const ahead=(other.z-car.z)*dir;
      if(ahead>0)margin=Math.min(margin,ahead-(car.auto||other.auto?5.14:3.2));
    }
    const limit=Math.min(car.desired*(1-rain*.29),Math.sqrt(Math.max(0,6.5*margin)));
    car.speed+=clamp(limit-car.speed,-dt*6.45,dt*2.18);
    const distance=Math.min(dt*car.speed,Math.max(0,margin));
    car.distance+=distance; car.z+=distance*dir;
    if(car.z>529)car.z-=1018;
    if(car.z< -489)car.z+=1018;
    car.x=mainX(car.z)+car.offset;
  }
}
