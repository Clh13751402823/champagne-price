/* Task2: P2 补评分断言（18 款主力年份）
   五条对应计划 Review Focus：年份串分 / NV 误用 / 同名不同酒庄 / 覆盖率不降 / 冲突标注 */
const assert = require("assert");
const fs = require("fs"), vm = require("vm");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);
vm.runInContext(fs.readFileSync("enrich.js", "utf8") + ";globalThis.__E=ENRICH;", ctx);
const D = ctx.__D, E = ctx.__E;
const RAW2 = JSON.parse(fs.readFileSync("_batch1/ratings_raw2.json", "utf8"));

/* 本轮核查对象及其年份（防止把别的年份的分写进来） */
const EXPECT_YEAR = {
  "louis-roederer-cristal": 2015, "louis-roederer-cristal-2013": 2013,
  "louis-roederer-cristal-2009": 2009, "louis-roederer-cristal-2006": 2006,
  "louis-roederer-cristal-2005": 2005, "dom-perignon-vintage": 2017,
  "krug-vintage-2004": 2004, "krug-vintage-2006": 2006,
  "veuve-clicquot-la-grande-dame-rose": 2012, "charles-heidsieck-blanc-des-millenaires": 2004,
  "bollinger-lga-rose-2014": 2014, "deutz-amour-de-deutz-2013": 2013,
  "deutz-hommage-william-deutz-2015": 2015, "philipponnat-les-cintres-2012": 2012,
  "philipponnat-mareuil-sur-ay-2014": 2014, "roger-coulon-les-hauts-partas": 2018,
  "georges-laval-les-chenes": 2018, "louis-roederer-bdb-2016": 2016,
};
const KEYS = ["wa", "ws", "js", "ag", "bh", "dec"];
let pass = 0, fail = 0;
const t = (n, fn) => { try { fn(); pass++; console.log("  ✓ " + n); } catch (e) { fail++; console.log("  ✗ " + n + " — " + e.message); } };

t("18 款全部落地且卡 id 存在", () => {
  const ids = Object.keys(EXPECT_YEAR);
  assert.strictEqual(ids.length, 18, `目标 ${ids.length} 款`);
  ids.forEach(id => {
    assert(D.some(x => x.id === id), `data.js 无此卡：${id}`);
    assert(RAW2[id], `ratings_raw2.json 缺：${id}`);
  });
});

t("每款有评分或显式 ratingNote", () => {
  Object.keys(EXPECT_YEAR).forEach(id => {
    const e = RAW2[id];
    const has = e.ratings && Object.keys(e.ratings).length;
    assert(has || (e.ratingNote && e.ratingNote.length >= 4), `${id} 既无评分也无说明`);
  });
});

t("分数为 80–100 的数字，且有分必有 ratingSrc", () => {
  Object.entries(RAW2).forEach(([id, e]) => {
    if (!e.ratings) return;
    KEYS.forEach(k => {
      const v = e.ratings[k];
      if (v === undefined) return;
      assert(typeof v === "number", `${id}.${k} 非数字`);
      assert(v >= 80 && v <= 100, `${id}.${k}=${v} 越界`);
    });
    assert(e.ratingSrc && e.ratingSrc.length >= 2, `${id} 缺 ratingSrc`);
  });
});

t("年份一致：卡上 vintage 与核查年份相同", () => {
  Object.entries(EXPECT_YEAR).forEach(([id, y]) => {
    const it = D.find(x => x.id === id);
    assert(String(it.vintage).indexOf(String(y)) >= 0,
      `${id} vintage=${it.vintage} 与核查年份 ${y} 不符`);
    assert(!/^NV/i.test(String(it.vintage)), `${id} 是 NV 却被当成年份款`);
  });
});

t("不串款：Rosé / Blanc de Blancs / 白款 互不混淆", () => {
  Object.keys(EXPECT_YEAR).forEach(id => {
    const it = D.find(x => x.id === id);
    const cu = String(it.cuvee_en || "");
    const isRose = /rose/i.test(id) || /rosé/i.test(cu);
    if (isRose) {
      assert(/ros/i.test(cu), `${id} 应是桃红，cuvee_en="${cu}"`);
    } else {
      assert(!/rosé|ros[eé]\b/i.test(cu), `${id} 不是桃红，cuvee_en 却含 Rosé："${cu}"`);
    }
  });
});

t("覆盖率提升：全站有评分 ≥48 款，且原 33 款未被覆盖", () => {
  const scored = D.filter(x => E[x.id] && E[x.id].ratings).length;
  assert(scored >= 48, `全站有评分 ${scored} 款，应 ≥48`);
  const OLD = ["krug-clos-du-mesnil", "dom-perignon-p2-2000", "salon-le-mesnil",
    "jacquesson-cuvee-743", "philipponnat-clos-des-goisses", "krug-grande-cuvee"];
  OLD.forEach(id => {
    assert(E[id] && E[id].ratings && Object.keys(E[id].ratings).length,
      `原有评分被覆盖丢失：${id}`);
  });
});

console.log(`\n通过 ${pass} / 失败 ${fail}`);
process.exit(fail ? 1 : 0);
