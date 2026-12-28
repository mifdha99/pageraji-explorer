import * as T from 'three';

const vertexShader='varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}';
// Extract radiance before blurring. Four stratified taps help small bulbs
// survive the downsample. Also support the clamped, non-HDR framebuffer.
const extract=`
varying vec2 st;
uniform sampler2D src;
uniform float threshold;
uniform vec2 spread;
vec3 bright(vec2 p){
  vec3 c=max(texture2D(src,p).rgb,vec3(0.));
  float b=mix(dot(c,vec3(.2126,.7152,.0722)),max(c.r,max(c.g,c.b)),.35);
  float knee=threshold*.17;
  float s=clamp(b-threshold+knee,0.,2.*knee);
  return min(c,vec3(9.))*max(b-threshold,s*s/(4.*knee))/max(.0001,b);
}
void main(){
 vec2 a=spread*vec2(.29,.19),b=spread*vec2(-.19,.29);
 gl_FragColor=vec4(.25*(bright(st+a)+bright(st-a)+bright(st+b)+bright(st-b)),1.);
}`;
const blur=`
varying vec2 st;
uniform sampler2D src;
uniform vec2 axis;
void main(){
 vec3 c=.227027*texture2D(src,st).rgb;
 c+=.316216*(texture2D(src,st+1.384615*axis).rgb+texture2D(src,st-1.384615*axis).rgb);
 c+=.070270*(texture2D(src,st+3.230769*axis).rgb+texture2D(src,st-3.230769*axis).rgb);
 gl_FragColor=vec4(c,1.);
}`;
// Single scattering in world metres. March only to the first opaque
// surface. The sun uses the same packed PCF depth as direct lighting.
// The lamp terms integrate the visible segment through a radial fog lobe.
const scatter=`
#include <packing>
varying vec2 st;
uniform mat4 invProj,camWorld,lightSpace;
uniform sampler2D depthBuffer,sunDepth;
uniform vec3 beam,sunDir;
uniform float air;
uniform int steps;
uniform vec4 streetA,streetB;
float visibility(vec3 p){
 vec3 q=(lightSpace*vec4(p,1.)).xyz;
 vec3 edge=min(q,1.-q);
 float border=smoothstep(0.,.054,min(edge.x,min(edge.y,edge.z)));
 if(border<=0.)return .44;
 float d=unpackRGBAToDepth(texture2D(sunDepth,q.xy));
 return mix(.44,step(q.z-.00055,d),border);
}
float lamp(vec4 l,vec3 eye,vec3 ray,float dist){
 if(l.w<=.001)return 0.;
 vec3 delta=l.xyz-eye;
 float t=dot(delta,ray);
 float r2=max(0.,dot(delta,delta)-t*t);
 float h=sqrt(r2+.18);
 float integral=(atan((dist-t)/h)+atan(t/h))/h;
 return integral*(1.-smoothstep(4.,38.,r2))*l.w*.024;
}
void main(){
 vec4 p=invProj*vec4(st*2.-1.,2.*texture2D(depthBuffer,st).r-1.,1.);
 vec3 eye=camWorld[3].xyz;
 vec3 ray=normalize(mat3(camWorld)*p.xyz);
 float dist=min(32.,length(p.xyz)/max(.000001,p.w));
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float stride=dist/float(steps),sum=0.;
 if(beam.r>.0001){
   for(int i=0;i<14;i++){
     if(i>=steps)break;
     float t=(float(i)+jitter)*stride;
     sum+=visibility(eye+ray*t)*exp(-.055*t);
   }
 }
 float forward=max(dot(ray,sunDir),0.);
 float phase=.26+.72*pow(forward,4.)+1.52*pow(forward,20.);
 vec3 glow=beam*(phase*sum*stride*.0056);
 glow+=vec3(1.,.51,.18)*(lamp(streetA,eye,ray,dist)+lamp(streetB,eye,ray,dist));
 gl_FragColor=vec4(min(glow*air,vec3(.64)),dist/32.);
}`;
export function scattering(gl,hdr,rt,scene,sun){
 const lamps=scene.children.filter(o=>o.isPointLight);
 const target=()=>new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthBuffer:false});
 const glow=target(),tmp=target(),haze=target();
 const stage=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const shader=(fragmentShader,values)=>new T.ShaderMaterial({
   vertexShader,fragmentShader,depthTest:false,depthWrite:false,
   uniforms:Object.fromEntries(Object.entries(values).map(([key,value])=>[key,{value}]))
 });
 const filter=shader(extract,{src:rt.texture,spread:new T.Vector2(),threshold:1});
 const gaussian=shader(blur,{src:null,axis:new T.Vector2()});
 const volume=shader(scatter,{depthBuffer:rt.depthTexture,sunDepth:null,invProj:null,camWorld:null,
   lightSpace:sun.shadow.matrix,steps:8,beam:new T.Vector3(),sunDir:null,air:1,
   streetA:new T.Vector4(),streetB:new T.Vector4()});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),filter);quad.frustumCulled=false;stage.add(quad);
 function render(out,mat){quad.material=mat;gl.setRenderTarget(out);gl.render(stage,camera)}
 const uniforms={bloomMap:{value:null},shafts:{value:null},gain:{value:0},fogLight:{value:0}};
 return {
   uniforms,
   draw(camera3D,c,quality,bloom,volumetric){
     const high=quality==='Tinggi',low=quality==='Rendah';
     const prev=gl.getRenderTarget();
     const w=rt.width,h=rt.height;
     uniforms.gain.value=uniforms.fogLight.value=0;
     try{
       if(bloom){
         const ratio=low?6:4,bw=Math.ceil(w/ratio),bh=Math.ceil(h/ratio);
         glow.setSize(bw,bh);tmp.setSize(bw,bh);
         filter.uniforms.spread.value.set(1/bw,1/bh);
         filter.uniforms.threshold.value=hdr?1.18-.43*c.glow:.91-.28*c.glow;
         render(glow,filter);
         const u=gaussian.uniforms;
         u.src.value=glow.texture;u.axis.value.set(1/bw,0);render(tmp,gaussian);
         u.src.value=tmp.texture;u.axis.value.set(0,1/bh);render(glow,gaussian);
         uniforms.bloomMap.value=glow.texture;
         uniforms.gain.value=(.135+.48*c.glow+.045*c.gold)*(hdr?1:2);
       }
       if(volumetric&&sun.shadow.map){
         const u=volume.uniforms,ratio=low?6:high?3:4;
         haze.setSize(Math.ceil(w/ratio),Math.ceil(h/ratio));
         u.steps.value=low?6:high?14:10;
         u.sunDepth.value=sun.shadow.map.texture;
         u.invProj.value=camera3D.projectionMatrixInverse;u.camWorld.value=camera3D.matrixWorld;
         u.sunDir.value=c.dir;
         u.beam.value.set(c.sun.r,c.sun.g,c.sun.b).multiplyScalar(c.power*.37*c.day*(1+c.gold*1.2));
         u.air.value=.95+1.25*c.fog+.54*c.rain;
         for(const [i,key] of ['streetA','streetB'].entries()){
           const l=lamps[i];
           if(l)u[key].value.set(l.position.x,l.position.y,l.position.z,l.intensity/55);
           else u[key].value.set(0,0,0,0);
         }
         render(haze,volume);
         uniforms.shafts.value=haze.texture;uniforms.fogLight.value=1;
       }
     }finally{gl.setRenderTarget(prev)}
   },
   dispose(){for(const x of [glow,tmp,haze,filter,gaussian,volume,quad.geometry])x.dispose()}
 };
}
