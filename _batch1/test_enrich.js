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
