#!/usr/bin/env node
/* check_all.js —— 一条命令跑完全部验证（替代每轮手动敲 6-8 条命令）
 *
 * 用法：
 *   node check_all.js            全量（含 Playwright 浏览器段，约 3-4 分钟）
 *   node check_all.js --quick    跳过浏览器（约 5 秒，只跑静态/数据层）
 *   node check_all.js --stop     遇首个失败即停（默认跑完全部再汇总）
 *
 * 退出码：0 全过；1 有失败。
 */
const { spawnSync } = require("child_process");
const path = require("path");

const ROOT = __dirname;
const PY = "C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python";
const QUICK = process.argv.includes("--quick");
const STOP = process.argv.includes("--stop");

const STEPS = [
  ["Agent 规则 lint", [PY, "_batch1/check_agents.py"], false],
  ["SOP 一致性", [PY, "_batch1/check_sop.py"], false],
  ["规则自审 meditate", [PY, "_batch1/meditate.py"], false],
  ["数据规则", ["node", "_validate.js"], false],
  ["结构 schema + 类型", [PY, "_batch1/check_schema.py"], false],
  ["审计快照对账", [PY, "_batch1/audit_agents.py", "--check"], false],
  ["主价来源", ["node", "_batch1/audit_price_source.js"], false],
  ["价格提取单测", [PY, "_batch1/test_price_pick.py"], false],
  ["富字段断言", ["node", "_batch1/test_enrich.js"], false],
  ["评分断言(Task7)", ["node", "_batch1/test_ratings.js"], false],
  ["评分断言(P2)", ["node", "_batch1/test_ratings2.js"], false],
  ["页面+四档断点", ["node", "check.js"], true],
  ["排序/筛选交互", ["node", "_batch1/test_sortfilter.js"], true],
  ["报价陈旧度", ["node", "_batch1/test_freshness.js"], true],
  ["工程工具自测", ["node", "_batch1/test_tools.js"], true],
  ["每日自动提交回归", [PY, "_batch1/test_daily_deploy.py"], false],
  ["日报降噪回归", [PY, "_batch1/test_daily_report.py"], false],
];

const results = [];
let failed = 0;

for (const [name, cmd, needsBrowser] of STEPS) {
  if (QUICK && needsBrowser) {
    results.push({ name, status: "skip" });
    continue;
  }
  const t0 = Date.now();
  const r = spawnSync(cmd[0], cmd.slice(1), { cwd: ROOT, encoding: "utf8" });
  const sec = ((Date.now() - t0) / 1000).toFixed(1);
  const ok = r.status === 0;
  // 关键行：优先抓"通过 N / 失败 M"或"OK:"
  const out = (r.stdout || "") + (r.stderr || "");
  const line = out.split("\n").reverse().find(l => /通过 \d+|失败 \d+|^OK|OK \d+ items|通过 \d+ \/ 失败/.test(l)) || "";
  results.push({ name, status: ok ? "pass" : "fail", sec, detail: line.trim().slice(0, 70) });
  if (!ok) failed++;
  if (!ok && STOP) break;
}

console.log("\n" + "=".repeat(62));
for (const r of results) {
  const icon = r.status === "pass" ? "✓" : r.status === "fail" ? "✗" : "·";
  const tail = r.status === "skip" ? "（--quick 跳过）" : `${r.sec}s  ${r.detail}`;
  console.log(`  ${icon} ${r.name.padEnd(16, "　")} ${tail}`);
}
console.log("=".repeat(62));
console.log(failed ? `\n❌ ${failed} 项失败` : `\n✅ 全部通过${QUICK ? "（--quick，浏览器段已跳过）" : ""}`);
process.exit(failed ? 1 : 0);
