#!/usr/bin/env node
/* audit_price_gap.js —— 主价 vs 分项最低价 的差异分类审计
 *
 * 为什么存在（2026-12-15）：
 *   豆包报告第五章列了 16 组「价差异常」，逐条看发现 D1–D6 全是**审计口径误报**：
 *   脚本用 parseFloat 从 "首付款 ¥326" 里提出 326 去比主价 652（到手价），
 *   完全不看字符串里的「首付款」、括号里的「疑似异常」、spec 里的年份/大瓶。
 *   本脚本按 rules.json 口径把 16 组自动分成「误报 / 真异常」两堆。
 *
 * 用法：node _batch1/audit_price_gap.js [阈值%]   默认 20
 * 退出码：0
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const R = require("./rules.js");

const ROOT = path.join(__dirname, "..");
const TH = parseFloat(process.argv[2] || "20");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8") + ";globalThis.__D=D;", ctx);
const D = ctx.__D;

const num = v => {
  const m = String(v == null ? "" : v).replace(/,/g, "").match(/\d+(?:\.\d+)?/g);
  return m ? Math.max(...m.map(Number)) : null;
};

/* 识别分项价上的「不是同款同规格」标记 —— 这些标记一旦命中，价差就不该比 */
function markers(o, card) {
  const blob = [o.p, o.spec, o.note, o.stock, o.ch].map(x => String(x == null ? "" : x)).join(" ");
  const m = [];
  if (/首付款|首付/.test(blob)) m.push("首付款");
  if (/疑似异常/.test(blob)) m.push("疑似异常");
  if (/1\.5L|3L|magnum|大瓶|双支|整箱|\d+\s*[×x]\s*\d+|半瓶/i.test(blob)) m.push("规格不同");
  if (/非香港本地|非本地|纽约库存/.test(blob)) m.push("非本地库存");
  if (/仅参考|不参与最低价|不作为最低价/.test(blob)) m.push("不参与比价");
  if (/预售|首付款制/.test(blob)) m.push("预售");
  if (/不同年份|版次不同|不同版次|媒体参考价|市场参考价/.test(blob)) m.push("非同款(版次/参考价)");
  /* 年份：分项 spec/note 里出现的年份若与卡 vintage 不符 */
  const cy = String(card.vintage || "");
  const ys = [...new Set((blob.match(/\b(19|20)\d{2}\b/g) || []))];
  if (ys.length && cy && !ys.some(y => cy.includes(y))) m.push("年份不同(" + ys.join("/") + ")");
  return [...new Set(m)];
}

const report = [];
for (const card of D) {
  for (const side of ["hk", "cn"]) {
    const main = card[side] && num(card[side].p);
    const offers = (card[side + "_offers"] || []);
    if (!main || main <= 0 || !offers.length) continue;
    const priced = offers
      .map(o => ({ o, v: num(o.p) }))
      .filter(x => x.v && x.v > 0);
    if (!priced.length) continue;
    const lowest = priced.reduce((a, b) => (b.v < a.v ? b : a));
    const pct = Math.abs(lowest.v - main) / main * 100;
    if (pct <= TH) continue;
    const mk = markers(lowest.o, card);
    report.push({
      id: card.id, side, main, low: lowest.v, pct: +pct.toFixed(1),
      mk, note: String(lowest.o.note || "").slice(0, 60),
      spec: String(lowest.o.spec || ""), ch: String(lowest.o.ch || ""),
    });
  }
}

const A = report.filter(r => r.mk.length > 0);
const B = report.filter(r => r.mk.length === 0);

console.log(`\n主价 vs 分项最低价，差 >${TH}% 共 ${report.length} 组\n`);
console.log("=".repeat(74));
console.log(`A 堆 · 误报（分项价带「非同款」标记）  ${A.length} 组 —— 无需人工看`);
console.log("=".repeat(74));
A.sort((a, b) => b.pct - a.pct).forEach(r => {
  console.log(`  ${r.id}  [${r.side}]`);
  console.log(`    主价 ${r.main}  vs  分项 ${r.low}  (差 ${r.pct}%)   ← ${r.mk.join(" / ")}`);
});
console.log("\n" + "=".repeat(74));
console.log(`B 堆 · 真异常（无任何标记，需人工确认）  ${B.length} 组`);
console.log("=".repeat(74));
B.sort((a, b) => b.pct - a.pct).forEach(r => {
  console.log(`  ${r.id}  [${r.side}]`);
  console.log(`    主价 ${r.main}  vs  分项 ${r.low}  (差 ${r.pct}%)`);
  console.log(`    渠道 ${r.ch} | spec ${r.spec || "(空)"}`);
  console.log(`    note ${r.note}`);
});
console.log("\n口径来自 _batch1/rules.json（同源同款同规格）");
