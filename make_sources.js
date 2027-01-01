// 从 HTML 内嵌数据生成 sources.md，保证文档与页面数据完全一致
const fs = require("fs");

const html = fs.readFileSync("champagne-price-compare.html", "utf8");
const dataJs = fs.readFileSync("data.js", "utf8");
/* 2026-12-23：原实现把整段 inline JS 塞进 Function 里跑，HTML 拆成 3 个 script 块后
   DOM stub 不够用（chipsBox 未定义）。改为只读 data.js 的 D + 从 HTML 正则取汇率常量，
   不再执行页面逻辑。 */
const vm = require("vm");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(dataJs + ";globalThis.D=D;", ctx);
const D = ctx.D;
const pick = (re, def) => { const m = html.match(re); return m ? parseFloat(m[1]) : def; };
const FX = pick(/const FX = ([\d.]+)/, 0.8515);
const USD = pick(/const USD_TO_CNY = ([\d.]+)/, 6.6735);
const EUR = pick(/const EUR_TO_CNY = ([\d.]+)/, 7.2381);
const vintageMismatch = it => !!(it.vcn && it.vhk && it.vcn !== it.vhk);
const host = u => { try { return new URL(u).hostname.replace(/^(www|m)\./, ""); } catch (e) { return "—"; } };
const EXCLUDE = new Set(["am730.com.hk", "sovy-net.com"]);
const num = n => Number(n).toLocaleString("zh-CN", { maximumFractionDigits: 1 });

const G = { A: "A 大厂标准款", B1: "B1 单一园", B2: "B2 年份顶级 Prestige Cuvée", C: "C 小农香槟（三梯队）" };

/* 2027-01-01 修：这里原来硬编码 ["D","A","B","C"]，而 data.js 的实际分组是 A / B1 / B2 / C：
   → G["D"]、G["B"] 都是 undefined，输出两处 "### undefined"；
   → B1(14) + B2(32) 共 46 款整组缺失（sources.md §3 只剩 A-32 + C-40 = 72 款）。
   现在改为：分组顺序集中在 ORDER，生成前先跟数据对账，未登记 / 0 款的分组直接报错退出 ——
   宁可生成失败，也不能静默漏掉一整组。 */
const ORDER = ["A", "B1", "B2", "C"];
const inData = [...new Set(D.map(x => x.group))];
const unknown = inData.filter(g => !ORDER.includes(g));
if (unknown.length) {
  console.error(`✗ data.js 出现未登记分组：${unknown.join("、")} —— 请在 make_sources.js 的 ORDER 与 G 中登记后再生成`);
  process.exit(1);
}
const empty = ORDER.filter(g => !inData.includes(g));
if (empty.length) {
  console.error(`✗ ORDER 中的分组在 data.js 里 0 款：${empty.join("、")} —— 请从 ORDER / G 中移除`);
  process.exit(1);
}

/* 页面「更新时间」：与 app.js 的 UPDATED 同口径（取 D 里 cn/hk/mo 的最大 date），不再写死 */
const UPDATED = (() => {
  let m = "";
  D.forEach(it => ["cn", "hk", "mo"].forEach(k => {
    const d = it && it[k] && it[k].date;
    if (d && String(d) > m) m = String(d);
  }));
  return m || "—";
})();

/* C 组梯队表：梯队清单从数据推导（原来写死「C 组 10 条」+ 手工品牌名，数据早就不一致了） */
const TIER_DEF = { "第一梯队": "硬通货 / 蓝筹股", "第二梯队": "八仙过海，各显神通", "第三梯队": "潜力概念股" };
const cTierRows = (() => {
  const map = new Map();
  D.filter(x => x.group === "C").forEach(x => {
    const k = x.tier || "未分梯队";
    if (!map.has(k)) map.set(k, { n: 0, houses: [] });
    const v = map.get(k); v.n++;
    if (!v.houses.includes(x.house_cn)) v.houses.push(x.house_cn);
  });
  const keys = [...Object.keys(TIER_DEF).filter(k => map.has(k)), ...[...map.keys()].filter(k => !(k in TIER_DEF))];
  return keys.map(k => `| ${k} | ${TIER_DEF[k] || "—"} | ${map.get(k).houses.join("、")}（${map.get(k).n} 款） |`).join("\n");
})();

let md = `# sources.md · 香槟价格对比数据来源

> 交付物：\`champagne-price-compare.html\`（单页网站）、\`images/\`（占位图）、\`sources.md\`（本文件）
> 查询日期：**2026-12-01**（首批；后续逐批复核，逐条报价日期见下方各卡表格；页面更新时间 **${UPDATED}** = 全表最新报价日，与页面 UPDATED 同口径自动取最大 date）
> 汇率：**1 HKD = ${FX} CNY**（欧洲央行参考价 2026-12-04，HKD→CNY 0.85151，取 0.8515；2026-12-07 为周一，欧洲央行当日参考价尚未发布，故用最近交易日。实际结汇以银行牌价为准。）
> WS 换算：**USD→CNY ${USD}、EUR→CNY ${EUR}**（欧洲央行参考价 2026-12-08）；WS 均价为 ex-tax 参考，不参与三地价差。
> 覆盖酒款：**${D.length} 款**（A 组 ${D.filter(x=>x.group==="A").length} + B1 ${D.filter(x=>x.group==="B1").length} + B2 ${D.filter(x=>x.group==="B2").length} + C 组 ${D.filter(x=>x.group==="C").length}）；两地均有报价 **${D.filter(x=>x.cn.p&&x.hk.p).length} 款**，仅香港 **${D.filter(x=>!x.cn.p&&x.hk.p).length} 款**，仅内地 **${D.filter(x=>x.cn.p&&!x.hk.p).length} 款**，两地均无 **${D.filter(x=>!x.cn.p&&!x.hk.p).length} 款**，其中年份对齐、可生成价差结论的 **${D.filter(x=>x.cn.p&&x.hk.p&&!vintageMismatch(x)).length} 款**；另有 **${D.filter(x=>x.mo&&x.mo.p).length} 款**有澳门报价（MOP/HKD 按 1:1 近似，不并入内地与香港价差结论）。

---

## 0. 先读：三条硬规则

1. **不编造。** 查不到即写“未查到”，并列出已查渠道与查询日期；页面不显示 0，缺失值不参与最低价比较。
2. **只收现货一手零售价。** 已排除拍卖价、二手回收价、无库存预售/期货、纯询价页面。
3. **跨组不下结论。** A/B/C 仅作“比较组”用于默认分组与组内比价；价差结论只出现在同一酒款的两地对比或同一酒款不同渠道之间。

---

## 1. 覆盖渠道清单与未覆盖原因

### 1.1 香港（可在线查价，实际取价渠道）
`;

const hkHosts = new Map();
D.forEach(it => it.hk_offers.forEach(o => {
  if (!o.url) return;
  const h = host(o.url);
  if (EXCLUDE.has(h)) return;
  if (!hkHosts.has(h)) hkHosts.set(h, new Set());
  hkHosts.get(h).add(it.house_cn);
}));
[...hkHosts.keys()].sort().forEach(h => md += `- \`${h}\`（涉及：${[...hkHosts.get(h)].join("、")}）\n`);
md += `- 另引用媒体稿 / 二级市场页面（已在备注标明，不作最低价）：\`am730.com.hk\`（屈臣氏 La Grande Année 2018 售价报道）、\`sovy-net.com\`（二手已售，仅作排除示例）\n`;

md += `
### 1.2 香港：已覆盖但本次未取到价格的渠道
- **Wine-Searcher 香港商户池**：多数商户无独立可访问商品页，价格需登录或为 B2B 报价，本页仅用其中国区/香港区汇总页作交叉核对。
- **Cru Markets（hk）**：为二级市场份额行情（Market Price / Last Sale），非一手零售库存，按规则不作为最低价，仅用于异常价判断（如 Krug 2008 的市场区间 HK$3,653–4,600）。
- **City'Super / AEON / 一田等商超**：无公开在线可核对单瓶价，仅门店销售，未纳入。
- **Altaya Wines / Ponti Wine Cellars / Ginsberg+Chan 以外的小农进口商**：以邮件询价或会员制为主，无公开标价页。
- **屈臣氏酒窖门店价**：线上缺货商品的门店库存需到店查询，未纳入。

### 1.3 中国内地（实际取价渠道）
- 京东：自营旗舰店、京东全球购、京东国际（保税）
- 天猫 / 淘宝：海外专营店、酒类旗舰店
- 酒窝网 95bd.com（垂直酒类商城）
- 亿点免税 billiondf.com（跨境保税）
- cdf 会员购（仅取历史促销记录，未计入最低价）

### 1.4 中国内地：未覆盖及原因
- **抖音 / 拼多多**：无稳定可核验的公开商品页（直播价、拼团价随时变动，多为需登录后可见），按“禁止使用无法核验链接”规则不纳入。
- **线下酒商**：多数无在线标价，无法给出来源链接。
- **天猫/京东个别第三方店**：仅以平台搜索页作为“来源页”，未逐店抓取商品页，故不作“最低价”背书（页面已标注“非直达商品页”）。

### 1.5 关于跨境到手价
所查香港酒商（屈臣氏酒窖、Millesima HK、HK Liquor Store、Lyndhurst、Solera、Ginsberg+Chan、Ten Cellars、East Power 等）均**未提供直邮中国内地**服务，页面亦未公示内地段运费与税费，因此按要求**不自行假设税率、不估算“跨境到手价”**，只列香港本地到手价。反之，内地保税/跨境渠道（亿点免税、京东全球购）价格已含税，页面已注明“包邮包税”。

---

## 2. 汇率与口径

| 项目 | 取值 | 说明 |
|---|---|---|
| HKD→CNY | ${FX} | 欧洲央行 2026-12-04 参考价 0.85151，取 0.8515 |
| 内地“最低到手价” | 商品价 + 必选运费 + 税费 − 普通可用券 | 不含需新客/凑单/会员门槛的券；使用普通券的已在备注说明 |
| 香港“最低本地到手价” | 商品价（多为免税/含税） | 酒商本地配送费在备注列出；未计跨境费用 |
| 价差百分比 | (内地价 − 港价折人民币) / 港价折人民币 | 仅同酒款比较；“接近”判定为绝对值 ≤ 5% |

---

## 3. 逐款数据与来源链接

`;

ORDER.forEach(g => {
  md += `### ${G[g]}\n\n`;
  let lastTier = "";
  D.filter(i => i.group === g).forEach((it, idx) => {
    if (g === "C" && it.tier && it.tier !== lastTier) {
      md += `**${it.tier}**\n\n`;
      lastTier = it.tier;
    }
    const cn = it.cn.p ? `¥${num(it.cn.p)}（${it.cn.ch}）` : "未查到";
    /* 运费区间改为按字段判断（原来靠 group==="D"）：D 组已并入 A 组，
       5 张德而塔预售卡（cn.ch 含「有赞预售」）仍带 shipCostRange，判断改为看数据不看分组 */
    const [shipLo, shipHi] = String(it.cn.shipCostRange || "").split("-").map(Number);
    const cnShip = (shipLo && shipHi)
      ? `；含运费约 ¥${num(it.cn.p + shipLo)}–${num(it.cn.p + shipHi)}（运费 ¥${num(shipLo)}–${num(shipHi)}/瓶）`
      : "";
    const hk = it.hk.p ? `HK$${num(it.hk.p)}（${it.hk.m}，约 ¥${num(Math.round(it.hk.p * FX))}）` : "未查到";
    const mo = it.mo || { p: 0 };
    const moTxt = mo.p
      ? `${mo.currency === "HKD" ? "HK$" : "MOP "}${num(mo.p)}（${mo.m}，≈ ¥${num(Math.round(mo.p * FX))}）`
      : (mo.note || "未查到");
    const wsTxt = it.ws && it.ws.avg
      ? `≈ ¥${num(Math.round(it.ws.avg * (it.ws.currency === "USD" ? USD : it.ws.currency === "EUR" ? EUR : it.ws.currency === "HKD" ? FX : 1)))}（${it.ws.currency} ${num(it.ws.avg)}，ex-tax）`
      : "未查到";
    md += `#### ${it.house_cn} ${it.cuvee_cn}（${it.house_en} ${it.cuvee_en}）· ${it.vintage}\n\n`;
    md += `- 内地最低：${cn}${cnShip}\n- 香港最低：${hk}\n- 澳门报价：${moTxt}\n- WS 均价：${wsTxt}\n`;
    if (it.notes) md += `- 备注：${it.notes}\n`;
    md += `\n| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |\n|---|---|---|---|---|---|---|---|---|\n`;
    it.cn_offers.forEach(o => {
      md += `| 内地 | ${o.ch} | ${o.p} | ${o.spec} | ${o.tax} | ${o.stock} | ${o.url ? `[${host(o.url)}](${o.url})` : "—"} | ${o.date} | ${o.note || ""} |\n`;
    });
    it.hk_offers.forEach(o => {
      md += `| 香港 | ${o.ch} | ${o.p} | ${o.spec} | ${o.tax} | ${o.stock} | ${o.url ? `[${host(o.url)}](${o.url})` : "—"} | ${o.date} | ${o.note || ""} |\n`;
    });
    (it.mo_offers || []).forEach(o => {
      md += `| 澳门 | ${o.ch} | ${o.p} | ${o.spec} | ${o.tax} | ${o.stock} | ${o.url ? `[${host(o.url)}](${o.url})` : "—"} | ${o.date} | ${o.note || ""} |\n`;
    });
    md += `\n`;
  });
});

md += `---

## 4. 异常价与“需人工确认”记录

| 酒款 | 渠道 | 标价 | 判断 | 处理 |
|---|---|---|---|---|
| Krug Collection | 友誠酒藏 YCS Cellars | HK$1,504.8 | **疑似异常**：Collection 为晚除渣窖藏释出，国际市场普遍 US$1,000+；该页未标年份、图文信息简略 | 未作为最低价，页面标注“疑似异常/需人工确认”，保留来源链接备查 |
| Bollinger R.D. 2008 | The Club（HKTV） | HK$1,968 | 需 The Club 会员 / 指定信用卡（会员价） | 未计入最低价 |
| Taittinger Comtes de Champagne | 京东（2024-09 记录） | 到手 ¥2,260 | 促销已过期，非当日可核验 | 仅写入备注 |
| Louis Roederer Cristal 2015 | 京东（2026-11-11 记录） | ¥2,898.6 | 促销已结束 | 仅写入备注 |
| Krug Vintage | 淘宝第三方 | “¥4,900 起” | 无明确商品页、无法核验库存与真伪 | 判为不可用，内地记为“未查到” |
| Lanson Black Label | 内地京东 | 整箱 ¥5,880（折 ¥980/瓶） | 仅整箱在售，无单瓶报价 | 保留为唯一内地价并注明“整箱折算” |

### 4.1 C 组三梯队划分与“待确认”品牌核对

C 组 ${D.filter(x=>x.group==="C").length} 条按用户指定的三个梯队展示（数据字段 tier），梯队只是展示标签，**不改变比价逻辑**：小农香槟仍只做“同一酒款两地对比”，不跨品牌比谁更便宜。

| 梯队 | 定位 | 本页收录 |
|---|---|---|
${cTierRows}

**用户清单中两个“中文名待确认”品牌的核对结果：**

| 用户写法 | 核对结论 | 依据 |
|---|---|---|
| 珍妮玫瑰 | **已确认** = Champagne Roses de Jeanne（酒庄注册名 Cédric Bouchard），中文名“珍妮玫瑰”为其中国代理红樽坊的官方用名 | 红樽坊发售文、知味葡萄酒专稿 |
| 赛万 | **已确认** = Champagne Savart（庄主 Frédéric Savart），屈臣氏酒窖官微写“Savart 赛万”，另有译名“萨瓦尔” | 屈臣氏酒窖《小农香槟夏日特辑》 |

两个品牌均已在港找到可核验的一手现货报价，故**未**降级为 brand_pending。原 C 组的 Chartogne-Taillet 已按新清单移出（不在指定梯队内）。

### 4.2 年份对齐机制：不生成价差结论的酒款

页面不靠人工打标，而由 \`vintageMismatch()\` 依据每条数据的 \`vcn\`（国内报价年份）/ \`vhk\`（香港报价年份）自动判断。规则：

| 情形 | 判定 |
|---|---|
| vcn、vhk 都为空（NV / 未标） | 视为对等，可比较 |
| 两者都有值且相同 | 对等，可比较 |
| 两者都有值但不同 | 不比较，提示“年份/批次不同” |
| 只有一边有值 | 不比较，提示“香港未标年份”/“国内未标年份” |

当前被拦下的酒款（查询日 2026-12-01）：

${D.map(x=>({x,vm:vintageMismatch(x)})).filter(o=>o.vm).map(o=>`- **${o.x.house_cn} ${o.x.cuvee_cn}**（${o.x.house_en} ${o.x.cuvee_en}）｜国内 ${o.x.vcn?o.x.vcn:"未标"} / 香港 ${o.x.vhk?o.x.vhk:"未标"} → ${o.vm}（内地：${o.x.cn.p?"¥"+num(o.x.cn.p):"未查到"}；香港：${o.x.hk.p?"HK$"+num(o.x.hk.p):"未查到"}）`).join("\n")}

另有 **雅克·瑟洛斯 Initial** 属小农批次差异（数据字段 batchDiff）：两地均标 NV，按规则可比价，但页面额外加“批次可能不同”中性提示，不阻断比较。

---

## 5. 库克与 P2 的澄清（重要）

- **库克（Krug）没有官方“P2”产品线。** “P2 / Deuxième Plénitude（二度绽放）”属于 **唐培里侬（Dom Pérignon）**，是同一基酒在酒泥上额外陈年后的第二次释出（P2 之上还有 P3）。
- 库克对应的“晚除渣稀有款”是 **Krug Collection**：把已上市的 Krug Vintage 留在酒窖继续陈年、延后除渣再释出，逻辑上与 P2 相似，但**名称与产品体系完全不同**。
- 因此本页把 P2 只挂在唐培里侬名下（B 组第 17 项），Krug Collection 单列为 B 组第 14 项，并在页面底部加脚注，避免混用。

---

## 6. 中文译名说明

- 已按品牌官方中文页面/官方旗舰店用名为准：路易王妃、库克、堡林爵、唐培里侬、巴黎之花、凯歌、酩悦、泰亭哲、罗兰百悦、哈雪（Charles Heidsieck）。
- **Lanson**：品牌与京东自营旗舰店用 **“兰颂”**，用户清单为 **“朗颂”**；页面按用户清单保留“朗颂”，此处标注差异，两者指同一酒庄。
- **以下为行业通用译名，非官方译名**（品牌无官方中文名）：
  - 雅克·瑟洛斯（Jacques Selosse）、欧格丽（Egly-Ouriet）、拉芒迪-贝尼耶（Larmandier-Bernier）、皮埃尔·皮特（Pierre Péters）、莎丹泰耶（Chartogne-Taillet）。
  - 另有常见异译：塞洛斯 / 埃格利-乌里耶 / 拉尔芒迪耶-贝尔尼耶 / 皮埃尔·佩泰尔 / 夏尔托涅-塔耶。
- 酒商名、店铺名一律保留原文（Watson's Wine、Millesima、Ginsberg+Chan 等），不作翻译以免误导。

---

## 7. 图片说明

- 全部 ${D.length} 款**均未取得可合法使用的品牌官方产品正面图**（品牌官网图片受版权保护，酒商图片不允许转存再分发）。
- 因此统一使用自制 SVG 占位图，命名规则 \`images/<id>.svg\`，尺寸 600×750、统一比例，图上明确标注“图片待补 · PLACEHOLDER”。
- 待补图时：把真实图片按同比例（建议 600×750，WebP/JPEG，宽度 ≤600px）放入 \`images/\`，文件名与 JSON 中 \`image\` 字段一致即可，无需改代码；缺失时自动回退 \`images/placeholder.svg\`。
- 如需替换为官方图，请自行取得品牌方或酒商授权，并在本文件登记来源与授权方式。

---

## 8. 链接失效记录与维护

- 本次核验（2026-12-01）全部链接均可打开；以下类型**天然易失效**，页面已加“查询日期 + 域名”便于识别，失效时请以域名回站内搜索：
  - 电商限时价/促销位：SOGO 香槟分类页、HK Online Wine Shop 首页在售位、Lyndhurst 首页、Millesima 分页列表、RNG Wine 年份分类页、HK Liquor Store 分页店铺页、hkairportshop 品牌页。
  - 酒商价目表页：Solera 的 Krug 价目博文、East Power 首页新品表。
- **维护方式**：打开 \`data.js\`，搜索 \`const D = [\`，每条记录结构统一：
  \`\`\`js
  { id, group, house_en, house_cn, cuvee_en, cuvee_cn, vintage, image,
    cn:{p, ch, url, date, spec, note},
    hk:{p, m, url, date, spec, note},
    cn_offers:[{p, ch, spec, tax, stock, url, date, note}],
    hk_offers:[...], notes }
  \`\`\`
  改价只改 \`cn.p\` / \`hk.p\`（0 表示“未查到”），同时改 \`date\`；新增渠道往对应 \`*_offers\` 里加一条即可。
- 改完记得同步改：页面 \`UPDATED\` 常量（顶部日期自动跟随）。
- 重建本文件：\`node make_sources.js\`（读取 \`data.js\` 与 HTML 渲染脚本，保证文档与页面一致）；重建占位图：\`python make_images.py\`。

---

## 9. 打开、部署与手机查看

**方式一：本地直接打开（最快）**
1. 整个文件夹（html + images/ + sources.md）保持在一起，双击 \`champagne-price-compare.html\`。
2. 手机看：把文件夹拷进手机（或用微信/QQ 传文件），用系统浏览器打开 html；iOS 建议用“文件”App 长按 → 共享 → 用 Safari 打开。

**方式二：GitHub Pages（推荐，随时随地打开）**
1. 新建仓库，上传 \`champagne-price-compare.html\`（改名为 \`index.html\`）与 \`images/\`。
2. Settings → Pages → Source 选 \`main\` / root → 保存，等 1 分钟得到 \`https://<用户名>.github.io/<仓库>/\`。

**方式三：Netlify 拖拽**
打开 app.netlify.com/drop，把整个文件夹拖进去，立即得到 https 链接。

**加到手机主屏（像 App 一样）**
- iOS Safari：打开链接 → 分享 → 添加到主屏幕。
- Android Chrome：右上角菜单 → 添加到主屏幕。

---

## 10. 页面功能自检清单

- [x] ${D.length} 款全部出现，${ORDER.map(g=>g+" "+D.filter(x=>x.group===g).length).join(" / ")}，默认按组展示（A → B1 → B2 → C）
- [x] 每张卡片正反两行：国内最低（金额 · 渠道 · 去购买 · 域名 · 日期）/ 香港最低（HK$ · 约¥ · 酒商 · 查看酒商 · 域名 · 日期）
- [x] 未查到时显示“未查到可点击购买链接”/“未查到稳定公开报价”，不显示 0
- [x] 点击卡片展开全部渠道 offer（价格、规格、税费运费、库存、链接、日期、备注）
- [x] 表格视图含 10 列（手机 ≤719px 隐藏该视图，桌面保留）：中文名 / 英文名 / 国内最低价 / 国内渠道 / 国内链接 / 香港最低价 / 香港酒商 / 香港链接 / 价差 / 查询日期，手机可横向滚动
- [x] 搜索（酒庄/酒款）、分组筛选、仅有单边价、两地均有、价差最大、CNY⇄HKD 切换
- [x] 外链全部 \`target="_blank" rel="noopener noreferrer"\`，按钮文案按“商品页 / 来源页”区分去购买、查看酒商、查看来源，旁边显示域名
- [x] 图片懒加载 + alt（中英文名）+ 加载失败回退占位图
- [x] 无 CDN 依赖、系统字体、viewport 正确，375px 无横向溢出（表格单独横向滚动）

---

## 11. 页面辅助机制（2026-12-02 迭代汇总）

| 机制 | 触发条件 | 页面表现 |
|---|---|---|
| 年份对齐 | vcn / vhk 不一致或单边缺失 | 价差区显示“不生成价差结论”，并追加一行“年份/批次不同：国内 X / 香港 Y，价格不可直接比较” |
| 整箱折算 | 任一侧 spec 含“整箱 / 6× / 箱” | 该侧价格数字加 \`*\`，价差区加灰标“整箱折算”与说明行“* 整箱折算价，单瓶不可直接购买” |
| 批次可能不同 | 数据带 batchDiff:true | 价差区灰标，不阻断比价 |
| 时效提醒 | 任一报价距 UPDATED 超过 7 天 | 该卡片日期后出现红色 ⏱ |
| 按钮语义 | cn/hk 的 direct 字段优先；缺省按 URL 商品路径（/products/、/p/、product- 等）推断 | 商品页显示“去购买 / 查看酒商”，列表页、搜索页、媒体页显示“查看来源”；表格链接文字同步为“购买 / 来源 / 酒商” |
| price.com.hk 入口 | 每张卡片 | 有香港报价 → “更多报价”；无 → “试试” |
| 价差参考 | 筛选“价差最大” | 仍在 A/B/C 组内展示并组内按价差排序，顶部加提示“跨组不作优劣比较” |
| 报价范围 | 顶部下拉 | 不限 / 仅有国内价 / 仅有香港价 / 两地均有（按“仅有一侧有价”的字面含义判定） |
| 回到顶部 | 滚动超过 600px | 右下角 42px 圆形按钮 |
| 页脚折叠 | 默认 | 仅“重要澄清（库克无 P2）”展开，其余 details 收起 |
| 手机表格 | ≤719px | 隐藏“表格”切换按钮，避免 980px 强制横滚 |
| 占位图 | 全部酒款 | 深色底 + 金色酒庄首字母，仍标注“图片待补” |

price.com.hk 已实测可用：搜索 Krug Grande Cuvee 返回香港格價網结果页，市场区间 HK$1,380–1,800，与本页记录的 Solera HK$1,375 基本吻合，可作独立交叉校验入口。

---

## 12. 未执行项（已记录方向）

**任务 13：主价格改为“年份对齐后取最低”** —— 暂不执行。

- 现状：\`cn.p\` / \`hk.p\` 是人工从 \`cn_offers\` / \`hk_offers\` 里挑的最低可下单报价；\`vintageMismatch()\` 只在展示层拦住不对等的比较，主价格本身没有重选。
- 方向：给关键 offer 补 \`vintage\` 字段后，从 offers 中筛选「有货、非大瓶装、年份与对侧一致」的最低报价作为主价；找不到同年代报价时，主价降级为“无同港年份对齐报价”。
- 前置条件：\`cn_offers\` / \`hk_offers\` 目前没有逐条 \`vintage\`，强行实现会引入更多手工数据，故先观察 10–12 的拦截效果。
`;

if (process.argv.includes("--check")) {
  const cur = fs.existsSync("sources.md") ? fs.readFileSync("sources.md", "utf8") : "";
  if (cur !== md) { console.error("✗ sources.md 与 data.js 不同步（跑 node make_sources.js 重建）"); process.exit(1); }
  console.log("✓ sources.md 与 data.js 同步");
} else {
  fs.writeFileSync("sources.md", md, "utf8");
}
console.log("sources.md written:", md.length, "chars,", md.split("\n").length, "lines");
