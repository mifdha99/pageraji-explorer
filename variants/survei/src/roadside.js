// Surface details fitted to the three 2025 views, in the local metric frame.
// Microtexture is illustrative. No individual stain or leaf is a survey mark.
import {Plot,root,shade} from './kit.js';
import {height,groundY,mainX} from './geo';
import {mainEdge} from './section';
const {sin,cos,PI}=Math;
function leaf(p,x,y,z,a,l,w,colour){
  const point=(t,s)=>{
    const q=w*s*sin(PI*t),u=l*(t-.5);
    return [x+cos(a)*u+q*sin(a),y+.004+.004*t+.015*s*s*sin(t*PI),z-sin(a)*u+q*cos(a)];
  };
  for(const s of [-1,1])for(let i=0;i<2;i++){
    const a=i*.5,b=a+.5;
    p.face(point(a,0),point(a,s),point(b,s),point(b,0),shade(colour,s<0?.81:1.04),'leaf');
  }
}
export function vergeDetails(){
 // Fine matter on the dry side of the entry, never across the open gate.
 for(const [s,a,b] of [[1,-19,-16],[1,-13,-8.6],[-1,-35,-30],[-1,-44,-39],
   [1,-44,-40],[1,90.5,94],[-1,81,86],[-1,91.9,94.1]]){
   for(let j=0;j<18;j++){
     const z=a+(b-a)*(j+.5+.4*cos(39*j+a))/18;
     const x=mainEdge(z,s,.13+.081*sin(j*33)+.059*cos(j*1.48));
     leaf(root,x,groundY(x,z)-height(x,z)+.005,z,j*2.4,.091+.042*cos(z),.029,
        ['#765633','#957240','#916634','#aca25d','#625434'][j%5]);
   }
 }
 // Pale curved scuff visible at the corner on the Toko GP approach.
 const line=(t,u)=>{
   const z=-3.76+5.82*t,x=mainEdge(z,-1)+.028+1.03*sin(t*1.49)+u;
   return [x,groundY(x,z)-height(x,z)+.0028,z];
 };
 for(let i=0;i<32;i++){
   const t=i/32,v=t+1/32, r=.004+.005*sin(PI*t);
   if(i>24&&i%2)continue;
   root.face(line(t,-r),line(v,-r),line(v,r),line(t,r),shade('#aa9478',.67+.17*sin(i*2.63)),'leaf');
 }
 // Stone edging before the first white fence pier. Low, shaded and mossy.
 for(let i=0;i<6;i++){
   const z=-40.8-i*.49,x=mainX(z)-3.74,p=new Plot(x,z,1.446);
   p.box(0,.081,0,.51,.224,.269,'#675f49','cement',.6);
   p.block(0,0,.51,.269,.204);
   for(let j=0;j<5;j++){
     const t=.093*j-.19;
     p.face([t-.05,.196,-.13],[t+.051,.196,-.131],[t+.046,.196,.142],[t-.049,.196,.142],
        shade('#717344',.65+.31*sin(i*4.2+j)),'leaf');
     p.face([t-.05,.197,.141],[t+.051,.197,.141],[t+.053,.14+.045*sin(j),.141],[t-.041,.11,.143],
        shade('#5b6239',.75+.28*sin(i+j*2.14)),'leaf');
   }
 }
 // The coloured folds at the eastern verge in the fence view.
 // Only the visible surface is suggested. Its use is unknown.
 const z=-42.56,p=new Plot(mainX(z)+5.08,z,-.21);
 const sheet=(u,v)=>[(u-.5)*1.35,.413+.164*sin(v*PI)+.039*cos(29*u+v*2.4)-.081*u-.12*(2*u-1)**4,v*.86];
 for(let j=0;j<7;j++)for(let i=0;i<28;i++){
   const u=i/28,v=j/7;
   p.face(sheet(u,v),sheet(u+1/28,v),sheet(u+1/28,v+1/7),sheet(u,v+1/7),
    shade(i<21?'#b57695':'#50798b',.89+.14*sin(i*1.01)),'leaf');
 }
 const x=mainX(-5.97)+3.96, post=new Plot(x,-5.97);
 post.post(0,0,.064,7.38,'#96948a',9);
 post.block(0,0,.13,.13,7.38);
 post.box(0,7.22,0,.23,.074,1.04,'#585957');
 for(let i=0;i<3;i++){
   const z=-5.97+.365*(i-1),x0=mainX(-18)-2.87,y=height(x,z)+7.369,h=height(x0,-18)+7.03;
   post.rod([0,7.22,z+5.97],[0,7.38,z+5.97],.037,.031,'#585247');
   let prev;
   for(let j=0;j<=16;j++){
    const t=j/16,X=x+(x0-x)*t,Z=z+(-18-z)*t;
    const pt=[X,y+(h-y)*t-.98*t*(1-t)-height(X,Z),Z];
    if(prev)root.rod(prev,pt,.008,.008,'#4f4d48',4);
    prev=pt;
   }
 }
}
export function pseudostem(x,z,h){
  const p=new Plot(x,z);
  p.level=height(x,z);
  const top=h*.56;
  for(let j=0;j<12;j++){
    const a=j*2.4,H=top*(.63+.31*(j%4)/3),s=.057+.041*sin(j*3.81);
    const start=[.081*cos(a),.012,.081*sin(a)], end=[.048*cos(a),H,.048*sin(a)];
    p.rod(start,end,.056,.047,j%3===0?'#7c7846':'#856b40',6,'palm',1.42);
    // Papery sheaths fall from the pseudostem in uneven strips.
    const pt=(t,b)=>{
      const r=.108+t*s+.114*sin(t*PI)+t*t*.134;
      const q=(.059+.035*sin(4*t+j))*(1-.58*t)*b;
      return [r*cos(a)-q*sin(a),H+.021*sin(24*t+j)-t*(.46+.051*j)+.07*sin(PI*t),r*sin(a)+q*cos(a)];
    };
    for(let k=0;k<5;k++)for(const b of [-1,1]){
      const t=k*.2;
      p.face(pt(t,0),pt(t,b),pt(t+.2,b),pt(t+.2,0),
       shade(['#b69868','#84633e','#836447','#9b7b5d'][j%4],(.72+.15*b+.17*cos(8*k+j))),'leaf');
    }
  }
}
