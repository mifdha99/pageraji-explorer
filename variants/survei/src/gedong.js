import {surveyedEdges} from './survey.js';
import { shopfront } from './porch.js';
// Interpretations of DPU Banyumas route 85 photographs, STA 1+200 to
// 1+700. Dimensions and offsets are estimates in the OSM model frame.
// No survey imagery is embedded in the renderer.
import { Plot, label, wall, panel } from './kit.js';
import { mainX,shopPlan } from './section';

export function shop() {
  // South-facing storefront, between the lane and the older home.
  const p = new Plot(shopPlan.x,shopPlan.z,shopPlan.yaw);
  p.level=shopPlan.floor-.24;
  p.block(0, -.55, 5.56, 6.94, 4.4);
  p.box(0,.12,0,5.62,.24,8.12,'#aba596','cement',2);
  p.box(0,2.13,-1.07,5.5,3.92,5.93,'#d1d0cc');
  for (const side of [-1,1]) {
    const flank = p.at(side*2.76,-.5,side*Math.PI/2);
    for(let j=0;j<4;j++) {
      flank.box(-3+j*2,2.08,.025,.115,3.89,.078,'#adada7');
      for(let k=0;k<4;k++) flank.box(-2.64+j*2+k*.22,3.39,.032,.12,.145,.08,'#565651');
    }
    wall(flank,0,.65,.019,6.78,3.06,false,[1.46,1.54,1.61]);
    flank.box(0,.43,.034,7,.54,.08,'#8d8779');
    flank.box(0,3.81,.034,7,.105,.08,'#a19b90');
  }
  p.box(0,2.14,1.93,5.07,3.7,.08,'#292526');
  for (const s of [-1,1]) {
    p.box(s*2.69,2.15,2.8,.19,4,2.38,'#c9c9c5');

    p.block(s*2.6,4.75,.12,.12,3.22);
    p.box(s*2.64,2.03,3.94,.27,4.1,.29,'#b9b6ae');
    for(let j=0;j<8;j++)
      p.box(s*(2.41-.054*j),1.75,3.94,.036,3,.06,'#54504d');
  }
  // Recessed shelves, frame, counter and rolling shutter.
  for(let k=0;k<4;k++) {
    p.box(-1.17,.61+.49*k,2.22,1.94,.05,.46,'#84624a');
    for(let i=0;i<9;i++)
      p.box(-1.99+i*.206,.763+.49*k,2.25,.154,.235+.07*Math.sin(i+k),.18,
        ['#935440','#906c32','#646948','#52676b','#a69880'][(i+3*k)%5]);
  }
  p.box(1.04,.77,3.12,1.78,1.07,.76,'#674938');
  p.box(1.04,1.34,3.12,1.96,.09,.84,'#a69478');
  p.box(0,4,0,5.85,.18,8.31,'#7e8081');
  p.box(0,3.88,4.02,5.74,1.19,.24,'#8e9092');
  wall(p,0,3.32,4.15,5.71,1.12,false,[.96,1.08,1.22]);
  p.box(0,4.51,4.02,5.92,.105,.35,'#575c60');
  p.box(0,3.35,4.175,5.87,.096,.15,'#383939');
  for(const x of [-2.66,2.66])p.box(x,2.31,4.16,.144,4.36,.17,'#626569');
  p.box(0,3.31,4.5,5.92,.1,1.32,'#615f5c');
  for(let i=0;i<26;i++) p.box(-2.84+i*.225,3.37,4.51,.024,.038,1.34,'#a8aaaa');
  p.box(2.31,4.19,4.28,1.47,.97,.16,'#285e6b');
  shopfront(p);
  p.rod([2.51,4.4,4.05],[3.42,4.84,4.52],.032,.032,'#454644');
  p.bulb(3.47,4.78,4.53,.19,.11,.13,'#4b5051');
  p.ao(0,3.65,5.48,.72,.244);
  const approach = new Plot(3.23,-9.26,-.13);
  // Small quads drape the forecourt across the graded surface.
  for(let a=-12;a<12;a++) for(let b=-10;b<16;b++){
    const x=a*.25,z=b*.25;
    approach.face([x,.041,z+.25],[x+.25,.041,z+.25],[x+.25,.041,z],[x,.041,z],
      [1.75,1.6,1.48],'gravel',null,[[x,z+.25],[x+.25,z+.25],[x+.25,z],[x,z]].map(([u,v])=>[u/3,v/3]));
  }
}

function verge(from,to,side,type) {
  const n=Math.ceil((to-from)/2.1);
  for(let i=0;i<n;i++){
    const a=from+(to-from)*i/n, b=from+(to-from)*(i+1)/n;
    const z=(a+b)/2, dx=mainX(b)-mainX(a);
    const p=new Plot(mainX(z)+side*3.03,z,Math.PI/2+Math.atan2(dx,b-a));
    const w=Math.hypot(dx,b-a)+.012, h=type==='white'?.48:.65;
    p.box(0,h/2,0,w,h,.27,'#77786e','cement',1.8);
    wall(p,0,0,-side*.141,w,h,true,[.82,.85,.84]);
    p.box(0,h+.035,0,w,.07,.33,'#c0b8a6');
    if(type==='white'){
      p.box(0,.84,0,w,.66,.2,'#e4e3db');
      p.box(w/2-.14,.76,0,.265,1.52,.28,'#e9e6df');
      p.box(w/2-.14,1.54,0,.31,.065,.32,'#b5b2a7');
    }
    p.block(0,0,w,.27,type==='white'?1.4:h);
  }
}
function northGate() {
  // Cross road at the northern end. The wings follow the bend in the other road.
  const p=new Plot(70,-464.6,-.096);
  const pale='#d5ddbe', green='#47765a', stone='#767362';
  for(let j=-17;j<6;j++) p.ground(0,j*.48,6.4,.485,'#beb5a1','cement',.05,2.1);
  for(const s of [-1,1]){
    const x=s*2.79;
    p.block(x,0,.88,.84,4.51);
    p.box(x,2.22,0,.78,4.44,.79,pale);
    for(const y of [.72,3.72]){
      p.box(x,y,0,.89,1.4,.88,stone,'cement',1.6);
      for(let j=0;j<8;j++) p.box(x,y-.61+j*.17,.447,.89,.016,.02,'#a49c85');
    }
    p.box(x,2.22,.405,.16,1.08,.05,green);
    p.box(5.84*s,.31,0,5.36,.62,.32,green);
    p.box(5.84*s,1.1,0,5.36,.12,.32,'#774d37');
    for(let j=0;j<12;j++) p.box(s*(3.33+j*.45),.82,0,.26,.51,.21,pale);
    p.block(5.84*s,0,5.36,.34,1.18);
    for(let j=0;j<7;j++) p.box(s*(2.29-j*.124),.84,0,.033,1.68,.04,'#282923');
    for(const y of [.1,.68,1.58]) p.box(s*1.92,y,0,.82,.049,.07,'#302f2e');
    p.block(s*1.92,0,.83,.08,1.7);
  }
  p.box(0,4.51,0,6.73,.24,1.02,green);
  p.box(0,4.74,0,7.1,.28,1.39,'#4b5147');
  for(let j=0;j<40;j++) p.box(-3.47+j*.178,4.92,0,.14,.18,1.5,'#434640');
  p.box(5.4,1.82,0,3.29,1.1,.16,green);
  p.box(5.4,2.42,0,3.46,.13,.32,'#426047');
  // Covered walkway visible behind the entrance.
  p.box(-5.46,1.97,-8.74,14.36,3.94,2.84,'#d7d092','cement',2.8);
  p.block(-5.46,-8.74,14.36,2.84,4);
  for(let j=0;j<6;j++) {
    const x=-11.7+j*2.39;
    p.box(x,1.99,-5.91,.19,3.98,.21,green);
    panel(p,x+.78,1.02,-7.29,1.36,1.83,1);
  }
  p.face([-13,4,-5.56],[2,4,-5.56],[2,5.4,-9.6],[-13,5.4,-9.6],
    '#bb825b','roof',[5,1.8]);
  p.box(-5.5,3.96,-5.56,15,.2,.2,green);
}
export function route85(){
  shop();
  edges85();
}
export function edges85(){
  surveyedEdges();
  verge(-210,-195,-1,'stone');
  verge(-208,-194,1,'stone');
  verge(-330,-309,-1,'stone');
  verge(98,117,1,'stone');
  northGate();
}
