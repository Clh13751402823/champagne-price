#!/usr/bin/env node
/* diag_history.js —— 历史曲线健康度诊断
 *
 * 为什么存在：2026-12-15 排查"2.5 点/卡"时，点数分布、日期跨度、今日有无新点
 * 全靠临时 node -e 手写，而且日期序数换算我算错了两次（先猜 1899 基准，又猜 1970）。
 * 这里用 rules.json 的锚点做唯一换算，并每次自检。
 *
 * 用法：node _batch1/diag_history.js
 * 退出码：0 正常；1 锚点自检失败（序数基准变了）
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const R = require("./rules.js");

const ROOT = path.join(__dirname, "..");
const SPARK_MIN = 3;   // 与页面 spark() 的阈值一致：<3 点不画
const TREND_MIN = 20;  // SOP 13.x：≥20 点才看得出涨跌方向

function loadHistory() {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "history.js"), "utf8") + ";globalThis.__H=H;", ctx);
  return ctx.__H;
}

function loadCards() {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8") + ";globalThis.__D=D;", ctx);
  return ctx.__D;
}

const [ok, msg] = R.selfCheck();
console.log(`序数锚点自检：${ok ? "✓" : "✗"} ${msg}`);
if (!ok) {
  console.error("序数基准已变化，本脚本的日期换算不可信 —— 请先校准 rules.json 的 dateOrdinal");
  process.exit(1);
}

const H = loadHistory();
const D = loadCards();
const ids = Object.keys(H);
const totalPts = ids.reduce((n, k) => n + H[k].length, 0);

console.log(`\n覆盖：${ids.length} / ${D.length} 款　总点：${totalPts}`);
console.log(`平均：${(totalPts / ids.length).toFixed(1)} 点/卡`);

// 点数分布
const dist = {};
ids.forEach(k => { const n = H[k].length; dist[n] = (dist[n] || 0) + 1; });
console.log("点数分布：" + Object.keys(dist).sort((a, b) => a - b).map(n => `${n}点×${dist[n]}`).join("  "));

// 日期跨度
const days = [...new Set(ids.flatMap(k => H[k].map(p => R.dateIso(p[0]))))].sort();
console.log(`日期跨度：${days.length} 个采集日　${days[0]} → ${days[days.length - 1]}`);
console.log("全部日期：" + days.join(", "));

// 今日
/* 必须用本地日期：北京时间 00:36 时 toISOString() 还是 UTC 前一天，会把"今日"算错一天 */
const today = new Date().toLocaleDateString("sv-SE");
const gotToday = ids.filter(k => H[k].some(p => R.dateIso(p[0]) === today));
console.log(`\n今日（${today}）有点的卡：${gotToday.length} 张${gotToday.length ? " → " + gotToday.join(", ") : ""}`);

// 假涨跌检查
const changed = ids.filter(k => new Set(H[k].map(p => p[1])).size > 1);
console.log(`价格曾变化的卡：${changed.length} 张${changed.length ? " → " + changed.slice(0, 5).join(", ") : "（全持平）"}`);

// 阈值统计
const canSpark = ids.filter(k => H[k].length >= SPARK_MIN).length;
const canTrend = ids.filter(k => H[k].length >= TREND_MIN).length;
console.log(`\n可画 spark（≥${SPARK_MIN}点）：${canSpark} 款`);
console.log(`可看趋势（≥${TREND_MIN}点）：${canTrend} 款`);

// 距趋势还差多少天（按每天 1 点）
const need = ids.filter(k => H[k].length < TREND_MIN).map(k => TREND_MIN - H[k].length);
if (need.length) {
  console.log(`最快的一款还需 ${Math.min(...need)} 天，最慢的还需 ${Math.max(...need)} 天（前提：每日采集不断）`);
}

// 只有 1 点、永远画不出线的款
const single = ids.filter(k => H[k].length === 1);
if (single.length) console.log(`\n⚠ 仅 1 点的卡（${single.length}）：${single.join(", ")}`);
