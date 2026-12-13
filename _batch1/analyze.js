// 分析 95 条里：多少能对上 71 卡、多少价差 >10%、多少含明确年份
const fs = require("fs"), vm = require("vm");
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);
const D = ctx.__D;
const col = JSON.parse(fs.readFileSync("_batch1/collect_scrapling_2026-12-13_A.json", "utf8"));
const ps = col.products || [];

// 卡索引：house_en + 关键词
const cards = D.map(c => {
  const he = (c.house_en || "").toLowerCase();
  const ce = (c.cuvee_en || "").toLowerCase().replace(/\s+\d{4}$/, "");
  const words = ce.split(/[\s/]+/).filter(w => w.length >= 4);
  return { id: c.id, card: c.house_cn + " " + c.cuvee_cn, he, words, hk: c.hk.p || 0, vhk: String(c.vhk || ""), cn: c.cn.p || 0 };
}).filter(c => c.he);

const YR = /\b(19|20)\d{2}\b/;
const matched = [];
for (const p of ps) {
  const tl = (p.title || "").toLowerCase();
  const yr = (p.title.match(YR) || [null])[0];
  for (const c of cards) {
    if (!c.he || !tl.includes(c.he)) continue;
    if (!c.words.some(w => tl.includes(w))) continue;
    const price = parseFloat(p.price) || 0;
    let diff = null;
    if (c.hk) diff = (price - c.hk) / c.hk * 100;
    matched.push({ card: c.card, id: c.id, site: p.site, title: p.title, price, hk: c.hk, diff, yr, vhk: c.vhk });
  }
}

// 同卡多站取最低
const best = {};
for (const m of matched) {
  if (!best[m.id] || m.price < best[m.id].price) best[m.id] = m;
}
const list = Object.values(best);

console.log(`95 条中能对上 71 卡的：${list.length} 张卡\n`);

const tiers = { "含年份且年份一致": [], "含年份但年份不符": [], "无年份(需人工判断)": [] };
for (const m of list) {
  if (m.yr && m.vhk && m.yr === m.vhk) tiers["含年份且年份一致"].push(m);
  else if (m.yr && m.vhk && m.yr !== m.vhk) tiers["含年份但年份不符"].push(m);
  else tiers["无年份(需人工判断)"].push(m);
}

for (const [k, arr] of Object.entries(tiers)) {
  console.log(`\n【${k}】${arr.length} 张`);
  arr.sort((a, b) => Math.abs(b.diff ?? 0) - Math.abs(a.diff ?? 0));
  for (const m of arr.slice(0, 12)) {
    const d = m.diff === null ? "—" : (m.diff > 0 ? "+" : "") + m.diff.toFixed(1) + "%";
    const flag = m.diff !== null && Math.abs(m.diff) > 10 ? " ★" : "";
    console.log(`  ${m.card.slice(0, 24).padEnd(26)} 新 HK$${String(m.price).padEnd(8)}现 HK$${String(m.hk).padEnd(8)}${d.padStart(8)}${flag}  ${m.site}`);
    console.log(`    ${m.title.slice(0, 62)}`);
  }
}

const worth = list.filter(m => m.yr && m.yr === m.vhk && m.diff !== null && Math.abs(m.diff) > 10);
console.log(`\n=== 值得立刻核的（年份一致 + 价差>10%）：${worth.length} 张 ===`);
worth.forEach(m => console.log(`  ${m.card}：HK$${m.hk} → HK$${m.price}（${m.diff.toFixed(1)}%）${m.site}`));
