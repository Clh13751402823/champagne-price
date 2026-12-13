// 分析 A 档 93 条：哪些能对上 71 卡、价格是否有优势、值不值得映射
const fs = require("fs"), vm = require("vm");
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);
const D = ctx.__D;
const col = JSON.parse(fs.readFileSync("_batch1/collect_scrapling_2026-12-13_all.json", "utf8"));
const ps = (col.products || []).filter(p => !String(p.site).includes("vintagegrandcru"));

// 卡索引
const cards = D.map(c => {
  const he = (c.house_en || "").toLowerCase();
  const ce = (c.cuvee_en || "").toLowerCase().replace(/\s+\d{4}$/, "");
  const words = ce.split(/[\s/]+/).filter(w => w.length >= 4 && !["brut","blanc","nv","noirs"].includes(w));
  return { id: c.id, name: c.house_cn + " " + c.cuvee_cn, he, words, hk: c.hk.p || 0, vhk: String(c.vhk || ""), group: c.group };
}).filter(c => c.he && c.words.length);

const YR = /\b(19|20)\d{2}\b/;
const PACK = /6\s*[×x]|case|magnum|1\.5l|3\s*l\b|gift\s*(set|box)/i;

const hits = [];
for (const p of ps) {
  const tl = (p.title || "").toLowerCase();
  const yr = (p.title.match(YR) || [null])[0];
  const isPack = PACK.test(p.title);
  for (const c of cards) {
    if (!tl.includes(c.he)) continue;
    if (!c.words.some(w => tl.includes(w))) continue;
    const price = parseFloat(String(p.price).replace(/[^\d.]/g, "")) || 0;
    const diff = c.hk ? (price - c.hk) / c.hk * 100 : null;
    const yrMatch = !yr || !c.vhk || yr === c.vhk;
    hits.push({ card: c.name, id: c.id, group: c.group, site: p.site, title: p.title, price, hk: c.hk, diff, yr, vhk: c.vhk, yrMatch, isPack });
  }
}

// 同卡取最低价
const best = {};
for (const h of hits) { if (!best[h.id] || h.price < best[h.id].price) best[h.id] = h; }
const list = Object.values(best);

const usable = list.filter(h => h.yrMatch && !h.isPack && h.diff !== null);
const worth = usable.filter(h => h.diff < -3).sort((a, b) => a.diff - b.diff);

console.log(`非B类采集 ${ps.length} 条 → 能对上 71 卡：${list.length} 张\n`);

console.log("=== 可映射且比现价低 >3%（值得写）===");
if (!worth.length) console.log("  无");
worth.forEach(h => console.log(`  ${h.card.slice(0,26).padEnd(28)} ${h.group} HK$${h.hk} → HK$${h.price} (${h.diff.toFixed(1)}%)  ${h.site}`));

console.log("\n=== 能对上但价格更高/持平（不值得写）===");
usable.filter(h => h.diff >= -3).sort((a, b) => b.diff - a.diff).slice(0, 10)
  .forEach(h => console.log(`  ${h.card.slice(0,26).padEnd(28)} ${h.group} HK$${h.hk} → HK$${h.price} (${h.diff >= 0 ? "+" : ""}${h.diff.toFixed(1)}%)`));

console.log("\n=== 年份不符/整箱（不可映射）===");
list.filter(h => !h.yrMatch || h.isPack).slice(0, 8)
  .forEach(h => console.log(`  ${h.card.slice(0,24).padEnd(26)} 卡:${h.vhk} 采集:${h.yr || "-"} ${h.isPack ? "[整箱]" : ""} ${h.site}`));

// 完全对不上的（不在 71 卡池）
const unmatched = ps.filter(p => !list.some(h => h.site === p.site && h.title === p.title));
console.log(`\n=== 对不上 71 卡（需加卡或不映射）：${unmatched.length} 条 ===`);
const byBrand = {};
unmatched.forEach(p => {
  const t = String(p.title).toLowerCase();
  const m = t.match(/(mo[eë]t|philipponnat|roger coulon|deutz|ruinart|piper|billecart|tellier|perrot|allouchery|chassenay|pierre bertrand|larmandier|louis roederer|veuve|bollinger|perrier|krug|dom perignon)/);
  const b = m ? m[1] : "其他";
  byBrand[b] = (byBrand[b] || 0) + 1;
});
Object.entries(byBrand).sort((a, b) => b[1] - a[1]).forEach(([b, c]) => console.log(`  ${b.padEnd(18)} ${c} 条`));
