// audit/audit_a11y.js —— M-11 可访问性实测固化（对比度 + 触控命中盒 + 断点溢出）
// 复用 _batch1/pw.js 的独立 Chromium，无需手动开 Edge。
// 用法：node audit/audit_a11y.js           输出 audit/audit-latest.json
//       node check.js --audit              check.js 挂接本脚本并对比基线
const path = require("path");
const fs = require("fs");
const ROOT = path.resolve(__dirname, "..");
const { openPage, shutdown } = require(path.join(ROOT, "_batch1", "pw.js"));
const FILE = "file:///" + path.join(ROOT, "champagne-price-compare.html").replace(/\\/g, "/");

// WCAG 相对亮度 / 对比度
function lum(rgb) {
  const c = rgb.map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(a, b) {
  const l1 = lum(a), l2 = lum(b);
  return +((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2);
}
function parseRGB(s) {
  const m = (s || "").match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(",").map((x) => parseFloat(x));
  return { rgb: [p[0], p[1], p[2]], a: p.length > 3 ? p[3] : 1 };
}

(async () => {
  const { ev, resize } = await openPage(FILE, { waitMs: 2500 });
  // 展开所有 details/折叠，让隐藏文本也纳入采样
  await ev(`(()=>{document.querySelectorAll('details').forEach(d=>d.open=true);
    document.querySelectorAll('.card-main').forEach(c=>{if(c.getAttribute('aria-expanded')!=='true')c.click();});})()`);

  const raw = await ev(`(()=>{
    const vis=el=>{const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
      return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0;};
    const effOpacity=el=>{let o=1,p=el;while(p&&p.nodeType===1){o*=+getComputedStyle(p).opacity||1;p=p.parentElement;}return o;};
    // 逐层收集半透明背景并从根到叶 alpha 合成，得到真实底色（避免半透明 rgba 当纯色）
    const bgOf=el=>{const layers=[];let p=el;
      while(p){const c=getComputedStyle(p).backgroundColor||'';
        const m=c.match(/rgba?\\(([^)]+)\\)/);
        if(m){const v=m[1].split(',').map(Number);
          if(v.length<4||v[3]>0)layers.push({rgb:[v[0],v[1],v[2]],a:v.length>3?v[3]:1});}
        p=p.parentElement;}
      layers.reverse();let o=[15,17,21];
      for(const L of layers)o=o.map((b,i)=>L.rgb[i]*L.a+b*(1-L.a));
      return 'rgb('+o.map(x=>Math.round(x)).join(',')+')';};
    const nodes=[...document.querySelectorAll('body *')].filter(el=>{
      if(!vis(el))return false;
      const direct=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>0);
      return direct;
    });
    return nodes.slice(0,900).map(el=>{const cs=getComputedStyle(el);
      const t=(el.textContent||'').trim().slice(0,40);
      return {tag:el.tagName.toLowerCase(),cls:(el.className||'').toString().slice(0,40),txt:t,
        color:cs.color,opacity:effOpacity(el),fontSize:parseFloat(cs.fontSize),
        fontWeight:+cs.fontWeight||400,bg:bgOf(el)};});
  })()`);

  const targets = await ev(`(()=>{
    const sels=[[" .chip".trim(),"筛选chip"],[".fclear","清除筛选"],[".btn","按钮"],
      [".pexp","展开更多"],["footer summary","页脚折叠"],
      [".ext-presale summary","预售折叠"],[".var-defect>summary","瑕疵折叠"],
      ["select","下拉"],[".wslink","WS链接"],[".seg button","分段按钮"],
      /* 2026-12-14 M-11 核对：变体行链接（当前渲染实例 0，visible=0 不产生失败；待变体可见后自动出命中盒） */
      [".var-link","变体链接"]];
    return sels.map(([sel,label])=>{
      const els=[...document.querySelectorAll(sel)].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;});
      if(!els.length)return{sel,label,count:0,visible:0};
      const ws=els.map(e=>e.getBoundingClientRect().width),hs=els.map(e=>e.getBoundingClientRect().height);
      return{sel,label,count:els.length,visible:els.length,
        minW:+Math.min(...ws).toFixed(0),minH:+Math.min(...hs).toFixed(0),
        avgW:+(ws.reduce((a,b)=>a+b,0)/ws.length).toFixed(0),avgH:+(hs.reduce((a,b)=>a+b,0)/hs.length).toFixed(0)};
    });
  })()`);

  const fails = [];
  let pass = 0;
  for (const n of raw) {
    const fg = parseRGB(n.color), bg = parseRGB(n.bg);
    if (!fg || !bg) continue;
    // 前景叠自身链透明度：与背景合成
    const f = fg.rgb.map((v, i) => v * n.opacity + bg.rgb[i] * (1 - n.opacity));
    const cr = ratio(f, bg.rgb);
    const large = n.fontSize >= 18 || (n.fontSize >= 14 && n.fontWeight >= 700);
    const need = large ? 3 : 4.5;
    if (cr < need) fails.push({ tag: n.tag, cls: n.cls, txt: n.txt, color: n.color, opacity: n.opacity, fontSize: n.fontSize, bg: n.bg, contrast: cr, large, pass: false });
    else pass++;
  }

  // 五档断点文档级溢出
  const overflow = {};
  for (const w of [360, 390, 768, 1080, 1280]) {
    await resize(w, 1200);
    overflow[w] = await ev(`(()=>({docSW:document.documentElement.scrollWidth,innerW:window.innerWidth,over:document.documentElement.scrollWidth>window.innerWidth}))()`);
  }
  await resize(1080, 1200);

  const out = {
    generatedAt: new Date().toISOString(),
    textStats: { sampled: raw.length, pass, fail: fails.length },
    fails, targets, overflow,
    note: "M-11 固化审计：对比度按 effective opacity 合成前景计算；命中盒 Playwright 实测；断点文档级溢出。与 UI评审_98分/audit-data.json 同语义。"
  };
  fs.writeFileSync(path.join(__dirname, "audit-latest.json"), JSON.stringify({
    textStats: out.textStats, targets: out.targets, fails: fails, overflow: out.overflow
  }, null, 2));
  console.log("采样文本节点 " + raw.length + " | 对比度通过 " + pass + " / 失败 " + fails.length);
  console.log("失败节点:");
  fails.forEach((f) => console.log("  " + f.contrast + ":1 " + f.tag + "." + f.cls + " opacity=" + f.opacity + " " + f.txt));
  console.log("命中盒:");
  targets.forEach((t) => console.log("  " + t.label + " n=" + t.visible + " min " + (t.minW || "-") + "x" + (t.minH || "-")));
  console.log("→ audit/audit-latest.json");
  await shutdown();
  process.exit(0);
})().catch((e) => { console.error("ERR", e.message); process.exit(1); });
