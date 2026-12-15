#!/usr/bin/env node
/* audit_price_source.js —— 主价来源筛查：聚合页价 / 非直达价 不作主价
 *
 * 为什么存在（2026-12-15）：
 *   louis-roederer-collection-242 的内地主价 ¥460 来自 wine-searcher.com（比价站聚合页），
 *   note 自己写着「非直达商品页」「疑为标价单位或容量不符」—— 与香港 Millesima 零售价
 *   不同源，算出 638% 假价差。audit_price_gap.js 抓不到这类问题（它只比主价 vs 分项价）。
 *
 *   判断信号（写入 CODE_REVIEW_STANDARD.md R3「口径三查」）：
 *     E1  url 是第三方聚合页（本身不卖货）却仍作主价            → ERROR
 *     E2  note 自述非直达 / 规格存疑 / 搜索无结果，却仍作主价   → WARN
 *
 *   为什么 E2 只是 WARN：香槟 note 是「历史 + 现状」的滚动日志，危险词可能只描述旧价。
 *   例如 charles-heidsieck 主价 538 来自天猫，note 里的「京东全站无结果」讲的是旧价 425。
 *   这类要靠人看一眼，不能自动判红。
 *
 * 用法：
 *   node _batch1/audit_price_source.js [data.js 路径] [--strict]
 *     --strict   WARN 也算失败（专项清理时用；日常不要开，当前 18 项历史遗留）
 * 退出码：0 无 ERROR（--strict 下 WARN 也计失败）；1 有失败
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const STRICT = process.argv.includes("--strict");
const DATA_FILE = process.argv[2] && !process.argv[2].startsWith("--")
  ? path.resolve(process.argv[2])
  : path.join(ROOT, "data.js");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(DATA_FILE, "utf8") + ";globalThis.__D=D;", ctx);
const D = ctx.__D;

/* 第三方聚合/比价/媒体页 —— 本身不卖货，页面价不是可下单的零售价 */
const RE_AGGREGATOR = /wine-searcher|wine\.searcher|vivino|smzdm|jiuhome|91jiushipin|jiugui|比价站|比价网|聚合/i;
/* note 里说明「这个价不可信」的词 */
const RE_UNRELIABLE = /非直达|非直达商品页|标价单位|容量不符|规格存疑|规格待核|搜索无结果|全站无结果|全站搜索无结果|无结果|疑为|仅留档|待核实/;
/* 说明「这个价已失效」的词（无货系，与 R5 重叠，单独列出以便溯源） */
const RE_DEAD = /已下架|已停产|无货|已买不到|市面无货|无正规零售|无一手零售/;

/* 零售平台自己的搜索/列表页 —— 可下单，但非深链，不算聚合 */
const RE_PLATFORM_SEARCH = /search\.jd|s\.taobao|list\.tmall|search\.tmall|search\.pinduoduo|yangkeduo/i;

const errors = [];
const warns = [];

for (const card of D) {
  for (const side of ["cn", "hk", "mo"]) {
    const v = card[side];
    if (!v || !v.p || v.p <= 0) continue;
    const url = String(v.url || "");
    const note = String(v.note || "");
    const where = `${card.id} / ${side} / ¥${v.p}`;

    if (RE_AGGREGATOR.test(url)) {
      errors.push({ where, url: url.slice(0, 78), why: "E1 聚合页作主价", note: note.slice(0, 70) });
      continue;
    }
    if (RE_UNRELIABLE.test(note) || RE_DEAD.test(note)) {
      warns.push({ where, url: url.slice(0, 78), why: "E2 note 自述不可信", note: note.slice(0, 90) });
    }
  }
}

console.log("");
console.log("━".repeat(64));
console.log("audit_price_source · 主价来源筛查");
console.log("━".repeat(64));
console.log(`卡数 ${D.length} | E1 聚合页违规 ${errors.length} | E2 待人工核实 ${warns.length}`);

if (errors.length) {
  console.log("\n【ERROR】第三方聚合页作主价 —— 必须降级为 0 并留档：");
  for (const e of errors) {
    console.log(`  ✗ ${e.where}`);
    console.log(`      url: ${e.url}`);
    console.log(`      note: ${e.note}`);
  }
}
if (warns.length) {
  console.log("\n【WARN】note 自述不可信/已失效，请人工确认是否为旧价描述：");
  for (const w of warns) {
    console.log(`  ? ${w.where}`);
    console.log(`      url: ${w.url}`);
    console.log(`      note: ${w.note}`);
  }
}
if (!errors.length && !warns.length) {
  console.log("\n  ✓ 无违规、无待核实项");
}
console.log("━".repeat(64));
const fatal = errors.length || (STRICT && warns.length);
console.log(fatal
  ? `\n❌ ${errors.length} 项 ERROR${STRICT && warns.length ? `（+WARN ${warns.length} 项，--strict）` : ""}`
  : `\n✅ 无 ERROR（WARN ${warns.length} 项不阻塞${STRICT ? "" : "，--strict 可判红"}）`);
/* check_all.js 抓取用的一行（匹配其 OK 正则） */
console.log(`OK E1=${errors.length} E2=${warns.length} strict=${STRICT ? 1 : 0}`);
process.exit(fatal ? 1 : 0);