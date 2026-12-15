#!/usr/bin/env node
/* rules.js —— 口径单一事实源的 Node 薄封装
 *
 * 与 rules.py 一一对应。两者必须对同一批用例给出**完全一致**的结论，
 * 由 test_rules.js 断言（见 README「为什么要有它」）。
 *
 * 优先读 rules.json；没有则回退 rules.template.json（模板可直接用，不必先改名）。
 *
 * 用法：
 *   const R = require("./rules.js");
 *   R.isSingleUnit("某酒 750ml")   // true
 *   R.priceOk(102, 100)            // [true, 2]
 *   R.hasRisk("首付款 ¥326")        // false（首付款是正常预售，不算风险）
 *   R.hasRisk("整箱折算")           // true
 */
const fs = require("fs");
const path = require("path");

const DIR = __dirname;
const FILE = (() => {
  if (process.env.RULES_FILE) return path.resolve(process.env.RULES_FILE);  /* 显式覆盖，便于复用别的口径文件 */
  const a = path.join(DIR, "rules.json");
  const b = path.join(DIR, "rules.template.json");
  return fs.existsSync(a) ? a : b;
})();

let _cache = null;

function load() {
  if (_cache) return _cache;
  const raw = JSON.parse(fs.readFileSync(FILE, "utf8"));
  // 预编译正则：JSON 里写错会在第一次 load 就炸，而不是运行到一半才炸
  const p = raw.patterns || {};
  _cache = {
    raw,
    file: path.basename(FILE),
    accept: (p.accept || []).map(x => new RegExp(x, "i")),
    reject: (p.reject || []).map(x => new RegExp(x, "i")),
    risk: (p.risk || []).map(x => new RegExp(x, "i")),
  };
  return _cache;
}

/* 规格判断：accept 至少命中一个，且 reject 一个都没命中 */
function isSingleUnit(title) {
  const t = String(title == null ? "" : title);
  const { accept, reject } = load();
  if (reject.some(re => re.test(t))) return false;
  return accept.some(re => re.test(t));
}

/* 价差是否在容差内 → [是否通过, 实际价差百分比] */
function priceOk(price, ref) {
  const a = Number(price), b = Number(ref);
  if (!isFinite(a) || !isFinite(b) || b <= 0) return [false, null];
  const pct = Math.abs(a - b) / b * 100;
  return [pct <= load().raw.tolerance.pricePct, +pct.toFixed(2)];
}

/* 是否含风险词（这些卡不该给"谁更便宜"的结论） */
function hasRisk(text) {
  const t = String(text == null ? "" : text);
  return load().risk.some(re => re.test(t));
}

/* 序数 ↔ 日期（锚点校验在 selfCheck） */
/* JS 陷阱：Date.UTC(1,0,1) 会把 year=1 当成 1901 → 必须先 new Date(0) 再 setUTCFullYear
   （实测差异 694000 天，由 test_rules.js 抓出） */
const EPOCH = (() => { const d = new Date(0); d.setUTCFullYear(1, 0, 1); d.setUTCHours(0, 0, 0, 0); return d.getTime(); })();
function isoToDateOrdinal(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
  if (!m) return null;
  const d = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  return Math.round((d - EPOCH) / 86400000) + 1;
}
function dateOrdinalToIso(n) {
  if (!isFinite(n)) return null;
  const d = new Date(EPOCH + (n - 1) * 86400000);
  return d.toISOString().slice(0, 10);
}

/* 自检：正则可编译 + 锚点对得上 + 必填段存在 */
function selfCheck() {
  const c = load();
  const errs = [];
  if (!c.raw.unit || typeof c.raw.unit.size !== "number") errs.push("unit.size 缺失或非数字");
  if (typeof (c.raw.tolerance || {}).pricePct !== "number") errs.push("tolerance.pricePct 缺失");
  const dOrd = c.raw.dateOrdinal || {};   /* do 是保留字，不能作变量名 */
  if (dOrd.anchorOrdinal && dOrd.anchorDate) {
    const got = isoToDateOrdinal(dOrd.anchorDate);
    if (got !== dOrd.anchorOrdinal) errs.push(`dateOrdinal 锚点不符：${dOrd.anchorDate} → ${got}，期望 ${dOrd.anchorOrdinal}`);
  }
  if (dOrd.verifyOrdinal && dOrd.verifyDate) {
    const got = isoToDateOrdinal(dOrd.verifyDate);
    if (got !== dOrd.verifyOrdinal) errs.push(`dateOrdinal 校验点不符：${dOrd.verifyDate} → ${got}，期望 ${dOrd.verifyOrdinal}`);
  }
  return { ok: errs.length === 0, errors: errs, file: c.file };
}

module.exports = {
  load, isSingleUnit, priceOk, hasRisk,
  isoToDateOrdinal, dateOrdinalToIso, selfCheck,
  FILE,
};
