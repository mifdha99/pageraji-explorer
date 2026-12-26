import * as T from 'three';
import type { Explorer } from './controller';
import { clamp } from './geo';

const {sin,cos,PI} = Math;
const mix = T.MathUtils.lerp;

// Runtime pose layer for the original jointed avatar. Work in pelvis space
// and leave the sampled resting pose and bicycle rig independent.
export function locomotion(model:T.Object3D) {
  const joint = (name:string)=>model.getObjectByName(name)!;
  const hips=joint('Pelvis'), chest=joint('Chest'), head=joint('Head');
  const sides = ['L','R'].map((id,i)=>({
    s:i?1:-1, upper:joint('Thigh'+id), lower:joint('Calf'+id),
    shoe:joint('Shoe'+id), arm:joint('UpperArm'+id), elbow:joint('Forearm'+id)
  }));
  const down=new T.Vector3(0,-1,0), goal=new T.Vector3(), pole=new T.Vector3(), knee=new T.Vector3();
  const upperQ=new T.Quaternion(), lowerQ=new T.Quaternion(), toeQ=new T.Quaternion();
  const toeEuler=new T.Euler();
  let forward=0, right=0, effort=0, flight=0, leading=1;
  function solve(leg:typeof sides[number],pitch:number,yaw:number,blend:number){
    const a=-leg.lower.position.y,b=-leg.shoe.position.y;
    const length=clamp(goal.length(),.045,a+b-.0001);
    goal.normalize();
    const along=(a*a-b*b+length*length)/(2*length);
    pole.addScaledVector(goal,-pole.dot(goal)).normalize();
    knee.copy(goal).multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)));
    goal.multiplyScalar(length).sub(knee);
    upperQ.setFromUnitVectors(down,knee.normalize());
    lowerQ.setFromUnitVectors(down,goal.normalize());
    toeQ.setFromEuler(toeEuler.set(pitch,yaw,0));
    leg.upper.quaternion.slerp(upperQ,blend);
    leg.lower.quaternion.slerp(upperQ.invert().multiply(lowerQ),blend);
    leg.shoe.quaternion.slerp(lowerQ.invert().multiply(toeQ),blend);
  }
  return function pose(p:Explorer,dt:number){
    if(p.riding || p.portrait){
      forward=right=effort=flight=0;
      return;
    }
    const ease=1-Math.exp(-dt*19);
    const velocity=Math.hypot(p.localRight,p.localForward);
    if(velocity>.09){
      right=mix(right,p.localRight/velocity,ease);
      forward=mix(forward,p.localForward/velocity,ease);
    }
    const pivot=clamp(Math.abs(p.turning)*.32,0,1);
    effort=mix(effort,clamp(velocity/.84,0,1),ease);
    if(p.airborne && flight<.03)leading=cos(p.stride*PI*2)>0?1:-1;
    flight=mix(flight,p.airborne?1:0,1-Math.exp(-dt*(p.airborne?17:23)));
    const {duck,prone,landing}=p;
    const turn=pivot*(1-effort)*(1-prone), ground=1-flight;
    const active=Math.max(effort,turn,duck,prone,flight,landing);
    const q=p.stride*2*PI, wave=cos(q), swing=sin(q);
    const run=clamp((p.speed-1.8)/1.9,0,1)*(1-duck);
    const sideways=right*right, slide=sideways*effort, motion=ground*effort;
    const back=Math.max(0,-forward);
    const gait=motion*(1-prone);
    // Shoulder and head track a held glance only up to a natural neck angle.
    const glance=clamp(p.peekX,-1.12,1.12)*(1-.64*prone);
    const twist=-wave*forward*gait*(.15+.08*run);
    head.rotation.y-=glance*.68;
    head.rotation.x-=clamp(p.lookPitch-.105,-.44,.7)*.36;
    if(active<.001){chest.rotation.y-=glance*.19;return;}
    const crouch=duck*(1-prone);
    const bounce=sin(q+run*.45)**2;
    const normalHeight=.811+.048*bounce-.062*run-.035*slide;
    const bodyY=mix(mix(.862,normalHeight,effort),.556+.035*bounce*motion,duck);
    hips.position.y=mix(hips.position.y,mix(bodyY,.157+.015*motion*cos(2*q),prone)
      -.119*landing-.072*flight,Math.min(1,active*1.6));
    hips.position.x=mix(hips.position.x,.024*swing*motion+.031*motion*prone*wave,active);
    hips.position.z=.065*crouch+.055*landing;
    hips.rotation.y=mix(hips.rotation.y,-.25*twist+.082*prone*wave*effort,active);
    const lean=-.031-(.05+.17*run)*forward*effort-.36*crouch-.17*flight-.26*landing;
    const tilt=mix(lean,-1.31,prone);
    chest.rotation.x=mix(chest.rotation.x,tilt,active);
    chest.rotation.z=mix(chest.rotation.z,-right*motion*(.065+.1*run)+.026*gait*swing,active);
    chest.rotation.y=mix(chest.rotation.y,twist-.135*right*gait-.115*prone*wave*effort,active)-glance*.19;
    head.rotation.x=mix(head.rotation.x,-tilt*.85-.32*clamp(p.lookPitch-.105,-.45,.58),active);
    head.rotation.y=mix(head.rotation.y,-twist*.67+.09*right*gait-glance*.68,active);
    for(const leg of sides){
      const {s,arm,elbow}=leg;
      const phase=(p.stride+(s>0?0:.5))%1;
      const contact=.5-.172*run;
      const air=Math.max(0,(phase-contact)/(1-contact));
      const lift=sin(PI*air)**2;
      const stroke=air?-.5*cos(PI*air):.5-phase/contact;
      const reach=(.7+.14*run-.208*crouch)*(1-.41*sideways);
      const step=motion*reach*stroke;
      // Open the stance on side steps and keep either foot on its own side.
      let x=s*(.032+.052*crouch+.029*slide)+right*step-.62*hips.position.x;
      x=s*Math.max(-.035,s*x);
      let z=-forward*step+.057*right*motion*s-.043*s*(1-effort)+turn*.085*wave*s*Math.sign(p.turning);
      let y=.112+.008-hips.position.y+lift*((.106+.17*run)*motion+.064*turn);
      const lead=leading===s;
      x=mix(x,s*.05,flight);
      z=mix(z,lead?-.25:.23,flight);
      y=mix(y,lead?-.34-.12*clamp(-p.vy/4,0,1):-.495,flight);
      const crawl=s*wave*motion;
      goal.set(mix(x,s*(.089+.053*crawl),prone),mix(y,-.024+.052*lift*motion,prone),
        mix(z,.684-.072*crawl,prone));
      pole.set(s*(.11+.22*crouch+.9*prone)+.34*right*gait,-.07*prone,-1+.91*prone);
      const toe=mix(-(.22+.31*run)*lift*motion*(1-1.4*back)-.29*flight,-1.12,prone);
      solve(leg,toe,-s*(.086+.13*crouch+.23*prone)-right*gait*.23,active);
      const counter=-s*wave*gait*(.32+.36*run)*(forward+.22*right);
      const reachArm=counter-.13-.26*run+.17*crouch+.09*landing+flight*(lead?-.5:.45);
      const elbowBend=.35+run*.89+.48*crouch+.32*slide+.52*flight;
      arm.rotation.x=mix(arm.rotation.x,mix(reachArm,1.61-.28*crawl,prone),active);
      arm.rotation.z=mix(arm.rotation.z,s*(.146+.19*slide+.32*flight+.17*landing+.21*prone)
        -.16*wave*right*motion,active);
      elbow.rotation.x=mix(elbow.rotation.x,mix(elbowBend,1.22+.29*crawl,prone),active);
      elbow.rotation.z=mix(elbow.rotation.z,-s*(.065+.16*crouch+.27*prone),active);
    }
  };
}
