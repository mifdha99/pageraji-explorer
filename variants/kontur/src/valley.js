import {riverSurface} from './reflections.js';
import * as T from 'three';
import {mats,imageMap} from './kit.js';

import {clamp} from './paths.js';

const clock={value:0},sunColor={value:new T.Color(1,1,1)};
// Surface ripples ride downstream. Two decorrelated normal samples approximate
// the short wave trains. White water is restricted to the pools around rocks.
function water(foam){
 const wave=imageMap('worn_asphalt_nor_gl');wave.colorSpace=T.NoColorSpace;
 return new T.ShaderMaterial({
  uniforms:{...riverSurface,t:clock,n:{value:wave},sun:sunColor},
  transparent:foam,depthWrite:!foam,side:T.DoubleSide,vertexColors:true,
  vertexShader:`
   varying vec3 pos,shade;
   uniform float t;
   void main(){
    pos=position;shade=color;
    pos.y+=.025*sin(pos.z*3.6-t*3.+pos.x)+.022*sin(pos.x*4.+pos.z-t*2.);
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,
  fragmentShader:`
   varying vec3 pos,shade;
   uniform float t;uniform vec3 sun;uniform sampler2D n,sheet;
   uniform mat4 mirrorProjection;
   uniform float reflection;
   void main(){
    vec2 st=pos.xz;
    vec2 a=texture2D(n,st*vec2(.05,.23)-vec2(.019,.18)*t).xy-.5;
    vec2 b=texture2D(n,st*vec2(.078,.079)+vec2(.021,-.079)*t+a*.072).xy-.5;
    vec3 v=normalize(cameraPosition-pos);
    float fold=sin(st.x*1.4-t+sin(st.y*2.2-t*1.2));
    float riffle=sin(15.*st.y-t*7.+2.*fold+sin(st.x*6.+st.y*4.-t*2.));
    vec3 N=normalize(vec3(a.x+b.x+.053*fold,.97,a.y+b.y+.106*riffle+.083*sin(st.x*.7+st.y*6.-t*2.)));
    vec3 ref=reflect(-v,N);
    float fres=pow(1.-clamp(dot(v,N),0.,1.),3.);
    float ripple=.5+.5*cos(st.y*3.7+a.x*31.+sin(st.x*.5+st.y*2.-t*1.7)*2.-t*4.);
    vec3 sky=mix(vec3(.064,.123,.101),vec3(.52,.73,.87),smoothstep(-.018,.25,ref.y+fold*.072));
    vec3 water=mix(shade*(.64+.57*ripple),sky,.22+fres*.53);
    water+=vec3(1.,.86,.56)*pow(max(dot(ref,normalize(vec3(.35,.46,-1.))),0.),154.)*1.5;
    water+=.059*pow(max(0.,riffle),6.)*ripple;
    water=mix(water,vec3(.59,.74,.86),smoothstep(70.,201.,length(cameraPosition-pos)));
    vec3 lit=water*sun;
    if(reflection>0.){
      vec4 projected=mirrorProjection*vec4(pos,1.);
      vec2 uv=projected.xy/max(.001,projected.w)*.5+.5;
      float edge=smoothstep(.0,.052,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
      vec2 warp=N.xz*vec2(.033,.096)+vec2(.003*fold,.004*riffle);
      vec3 sceneLight=texture2D(sheet,clamp(uv+warp,.002,.998)).rgb;
      float weight=edge*reflection*(.26+.59*fres)*(1.-smoothstep(51.,120.,length(cameraPosition-pos)));
      lit=mix(lit,sceneLight,weight);
    }
    ${foam?'gl_FragColor=vec4(sun*vec3(.82,.98,.92),smoothstep(.15,.8,shade.g)*(.23+.65*ripple));':'gl_FragColor=vec4(lit,1.);'}
    #include <colorspace_fragment>
   }`
 });
}

// A single global surface. Near tiles add metre-scale detail above a coarse
// copy of the same field, so the silhouette never follows the camera.
import {field,peak} from './trek.js';
import {surroundings,localBatches} from './range.js';
function distant(gpu){
 const p=[],color=[],uv=[],ix=[],pitch=gpu?8:18,w=Math.ceil(2580/pitch)+1;
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){
  const x=-976+i*pitch,z=-1872+j*pitch,k=j*w+i;
  const h=field(x,z),rim=clamp(1-Math.min(i,j,w-1-i,w-1-j)*pitch/255,0,1);
  const y=h-(gpu?4:9)-rim*rim*480;
  const dry=clamp((h-288+9*Math.sin(.084*x+.05*z))/98,0,1);
  const blue=clamp((h-4)/180,0,1);
  const slope=(field(x+6,z)-field(x-6,z))/12;
  const light=clamp(.92-slope*.63+.035*Math.cos(x+z),.38,1.5);
  const c=new T.Color('#73945e').lerp(new T.Color('#29475a'),blue).lerp(new T.Color('#7d7681'),dry).multiplyScalar(light);
  p.push(x,y,z);color.push(c.r,c.g,c.b);uv.push(i,j);
  if(i*j)ix.push(k-w-1,k-1,k-w,k-1,k,k-w);
 }
 const geo=new T.BufferGeometry();
 for(const [key,array,n] of [['position',p,3],['color',color,3],['uv',uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(array,n));
 geo.setIndex(ix);geo.computeVertexNormals();geo.computeBoundingSphere();
 const material=new T.MeshBasicMaterial({vertexColors:true,fog:false,side:T.DoubleSide});
 const haze={value:new T.Color()},humidity={value:0};
 material.onBeforeCompile=s=>{
  s.uniforms.haze=haze;s.uniforms.humidity=humidity;
  s.vertexShader='varying vec2 terrain;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n terrain=vec2(length(cameraPosition-position),position.y);');
  s.fragmentShader='varying vec2 terrain; uniform vec3 haze; uniform float humidity;\n'+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  float air=1.-exp(-terrain.x*.00036);
  float low=(1.-smoothstep(0.,389.,terrain.y))*smoothstep(50.,380.,terrain.x);
  float blend=clamp(air*.52+low*.37+humidity*smoothstep(28.,260.,terrain.x),0.,1.);
  vec3 sky=haze*mix(vec3(.49,.71,.94),vec3(1.),low);
  diffuseColor.rgb=mix(diffuseColor.rgb,sky,blend);`);
 };
 const mesh=new T.Mesh(geo,material);
 mesh.userData.relief=true;mesh.name='Slamet • relief';mesh.renderOrder=-2;
 return {mesh,update(c){material.color.setScalar(.088+.91*c.day);haze.value.copy(c.mist);humidity.value=c.fog*1.25+c.cloud*.13}};
}
// Re-index small spatial chunks. Only nearby detail is submitted to the GPU;
// the terrain, collision heights and path coordinates stay resident.
function* chunks(g){
 const idx=g.index.array,a=g.attributes.position.array,groups=new Map();
 const cell=72;
 for(let i=0;i<idx.length;i+=3){
  const k=idx[i]*3,key=Math.floor(a[k]/cell)*512+Math.floor(a[k+2]/cell);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(idx[i],idx[i+1],idx[i+2]);
 }
 const map=new Int32Array(a.length/3);
 for(const tri of groups.values()){
  const local=[],ids=[];
  for(const j of tri){
   if(!map[j])map[j]=ids.push(j);
   local.push(map[j]-1);
  }
  const part=new T.BufferGeometry();
  for(const [name,attr] of Object.entries(g.attributes)){
   const n=attr.itemSize,b=new Float32Array(ids.length*n);
   for(let i=0;i<ids.length;i++)for(let c=0;c<n;c++)b[i*n+c]=attr.array[ids[i]*n+c];
   part.setAttribute(name,new T.BufferAttribute(b,n));
  }
  for(const j of ids)map[j]=0;
  part.setIndex(local);part.computeBoundingSphere();
  yield part;
 }
}
export async function joinValley(scene,gpu,next){
 const far=distant(gpu);scene.add(far.mesh);far.mesh.layers.enable(1);
 const rock=mats.gravel.map,texture={
  upland:mats.grass.clone(),
  lava:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:rock,color:new T.Color(2.9,4.4,6.8)}),
  flag:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),
  earth:mats.gravel.clone(),
  current:gpu?water(false):new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),froth:gpu?water(true):new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.43}),
  fronds:mats.fronds.clone(),palm:mats.palm.clone(),leaf:mats.leaf.clone(),solid:mats.solid,
 };
 texture.upland.color.setRGB(2.88,2.86,2.88);
 texture.earth.color.setRGB(3.87,3.81,3.74);
 texture.lava.flatShading=false;
 texture.lava.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   vec3 grain=texture2D(map,vMapUv).rgb;
   float dry=.36+min(1.3,1.99*grain.r+.33*texture2D(map,vMapUv*4.).r);
   diffuseColor.rgb*=vec3(.35,.225,.155)*dry;
  `);
 };
 texture.upland.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   vec3 grain=texture2D(map,vMapUv).rgb;
   float dust=dot(grain,vec3(.45,.31,.24));
   diffuseColor.rgb*=mix(grain,vec3(dust),.67);
  `);
 };
 texture.fronds.alphaTest=.45;
 for(const k of ['leaf','fronds','flag']){
  texture[k].onBeforeCompile=s=>{
   s.uniforms.flowClock=clock;
   const motion=k==='flag'?'transformed.z+=.24*uv.x*sin(flowClock*4.+uv.x*11.);':k==='leaf'?'transformed.x+=.074*uv.y*sin(position.x+position.z+flowClock*2.);':'transformed.x+=.056*fract(uv.y*2.)*sin(position.z*.6+flowClock*1.7);';
   if(k==='fronds')s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',T.ShaderChunk.fog_fragment.replace('fogColor, fogFactor','fogColor * vec3(.72,.84,.86), fogFactor'));
  s.vertexShader='uniform float flowClock;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n'+motion);
  };
  texture[k].customProgramCacheKey=()=>k;
 }

 const tiles=[];
 function add(out){
  for(const {g,name,part} of out){
   for(const geometry of chunks(g)){
    const mesh=new T.Mesh(geometry,texture[name]);
    if(name!=='current'&&name!=='froth')mesh.layers.enable(1);
    mesh.name=part;mesh.receiveShadow=true;
    mesh.castShadow=['lava','fronds','palm','flag','solid'].includes(name);
    mesh.visible=false;mesh.matrixAutoUpdate=false;
    tiles.push(mesh);scene.add(mesh);
   }
   g.dispose();
  }
 }
 add(localBatches(true));
 await next('Merangkai jalur pendakian dan puncak…');
 add(localBatches(false));
 await next('Menyambung jalan desa dengan jembatan dan hutan…');
 add(surroundings());
 const fog=new T.Group();
 if(gpu){
  const cv=document.createElement('canvas');cv.width=cv.height=128;
  const c=cv.getContext('2d'),gr=c.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,.94)');gr.addColorStop(.46,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=gr;c.fillRect(0,0,128,128);
  const m=new T.SpriteMaterial({map:new T.CanvasTexture(cv),opacity:.46,depthWrite:false,fog:false});
  for(let i=0;i<94;i++){
   const a=i*2.399,r=646+122*Math.sin(i*6.061);
   const cloud=new T.Sprite(m);
   cloud.position.set(peak.x+Math.sin(a)*r,143+21*Math.sin(i*.57),peak.z+Math.cos(a)*r);
   cloud.scale.set(182+77*Math.sin(i*5),45+16*Math.cos(i),1);fog.add(cloud);
  }
  scene.add(fog);
 }
 return (cam,c,t,overview)=>{
  far.update(c);clock.value=t;sunColor.value.copy(c.tint).multiplyScalar(.25+.75*c.day);
  const p=cam.position;
  const range=overview?390:gpu?171:97;
  for(const mesh of tiles){
   const {center:q,radius:r}=mesh.geometry.boundingSphere;
   mesh.visible=(p.x-q.x)**2+(p.z-q.z)**2<(r+range)**2;
  }
  if(gpu){
   fog.visible=p.y>190;
   if(fog.visible){
    fog.position.x=17*Math.sin(t*.05);
    const m=fog.children[0].material;m.color.copy(c.mist);m.opacity=.55*clamp((p.y-190)/52,0,1);
   }
  }
 };
}
