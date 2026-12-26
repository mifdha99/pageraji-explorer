import {regionalHeight,datum} from './surface';

// These numbers describe the filtered surface, never a centimetre-level GPS fix.
export function localLevel(x:number,z:number) {
  return Math.hypot(x,z)>500 ? null : datum+regionalHeight(x,z);
}
export function reliefAhead(x:number,z:number,yaw:number){
  const start=localLevel(x,z);
  if(start===null)return null;
  const dx=Math.sin(yaw),dz=-Math.cos(yaw);
  const values=[start];
  for(let i=1;i<=60;i++){
    const y=localLevel(x+dx*i,z+dz*i);
    if(y===null)break;
    values.push(y);
  }
  const length=values.length-1;
  return {start,values,length,rise:values[length]-start};
}
// Draw five-metre lines once into the cached village map. Intersections use
// the very same pair of triangles as the walk mesh, including at saddles.
export function contours(c:CanvasRenderingContext2D) {
  c.save();c.beginPath();c.arc(0,0,500,0,2*Math.PI);c.clip();
  // Colour by model elevation. The low-resolution raster is created only
  // once, then composited into the static backdrop under roads and labels.
  const shade=document.createElement('canvas');
  shade.width=shade.height=250;
  const g=shade.getContext('2d')!,pixels=g.createImageData(250,250);
  for(let j=0;j<250;j++)for(let i=0;i<250;i++){
    const x=4*i-498,z=4*j-498,index=4*(250*j+i);
    const h=regionalHeight(x,z);
    const t=Math.max(0,Math.min(1,(h+28.5)/51.5));
    const light=Math.max(-14,Math.min(14,8*(regionalHeight(x+4,z+4)-regionalHeight(x-4,z-4))));
    pixels.data[index]=26+67*t+light;
    pixels.data[index+1]=61+52*t+light;
    pixels.data[index+2]=74+5*t+light;
    pixels.data[index+3]=255;
  }
  g.putImageData(pixels,0,0);c.drawImage(shade,-500,-500,1000,1000);
  const major=new Path2D(),minor=new Path2D();
  type V=[number,number,number];
  function tri(a:V,b:V,d:V){
    const lo=Math.min(a[2],b[2],d[2]),hi=Math.max(a[2],b[2],d[2]);
    const level=Math.ceil(lo/5)*5;
    if(level>=hi)return;
    const path=level%20===0?major:minor;
    let first=true;
    function edge(u:V,v:V){
      if((u[2]<=level)===(v[2]<=level))return;
      const k=(level-u[2])/(v[2]-u[2]),x=u[0]+k*(v[0]-u[0]),z=u[1]+k*(v[1]-u[1]);
      if(first)path.moveTo(x,z);else path.lineTo(x,z);
      first=false;
    }
    edge(a,b);edge(b,d);edge(d,a);
  }
  const v=(x:number,z:number):V=>[x,z,datum+regionalHeight(x,z)];
  for(let z=-500;z<500;z+=4)for(let x=-500;x<500;x+=4){
    if(x*x+z*z>506*506)continue;
    const a=v(x,z),b=v(x+4,z),d=v(x,z+4),e=v(x+4,z+4);
    if(Math.floor(Math.min(a[2],b[2],d[2],e[2])/5)===Math.floor(Math.max(a[2],b[2],d[2],e[2])/5))continue;
    tri(a,b,d);tri(d,b,e);
  }
  c.strokeStyle='#91ba93';c.lineWidth=3.8;c.globalAlpha=.86;c.stroke(minor);
  c.strokeStyle='#bfdaa1';c.lineWidth=5.2;c.globalAlpha=.95;c.stroke(major);c.restore();
}
export function showProfile(x:number,z:number,yaw:number) {
  const el=document.getElementById('terrainProfile')!,p=reliefAhead(x,z,yaw);
  el.hidden=!p||p.length<6;
  if(!p||p.length<6)return;
  const cv=document.getElementById('terrainGraph') as HTMLCanvasElement,ctx=cv.getContext('2d')!;
  const W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  const y0=Math.min(...p.values),y1=Math.max(...p.values);
  const y=(n:number)=>H/2-((n-(y0+y1)/2)/Math.max(2.4,y1-y0))*(H-34);
  ctx.lineWidth=1.5;ctx.strokeStyle='#85aca7';ctx.setLineDash([5,6]);
  ctx.beginPath();ctx.moveTo(8,y(p.start));ctx.lineTo(W-8,y(p.start));ctx.stroke();ctx.setLineDash([]);
  const path=new Path2D();
  p.values.forEach((v,k)=>{const u=8+k*(W-16)/p.length;k?path.lineTo(u,y(v)):path.moveTo(u,y(v))});
  ctx.lineWidth=4;ctx.strokeStyle='#c3e6a4';ctx.stroke(path);
  path.lineTo(W-8,H);path.lineTo(8,H);path.closePath();
  const gradient=ctx.createLinearGradient(0,0,0,H);
  gradient.addColorStop(0,'#a3e0aa6b');gradient.addColorStop(1,'#a3e0aa06');
  ctx.fillStyle=gradient;ctx.fill(path);ctx.fillStyle='#ffcf65';ctx.beginPath();ctx.arc(8,y(p.start),7,0,Math.PI*2);ctx.fill();
  const change=Math.abs(p.rise)<.1?'Relatif datar':(p.rise>0?'Naik ':'Turun ')+Math.abs(p.rise).toFixed(1).replace('.',',')+' m';
  document.getElementById('terrainNow')!.textContent='≈ '+Math.round(p.start)+' m dpl';
  document.getElementById('terrainDelta')!.textContent=change+' dalam '+p.length+' m';
}
