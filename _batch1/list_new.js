// 列出「已有酒庄」在采集里的新款（现有卡没有的），供人工挑选加卡
const fs = require("fs"), vm = require("vm");
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);
const D = ctx.__D;
const col = JSON.parse(fs.readFileSync("_batch1/collect_scrapling_2026-12-13_all.json", "utf8"));
const ps = (col.products || []).filter(p => !String(p.site).includes("vintagegrandcru"));

// 已有酒庄（house_en → 现有卡的 cuvee_en 集合）
const houses = {};
D.forEach(c => {
  const he = (c.house_en || "").toLowerCase().trim();
  if (!he) return;
  houses[he] = houses[he] || { cn: c.house_cn, group: c.group, cuvees: [] };
  houses[he].cuvees.push((c.cuvee_en || "").toLowerCase().trim());
});

const price = p => parseFloat(String(p.price).replace(/[^\d.]/g, "")) || 0;
const PACK = /6\s*[×x]|case|magnum|1\.5l|3\s*l\b|gift\s*(set|box)|coteaux champenois/i;

const rows = [];
for (const p of ps) {
  const tl = String(p.title).toLowerCase();
  const hit = Object.keys(houses).find(h => h && tl.includes(h));
  if (!hit) continue;
  // 已有关键词（cuvee 的前 2 个有效词）都命中 → 视为已有卡，跳过
  const cuvees = houses[hit].cuvees;
  const isExisting = cuvees.some(cv => {
    const w = cv.split(/[\s/]+/).filter(x => x.length >= 4);
    return w.length >= 2 && w.every(x => tl.includes(x));
  });
  if (isExisting) continue;
  if (PACK.test(p.title)) continue;
  rows.push({ house: houses[hit].cn, houseEn: hit, group: houses[hit].group, title: p.title, price: price(p), site: p.site, url: p.url });
}

// 按酒庄聚合
const byHouse = {};
rows.forEach(r => { (byHouse[r.house] = byHouse[r.house] || []).push(r); });

console.log(`已有酒庄的新款：${rows.length} 条\n`);
Object.entries(byHouse).sort((a, b) => b[1].length - a[1].length).forEach(([h, arr]) => {
  console.log(`=== ${h}（现有 ${houses[arr[0].houseEn.toLowerCase()]?.cuvees.length || "?"} 张卡）${arr.length} 条 ===`);
  arr.sort((a, b) => a.price - b.price).forEach(r =>
    console.log(`  HK$${String(r.price).padEnd(7)} ${r.site.padEnd(20)} ${r.title.slice(0, 64)}`));
  console.log("");
});
