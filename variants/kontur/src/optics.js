import {scattering} from './scattering.js';
import * as T from 'three';

// Single spatial resolve for WebGL 2. Depth stays in camera metres so detail
// follows geometry, independent of screen density and of dynamic render scale.
export const grades=['Netral','Alami','Sinema','Hangat'];
export const effects={natural:true,life:true,reflections:true,bloom:true,volume:true,grade:'Alami'};
const shader=`
varying vec2 st;
uniform sampler2D image;
uniform sampler2D zMap;
uniform vec2 texel,clipDist;
uniform float focal,sunlit,gold,turn;
uniform int samplesAO,grade;
uniform sampler2D bloomMap,shafts;
uniform float gain,fogLight;
float depthAt(vec2 p){
 float d=texture2D(zMap,p).r;
 return clipDist.x*clipDist.y / (clipDist.y-d*(clipDist.y-clipDist.x));
}
float luma(vec3 v){return dot(v,vec3(.24,.65,.11));}
vec3 readTone(vec2 p){return sqrt(max(texture2D(image,p).rgb,vec3(0.)));}
float occlude(vec2 delta,float z,float radius){
 float d=z-depthAt(st+delta);
 return smoothstep(.012*radius+.001*z,.26*radius,d)*(1.-smoothstep(.34*radius,radius,d));
}
void main(){
 vec2 x=vec2(texel.x,0.),y=vec2(0.,texel.y);
 vec3 m=readTone(st),n=readTone(st+y),s=readTone(st-y),e=readTone(st+x),w=readTone(st-x);
 float l=luma(m),N=luma(n),S=luma(s),E=luma(e),W=luma(w);
 float lo=min(l,min(min(E,W),min(N,S))),hi=max(l,max(max(E,W),max(N,S)));
 float edge=hi-lo;
 vec3 blur=.25*(n+s+w+e);
 // Reconstruct across jagged edges along the local tangent. For low
 // contrast textures restore just the bounded high-frequency component.
 vec2 grad=vec2(E-W,N-S);
 vec2 t=vec2(-grad.y,grad.x)/max(length(grad),.025)*texel;
 vec3 along=.5*(readTone(st+.67*t)+readTone(st-.67*t));
 vec3 c=mix(m,mix(along,blur,.17),.75*smoothstep(.095,.36,edge));
 c+=clamp(.28*(m-blur),vec3(-.026),vec3(.026))*(1.-smoothstep(.13,.28,edge));
 float z=depthAt(st);
 float shade=0.;
 if(z<32.){
   float radius=clamp(z*.105,.09,.69);
   float px=clamp(focal*radius/z,2.2,27.);
   vec2 dir=vec2(.83,.557);
   for(int i=0;i<6;i++){
     if(i>=samplesAO)break;
     float f=(float(i)+.66)/float(samplesAO);
     vec2 dp=dir*texel*px*f;
     float a=occlude(dp,z,radius),b=occlude(-dp,z,radius);
     shade+=.35*(a+b)+.65*min(a,b);
     dir=mat2(.362,.932,-.932,.362)*dir;
   }
   shade/=float(samplesAO);
 }
 c*=1.-.52*shade*(1.-smoothstep(15.,32.,z));
 // Restrict camera blur to the edges, with a depth test at silhouettes.
 if(abs(turn)>.25&&samplesAO>2){
   vec2 d=vec2(clamp(turn,-3.,3.)*texel.x*.69,0.);
   float weight=smoothstep(.1,.59,length(st-.5))*(1.-smoothstep(.1,.39,abs(depthAt(st+d)-z)));
   c=mix(c,.5*(readTone(st+d)+readTone(st-d)),weight*.23);
 }
 // Accumulate scattering and lens diffusion in linear radiance.
 vec3 rgb=max(c,vec3(0.));rgb*=rgb;
 if(fogLight>.5){
   vec4 veil=texture2D(shafts,st);
   vec2 ndc=st*2.-1.;
   float range=min(32.,z*length(vec3(ndc*vec2(texel.y/texel.x,1.)/(2.*focal*texel.y),1.)));
   float confidence=1.-smoothstep(.7,.95+.24*range,abs(veil.a*32.-range));
   rgb+=veil.rgb*confidence;
 }
 if(gain>0.)rgb+=gain*texture2D(bloomMap,st).rgb;
 c=sqrt(rgb);
 float mid=luma(c),light=smoothstep(.10,.82,mid);
 if(grade==1){
   vec3 white=vec3(1.024,1.002,.974)+gold*vec3(.04,.003,-.025);
   c*=mix(vec3(.977,1.007,1.034),white,light*sunlit);
   c=mix(vec3(luma(c)),c,.95);
 }else if(grade==2){
   c*=mix(vec3(.855,1.028,1.128),vec3(1.095,1.012,.894),light);
   c=mix(vec3(luma(c)),c,.89);
   c=(c-.32)*1.081+.327;
   c+=vec3(.006,.016,.024)*(1.-light);
   c*=1.-.105*smoothstep(.18,.72,length(st-.5));
 }else if(grade==3){
   c*=vec3(1.079,1.017,.923);
   c=mix(vec3(luma(c)),c,1.038);
 }
 // Roll off highlights without whitening saturated roof tiles or skin.
 c=max(vec3(0.),(c-.36)*1.057+.363);
 vec3 over=max(c-.793,vec3(0.));
 c=min(c,vec3(.793))+over/(1.+3.8*over);
 gl_FragColor=vec4(c*c,1.);
 #include <colorspace_fragment>
}`;
export function lens(gl,world,sun){
  if(!gl)return null;
  const hdr=gl.extensions.has('EXT_color_buffer_float');
  const depth=new T.DepthTexture(1,1,T.UnsignedIntType);
  const rt=new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthTexture:depth,
    colorSpace:hdr?T.LinearSRGBColorSpace:T.SRGBColorSpace});
  const screen=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),size=new T.Vector2();
  const light=scattering(gl,hdr,rt,world,sun);
  const u={...light.uniforms,grade:{value:1},turn:{value:0},image:{value:rt.texture},zMap:{value:depth},texel:{value:new T.Vector2()},clipDist:{value:new T.Vector2()},
    focal:{value:0},samplesAO:{value:4},sunlit:{value:1},gold:{value:0}};
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:u,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:shader}));
  quad.frustumCulled=false;screen.add(quad);
  return {
    draw(scene,camera,c,q,scale,turn=0,volume=true){
      u.turn.value=turn;
      gl.getDrawingBufferSize(size);
      const k=Math.min(1,scale/gl.getPixelRatio());
      const w=Math.max(2,Math.round(size.x*k)),h=Math.max(2,Math.round(size.y*k));
      rt.setSize(w,h);
      u.texel.value.set(1/w,1/h);u.clipDist.value.set(camera.near,camera.far);
      u.focal.value=h*.5*camera.projectionMatrix.elements[5];u.sunlit.value=c.day;u.gold.value=c.gold;
      u.samplesAO.value=q==='Rendah'?2:q==='Tinggi'?6:4;
      gl.setRenderTarget(rt);
      try{gl.render(scene,camera);}finally{gl.setRenderTarget(null);}
      light.draw(camera,c,q,effects.bloom,effects.volume&&volume);
      u.grade.value=grades.indexOf(effects.grade);
      gl.render(screen,cam);
      return [effects.grade,hdr?'HDR':'LDR',u.gain.value?'bloom':'',u.fogLight.value?'volume':''].filter(Boolean).join(' ');
    },
    dispose(){light.dispose();rt.dispose();quad.geometry.dispose();quad.material.dispose();}
  };
}

// CPU fallback uses an adjacent-pixel resolve and preserves a sharp centre.
// A separate output prevents the cached static colour buffer being altered.
export function canvasResolve(buf,dst,w,h){
  dst.set(buf);
  const row=w*4;
  for(let i=row+4;i<buf.length-row-4;i+=4){
    const y=buf[i+1],a=buf[i-3],b=buf[i+5],c=buf[i+1-row],d=buf[i+1+row];
    const edge=Math.max(a,b,c,d,y)-Math.min(a,b,c,d,y);
    const k=edge>56?.29:edge>27?.13:.025;
    for(let j=i;j<i+3;j++){
      const mid=buf[j],neighbours=(buf[j-4]+buf[j+4]+buf[j-row]+buf[j+row])*.25;
      dst[j]=(mid+(neighbours-mid)*k-93)*1.033+94;
    }
  }
}
