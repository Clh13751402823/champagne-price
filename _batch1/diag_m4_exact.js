// M-4 精准诊断：1080 视口下找 9 张溢出卡里真正 scrollWidth>clientWidth 的最深元素
const { chromium } = require("playwright");
const path = require("path");
const FILE = "file:///" + path.resolve(__dirname, "../champagne-price-compare.html").replace(/\\/g, "/");
const IDS = ["delta-deutz-brut-classic","delta-ruinart-r-brut","perrier-jouet-grand-brut",
  "veuve-clicquot-yellow-label","moet-imperial","charles-heidsieck-brut-reserve",
  "salon-le-mesnil","louis-roederer-cristal","perrier-jouet-belle-epoque"];

(async () => {
  const b = await chromium.launch();
  const pg = await (await b.newContext({ viewport: { width: 1080, height: 1600 } })).newPage();
  await pg.goto(FILE);
  await pg.waitForTimeout(2200);
  const out = await pg.evaluate((ids) => {
    const num = (x) => +x.toFixed(1);
    const desc = (el) => {
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase(), cls: (el.className || "").toString().slice(0, 40),
        w: num(el.getBoundingClientRect().width), sw: el.scrollWidth, cw: el.clientWidth,
        over: el.scrollWidth - el.clientWidth,
        display: cs.display, ws: cs.whiteSpace, minW: cs.minWidth, flex: cs.flex,
        gridCols: cs.gridTemplateColumns, ow: cs.overflowWrap, text: (el.textContent || "").trim().slice(0, 28)
      };
    };
    const res = {};
    ids.forEach((id) => {
      const card = document.querySelector('.card[data-id="' + id + '"]');
      if (!card) { res[id] = "NOT FOUND"; return; }
      // 找所有溢出元素（scrollWidth>clientWidth+1），按深度排序，取最深的 8 个
      const over = [];
      card.querySelectorAll("*").forEach((el) => {
        if (el.scrollWidth > el.clientWidth + 1) over.push(desc(el));
      });
      const main = card.querySelector(".card-main");
      const prices = card.querySelector(".prices");
      res[id] = {
        card: desc(card), main: desc(main), prices: desc(prices),
        overDeep: over.slice(-8)
      };
    });
    return res;
  }, IDS);
  // 只打印第一张详情 + 全部卡的溢出摘要
  const first = IDS[0];
  console.log("=== 样本卡 " + first + " 详情 ===");
  console.log(JSON.stringify(out[first], null, 1));
  console.log("\n=== 9 卡溢出元素摘要（最深一个）===");
  IDS.forEach((id) => {
    const r = out[id];
    if (typeof r === "string") { console.log(id + ": " + r); return; }
    const last = r.overDeep[r.overDeep.length - 1];
    console.log(id.split("-").slice(-3).join("-") + " | card over=" + r.card.over +
      " | prices " + r.prices.w + "px cols=" + r.prices.gridCols +
      " | 最深溢出=" + (last ? last.tag + "." + last.cls + " sw" + last.sw + "/cw" + last.cw + " over" + last.over + " ws=" + last.ws : "无"));
  });
  await b.close();
})().catch((e) => { console.error("ERR", e.message); process.exit(1); });
