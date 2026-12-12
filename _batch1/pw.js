// Playwright 独立 Chromium 运行器（替代手动启动 Edge 9222 CDP）
// 接口对齐 cdp.js：openPage(url,{waitMs}) -> {page, ev, close, errors, sleep}
const { chromium } = require("playwright");
const sleep = ms => new Promise(r => setTimeout(r, ms));

let _browser = null;

async function openPage(url, { waitMs = 2500 } = {}) {
  if (!_browser) _browser = await chromium.launch({ headless: true });
  const context = await _browser.newContext({ viewport: null });
  const page = await context.newPage();
  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", e => errors.push("EXCEPTION: " + (e && e.message || String(e))));
  await page.goto(url, { waitUntil: "load" });
  if (waitMs) await sleep(waitMs);
  const ev = async expr => page.evaluate(expr);
  const resize = async (width, height) => page.setViewportSize({ width, height });
  const close = async () => { await context.close(); };
  return { page, ev, close, errors, sleep, resize };
}

async function shutdown() {
  if (_browser) { await _browser.close(); _browser = null; }
}

module.exports = { openPage, sleep, shutdown };
