// diag_overflow2.js — 精确定位 115px 元素为何撑破 101px 列
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file:///' + path.resolve(__dirname, '../champagne-price-compare.html').replace(/\\/g, '/');
(async () => {
  const b = await chromium.launch();
  const pg = await (await b.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
  await pg.goto(FILE); await pg.waitForTimeout(3000);
  const r = await pg.evaluate(() => {
    const c = document.querySelector('.card[data-id="delta-deutz-brut-classic"]');
    const prow = c.querySelector('.prow.hk');
    const pm = prow.querySelector('.pmore');
    const ch = prow.querySelector('.ch');
    const gs = e => { if(!e) return null; const s = getComputedStyle(e);
      return {disp:s.display, flex:s.flex, minW:s.minWidth, w:s.width, ws:s.whiteSpace, ow:s.overflowWrap, gridTemplate:s.gridTemplateColumns}; };
    // 找 .info 的布局方式(是否 grid 三栏)
    const info = c.querySelector('.info');
    const prices = c.querySelector('.prices');
    return {
      cardMain: gs(c.querySelector('.card-main')),
      info: gs(info),
      prices: gs(prices),
      prow: gs(prow),
      pmore: gs(pm),
      ch: gs(ch),
      chText: ch ? ch.innerText.slice(0,40) : null,
      chParent: ch ? ch.parentElement.className : null,
      // .pmore 的父是谁
      pmParent: pm ? pm.parentElement.className : null,
      infoChildren: info ? [...info.children].map(k=>({cls:k.className, w:k.getBoundingClientRect().width})) : null,
    };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
