#!/usr/bin/env node
/* baseline.js —— 基线快照与对比
 *
 * 为什么存在：2026-12-15 为了确认"1280px 的 8 张溢出是不是本轮引入的"，
 * 我用 git show 回退 history.js 又跑了 3 分钟 check.js。有基线就只要 2 秒。
 *
 * 用法：
 *   node _batch1/baseline.js --save      采集当前状态写入 baseline.json
 *   node _batch1/baseline.js --compare   与 baseline.json 对比，输出差异
 *
 * 退出码：compare 有"新增"类差异时返回 1（可接 CI）；--save 恒 0
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");
const { pathToFileURL } = require("url");
const { openPage, shutdown } = require("./pw.js");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(__dirname, "baseline.json");
const HTML = pathToFileURL(path.join(ROOT, "champagne-price-compare.html")).href;
const WIDTHS = [390, 720, 1080, 1280];

function loadCtx(file, expr, global) {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), "utf8") + `;globalThis.${global}=${expr};`, ctx);
  return ctx[global];
}

async function collect() {
  const D = loadCtx("data.js", "D", "__D");
  const H = loadCtx("history.js", "H", "__H");

  // 四档溢出
  const s = await openPage(HTML, { waitMs: 1800 });
  const overflow = {};
  for (const w of WIDTHS) {
    await s.resize(w, 900);
    await new Promise(r => setTimeout(r, 400));
    overflow[w] = await s.ev(`[...document.querySelectorAll(".card")].filter(c=>c.scrollWidth>c.clientWidth+1).length`);
  }
  await s.close();
  await shutdown();

  // 对比度失败数（读 check.js --audit 的产物；没有就记 null）
  let contrastFails = null;
  const ap = path.join(ROOT, "audit", "audit-latest.json");
  if (fs.existsSync(ap)) {
    try { contrastFails = (JSON.parse(fs.readFileSync(ap, "utf8")).fails || []).length; } catch (e) {}
  }

  // 静态测试
  const t = spawnSync("node", ["check_all.js", "--quick"], { cwd: ROOT, encoding: "utf8" });
  const m = (t.stdout || "").match(/通过 (\d+)/);
  const tests = { ok: t.status === 0, passed: m ? parseInt(m[1], 10) : null };

  // git commit
  const g = spawnSync("git", ["rev-parse", "--short", "HEAD"], { cwd: ROOT, encoding: "utf8" });

  return {
    ts: new Date().toLocaleString("sv-SE"),
    commit: (g.stdout || "").trim(),
    cards: D.length,
    historyCovered: Object.keys(H).length,
    dataPoints: Object.values(H).reduce((n, v) => n + v.length, 0),
    overflow,
    contrastFails,
    tests,
  };
}

function compare(a, b) {
  const rows = [];
  const add = (k, av, bv) => {
    if (av === bv) return rows.push([k, av, bv, "不变"]);
    rows.push([k, av, bv, "变化"]);
  };
  add("卡片数", a.cards, b.cards);
  add("历史覆盖", a.historyCovered, b.historyCovered);
  add("数据点", a.dataPoints, b.dataPoints);
  WIDTHS.forEach(w => add(`溢出 ${w}px`, a.overflow[w], b.overflow[w]));
  add("对比度失败", a.contrastFails, b.contrastFails);
  add("静态测试通过", a.tests.passed, b.tests.passed);

  let regress = 0;
  console.log(`\n基线：${a.ts} (${a.commit})  →  当前：${b.ts} (${b.commit})\n`);
  console.log("  项目            基线      当前      判断");
  console.log("  " + "-".repeat(46));
  for (const [k, av, bv, st] of rows) {
    const tag = st === "不变" ? "" : (typeof av === "number" && typeof bv === "number" && bv > av ? " ⚠ 变差" : " ✦ 改善");
    if (st !== "不变" && typeof av === "number" && typeof bv === "number" && bv > av) regress++;
    console.log(`  ${String(k).padEnd(12, "　")}  ${String(av).padEnd(8)}  ${String(bv).padEnd(8)}  ${st}${tag}`);
  }
  const changed = rows.filter(r => r[3] === "变化").length;
  console.log("\n" + (changed ? `${changed} 项有变化，其中 ${regress} 项变差` : "无变化"));
  return regress;
}

(async () => {
  const cur = await collect();
  if (process.argv.includes("--save")) {
    fs.writeFileSync(OUT, JSON.stringify(cur, null, 1), "utf8");
    console.log(`已保存基线 → ${path.relative(ROOT, OUT)}`);
    console.log(JSON.stringify(cur, null, 1));
    return;
  }
  if (process.argv.includes("--compare")) {
    if (!fs.existsSync(OUT)) {
      console.error("没有基线，请先跑 --save");
      process.exit(2);
    }
    const bad = compare(JSON.parse(fs.readFileSync(OUT, "utf8")), cur);
    process.exit(bad ? 1 : 0);
  }
  console.log(JSON.stringify(cur, null, 1));
})().catch(e => {
  console.error("FATAL", e.message);
  process.exit(1);
});
