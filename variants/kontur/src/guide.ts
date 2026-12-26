import {groundY,hike,clamp} from './geo';
import type {Explorer,Input} from './controller';
import {river as bridge} from './trek.js';
import {rest} from './controller';

// Steering assist feeds the ordinary walker. It has no authority to set
// position, bypass a collider, select another scene or reset the player.
export function guide(player:Explorer) {
 let crossing=false;
 let direction=0,progress=0,stall=0;
 function pause(){direction=0;stall=0}
 function start(sign=1){
  const p=hike.nearest(player.x,player.z);
  crossing=player.x>bridge.x-21.74&&player.x<bridge.x+24.6&&Math.abs(player.z-bridge.z)<=1.02;
  if((!crossing&&p.dist>5)||player.airborne)return false;
  if(player.riding)player.mount();
  player.portrait=false;player.stand();
  direction=sign;progress=p.d;stall=0;
  return true;
 }
 function drive(dt:number,input:Input,notify:(s:string)=>void) {
  if(!direction)return input;
  if(input.forward||input.right||player.riding||player.portrait||player.stance!=='stand'){
   pause();return input;
  }
  if(crossing){
    const deck=hike.at(hike.stops[4].d);
    const dx=deck.x-player.x,dz=deck.z-player.z;
    if(dx<-.66){
     const yaw=Math.atan2(dx,-dz);
     player.view=yaw;player.tilt=.09;
     const a=yaw-player.yaw;
     return {forward:Math.cos(a)*.78,right:Math.sin(a)*.78,run:false};
    }
    crossing=false;progress=hike.stops[4].d;
  }
  const point=hike.nearest(player.x,player.z,progress);
  stall=Math.abs(progress-point.d)<dt*.18?stall+dt:0;
  progress=point.d;
  const remain=direction>0?hike.len-progress:progress;
  if(remain<.49||stall>2||point.dist>5){
   const done=remain<.49;
   if(done&&direction>0){player.view=3.33;player.tilt=.09}
   notify(done?(direction>0?'Tiba di puncak Slamet':'Kembali di Pageraji'):'Arahkan ke garis kuning di peta lalu lanjutkan.');
   pause();return rest();
  }
  const ahead=hike.at(progress+direction*1.16);
  const view=hike.at(progress+direction*4.2);
  const yaw=Math.atan2(ahead.x-player.x,player.z-ahead.z);
  const target=Math.atan2(view.x-player.x,player.z-view.z);
  const delta=(a:number,b:number)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
  const incline=Math.atan2(groundY(view.x,view.z)-player.y,Math.hypot(view.x-player.x,view.z-player.z));
  const river=progress>hike.stops[4].d&&progress<hike.stops[5].d;
  const vista=direction===1?clamp((18-progress)/12,0,1):0;
  player.view+=delta(target+(river?.32*direction:0)+.12*vista,player.view)*(1-Math.exp(-dt*6));
  player.tilt+=(clamp((river?.125:player.firstPerson?.024:.07)-.185*vista-incline*.81,-.57,.73)-player.tilt)*(1-Math.exp(-dt*4));
  const steer=delta(yaw,player.yaw+delta(player.view,player.yaw)*.57);
  const pace=clamp(Math.min(remain*.79,1-Math.abs(delta(target,yaw))*.79),.43,1);
  return {forward:Math.cos(steer)*pace,right:Math.sin(steer)*pace,run:true};
 }
 return {drive,pause,start,get direction(){return direction},get distance(){return progress}};
}
