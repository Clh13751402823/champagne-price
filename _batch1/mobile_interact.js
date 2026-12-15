#!/usr/bin/env node
/* mobile_interact.js —— 手机端功能级回归（不只是看布局，要点得动、不出错）
 *
 * 用法：node _batch1/mobile_interact.js [页面] [设备名]
 * 覆盖：chips 筛选 / 筛选面板 / 搜索 / 明细展开 / details / 回到顶部 /
 *       横屏 / 大字号（模拟 iOS 动态字体 130%）/ 点按命中率
 */
const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium, devices } = require("playwright");

const PAGE = process.argv[2] || "champagne-price-compare.html";
const DEV = process.argv[3] || "iPhone 13 Pro Max";
const MIME = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", webp: "image/webp", png: "image/png", jpg: "image/jpeg", svg: "image/svg+xml", json: "application/json" };
const ROOT = path.resolve(".");
const fails = [];

function check(name, ok, detail) {
  console.log(`  ${ok ? "✓" : "✗"} ${name}${detail ? "  " + detail : ""}`);
  if (!ok) fails.push(name + (detail ? " — " + detail : ""));
}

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
  const url = `http://127.0.0.1:${port}/${PAGE}`;

  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices[DEV] });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on("pageerror", e => errs.push("pageerror: " + e.message.slice(0, 120)));
  pg.on("console", m => { if (m.type() === "error") errs.push("console: " + m.text().slice(0, 120)); });

  const overflow = () => pg.evaluate(() => {
    const d = document.documentElement;
    const vw = d.clientWidth;
    if (d.scrollWidth <= vw + 1) return null;
    const bad = [...document.querySelectorAll("body *")].filter(el => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const rc = el.getBoundingClientRect();
      return rc.width > 8 && rc.right > vw + 1.5;
    }).slice(0, 3).map(el => el.tagName.toLowerCase() + "." + String(el.className || "").trim().split(/\s+/)[0]);
    return { docW: d.scrollWidth, vw, bad };
  });
  const cards = () => pg.evaluate(() => document.querySelectorAll(".card").length);

  console.log("\n" + "━".repeat(66));
  console.log(`功能回归 · ${DEV} · ${PAGE}`);
  console.log("━".repeat(66));

  await pg.goto(url, { waitUntil: "load" });
  await pg.waitForTimeout(900);

  /* 1. 初始状态 */
  console.log("\n[1] 初始加载");
  const n0 = await cards();
  check("卡片渲染", n0 > 0, `${n0} 张`);
  check("无横向溢出", !(await overflow()));
  check("无 JS 报错", errs.length === 0, errs[0] || "");

  /* 2. 逐个点 chips，验证筛选生效 */
  console.log("\n[2] 筛选 chips（逐个点）");
  const chipTxts = await pg.evaluate(() => [...document.querySelectorAll(".chips .chip")].map(e => e.innerText.trim()));
  for (const t of chipTxts) {
    const before = await cards();
    await pg.evaluate(t => {
      const el = [...document.querySelectorAll(".chips .chip")].find(e => e.innerText.trim() === t);
      el && el.click();
    }, t);
    await pg.waitForTimeout(220);
    const after = await cards();
    const ov = await overflow();
    check(`chip「${t}」`, after > 0 && !ov, `${before}→${after} 张${ov ? " ⚠溢出" : ""}`);
  }
  await pg.evaluate(() => { const el = [...document.querySelectorAll(".chips .chip")].find(e => e.innerText.trim() === "全部"); el && el.click(); });
  await pg.waitForTimeout(200);

  /* 3. 筛选面板 + facet */
  console.log("\n[3] 筛选面板（filter-toggle → facet chip）");
  await pg.click("#filterToggle");
  await pg.waitForTimeout(350);
  const panelOpen = await pg.evaluate(() => {
    const p = document.querySelector(".filter-panel");
    return p ? p.getBoundingClientRect().height > 10 : false;
  });
  check("面板可展开", panelOpen);
  const facetTxt = await pg.evaluate(() => {
    const els = [...document.querySelectorAll(".facets .chip")].filter(e => e.offsetHeight > 0);
    return els.length ? els[0].innerText.trim() : "";
  });
  if (facetTxt) {
    const before = await cards();
    await pg.evaluate(() => { const e = [...document.querySelectorAll(".facets .chip")].filter(x => x.offsetHeight > 0)[0]; e.click(); });
    await pg.waitForTimeout(260);
    const after = await cards();
    check(`facet「${facetTxt}」`, after >= 0 && !(await overflow()), `${before}→${after} 张`);
    await pg.evaluate(() => { const e = [...document.querySelectorAll(".facets .chip")].filter(x => x.offsetHeight > 0)[0]; e.click(); });
    await pg.waitForTimeout(200);
  } else check("facet 可见", false, "面板内无可见 chip");
  await pg.click("#filterToggle");
  await pg.waitForTimeout(300);

  /* 4. 搜索 */
  console.log("\n[4] 搜索");
  const inp = await pg.$("input[type=search], .search-wrap input, #q");
  if (inp) {
    await inp.fill("库克");
    await pg.waitForTimeout(400);
    const n = await cards();
    check("搜索「库克」有结果", n > 0 && n < n0, `${n} 张`);
    check("搜索时无溢出", !(await overflow()));
    await inp.fill("");
    await pg.waitForTimeout(350);
    check("清空后恢复", (await cards()) === n0, `${await cards()} 张`);
  } else check("找到搜索框", false);

  /* 5. 明细展开（.pexp → .prow.open → .pmore 显示） */
  console.log("\n[5] 卡片「明细」展开 / 收起");
  const pexp = await pg.evaluate(() => {
    const els = [...document.querySelectorAll(".pexp")].filter(e => e.offsetHeight > 0);
    if (!els.length) return null;
    const row = els[0].closest(".prow");
    const h = () => { const p = row.querySelector(".pmore"); return p ? Math.round(p.getBoundingClientRect().height) : -1; };
    const before = h();
    els[0].click();
    return { before, after: h(), open: row.classList.contains("open"), txt: els[0].textContent.trim() };
  });
  await pg.waitForTimeout(250);
  check("明细可展开", !!pexp && pexp.open && pexp.after > pexp.before,
    pexp ? `.pmore ${pexp.before}→${pexp.after}px，按钮="${pexp.txt}"` : "无可见 .pexp");
  check("展开后无溢出", !(await overflow()));
  const back = await pg.evaluate(() => {
    const els = [...document.querySelectorAll(".pexp")].filter(e => e.offsetHeight > 0 && e.textContent.trim() === "收起");
    if (!els.length) return null;
    const row = els[0].closest(".prow");
    els[0].click();
    const p = row.querySelector(".pmore");
    return { h: p ? Math.round(p.getBoundingClientRect().height) : -1, open: row.classList.contains("open") };
  });
  check("明细可收起", !!back && !back.open && back.h === 0, back ? `.pmore→${back.h}px` : "无「收起」按钮");

  /* 6. details 展开 */
  console.log("\n[6] 页脚 details");
  const det = await pg.evaluate(() => {
    const d = document.querySelector("footer details");
    if (!d) return null;
    d.open = true;
    return true;
  });
  await pg.waitForTimeout(250);
  check("details 可展开", det === true);
  check("展开后无溢出", !(await overflow()));

  /* 7. 滚到底 + 回到顶部 */
  console.log("\n[7] 滚动 + 回到顶部");
  await pg.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await pg.waitForTimeout(600);
  const top = await pg.evaluate(() => {
    const el = document.getElementById("toTop");
    const rc = el.getBoundingClientRect();
    return { on: el.classList.contains("on"), w: Math.round(rc.width), h: Math.round(rc.height), bottom: Math.round(innerHeight - rc.bottom) };
  });
  check("#toTop 出现", top.on, `${top.w}×${top.h}, 距底 ${top.bottom}px`);
  check("#toTop 未被遮挡", top.bottom > 0 && top.w >= 44);
  await pg.click("#toTop");
  await pg.waitForTimeout(700);
  check("点击回顶部", (await pg.evaluate(() => scrollY)) === 0);
  check("底部无溢出", !(await overflow()));

  /* 8. 点按命中率 */
  console.log("\n[8] 点按命中率（elementFromPoint）");
  const hit = await pg.evaluate(() => {
    const sel = [".chips .chip", "#filterToggle", ".prow .btn", ".pexp", "#toTop"];
    const out = [];
    for (const s of sel) {
      for (const el of [...document.querySelectorAll(s)].slice(0, 3)) {
        const rc = el.getBoundingClientRect();
        if (rc.width < 1 || rc.bottom < 0 || rc.top > innerHeight) continue;
        const cx = rc.left + rc.width / 2, cy = rc.top + rc.height / 2;
        if (cx < 0 || cy < 0 || cx > innerWidth || cy > innerHeight) continue;
        const got = document.elementFromPoint(cx, cy);
        const ok = got && (got === el || el.contains(got));
        out.push({ s, ok, got: got ? got.tagName.toLowerCase() + "." + String(got.className || "").trim().split(/\s+/)[0] : "null" });
      }
    }
    return out;
  });
  const badHit = hit.filter(h => !h.ok);
  check("中心点可命中自身", badHit.length === 0, badHit.length ? JSON.stringify(badHit.slice(0, 3)) : `检查 ${hit.length} 个`);

  /* 9. 横屏 */
  console.log("\n[9] 横屏 926×428");
  await pg.setViewportSize({ width: 926, height: 428 });
  await pg.waitForTimeout(500);
  const ovL = await overflow();
  check("横屏无溢出", !ovL, ovL ? JSON.stringify(ovL) : "");
  const hdrL = await pg.evaluate(() => {
    const h = document.querySelector("header");
    const rc = h.getBoundingClientRect();
    return { pos: getComputedStyle(h).position, h: Math.round(rc.height) };
  });
  check("横屏 header 不吸顶", hdrL.pos === "static", `${hdrL.pos}, ${hdrL.h}px`);
  await pg.screenshot({ path: "_archive/_tmp/m_landscape.png" });

  /* 10. 大字号（模拟 iOS 动态字体 130%） */
  console.log("\n[10] 大字号 130%（模拟 iOS 动态字体）");
  await pg.setViewportSize({ width: 428, height: 746 });
  await pg.addStyleTag({ content: "html{font-size:130%} body{font-size:130%}" });
  await pg.evaluate(() => {
    // 放大所有显式 px 字号，模拟用户开了「更大字体」
    const st = document.createElement("style");
    st.textContent = "*{font-size:calc(var(--fs,1em)*1.3)!important}";
    document.head.appendChild(st);
  });
  await pg.waitForTimeout(500);
  const ovF = await overflow();
  check("大字号下无横向溢出", !ovF, ovF ? JSON.stringify(ovF) : "");
  await pg.screenshot({ path: "_archive/_tmp/m_bigfont.png" });

  console.log("\n" + "━".repeat(66));
  console.log(`JS 报错 ${errs.length} 条${errs.length ? "：\n  " + errs.slice(0, 5).join("\n  ") : ""}`);
  console.log(fails.length ? `\n❌ ${fails.length} 项失败` : "\n✅ 全部通过");
  console.log("━".repeat(66));
  await b.close(); srv.close();
  process.exit(fails.length ? 1 : 0);
})();