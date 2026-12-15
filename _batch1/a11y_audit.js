#!/usr/bin/env node
/* a11y_audit.js —— 按 WCAG 2.2 AA 清单做真跑（不是清单本身，是检查结果）
 *
 * 来源：~/.workbuddy/skills/accessibility/SKILL.md 的 Best Practices Checklist
 * 覆盖 SKILL.md 里列了但我们此前没测的项：
 *   ① 对比度 4.5:1（正文）/ 3:1（大字）
 *   ② 图片替代文本
 *   ③ 焦点可见性
 *   ④ 图标按钮可访问名称
 *   ⑤ aria-live 动态播报
 *   ⑥ 400% 缩放重排（等效 320px 宽）
 *   ⑦ 语义结构（lang/title/landmark/标题层级）
 *   ⑧ div-button 反模式
 *
 * 用法：node _batch1/a11y_audit.js [页面] [设备名]
 */
const path = require("path");
const http = require("http");
const fs = require("fs");
const { chromium, devices } = require("playwright");

const PAGE = process.argv[2] || "champagne-price-compare.html";
const DEV = process.argv[3] || "iPhone 13 Pro Max";
const MIME = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", webp: "image/webp", png: "image/png", jpg: "image/jpeg", svg: "image/svg+xml", json: "application/json" };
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
  const url = `http://127.0.0.1:${port}/${PAGE}`;

  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices[DEV] });
  const pg = await ctx.newPage();
  await pg.goto(url, { waitUntil: "load" });
  await pg.waitForTimeout(1000);

  const r = await pg.evaluate(() => {
    const out = {};

    /* ---------- 颜色工具 ---------- */
    const parse = c => {
      const m = String(c).match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const p = m[1].split(",").map(x => parseFloat(x));
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    };
    const blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
    const lum = c => {
      const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
    };
    const ratio = (a, b) => { const L1 = lum(a), L2 = lum(b); return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); };
    /* 逐层向上找有效背景（跳过透明） */
    const effBg = el => {
      let acc = null, cur = el;
      while (cur && cur.nodeType === 1) {
        const cs = getComputedStyle(cur);
        const c = parse(cs.backgroundColor);
        if (c && c.a > 0) { acc = acc ? blend(acc, c) : c; if (c.a >= 0.999) return acc; }
        cur = cur.parentElement;
      }
      return acc || { r: 18, g: 16, b: 14, a: 1 }; /* 兜底用 body 深底 */
    };
    const vis = el => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return false;
      const rc = el.getBoundingClientRect();
      return rc.width > 0 && rc.height > 0;
    };
    const name = el => el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "");

    /* ---------- ① 对比度 ---------- */
    const low = [];
    for (const el of document.querySelectorAll("body *")) {
      if (!vis(el)) continue;
      if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
      const cs = getComputedStyle(el);
      const fg = parse(cs.color); if (!fg) continue;
      const bg = effBg(el);
      const fgc = fg.a < 1 ? blend(fg, bg) : fg;
      const cr = ratio(fgc, bg);
      const fsz = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700;
      const large = fsz >= 24 || (fsz >= 18.66 && bold);
      const need = large ? 3 : 4.5;
      if (cr < need) low.push({ el: name(el), cr: +cr.toFixed(2), need, fs: fsz, fg: cs.color, bg: `rgb(${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)})` });
    }
    /* 同类去重，按比值升序 */
    const seen = new Set();
    out.contrast = low.filter(x => { const k = x.el + x.cr; if (seen.has(k)) return false; seen.add(k); return true; })
      .sort((a, b2) => a.cr - b2.cr).slice(0, 15);
    out.contrastTotal = low.length;

    /* ---------- ② 图片 alt ---------- */
    const imgs = [...document.images];
    out.imgs = imgs.length;
    out.noAlt = imgs.filter(i => !i.hasAttribute("alt")).map(i => i.src.split("/").pop().slice(0, 30));
    out.emptyAlt = imgs.filter(i => i.getAttribute("alt") === "").length;

    /* ---------- ③ 焦点可见性：由外层真实 Tab 触发 :focus-visible（见下方 focusResults） ---------- */
    out.focus = [];

    /* ---------- ④ 图标按钮可访问名称 ---------- */
    const iconOnly = [];
    for (const el of document.querySelectorAll("button,a[href]")) {
      if (!vis(el)) continue;
      const txt = (el.innerText || "").trim();
      const aria = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title");
      const imgAlt = el.querySelector("img[alt]:not([alt=''])");
      const svgT = el.querySelector("svg title");
      if (!txt && !aria && !imgAlt && !svgT) iconOnly.push(name(el) + (el.id ? "#" + el.id : ""));
    }
    out.iconOnly = iconOnly;

    /* ---------- ⑤ aria-live ---------- */
    out.liveRegions = document.querySelectorAll("[aria-live],[role=status],[role=alert]").length;
    out.hasSearchInput = !!document.querySelector("input[type=search],#q,.search-wrap input");

    /* ---------- ⑦ 语义结构 ---------- */
    out.lang = document.documentElement.lang || "(缺失)";
    out.title = document.title ? "有" : "(缺失)";
    out.landmarks = { header: !!document.querySelector("header"), main: !!document.querySelector("main"), footer: !!document.querySelector("footer"), nav: !!document.querySelector("nav") };
    out.h1 = document.querySelectorAll("h1").length;
    out.headingSeq = [...document.querySelectorAll("h1,h2,h3,h4")].slice(0, 8).map(h => h.tagName);
    out.skipLink = !!document.querySelector("a.skip-link");
    const skipTarget = document.querySelector("a.skip-link");
    out.skipTargetOk = skipTarget ? !!document.querySelector(skipTarget.getAttribute("href") || "#___") : false;

    /* ---------- ⑧ div-button 反模式 ---------- */
    const divBtns = [];
    for (const el of document.querySelectorAll("div,span")) {
      if (!vis(el)) continue;
      /* 排除"继承 cursor:pointer 的非交互子元素"（.card-main 里的 thumb/info/badges 都是这类） */
      if (!el.matches('[role="button"],[tabindex],[onclick]') && el.closest('[role="button"],[tabindex]:not([tabindex="-1"]),[onclick]')) continue;
      if (el.getAttribute("onclick") || el.matches('[role="button"]') || getComputedStyle(el).cursor === "pointer") {
        const role = el.getAttribute("role");
        const tab = el.getAttribute("tabindex");
        divBtns.push({ el: name(el), role: role || "(无)", tabindex: tab || "(无)" });
      }
    }
    out.divBtns = divBtns.slice(0, 8);
    out.divBtnTotal = divBtns.length;
    return out;
  });

  /* ③ 真实键盘 Tab 触发 :focus-visible（.focus() 不会触发，会测成浏览器默认） */
  const focusResults = [];
  await pg.evaluate(() => { document.body.setAttribute("tabindex", "-1"); document.body.focus(); document.body.removeAttribute("tabindex"); });
  for (let i = 0; i < 6; i++) {
    await pg.keyboard.press("Tab");
    await pg.waitForTimeout(100);
    const f = await pg.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const rc = el.getBoundingClientRect();
      const hasOutline = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0;
      return {
        el: el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/)[0] : "") + (el.id ? "#" + el.id : ""),
        outline: hasOutline ? `${cs.outlineWidth} ${cs.outlineStyle} ${cs.outlineColor}` : "none",
        ua: cs.outlineStyle === "auto", shadow: cs.boxShadow !== "none",
        w: Math.round(rc.width), h: Math.round(rc.height),
        txt: (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 16)
      };
    });
    if (f) focusResults.push(f);
  }
  r.focus = focusResults;

  console.log("\n" + "━".repeat(66));
  console.log(`WCAG 2.2 AA 审计 · ${DEV} · ${PAGE}`);
  console.log("━".repeat(66));

  console.log(`\n① 对比度 <4.5:1（大字 3:1）: ${r.contrastTotal ? "❌ " + r.contrastTotal + " 处" : "✓ 全部达标"}`);
  r.contrast.slice(0, 10).forEach(x => console.log(`   ${x.cr}:1  ${x.el}  ${x.fs}px  ${x.fg} on ${x.bg}`));

  console.log(`\n② 图片替代文本: 共 ${r.imgs} 张 | 无 alt ${r.noAlt.length} | 空 alt(装饰) ${r.emptyAlt}`);
  if (r.noAlt.length) console.log("   " + r.noAlt.join(", "));

  console.log("\n③ 焦点可见性（真实 Tab 触发 :focus-visible）:");
  r.focus.forEach(f => console.log(`   ${f.el.padEnd(22)} outline=${f.outline}${f.ua ? " (浏览器默认)" : ""}  ${f.w}×${f.h}「${f.txt}」`));
  const noFocus = r.focus.filter(f => f.outline === "none" && !f.shadow);
  console.log(`   → ${noFocus.length ? "❌ " + noFocus.length + " 个无焦点指示" : "✓ " + r.focus.length + " 个全部有焦点指示"}`);

  console.log(`\n④ 图标按钮无可访问名称: ${r.iconOnly.length ? "❌ " + r.iconOnly.length : "✓ 无"}`);
  if (r.iconOnly.length) console.log("   " + r.iconOnly.join(", "));

  console.log(`\n⑤ aria-live 区域: ${r.liveRegions} 个${r.liveRegions === 0 && r.hasSearchInput ? "  ⚠️ 有搜索/筛选但结果变化不播报" : ""}`);

  console.log(`\n⑦ 语义结构: lang=${r.lang} | title=${r.title}`);
  console.log(`   landmarks: ${JSON.stringify(r.landmarks)} | h1=${r.h1} 个 | skip-link=${r.skipLink}（目标存在=${r.skipTargetOk}）`);
  console.log(`   标题序列: ${r.headingSeq.join(" → ")}`);

  console.log(`\n⑧ div-button 反模式: ${r.divBtnTotal} 处`);
  r.divBtns.forEach(d => console.log(`   ${d.el}  role=${d.role} tabindex=${d.tabindex}`));

  /* ⑥ 400% 缩放重排：320px 宽下不得横向滚动 */
  await pg.setViewportSize({ width: 320, height: 640 });
  await pg.waitForTimeout(500);
  const reflow = await pg.evaluate(() => {
    const d = document.documentElement;
    const bad = [...document.querySelectorAll("body *")].filter(el => {
      const cs = getComputedStyle(el);
      if (cs.display === "none") return false;
      const rc = el.getBoundingClientRect();
      return rc.width > 8 && rc.right > d.clientWidth + 1.5;
    }).slice(0, 5).map(el => el.tagName.toLowerCase() + "." + String(el.className || "").trim().split(/\s+/)[0]);
    return { docW: d.scrollWidth, vw: d.clientWidth, bad };
  });
  console.log(`\n⑥ 400% 缩放重排（320px 宽）: ${reflow.docW > reflow.vw + 1 ? "❌ 需横向滚动 " + reflow.docW + ">" + reflow.vw + " → " + reflow.bad.join(", ") : "✓ 无横向滚动"}`);

  console.log("\n" + "━".repeat(66));
  await b.close(); srv.close();
})();