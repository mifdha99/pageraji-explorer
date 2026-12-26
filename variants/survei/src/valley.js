import * as T from 'three';
import {mats,imageMap,textureLoads} from './kit.js';
import {landscape} from './landscape.js';
import {elevation,bankY,clamp} from './paths.js';

const clock={value:0},sunColor={value:new T.Color(1,1,1)};
// Surface ripples ride downstream. Two decorrelated normal samples approximate
// the short wave trains. White water is restricted to the pools around rocks.
function water(foam){
 return new T.ShaderMaterial({
  uniforms:{t:clock,n:{value:imageMap('worn_asphalt_nor_gl')},sun:sunColor},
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
   uniform float t;uniform vec3 sun;uniform sampler2D n;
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
    ${foam?'gl_FragColor=vec4(sun*vec3(.82,.98,.92),smoothstep(.15,.8,shade.g)*(.23+.65*ripple));':'gl_FragColor=vec4(water*sun,1.);'}
    #include <colorspace_fragment>
   }`
 });
}
export async function valley(canvas,river){
 const renderer=new T.WebGLRenderer({canvas,antialias:!matchMedia('(pointer:coarse)').matches,powerPreference:'high-performance',preserveDrawingBuffer:true});
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(59,1,.055,2350);
 const {trail,out}=landscape(river);
 const sun=new T.DirectionalLight(0xffedbe,1.86),hemi=new T.HemisphereLight(0xe9f6ff,0xd6b193,1.47);
 scene.add(sun,sun.target,hemi);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;sun.castShadow=true;
 sun.shadow.mapSize.set(1024,1024);
 Object.assign(sun.shadow.camera,{near:2,far:110,left:-27,right:27,bottom:-27,top:27});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.045;sun.shadow.bias=-.0004;
 scene.background=new T.Color('#c1e6f4');scene.fog=new T.FogExp2('#c5ddec',river?.0075:.00221);
 const sky=new T.Mesh(new T.SphereGeometry(1790,48,26),new T.MeshBasicMaterial({map:imageMap('kloofendal_48d_partly_cloudy_puresky'),side:T.BackSide,fog:false,depthWrite:false}));
 sky.rotation.y=-1.27;sky.renderOrder=-8;scene.add(sky);
 const rock=imageMap('brown_mud_dry'),texture={
  upland:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:imageMap('grass_ground'),color:new T.Color(2.88,2.86,2.88)}),
  lava:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:rock,color:new T.Color(2.9,4.4,6.8)}),
  hills:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
  skyline:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}),
  flag:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),
  earth:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:mats.gravel.map,color:new T.Color(3.87,3.81,3.74)}),
  current:river?water(false):undefined,froth:river?water(true):undefined,
  fronds:mats.fronds.clone(),palm:mats.palm.clone(),leaf:mats.leaf.clone(),solid:mats.solid,
 };
 // Fade far terrain into the same colour as the low sky.
 sky.material.onBeforeCompile=s=>{
  s.vertexShader='varying float horizon;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhorizon=position.y/1790.;');
  s.fragmentShader='varying float horizon;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(vec3(.605,.742,.855)*diffuse,diffuseColor.rgb,smoothstep(-.09,.155,horizon));');
 };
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
   s.vertexShader='uniform float flowClock;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n'+motion);
  };
  texture[k].customProgramCacheKey=()=>k;
 }
 let back;
 for(const {g,name,part} of out){
  const m=new T.Mesh(g,texture[name]);scene.add(m);
  if(name==='skyline'){back=m;m.renderOrder=-2;m.material.depthWrite=false}
  m.name=part;m.castShadow=['lava','fronds','palm','flag','solid'].includes(name);m.receiveShadow=true;
 }
 // A thin drifting layer below the higher ridges leaves the foreground visible.
 const mist=new T.Group();
 if(!river){
  const cv=document.createElement('canvas');cv.width=cv.height=128;
  const c=cv.getContext('2d'),gr=c.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,.97)');gr.addColorStop(.56,'rgba(255,255,255,.54)');gr.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=gr;c.fillRect(0,0,128,128);
  const material=new T.SpriteMaterial({map:new T.CanvasTexture(cv),opacity:.44,depthWrite:false});
  for(let i=0;i<195;i++){
   const a=i*2.399,r=550+124*Math.sin(i*6.061)+68*Math.sin(i);
   const cl=new T.Sprite(material);
   cl.position.set(Math.sin(a)*r,49+24*Math.sin(i*.57),Math.cos(a)*r);
   cl.scale.set(174+74*Math.sin(i*5),52+13*Math.cos(i),1);mist.add(cl);
  }scene.add(mist);
 }
 let mode=0,lastShadow=-1,old=new T.Vector3(-99,0,0);
 function light(i){
  mode=i;sun.color.set(['#ffedd0','#fff6da','#ffac66','#eadbc4'][i]);
  hemi.color.set(['#dfedff','#f4f9ff','#c5bed9','#e0e8ef'][i]);
  hemi.intensity=[1.92,1.8,1.52,2.04][i];sun.intensity=[2.04,2.23,2.61,.58][i];
  scene.fog.density=(river?.0067:.00203)*[1,.68,1.11,2.76][i];
  scene.fog.color.set(['#c7e0ee','#c0def5','#f6b28d','#d8e1da'][i]);
  sky.material.color.set(['#ffffff','#fffefe','#ffb28c','#c4c6c8'][i]);
  sunColor.value.set(['#ffffff','#fefefe','#f9ab8e','#a6bacc'][i]);
  texture.skyline.color.copy(sunColor.value);if(back)back.visible=i!==3;
  old.set(-999,0,0);
 }
 light(0);
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(1550000/(w*h)),1.65));renderer.setSize(w,h,false);
  cam.aspect=w/h;cam.fov=w<h?74:57;cam.updateProjectionMatrix();
 }
 await Promise.all(textureLoads);resize();
 function draw(t,body){
  clock.value=t;sky.position.copy(cam.position);if(back)back.position.copy(cam.position);
  if(mist.children.length){mist.position.x=Math.sin(t*.034)*22;mist.visible=body.y>55;}
  if(t-lastShadow>.32||old.distanceToSquared(body)>3){
   old.copy(body);sun.target.position.copy(old);sun.position.copy(old).add(new T.Vector3(mode===2?-45:33,[34,56,18,38][mode],-16));
   renderer.shadowMap.needsUpdate=true;lastShadow=t;
  }
  renderer.render(scene,cam);
 }
 function slope(x,z){
  if(river&&z>-2)return {x:0,z:0};
  const model=river?bankY:elevation;
  return {x:model(x+.5,z)-model(x-.5,z),z:model(x,z+.5)-model(x,z-.5)};
 }
 return {scene,cam,trail,draw,light,resize,slope};
}
