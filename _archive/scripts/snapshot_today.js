const fs = require("fs");
const path = require("path");
const { openPage, sleep, shutdown } = require("./pw.js");
const { pathToFileURL } = require("url");
const HTML = path.join(__dirname, "..", "champagne-price-compare.html");
(async () => {
  const p = await openPage(pathToFileURL(HTML).href, { waitMs: 2000 });
  await sleep(300);
  const snap = await p.ev(`(()=>D.map(it=>({
    id:it.id, group:it.group, title:it.house_cn+" "+it.cuvee_cn,
    cn:{p:it.cn&&it.cn.p, ch:it.cn&&it.cn.ch, date:it.cn&&it.cn.date, url:it.cn&&it.cn.url},
    hk:{p:it.hk&&it.hk.p, ch:it.hk&&it.hk.ch, date:it.hk&&it.hk.date, url:it.hk&&it.hk.url},
    mo:{p:it.mo&&it.mo.p, ch:it.mo&&it.mo.ch, date:it.mo&&it.mo.date},
    variants:(it.variants||[]).length
  })))()`);
  const date=(process.argv[2]||new Date().toISOString().slice(0,10));
  fs.writeFileSync(path.join(__dirname,"snapshot_"+date+".json"), JSON.stringify(snap, null, 1));
  console.log("snapshot items:", snap.length, "date:", date);
  await p.close().catch(()=>{});
  await shutdown().catch(()=>{});
  process.exit(0);
})().catch(e=>{console.error(e.message);process.exit(1);});
