import * as T from 'three';
import {surface} from './kit.js';
import {regionalHeight,height} from './surface';
import {river} from './trek.js';
import {riverX} from './paths.js';

export const riverSurface={
  sheet:{value:null},mirrorProjection:{value:new T.Matrix4()},reflection:{value:0}
};

// Replace the near clipping plane with the water plane in reflected camera
// space. This prevents the submerged halves of rocks painting over the sky.
function clipBelow(camera,plane){
  const p=plane.clone().applyMatrix4(camera.matrixWorldInverse);
  const c=new T.Vector4(...p.normal.toArray(),p.constant);
  const e=camera.projectionMatrix.elements;
  const q=new T.Vector4((Math.sign(c.x)+e[8])/e[0],(Math.sign(c.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
  const d=c.dot(q);
  if(d<=.001)return;
  c.multiplyScalar(2/d);
  e[2]=c.x;e[6]=c.y;e[10]=c.z+1-.00025;e[14]=c.w;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}

// River and village do not share a viewshed. One planar target is sufficient.
// Layer 1 excludes the two receivers, foam, fake shadow cards and UI.
export function roadMirror(renderer,scene,sky){
  const normal=new T.Vector3(),plane=new T.Plane(),point=new T.Vector3();
  const image=new T.PerspectiveCamera();
  const direction=new T.Vector3(),origin=new T.Vector3(),view=new T.Vector3();
  const reflected=new Set(['teras','windows','palm','roof','fronds','foliage','bulbs','far','solid','cement','vehicle','wrap','leaf']);
  for(const obj of scene.children){
    if(obj.isLight||obj===sky||reflected.has(obj.name))obj.layers.enable(1);
  }
  image.layers.set(1);
  let target,stamp='',refreshed=-10;
  function off(){
    stamp='';surface.reflection.value=riverSurface.reflection.value=0;
    return 'off';
  }
  function update(camera,c,time,quality,enabled){
    if(!renderer||!enabled)return off();
    const pos=camera.position,v=pos.z-river.z;
    const water=v>=-380&&v<=150&&Math.abs(pos.x-river.x-riverX(v))<72;
    if(!water&&(c.water<.07||Math.hypot(pos.x,pos.z)>555))return off();
    const dest=water?riverSurface:surface,mode=water?'logawa':'aspal';
    const high=quality==='Tinggi',low=quality==='Rendah',size=high?512:low?192:320;
    const key=mode+':'+c.key+':'+size+':'+camera.aspect+':'+camera.fov;
    camera.getWorldDirection(direction);
    if(target&&stamp===key&&time-refreshed<.95){
      if(time-refreshed<(high?.082:low?.22:.125)&&origin.distanceToSquared(pos)<1)return mode;
      if(origin.distanceToSquared(pos)<.006&&direction.distanceToSquared(view)<.00007)return mode;
    }
    if(water){
      point.set(river.x,river.y,river.z);
      normal.set(0,1,.013).normalize();
    }else{
      const x=pos.x+direction.x*5,z=pos.z+direction.z*5;
      point.set(x,height(x,z)+.038,z);
      normal.set((regionalHeight(x-1,z)-regionalHeight(x+1,z))*.5,1,
        (regionalHeight(x,z-1)-regionalHeight(x,z+1))*.5).normalize();
    }
    plane.setFromNormalAndCoplanarPoint(normal,point);
    const gap=plane.distanceToPoint(pos);
    if(gap<.04||gap>53)return off();
    stamp=key;refreshed=time;view.copy(direction);origin.copy(pos);
    const w=Math.max(2,Math.round(size*Math.min(1,camera.aspect)));
    const h=Math.max(2,Math.round(size*Math.min(1,1/camera.aspect)));
    if(!target)target=new T.WebGLRenderTarget(w,h);
    target.setSize(w,h);
    const inactive=water?surface:riverSurface;
    inactive.sheet.value=null;inactive.reflection.value=0;
    image.position.copy(origin).addScaledVector(normal,-2*gap);
    image.up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal);
    image.lookAt(direction.reflect(normal).add(image.position));
    image.projectionMatrix.copy(camera.projectionMatrix);
    image.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    image.updateMatrixWorld();
    clipBelow(image,plane);
    dest.mirrorProjection.value.multiplyMatrices(image.projectionMatrix,image.matrixWorldInverse);
    const prev=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate=false;
    try{
      renderer.setRenderTarget(target);
      renderer.render(scene,image);
      dest.sheet.value=target.texture;
      dest.reflection.value=.94;
    }finally{
      renderer.setRenderTarget(prev);
      renderer.shadowMap.needsUpdate=shadow;
    }
    return mode;
  }
  return {update,dispose(){off();surface.sheet.value=riverSurface.sheet.value=null;target?.dispose()}};
}
