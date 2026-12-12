// M-4 排除法：找出真正撑宽卡片的元素，并验证隐藏谁能清除溢出
const { chromium } = require("playwright");
const path = require("path");
const FILE = "file:///" + path.resolve(__dirname, "../champagne-price-compare.html").replace(/\\/g, "/");

(async () => {
  const b = await chromium.launch();
  const pg = await (await b.newContext({ viewport: { width: 1080, height: 1200 } })).newPage();
  await pg.goto(FILE);
  await pg.waitForTimeout(2200);
  const r = await pg.evaluate(() => {
    const card = document.querySelector('.card[data-id="delta-deutz-brut-classic"]');
    const n = (x) => +x.toFixed(1);
    const cardRight = card.getBoundingClientRect().right;
    const cardLeft = card.getBoundingClientRect().left;
    // 1. 所有右边界超出 card 右边界的可见元素
    const spill = [...card.querySelectorAll("*")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.right > cardRight + 0.5;
    }).map((el) => ({
      cls: (el.className || "").toString().slice(0, 32), tag: el.tagName.toLowerCase(),
      left: n(el.getBoundingClientRect().left), right: n(el.getBoundingClientRect().right),
      w: n(el.getBoundingClientRect().width), txt: (el.textContent || "").trim().slice(0, 22)
    }));
    // 2. 排除法：逐个隐藏 prow 的后代，看 card.scrollWidth 是否回到 clientWidth
    const prow = card.querySelector(".prow.hk.primary");
    const base = card.scrollWidth;
    const tests = [];
    const cand = [...prow.querySelectorAll("*")];
    for (const el of cand) {
      const old = el.style.display;
      el.style.display = "none";
      const after = card.scrollWidth;
      el.style.display = old;
      if (after < base) tests.push({ cls: (el.className||"").toString().slice(0,28), tag: el.tagName.toLowerCase(), base, after, fixed: after <= card.clientWidth + 1 });
    }
    return { card: { left: n(cardLeft), right: n(cardRight), sw: card.scrollWidth, cw: card.clientWidth }, spill: spill.slice(0, 12), exclude: tests };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})().catch((e) => { console.error("ERR", e.message); process.exit(1); });
