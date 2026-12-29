// After npm run build, serve docs over HTTP. No paid service requests in tests.
import { chromium } from 'playwright';
import { strict as assert } from 'node:assert';
import { mkdirSync } from 'node:fs';
const url = process.env.APP_URL || 'http://127.0.0.1:8384/';
const mode = process.argv[2] || 'desktop',
  mobile = mode === 'controls' || mode === 'touch' || mode === 'weatherTouch' || mode === 'ride';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || undefined,
  args: process.env.CHROME_PATH
    ? [
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-unsafe-swiftshader',
        '--ignore-gpu-blocklist',
      ]
    : [],
});
const errors = [],
  failed = [];
try {
  const page = await browser.newPage({
    viewport: mobile ? { width: 393, height: 852 } : { width: 1366, height: 825 },
    hasTouch: mobile,
    isMobile: mobile,
  });
  page.setDefaultTimeout(40000);
  const click = (id) =>
    mode === 'weatherGL' ? page.locator('#' + id).dispatchEvent('click') : page.locator('#' + id).click();
  const read = (id) => page.locator('#' + id).innerText();
  const info = async () => await page.locator('#performance').textContent();
  const dist = async () => Number((await read('meters')).replace(' m', '').replace(',', '.'));
  const shot = async (name) => {
    if (!process.env.SHOTS) return;
    mkdirSync(process.env.SHOTS, { recursive: true });
    await page.screenshot({ path: process.env.SHOTS + '/' + name + '.jpg', quality: 87 });
  };
  page.on('pageerror', (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  page.on('console', (m) => {
    if (m.type() === 'error' && /Shader Error|VALIDATE_STATUS|GL_INVALID/.test(m.text())) {
      console.error(m.text());
      errors.push(m.text());
    }
  });
  page.on('requestfailed', (r) => failed.push(new URL(r.url()).pathname));
  let calls = 0;
  await page.route('https://tile.googleapis.com/**', (r) => {
    calls++;
    return r.fulfill({
      status: 403,
      headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: { code: 403, message: 'Simulated rejection' } }),
    });
  });
  if (mode === 'network') await page.route('**/penjelajah.glb', (r) => r.abort('internetdisconnected'));
  if (mode === 'texture') await page.route('**/roof_tiles.webp', (r) => r.abort('internetdisconnected'));
  let embeds = 0;
  await page.route('https://www.google.com/maps/embed**', (r) => {
    embeds++;
    assert.match(r.request().url(), /5nDp1aewhBZoSSCHmh_nHQ|wL8hdFqRnHeiSLZ6k9eO6A/);
    return r.fulfill({ contentType: 'text/html', body: '<p>Map frame stub</p>' });
  });
  const start = Date.now();
  await page.goto(mode === 'tautan' ? url + '?lihat=merah' : url);
  if (mode === 'tautan') {
    await page.waitForSelector('body[data-screen=study]');
    assert.equal(await read('directions').then((s) => s.includes('Rumah merah')), true);
    assert.equal(await page.locator('#directions button[aria-pressed=true]').innerText(), 'Rumah merah');
    assert.equal(embeds, 0);
    await click('exploreHere');
    await page.waitForSelector('body[data-screen=game]');
    await page.waitForTimeout(610);
    assert.equal(await dist(), 31);
    await shot('tautan-depan');
    await page.keyboard.down('w');
    await page.waitForTimeout(2400);
    await page.keyboard.up('w');
    assert((await dist()) > 31.45);
    await shot('tautan-maju');
    await click('reset');
    await page.waitForTimeout(480);
    assert.equal(await dist(), 5.3);
    await page.goto(url);
  }
  await page.waitForSelector('#play:enabled');
  console.log(
    mode,
    browser.version(),
    'load ms',
    Date.now() - start,
    await read('play'),
    await page.locator('#notice').textContent(),
  );
  if (mode === 'network') {
    assert.match(await read('notice'), /Karakter 3D gagal/);
    assert.match(await read('play'), /Coba lagi/);
    await page.unroute('**/penjelajah.glb');
    await click('play');
    await page.waitForSelector('#play:enabled');
  }
  if (mode === 'texture') assert.match(await read('notice'), /tekstur/);
  if (mode === 'invalid') {
    assert(calls > 0);
    assert.match(await read('notice'), /ditolak/);
  } else assert.equal(calls, 0);
  assert.equal(await read('play'), 'Mulai Jelajah');
  await shot(mode + '-awal');
  assert.equal(embeds, 0);
  if (['bentuk', 'study', 'touch', 'desktop', 'webgl'].includes(mode)) {
    await click('streetView');
    await page.waitForSelector('body[data-screen=study]');
    await page.waitForTimeout(950);
    await shot(mode + '-simpang');
    if (mode === 'bentuk' || mode === 'touch') {
      const dirs = page.locator('#directions button');
      assert.equal(await dirs.count(), 4);
      for (const [idx, title] of [
        [1, 'sudut'],
        [2, 'utara'],
        [3, 'merah'],
      ]) {
        await dirs.nth(idx).click();
        await page.waitForTimeout(750);
        assert.equal(await dirs.nth(idx).getAttribute('aria-pressed'), 'true');
        await shot(mode + '-' + title);
      }
      assert.match(await page.getAttribute('#googleLink', 'href'), /wL8hdFqRnHeiSLZ6k9eO6A/);
      assert.equal(embeds, 0);
    }
    if (mode === 'study') {
      await page.mouse.move(1010, 350);
      await page.mouse.down();
      await page.mouse.move(200, 350, { steps: 6 });
      await page.mouse.up();
      await page.waitForTimeout(1000);
      await shot('study-utama');
    }
    await click('original');
    await page.waitForSelector('#reference iframe');
    await page.waitForFunction(() => document.querySelector('#reference iframe')?.contentWindow !== null);
    assert.equal(await page.getAttribute('#original', 'aria-pressed'), 'true');
    if (mode === 'bentuk' || mode === 'touch') {
      assert.match(await page.getAttribute('#reference iframe', 'src'), /wL8hdFqRnHeiSLZ6k9eO6A/);
      await page.locator('#directions button').first().click();
      await page.waitForSelector('#reference iframe[src*="5nDp1"]');
      assert.equal(await page.locator('#reference iframe').count(), 1);
    }
    await click('local');
    assert.equal(embeds, mode === 'bentuk' || mode === 'touch' ? 2 : 1);
    await click('leaveStudy');
    assert.equal(await page.locator('iframe').count(), 0);
  }
  await click('play');
  await page.waitForSelector('body[data-screen=game]');
  await page.waitForTimeout(550);
  await shot(mode + '-jalan');
  if (['look', 'lookGL', 'weatherGL', 'touch', 'desktop'].includes(mode)) {
    if (mobile) await page.tap('#pov');
    else await page.keyboard.press('v');
    await page.waitForSelector('#pov[aria-pressed="true"]');
    await page.waitForSelector('#notice', { state: 'hidden' });
    await shot(mode + '-mata');
    if (mode === 'touch' || mode === 'desktop') {
      await click('audio');
      assert.equal(await page.getAttribute('#audio', 'aria-pressed'), 'true');
      await page.keyboard.down('w');
      await page.waitForTimeout(1570);
      await page.keyboard.up('w');
      assert.notEqual(await dist(), 5.3);
      await click('reset');
      await page.waitForTimeout(460);
      assert.equal(await page.getAttribute('#pov', 'aria-pressed'), 'true');
      assert.equal(await dist(), 5.3);
    }
    if (mobile) await page.tap('#pov');
    else await page.keyboard.press('v');
    await page.waitForSelector('#pov[aria-pressed="false"]');
  }
  if (mode.startsWith('look')) {
    await click('locate');
    await page.locator('#places button').nth(2).click();
    await page.waitForSelector('#notice', { state: 'hidden' });
    await shot(mode + '-timur');
    await click('reset');
  }
  const initial = await dist();
  assert.equal(initial, 5.3);
  await click('menu');
  await page.check('#debug');
  await click('resume');
  assert.match(await info(), /jalur terhalang 0/);
  assert.match(await info(), /Pemulihan 0/);
  console.log('initial', await info());
  if(mode==='controls'){
    const session=await page.context().newCDPSession(page);
    const touch=(type,...touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
    async function point(id,n=1){
      const r=await page.locator('#'+id).boundingBox();
      return {x:r.x+r.width/2,y:r.y+r.height/2,id:n};
    }
    const heading=async()=>parseFloat((await info()).match(/Kamera ([0-9.]+)/)[1]);
    const speed=async()=>parseFloat((await info()).match(/· ([0-9.]+) m\/s/)[1]);
    const start=await heading();
    const thumb={id:1,x:85,y:473};
    const turn={id:2,x:206,y:422};
    // Start the camera gesture first and then a new floating joystick.
    await touch('touchStart',turn);
    await touch('touchStart',turn,thumb);
    await touch('touchMove',{...turn,x:278},{...thumb,y:430});
    await page.waitForTimeout(500);
    assert((await heading())>start+24 && (await speed())>1.4,await info());
    await touch('touchEnd');
    await page.tap('#reset');
    await page.waitForTimeout(250);
    const pad=await point('stick');
    await touch('touchStart',pad);
    await touch('touchMove',{...pad,y:pad.y-105});
    await touch('touchEnd');
    await page.waitForTimeout(680);
    assert.equal(await page.getAttribute('#run','aria-pressed'),'true');
    assert((await speed())>4.43,await info());
    const eye=await point('glance',3);
    await touch('touchStart',eye);
    await touch('touchMove',{...eye,x:eye.x-102});
    await page.waitForTimeout(240);
    assert((await heading())<start-45,await info());
    assert((await speed())>4.43);
    await touch('touchEnd');
    await page.waitForTimeout(700);
    assert(Math.abs((await heading())-start)<1,await info());
    await page.tap('#stick');
    await page.waitForTimeout(540);
    assert.equal(await speed(),0);
    assert.equal(await page.getAttribute('#run','aria-pressed'),'false');
    await page.tap('#reset');
    await page.waitForTimeout(1550);
    for(const id of ['duck','prone','prone','jump']){
      await page.tap('#'+id);
      await page.waitForTimeout(220);
      if(id!=='prone')assert.equal(await page.getAttribute('#'+id,'aria-pressed'),'true');
      if(id==='prone'&&await page.getAttribute('#prone','aria-pressed')==='false')continue;
      await page.waitForTimeout(630);
      assert.equal(await page.getAttribute('#'+id,'aria-pressed'),id==='jump'?'false':'true');
    }
    await page.tap('#locate');
    await page.tap('#largeMap',{position:{x:189,y:114}});
    await page.locator('#travel form button').tap();
    await page.waitForSelector('#destination:visible');
    assert.match(await read('destination'),/\d+ m/);
    await page.tap('#locate');
    await page.tap('#unpin');
    await page.locator('#travel form button').tap();
    await page.waitForSelector('#destination',{state:'hidden'});
    await page.tap('#menu');
    await page.uncheck('#debug');
    await page.tap('#resume');
    await page.setViewportSize({width:852,height:393});
    await page.waitForTimeout(480);
    await page.tap('#reset');
    await page.tap('#jump');
    await page.waitForTimeout(180);
    await shot('lompat');
    await page.waitForTimeout(1300);
    await shot('kontrol');
    await page.tap('#prone');
    await page.waitForTimeout(850);
    await shot('tiarap');
  }
  if(mode==='ride'){
    await click('menu');
    for (const key of ['natural','life']) {
      assert(await page.isChecked('#'+key));
      await page.uncheck('#'+key);
      assert(!await page.isChecked('#'+key));
    }
    await click('resume');
    await page.waitForTimeout(300);
    await click('menu');
    for (const key of ['natural','life']) await page.check('#'+key);
    await click('resume');
    await page.tap('#audio');
    assert.equal(await page.getAttribute('#audio','aria-pressed'),'true');
    await page.tap('#portrait');
    await page.waitForSelector('#portrait[aria-pressed=true]');
    await shot('detail-wajah');
    await page.tap('#portrait');
    await page.tap('#bike');
    await page.waitForSelector('#bike[aria-pressed=true]');
    const session=await page.context().newCDPSession(page);
    const s=await page.locator('#stick').boundingBox();
    const touch=(type,y)=>session.send('Input.dispatchTouchEvent',{type,
      touchPoints:y==null?[]:[{id:1,x:s.x+s.width/2,y:s.y+s.height/2+y}]});
    await touch('touchStart',-45);
    await page.waitForFunction(()=>parseFloat(document.querySelector('#velocity').textContent)>=10);
    await shot('sepeda');
    console.log('kayuh',await info());
    await touch('touchMove',44);
    await page.waitForFunction(()=>parseFloat(document.querySelector('#velocity').textContent)===0);
    await touch('touchEnd');
    await page.tap('#bike');
    await page.waitForSelector('#bike[aria-pressed=false]');
    assert(await page.locator('#velocity').isHidden());
    assert.match(await info(),/Pemulihan 0/);
    await page.tap('#reset');
    await page.waitForTimeout(440);
    assert.equal(await dist(),5.3);
    await page.keyboard.press('b');
    await page.waitForSelector('#bike[aria-pressed=true]');
    await page.keyboard.press('c');
    await page.waitForSelector('#portrait[aria-pressed=true]');
    await page.keyboard.press('b');
    await page.waitForSelector('#portrait[aria-pressed=false]');
  }
  if (mode.startsWith('weather')) {
    const pick = async (box, name) =>
      mode === 'weatherGL'
        ? page
            .locator('#' + box)
            .getByRole('button', { name, exact: true })
            .dispatchEvent('click')
        : page
            .locator('#' + box)
            .getByRole('button', { name, exact: true })
            .click();
    const apply = async (time, sky, name) => {
      await click('skyButton');
      await pick('times', time);
      await pick('skies', sky);
      assert.equal(await read('skyLabel'), sky);
      await page.waitForTimeout(440);
      if (name === 'sore') await shot(mode + '-panel');
      await click('doneSky');
      await page.waitForTimeout(500);
      await shot(mode + '-' + name);
      console.log(name, await page.locator('#quickHour').textContent(), await dist());
    };
    await click('menu');
    await page.uncheck('#debug');
    await click('resume');
    await apply('Sore', 'Usai hujan', 'sore');
    await apply('Malam', 'Hujan deras', 'malam');
    await apply('Pagi', 'Kabut', 'kabut');
    await apply('Siang', 'Hujan', 'hujan');
    await apply('Senja', 'Cerah', 'senja');
    await click('skyButton');
    await click('defaultSky');
    await click('doneSky');
    await click('locate');
    await shot(mode + '-peta');
    const list = page.locator('#places button');
    assert.equal(await list.count(), 16);
    assert.match(await page.locator('#villageCredits').textContent(), /PandhuWibowo/);
    assert.equal(await page.locator('#places .villageStop:visible').count(), 4);
    await list.nth(1).click();
    await page.waitForSelector('#notice', { state: 'hidden' });
    await page.waitForTimeout(650);
    assert((await dist()) > 245);
    await shot(mode + '-utara');
    await click('locate');
    await list.nth(2).click();
    await page.waitForSelector('#notice', { state: 'hidden' });
    await page.waitForTimeout(650);
    assert((await dist()) > 400);
    await shot(mode + '-timur');
    await click('reset');
    assert.equal(await dist(), initial);
    if (mode !== 'weatherGL') {
      await click('menu');
      await click('climateMenu');
      for (const el of await page.locator('#skies button').all()) {
        await el.click();
        assert.equal(await el.getAttribute('aria-pressed'), 'true');
      }
      await page.selectOption('#cycle', '10');
      const start = await page.locator('#hour').textContent();
      await page.waitForTimeout(1350);
      assert.notEqual(await page.locator('#hour').textContent(), start);
      await page.selectOption('#cycle', '-1');
      assert.equal(await page.locator('#cycle').inputValue(), '-1');
      await page.locator('#custom summary').click();
      await page.locator('#parameter2').press('Home');
      await page.locator('#minute').press('End');
      assert.equal(await read('hour'), '23.59');
      assert.equal(await read('skyLabel'), 'Kustom');
      await page.keyboard.press('Escape');
      await page.waitForSelector('#skyPanel', { state: 'hidden' });
      await page.reload();
      await page.waitForSelector('#play:enabled');
      await click('skyButton');
      assert.equal(await read('hour'), '23.59');
      assert.equal(await read('skyLabel'), 'Kustom');
      await click('defaultSky');
      assert.equal(await read('hour'), '09.15');
      await click('doneSky');
    }
  }
  if (mode === 'study') {
    await click('menu');
    await page.uncheck('#debug');
    await click('resume');
    await page.keyboard.down('w');
    await page.waitForTimeout(2590);
    await page.keyboard.up('w');
    await page.waitForTimeout(1220);
    const pos = await dist();
    await click('menu');
    await click('studyMenu');
    await click('leaveStudy');
    assert.equal(await dist(), pos);
    for (const [name, dx, dy] of [
      ['motor', 233, 15],
      ['rumah', -429, 7],
      ['utara', -154, 0],
      ['timur', -282, 0],
    ]) {
      await page.mouse.move(686, 450);
      await page.mouse.down();
      await page.mouse.move(686 + dx, 450 + dy, { steps: 4 });
      await page.mouse.up();
      await page.waitForTimeout(1350);
      await shot('study-' + name);
    }
  }
  if (mode === 'desktop' || mode === 'touch') {
    const raf = async (ms) =>
      page.evaluate(async (t) => {
        const start = performance.now(),
          samples = [];
        let now = start;
        while (now - start < t) {
          await new Promise(requestAnimationFrame);
          let next = performance.now();
          samples.push(next - now);
          now = next;
        }
        const s = samples.sort((a, b) => a - b);
        return {
          frames: s.length,
          seconds: (now - start) / 1000,
          fps: +((s.length * 1000) / (now - start)).toFixed(2),
          p95ms: +s[Math.floor(0.95 * s.length)].toFixed(1),
          res: [document.querySelector('#view').width, document.querySelector('#view').height],
        };
      }, ms);
    console.log('idle', await raf(2800));
    if (mobile) {
      const session = await page.context().newCDPSession(page);
      const touch = (type, ...points) =>
        session.send('Input.dispatchTouchEvent', { type, touchPoints: points });
      const r = await page.locator('#stick').boundingBox();
      const left = { id: 1, x: r.x + r.width / 2, y: r.y + r.height / 2 - 43 };
      const camera = { id: 2, x: 315, y: 439 };
      await touch('touchStart', left);
      await page.waitForTimeout(950);
      console.log('moving', await raf(4800));
      await touch('touchStart', left, camera);
      const original = await dist();
      for (let i = 1; i <= 9; i++)
        await touch('touchMove', left, { ...camera, x: camera.x - i * 12, y: camera.y - i * 4 });
      await page.waitForTimeout(800);
      const result = await info();
      console.log('multi', original, await dist(), result);
      assert(!result.includes('Kamera 279.8°'));
      assert(!result.includes('0.00 m/s'));
      assert(Math.abs(original - (await dist())) > 0.15);
      await touch('touchEnd');
      // Return to an unobstructed section before checking full sprint speed.
      await page.locator('#reset').tap();
      await page.waitForTimeout(400);
      await page.locator('#run').tap();
      assert.equal(await page.getAttribute('#run', 'aria-pressed'), 'true');
      await touch('touchStart', left);
      await page.waitForTimeout(900);
      console.log('sprint', await info());
      assert.match(await info(), /4\.50 m\/s/);
      await touch('touchEnd');
      await page.locator('#reset').tap();
      await page.waitForTimeout(300);
      assert.equal(await dist(), initial);
      await page.setViewportSize({ width: 852, height: 393 });
      await page.waitForTimeout(550);
      const ids = ['#dial', '#stick', '#run', '#reset', '#pov', '#bike', '#portrait', 'footer'];
      const rects = await Promise.all(ids.map((id) => page.locator(id).boundingBox()));
      for (const [j, a] of rects.entries())
        for (const b of rects.slice(j + 1))
          assert(
            a.x + a.width <= b.x || a.y + a.height <= b.y || b.x + b.width <= a.x || b.y + b.height <= a.y,
            'overlap ' + JSON.stringify([a, b]),
          );
      await click('menu');
      await page.uncheck('#debug');
      await click('resume');
      await shot('touch-lanskap');
    } else {
      await page.keyboard.down('w');
      await page.waitForTimeout(950);
      console.log('moving', await raf(4800), await info());
      await page.keyboard.up('w');
      assert.notEqual(await dist(), initial);
      if (!process.env.PERF_ONLY) {
        await page.keyboard.down('Shift');
        await page.keyboard.down('ArrowUp');
        await page.waitForTimeout(1400);
        assert.match(await info(), /4\.50 m\/s/);
        await page.keyboard.up('ArrowUp');
        await page.keyboard.up('Shift');
        await page.mouse.move(800, 390);
        await page.mouse.down();
        await page.mouse.move(960, 410, { steps: 6 });
        await page.mouse.up();
        await page.mouse.wheel(0, 280);
        await page.waitForTimeout(700);
        assert(!(await info()).includes('Kamera 279.8°'));
        await page.keyboard.press('r');
        await page.waitForTimeout(500);
        assert.equal(await dist(), initial);
        await page.keyboard.press('Escape');
        await page.waitForSelector('#panel[open]');
        await page.locator('#quality button').nth(2).click();
        assert.equal(await page.locator('#quality button').nth(2).getAttribute('aria-pressed'), 'true');
        await page.locator('#quality button').first().click();
        await page.keyboard.press('Escape');
        await page.waitForSelector('#panel', { state: 'hidden' });
        await click('locate');
        await page.locator('#places button').nth(3).click();
        assert((await dist()) > 485);
        await page.keyboard.down('Shift');
        await page.keyboard.down('w');
        await page.waitForSelector('#edge:visible', { timeout: 45000 });
        await page.waitForTimeout(3200);
        await page.keyboard.up('w');
        await page.keyboard.up('Shift');
        assert.equal(await dist(), 500);
        assert.equal(await read('edge'), 'Batas area eksplorasi');
        console.log('edge', await info());
        await click('menu');
        await page.uncheck('#debug');
        await click('resume');
        await page.waitForTimeout(1200);
        await shot('desktop-batas');
      }
    }
  } else if (mode === 'webgl') {
    assert.match(await info(), /WebGL 2/);
    await page.keyboard.down('w');
    await page.waitForTimeout(4500);
    await page.keyboard.up('w');
    console.log('GPU after', await info());
    assert.notEqual(await dist(), initial);
  }
  assert.deepEqual(errors, []);
  if (!['network', 'texture'].includes(mode)) assert.deepEqual(failed, []);
  console.log('PASS', mode, calls, 'Google calls intercepted');
} finally {
  await browser.close();
}
