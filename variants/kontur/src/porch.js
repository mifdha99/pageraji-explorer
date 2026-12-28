import {readyAsia,place} from './asia.js';
import {shopPlan} from './section';
import { lamps,wall,shade,label,material,canvasMap } from './kit.js';
const {sin,cos,PI}=Math;
// Turned earthenware with a lip, potting soil, and arching ribbed leaves.
export function pot(p,x,y,z,h,seed=0){
  if(readyAsia()&&p.level!==undefined&&Math.hypot(p.x,p.z)<98){
    const [X,Z]=p.xz(x,z);place('potted_plant',X,p.level+y,Z,p.yaw+seed,h*2.45,35);return;
  }
  const rings=[[0,.32],[.06,.35],[.1,.33],[.74,.46],[.8,.51],[.92,.51],[.97,.46]];
  const color=['#a04e31','#725a46','#b56e46','#68675e'][seed%4];
  for(let i=1;i<rings.length;i++){
    const [a,r]=rings[i-1],[b,s]=rings[i];
    p.rod([x,y+a*h,z],[x,y+b*h,z],r*h,s*h,shade(color,[1,.6,.93,1,1.15,.91,1.2][i]),16);
  }
  p.rod([x,y+.86*h,z],[x,y+.87*h,z],.43*h,.003,'#392a20',16);
  for(let k=0;k<17;k++){
    const a=k*2.399+seed,r=h*(.49+.72*k/16),l=h*(2.77-1.03*k/16+.24*sin(k*23));
    const colour=['#527334','#6e8c39','#3e672f','#769247','#7e932e'][k%5];
    const point=(t,w)=>{
      const width=w*h*Math.pow(Math.sin(PI*t),.63)*.135;
      const q=t*r;
      return [x+q*cos(a)-width*sin(a),y+.86*h+l*(t-.48*t*t)-.8*r*t**4+.27*Math.abs(width),z+q*sin(a)+width*cos(a)];
    };
    for(let j=0;j<5;j++)for(const s of [-1,1]){
      const u=j/5,v=(j+1)/5;
      p.face(point(u,0),point(v,0),point(v,s),point(u,s),
        [shade(colour,.55+u),shade(colour,.55+v),shade(colour,1.12+.48*v),shade(colour,1.02+.38*u)],'leaf');
    }
  }
}
function wrap(){
  const map=canvasMap(512,512,(c,w,h)=>{
    const swatches=['#9b2e24','#246347','#d9941a','#38898b','#ac5241','#578340','#d88726','#275683'];
    for(let j=0;j<8;j++){
      c.save();c.translate(0,j*64);c.fillStyle=swatches[j];c.fillRect(0,0,w,64);
      c.fillStyle='#f1e0b4';c.fillRect(0,5,w,2);c.fillRect(0,57,w,3);
      for(let k=0;k<4;k++){
        const x=58+k*128;
        c.fillStyle='#ffedbd';c.beginPath();c.ellipse(x,29,39,15,-.15,0,Math.PI*2);c.fill();
        c.fillStyle=swatches[j];c.font='italic bold 16px sans-serif';c.textAlign='center';
        c.fillText(['Kopi','Teh','Madu','Susu','Sambal','Beras','Roti','Air'][j],x,34);
        c.fillStyle='#f1e9c8';c.fillRect(x-20,50,40,2);
      }
      for(let k=0;k<512;k+=4){c.fillStyle='rgba(0,0,0,'+(.067+.057*sin(k*57))+')';c.fillRect(k,0,3,64);}
      c.restore();
    }
  });
  material('wrap',{map,emissiveMap:map});
}
function packet(p,x,y,z,w,h,cell){
  const tone=[.48,.43,.38];
  const pt=(u,v)=>[x+(u-.5)*w,y+v*h,z+.019*sin(u*PI)+.015*sin(v*PI)];
  for(let i=0;i<3;i++){
    const a=i/3,b=(i+1)/3;
    p.face(pt(a,0),pt(b,0),pt(b,1),pt(a,1),tone,'wrap',null,
      [[a,0],[b,0],[b,1],[a,1]].map(([u,v])=>[.003+.24*u,1-(cell+.97-.94*v)/8]));
  }
}
function bottle(p,x,y,z,r,h,tone,cap){
  const rings=[[0,.76],[.042,1],[.68,1],[.76,.93],[.855,.44],[.9,.39],[.91,.48],[1,.47]];
  for(let i=1;i<rings.length;i++){
    const [a,u]=rings[i-1],[b,v]=rings[i];
    p.rod([x,y+h*a,z],[x,y+h*b,z],r*u,r*v,i>5?cap:tone,9);
  }
  p.rod([x,y+.21*h,z],[x,y+.59*h,z],r*1.023,r*1.023,'#e1ddbf',9);
  p.rod([x,y+.28*h,z],[x,y+.44*h,z],r*1.032,r*1.032,cap,9);
  p.rod([x,y+h,z],[x,y+h+.002,z],r*.47,.0003,cap,9);
}
export function shopfront(p){
  wrap();
  // Colour blocks from the survey, no commercial artwork.
  label('tokoBanner',[],'#952738','#c05e62',4.7,(c,w,h)=>{
    c.fillStyle='#b64e55';c.fillRect(0,0,w,.095*h);
    c.fillStyle='#82253a';c.fillRect(0,.79*h,w,.21*h);
    c.fillStyle='#e3c5a2';c.fillRect(.09*w,.165*h,.214*w,.547*h);
    c.fillStyle='#f7e8d2';c.beginPath();c.moveTo(.56*w,.16*h);c.lineTo(.985*w,.16*h);
    c.lineTo(.985*w,.746*h);c.lineTo(.603*w,.746*h);c.fill();
    c.font='bold '+Math.round(h*.32)+'px sans-serif';c.fillStyle='#382938';c.fillText('TOKO GP',w*.786,h*.437,w*.34);
    c.fillStyle='#fff1c4';c.fillRect(0,.03*h,w,.026*h);
  });
  // A slightly slack printed vinyl sign and a simple shade.
  for(let j=0;j<32;j++){
    const pt=u=>[-2.013+4.066*u,3.155-.051*sin(u*PI),5.185+.024*sin(u*24)];
    const a=j/32,b=(j+1)/32,L=pt(a),R=pt(b);
    const low=v=>[v[0],v[1]-.818,v[2]+.078];
    p.face(low(L),low(R),R,L,'#ffffff','tokoBanner',null,[[a,0],[b,0],[b,1],[a,1]]);
  }
  for(const s of [-1,1]){
    p.rod([2.02*s,3.16,5.185],[2.12*s,3.35,5.12],.011,.011,'#574e40',4);
    p.rod([2.58*s,.23,4.74],[2.58*s,3.31,4.74],.045,.048,'#473f36',12);
    p.rod([2.58*s,2.01,4.74],[2.58*s,3.22,5.12],.019,.022,'#3d3631');
    pot(p,s*2.21,.232,3.77,.395,s+1);
  }
  const sign=p.at(2.31,4.37);
  sign.box(0,4.19,0,1.436,.929,.033,'#326579');
  for(const y of [3.79,4.59])sign.box(0,y,.027,1.32,.03,.013,'#e8e4cd');
  // Abstract strokes preserve the observed colour and density without
  // guessing the text on the small turquoise sign.
  for(const side of [-1,1])sign.box(.672*side,4.19,.025,.018,.81,.012,'#cbdacc');
  for(let row=0;row<4;row++){
    for(let i=0;i<12;i++){
      const w=.038+.033*(1+sin(row+i*19.8))*.5;
      sign.box(-.57+i*.103,4.45-.16*row,.03,w,.084-.011*row,.017,row<2?'#c5d5ce':'#92b2b2');
    }
  }
  sign.box(0,4.18,.029,1.307,.029,.016,'#b3c6c5');
  sign.box(0,3.852,.029,1.255,.057,.016,'#789da7');
  // Goods in perspective, individual shelves and hanging strips of sachets.
  if(!readyAsia())for(let k=0;k<4;k++)for(let i=0;i<9;i++){
    packet(p,-1.99+i*.206,.641+.49*k,2.346,.181,.218+.06*(.5+.5*sin(i+k)),(k*3+i)%8);
  }
  for(let u=0;u<6;u++)for(let j=0;j<7;j++){
    packet(p,-1.89+u*.154,2.61-j*.145+.011*sin(u*2),3.91+.04*sin(j*.48+u),.147,.141,(u+1)%8);
  }
  for(let i=0;i<11;i++){
    if(!readyAsia())bottle(p,.31+i*.135,1.385,3.17,.051,.28+.06*cos(i),['#6a913f','#824b21','#6fadb4'][i%3],['#933723','#247867','#b87922'][i%3]);
    p.box(.27+i*.15,.806,3.51,.136,.9,.038,i%2?'#92633d':'#724b32');
  }
  if(!readyAsia())for(let i=0;i<3;i++)bottle(p,-1.61+i*.349,.245,3.38,.152,.53,'#47819a','#2f526c');
  wall(p,0,0,4.064,5.53,.217,true,[1.22,1.12,1.04]);
  for(let j=0;j<shopPlan.steps;j++){
    const q=p.at(.14,4.06+(j+.5)*shopPlan.tread);
    q.level=shopPlan.floor-(j+1)*shopPlan.rise-.136;
    q.box(0,.068,0,3.26,.136,.295,[1.43,1.32,1.19],'cement',1.52);
    q.box(0,.12,.014,3.29,.031,.302,[1.67,1.62,1.49],'cement',1.46);
  }
  const pillar=p.at(0,0);
  for(const s of [-1,1]){
    pillar.box(s*2.58,.135,4.74,.172,.27,.17,'#817365','cement',.79);
  }
  p.box(-.99,2.694,3.89,2.17,.047,.05,'#67584d');
  p.box(.65,2.247,2.82,1.15,.065,.093,'#cdc5a4','bulbs');
  // A tube above the counter, and its spill on the apron.
  lamps.push([...p.xz(.35,4.48),p.level+2.08-.45]);
  const spill=p.at(.23,5.81);
  spill.level=undefined;
  spill.face([-3.4,.066,2.3],[3.4,.066,2.3],[3.4,.066,-2.3],[-3.4,.066,-2.3],'#ffda94','pools');
}
