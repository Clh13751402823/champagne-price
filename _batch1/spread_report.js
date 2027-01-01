#!/usr/bin/env node
/**
 * spread_report.js —— §8.17「跨店价差 shopSpread」快照数字的现算脚本
 *
 * 起因（2027-01-01）：SOP §8.17 写着「41/107（A 11 / B1 5 / B2 10 / C 15）」
 * 「中位约 30%」「18 张 ≥20%」「剩下 66 张里 37 张只有 1 条香港报价」——
 * 全是某一次跑出来的快照值，改了没人报错。本脚本把这些数字变成**可复算**：
 * 真值直接从 data.js + app.js 现读，算法与页面完全同源（不重写一套）。
 *
 * 用法：
 *   node _batch1/spread_report.js            # 人类可读
 *   node _batch1/spread_report.js --machine  # 机器可读（check_sop.py 用）
 *
 * 同源做法：从 assets/app.js 里**切片**取出价差那一段纯函数
 * （SIZE_RULES … _shopSpread，中间不碰 DOM），放进沙箱 eval。
 * 锚点（"const SIZE_RULES" / "/* 卡面一行：同款跨店价差"）变了会直接报错退出，
 * 不会静默算出一个错数字。
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");

const A_ANCHOR = "const SIZE_RULES";
const B_ANCHOR = "/* 卡面一行：同款跨店价差";
const appSrc = fs.readFileSync(path.join(ROOT, "assets", "app.js"), "utf8");
const a = appSrc.indexOf(A_ANCHOR), b = appSrc.indexOf(B_ANCHOR);
if (a < 0 || b < 0 || b <= a) {
  console.error("✗ 无法从 assets/app.js 提取价差函数（锚点变了：const SIZE_RULES / /* 卡面一行：同款跨店价差）");
  process.exit(2);
}
const box = {};
try {
  vm.runInNewContext(
    appSrc.slice(a, b) + "\n;globalThis.__x = { shopSpread, offerSize, isMultiPack, priceOf };",
    box, { filename: "app.js#spread" });
} catch (e) {
  console.error("✗ 切片 eval 失败: " + e.message);
  process.exit(2);
}
const X = box.__x;

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8") + ";globalThis.__D = D;", ctx);
const D = ctx.__D;

const hkPriced = D.filter(x => x.hk && x.hk.p > 0);
const spread = [], single = [];
for (const x of hkPriced) {
  if (X.shopSpread(x)) { spread.push(x); continue; }
  // 与 app.js singleSourceLine() 同口径：去重后的渠道数 <= 1 才算「只有 1 家」
  const ch = new Set();
  for (const o of (x.hk_offers || [])) {
    if (X.offerSize(o) !== 750 || X.isMultiPack(o)) continue;
    if (!o.p || X.priceOf(o) <= 0) continue;
    if (/下架|无货|售罄|缺货|已售|Sold/i.test(String(o.stock || "") + String(o.p || ""))) continue;
    ch.add(String(o.ch || "").replace("（price.com.hk）", ""));
  }
  ch.add(String((x.hk && x.hk.m) || "").replace("（price.com.hk）", ""));
  ch.delete("");
  if (ch.size <= 1) single.push(x);
}

const pcts = spread.map(x => X.shopSpread(x).pct).sort((m, n) => m - n);
const med = pcts.length ? pcts[Math.floor(pcts.length / 2)] : 0;
const ge20 = pcts.filter(p => p >= 20).length;
const byGroup = {};
for (const g of ["A", "B1", "B2", "C"]) byGroup[g] = spread.filter(x => x.group === g).length;

const out = {
  total: D.length,
  hkPriced: hkPriced.length,
  spread: spread.length,
  medianPct: Math.round(med),
  ge20,
  noSpread: hkPriced.length - spread.length,
  singleSource: single.length,
  byGroup: ["A", "B1", "B2", "C"].map(g => g + "-" + byGroup[g]).join("/")
};

if (process.argv.includes("--machine")) {
  process.stdout.write([out.hkPriced, out.spread, out.medianPct, out.ge20,
    out.noSpread, out.singleSource, out.byGroup].join("|") + "\n");
} else {
  console.log("跨店价差快照（data.js 现算，口径同 assets/app.js shopSpread）");
  console.log("  总卡数        " + out.total);
  console.log("  有香港主价    " + out.hkPriced);
  console.log("  可算价差      " + out.spread + "  （" + out.byGroup + "）");
  console.log("  中位价差      " + out.medianPct + "%");
  console.log("  ≥20%          " + out.ge20 + " 张");
  console.log("  算不出价差    " + out.noSpread + " 张（其中只有 1 家渠道 " + out.singleSource + " 张）");
}
