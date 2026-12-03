const { chromium } = require('C:/Users/caike/OneDrive/Desktop/sistemapdv/espaco-personalize-pdv/node_modules/playwright-core');
const fs = require('node:fs');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Users/caike/AppData/Local/ms-playwright/chromium-1223/chrome-win64/chrome.exe' });
  const results = [];
  for (const viewport of [{width:1440,height:1000}, {width:768,height:1024}, {width:430,height:932}, {width:390,height:844}, {width:375,height:812}, {width:320,height:568}]) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    const requests = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => requests.push(r.url()));
    await page.goto('http://127.0.0.1:3100', {waitUntil:'networkidle'});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1000);
    const metrics = await page.evaluate(() => {
      const frame = document.querySelector('.content-frame').getBoundingClientRect();
      const logo = document.querySelector('.brand-logo');
      const rect = logo.getBoundingClientRect();
      const tooth = document.querySelector('.tooth-decoration');
      const toothRect = tooth.getBoundingClientRect();
      const toothStyle = getComputedStyle(tooth);
      return { top: frame.top, bottom: innerHeight-frame.bottom, height: frame.height,
        horizontalCenterOffset: frame.left + frame.width/2 - innerWidth/2,
        tooth: {left:toothRect.left,bottom:toothRect.bottom,position:toothStyle.position,opacity:toothStyle.opacity,filter:toothStyle.filter,pointerEvents:toothStyle.pointerEvents,loaded:tooth.querySelector('img').naturalWidth>0},
        overflow: document.documentElement.scrollWidth > innerWidth,
        logo: {width: rect.width, height:rect.height, radius:getComputedStyle(logo).borderRadius},
        fonts: [...document.fonts].map(f=>({family:f.family,weight:f.weight,status:f.status})),
        toothRendered: !!document.querySelector('img[src*="decorative-tooth"]'),
        links: [...document.querySelectorAll('nav a')].map(a=>({href:a.href,target:a.target,rel:a.rel})) };
    });
    assert.ok(metrics.fonts.some(f => f.family === 'geist' && f.status === 'loaded'));
    assert.equal(metrics.overflow, false);
    assert.equal(metrics.logo.width, metrics.logo.height);
    assert.equal(metrics.logo.radius, '50%');
    assert.equal(metrics.toothRendered, true);
    assert.equal(metrics.tooth.loaded, true);
    assert.equal(metrics.tooth.opacity, '0.4');
    assert.equal(metrics.tooth.filter, 'grayscale(1)');
    assert.equal(metrics.tooth.pointerEvents, 'none');
    assert.equal(metrics.tooth.position, 'fixed');
    assert.ok(metrics.tooth.left < 0 && metrics.tooth.bottom > viewport.height);
    assert.ok(Math.abs(metrics.horizontalCenterOffset)<1);
    if (metrics.height < viewport.height-56) assert.ok(Math.abs(metrics.top-metrics.bottom)<2);
    assert.ok(await page.getByText('Cada sorriso, uma história.', {exact:true}).isVisible());
    assert.ok(metrics.links[0].href.startsWith('https://wa.me/5588999966471?'));
    assert.equal(metrics.links[2].href, 'https://maps.app.goo.gl/hbr6bxg3za3B2PVw6');
    assert.equal(requests.some(u=>/fonts.googleapis|fonts.gstatic/.test(u)), false);
    await page.screenshot({path:`artifacts/home-${viewport.width}.png`,fullPage:true});
    await page.screenshot({path:`artifacts/viewport-${viewport.width}.png`});
    await page.evaluate(() => scrollTo(0,document.body.scrollHeight));
    const scrolledBottom = await page.locator('.tooth-decoration').evaluate(e=>e.getBoundingClientRect().bottom);
    assert.ok(Math.abs(scrolledBottom-metrics.tooth.bottom)<1);
    await page.evaluate(() => scrollTo(0,0));
    // Capture real click destinations without relying on external services or sending messages.
    for (const index of [0,2]) {
      await page.context().route(metrics.links[index].href, route=>route.fulfill({status:200,body:'Destination captured for link verification.'}));
      const popupPromise = page.waitForEvent('popup');
      await page.locator('nav a').nth(index).click();
      const popup = await popupPromise;
      await popup.waitForLoadState();
      assert.equal(popup.url(),metrics.links[index].href);
      await popup.close();
    }
    await page.locator('a[href="/sobre"]').click();
    await page.waitForURL('**/sobre');
    for (const text of ['Pós em Implantodontia.', 'Especializando em Reabilitação Oral.', 'Localidades indicadas no perfil profissional: Poranga e Fortaleza.']) assert.ok(await page.getByText(text,{exact:true}).isVisible());
    await page.screenshot({path:`artifacts/sobre-${viewport.width}.png`,fullPage:true});
    await page.getByRole('link',{name:'Voltar ao início'}).click();
    await page.waitForURL('http://127.0.0.1:3100/');
    assert.equal(errors.length,0);
    results.push({viewport,metrics,errors,navigation:'passed',externalLinks:'click destinations verified; remote services intercepted'});
    await page.close();
  }
  fs.writeFileSync('artifacts/verification.json',JSON.stringify(results,null,2));
  console.log(JSON.stringify(results,null,2));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
