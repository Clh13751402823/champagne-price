#!/usr/bin/env node
/* mobile_audit.js —— 真机视口下的 UI 可用性量化审计
 *
 * 用法：node _batch1/mobile_audit.js [页面] [设备名]
 *   默认 champagne-price-compare.html / "iPhone 13 Pro Max"
 *
 * 量四类硬指标（都能客观判定，不靠感觉）：
 *   ① 横向溢出：scrollWidth > clientWidth，或元素右边界超出视口
 *   ② 字号过小：< 12px 的可见文本（iOS 最小可读约 12px，正文建议 ≥14）
 *   ③ 触控目标：可点元素任一边 < 44px（Apple HIG 建议 44×44）
 *   ④ 首屏遮挡：固定/吸顶元素是否压住正文
 */
const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium, devices } = require("playwright");

const PAGE = process.argv[2] || "champagne-price-compare.html";
const DEV = process.argv[3] || "iPhone 13 Pro Max";
const MIME = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", webp: "image/webp", png: "image/png", jpg: "image/jpeg", svg: "image/svg+xml", json: "application/json", woff2: "font/woff2" };
const ROOT = path.resolve(".");

(async () => {
  const srv = http.createServer((q, s) => {
    let p = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]));
    if (p.endsWith("/")) p = path.join(p, PAGE);
    fs.readFile(p, (e, d) => {
      if (e) { s.writeHead(404); s.end(); return; }
      s.writeHead(200, { "Content-Type": MIME[path.extname(p).slice(1)] || "application/octet-stream" });
      s.end(d);
    });
  });
  await new Promise(r => srv.listen(0, "127.0.0.1", r));
  const port = srv.address().port;

  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices[DEV] });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on("pageerror", e => errs.push(e.message.slice(0, 100)));
  await pg.goto(`http://127.0.0.1:${port}/${PAGE}`, { waitUntil: "load" });
  await pg.waitForTimeout(1200);

  const r = await pg.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = { vw, docW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth, over: [], smallTap: [], smallFont: [], fixed: [] };

    const vis = el => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return false;
      const rc = el.getBoundingClientRect();
      return rc.width > 0 && rc.height > 0;
    };
    const name = el => {
      const t = (el.innerText || el.getAttribute("aria-label") || el.title || "").trim().replace(/\s+/g, " ").slice(0, 26);
      return el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "") + (t ? ` "${t}"` : "");
    };

    /* ① 越界元素（只报真正超出右边界的，排除 body/html） */
    for (const el of document.querySelectorAll("body *")) {
      if (!vis(el)) continue;
      const rc = el.getBoundingClientRect();
      if (rc.right > vw + 1.5 && rc.width > 8) out.over.push({ el: name(el), right: Math.round(rc.right), w: Math.round(rc.width) });
    }
    /* ② 小字号（有直接文本节点的才报） */
    const seen = new Set();
    for (const el of document.querySelectorAll("body *")) {
      if (!vis(el)) continue;
      const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);
      if (!hasText) continue;
      const fs2 = parseFloat(getComputedStyle(el).fontSize);
      if (fs2 < 12) {
        const k = Math.round(fs2 * 10) + "|" + name(el);
        if (!seen.has(k)) { seen.add(k); out.smallFont.push({ el: name(el), fs: fs2 }); }
      }
    }
    /* ③ 触控目标 */
    const SEL = 'a,button,input,select,textarea,[role="button"],[onclick],summary';
    for (const el of document.querySelectorAll(SEL)) {
      if (!vis(el)) continue;
      const rc = el.getBoundingClientRect();
      if (rc.width < 44 || rc.height < 44) out.smallTap.push({ el: name(el), w: Math.round(rc.width), h: Math.round(rc.height) });
    }
    /* ④ 固定/吸顶元素 */
    for (const el of document.querySelectorAll("body *")) {
      if (!vis(el)) continue;
      const cs = getComputedStyle(el);
      if (cs.position === "fixed" || cs.position === "sticky") {
        const rc = el.getBoundingClientRect();
        out.fixed.push({ el: name(el), pos: cs.position, top: Math.round(rc.top), h: Math.round(rc.height) });
      }
    }
    return out;
  });

  const fmt = a => a.slice(0, 8).map(x => "     · " + JSON.stringify(x)).join("\n");
  console.log("\n" + "━".repeat(64));
  console.log(`移动端审计 · ${DEV}（${r.vw}px 宽）· ${PAGE}`);
  console.log("━".repeat(64));
  console.log(`① 横向溢出: ${r.docW > r.vw + 1 ? "❌ docW=" + r.docW + " > vw=" + r.vw : "✓ 无（docW=" + r.docW + "）"}｜越界元素 ${r.over.length} 个`);
  if (r.over.length) console.log(fmt(r.over));
  console.log(`\n② 字号 <12px: ${r.smallFont.length ? "⚠️ " + r.smallFont.length + " 处" : "✓ 无"}`);
  if (r.smallFont.length) console.log(fmt(r.smallFont));
  console.log(`\n③ 触控目标 <44px: ${r.smallTap.length ? "⚠️ " + r.smallTap.length + " 处" : "✓ 无"}`);
  if (r.smallTap.length) console.log(fmt(r.smallTap));
  console.log(`\n④ 固定/吸顶元素: ${r.fixed.length}`);
  if (r.fixed.length) console.log(fmt(r.fixed));
  console.log(`\nJS 报错: ${errs.length ? errs.join(" | ") : "无"}`);
  console.log("━".repeat(64));

  await pg.screenshot({ path: "_archive/_tmp/mobile_top.png", fullPage: false });
  await pg.screenshot({ path: "_archive/_tmp/mobile_full.png", fullPage: true });
  console.log("截图: _archive/_tmp/mobile_top.png（首屏）、mobile_full.png（整页）");
  await b.close(); srv.close();
})();