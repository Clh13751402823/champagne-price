#!/usr/bin/env node
/* diag_overflow.js —— 元素级横向溢出诊断（四档断点）
 *
 * 为什么存在：2026-12-15 修 1280px 溢出时，check.js 只报"8 张卡溢出"，
 * 具体是哪个元素、超多少，全靠临时 node -e 手写。这个脚本把它固化。
 *
 * 用法：
 *   node _batch1/diag_overflow.js            默认四档 390/720/1080/1280
 *   node _batch1/diag_overflow.js 1280       只看一档
 *
 * 退出码：0 = 无溢出（正常）；1 = 存在溢出（CI 可用）
 */
const path = require("path");
const { pathToFileURL } = require("url");
const { openPage, shutdown } = require("./pw.js");

const ROOT = process.env.ROOT_DIR || process.cwd();   /* 在哪个目录跑就测哪个 */
const PAGE = process.env.PAGE || "index.html";
const HTML = pathToFileURL(path.join(ROOT, PAGE)).href;
const WIDTHS = process.argv[2] ? [parseInt(process.argv[2], 10)] : [390, 720, 1080, 1280];

const FIND = `(() => {
  const out = [];
  for (const c of document.querySelectorAll(".card")) {
    if (c.scrollWidth <= c.clientWidth + 1) continue;
    const cr = c.getBoundingClientRect();
    const bad = [...c.querySelectorAll("*")]
      .filter(e => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.right > cr.right + 1;
      })
      .map(e => ({
        tag: e.tagName.toLowerCase() + "." + String(e.className || "").split(" ").filter(Boolean).slice(0, 2).join("."),
        w: Math.round(e.getBoundingClientRect().width),
        over: Math.round(e.getBoundingClientRect().right - cr.right),
        txt: (e.textContent || "").trim().slice(0, 18)
      }))
      .sort((a, b) => b.over - a.over)
      .slice(0, 3);
    out.push({ id: c.dataset.id, over: c.scrollWidth - c.clientWidth, cw: c.clientWidth, bad });
  }
  return out;
})()`;

(async () => {
  const s = await openPage(HTML, { waitMs: 2000 });
  let total = 0;
  for (const w of WIDTHS) {
    await s.resize(w, 900);
    await new Promise(r => setTimeout(r, 450));
    const rows = await s.ev(FIND);
    total += rows.length;
    console.log(`\n【${w}px】溢出 ${rows.length} 张`);
    for (const r of rows) {
      console.log(`  ${r.id}  超 ${r.over}px（clientWidth ${r.cw}）`);
      for (const b of r.bad) {
        console.log(`     ↳ ${b.tag}  w=${b.w}  超出右边界 ${b.over}px  "${b.txt}"`);
      }
    }
  }
  await s.close();
  await shutdown();
  console.log(total ? `\n❌ 合计 ${total} 张溢出` : `\n✅ 四档均无卡片级横向溢出`);
  process.exit(total ? 1 : 0);
})().catch(e => {
  console.error("FATAL", e.message);
  process.exit(1);
});
