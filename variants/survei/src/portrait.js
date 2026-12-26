import * as T from 'three';
import {imageMap,textureLoads} from './kit.js';

// Forward is -Z. The two views have different focal lengths and scales.
// Columns: height, half-width, nose plane, occiput, frontal image row,
// half-width in the front image, row in the side image.
const levels = [
  [.012,.018,-.068,-.022,612,35,1060],
  [.018,.031,-.088,-.009,606,55,1056],
  [.028,.043,-.096,.003,588,82,1032],
  [.042,.055,-.098,.017,561,101,990],
  [.052,.062,-.096,.033,541,111,949],
  [.06,.066,-.099,.045,526,119,918],
  [.068,.069,-.097,.059,510,126,889],
  [.081,.073,-.094,.072,484,135,847],
  [.088,.076,-.094,.081,470,141,818],
  [.096,.079,-.095,.088,454,145,788],
  [.105,.081,-.095,.095,436,148,754],
  [.118,.083,-.095,.099,409,151,706],
  [.132,.083,-.093,.103,380,151,657],
  [.141,.082,-.093,.105,361,152,627],
  [.152,.082,-.097,.106,338,153,593],
  [.163,.083,-.1,.104,316,154,546],
  [.187,.085,-.098,.101,267,163,462],
  [.214,.083,-.092,.092,207,168,373],
  [.236,.078,-.074,.079,161,165,291],
  [.254,.065,-.051,.055,123,130,214],
  [.269,.042,-.032,.042,87,88,151],
  [.277,.001,.002,.003,69,2,117]
];
const {sin,cos,PI,exp}=Math;
const bell=(d,r)=>exp(-(d*d)/(r*r));
export function portrait(head){
  head.clear();
  const front=imageMap('wajah'), side=imageMap('profil');
  const light=[];
  const hair=new T.Group();
  head.add(hair);
  function sheet(parent,map,n,m,point,name,roughness=.84){
    const vertices=[],uv=[],index=[],colors=[];
    for(let j=0;j<=m;j++) for(let i=0;i<=n;i++){
      const [x,y,z,u,v,c=1]=point(i/n,j/m,j);
      vertices.push(x,y,z);uv.push(u,1-v);colors.push(c,c,c);
      const k=j*(n+1)+i;
      if(i<n&&j<m) index.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);
    }
    const g=new T.BufferGeometry();
    for(const [key,buf,size] of [['position',vertices,3],['uv',uv,2],['color',colors,3]])
      g.setAttribute(key,new T.Float32BufferAttribute(buf,size));
    g.setIndex(index);g.computeVertexNormals();
    const mat=new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true});
    // Low fill for the pre-lit photographic skin, dimmed after sunset.
    mat.emissiveMap=map;
    const mesh=new T.Mesh(g,mat);
    mesh.name=name;mesh.receiveShadow=true;
    light.push([mat,roughness,mesh]);
    parent.add(mesh);
  }
  function vertex(a,row,profile){
    const [y,w,f,b,fy,span,sy]=row, h=cos(a), x=sin(a)*w;
    const u=Math.abs(x);
    const z0=(b+f)*.5 - (b-f)*.5*(h>0 ? h**.76 : h);
    const nose=bell(x,.013)*(.024*bell(y-.098,.016)+.012*bell(y-.119,.028))+
       .009*bell(u-.013,.009)*bell(y-.093,.009);
    const eye=.007*bell(u-.034,.018)*bell(y-.137,.012);
    const cheek=.006*bell(u-.045,.023)*bell(y-.114,.02);
    const z=z0+(eye-nose-cheek)*Math.max(0,h);
    if(profile){
      const sx=T.MathUtils.clamp(694+z*3660,440,928);
      return [x,y,z,sx/1152,sy/2048,h<0?.52:.94];
    }
    return [x,y,z,(321-span*sin(a)*(1-.19*bell(y-.048,.052)))/639,(fy+sin(a)*16-12*bell(y-.037,.036))/1137,1.16];
  }
  // The neckline samples skin beneath the chin. Keep its base on the collar
  // when the head turns in response to steering or a change of direction.
  sheet(head.parent,front,30,7,(u,v)=>{
    const a=2*PI*(u-.5), w=.057+.027*(1-v)**3+.003*v*v;
    return [sin(a)*w,.495+.117*v,-.015+.005*v-cos(a)*w*.96,
      (319-60*sin(a))/639,(675-58*v)/1137,.95-.24*v];
  },'Leher',.75);
  // Bake both projections onto a common UV chart at load time. Smoothly
  // hand the cheek from one camera to the other across a 35-degree arc.
  const chart=new T.Texture();
  chart.colorSpace=T.SRGBColorSpace;
  const ready=Promise.all(textureLoads.slice(-2)).then(()=>{
    const target=document.createElement('canvas'),w=target.width=1024,h=target.height=560;
    const ctx=target.getContext('2d'),data=ctx.createImageData(w,h);
    function source({image}){
      const c=document.createElement('canvas');
      c.width=image.width;c.height=image.height;
      const k=c.getContext('2d');
      k.drawImage(image,0,0);
      const a=k.getImageData(0,0,c.width,c.height).data;
      return (u,v,channel)=>a[((u*c.width|0)+(v*c.height|0)*c.width)*4+channel];
    }
    const F=source(front),S=source(side);
    const count=levels.length-1;
    for(let i=0;i<w;i++){
      const a=((i+.5)/w-.5)*PI*2;
      const blend=T.MathUtils.smoothstep(Math.abs(a),.88,1.53);
      const points=levels.map(row=>{
        const f=vertex(a,row,false),s=vertex(a,row,true);
        return [f[3],f[4],s[3],s[4]];
      });
      for(let j=0;j<h;j++){
        const row=(1-(j+.5)/h)*count,m=row|0;
        const l=points[m],r=points[m+1],t=row-m;
        const u=l[0]+t*(r[0]-l[0]),v=l[1]+t*(r[1]-l[1]);
        const U=l[2]+t*(r[2]-l[2]),V=l[3]+t*(r[3]-l[3]);
        const k=4*(j*w+i);
        for(let c=0;c<3;c++)data.data[k+c]=(1-blend)*F(u,v,c)+blend*S(U,V,c);
        data.data[k+3]=255;
      }
    }
    ctx.putImageData(data,0,0);chart.image=target;chart.needsUpdate=true;
  });
  textureLoads.push(ready);
  sheet(head,chart,88,levels.length-1,(u,v,j)=>{
    const a=(u-.5)*PI*2;
    const [x,y,z]=vertex(a,levels[j],false);
    return [x,y,z,u,1-v,.56+.56*T.MathUtils.smoothstep(cos(a),-.42,.48)];
  },'Wajah');
  for(const s of [-1,1]){
    sheet(head,side,12,10,(u,v)=>{
      const a=(u-.5)*PI, r=Math.sin(PI*v)**.58;
      const z=.004+.022*sin(a)*r+.006*(v-.5);
      return [s*(.076+.02*cos(a)*r),.07+.065*v,z,(736+79*sin(a)*r)/1152,(854-205*v)/2048,.9];
    },'Telinga');
  }
  // A close-fitting crown plus tapered, wavy locks. Merge the locks into
  // a single indexed buffer so that they cost one draw call on a phone.
  sheet(head,side,40,12,(u,v)=>{
    const a=u*PI*2, h=cos(a), t=(1-v)*(1.72-1.08*h);
    const r=sin(t)*(1+.032*sin(a*9+v*6)+.017*sin(a*17-v*4));
    const z=.011-.12*r*h;
    return [sin(a)*r*.106,.16+.13*cos(t),z,(710+z*1470)/1152,(108+330*(1-v))/2048,.71];
  },'Rambut');
  const pos=[],idx=[],col=[],uv=[];
  function lock(points,width,color,thin=.53){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const n=14, k=7, start=pos.length/3;
    const axes=curve.computeFrenetFrames(n,false);
    for(let i=0;i<=n;i++){
      const t=i/n,p=curve.getPointAt(t);
      const r=width*(.03+Math.sin(Math.PI*(.21+.79*t))**.86)*(1-.38*t);
      for(let j=0;j<k;j++){
        const a=j*2*PI/k;
        const q=p.clone().addScaledVector(axes.normals[i],r*cos(a)).addScaledVector(axes.binormals[i],thin*r*sin(a));
        pos.push(...q.toArray());
        col.push(...new T.Color(color).multiplyScalar((.62+.32*sin(t*PI))*(j===1?1.4:1)).toArray());
        uv.push(j/k,t);
        const b=start+i*k+j,c=start+i*k+(j+1)%k;
        if(i<n)idx.push(b,c,b+k,b+k,c,c+k);
      }
    }
  }
  const dark=['#252328','#191a20','#2c2c31','#121317','#35333a'];
  for(const s of [-1,1]){
    for(let i=0;i<14;i++){
      const d=i/13, a=s*(.012+.028*d),w=.013+.006*sin(2.4*i);
      lock([[a,.269,-.046+.09*d],[s*(.042+.013*sin(i)),.275+.015*sin(4*i+.9*s),-.051+.11*d],
       [s*(.083+.016*cos(3.4*i+s)),.241+.015*sin(i),-.041+.12*d],
       [s*(.096+.012*sin(i)),.194+.008*cos(i+2*s),-.017+.103*d],
       [s*(.093+.012*cos(1.8*i)),.124+.035*sin(5*i),.029+.068*d]],w,dark[i%5]);
    }
    for(let i=0;i<9;i++){
      const t=i/9;
      const silver=i<3;
      lock([[s*(.006+.005*i),.25,-.085+.006*i],
        [s*(.021+t*.043+.006*sin(i+s)),.224+.03*t,-.103+.036*t],
        [s*(.041+.044*t+.007*sin(i+2*s)),.18+.021*t+.004*s,-.095+.034*t],
        [s*(.071+.019*t+.011*sin(i)),.147+.031*t+.006*sin(i*6+s),-.068+.038*t],
        [s*(.101+.005*sin(i)),.135+.032*t,-.014+.021*t]],
        silver?.0017:.0085,silver?['#bebcc0','#686973','#96949c'][i]:dark[i%5],.44);
    }
    for(let i=0;i<6;i++){
      const x=s*(.075+.005*i);
      lock([[x,.158,.038],[x,.091,.058],[x*.97,.03,.045],[x*1.11,-.025,.035],
        [x*1.21,-.037-.011*cos(i),.041]],.011,i===2?'#77767b':dark[i%5]);
    }
  }
  // Uneven flyaways break up the outline in close-up.
  for(const s of [-1,1])for(let i=0;i<13;i++){
    const v=i/13;
    lock([[s*.009,.257,-.056+.07*v],[s*(.03+.021*v),.279+.016*sin(i*5+s),-.05+.096*v],
       [s*(.09+.014*sin(i*3+s)),.245+.017*sin(i*8),-.031+.081*v],
       [s*(.105+.01*sin(i*4+s)),.182+.028*cos(i),.008+.083*v],
       [s*(.094+.019*sin(i)),.132+.033*cos(i),.039+.07*v]],
       i%3===0?.0014:.0027,i===2?'#6e6762':dark[i%5],.6);
  }
  for(let i=0;i<26;i++){
    const f=2*i/25-1,x=.095*f,z=.104-.044*f*f;
    lock([[x*.81,.208,z*.92],[x,.117,z+.018],[x*.89,.019,z+.014],
      [x*1.16,-.08+.022*cos(i*3),z+.045],[x*1.05+.009*sin(i),-.147+.047*Math.abs(f)+.027*sin(7*i),z+.061]],
      .012+.006*sin(i*4)**2,i===5||i===21?'#62636e':dark[i%5]);
  }
  const g=new T.BufferGeometry();
  for(const [key,buf,n] of [['position',pos,3],['color',col,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(buf,n));
  g.setIndex(idx);g.computeVertexNormals();
  const locks=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.55}));
  hair.add(locks);
  return (phase,motion,day,close)=>{
    hair.rotation.x=.026*motion*sin(phase*2-.7);
    hair.rotation.z=.021*motion*cos(phase-.3);
    for(const [m,k,part] of light){
      const skin=part.name!=='Rambut';
      part.receiveShadow=!(skin&&close);
      m.emissive.setRGB(1,.925,.85).multiplyScalar((.022+(skin&&close?.49:.33)*day)*k);
    }
  };
}
