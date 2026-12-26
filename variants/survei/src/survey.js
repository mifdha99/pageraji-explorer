// 19 Sep 2025, STA 1+100. The visible mint gable and exposed masonry
// return are fitted to a candidate OSM plot. No inferred signage or rooms.
import {Plot,wall,pi} from './kit.js';
import {mainX} from './geo';
function shadeMasonry(j,k){
 const c=(.87+.064*Math.cos(j*4.7+k*17.1))*(j===0?.51:j===1?.71:1);
 return [.81*c,.803*c,.764*c];
}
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
 const g=p.at(-w*.31,f+.03);
 // The near end of the mint house is unfinished blockwork, with
 // a narrow mortar joint, a darker plinth and paired ventilation slots.
 g.box(0,1.64,0,w*.34,2.78,.15,'#8a8477');
 const Wg=w*.34;
 for(let j=0;j<12;j++){
   let u=-Wg/2,k=0;
   while(u<Wg/2-.001){
    const end=Math.min(Wg/2,u+(j%2&&k===0?.267:.534));
    const c=shadeMasonry(j,k);
    g.face([u+.006,.267+j*.23,.082],[end-.006,.267+j*.23,.082],
      [end-.006,.484+j*.23,.082],[u+.006,.484+j*.23,.082],c,'solid');
    u=end;k++;
   }
 }
 g.box(0,.44,.099,Wg,.17,.085,'#786650','cement',1.6);
 for(const u of [-.76,.64]){
   g.box(u,2.635,.112,.811,.303,.055,'#948e82');
   g.box(u,2.636,.15,.693,.201,.032,'#30312a');
   g.box(u,2.516,.167,.794,.041,.076,'#b4a995');
   g.box(u,2.636,.17,.032,.21,.027,'#716f66');
 }
 p.rod([-.30,3.36,f+.09],[-.30,5.31,f+.09],.068,.073,'#5cb88d');
 for(let i=-11;i<=11;i++)p.box(i*.63,2.864,D+.394,.048,.087,.39,'#655040');

 g.box(0,2.98,.08,w*.35,.14,.25,'#604c3c');
 p.box(0,peak,0,.24,.15,2*D,'#754f40');
}
// Side lengths and heights below are estimates, constrained by road and ditch.
export function surveyedEdges(){
 const a=-60.3,b=-44.3;
 for(let i=0;i<7;i++){
  const z=a+(i+.5)*(b-a)/7, w=(b-a)/7*1.008+.01;
  const p=new Plot(mainX(z)-3.59,z,pi/2+Math.atan((mainX(z+1)-mainX(z-1))/2));
  p.box(0,.15,0,w,.56,.245,'#716e64','cement',1.5);
  wall(p,0,.005,.132,w,.43,true,[.77,.81,.71]);
  p.box(0,.741,0,w,.67,.154,'#e8e7df');
  p.box(0,1.083,0,w,.046,.19,'#d3d0be');
  for(const u of i===6?[-w/2,w/2]:[-w/2]){
   p.box(u,.701,0,.275,1.37,.284,'#f1f0e9');
   p.box(u,.183,.011,.29,.41,.29,'#8d897b','cement',1.6);
  }
  p.block(0,0,w,.3,1.39);
  // Discontinuous staining below the whitewash, tied to each pier.
  for(let j=0;j<9;j++){
    const x=-w/2+(j+.5)*w/9,h=.025+.046*(1+Math.cos(i*13+j*1.8));
    p.face([x-.14,.41,.151],[x+.14,.41,.151],[x+.16,.41+h,.152],[x-.135,.41+h*.7,.153],
      ['#434a2f','#4e5437','#707052','#5d6045'],'leaf');
  }
  if(i===6){
    p.box(w/2,.26,.019,.293,.545,.30,'#938367','cement',1);
    p.box(w/2,1.395,.005,.294,.048,.302,'#ede9e2');
    for(const j of [-1,1])p.box(w/2+j*.102,.62,.155,.016,.211,.006,'#b7ad89');
  }
 }
 const q=new Plot(mainX(81.8)+3.53,81.8,pi/2-.148);
 for(let j=0;j<6;j++){
  const v=q.at(-4.1+1.64*j,0,pi);
  v.box(0,.27,0,1.65,.77,.27,'#676656','cement',1.6);
  wall(v,0,.005,.14,1.65,.647,true,[.8,.87,.73]);
  v.box(0,.66,0,1.65,.046,.32,'#ada494');
  v.block(0,0,1.65,.3,.68);
 }
 // Rounded river stones along the return at the driveway.
 const end=q.at(-4.93,2.72,-pi/2);
 end.box(0,.26,0,5.8,.76,.32,'#777263','cement',2);
 wall(end,0,0,.17,5.79,.64,true,[.89,.89,.83]);
 end.block(0,0,5.8,.34,.68);
 for(let j=0;j<4;j++)for(let i=0;i<19;i++){
   const d=Math.sin(j*7+i*2.14);
   const x=-2.765+i*.299+.084*(j%2),y=.077+j*.159+.018*d;
   end.bulb(x,y,.156,.135+.014*d,.073+.009*d,.058,
     ['#696655','#89836f','#63604e','#7f785e','#787762'][(i+3*j)%5]);
 }
 end.box(0,.65,0,5.84,.047,.346,'#b0a68d','cement',.7);

}
