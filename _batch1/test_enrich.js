/* Task 1: enrich.js 骨架 + id 有效性
   TDD RED 阶段：此测试在 enrich.js 存在前必须失败 */
const fs = require("fs");
const vm = require("vm");
const assert = require("assert");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);

// RED: enrich.js 还不存在 → 此处抛 ENOENT
vm.runInContext(fs.readFileSync("enrich.js", "utf8") + ";globalThis.__E=ENRICH;", ctx);

const ids = new Set(ctx.__D.map(x => x.id));
const keys = Object.keys(ctx.__E);

assert(keys.length > 0, "ENRICH 为空");

keys.forEach(k => {
  assert(ids.has(k), `ENRICH 里的 id "${k}" 在 data.js 中不存在`);
});

console.log(`OK: ENRICH ${keys.length} 条，全部 id 有效`);

/* ===== Task 2: dosageRange 覆盖 86 款 + 等级与区间一致性 ===== */
const need = ctx.__D.length;
const withRange = ctx.__D.filter(x => { const e = ctx.__E[x.id] || {}; return e.dosageRange; }).length;
assert.strictEqual(withRange, need, `dosageRange 覆盖 ${withRange}/${need}，应为全部`);

/* 等级 → 允许的区间（Review Focus #5：Extra Brut 不能是 6-12） */
const MAP = { "Dosage Zéro": ["0–3"], "Extra Brut": ["0–6"], "Brut": ["6–12"], "Demi-Sec": ["32–50"] };
ctx.__D.forEach(x => {
  const e = ctx.__E[x.id] || {};
  if (!e.dosageRange) return;
  const ok = MAP[x.dosageLevel];
  if (!ok) return;
  assert(ok.includes(e.dosageRange), `${x.id}: level=${x.dosageLevel} 但 range=${e.dosageRange}`);
});
console.log(`OK: dosageRange 覆盖 ${withRange}/${need} + 等级与区间一致`);

/* ===== Task 3: village 村庄 + region 大区 =====
   Ruling: 大厂多村混酿无单一村，village 阈值下调至 35%，地理信息由 region 补足至 100% */
const withV = ctx.__D.filter(x => { const e = ctx.__E[x.id] || {}; return e.village; }).length;
assert(withV >= Math.floor(ctx.__D.length * 0.35), `village 覆盖 ${withV}/${ctx.__D.length}，应 ≥35%`);
const withR = ctx.__D.filter(x => { const e = ctx.__E[x.id] || {}; return e.region; }).length;
assert.strictEqual(withR, ctx.__D.length, `region 覆盖 ${withR}/${ctx.__D.length}，应为全部`);

/* Review Focus #1：已知映射不得错 */
const FIX = {
  "krug-clos-du-mesnil": "Le Mesnil-sur-Oger",
  "krug-clos-dambonnay": "Ambonnay",
  "salon-le-mesnil": "Le Mesnil-sur-Oger",
};
Object.entries(FIX).forEach(([id, v]) => {
  const e = ctx.__E[id] || {};
  assert.strictEqual(e.village, v, `${id} village 应为 "${v}"，实际 "${e.village || ""}"`);
});
console.log(`OK: village 覆盖 ${withV}/${ctx.__D.length} + 已知映射正确`);

/* ===== Task 4: cru 级别（Grand Cru 只有 18 个村）===== */
const GRAND = ["Ambonnay","Avize","Aÿ","Beaumont-sur-Vesle","Bouzy","Chouilly","Cramant",
  "Le Mesnil-sur-Oger","Louvois","Mailly-Champagne","Mareuil-sur-Aÿ","Oger","Oiry","Puisieulx","Sillery",
  "Tours-sur-Marne","Verzenay","Verzy"];
ctx.__D.forEach(x => {
  const e = ctx.__E[x.id] || {};
  if (!e.village || !e.cru) return;
  if (e.cru === "Grand Cru") {
    assert(GRAND.includes(e.village), `${x.id}: "${e.village}" 不是 Grand Cru 村（只有 18 个）`);
  }
});
const withC = ctx.__D.filter(x => { const e = ctx.__E[x.id] || {}; return e.cru; }).length;
assert(withC >= 20, `cru 覆盖 ${withC}，应 ≥20（有村的款都该有级别）`);
console.log(`OK: cru ${withC} 款 + Grand Cru 村名校验通过（18 村白名单）`);
