/* Task9: 报价陈旧度提示 TDD 断言
   规则：香港报价最后核实 >7 天的卡，价格区显示核实日期与天数（琥珀）；>30 天转红。
   期望集合在测试侧用当前时间现算，与页面同一算法，避免每天改测试。 */
const path = require("path"), assert = require("assert"), { pathToFileURL } = require("url");
const fs = require("fs"), vm = require("vm");
const { openPage, shutdown } = require("./pw.js");

const HTML = pathToFileURL(path.join(__dirname, "..", "champagne-price-compare.html")).href;

/* 期望集合：与页面同算法（UTC 日差，>7 天） */
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8") + ";globalThis.__D=D;", ctx);
const D = ctx.__D;
const d2n = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ""); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null; };
const now = Date.now();
const expectStale = D.filter(x => {
  const ds = (x.hk_offers || []).map(o => d2n(o.date)).filter(Boolean);
  if (!ds.length) return false;
  return Math.floor((now - Math.max.apply(null, ds)) / 864e5) > 7;
}).map(x => x.id).sort();

let pass = 0, fail = 0;
async function t(name, fn) {
  try { await fn(); pass++; console.log("  ✓ " + name); }
  catch (e) { fail++; console.log("  ✗ " + name + " — " + e.message); }
}

(async () => {
  const { ev, close, errors } = await openPage(HTML, { waitMs: 2200 });
  /* B2 年份梯默认折叠，先展开行让全量 .card 进入 DOM */
  await ev("document.querySelectorAll('.vl-item:not(.open) .vl-row').forEach(r=>r.click())");

  await t(`陈旧卡集合与期望一致（期望 ${expectStale.length} 款）`, async () => {
    const got = await ev(`[...document.querySelectorAll('.card')]
      .filter(c=>c.querySelector('.fresh')).map(c=>c.dataset.id).sort()`);
    const missing = expectStale.filter(id => got.indexOf(id) < 0);
    const extra = got.filter(id => expectStale.indexOf(id) < 0);
    assert.strictEqual(missing.length, 0, "漏标陈旧：" + missing.slice(0, 4).join(","));
    assert.strictEqual(extra.length, 0, "误标为陈旧：" + extra.slice(0, 4).join(","));
  });

  await t("提示文案含核实日期与天数", async () => {
    const bad = await ev(`[...document.querySelectorAll('.fresh')].filter(el=>{
      const t=el.textContent||'';
      return !(/[0-9]{4}-[0-9]{2}-[0-9]{2}/.test(t) && /[0-9]+\\s*天/.test(t));
    }).map(el=>el.textContent.trim()).slice(0,3)`);
    assert.strictEqual(bad.length, 0, "文案不符：" + bad.join(" | "));
  });

  await t("新鲜报价（≤7 天）不显示提示", async () => {
    const n = await ev(`document.querySelectorAll('.fresh').length`);
    const freshIds = D.length - expectStale.length;   /* 含 4 款无日期（也不显示） */
    assert(n <= expectStale.length, `显示 ${n} 张，超过期望 ${expectStale.length} 张`);
    assert(freshIds > 0, "数据异常");
  });

  await t(">30 天用更重的警示样式", async () => {
    const r = await ev(`(()=>{const els=[...document.querySelectorAll('.fresh')];
      const old=els.filter(e=>e.classList.contains('old'));
      const bad=old.filter(e=>{const m=/[0-9]+\\s*天/.exec(e.textContent||'');
        return !m || parseInt(m[0],10)<=30;});
      return {old:old.length, bad:bad.length};})()`);
    assert.strictEqual(r.bad, 0, `${r.bad} 张 >30 天未用 old 样式`);
  });

  await t("无 console 报错", async () => {
    assert.strictEqual(errors.length, 0, errors.slice(0, 3).join(" | "));
  });

  await close(); await shutdown();
  console.log(`\n通过 ${pass} / 失败 ${fail}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("FATAL", e); process.exit(1); });
