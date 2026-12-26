import {root,shade,rnd,material,surface} from './kit.js';
import {runs,drainXZ,drainScale,crossings} from './section';
import {localOffset} from './surface';

// Coordinates are relative to the regional surface. Subtract the earthworks
// once because Plot.vertex will add both the base height and local cut.
function at(r,t,q,h){
  const [x,z]=drainXZ(r,t,q);
  return [x,h-localOffset(x,z),z];
}
function channel(r,earth=false){
  const n=Math.ceil((r.end-r.start)/(earth?.45:1.19));
  const pt=(t,q,y)=>at(r,t,q,y);
  for(let j=0;j<n;j++){
    const a=r.start+(r.end-r.start)*j/n,b=r.start+(r.end-r.start)*(j+1)/n;
    const f=drainScale(r,a),g=drainScale(r,b);
    const w=earth?.091:.184, A=-r.depth*.55*f+.012,B=-r.depth*.55*g+.012;
    const line=(q,h,k)=>[pt(a,q,h),pt(b,q,k)];
    function band(q,h,k,Q,H,K,color,tex='solid',tile=[1,1]){
      const [l,r]=line(q,h,k),[L,R]=line(Q,H,K);
      root.face(l,r,R,L,color,tex,tile);
    }
    const dark=shade(earth?'#302e21':'#233733',rnd(.81,1.07)),lit=shade(earth?'#4f513c':'#5b7872',rnd(.82,1.15));
    band(-w,A,B,0,A+.004,B+.004,[dark,dark,lit,lit],'stream');
    band(0,A+.004,B+.004,w,A,B,[lit,lit,dark,dark],'stream');
    if(f*g>.5&&rnd()>.18){
      const t=a+rnd(.1,.7)*(b-a), y=A+(B-A)*(t-a)/(b-a)+.008;
      root.face(pt(t,-w*.62,y),pt(t+.013,-.01,y),pt(t+.04,w*.47,y),null,'#8ba195');
    }
    if(earth){
      for(const s of [-1,1]){
        // Two strata give a darker wet toe and an irregular grass lip.
        const lip=t=>.28+.044*Math.sin(2.14*t+s)+.022*Math.sin(7.34*t);
        const inner=pt(a,s*lip(a),-.043), next=pt(b,s*lip(b),-.043);
        root.face(pt(a,s*.084,A-.018),pt(b,s*.084,B-.018),next,inner,
          [[.17,.14,.092],[.19,.15,.09],[.86,.78,.48],[.77,.67,.46]],'gravel',[.51,.28]);
        root.face(inner,next,pt(b,s*.439,.004),pt(a,s*.439,.004),
          [[.47,.56,.32],[.42,.53,.29],[1.18,1.43,.84],[1.12,1.29,.8]],'grass',[.19,.1]);
      }
      continue;
    }
    for(const s of [-1,1]){
      const h=.045+.006*Math.sin(a*.74+s),k=.045+.006*Math.sin(b*.74+s);
      const c=rnd(.8,1.07);
      const rim=shade([1.2,1.15,1.07],c);
      const moss=shade([.48,.54,.38],c);
      band(s*.116,A-.07,B-.07,s*.302,h,k,[[.095,.12,.1],[.092,.11,.1],moss,moss],'cement',[.64,.29]);
      band(s*.302,h,k,s*.443,h-.007,k-.007,[moss,moss,rim,rim],'cement',[.69,.115]);
      band(s*.443,h-.007,k-.007,s*.48,-.042,-.042,[rim,rim,moss,moss],'cement',[.72,.09]);
      if(j%2===0){
        root.face(pt(a,s*.302,h+.002),pt(a+.016,s*.302,h+.002),pt(a+.018,s*.443,h-.004),
          pt(a,s*.443,h-.004),'#524f41');
      }
    }
  }
}

export function drainage(){
  const water=material('stream');
  water.onBeforeCompile=shader=>{
    shader.uniforms.rainClock=surface.rainClock;
    shader.uniforms.haze=surface.haze;
    shader.vertexShader='varying vec3 riverPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      riverPos=position;`);
    shader.fragmentShader='varying vec3 riverPos;uniform vec2 rainClock;uniform vec3 haze;\n'+
      shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec2 v=riverPos.xz;
        float t=rainClock.x;
        float ripples=sin(v.x*39.+v.y*15.-t*2.5+2.*sin(v.y*33.-t))+
          .65*cos(v.y*57.+v.x*8.+t*2.9)+.31*sin((v.x-v.y)*141.-t*5.3);
        float sheen=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        float glint=.045*(1.+.54*ripples)+.113*smoothstep(1.38,1.9,ripples);
        outgoingLight=mix(outgoingLight,haze,clamp((glint+.077*sheen)*(1.+.45*rainClock.y),0.,.4));
        #include <opaque_fragment>`);
  };
  runs.forEach(r=>channel(r,!r.lane));
  channel({lane:true,start:-12.1,end:.4,side:-1,offset:2.37,depth:.3},true);
  for(const {r,t,half,grate} of crossings){
    const a=t-half,b=t+half;
    const p=(x,q,h)=>at(r,x,q,h);
    const deck=(a,b,q,w,h,tint,map='solid')=>
      root.face(p(a,q,h),p(b,q,h),p(b,w,h),p(a,w,h),tint,map,[(b-a)/1.8,(w-q)/1.8]);
    if(grate){
      for(const s of [-1,1])deck(a,b,.237*s,.387*s,.065,'#302f29');
      for(let x=a;x<b;x+=.088){
        deck(x,x+.038,-.354,.354,.072,'#706c5b');
        root.face(p(x,-.354,.072),p(x,.354,.072),p(x,.354,.033),p(x,-.354,.033),'#342e2a');
      }
    }else{
      deck(a,b,-.505,.505,.072,[1.25,1.16,1.08],'cement');
      deck(t-.012,t+.012,-.492,.492,.074,'#45453e');
      for(const x of [a,b])
        root.face(p(x,-.505,.072),p(x,.505,.072),p(x,.505,-.04),p(x,-.505,-.04),
          ['#aaa595','#aaa595','#403b33','#403b33']);
    }
  }
}
