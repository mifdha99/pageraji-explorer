import * as T from 'three';
import {canvasMap} from './kit.js';
import {height,groundY,obstacle,roadDistance,clamp,mainX} from './geo';
import {localOffset} from './surface';
import {crossingHeight,entranceY,keepClear} from './section';
const {sin,cos,PI,hypot}=Math;
const grove=new Map(), high=[];
const cell=4;
const key=(a,b)=>a*4096+b;
export function shrub(x,z,h,red,base){
  const id=key(Math.floor(x/cell),Math.floor(z/cell));
  if(!grove.has(id))grove.set(id,[]);
  grove.get(id).push({x,z,h,red,base});
}
export function frond(x,z,h,kind,span) {high.push({x,z,h,kind,span});}
export const canopyAnchors=()=>high;
function random(seed) {
  let n=seed|0;
  return ()=>{n=(Math.imul(n,1664525)+1013904223)|0;return (n>>>0)/4294967296;};
}
const leafColors=[0x597034,0x718b37,0x586f2a,0x597e40,0x758637,0x687d2f,0x496827,0x435e24,0x889538,0x496736,0x537137,0x869838,0x806438,0x967d46,0x682433,0x904032,0xa84b37,0x37522a].map(x=>new T.Color(x));
export class Plant{
  constructor(seed){
    this.rand=random(seed);this.xyz=[];this.rgb=[];this.uv=[];this.ix=[];this.flex=[];
  }
  vertex(x,y,z,color,light,u,v,flex){
    const c=leafColors[color];
    this.xyz.push(x,y,z);this.uv.push(u,v);
    this.rgb.push(c.r*light,c.g*light,c.b*light);this.flex.push(flex);
  }
  // Widen a spine into a tapered blade, with a crease down the midrib.
  blade(x,y,z,a,len,width,rise,droop,color,detail,fold,stiff=0,shade=1){
    const dx=sin(a),dz=cos(a),curve=(this.rand()-.5)*len*.22;
    const n=fold?3:2, roll=(this.rand()-.5)*.79;
    for(let j=0;j<=detail;j++){
      const t=j/detail, f=len*t, bow=curve*t*t;
      const w=width*(fold?.05+.95*sin(PI*(.015+.975*t))**.64:.055+.945*(1-t*t));
      const Y=y+rise*t-droop*t*t,light=shade*(.43+.62*t+.19*sin(t*PI));
      const sway=stiff+.32*t*(Math.abs(rise)+len)*(.37+.63*t);
      const idx=this.flex.length;
      for(let l=0;l<n;l++){
        const side=2*l/(n-1)-1;
        const edge=bow+w*side;
        this.vertex(x+dx*f+dz*edge,Y+w*(side*roll-.24*Math.abs(side)*fold),z+dz*f-dx*edge,
          color,light*(side===0?1.28:side>0?.89:1.03),l/(n-1),t,sway);
        if(j&&l){
          const b=idx+l;
          this.ix.push(b-n-1,b-1,b,b-n-1,b,b-n);
        }
      }
    }
  }
  grass(x,y,z,h,n){
    const r=this.rand,a=r()*6.28,base=Math.floor(5*r()),sun=.65+.46*r();
    for(let i=0;i<n;i++){
      const phi=a+i*2.399+r()*.32,L=h*(.51+.65*r()),s=.05+.22*r();
      const color=r()<.055?12:((base+i)%8);
      this.blade(x+sin(phi)*s*h,y-.012,z+cos(phi)*s*h,phi,L*(.13+.64*r()),
        .004+.011*r(),L*(.98+.31*r()),L*(.13+.57*r()),color,3,false,0,sun);
    }
  }
  bush(x,y,z,h,red){
    const r=this.rand;
    const stems=5+(h>.9?2:0);
    for(let j=0;j<stems;j++){
      const a=j*2.4+sin(x+z)*3,slant=h*(.17+.31*r()),rise=h*(.57+.45*r());
      const length=h*(.14+.12*r());
      this.blade(x,y,z,a,slant,.009*h,rise,0,12,2,false);
      for(let k=0;k<6;k++){
        const t=.28+k*.142;
        const X=x+sin(a)*slant*t,Y=y+rise*t,Z=z+cos(a)*slant*t;
        const b=a+(k%2?-1:1)*(.29+r()*1.26);
        const L=length*(.58+r()*.63);
        this.blade(X,Y,Z,b,L,L*(.135+r()*.17),L*(.45+.76*r()),L*(.41+r()*.81),
          red?14+Math.floor(3*r()):Math.floor(11*r()),3,true,.32*t*(slant+rise),.7+.39*t);
      }
    }
  }
  banana(h){
    const r=this.rand;
    const H=h*.57;
    for(let i=0;i<8;i++){
      const a=i*2.399+r()*.5,t=i/7;
      const L=h*(.215+.235*t)*(.87+.23*r()),lift=h*(.427+.214*r()),fall=h*(.074+.647*t);
      const color=i===7?12:i<3?9:[10,6,7,17][Math.floor(4*r())];
      const w=h*(.05+.029*r()),Y=H-.14*t;
      const dx=sin(a),dz=cos(a);
      // Individual ragged lobes share one curving central rib.
      for(const side of [-1,1]){
        let last=-1;
        const cuts=18;
        for(let j=0;j<=cuts;j++){
          const u=j/cuts, light=.68+.46*u;
          const span=w*(.04+.96*sin(u*PI)**.57)*(.94+.09*r());
          const X=L*u*dx,Z=L*u*dz,yy=Y+lift*u-fall*u*u;
          const flex=u*u*L*.49, base=this.flex.length;
          this.vertex(X,yy,Z,color,light*1.37,.5,u,flex);
          const split=j>4&&j<cuts-1&&r()<.16;
          const edge=side*span*(split?.22:1);
          this.vertex(X+dz*edge+.03*dx,yy-.22*span+side*span*.31*sin(u*4+i)+.014*sin(7*j),Z-dx*edge+.03*dz,
            color,light*(side>0?.78:.99),side>0?1:0,u,flex);
          if(last>=0)this.ix.push(last,base,base+1,base+1,last+1,last);
          last=base;
        }
      }
      this.blade(0,Y+.004,0,a,L,.013,lift,fall,11,16,false,0,1.06);
    }
    for(let j=0;j<6;j++)this.blade(0,-.074,0,j*1.047,.06,.084,H+.12,0,j%2?12:7,3,false,0,.72);
  }
  palm(h,span){
    const r=this.rand;
    for(let j=0;j<12;j++){
      const a=j*2.399+.45*r(),v=j/11,L=span*(.3+r()*.18);
      const drop=L*(.63+.7*v),rise=L*(1.31-.77*v),color=j===11?12:Math.floor(7*r());
      this.blade(0,h,0,a,L,.057,rise,drop,5,12,false);
      for(let i=1;i<=18;i++){
        const f=i/19,x=sin(a)*L*f,z=cos(a)*L*f,y=h+rise*f-drop*f*f;
        const len=L*(.087+.155*sin(PI*f))*(.82+.26*r());
        for(const s of [-1,1])this.blade(x,y,z,a+s*(1.19-.72*f),len,.036+.022*r(),.058,
          len*(.66+.33*r()),color,3,false,f*L*.78,.62+.39*r());
      }
    }
  }
  geometry(){
    const g=new T.BufferGeometry();
    for(const [name,v,n] of [['position',this.xyz,3],['color',this.rgb,3],['uv',this.uv,2],['flex',this.flex,1]])
      g.setAttribute(name,new T.Float32BufferAttribute(v,n));
    g.setIndex(this.ix);g.computeVertexNormals();g.computeBoundingSphere();
    g.boundingSphere.radius+=.6;
    return g;
  }
}
function groundPatch(i,j,rich){
  const x=i*cell,z=j*cell,flora=new Plant(Math.imul(i,10939)^Math.imul(j,19081)^29317),r=flora.rand;
  const d=roadDistance(x+2,z+2);
  if(d>7||d< -3)return;
  const y=height(x,z);
  for(const b of grove.get(key(i,j))||[]){
    flora.bush(b.x-x,height(b.x,b.z)-y+Math.max(-.045,b.base-.13),b.z-z,b.h,b.red);
  }
  for(let k=0;k<109;k++){
    const fixed=Math.abs(z)<104&&Math.abs(x-mainX(z))<12;
    const u=fixed?(k%11+.5)*4/11:r()*4,v=fixed?(Math.floor(k/11)+.5)*.4:r()*4,X=x+u,Z=z+v;
    if(keepClear(X,Z))continue;
    const gap=roadDistance(X,Z);
    if(gap<.335 ||gap>3.4 ||localOffset(X,Z)<-.026||obstacle(X,Z,.08)||
       (gap<1.5&&crossingHeight(X,Z))||Number.isFinite(entranceY(X,Z)))continue;
    const cluster=.52+.21*sin(2.75*X+1.2*Z)+.18*cos(Z*4.3-X)+.19*sin(Z*7-X*3);
    if(cluster<.23||gap>1.8&&r()>.33)continue;
    const size=(.07+cluster*.29)*clamp(gap/.62,.47,1);
    const Y=groundY(X,Z)-y;
    flora.grass(u,Y,v,size,rich?8:5);
    if(cluster>.64&&r()>.74){
      for(let j=0;j<5;j++)flora.blade(u,Y,v,j*2.4,size*.98,.025+.024*r(),size*1.11,
        size*(.45+.52*r()),j%2?8:10,4,true);
    }
  }
  if(flora.ix.length)return {x,y,z,flora};
}
// The near field is regenerated from fixed world cells, never from frame noise.
export function botany(scene,gpu){
  const group=new T.Group();scene.add(group);
  const veins=canvasMap(256,512,(ctx,w,h)=>{
    const r=random(82),data=ctx.createImageData(w,h);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const x=(i-128)/128,u=Math.abs(x),v=j/512;
      const wrinkle=sin(451*v+71*u+1.7*sin(57*v)+2*sin(5*u));
      const vein=(v*23+u*1.74+.12*sin(39*v)+.2*u*u)%1;
      const rib=Math.max(0,1-u*49);
      const tone=218+7*wrinkle+10*sin(58*v+28*u)+r()*13+(vein<.093?19:0)-23*u**3-9*sin(u*13+v*51);
      const n=(j*w+i)*4;
      data.data[n]=tone+rib*56;
      data.data[n+1]=tone+6+rib*38;
      data.data[n+2]=tone-5+rib*19;
      data.data[n+3]=255;
    }
    ctx.putImageData(data,0,0);
  });
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,map:veins,vertexColors:true,roughness:.73,metalness:0});
  const wind={value:0},clock={value:0},contact={value:new T.Vector3()};
  const vertex=`
    #include <begin_vertex>
    vec3 w=(modelMatrix*vec4(position,1.)).xyz;
    float a=seconds*(1.24+gust)+dot(w.xz,vec2(.78,.36));
    float ripple=.68+.22*sin(dot(w.xz,vec2(.24,.13))-seconds*.82)+.10*sin(a*.43+2.1);
    float s=flex*gust*ripple*(sin(a)*.72+sin(a*2.13)*.17+sin(a*.55)*.27);
    transformed.z+=flex*gust*.08*cos(a*2.83+position.y*.74);
    transformed.xz+=s*vec2(.66,.25);
    transformed.y-=abs(s)*.14;
    vec3 d=w-feet;
    float brush=(1.-smoothstep(.12,.56,length(d)))*min(1.,flex*4.);
    transformed.xz+=d.xz*brush;
    transformed.y-=.11*brush;
  `;
  function inject(shader){
    Object.assign(shader.uniforms,{gust:wind,seconds:clock,feet:contact});
    shader.vertexShader='attribute float flex; uniform float seconds, gust; uniform vec3 feet;\n'+shader.vertexShader.replace('#include <begin_vertex>',vertex);
  }
  mat.onBeforeCompile=shader=>{
    inject(shader);
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float d=abs(vMapUv.x-.5);
      float veins=sin(145.*(vMapUv.y-.31*d));
      float ridge=1.-smoothstep(.004,.024,d);
      diffuseColor.rgb*=.94+.23*ridge+.036*veins*(1.-smoothstep(.003,.02,fwidth(vMapUv.y)));
    `).replace('#include <opaque_fragment>',`
      outgoingLight += diffuseColor.rgb*.07;
      #include <opaque_fragment>
    `);
  };

  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});depth.onBeforeCompile=inject;
  const cache=new Map();
  function add(data,k,isCrown=false){
    if(!data){cache.set(k,null);return;}
    const {x,y,z,flora}=data,g=flora.geometry();
    const obj=new T.Mesh(g,mat);obj.name='botany';
    obj.receiveShadow=true;obj.castShadow=isCrown;
    if(isCrown)obj.layers.enable(1);
    obj.customDepthMaterial=depth;
    obj.position.set(x,y,z);group.add(obj);
    obj.userData.rest=gpu?null:g.attributes.position.array.slice();
    obj.userData.crown=isCrown;
    cache.set(k,obj);
  }
  let old='',lastTime=-1;
  return (p,t,c,q)=>{
    const u=Math.floor(p.x/cell),v=Math.floor(p.z/cell);
    const stamp=u+'/'+v+'/'+q;
    if(stamp!==old){
      old=stamp;
      const keep=new Set(),r=gpu?(q==='Rendah'?3:q==='Sedang'?4:5):2;
      for(let i=u-r;i<=u+r;i++)for(let j=v-r;j<=v+r;j++){
        if((i-u)**2+(j-v)**2>(r+.55)**2)continue;
        const k=key(i,j)+'/'+q;keep.add(k);
        if(!cache.has(k))add(groundPatch(i,j,!!gpu&&q!=='Rendah'),k);
      }
      for(let i=0;i<high.length;i++){
        const {x,z,h,kind,span}=high[i];
        if(hypot(x-p.x,z-p.z)>(gpu?52:28))continue;
        const k='c'+i;keep.add(k);
        if(!cache.has(k)){
          const flora=new Plant(4201+i*17);
          if(kind==='palm')flora.palm(h,span);else flora.banana(h);
          add({x,z,y:height(x,z),flora},k,true);
        }
      }
      for(const [k,obj] of cache)if(!keep.has(k)){
        if(obj){group.remove(obj);obj.geometry.dispose();}
        cache.delete(k);
      }
    }
    wind.value=.12+.52*c.wind;clock.value=t;contact.value.set(p.x,p.y??groundY(p.x,p.z),p.z);
    mat.roughness=.82-.34*c.water;
    if(gpu||t-lastTime<1/24)return;
    lastTime=t;
    for(const obj of group.children){
      const g=obj.geometry,pos=g.attributes.position.array,rest=obj.userData.rest,f=g.attributes.flex.array;
      const x=obj.position.x,z=obj.position.z;
      const dist=hypot(x+2-p.x,z+2-p.z);
      obj.visible=dist<(obj.userData.crown?21:8.4);
      if(!obj.visible||dist>14)continue;
      const phase=t*(1.24+wind.value)+x*.78+z*.36;
      const gust=wind.value*(.72+.24*sin(x*.24+z*.13-t*.82))*(.67*sin(phase)+.19*sin(phase*2.13));
      for(let j=0,i=0;i<pos.length;i+=3,j++){
        const s=f[j]*gust;
        const dx=x+rest[i]-p.x,dz=z+rest[i+2]-p.z;
        const brush=obj.userData.crown?0:Math.max(0,1-3.4*(dx*dx+dz*dz))*Math.min(1,f[j]*4);
        pos[i]=rest[i]+s*.66+dx*brush;
        pos[i+1]=rest[i+1]-.11*brush-.14*Math.abs(s);
        pos[i+2]=rest[i+2]+s*.25+dz*brush;
      }
    }
  };
}
