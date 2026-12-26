import {chromium} from 'playwright';
import {writeFileSync,mkdirSync} from 'node:fs';
const dir=process.env.CAPTURES||'../../../renders';
mkdirSync(dir,{recursive:true});
const chromiumPath=process.env.CHROME_PATH ||'/usr/bin/chromium';
const browser=await chromium.launch({executablePath:chromiumPath,args:['--no-sandbox','--disable-dev-shm-usage',...(process.env.GL?['--enable-unsafe-swiftshader']:['--disable-gpu','--disable-webgl'])]});
const page=await browser.newPage({viewport:{width:1400,height:792},acceptDownloads:true});
page.on('pageerror',e=>console.log('page error',e.message,e.stack));
page.on('console',m=>{if(m.type()!=='debug')console.log(m.type(),m.text().slice(0,250))});
page.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url().slice(0,150))});
const base=process.env.URL||'http://127.0.0.1:8384/survei/';
page.setDefaultTimeout(55000);
try{
 await page.goto(base);
 await page.waitForSelector('#beginFilm:enabled',{timeout:21000});
 const tick=(n=9)=>page.evaluate(async n=>{for(let i=0;i<n;i++)await new Promise(requestAnimationFrame)},n);
 const snap=async name=>{await tick(2);await page.screenshot({path:dir+'/'+name+'.jpg',quality:89})};
 await snap('home');
 await page.click('#beginFilm');
 for(const id of ['1200','1100','1300']){
 await page.selectOption('#shot',id);await tick();
 const png=await page.evaluate(()=>document.querySelector('#view').toDataURL('image/png'));
 writeFileSync(dir+'/'+id+'.png',Buffer.from(png.split(',')[1],'base64'));
 if(id==='1200')await snap('studio');
 }
 await page.selectOption('#shot','1200');
 for(const [w,h] of [[393,854],[850,390]]){
 await page.setViewportSize({width:w,height:h});await tick(4);await snap('studio'+w);
 await page.click('#leaveFilm');await snap('home'+w);await page.click('#beginFilm');
 }
 if(process.env.REC){
 for(const aspect of ['0.5625','1.7777777777777777']){
 await page.selectOption('#aspect',aspect);await tick(2);await page.click('#saveFilm');
 await page.waitForTimeout(2800);await page.click('#saveFilm');await page.waitForSelector('#saved:visible');
 const [file]=await Promise.all([page.waitForEvent('download'),page.click('#saved')]);
 await file.saveAs(dir+'/'+file.suggestedFilename());console.log('VIDEO',file.suggestedFilename());
 }}
 await page.click('#walkFilm');await tick(3);await page.keyboard.press('v');await tick(3);await snap('game');
 await page.click('#locate');await snap('map');console.log('ok');
}finally{await browser.close()}
