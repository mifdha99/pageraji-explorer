// Copernicus DSM GLO-30 sampled at 195 m. This backdrop moves with the eye,
// preserving the summit bearing without clipping at the local 500 m limit.
import * as T from 'three';
import info from './horizon.json';
export function skyline(logawa=false){
 const {half:n,heights:h,step}=info.overview,w=n*2+1;
 const x0=logawa?3072.88:info.east,z0=logawa?18489.18:info.north;
 const vertex=[],shade=[],ix=[],uv=[],v=new T.Color();
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){
  const k=j*w+i,x=x0+(i-n)*step,z=(j-n)*step-z0,r=Math.hypot(x,z),d=405-153*j/w;
  const light=Math.max(-.45,Math.min(.5,((h[k+1]||h[k])-(h[k-1]||h[k]))/197));
  const fade=Math.max(0,Math.min(1,(h[k]-350)/500,(n-Math.abs(i-n))/9,(w-1-j)/7));
  const y=Math.max(0,h[k]-(logawa?125:232))*d/r;
  vertex.push(x*d/r,y*(logawa?1.88:1.44)*fade-5*(1-fade),z*d/r);
  v.set(h[k]>2970?'#777b88':'#325566').multiplyScalar(.96+light);
  v.lerp(new T.Color('#bfd8ea'),.1+.15*(1-j/w)+.11*(1-fade));
  v.lerp(new T.Color('#c7e0ee'),Math.pow(1-Math.min(1,y*fade/68),2));
  shade.push(v.r,v.g,v.b);uv.push(i/w,j/w);
  if(i*j)ix.push(k-w-1,k-1,k,k-w-1,k,k-w);
 }
 const g=new T.BufferGeometry();
 for(const [k,a,s] of [['position',vertex,3],['color',shade,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,s));
 g.setIndex(ix);g.computeVertexNormals();
 const mesh=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,fog:false,side:T.DoubleSide}));
 mesh.name='Gunung Slamet • GLO-30';mesh.renderOrder=-3;
 return mesh;
}
