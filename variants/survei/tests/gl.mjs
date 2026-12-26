import {chromium} from 'playwright';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage']});
try{
const page=await browser.newPage({viewport:{width:820,height:560}});
page.on('pageerror',e=>console.log('error',e.message));page.on('console',c=>console.log(c.type(),c.text().slice(0,420)));
await page.goto((process.env.GL_URL||'http://127.0.0.1:8547/survei/')+'?sta=1200');
await page.waitForSelector('#studio:visible',{timeout:65000});
console.log('GL2',await page.evaluate(()=>!!document.querySelector('#view').getContext('webgl2')));
await page.waitForTimeout(2000);
await page.screenshot({path:'../../../renders/webgl.jpg',quality:90,timeout:35000});
await page.selectOption('#mood','Hujan');
await page.waitForTimeout(1300);
await page.screenshot({path:'../../../renders/rain.jpg',quality:90,timeout:35000});
}finally{await browser.close()}
