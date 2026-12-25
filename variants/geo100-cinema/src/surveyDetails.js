// Manual architectural details observed in the 19 Sep 2025 DPU road survey.
// The source photo is only a visual reference; no photo pixels or logos are copied.
// White segmented boundary wall to the west of the northbound road, STA 1+300.
// Its exact length/offset and the hidden side are estimates due to a single view.
import {Plot, pi, root} from './kit.js';
import {mainX, roadDistance, obstacle} from './geo';
export function surveyWhiteWall(){
  // Approximate position at z ~ -40.5m relative to the map center. Place off road.
  const a=-48.5,b=-37.2,segments=5;
  for(let k=0;k<segments;k++){
    const z=a+(k+.5)*(b-a)/segments, x=mainX(z)-3.45;
    if(roadDistance(x,z)<.8 || obstacle(x,z,.18))continue;
    const yaw=pi/2-Math.atan((mainX(z-.5)-mainX(z+.5))/1);
    const p=new Plot(x,z,yaw),w=(b-a)/segments+.035;
    p.box(0,.18,0,w,.36,.33,'#6e6b53','cement',1.8);
    p.box(0,.59,0,w,.48,.22,'#e6e5dd');
    p.box(0,.83,0,w,.065,.26,'#d6d7d1');
    p.box(-w/2,.57,0,.25,.98,.30,'#f0ede3');
    p.block(0,0,w,.34,.95);
  }
}
