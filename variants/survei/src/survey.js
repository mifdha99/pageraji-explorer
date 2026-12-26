// 19 Sep 2025, STA 1+100. The visible mint gable and exposed masonry
// return are fitted to a candidate OSM plot. No inferred signage or rooms.
import {Plot,wall,pi} from './kit.js';
import {mainX} from './geo';
export function southHouse(b){
 const {x,z,w,d,yaw}=b,p=new Plot(x,z,yaw);
 p.levelHouse(w,d,.4);
 const f=d/2,half=w/2,eave=3.39,front=f-1.8;
 p.box(0,.2,0,w,.4,d,'#827769','cement',2);
 p.box(0,1.81,-.91,w,2.98,d-1.8,'#afa79a','cement',3);
 wall(p,0,.4,front+.02,w,2.94,false,[.63,1.68,1.24]);
 const face=p.at(0,front+.08);
 face.box(0,1.55,0,1.28,2.32,.12,'#38251f');
 for(const s of [-1,1]){
  face.box(s*.517,1.56,.071,.096,2.22,.05,'#684135');
  p.box(s*(half-.29),1.73,f-.16,.23,2.91,.23,'#60b08a');
  const q=p.at(s*half,-.91,s*pi/2);
  wall(q,0,.43,.012,d-1.82,2.87,false,[1.67,1.64,1.53]);
  q.box(0,.54,.045,d-1.8,.24,.07,'#746d62');
  for(const u of [-1.85,-.42,.86,2.13])q.box(u,2.83,.061,.84,.28,.062,'#3d3b37');
 }
 const W=half+.45,D=f+.47,peak=5.5;
 for(const s of [-1,1]){
  p.face([-half,eave,s*f],[half,eave,s*f],[0,peak,s*f],null,'#57bd96');
  p.face([0,peak,-D],[0,peak,D],[s*W,eave,D],[s*W,eave,-D],'#ad8f7e','roof',[4,2]);
  p.rod([s*W,eave,D],[0,peak,D],.095,.09,'#544135',5);
 }
 p.face([-W,2.91,D+.36],[W,2.91,D+.36],[W,3.47,front],[-W,3.47,front],'#7a6555');
 p.box(0,2.89,D+.34,2*W,.13,.137,'#4b3729');
 // Lower unpainted section and two ventilation slots toward the road.
 const g=p.at(-w*.26,f+.03);
 g.box(0,1.64,0,w*.48,2.78,.15,'#c4bdaf','cement',2);
 for(const u of [-.76,.64])g.box(u,2.62,.092,.73,.23,.061,'#373731');
 g.box(0,2.98,.08,w*.49,.14,.25,'#604c3c');
 p.box(0,peak,0,.24,.15,2*D,'#754f40');
}
// Side lengths and heights below are estimates, constrained by road and ditch.
export function surveyedEdges(){
 const a=-62,b=-44.3;
 for(let i=0;i<7;i++){
  const z=a+(i+.5)*(b-a)/7, w=(b-a)/7*1.008+.01;
  const p=new Plot(mainX(z)-3.59,z,pi/2+Math.atan((mainX(z+1)-mainX(z-1))/2));
  p.box(0,.15,0,w,.56,.245,'#716e64','cement',1.5);
  wall(p,0,.005,.132,w,.43,true,[.77,.81,.71]);
  p.box(0,.735,0,w,.62,.154,'#e8e7df');
  p.box(0,1.055,0,w,.046,.19,'#d3d0be');
  for(const u of i===6?[-w/2,w/2]:[-w/2]){
   p.box(u,.7,0,.265,1.25,.284,'#f1f0e9');
   p.box(u,.183,.011,.29,.41,.29,'#8d897b','cement',1.6);
  }
  p.block(0,0,w,.3,1.32);
 }
 const q=new Plot(mainX(81.8)+3.53,81.8,pi/2-.148);
 for(let j=0;j<6;j++){
  const v=q.at(-4.1+1.64*j,0,pi);
  v.box(0,.27,0,1.65,.77,.27,'#676656','cement',1.6);
  wall(v,0,.005,.14,1.65,.647,true,[.8,.87,.73]);
  v.box(0,.66,0,1.65,.046,.32,'#ada494');
  v.block(0,0,1.65,.3,.68);
 }
 const end=q.at(-4.93,2.72,-pi/2);
 end.box(0,.26,0,5.8,.76,.32,'#777263','cement',2);
 wall(end,0,0,.17,5.79,.64,true,[.89,.89,.83]);
 end.block(0,0,5.8,.34,.68);
 // Short apron bridging the drain at the visible access.
 for(let j=0;j<10;j++){
  const z=86.9+j*.25,p=new Plot(mainX(z)+3.64,z,-.149);
  p.ground(0,0,2.7,.266,[1.23,1.14,.96],'gravel',.039,2);
 }
 const pole=new Plot(mainX(-44.1)-3.12,-44.1);
 pole.box(.12,2.44,.04,.345,.51,.24,'#bdbfba');
 for(let i=0;i<3;i++)pole.box(.14,2.27+.154*i,.165,.051,.05,.02,'#444645');
}
