import { Plot, root, shade, lamplight } from './kit.js';
import { sections } from './ribbon';
import { mainX, westZ, mainEdge, access, roadHalf, laneHalf, mainHalf, surfaceY } from './section';
import { obstacle, roadDistance } from './geo';
import { localOffset } from './surface';
const {sin,cos,PI,abs,hypot}=Math;
const ease=(k)=>Math.min(1,Math.max(0,k));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// Keep nominal asphalt edges fixed. A restrained variation of colour,
// aggregate size and dirt cover breaks the outline at the centimetre scale.
function carriageway({path,width},id){
 const lane=id===1;
 const rows=sections(path,width,id);
 let prev, lamp=19;
 const tone=lane?[1.6,1.39,1.115]:[1.53,1.407,1.164];
 for(const r of rows){
   const {X,Z,w,sw,point,l}=r;
   const near=hypot(X,Z)<114;
   const irregular=.44+.16*sin(l*1.86)+.079*cos(7.45*l);
   const sample=[-w-sw,-w-.105,-w,-w+.065,-w+.23,-w*.68,-w*.48,-w*.26,0,w*.26,w*.48,w*.68,w-.23,w-.065,w,w+.105,w+sw];
   const row=sample.map((u,k)=>{
     const edge=abs(u)-w;
     const outer=edge>0;
     const p=point(u);
     const side=Math.sign(u), c=l*side;
     const soil=ease(irregular+.13*sin(c*2.41)+.21*cos(c*.38+.48));
     const drift=.034*sin(l*.88+u*.15)+.023*cos(l*.5-u*3.2)+.018*sin(l*3.73+k*8.56);
     const track=.066*Math.exp(-(((abs(u)/w-.5)/.176)**2));
     const dust=ease(1+edge/(.13+.24*soil));
     const color=shade(mix(tone,[1.42,1.21,.93],dust),1.03-track+drift+dust*(.11*soil-.05));
     const concrete=shade(mix([1.15,1.09,.985],[.62,.54,.38],soil),1.05+drift-.19*ease(edge/sw));
     return {u,l,p,color,concrete,edge,outer};
   });
   if(prev){
     for(let k=0;k<row.length-1;k++){
       const pts=[prev[k],prev[k+1],row[k+1],row[k]];
       const shoulder=row[k].outer||row[k+1].outer;
       const mouth=lane && X>2.7 && !shoulder;
       const tex=shoulder?(lane?'gravel':'cement'):mouth?'gravel':'asphalt';
       // The light access surface extends onto the mouth of the lane.
       // Use the same mesh for its transition, without any overlay.
       const tile=shoulder?1.54:lane?2.88:3.91;
       root.face(...pts.map(v=>v.p),pts.map(v=>shoulder?v.concrete:mouth?
          mix([.87,.81,.69],[1.93,1.72,1.43],ease((v.p[0]-2.72)*.95+
             .09*sin(v.p[2]*3.5)+.066*cos(v.p[0]*2.55))):v.color),tex,null,
         pts.map(v=>[v.u/tile+.14,v.l/tile+.31]));
     }
     if(near && (!lane || X<4.83)){
       for(const s of [-1,1]){
         const side=lane?s:-s;
         if(!lane && side<0 && abs(Z-westZ(X-2.25))<2.45)continue;
         const i=s<0?2:14;
         const v=prev[i], u=row[i];
         const sc=.031+.024*(.5+.5*sin(l*2.17+s))+.032*(.5+.5*cos(l*7+s));
         const at=(t,d,h)=>{
           const x=v.p[0]+t*(u.p[0]-v.p[0])+s*r.nx*d;
           const z=v.p[2]+t*(u.p[2]-v.p[2])+s*r.nz*d;
           return [x,surfaceY(id,d,w)+h,z];
         };
         // Uneven dust veil and a narrow reveal in the concrete panels.
         const sand=shade([1.31,1.14,.884],.79+.15*cos(l*3.42));
         root.face(at(0,-sc*.45,.002),at(1,-sc,.002),at(1,.037+sc,.003),at(0,.09,.003),sand,'gravel',[.23,.086]);
         if(!lane&&Math.floor(l/2.93)!==Math.floor(v.l/2.93)){
           const t=(Math.floor(l/2.93)*2.93-v.l)/(l-v.l);
           root.face(at(t,.032,.004),at(t+.026,.032,.004),at(t+.11,sw,.004),at(t+.084,sw,.004),
             ['#827a6c','#807668','#625545','#645540']);
         }
         // Low-poly chips, fully supported at their local elevation.
         for(let j=0;j<3;j++){
           const a=sin(l*81.29+j*27+s),t=(j+.45+.3*a)/3;
           const off=.105+.101*sin(j*16+l*34+s), b=.007+.01*(a+1);
           const pt=at(t,off,.003);
           const light=shade([.31,.26,.192],1+.33*a);
           root.face([pt[0]-b,pt[1],pt[2]],[pt[0]+.2*b,pt[1]+.42*b,pt[2]+b],[pt[0]+b,pt[1],pt[2]-b],null,light,'leaf');
         }
       }
     }
   }
   if(!lane&&l>lamp){
     lamp=l+36;
     if(!near && hypot(X,Z)>137){
       const [px,,pz]=point(w+1.42);
       if(roadDistance(px,pz)>.28&&!obstacle(px,pz,.4)){
         const p=new Plot(px,pz,Math.atan2(-r.nx,-r.nz));
         p.post(0,0,.102,6.2,'#928473',6);p.block(0,0,.19,.19,6.2);
         p.rod([0,5.6,0],[0,6,1.72],.045,.04,'#534e43',5);
         p.box(0,5.99,1.8,.43,.12,.62,'#494b49');lamplight(p,0,1.8,5.9);
       }
     }
   }
   prev=row;
 }
}
export function paving(roads){
 carriageway(roads[0],0);carriageway(roads[1],1);
}

// All cut-outs below are in local metres. No advertising text or house
// numbers are inferred from the small markers in the photographs.
export function roadMargins(){
  // At the Toko GP frontage, join the step to the western lane with a
  // single compacted, curved apron. Main and lane pavement stay exposed.
  const north=(x)=>westZ(x)-roadHalf(1,laneHalf,x,0)*1.015;
  const at=(s,t)=>{
    let z=-12.15+7.4*t;
    let x=.42+(mainEdge(z,-1)-.43)*s;
    for(let j=0;j<3;j++){
      z=-12.15+(north(x)+12.17)*t;
      x=.42+.38*sin(PI*t)*(1-s)+(mainEdge(z,-1)-.43)*s;
    }
    const h=.032*ease((mainEdge(z,-1)-x)/.46)*ease((x-.1)/1.05)*ease((z+12.4)/.7);
    return [x,Math.max(h,.021*ease((x-3.6)/.55))+.002,z];
  };
  function pad(nx,nz,pt,base,mat,tex){
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
      const v=[pt(i/nx,j/nz),pt(i/nx,(j+1)/nz),pt((i+1)/nx,(j+1)/nz),pt((i+1)/nx,j/nz)];
      const col=v.map(([x,,z])=>shade(base,.9+.055*cos(4*x+z)+.076*sin(3*z+x)+.028*cos(x*17+z*24)));
      root.face(...v,col,mat,null,v.map(([x,,z])=>[x/tex,-z/tex]));
    }
    // A short vertical return closes each exposed side against the
    // ground, including the underside of the approach over a swale.
    for(const end of [0,1])for(const axis of [0,1]){
      const n=axis?nz:nx;
      const edge=k=>axis?pt(end,k/n):pt(k/n,end);
      const toe=([x,y,z])=>[x,Math.min(-.07,y-.124),z];
      for(let k=0;k<n;k++){
        const a=edge(k), b=edge(k+1);
        root.face(a,b,toe(b),toe(a),[shade(base,.74),shade(base,.74),shade(base,.32),shade(base,.32)],mat,[.15,.11]);
      }
    }
  }
  pad(23,25,at,[1.98,1.78,1.50],'gravel',2.58);
  // Drive opposite green gable. Fan out over a compacted shoulder into
  // the hedge gap. The bank on the other side has a concrete headwall.
  for(const sign of [-1,1]){
    const drive=(i,j)=>{
      const z=sign>0?86.8+j*2.73+.054*i:88.52+i*.71+j*(2.87-.83*i)+.095*sin(i*14+j*3);
      const x=mainEdge(z,sign,.06+i*(sign>0?4.86:5.39));
      const round=ease(8*Math.min(j,1-j,1-i));
      return [x,.006+.013*(1-i)**9+round*(.015+.008*sin(i*PI)+.003*sin(j*PI))-Math.min(0,localOffset(x,z)),z];
    };
    pad(19,10,drive,sign>0?[1.92,1.73,1.49]:[1.15,.99,.794],'gravel',2.46);
  }
  // The exposed end of a crossing, seen beside the stone return.
  const inlet=new Plot(mainX(86.79)+3.06,86.79,-.148);
  for(const s of [-1,1]){
    inlet.box(.41*s,-.053,0,.136,.324,.19,'#958e78','cement',.6);
    inlet.box(.41*s,.099,0,.172,.046,.214,'#c7bea7','cement',.5);
  }
  inlet.box(0,.03,.056,1.04,.086,.23,'#b0a88c','cement',.65);
  inlet.box(0,-.097,.09,.69,.168,.03,'#393728');
  // A small light plaque and the return of masonry on the right
  // in STA 1+200. No made-up label on the plaque.
  const mark=new Plot(mainX(-14.68)+2.91,-14.68,-.2);
  mark.post(0,0,.033,1.40,'#81796b',7);
  mark.box(0,1.16,.046,.257,.371,.036,'#d6d5c4');
  for(const y of [1.05,1.27])mark.box(0,y,.066,.018,.018,.01,'#655f50');
  const low=new Plot(mainX(-6.8)+2.79,-6.8,-.13);
  low.box(.55,.127,0,1.12,.48,.28,'#8e836b','cement',.8);
  low.box(.085,.122,0,.163,.489,.307,'#796e5a','cement',.45);
  for(let i=0;i<3;i++){
    const k=.18*i;
    low.box(.055,-.059+k,.157,.077,.046,.011,'#736954','cement',.16);
  }
  low.box(.55,.347,0,1.17,.063,.314,'#ada286','cement',.5);
  low.block(.55,0,1.12,.28,.39);
  // Narrow soil transition beyond the weathered concrete. Distance and
  // cover vary longitudinally. Stop at openings instead of painting over them.
  for (const side of [-1,1]){
    for(let j=0;j<838;j++){
      const z=-104.75+j*.25;
      if(access(side,z)||access(side,z+.25))continue;
      const point=(v,k)=>{
        const t=z+v;
        const damp=.5+.25*sin(t*2.09+side)+.18*sin(t*.84)+.07*cos(t*8.9);
        const d=k===0?.185+.111*damp:k===1?.343:.405+.117*damp;
        const x=mainEdge(t,side,d);
        return [x,surfaceY(0,d,mainHalf)+.003,t];
      };
      for(let k=0;k<2;k++){
        const v=[point(0,k),point(.25,k),point(.25,k+1),point(0,k+1)];
        const tone=shade([1.01,.89,.69],.81+.117*sin(z*3.1)+.094*cos(z*4.2+side)+.063*sin(z*.8));
        root.face(...v,[tone,tone,shade(tone,.8),shade(tone,.8)],'gravel',null,v.map(([x,,z])=>[x/1.14,z/1.14]));
      }
    }
  }
}
