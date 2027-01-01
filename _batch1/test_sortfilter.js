/* Task8: 排序 + 筛选接入专业字段 TDD 断言（Playwright 真浏览器）
   验证点全部基于"用户能看到的 DOM"，不测内部函数：
   1 排序含"按评分"，且选中后严格降序、无分沉底
   2 村庄维度存在，选中后可见卡全部是该村
   3 级别维度：Grand Cru 选中后可见卡全部 Grand Cru
   4 补糖维度：Extra Brut 选中后可见卡全部 Extra Brut
   5 适饮期维度：已过峰值选中后可见卡 aging 都是已过峰值
   6 收藏级购买提示：已过峰值款价格旁必须有"不建议饮用购买"类提示
   7 组合筛选不冲突：村庄 + 级别同时生效（数量 ≤ 单独村庄）
   8 无 console 报错 */
const path = require("path"), assert = require("assert"), { pathToFileURL } = require("url");
const { openPage, shutdown } = require("./pw.js");

const HTML = pathToFileURL(path.join(__dirname, "..", "champagne-price-compare.html")).href;
const VISIBLE = `[...document.querySelectorAll('.card')].filter(c=>c.offsetParent!==null)`;

let pass = 0, fail = 0;
async function t(name, fn) {
  try { await fn(); pass++; console.log("  ✓ " + name); }
  catch (e) { fail++; console.log("  ✗ " + name + " — " + e.message); }
}

(async () => {
  const { page, ev, close, errors } = await openPage(HTML, { waitMs: 2500 });
  /* B2 年份梯行默认折叠、卡片按需生成；每次渲染后展开所有行再统计 .card */
  const settle = async () => {
    await ev("document.querySelectorAll('.vl-item:not(.open) .vl-row').forEach(r=>r.click())");
    await new Promise(r => setTimeout(r, 350));
  };

  // 折叠状态下 chip 不可点（header.folded 时 max-height:0），先按真实用户动作展开
  async function expand(){
    const folded = await ev(`document.querySelector('header').classList.contains('folded')`);
    if(folded){ await page.click("#filterToggle"); await settle(); }
  }
  /* 筛选面板（含 #sort）默认可能折叠，开局统一展开，后续断言才是在"用户可见状态"下做的 */
  await expand();

  // 1 排序选项存在
  await t("排序含“按评分”选项", async () => {
    const n = await ev(`document.querySelectorAll('#sort option[value="rating"]').length`);
    assert.strictEqual(n, 1, "未找到 #sort option[value=rating]");
  });

  // 2 按评分降序 + 无分沉底
  await t("评分排序：组内严格降序，无分沉底", async () => {
    await page.selectOption("#sort", "rating");
    await settle();
    /* 排序语义是「组内」（A/B/C/D 价格可信度分组），故按 div.grid 分段校验。
       2027-01-01：C 组「暂无报价」折叠区（.npfold）不参与排序 —— 里面是无主价的卡，
       按酒庄块收纳、不按评分排，断言只看主列表的 grid。 */
    const groups = await ev(`(()=>[...document.querySelectorAll('main div.grid')].filter(g=>!g.closest('.npfold')).map(g=>
      [...g.querySelectorAll('.card')].filter(c=>c.offsetParent!==null).map(c=>{
        const b=c.querySelector('.badge.rt');
        if(!b) return null;
        const m=(b.textContent||'').match(/[0-9]{2,3}/g);
        return m?Math.max.apply(null,m.map(Number)):null;
      })))()`);
    const allScored = groups.reduce((n,g)=>n+g.filter(v=>v!==null).length,0);
    assert(allScored >= 30, `有分卡共 ${allScored} 张，应 ≥30`);
    groups.forEach((g,gi)=>{
      const s = g.filter(v=>v!==null);
      for(let i=1;i<s.length;i++) assert(s[i-1]>=s[i], `第 ${gi+1} 组第 ${i} 位 ${s[i-1]} < ${s[i]}，组内未降序`);
      const fn = g.indexOf(null);
      if(fn>=0) assert(g.slice(fn).every(v=>v===null), `第 ${gi+1} 组无分卡未沉底`);
    });
    await page.selectOption("#sort", "default");
    await settle();
  });

  // 3 村庄维度 + 筛选正确
  await t("村庄筛选：选中后可见卡全是该村", async () => {
    const cnt = await ev(`document.querySelectorAll('.chip[data-facet="village"]').length`);
    assert(cnt >= 3, `village 筛选 chip 只有 ${cnt} 个，应 ≥3`);
    const k = await ev(`document.querySelector('.chip[data-facet="village"]').dataset.k`);
    await page.click(`.chip[data-facet="village"][data-k="${k}"]`);
    await settle();
    const bad = await ev(`${VISIBLE}.filter(c=>{
      const b=[...c.querySelectorAll('.badge')].find(x=>/村庄/.test(x.getAttribute('title')||''));
      return !(b && (b.getAttribute('title')||'').indexOf(${JSON.stringify(k)})>=0);
    }).map(c=>c.dataset.id)`);
    assert.strictEqual(bad.length, 0, `村庄=${k} 下混入非该村卡：` + bad.slice(0, 5).join(","));
    await page.click(`.chip[data-facet="village"][data-k="${k}"]`);
    await settle();
  });

  // 4 级别维度
  await t("级别筛选：Grand Cru 下全部 Grand Cru", async () => {
    const n = await ev(`document.querySelectorAll('.chip[data-facet="cru"]').length`);
    assert(n >= 2, `cru chip 只有 ${n} 个`);
    await expand();
    await page.click('.chip[data-facet="cru"][data-k="Grand Cru"]');
    await settle();
    const ids = await ev(`${VISIBLE}.map(c=>c.dataset.id)`);
    assert(ids.length > 0, "Grand Cru 筛选后无卡");
    /* 2026-12-18：多村混酿卡（如 Egly Brut Grand Cru = Ambonnay/Bouzy/Verzenay）没有单一村庄，
       徽标退化成「级别：Grand Cru」，所以两种 title 都认 */
    const bad = await ev(`${VISIBLE}.filter(c=>{
      const b=[...c.querySelectorAll('.badge')].find(x=>/村庄|级别/.test(x.getAttribute('title')||''));
      return !(b && /Grand Cru/.test(b.getAttribute('title')||''));
    }).map(c=>c.dataset.id)`);
    assert.strictEqual(bad.length, 0, "混入非 Grand Cru：" + bad.slice(0, 5).join(","));
    await expand();
    await page.click('.chip[data-facet="cru"][data-k="Grand Cru"]');
    await settle();
  });

  // 5 补糖维度
  await t("补糖筛选：Extra Brut 下全部 Extra Brut", async () => {
    await expand();
    await page.click('.chip[data-facet="dosage"][data-k="Extra Brut"]');
    await settle();
    const bad = await ev(`${VISIBLE}.filter(c=>{
      const b=[...c.querySelectorAll('.badge')].find(x=>/补糖量等级/.test(x.getAttribute('title')||''));
      return !(b && /Extra Brut/.test(b.textContent||''));
    }).map(c=>c.dataset.id)`);
    const total = await ev(`${VISIBLE}.length`);
    assert(total > 0, "Extra Brut 筛选后无卡");
    assert.strictEqual(bad.length, 0, "混入非 Extra Brut：" + bad.slice(0, 5).join(","));
    await expand();
    await page.click('.chip[data-facet="dosage"][data-k="Extra Brut"]');
    await settle();
  });

  // 6 适饮期维度
  await t("适饮期筛选：已过峰值下全部已过峰值", async () => {
    await expand();
    await page.click('.chip[data-facet="age"][data-k="past"]');
    await settle();
    const ids = await ev(`${VISIBLE}.map(c=>c.dataset.id)`);
    assert(ids.length >= 3, `已过峰值只有 ${ids.length} 张，应 ≥3`);
    const bad = await ev(`${VISIBLE}.filter(c=>{
      const b=[...c.querySelectorAll('.badge')].find(x=>/适饮期/.test(x.getAttribute('title')||''));
      return !(b && /已过峰值/.test(b.getAttribute('title')||''));
    }).map(c=>c.dataset.id)`);
    assert.strictEqual(bad.length, 0, "混入非已过峰值：" + bad.slice(0, 5).join(","));
    await expand();
    await page.click('.chip[data-facet="age"][data-k="past"]');
    await settle();
  });

  // 7 收藏级购买提示
  await t("已过峰值款有购买提示", async () => {
    const txt = await ev(`(()=>{const c=document.querySelector('.card[data-id="salon-le-mesnil-1959"]');
      if(!c) return 'NO_CARD';
      const w=c.querySelector('.buy-warn'); return w?w.textContent:'';})()`);
    assert.notStrictEqual(txt, "NO_CARD", "卡片不存在");
    assert(/不建议/.test(txt), `购买提示缺失或文案不符："${txt}"`);
  });

  // 8 组合筛选
  await t("村庄+级别组合不冲突", async () => {
    const k = await ev(`document.querySelector('.chip[data-facet="village"]').dataset.k`);
    await page.click(`.chip[data-facet="village"][data-k="${k}"]`);
    await settle();
    const a = await ev(`${VISIBLE}.length`);
    await expand();
    await page.click('.chip[data-facet="cru"][data-k="Grand Cru"]');
    await settle();
    const b = await ev(`${VISIBLE}.length`);
    assert(b <= a, `组合后 ${b} 张 > 单独村庄 ${a} 张，逻辑错误`);
    assert(b > 0, "组合筛选后为 0，说明维度互斥写错");
    await page.click(`.chip[data-facet="village"][data-k="${k}"]`);
    await expand();
    await page.click('.chip[data-facet="cru"][data-k="Grand Cru"]');
    await settle();
  });

  // 7 NV / 年份 维度（2026-12-24 新增）
  await t("年份筛选：NV + 年份 覆盖全部卡，且各自只出对应款", async () => {
    /* 先验判定函数覆盖 100%：任一卡 vintage 值写空/写怪，两张 chip 都不命中，
       这里会立刻暴露（nv + v ≠ 总数） */
    const cnt = await ev(`(()=>{
      const g={};D.forEach(x=>{const k=vintageKind(x);g[k||"空"]=(g[k||"空"]||0)+1;});
      return JSON.stringify({nv:g.nv||0, v:g.v||0, other:g["空"]||0, all:D.length});
    })()`);
    const c = typeof cnt === "string" ? JSON.parse(cnt) : cnt;
    assert.strictEqual(c.other, 0, `${c.other} 张卡 vintage 值无法判定 NV/年份`);
    assert.strictEqual(c.nv + c.v, c.all, `NV ${c.nv} + 年份 ${c.v} ≠ 总数 ${c.all}`);

    await expand();
    await page.click('.chip[data-facet="vintage"][data-k="nv"]');
    await settle();
    const a = await ev(`${VISIBLE}.length`);
    assert.strictEqual(a, c.nv, `NV 筛选得 ${a} 张，期望 ${c.nv}`);

    await expand();
    await page.click('.chip[data-facet="vintage"][data-k="v"]');
    await settle();
    const b = await ev(`${VISIBLE}.length`);
    assert.strictEqual(b, c.v, `年份筛选得 ${b} 张，期望 ${c.v}`);

    await expand();
    await page.click('.chip[data-facet="vintage"][data-k="v"]');
    await settle();

    /* 2026-12-24：清空按钮必须把 vintage 一起重置。v2.35 只改了初始值那处，
       漏了清空按钮的字面量 —— 点了清空，其他维度都重置，vintage 仍在生效，
       页面停在筛选状态但 chip 全灰。这条断言专门守这个坑。 */
    await expand();
    await page.click('.chip[data-facet="vintage"][data-k="nv"]');
    await settle();
    await page.click(".fclear");
    await settle();
    const after = await ev(`${VISIBLE}.length`);
    assert.strictEqual(after, c.all, `清空分类筛选后 ${after} 张，期望全部 ${c.all} 张`);
    const stillOn = await ev(`document.querySelectorAll('.chip[data-facet="vintage"].on').length`);
    assert.strictEqual(stillOn, 0, "清空后 vintage chip 仍处于选中态");
  });
  await t("无 console 报错", async () => {
    assert.strictEqual(errors.length, 0, errors.slice(0, 3).join(" | "));
  });

  await close();
  await shutdown();
  console.log(`\n通过 ${pass} / 失败 ${fail}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("FATAL", e); process.exit(1); });
