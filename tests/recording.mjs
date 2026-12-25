import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const uri=process.env.APP_URL||'http://127.0.0.1:8384/';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,
  args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:852,height:393}});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
const snap=async(name)=>{
  if(!process.env.SHOTS)return;
  mkdirSync(process.env.SHOTS,{recursive:true});
  await page.screenshot({path:process.env.SHOTS+'/'+name+'.jpg',quality:93});
};
const clean=async flag=>assert.equal(await page.locator('body').evaluate(b=>b.classList.contains('clean')),flag);
const ui=async()=>{
  assert.equal(await page.locator('#compass,#bearing').count(),0);
  const r=await page.locator('#visibility').boundingBox();
  const q=await page.locator('#portrait').boundingBox();
  assert(r.x>=q.x+q.width);
  assert.equal(await page.locator('#visibility').isVisible(),true);
};
const checkClean=async()=>{
  await clean(true);
  await page.waitForSelector('#cleanHint',{state:'hidden'});
  assert.equal(await page.locator('#hud').evaluate(m=>getComputedStyle(m).opacity),'0');
  for(const sel of ['header','footer','#notice','#performance','#introHint','#dial','#visibility']){
    assert(await page.locator(sel).isHidden(),sel);
  }
};
const cdp=await page.context().newCDPSession(page);
const touch=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
const twice=async(x,y)=>{
  for(let i=0;i<2;i++){await page.touchscreen.tap(x,y);await page.waitForTimeout(60);}
};
try{
  await page.goto(uri);await page.waitForSelector('#play:enabled',{timeout:60000});
  await page.tap('#play');await page.waitForTimeout(520);
  await ui();await snap('controls-on');
  await page.tap('#menu');await page.check('#debug');await page.tap('#resume');
  const info=()=>page.textContent('#performance');
  const start=await info();
  await page.tap('#visibility');await checkClean();await snap('controls-off');
  const r=await page.locator('#stick').boundingBox();
  const left={id:1,x:r.x+r.width/2,y:r.y+r.height/2-37},right={id:2,x:502,y:156};
  await touch('touchStart',left);
  await touch('touchStart',left,right);
  await touch('touchMove',left,{...right,x:555});
  await page.waitForTimeout(690);await checkClean();
  const now=await info();
  assert.notEqual(start.match(/Kamera [0-9.]+/)[0],now.match(/Kamera [0-9.]+/)[0]);
  assert.doesNotMatch(now,/0\.00 m\/s/);
  await touch('touchEnd');
  await page.tap('#duck');await page.waitForSelector('#duck[aria-pressed=true]');
  await twice(426,194);await clean(false);await ui();
  await page.tap('#reset');await page.keyboard.press('h');await checkClean();
  await page.keyboard.press('Escape');await clean(false);assert(!await page.locator('#panel').isVisible());
  await page.keyboard.press('h');await clean(true);
  await page.keyboard.press('h');await clean(false);
  await page.tap('#menu');await page.uncheck('#debug');await page.tap('#resume');
  await page.setViewportSize({width:393,height:852});await page.waitForTimeout(510);
  await ui();await snap('vertical-on');await page.tap('#visibility');await checkClean();
  await snap('vertical-off');await twice(195,416);await clean(false);
  await page.tap('#locate');await page.tap('#largeMap',{position:{x:178,y:128}});
  await page.locator('#travel form button').tap();
  await page.waitForSelector('#dial #destination:visible');await ui();
  await page.reload();await page.waitForSelector('#play:enabled',{timeout:60000});
  await page.tap('#menu');await page.check('#startHidden');await page.tap('#resume');
  await page.tap('#route85');await page.waitForTimeout(400);
  await checkClean();await snap('cinema-clean');
  await page.touchscreen.tap(195,415);await page.waitForTimeout(580);await checkClean();
  await twice(195,420);await clean(false);await ui();
  assert.deepEqual(errors,[]);
  console.log('PASS recording, visibility, gestures, map and intro');
}finally{console.log(errors);await browser.close();}
