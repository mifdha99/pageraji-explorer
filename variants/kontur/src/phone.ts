// Android preview. A sustained performance window is required before upgrading.
export const fastPhone = new URLSearchParams(globalThis.location?.search).get('poco')==='m4';
export const phoneName = fastPhone?'M4 Pro':'C85 / hemat';
export function adjust(k:number, fps:number, good:number) {
  if (fps < 26.5) return {k:Math.max(.60,k*(fps<20?.81:.9)),good:0};
  if (fps > 29.2 && good>=2) return {k:Math.min(1,k+.04),good:0};
  return {k,good:fps>29.2?good+1:0};
}
export function maxScale(q:string, w:number,h:number,dpr:number) {
  const pixels=q==='Tinggi'?(fastPhone?1536000:1036800):q==='Sedang'?(fastPhone?1060000:820000):(fastPhone?780000:640000);
  return Math.min(dpr,Math.sqrt(pixels/Math.max(w*h,1)));
}
