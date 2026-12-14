/* 把 _batch1/ratings_raw.json 合并进 enrich.js（保留原有专业字段，只加评分）
   chip/title 在此预计算，页面只做字符串输出，不在模板里写逻辑（AGENTS.md 铁律 1） */
const fs = require("fs"), vm = require("vm");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);
vm.runInContext(fs.readFileSync("enrich.js", "utf8") + ";globalThis.__E=ENRICH;", ctx);

/* 两个来源：Task7 的 37 款 + P2 补的 18 款主力年份；同 id 冲突以后读的（raw2）为准 */
const RAW = Object.assign(
  {},
  JSON.parse(fs.readFileSync("_batch1/ratings_raw.json", "utf8")),
  JSON.parse(fs.readFileSync("_batch1/ratings_raw2.json", "utf8"))
);
const NAME = { wa: "WA", ws: "WS", js: "JS", ag: "Vinous", bh: "BH", dec: "Dec" };
const FULL = {
  wa: "Wine Advocate", ws: "Wine Spectator", js: "James Suckling",
  ag: "Vinous", bh: "Burghound", dec: "Decanter",
};

const lines = [];
let scored = 0, noted = 0;

ctx.__D.forEach(it => {
  const base = ctx.__E[it.id] || {};
  const add = RAW[it.id] || {};
  const e = Object.assign({}, base, add);

  // 预计算展示串：分数降序取前 2 家
  if (e.ratings && Object.keys(e.ratings).length) {
    const sorted = Object.entries(e.ratings).sort((a, b) => b[1] - a[1]);
    e.ratingChip = sorted.slice(0, 2).map(([k, v]) => `${NAME[k]} ${v}`).join(" · ");
    e.ratingTitle = Object.entries(e.ratings)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${FULL[k]} ${v}`)
      .join(" / ");
    scored++;
  } else if (e.ratingNote) {
    noted++;
  }

  const parts = [];
  const ORDER = ["dosageRange", "village", "region", "cru", "aging", "production", "baseNote", "ratingNote", "ratingSrc", "ratingChip", "ratingTitle"];
  ORDER.forEach(k => { if (e[k]) parts.push(`${k}: ${JSON.stringify(e[k])}`); });
  if (e.baseVintage !== undefined) parts.push(`baseVintage: ${e.baseVintage === null ? "null" : e.baseVintage}`);
  if (e.ratings) {
    const r = Object.entries(e.ratings).map(([k, v]) => `${k}: ${v}`).join(", ");
    parts.push(`ratings: { ${r} }`);
  }
  lines.push(`  ${JSON.stringify(it.id)}: { ${parts.join(", ")} },`);
});

fs.writeFileSync("enrich.js", `/* 2026-12-14 专业字段增强 + 评分：独立于 data.js（AGENTS.md 铁律 1）
   dosageRange 补糖区间 / village 村庄 / region 大区 / cru 级别 / aging 适饮期 / production 产量
   baseVintage NV 基年（null = 多年份混酿无单一基年）
   ratings 评分：wa/ws/js/ag/bh/dec 六家 100 分制，缺哪家不写哪家；查不到全部则写 ratingNote
   ratingSrc 来源可追溯；ratingChip/ratingTitle 为预计算展示串（页面不做逻辑） */
const ENRICH = {
${lines.join("\n")}
};
`, "utf8");

console.log(`生成 ${lines.length} 条 | 有评分 ${scored} | 显式无分 ${noted}`);
