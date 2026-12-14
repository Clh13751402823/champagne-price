#!/usr/bin/env node
/* rules.js —— 口径常量的 Node 封装（单一事实源是 rules.json，与 rules.py 读同一份）
 *
 * 为什么存在：见 rules.py 顶部注释（三次口径错误）。
 * 用法：
 *   const R = require("./rules.js");
 *   R.isSingleBottle750("Louis Roederer Cristal 2009 (1*75cl)")  // true
 *   R.priceOk(1900, 1900)                                        // [true, 0]
 *   R.dateIso(739962)                                            // "2026-12-12"
 */
const fs = require("fs");
const path = require("path");

const _P = path.join(__dirname, "rules.json");
let _R = null;

function load() {
  if (_R === null) _R = JSON.parse(fs.readFileSync(_P, "utf8"));
  return _R;
}

/** 标题是否为单瓶 750ml。未标规格返回 false —— 宁可漏采，不可错采。 */
function isSingleBottle750(title) {
  const t = String(title || "");
  const p = load().singleBottlePatterns;
  if (p.reject.some(x => new RegExp(x, "i").test(t))) return false;
  return p.accept.some(x => new RegExp(x, "i").test(t));
}

/** 价格是否在容差内（≤3%）。返回 [是否通过, 差异百分比]。 */
function priceOk(price, cardHkPrice) {
  const p = parseFloat(price), c = parseFloat(cardHkPrice);
  if (!(p > 0) || !(c > 0)) return [false, null];
  const pct = Math.abs(p - c) / c * 100;
  return [pct <= load().spec.priceTolPct, Math.round(pct * 100) / 100];
}

/** history.js 的 dateOrdinal → YYYY-MM-DD。
 *  基准：距 0001-01-01 的天数 + 1（锚点 730120 = 2000-01-01，不是 Excel 1899，也不是 Unix 1970）。 */
function dateIso(ordinal) {
  const d = load().dateOrdinal;
  const ms = Date.UTC(2000, 0, 1) + (Number(ordinal) - Number(d.anchorOrdinal)) * 864e5;
  return new Date(ms).toISOString().slice(0, 10);
}

/** 锚点自检：基准变了要立刻发现。返回 [ok, 说明]。 */
function selfCheck() {
  const d = load().dateOrdinal;
  const got = dateIso(d.verifyOrdinal);
  return [got === d.verifyDate, `ord ${d.verifyOrdinal} → ${got}（期望 ${d.verifyDate}）`];
}

module.exports = { load, isSingleBottle750, priceOk, dateIso, selfCheck };

if (require.main === module) {
  console.log("单瓶750:", isSingleBottle750("Louis Roederer Cristal 2009 (1*75cl)"));
  console.log("大瓶:", isSingleBottle750("Salon 1999 (1*M)"));
  console.log("未标:", isSingleBottle750("Krug Grande Cuvee"));
  console.log("价格:", priceOk(1900, 1900), priceOk(2100, 1900));
  console.log("锚点:", selfCheck());
}
