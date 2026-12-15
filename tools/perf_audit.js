#!/usr/bin/env node
/* perf_audit.js —— 首屏性能体检（Playwright + Performance API）
 *
 * 为什么不用 chrome-devtools MCP：MCP 工具要重启会话才加载。
 * LCP/CLS 都是浏览器原生 PerformanceObserver 指标，用 Playwright 测数据等价。
 *
 * 用法：node _batch1/perf_audit.js [宽度]
 * 输出：FCP / LCP / CLS / TBT 近似 / DOM 与 load 时间 / 资源统计 / 最大资源 TOP5
 */
const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium } = require("playwright");

const MIME = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css",
  webp: "image/webp", png: "image/png", jpg: "image/jpeg", svg: "image/svg+xml", json: "application/json" };

/* file:// 下 Chrome 不记录 resource timing（实测 0 个资源），必须走 http */
function serve(root) {
  const srv = http.createServer((req, res) => {
    let p = path.join(root, decodeURIComponent(req.url.split("?")[0]));
    if (p.endsWith(path.sep) || p.endsWith("/")) p = path.join(p, PAGE);
    fs.readFile(p, (e, d) => {
      if (e) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { "Content-Type": MIME[path.extname(p).slice(1)] || "application/octet-stream" });
      res.end(d);
    });
  });
  return new Promise(r => srv.listen(0, "127.0.0.1", () => r({ srv, port: srv.address().port })));
}

const ROOT = process.env.ROOT_DIR || process.cwd();   /* 在哪个目录跑就测哪个 */
const PAGE = process.argv[3] || process.env.PAGE || "index.html";

const W = parseInt(process.argv[2] || "1280", 10);

/* 在页面任何脚本之前注入 observer —— LCP/CLS 只能在加载过程中累积 */
const INIT = `
window.__perf = { lcp: 0, cls: 0, shifts: [] };
try {
  new PerformanceObserver(l => {
    const e = l.getEntries();
    window.__perf.lcp = e[e.length - 1].startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
} catch (e) {}
try {
  new PerformanceObserver(l => {
    for (const e of l.getEntries()) {
      if (!e.hadRecentInput) { window.__perf.cls += e.value; window.__perf.shifts.push(+e.value.toFixed(4)); }
    }
  }).observe({ type: "layout-shift", buffered: true });
} catch (e) {}
`;

(async () => {
  const { srv, port } = await serve(ROOT);
  const URL = `http://127.0.0.1:${port}/${PAGE}`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(INIT);

  const t0 = Date.now();
  await page.goto(URL, { waitUntil: "load" });
  const loadMs = Date.now() - t0;
  // 等 LCP 稳定（首屏渲染 + 图片解码）
  await page.waitForTimeout(3500);

  const r = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0] || {};
    const paint = performance.getEntriesByType("paint") || [];
    const fcp = (paint.find(p => p.name === "first-contentful-paint") || {}).startTime || 0;
    const res = performance.getEntriesByType("resource") || [];
    const imgs = res.filter(x => /\.(webp|png|jpe?g|svg)$/i.test(x.name));
    const bytes = res.reduce((n, x) => n + (x.transferSize || 0), 0);
    const top = res
      .map(x => ({ name: x.name.split("/").pop().slice(0, 34), ms: Math.round(x.duration), kb: Math.round((x.transferSize || 0) / 1024) }))
      .sort((a, b) => b.ms - a.ms)
      .slice(0, 5);
    return {
      fcp: Math.round(fcp),
      lcp: Math.round(window.__perf.lcp || 0),
      cls: +window.__perf.cls.toFixed(3),
      shifts: window.__perf.shifts.length,
      dcl: Math.round(nav.domContentLoadedEventEnd || 0),
      load: Math.round(nav.loadEventEnd || 0),
      resources: res.length,
      images: imgs.length,
      bytesKB: Math.round(bytes / 1024),
      top,
    };
  });

  const rate = (v, good, poor) => (v <= good ? "✓ 好" : v <= poor ? "△ 待改进" : "✗ 差");
  console.log(`\n首屏性能 @ ${W}px（本地 http，无网络延迟）\n`);
  console.log(`  FCP  首次内容绘制   ${String(r.fcp).padStart(5)} ms   ${rate(r.fcp, 1800, 3000)}   （Google: 好 ≤1.8s）`);
  console.log(`  LCP  最大内容绘制   ${String(r.lcp).padStart(5)} ms   ${rate(r.lcp, 2500, 4000)}   （Google: 好 ≤2.5s）`);
  console.log(`  CLS  布局偏移       ${String(r.cls).padStart(5)}      ${rate(r.cls, 0.1, 0.25)}   （Google: 好 ≤0.1）`);
  console.log(`  DCL  DOM 就绪       ${String(r.dcl).padStart(5)} ms`);
  console.log(`  LOAD 全部加载       ${String(r.load).padStart(5)} ms   （脚本计时 ${loadMs} ms）`);
  console.log(`\n  资源 ${r.resources} 个 / 其中图片 ${r.images} 张 / 传输 ${r.bytesKB} KB`);
  console.log(`  布局偏移次数 ${r.shifts}\n`);
  console.log("  最慢资源 TOP5：");
  for (const t of r.top) console.log(`    ${String(t.ms).padStart(5)}ms  ${String(t.kb).padStart(5)}KB  ${t.name}`);

  const bad = [];
  if (r.lcp > 2500) bad.push("LCP 超 2.5s");
  if (r.cls > 0.1) bad.push("CLS 超 0.1");
  if (r.fcp > 1800) bad.push("FCP 超 1.8s");
  console.log(bad.length ? `\n⚠ 未达标：${bad.join("、")}` : "\n✅ 三项 Core Web Vitals 全部达标");

  await browser.close();
  srv.close();
})().catch(e => {
  console.error("FATAL", e.message);
  process.exit(1);
});
