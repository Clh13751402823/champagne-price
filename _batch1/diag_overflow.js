// diag_overflow.js — 1080 视口 dump 溢出卡各层宽度，定位 M-4 真凶
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file:///' + path.resolve(__dirname, '../champagne-price-compare.html').replace(/\\/g, '/');
const IDS = ['delta-deutz-brut-classic'];  // 先试第一张溢出卡
(async () => {
  const b = await chromium.launch();
  const pg = await (await b.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
  await pg.goto(FILE); await pg.waitForTimeout(3000);
  for (const id of IDS) {
    const r = await pg.evaluate(id => {
      const c = document.querySelector(`.card[data-id="${id}"]`);
      if (!c) return null;
      const out = { layers: [], prowKids: [] };
      ['.card-main', '.info', '.prices', '.prow.hk'].forEach(sel => {
        const e = c.querySelector(sel);
        if (e) out.layers.push({ sel, sw: e.scrollWidth, cw: e.clientWidth, txt: (e.innerText || '').replace(/\s+/g, ' ').slice(0, 50) });
      });
      const prow = c.querySelector('.prow.hk');
      if (prow) out.prowKids = [...prow.children].map(k => ({ cls: k.className, sw: k.scrollWidth, cw: k.clientWidth, txt: (k.innerText || '').replace(/\s+/g, ' ').slice(0, 30) }));
      return out;
    }, id);
    console.log(`\n=== ${id} ===`);
    console.log(JSON.stringify(r, null, 1));
  }
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
