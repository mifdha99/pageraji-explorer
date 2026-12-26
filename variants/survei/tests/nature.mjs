// Single-page traversal smoke test. The movement tests in trek.test.ts run
// both full journeys without seeking. This one samples live UI controls.
import {chromium} from 'playwright';
import {mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const dir=process.env.CAPTURES||'../../../checks/trek';
mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage({viewport:{width:960,height:540},acceptDownloads:true});
 const errors=[];
 page.setDefaultTimeout(120000);
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,400))});
 page.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,210));errors.push(m.text())}});
 const root=process.env.STATIC_DIR;
 if(root)await page.route('http://localhost/**',r=>r.fulfill({path:root+new URL(r.request().url()).pathname.replace(/\/$/,'/index.html')}));
 const url=(process.env.URL||'http://localhost/survei/')+'?rute=desa&jam=0';
 await page.goto(url);
 await page.waitForSelector('#hikeBar:visible');
 const canvas=await page.locator('#view').elementHandle();
 const tick=(n=2)=>page.evaluate(async n=>{for(let j=0;j<n;j++)await new Promise(requestAnimationFrame)},n);
 const shot=async name=>{
   await tick();await page.screenshot({path:dir+'/'+name+'.jpg',quality:92});
   console.log(name,await page.locator('#street').textContent(),await page.getAttribute('#hikeBar','data-metres'));
   assert(await canvas.evaluate(c=>c===document.getElementById('view')));
   assert.equal(page.url(),url);
 };
 const click=id=>page.locator(id).evaluate(b=>b.click());
 await shot('desa');
 await click('#visibility');await shot('bersih');await page.keyboard.press('h');
 await click('#goTrip');await tick(9);
 assert(Number(await page.getAttribute('#hikeBar','data-metres'))>0);
 await click('#goTrip');
 await page.setViewportSize({width:390,height:844});await shot('hp');
 await click('#locate');await shot('peta');await page.evaluate(()=>document.querySelector('#travel').close());
 await click('#trekPanel');await shot('rute');
 await click('#postList button:nth-child(2)');await shot('jembatan');
 await click('#goTrip');await tick(5);assert.equal(await page.getAttribute('#goTrip','aria-pressed'),'true');
 await click('#goTrip');await page.setViewportSize({width:850,height:450});
 await click('#trekPanel');await click('#drone');await shot('sungai');
 await click('#pov');
 for(const [i,label] of [[5,'jeram'],[7,'lereng'],[9,'punggung'],[11,'puncak']]){
   await click('#trekPanel');await click('#postList button:nth-child('+i+')');await shot(label);
 }
 if(process.env.REC){
  await click('#trekPanel');await click('#recordTrip');await tick(10);
  await click('#trekPanel');await click('#recordTrip');await page.waitForSelector('#downloadTrip:visible');
  const [download]=await Promise.all([page.waitForEvent('download'),click('#downloadTrip')]);
  await download.saveAs(dir+'/'+download.suggestedFilename());
  await click('#closeSheet');
 }
 await click('#reset');await shot('kembali');
 assert.deepEqual(errors,[]);console.log('OK');
}finally{await browser.close()}
