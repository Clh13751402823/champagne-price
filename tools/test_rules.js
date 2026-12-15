#!/usr/bin/env node
/* test_rules.js —— 断言 rules.js 与 rules.py 对同一批用例结论完全一致
 *
 * 为什么必须有它（香槟项目的三次事故）：
 *   ① 用错字段查图片（x.img vs x.image）→ 误判"全部无图"
 *   ② 只看 variants[0] 不看 available → 误判"3 个可新增映射"（实际全无货）
 *   ③ 用宽松的目录页口径统计 → 采集器实际只认一半
 *   共同点：判断散落在多个脚本里，各写各的，没人发现分歧。
 *
 * 用法：node tools/test_rules.js
 * 退出码：0 全一致 / 1 有分歧
 */
const path = require("path");
const { spawnSync } = require("child_process");
const R = require("./rules.js");

const PY = process.env.PY || "python";

/* 用例：覆盖 accept / reject / 都没命中 / 边界价差 / 风险词 / 日期序数 */
const CASES = {
  single: [
    "某酒 750ml",
    "某酒 75cl",
    "某酒 1*75",
    "某酒 1.5L",
    "某酒 magnum",
    "某酒 3L",
    "某酒 半瓶",
    "某酒（无规格）",
  ],
  price: [
    [100, 100],
    [102, 100],
    [103, 100],
    [110, 100],
    [100, 0],      // 除零
  ],
  risk: [
    "整箱折算",
    "双支装",
    "年份未锁定",
    "首付款 ¥326",       // 正常预售，不算风险
    "2026-12-13 实测",   // 正常备注
  ],
  ord: ["2026-12-12", "2000-01-01", "2026-12-15", "bad-date"],
};

function nodeSide() {
  return {
    single: Object.fromEntries(CASES.single.map(t => [t, R.isSingleUnit(t)])),
    price: CASES.price.map(([a, b]) => R.priceOk(a, b)),
    risk: Object.fromEntries(CASES.risk.map(t => [t, R.hasRisk(t)])),
    ord: Object.fromEntries(CASES.ord.map(d => [d, R.isoToDateOrdinal(d)])),
  };
}

function pySide() {
  const r = spawnSync(PY, [path.join(__dirname, "rules.py"), "--cases", JSON.stringify(CASES)], {
    encoding: "utf8",
  });
  if (r.status !== 0) {
    throw new Error("python 调用失败：" + (r.stderr || r.stdout || "").slice(0, 300));
  }
  return JSON.parse(r.stdout);
}

const norm = v => JSON.parse(JSON.stringify(v));   // 抹平 null/undefined 差异

let pass = 0, fail = 0;
function cmp(label, a, b) {
  const ok = JSON.stringify(norm(a)) === JSON.stringify(norm(b));
  if (ok) { pass++; console.log(`  ✓ ${label}`); }
  else { fail++; console.log(`  ✗ ${label}\n      node: ${JSON.stringify(a)}\n      py  : ${JSON.stringify(b)}`); }
}

try {
  const n = nodeSide(), p = pySide();
  console.log(`\nrules 文件：${R.load().file}`);
  console.log(`用例：single ${CASES.single.length} / price ${CASES.price.length} / risk ${CASES.risk.length} / ord ${CASES.ord.length}\n`);

  cmp("single 规格判断", n.single, p.single);
  cmp("price 价差容差", n.price, p.price);
  cmp("risk 风险词", n.risk, p.risk);
  cmp("ord 日期序数", n.ord, p.ord);

  // 自检（两边各自跑）
  const sc = R.selfCheck();
  if (sc.ok) { pass++; console.log("  ✓ selfCheck（node）"); }
  else { fail++; console.log("  ✗ selfCheck（node）: " + sc.errors.join("; ")); }

  const pyChk = spawnSync(PY, [path.join(__dirname, "rules.py")], { encoding: "utf8" });
  if (pyChk.status === 0 && /自检通过/.test(pyChk.stdout)) { pass++; console.log("  ✓ selfCheck（python）"); }
  else { fail++; console.log("  ✗ selfCheck（python）: " + (pyChk.stdout || pyChk.stderr).slice(0, 200)); }

  console.log(`\n${fail === 0 ? "✓ 全部一致" : "✗ 有分歧"}：通过 ${pass} / 失败 ${fail}\n`);
  process.exit(fail === 0 ? 0 : 1);
} catch (e) {
  console.error("FATAL:", e.message);
  process.exit(1);
}
