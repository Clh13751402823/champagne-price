// 阶段1：提取所有对外链接 → _batch1/link_audit_targets.json
// 去重规则：同 URL 合并 sources；跳过空/已知坏链；中文 encodeURIComponent
const fs = require("fs"), vm = require("vm");

// ---- C_SKIP / 已知坏链（跳过不测）----
// 注意：price.com.hk 虽在采集侧 C_SKIP（Turnstile 抓不到价），但链接可达性审计
//      必须测它（任务阶段2/分类G 明确要求），故此处不列入跳过。
const SKIP_HOSTS = [
  "watsonswine.com", "vynluna.com", "y18.hk", "kerrywines.com", "hkairportshop.com",
  "winecenturyhk.com", "enoteca.com.hk", "winebuff.com.hk", "hkwinestore.com",
  "rareandfinewines.com", "pontiwinecellars.com", "champagnegallery.hk",
  "thechampagnecompany.com.hk", "thefinewineexperience.com",
];

const SLOW_HOSTS = ["rngwine.com", "vintagegrandcru.com"];
const AGG_HOSTS = ["price.com.hk", "wine-searcher.com"];

function hostOf(u) {
  try { return new URL(u).hostname.replace(/^www\./, "").toLowerCase(); } catch (e) { return ""; }
}
function domainType(u) {
  const h = hostOf(u);
  if (AGG_HOSTS.some(a => h.endsWith(a))) return "aggregator";
  if (SLOW_HOSTS.some(s => h.endsWith(s))) return "slow";
  return "ecommerce";
}
const isSkip = u => { const h = hostOf(u); return SKIP_HOSTS.some(s => h === s || h.endsWith("." + s)); };

const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);
const D = ctx.__D;

const map = new Map();   // url_original -> {url_original, sources:Set, card_ids:Set, domain_type}
let emptyCount = 0, skipCount = 0;

function add(url, source, cardId) {
  if (!url || typeof url !== "string") { emptyCount++; return; }
  const u = url.trim();
  if (!u || !/^https?:\/\//i.test(u)) { emptyCount++; return; }
  if (isSkip(u)) { skipCount++; return; }
  if (!map.has(u)) map.set(u, { url_original: u, sources: new Set(), card_ids: new Set(), domain_type: domainType(u) });
  const e = map.get(u); e.sources.add(source); e.card_ids.add(cardId);
}

const VKEYS = ["other_years", "other_editions", "related"];
D.forEach(x => {
  const id = x.id || "?";
  add(x.cn && x.cn.url, "cn", id);
  add(x.hk && x.hk.url, "hk", id);
  add(x.mo && x.mo.url, "mo", id);
  (x.cn_offers || []).forEach(o => add(o.url, "cn_offers", id));
  (x.hk_offers || []).forEach(o => add(o.url, "hk_offers", id));
  (x.mo_offers || []).forEach(o => add(o.url, "mo_offers", id));
  const v = x.variants || {};
  VKEYS.forEach(k => (v[k] || []).forEach(e => add(e.url, "variants." + k, id)));
});

const out = [...map.values()].map(e => {
  const orig = e.url_original;
  let enc = orig;
  if (/[^\x00-\x7F]/.test(orig)) {
    try { enc = new URL(orig).href; } catch (err) { enc = encodeURI(orig); }
  }
  return {
    url_original: orig,
    url_encoded: enc,
    sources: [...e.sources],
    card_ids: [...e.card_ids],
    card_id: [...e.card_ids][0],
    domain_type: e.domain_type,
    host: hostOf(orig),
    need_encode: enc !== orig,
  };
});

out.sort((a, b) => a.host.localeCompare(b.host) || a.url_original.localeCompare(b.url_original));
fs.writeFileSync("_batch1/link_audit_targets.json", JSON.stringify(out, null, 1), "utf8");

const byHost = {}, byType = {}, bySource = {};
out.forEach(t => {
  byHost[t.host] = (byHost[t.host] || 0) + 1;
  byType[t.domain_type] = (byType[t.domain_type] || 0) + 1;
  t.sources.forEach(s => bySource[s] = (bySource[s] || 0) + 1);
});
console.log("卡片总数:", D.length);
console.log("空url跳过:", emptyCount, "| 已知坏链跳过:", skipCount);
console.log("去重后 URL:", out.length, "| 需编码:", out.filter(t => t.need_encode).length);
console.log("\n按类型:", JSON.stringify(byType));
console.log("\n按来源:", JSON.stringify(bySource));
console.log("\n域名数:", Object.keys(byHost).length);
console.log("\nTop 域名:");
Object.entries(byHost).sort((a, b) => b[1] - a[1]).slice(0, 25).forEach(([h, n]) => console.log("  " + String(n).padStart(4) + "  " + h));
