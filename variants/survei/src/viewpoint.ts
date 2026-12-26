import type {FilmPose} from './film';
import {makeClimate} from './climate';

// Vertical gate angles. Keep the surveyed 4:3 view and the film camera
// together across WebGL, the fallback renderer and on-foot exploration.
export function lensOf(p:FilmPose, ratio:number){
  const portrait=ratio<1;
  return {heading:p.heading+(portrait?p.portraitOffset:0),fov:portrait?75:ratio>1.55?51:p.fov,
          pitch:-p.tilt*Math.PI/180};
}
export function leaveStudio(saved:ReturnType<typeof makeClimate>,shot:ReturnType<typeof makeClimate>,walk:boolean){
  return makeClimate(walk?{...shot,cycle:0}:saved);
}
export function atmosphereRange(fog:number,quality:string) {
  const clear=1-Math.max(0,Math.min(1,fog));
  const limit=quality==='Rendah'?98:quality==='Tinggi'?149:125;
  return {near:1.4+37*clear**1.64,far:17+(limit-17)*clear**1.05};
}
