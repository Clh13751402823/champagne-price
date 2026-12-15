#!/usr/bin/env node
/* test_tools.js —— 工具脚本自测（防"工具本身没人验"）
 *
 * 断言四件事：
 *   1. rules.py 与 rules.js 对同一批 title/价格返回相同结论（防口径漂移）
 *   2. diag_history.js 锚点自检通过、退出码 0
 *   3. diag_overflow.js 四档无溢出、退出码 0
 *   4. 跑完所有工具后 data.js / enrich.js / history.js 的 md5 不变（工具只读）
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const PY = "C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python";
const md5 = f => crypto.createHash("md5").update(fs.readFileSync(path.join(ROOT, f))).digest("hex");

let pass = 0, fail = 0;
const QUICK = process.argv.includes("--quick");   /* --quick: 跳过浏览器项，供 pre-commit 用 */
const t = (name, fn) => {
  try {
    if (fn() === "skip") { console.log("  · " + name + "（--quick 跳过）"); return; }
    pass++; console.log("  ✓ " + name); }
  catch (e) { fail++; console.log("  ✗ " + name + " — " + e.message); }
};

const WATCH = ["data.js", "enrich.js", "history.js"];
const before = Object.fromEntries(WATCH.map(f => [f, md5(f)]));

// 1) 两语言口径一致
t("rules.py 与 rules.js 结论一致", () => {
  const cases = [
    "Louis Roederer Cristal 2009 (1*75cl)",
    "Salon 1999 (1*M)",
    "Krug Grande Cuvee",
    "Dom Perignon P2 Plenitude Brut 2008 (1*75cl)",
    "Bollinger La Grande Annee 2014 - 750ml",
    "Philipponnat Clos des Goisses 2015 (1*1.5L)",
  ];
  const jsCode = `const R=require('./_batch1/rules.js');const cs=${JSON.stringify(cases)};console.log(JSON.stringify(cs.map(c=>R.isSingleBottle750(c))));`;
  const pyCode = `import sys;sys.path.insert(0,'_batch1');import rules,json;cs=${JSON.stringify(cases)};print(json.dumps([rules.is_single_bottle_750(c) for c in cs]))`;
  const js = spawnSync("node", ["-e", jsCode], { cwd: ROOT, encoding: "utf8" });
  const py = spawnSync(PY, ["-c", pyCode], { cwd: ROOT, encoding: "utf8" });
  if (js.status !== 0) throw new Error("node rules.js 失败：" + (js.stderr || "").slice(0, 80));
  if (py.status !== 0) throw new Error("python rules.py 失败：" + (py.stderr || "").slice(0, 80));
  const a = JSON.parse(js.stdout.trim());
  const b = JSON.parse(py.stdout.trim());
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(`两语言不一致\n  node: ${JSON.stringify(a)}\n  py:   ${JSON.stringify(b)}`);
  }
});

// 2) diag_history 锚点
t("diag_history 锚点自检通过", () => {
  const r = spawnSync("node", ["_batch1/diag_history.js"], { cwd: ROOT, encoding: "utf8" });
  if (r.status !== 0) throw new Error("退出码 " + r.status + "：" + (r.stderr || "").slice(0, 80));
  if (!/序数锚点自检：✓/.test(r.stdout || "")) throw new Error("锚点自检未通过");
  if (!/覆盖：\d+ \/ \d+/.test(r.stdout || "")) throw new Error("输出缺少覆盖统计");
});

// 3) diag_overflow 四档
t("diag_overflow 四档无溢出", () => {
  if (QUICK) return "skip";
  const r = spawnSync("node", ["_batch1/diag_overflow.js"], { cwd: ROOT, encoding: "utf8", timeout: 180000 });
  if (r.status !== 0) throw new Error("退出码 " + r.status + "（存在溢出或启动失败）");
  const m = (r.stdout || "").match(/四档均无卡片级横向溢出/);
  if (!m) throw new Error("未输出「四档均无」");
});

// 4) 只读校验
t("工具运行后数据文件未被修改", () => {
  const diff = WATCH.filter(f => md5(f) !== before[f]);
  if (diff.length) throw new Error("被改动：" + diff.join(", "));
});

console.log(`\n通过 ${pass} / 失败 ${fail}`);
process.exit(fail ? 1 : 0);
