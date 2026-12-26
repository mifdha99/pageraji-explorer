import {chromium} from 'playwright';
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const out=process.env.CAPTURES||'../../../hill/shot';
mkdirSync(out,{recursive:true});
const br=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage','--no-sandbox']});
try{
 const page=await br.newPage({viewport:{width:960,height:540}});
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,610))});
 page.on('console',c=>{if(c.type()==='error')errors.push(c.text());console.log(c.type(),c.text().slice(0,960))});
 page.on('response',r=>{if(r.status()>399)console.log(r.url().slice(0,164),r.status())});
 const tick=(n=2)=>page.evaluate(async n=>{for(let j=0;j<n;j++)await new Promise(requestAnimationFrame)},n);
 const base=process.env.URL||'http://127.0.0.1:8374/survei/';
 for(const id of ['logawa','slamet']){
  await page.setViewportSize({width:960,height:540});await page.goto(base+'?alam='+id);
  await page.waitForSelector('#tripDock[data-ready="1"],.expError',{timeout:55000});await tick(2);
  assert.equal(await page.locator('.expError').count(),0);
  const capture=async key=>{await tick();const jpg=await page.evaluate(()=>document.querySelector('#view').toDataURL('image/jpeg',.94));
    writeFileSync(out+'/'+id+key+'.jpg',Buffer.from(jpg.split(',')[1],'base64'));console.log(id,key,await page.locator('#tripDesc').textContent())};
  for(const i of [0,1,2,3,4]){
    await page.locator('#postList button').nth(i).evaluate(a=>a.click());
    await capture(i);
  }
  await page.locator('#drone').evaluate(a=>a.click());await capture('air');
  await page.locator('#drone').evaluate(a=>a.click());
  await page.locator('#postList button').nth(1).evaluate(a=>a.click());
  await page.locator('#cameraMode').evaluate(a=>a.click());
  await page.selectOption('#sun',{index:2});await capture('follow');
  await page.setViewportSize({width:390,height:844});await tick();
  await page.screenshot({path:out+'/'+id+'-phone.jpg',quality:88});
  await page.locator('#goTrip').evaluate(a=>a.click());const val=await page.locator('#meter').inputValue();await tick(4);
  assert.ok(+await page.locator('#meter').inputValue()>+val);
  await page.locator('#goTrip').evaluate(a=>a.click());
  if(process.env.REC){
   await page.locator('#recordTrip').evaluate(a=>a.click());await tick(12);
   await page.locator('#recordTrip').evaluate(a=>a.click());
   await page.waitForSelector('#downloadTrip:visible');
   const [file]=await Promise.all([page.waitForEvent('download'),page.click('#downloadTrip')]);
   await file.saveAs(out+'/'+file.suggestedFilename());
  }
 }
 assert.deepEqual(errors,[]);console.log('OK');
}finally{await br.close()}
