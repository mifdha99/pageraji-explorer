import {build} from 'esbuild';
import {chromium} from 'playwright';
import {writeFileSync,appendFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
const dir=resolve(process.argv[2]||'local-model');mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--disable-webgl','--disable-gpu','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage();
 page.on('console',m=>console.log(m.text().slice(0,140)));page.on('pageerror',console.error);
 await page.route('http://localhost/**',r=>{
  const file=new URL(r.request().url()).pathname.split('/').pop();
  if(file?.endsWith('.webp'))return r.fulfill({path:resolve('../../public/assets',file),contentType:'image/webp'});
  return r.fulfill({body:'<!doctype html><html><body></body></html>',contentType:'text/html'});
 });
 await page.goto('http://localhost/survei/');
 writeFileSync(dir+'/model.bin','');
 await page.exposeFunction('writePart',s=>appendFileSync(dir+'/model.bin',Buffer.from(s,'base64')));
 const src=await build({entryPoints:['tools/geometry.js'],bundle:true,write:false,format:'iife',target:'es2022',define:{'import.meta.env':'{"BASE_URL":"./"}'}});
 await page.addScriptTag({content:src.outputFiles[0].text});
 const data=await page.evaluate(()=>window.extract());
 const {conflict,visitors}=data.simulation;
 if(conflict.length||visitors.length||data.roadTest.blocked||data.test.some(t=>t.blocked))
   throw new Error('Jalur model terhalang. Periksa posisi motor, pengunjung atau kamera.');
 for(const [name,t] of Object.entries(data.textures))if(t.png){
  t.file=name+'.png';writeFileSync(dir+'/'+t.file,Buffer.from(t.png,'base64'));delete t.png;
 }
 writeFileSync(dir+'/data.json',JSON.stringify(data));
 console.log(data.entries.length,'parts',data.entries.reduce((n,e)=>n+e[4]/3,0),'triangles',data.roadTest,data.test);
}finally{await browser.close()}
