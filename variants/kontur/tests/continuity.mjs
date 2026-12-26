// Smoke test against the static build or the downloadable single-file app.
import {chromium} from 'playwright';
import {mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const dir=process.env.CAPTURES||'../../../checks/continuity';
mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,
  args:['--no-sandbox','--disable-webgl','--disable-gpu','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:1130,height:726},acceptDownloads:true});
const warnings=[];
page.on('pageerror',e=>warnings.push(e.message));
page.on('console',m=>{if(m.type()==='error')warnings.push(m.text().slice(0,200))});
page.setDefaultTimeout(85000);
try{
 const base=process.env.URL||'http://127.0.0.1:8384/kontur/';
 await page.goto(base+'?sta=1200&desa=1&rasio=16x9');
 await page.waitForSelector('#studio:visible');
 const tick=(n=3)=>page.evaluate(async n=>{for(let i=0;i<n;i++)await new Promise(requestAnimationFrame)},n);
 const snap=async n=>{await tick(3);await page.screenshot({path:dir+'/'+n+'.jpg',quality:90})};
 assert.equal(await page.inputValue('#filmLife'),'on');
 assert.equal(await page.inputValue('#shot'),'1200');
 assert.equal(await page.inputValue('#mood'),'Mendung');
 assert.equal(Number(await page.inputValue('#aspect')),16/9);
 await snap('arrival');
 await page.selectOption('#movieHour','1200');
 await page.selectOption('#mood','Hujan');
 await page.selectOption('#filmLife','off');
 await snap('night');
 await page.click('#walkFilm');
 assert.equal(await page.getAttribute('#pov','aria-pressed'),'true');
 await snap('night-walk');
 await page.click('#audio');await tick(5);
 assert.equal(await page.getAttribute('#audio','aria-pressed'),'true');
 await page.keyboard.down('w');await tick(6);await page.keyboard.up('w');
 await page.keyboard.press('v');await tick(3);
 assert.equal(await page.getAttribute('#pov','aria-pressed'),'false');
 await page.click('#audio');await tick(4);
 await page.setViewportSize({width:393,height:854});
 await snap('portrait');
 await page.click('#menu');
 await page.click('#studioMenu');await tick(4);
 await page.selectOption('#aspect',String(9/16));
 await snap('vertical');
 await page.click('#walkFilm');await tick(5);
 assert.equal(await page.getAttribute('#pov','aria-pressed'),'true');
 await snap('portrait-walk');
 assert.deepEqual(warnings,[]);
 console.log('OK · activity, lighting, audio, FPP/TPP, walking, portrait mode');
}finally{console.log(warnings);await browser.close()}
