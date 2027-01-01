/* ================================================================
 * D 数组字段说明（更新价格前请先读这段）
 *   id        唯一标识，同时对应 images/<id>.svg 占位图
 *   group     比较组：D 平台预售 / A 大厂标准 / B 大厂顶级 / C 小农（跨组不比价）
 *             D 组为内地有赞预售（首付款制），无香港报价，不参与两地价差
 *   tier      C 组梯队：第一梯队 / 第二梯队 / 第三梯队（仅展示用）
 *   house_en / house_cn    酒庄英文名 / 中文名（必填，不得为空）
 *   cuvee_en / cuvee_cn    酒款英文名 / 中文名（必填，不得为空）
 *   vintage   展示用年份描述（可含“另有”说明）
 *   vcn/vhk   两地报价各自对应年份，vintageMismatch() 据此判断能否比价
 *   styleTags 风格标签（可多选）：混酿 / 白中白 / 桃红 / 黑中白 / 年份；年份为附加标签
 *   producerType 生产商类型：NM 大厂酒商 / RM 独立酒农 / CM 合作社 / UNKNOWN 未标注
 *   bottleSize 单瓶容量 ml（375 / 750 / 1500）
 *   special   特色酒款："" / 静态红 / 静态白 / Ratafia / 其他
 *   image     相对路径占位图；加载失败回退 initials 占位
 *   status    报价状态：ok 有主价 / out_of_stock 曾售罄 / delisted 已下架 / no_listing 无零售渠道 / data_insufficient 数据不足
 *             非 ok 只允许出现在无主价的卡上（_validate.js 守卫），卡片徽章直接读它
 *   cn / hk   {p 价格, ch|m 渠道, url, date 查询日, spec 规格, note 备注,
 *              direct 可选(true=直达商品页,false=来源页,缺省按 URL 推断),
 *              presale 可选(true=预售，价格按“服务费+尾款”的到手价),
 *              shipCostRange 可选(运费区间字符串，如 "17-36"；卡片显示含运费总价区间)}
 *   mo        澳门报价，结构对齐 hk，另加 currency("MOP"|"HKD")；p:0 表示未查到，
 *             不参与内地/香港最低价与价差计算；MOP 与 HKD 按 1:1 近似，折 CNY 复用 HKD 汇率（FIX: P2-1）
 *   mo_offers 澳门渠道明细，字段同 cn_offers；sourceType:"official"|"platform"|"user"
 *   ws        Wine-Searcher 均价：{avg,currency,volume_ml,date,source}；avg:0 表示未查到
 *   ws_vintages 其他年份均价 [{vintage,avg,currency}]，仅在卡片详情内按需展开
 *             ASTRA: WS 均价仅参考，不参与价差 / gap 排序 / pill.cheap / 三地最低价
 *   cn_offers / hk_offers  展开明细，字段同上；可分项加 type:"source" 标为来源页
 *   notes     卡片底部备注
 * 改价流程：改 p → 改 date → 同步 UPDATED；改汇率 → 同步 FX 与 FX_SOURCE。
 * ================================================================ */
const FX_SOURCE = "欧洲央行参考价 2026-12-04（最近交易日，HKD→CNY 0.85151）";
const FX = 0.8515;               // 1 HKD -> CNY，来源见 sources.md（2026-12-04 ECB 0.85151）
const FX_DATE = "2026-12-04";    // 汇率取价日（ECB 最近交易日），别写死在文案里
const UPDATED = (() => {
  /* 2026-12-13：不再硬编码。原来写死 "2026-12-11"，数据更新到 12-13 了页头还显示 11 号。
     改为从 D 里取三地报价的最大 date。 */
  let m = "";
  try {
    (typeof D !== "undefined" ? D : []).forEach(it => {
      ["cn", "hk", "mo"].forEach(k => {
        const d = it && it[k] && it[k].date;
        if(d && String(d) > m) m = String(d);
      });
    });
  } catch(e) {}
  return m || "2026-12-11";
})();    // 采集/更新日（自动取最新）
/* ASTRA: WS 均价换算常量，欧洲央行参考价 2026-12-08 */
/* REVIEW: 11 将上一轮同行相邻的两段注释拆为独立行，便于维护 */
/* FIX: P2-1 MOP 与 HKD 在零售场景按 1:1 近似，因此 MOP→CNY 直接复用 HKD→CNY 的 FX */
const USD_TO_CNY = 6.6735;
const EUR_TO_CNY = 7.2381;
const MOP_TO_CNY = FX;
/* ASTRA: WS 均价仅参考，不参与价差；只按币种换算，不跨瓶型折算 */
const wsRate = cur => cur === "USD" ? USD_TO_CNY : cur === "EUR" ? EUR_TO_CNY : cur === "HKD" ? FX : 1;
const wsCNY = it => (it.ws && it.ws.avg) ? it.ws.avg * wsRate(it.ws.currency) : 0;
/* 核价覆盖说明：数据更新时只改这里，页脚自动引用 */
const COVERAGE_NOTE = "复核记录：<b>6 款有变</b>（Krug Vintage 2008 HK$3,680→3,780；Taittinger Comtes 2015 HK$1,498→1,200；Larmandier-Bernier HK$395→490；Jacquesson 743 HK$400→850；Dom Pérignon P2 2006 与 Louis Roederer Collection 242 整箱已下架），<b>8 款同价</b>（Krug Grande Cuvée、Taittinger Brut Réserve、Egly-Ouriet、Roger Coulon、Savart、Veuve Clicquot La Grande Dame、Laurent-Perrier Grand Siècle、Bollinger R.D.）。其余 30 款（含 D 组 5 款预售）因渠道需登录、页面动态渲染或链接失效，未取到公开现价，沿用各自原查询日期报价，不冒充今日价。"
  + "2026-12-10 复核：批次 1（Shopify 9 站）+ 批次 2（price.com.hk）新增/更新 10 款香港报价，其中 5 款降价（Bollinger 478→400、DP 1598→1309、LP 398→315、Cristal 2270→1950、Pelle 1891→1249）、4 款补香港空缺（Lanson/Deutz/Ruinart/PJ BdB）、1 款仅记 note（LP Grand Siècle 聚合 1120 待核）。京东/酒窝网反爬或无价放弃，Solera OOD 暂缓，Millesima 待下一轮。";



/* ---------- helpers ---------- */
/* 2026-12-30：prefers-reduced-motion 下的滚动兜底（CSS 已关 transition/animation）。
   媒体查询每次现读，用户切换系统设置后无需刷新。 */
const motionOK = () => !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const GROUPS = {
  /* 2026-12-24：删掉 GROUPS.B 与 GROUPS.D 两条死定义 —— B 组 2026-12-16 已拆为 B1/B2，
     D 组（平台预售）功能下线后 0 张卡。它们不渲染，但留在配置里会让维护者以为还有这两个组。
     历史：D 组原排第一，导致首屏全是"首付款 ¥356 / 尾款 ¥606"，2026-12-13 已挪到最后。 */
  A:{name:"A · 大厂标准款", tag:"11款", desc:"各名庄的入门主线款（以无年份为主，含入门级年份款如 DP Vintage、Roederer Vintage），风格与价格带最可比。"},
  /* P1(2026-12-16)：B 组 41 张拆为 B1 单一园 / B2 年份顶级 */
  B1:{name:"B1 · 单一园 / 园地款", tag:"", desc:"Clos 与单一园地名块：Krug Clos d'Ambonnay / Clos du Mesnil、Salon Le Mesnil、Philipponnat Clos des Goisses / Les Cintres。同一园地的多个年份纵向并排列出、不合并最低价——所以会看到同一款酒的多个年份并排。产量极小，价格由稀缺性主导。"},
  B2:{name:"B2 · 年份顶级", tag:"", desc:"各名庄 Prestige Cuvée 与晚除渣年份款：Cristal、Krug Vintage、DP P2、Grande Dame、Comtes de Champagne、Grand Siècle 等。年份差异极大，多个年份分别列出，不合并最低价。"},
  C:{name:"C · 小农香槟（三梯队）", tag:"10款", desc:"独立酒农（Grower Champagne），按酒庄分梯队。第一梯队 Selosse / Egly-Ouriet / Larmandier-Bernier / Agrapart（硬通货，二级市场最抗跌）；第二梯队 Georges Laval / Cédric Bouchard / Savart / Pierre Péters / Ulysse Collin / Augustin（风格鲜明、各有拥趸）；第三梯队 Jacquesson / Roger Coulon / Charles Dufour（口碑上升、价格尚未被完全发掘）。梯队看共识度与流动性，不看单款价格；同一酒庄的多款归并为一个品牌块，块内按产品线层级（入门 → 一级园 → 单一地块 → 年份/旗舰）排列。受批次、除渣日与配额影响大，可比性弱。"},
};
/* tag 计数动态化：不再写死"5款/11款…"，按 D 数组分组实时计算，扩条目后自动跟随 */
Object.keys(GROUPS).forEach(gk => { GROUPS[gk].tag = D.filter(x => x.group === gk).length + "款"; });
const TIERS = ["第一梯队","第二梯队","第三梯队"];
/* 2026-12-18：梯队口径改为「二级市场共识度」而不是产量。
   原按产量写（<5 万瓶 / 5-20 万瓶），与业内实际分档冲突：Georges Laval 产量比 Egly 更小，
   却因流通极少、共识圈层窄而在第二梯队。产量已下沉到各酒庄 basis 里逐家说明。 */
const TIER_DESC = {
  "第一梯队":"二级市场共识度最高 · 转手不愁买家 · 价格底线硬",
  "第二梯队":"风格极鲜明 · 各有忠实拥趸 · 共识度与流动性略逊",
  "第三梯队":"口碑快速上升 · 价格尚未被完全发掘"
};
/* 业内叫法，只在分区标题里出现，不参与任何逻辑 */
const TIER_ALIAS = {
  "第一梯队":"硬通货 / 蓝筹股",
  "第二梯队":"cult / specialty",
  "第三梯队":"潜力概念股"
};
const FILTERS = [
  {k:"all", t:"全部"},
  /* 2026-12-14 P0：可比价（两地都有报价且年份一致）。此前该能力混在"价差最大"里，语义不清 */
  {k:"cmp", t:"可比价"},
  {k:"presale", t:"平台预售"},
  {k:"A", t:"大厂标准"},
  /* P1(2026-12-16)：B 组拆为单一园 / 年份顶级 —— 41 张里价格差 13 倍，混一起没信息量 */
  {k:"B1", t:"单一园"},
  {k:"B2", t:"年份顶级"},
  {k:"C", t:"小农香槟 ▾"},
  /* 2026-12-18：梯队是小农香槟的子维度（sub:"C"），渲染时被虚线框包进 C chip 之后，
     不再作为并列的一级分类。选中任一时父级 C 显示 parent-on。 */
  {k:"t1", t:"第一梯队", sub:"C"},
  {k:"t2", t:"第二梯队", sub:"C"},
  {k:"t3", t:"第三梯队", sub:"C"},
  /* 2026-12-13：瑕疵款筛选。11 个香港站扫完只有 1 条真香槟瑕疵（Selosse Imperfect Label），
     零售端几乎没有，所以做成筛选 chip 而不是独立栏目（1 条数据的栏目像 bug） */
  {k:"gift", t:"礼盒装"},   /* P2(2026-12-16)：送礼场景找礼盒 */
  {k:"instock", t:"只看有货"},   /* P3(2026-12-16)：排除无货/下架 */
  {k:"defect", t:"瑕疵款"},
  {k:"gap", t:"价差最大"},
  /* 2026-12-18：跨店价差（同一款在不同香港酒商之间），与上面"价差最大"（内地 vs 香港）不是一回事 */
  {k:"spread", t:"跨店价差 ≥20%"}
];

/* P4(2026-12-16)：主筛选栏的 4 档价格（比 facets 的 5 档粗，适合快速浏览） */
const PRICE_CHIPS = [
  {k:"p:0-500", t:"入门 ≤¥500", min:0, max:500},
  {k:"p:500-1500", t:"中端 ¥500–1,500", min:500, max:1500},
  {k:"p:1500-5000", t:"高端 ¥1,500–5,000", min:1500, max:5000},
  {k:"p:5000+", t:"顶奢 ¥5,000+", min:5000, max:Infinity}
];

let state = {
  f:"all", q:"", scope:"", sort:"default", view:"card", cur:"CNY", fav:false,
  facets:{ styles:[], price:"", producer:"", bottle:"", special:"", region:"", village:"", cru:"", dosage:"", age:"", vintage:"" }
};

/* P0(2026-12-16)：原 D 组是"有内地预售渠道"的渠道属性，和 A/B/C（酒款档次）不同维度。
   拆分后 group 只放 A/B/C，预售用 isPresale(it) 判断（cn.presale 存在即算）。 */
const isPresale = it => !!(it.cn && it.cn.presale);
/* P2(2026-12-16)：礼盒装筛选。主价 spec 或任一 hk_offer 的 spec/note 含"礼盒/Gift Box"即算 */
const hasGift = it => {
  if(/礼盒|gift\s*box|greenbox/i.test(String((it.hk && it.hk.spec) || ""))) return true;
  return (it.hk_offers || []).some(o =>
    /礼盒|gift\s*box|greenbox/i.test(String(o.spec || "") + String(o.note || "")));
};
/* P3(2026-12-16)：只看有货 —— 任一侧有 stock:"有货"，或主价有价且 note 不含"无货/下架" */
const hasStock = it => {
  const ok = o => /有货|InStock|现货/i.test(String(o.stock || ""));
  if((it.hk_offers || []).some(ok) || (it.cn_offers || []).some(ok)) return true;
  const bad = /无货|已下架|停售|市面无货|No Longer/i;
  if(it.hk && it.hk.p > 0 && !bad.test(String(it.hk.note || ""))) return true;
  if(it.cn && it.cn.p > 0 && !bad.test(String(it.cn.note || ""))) return true;
  return false;
};

/* 收藏（localStorage 持久，只存 id 列表；不参与比价口径、不上传） */
const FAV_KEY = "champagne_fav_v1";
let FAV = null;
function getFav(){
  if(FAV) return FAV;
  try{ FAV = JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); }catch(e){ FAV = []; }
  if(!Array.isArray(FAV)) FAV = [];
  return FAV;
}
function isFav(id){ return getFav().includes(id); }
function toggleFav(id){
  const a = getFav(), i = a.indexOf(id);
  if(i >= 0) a.splice(i,1); else a.push(id);
  try{ localStorage.setItem(FAV_KEY, JSON.stringify(a)); }catch(e){}
  return i < 0;
}
/* 今日涨跌：history.js 每卡按日期升序，取最后两点算百分比（HKD 口径；汇率不变则同比） */
function chgPct(it){
  const h = (typeof H !== "undefined" && H && H[it.id]) || null;
  if(!h || h.length < 2) return null;
  const p1 = h[h.length-2][1], p2 = h[h.length-1][1];
  if(!p1 || !p2) return null;
  return (p2 - p1) / p1 * 100;
}

/* 2026-12-13: 本地记忆筛选状态（不存 view/cur——它们每次刷新回默认）。
   恢复在 applyHash() 之前调用，故 hash 参数优先级更高（分享链接仍生效）。 */
const LS_KEY = "champagne_compare_state_v1";
function restoreState(){
  try{
    const raw = localStorage.getItem(LS_KEY); if(!raw) return;
    const s = JSON.parse(raw);
    if(typeof s.q === "string")       state.q = s.q;
    if(typeof s.scope === "string")   state.scope = s.scope;
    if(["default","cn","hk","mo","gap","rating","spread"].includes(s.sort)) state.sort = s.sort;
    if(s.facets && typeof s.facets === "object"){
      const F = state.facets;
      if(Array.isArray(s.facets.styles)) F.styles = s.facets.styles.filter(x=>typeof x === "string");
      ["price","producer","bottle","special","region"].forEach(k=>{
        if(typeof s.facets[k] === "string") F[k] = s.facets[k];
      });
    }
  }catch(e){ /* localStorage 不可用（file:// 某些浏览器）时静默跳过 */ }
}
function saveState(){
  try{
    localStorage.setItem(LS_KEY, JSON.stringify({
      q: state.q, scope: state.scope, sort: state.sort, facets: state.facets
    }));
  }catch(e){}
}

/* 深度链接白名单：只放行下列枚举值，其余一律回退默认，避免脏 hash 打乱状态。
   键=hash 参数名，值=[合法值集合, state 字段名, 默认值]
   P0+P1 (2026-12-10)：hash 值做合法值校验/白名单，非法值回退默认。 */
const HASH_WHITELIST = {
  viewseg: [["card","table"], "view", "card"],
  curseg:  [["CNY","HKD"],    "cur",  "CNY"],
  scope:   [["","cn","hk","mo","both","three","moany"], "scope", ""],
  /* 2026-12-18：白名单补 cn/hk/mo/gap/rating/spread —— 原来只有 gapUp/gapDown 这套旧值，
     而 <select> 实际发的是 cn/hk/gap/rating，导致价格排序刷新后全部丢失。 */
  sort:    [["default","cn","hk","mo","gap","rating","spread"], "sort", "default"],
  /* P0+P1 补全 (2026-12-10)：q=搜索词。自由文本无固定枚举，vals=null 表示"非空即合法"，
     空值回退默认 ""。解析后由 syncSegUI 回填 qEl.value。 */
  q:       [null, "q", ""]
};

/* 把 state 的 view/cur/q 同步回头部控件选中态（卡片/表格、CNY/HKD、搜索框）。
   初始化与 hash 变化时都调用，保证 UI 永远跟随 state 权威值。 */
function syncSegUI(){
  document.querySelectorAll("#viewseg button").forEach(b=>{
    const on = b.dataset.view === state.view;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("#curseg button").forEach(b=>{
    const on = b.dataset.cur === state.cur;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const $scope = document.getElementById("scope"), $sort = document.getElementById("sort");
  if($scope) $scope.value = state.scope;
  if($sort)  $sort.value  = state.sort;
  /* q 参数：回填搜索框 + 同步清除按钮可见性（qEl/sw 声明在下方，调用时机已在其后） */
  if(typeof qEl !== "undefined" && qEl){
    if(qEl.value !== state.q) qEl.value = state.q;
    if(typeof sw !== "undefined" && sw) sw.classList.toggle("has", !!state.q);
  }
}

/* 解析 location.hash → 应用到 state（仅白名单内合法值生效，非法值回退默认）。
   返回是否有任何字段发生变化。 */
function applyHash(){
  let raw = "";
  try{ raw = (location.hash || "").replace(/^#/, ""); }catch(e){ return false; }
  if(!raw) return false;
  let changed = false;
  raw.split("&").forEach(pair=>{
    const i = pair.indexOf("=");
    if(i < 0) return;
    const key = pair.slice(0, i), val = decodeURIComponent(pair.slice(i + 1));
    const rule = HASH_WHITELIST[key];
    if(!rule) return;                                  /* 未知参数：忽略 */
    const vals = rule[0], field = rule[1], dflt = rule[2];
    /* vals=null（q 自由文本）：非空即合法，空值回退默认；否则按枚举校验 */
    const next = vals === null
      ? (val ? val : dflt)
      : (vals.indexOf(val) >= 0 ? val : dflt);
    if(state[field] !== next){ state[field] = next; changed = true; }
  });
  return changed;
}

/* 把当前 state（view/cur/scope/sort/q）写回 location.hash，便于分享链接。
   只写非默认值，保持 URL 干净；用 replaceState 避免每次按键塞满历史记录。
   文件协议下 replaceState 可能抛错，降级为直接改 hash。 */
let _hashTimer = 0;
function writeHash(){
  const parts = [];
  if(state.view !== "card") parts.push("viewseg=" + state.view);
  if(state.cur  !== "CNY")  parts.push("curseg="  + state.cur);
  if(state.scope)           parts.push("scope="   + state.scope);
  if(state.sort !== "default") parts.push("sort=" + state.sort);
  if(state.q)               parts.push("q=" + encodeURIComponent(state.q));
  const h = parts.join("&");
  try{
    history.replaceState(null, "", h ? ("#" + h) : ("#" + location.pathname.replace(/^.*\//,"")));
    /* replaceState 不触发 hashchange，无需抑制；仅记录以待极老浏览器降级路径比对 */
    _lastWrittenHash = null;
    return;
  }catch(e){
    /* 降级：直接改 hash 会触发 hashchange，靠 _lastWrittenHash 抑制多余往返 */
    _lastWrittenHash = h ? ("#" + h) : "";
    try{ location.hash = h; }catch(e2){}
  }
}
/* 搜索词写入 hash 走 200ms 防抖：连续输入不抖动、不刷历史 */
function writeHashSoon(delay){
  clearTimeout(_hashTimer);
  _hashTimer = setTimeout(writeHash, delay == null ? 200 : delay);
}

/* 多维分类筛选项：风格多选，其余单选 */
const STYLE_KEYS = ["混酿","白中白","桃红","黑中白","年份"];
const PRICE_BANDS = [
  {k:"0-500", t:"≤¥500", min:0, max:500},
  {k:"500-1000", t:"¥500–1,000", min:500, max:1000},
  {k:"1000-2000", t:"¥1,000–2,000", min:1000, max:2000},
  {k:"2000-5000", t:"¥2,000–5,000", min:2000, max:5000},
  {k:"5000+", t:"¥5,000+", min:5000, max:Infinity}
];
const PRODUCER_KEYS = [
  {k:"RM", t:"小农精选（RM）"}, {k:"NM", t:"大厂酒商（NM）"},
  {k:"CM", t:"合作社（CM）"}, {k:"UNKNOWN", t:"未标注"}
];
const BOTTLE_KEYS = [
  {k:"375", t:"375ml 小瓶"}, {k:"750", t:"750ml 标准"}, {k:"1500", t:"1.5L 大瓶"}, {k:"3000", t:"3L 大瓶"}
];
const SPECIAL_KEYS = [
  {k:"静态红", t:"静态红"}, {k:"静态白", t:"静态白"},
  {k:"Ratafia", t:"Ratafia"}, {k:"其他", t:"其他"}
];
/* MO: 地区筛选（全部/内地/香港/澳门/三地均有） */
const REGION_KEYS = [
  {k:"", t:"全部"}, {k:"cn", t:"内地"}, {k:"hk", t:"香港"},
  {k:"three", t:"两地均有"}
];

/* 价格区间统一按 CNY 基准价计算，切换显示币种不影响筛选结果 */
function priceCNYForFilter(it){
  if(isPresale(it)) return it.cn.p || 0;
  if(it.cn.p) return it.cn.p;
  if(it.hk.p) return it.hk.p * FX;
  return 0;
}

/* 2026-12-14: 专业字段辅助函数
   maxRating：一款多家的最高分；无分返回 null（排序时沉底，不当作 0 分）
   ageState：把 aging 文本归到三档，供筛选与排序复用 */
function maxRating(it){
  const r = it && it.ratings;
  if(!r) return null;
  const v = Object.keys(r).map(k=>r[k]).filter(x=>typeof x === "number");
  return v.length ? Math.max.apply(null, v) : null;
}
function ageState(a){
  const t = String(a || "");
  if(/已过峰值/.test(t)) return "past";
  if(/正值盛年|接近峰值/.test(t)) return "peak";
  if(/仍在发展|需时间打开|需长期陈年|长寿命/.test(t)) return "young";
  return "";
}
/* 筛选选项全部从数据聚合，不硬编码；village 只列 ≥2 款的村，避免 32 个 chip 挤爆面板 */
const FIELD_OPTS = (()=>{
  const cnt = k => (typeof D !== "undefined" ? D : []).reduce((m,it)=>{
    const v = it[k]; if(v) m[v] = (m[v]||0)+1; return m;
  },{});
  const desc = m => Object.entries(m).sort((a,b)=>b[1]-a[1]);
  const dose = cnt("dosageLevel");
  return {
    village: desc(cnt("village")).filter(x=>x[1] >= 2),
    cru: desc(cnt("cru")),
    dosage: ["Dosage Zéro","Extra Brut","Brut","Demi-Sec"].filter(k=>dose[k]>0).map(k=>[k,dose[k]]),
    age: [["peak","在峰值"],["young","仍在发展"],["past","已过峰值"]].filter(([k])=>
      (typeof D !== "undefined" ? D : []).some(it=>{
        const st = ageState(it.aging);
        return k === "past" ? st === "past" : st.indexOf(k) === 0;
      }))
  };
})();

/* 2026-12-24：NV / 年份 是最基础的分类轴，原来只能靠 styleTags 的「年份」标签
   （覆盖 53/117，漏标 13 张），而 vintage 字段本身 117 张全有值。
   判定按 vintage 字段，比标签准：
     "2008（另有 2011 / 2013）" → 年份（以首个年份为准）
     "—（各年份释出）"          → 年份（Krug Collection 是年份合集）
     "N°25（多年份混酿，无年份）" → NV（Grand Siècle 明确无年份）
     "年份版"                    → 年份
   返回 "" 表示无法判定（当前 0 张）。 */
function vintageKind(it){
  const v = String(it.vintage || "").trim();
  if(!v) return "";
  if(/无年份/.test(v)) return "nv";
  if(/^(19|20)\d{2}/.test(v)) return "v";
  if(/^年份/.test(v)) return "v";
  if(/各年份/.test(v)) return "v";
  if(/NV/i.test(v)) return "nv";
  return "";
}

const VINTAGE_KEYS = [
  { k:"nv", t:"NV（无年份）" },
  { k:"v",  t:"年份（Vintage）" }
];
/* 多维筛选：风格之间 AND，不同维度之间 AND；与原有 state.f/q/scope 叠加 */
function matchesFacets(it){
  const f = state.facets;
  const tags = it.styleTags || [];
  if(f.styles.length && !f.styles.every(s => tags.indexOf(s) >= 0)) return false;

  if(f.price){
    const band = PRICE_BANDS.find(b => b.k === f.price);
    const p = priceCNYForFilter(it);
    if(!band || !p) return false;
    if(p < band.min || p >= band.max) return false;
  }
  if(f.producer && (it.producerType || "UNKNOWN") !== f.producer) return false;
  /* 2026-12-18 Step 2：瓶型筛选从"卡的 bottleSize"改成"卡内是否有该容量的在售报价"。
     原来 bottleSize 全是 750，375/1500 的 chip 永远是空的。 */
  if(f.bottle){
    if(f.bottle === "750"){ if(!(it.hk.p > 0)) return false; }
    else if(!otherSizes(it).some(s => String(s.size) === f.bottle)) return false;
  }
  if(f.special){
    if(f.special === "any"){ if(!it.special) return false; }
    else if(it.special !== f.special) return false;
  }
  /* MO: 地区筛选，与现有 scope 叠加 */
  if(f.region){
    const moP = it.mo && it.mo.p;
    if(f.region === "cn" && !it.cn.p) return false;
    if(f.region === "hk" && !it.hk.p) return false;
    if(f.region === "mo" && !moP) return false;
    if(f.region === "three" && !(it.cn.p && it.hk.p && moP)) return false;
  }
  /* 2026-12-14: 专业字段筛选，单维度单选，与既有维度 AND */
  if(f.village && (it.village || "") !== f.village) return false;
  if(f.cru && (it.cru || "") !== f.cru) return false;
  if(f.dosage && (it.dosageLevel || "") !== f.dosage) return false;
  /* 2026-12-24：NV / 年份 轴。放在补糖后面、适饮期前面 —— 与面板行序一致 */
  if(f.vintage && vintageKind(it) !== f.vintage) return false;
  if(f.age){
    const st = ageState(it.aging);
    if(!st) return false;
    if(f.age === "past" ? st !== "past" : st.indexOf(f.age) !== 0) return false;
  }
  return true;
}

/* 分类筛选是否处于激活状态 */
const facetsActive = () => {
  const f = state.facets;
  return !!(f.styles.length || f.price || f.producer || f.bottle || f.special || f.region || f.village || f.cru || f.dosage || f.age || f.vintage);
};

const hkCNY = it => it.hk.p ? it.hk.p * FX : 0;
// 返回 null 表示可比较；返回字符串表示不可比较的原因
function vintageMismatch(it){
  const norm = v => { const s = String(v || "").trim(); return /^NV$/i.test(s) ? "" : s; };
  /* 2026-12-13：一边没报价 ≠ 年份没锁定。原来 25 张无内地价的卡都显示
     "国内报价未锁定年份（酒款 2013）"，读起来像年份标注问题，实际是没报价。 */
  if(!it.cn.p && it.hk.p){
    /* 2026-12-13：C 组多数无内地报价，由组头统一说明，卡内不再逐张提示 */
    return it.group === "C" ? "" : "内地无报价";
  }
  if(it.cn.p && !it.hk.p) return "香港无报价";
  const a = norm(it.vcn), b = norm(it.vhk);
  if(!a && !b) return null;          // 两边都 NV/未标，视为对等
  if(a && b && a !== b) return "年份/批次不同";
  if(a && !b) return "香港报价未锁定年份（酒款 "+a+"）";
  if(!a && b) return "国内报价未锁定年份（酒款 "+b+"）";
  return null;
}
const gapPct = it => (it.cn.p && it.hk.p) ? (it.cn.p - hkCNY(it)) / hkCNY(it) * 100 : null;
const host = u => { try { return new URL(u).hostname.replace(/^www\./,""); } catch(e){ return ""; } };
/* 非零售页（媒体参考价 / 电商决策页 / 二级市场 / 媒体稿）：按钮改为“查看来源”，不作为购买入口 */
const SRC_HOSTS = new Set(["winesinfo.com","wines-info.com","dir.jd.com","pinpai.smzdm.com","m.smzdm.com","smzdm.com","am730.com.hk","sovy-net.com","hk.ackerwines.com"]);
const isSrc = u => SRC_HOSTS.has(host(u));
const initials = en => (String(en).replace(/[^A-Za-z ]/g," ").split(/\s+/)
  .filter(Boolean).slice(0,2).map(w=>w[0]).join("") || "CH").toUpperCase();
/* 2026-12-13: phFor 恒返回 data:URI（原「同名 .svg 回退」是坏的——32 张 PNG 无对应 SVG，会二次失败破图） */
const phFor = it =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320">' +
  '<rect width="240" height="320" fill="#171b24"/>' +
  '<rect x=".5" y=".5" width="239" height="319" fill="none" stroke="#8a7343" stroke-opacity=".55"/>' +
  '<text x="120" y="170" fill="#d9b46a" font-family="Georgia,serif" font-size="64" text-anchor="middle">' + initials(it.house_en) + '</text>' +
  '<text x="120" y="225" fill="#6f7889" font-family="sans-serif" font-size="20" text-anchor="middle">图片待补</text>' +
  '</svg>'
);
/* 是否直达商品页：数据里 direct 优先，否则按 URL 商品路径推断 */
const PRODUCT_RE = /\/products?\/|product_detail|product\.php|\/p\/|product-|\/item\/|sku=/i;
const isProduct = side => (typeof side.direct === "boolean") ? side.direct : PRODUCT_RE.test(side.url || "");
const isPack = it => /整箱|6\s*[×x]\s*750|箱装/i.test((it.hk.spec||"") + (it.cn.spec||""));
const isCnPack = it => /整箱|6\s*[×x]\s*750|箱装/i.test(it.cn.spec||"");
/* 2026-12-13：整箱折算的 p 是"总价÷瓶数"的单瓶口径，故可与单支直接比。
   这里把整箱总价、瓶数、折算单价一起说清，避免被读成单支价。 */
const packNote = it => {
  if(!isPack(it)) return "";
  const src = isCnPack(it) ? it.cn : it.hk;
  const sym = isCnPack(it) ? "¥" : "HK$";
  const m = String(src.spec||"").match(/(\d+)\s*[×x]\s*(\d+)\s*ml/i);
  const tot = String(src.note||"").match(/整箱\s*[¥HK$\s]*([\d,]+)/);
  let txt = "* 整箱折算价";
  if(m) txt += "：" + m[1] + "×" + m[2] + "ml 整箱";
  if(tot) txt += " 共 " + sym + tot[1];
  txt += "，折 " + sym + money(src.p) + "/瓶（须整箱购买，按单瓶口径与单支价比较）";
  return '<div class="dnote">'+txt+'</div>';
};
/* cleanText：去掉注释残留与多余空格，展示字段统一兜底（必修3） */
const cleanText = s => String(s).replace(/\/\*[\s\S]*?\*\//g,"").replace(/[ \t]{2,}/g," ").replace(/\s+([；;，,])/g,"$1").trim();
const esc = s => (s === null || s === undefined) ? "" : cleanText(s).replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));
/* 只放行 http(s)：防止数据外部化后出现 javascript: / data: 伪协议链接 */
const safeUrl = u => {
  if(!u) return "";
  try {
    const x = new URL(String(u), document.baseURI);
    return (x.protocol === "http:" || x.protocol === "https:") ? x.href : "";
  } catch(e){ return ""; }
};
const money = n => n.toLocaleString("zh-CN",{
  minimumFractionDigits: 0,
  maximumFractionDigits: n % 1 ? 1 : 0
});
/* 距更新日天数：以真实当前时间计算（原先用 UPDATED 当“今天”，stale 永不触发） */
const _dayCache = new Map();
function daysSince(d){
  const k = d ? String(d) : "";
  if(_dayCache.has(k)) return _dayCache.get(k);
  const t = Date.parse(k + "T00:00:00");
  const n = new Date();
  const today = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
  const v = isNaN(t) ? 0 : Math.max(0, Math.round((today - t) / 86400000));
  _dayCache.set(k, v);
  return v;
}
/* 2026-12-12：日期旁标注"N 天前"。原来只显示 2026-12-01，用户得自己算今天几号。 */
function dateAge(d){
  if(!d) return "";
  const n = daysSince(d);
  return n === 0 ? "（今天）" : "（" + n + "天前）";  /* 2026-12-15: 去空格，避免空格成为换行断点把"6/天前"拆开 */
}

/* 价差说明：百分比与币种无关；绝对差额按当前显示币种输出，避免 HKD 模式下仍标“¥” */
function diffHTML(it){
  /* D 组放在年份判断之前：D 组单项无香港报价，若先走 vintageMismatch 会显示“香港未标年份”，
     掩盖“预售 · 首付款制”这一更重要的口径说明。此处只影响 isPresale 的款。 */
  if(isPresale(it)){
    const ps = it.cn.presale || {};
    const MODE_CN = {deposit:"首付款制", full:"全款预付", "tax-opt":"未税/完税"};
    const modeTxt = MODE_CN[ps.mode] || "预售";
    const plat = ps.platform || it.platform || "平台";
    const R = v => typeof v === "number" ? "¥" + v.toLocaleString() : "";
    let pay;
    if(ps.mode === "deposit"){
      pay = "首付 "+R(ps.payNow)+"（服务费 "+R(ps.serviceFee)+" + 可退预付款 "+R(ps.prepayment)+"）+ 尾款 "+R(ps.balance);
    } else if(ps.mode === "full"){
      pay = "全款预付 "+R(ps.payNow);
    } else if(ps.mode === "tax-opt"){
      pay = "完税到手价 "+R(ps.payNow)+"（note 标未税价）";
    } else {
      pay = "到手价以卡片价格为准";
    }
    const ship = (typeof ps.shipCostMin === "number" && typeof ps.shipCostMax === "number")
      ? "；顺丰运费约 "+R(ps.shipCostMin)+"–"+R(ps.shipCostMax)
      : (ps.shipNote ? "；" + ps.shipNote : "");
    const arrive = ps.arrive ? "；" + ps.arrive : "";
    const refund = ps.orderRefundable === false ? "；整单不可退" : (ps.orderRefundable ? "；支持退款" : "");
    return '<div class="diff"><span class="pill nil">预售 · '+esc(modeTxt)+' · '+esc(plat)+'</span>'+
      '<div class="dnote">'+esc(pay)+esc(ship)+esc(arrive)+esc(refund)+'；不参与两地价差比较</div></div>';
  }

  /* 2026-12-14 P0：价格可信度闸门。
     note 自述"疑为标价单位/容量不符/须核实"的卡，价差常达 5-10 倍，
     属数据可疑而非真实折扣 —— 不生成"谁更便宜"结论，避免误导下单。 */
  const _sus = /疑为|疑是|待核实|须核实|需核实|标价单位|容量不符|可能不符|整箱折算|双支|双瓶|年份未锁定|年份待核|规格待核|包装待复核/.test(
    String((it.cn&&it.cn.note)||"")+String((it.hk&&it.hk.note)||"")+String(it.notes||""));
  if(_sus){
    const _g0 = gapPct(it);
    if(_g0 !== null && Math.abs(_g0) > 50){
      const _why = String((it.cn&&it.cn.note)||(it.hk&&it.hk.note)||"").replace(/^[^。]*?疑/,"疑");
      return '<div class="diff"><span class="pill nil" title="报价方自述价格可能不符（单位/容量/税费口径），需人工核实后再比较">⚠️ 待核实</span>'+
        '<div class="dnote">'+esc(_why.slice(0,90))+'</div></div>';
    }
  }

  const vm = vintageMismatch(it);
  if(vm) {
    /* 2026-12-13：无报价时只说"无报价"，不再附加年份说明（原来会拼出
       "内地无报价，不生成价差结论，不生成价差结论" 这种重复） */
    const noQuote = /无报价/.test(vm);
    /* A13 (2026-12-15)：三档统一 — 无报价只说无报价（vm 已含），其余说「不可比」 */
    return '<div class="diff"><span class="pill nil">'+(noQuote ? vm : vm+' · 不可比')+'</span>'+
      (noQuote ? '' : '<div class="dnote">年份/批次不同：国内 '+(/^NV$/i.test(it.vcn||"")?"NV":(it.vcn||"未标"))+' / 香港 '+(/^NV$/i.test(it.vhk||"")?"NV":(it.vhk||"未标"))+'，价格不可直接比较</div>')+'</div>';
  }

  const g = gapPct(it);
  if(g === null) return '<div class="diff"><span class="pill nil">数据不足 · 不可比</span>'+packNote(it)+'</div>';

  /* 2026-12-13：整箱折算价（如 6×750ml）的 p 已是"总价÷瓶数"的单瓶口径，
     因此可以与单支价直接比，但要标注整箱总价与瓶数，避免被读成单支价。 */

  const batchHint = it.batchDiff
    ? '<span class="pill nil" title="小农香槟受除渣日/批次影响，价格可比性弱">批次可能不同</span>'
    : '';
  const packHint = isPack(it)
    ? '<span class="pill nil" title="有一侧为整箱折算价，须整箱购买">整箱折算</span>'
    : '';
  const abs = Math.abs(g);
  const absCNY = Math.abs(it.cn.p - hkCNY(it));
  const absTxt = state.cur === "HKD" ? "HK$" + money(absCNY / FX) : "¥" + money(absCNY);
  if(abs <= 5) return '<div class="diff"><span class="pill near" title="香港价不含跨境运费与代购成本，多数不直邮内地">内地 / 香港 接近</span><span>价差 '+(g>0?'+':'')+g.toFixed(1)+'%</span>'+batchHint+packHint+packNote(it)+'</div>';
  const hkCheap = g > 0;
  return '<div class="diff"><span class="pill cheap" title="香港价不含跨境运费与代购成本，多数不直邮内地；价差仅供横向参考">'+(hkCheap?'香港更便宜 · 未含运费':'内地更便宜')+'</span><span>'+
    (hkCheap?'低 ':'高 ')+abs.toFixed(1)+'% · 差 '+absTxt+'</span>'+batchHint+packHint+packNote(it)+'</div>';
}

/* 2026-12-13：整箱对比摘要。整箱报价不并入单支价区间（见 offSummary 过滤），
   但在卡片上直接给出折算单价与单支差异，方便判断"买整箱划不划算"。 */
function packSummary(it){
  /* 排除已下架；并识别 p 的语义：字符串里带"/瓶"说明是每瓶价（如 y18.hk "HK$5,168 /瓶"），
     不能再 ÷6，否则会算出"便宜 62%"这种荒谬结论。 */
  const packs = (it.hk_offers || []).filter(o => o.p
    && /整箱|6\s*[×x]\s*(?:75|750)/i.test(o.spec||"")
    && !/下架|无货|Sold|sold out/i.test((o.stock||"") + (o.p||"") + (o.spec||"") + (o.note||"")));
  if(!packs.length) return "";
  const num = o => priceOf(o) || 0;
  const best = packs.reduce((a,b)=> (num(a) && num(a) <= num(b)) ? a : b);
  const raw = num(best);
  if(!raw) return "";
  const perBottle = /\/\s*瓶|\/\s*bottle/i.test(String(best.p));
  const unit = perBottle ? raw : raw / 6;
  const tot = perBottle ? raw * 6 : raw;
  const base = it.hk.p || 0;
  let tail = "";
  if(base){
    const d = (unit - base) / base * 100;
    tail = d < -1 ? "，比单支便宜 " + Math.abs(d).toFixed(1) + "%"
         : d > 1 ? "，比单支贵 " + d.toFixed(1) + "%"
         : "，与单支持平";
  }
  return '<div class="dnote" style="margin-top:6px">整箱 6×750ml ' +
    (perBottle ? '单瓶 HK$' + money(raw) + '（6 瓶约 HK$' + money(tot) + '）'
               : 'HK$' + money(tot)) +
    '（折 HK$' + money(unit) + '/瓶' + tail + '）</div>';
}

/* 2026-12-13：版本价格条带。Krug GC 有 162-174 共 12 个版本，价格 1,375–6,200（4.5 倍），
   塞表格太占空间。柱高按价格排名（40%-100%）而非绝对值，否则现售版全挤在一起看不出差异。 */
/* 2026-12-13：瑕疵款折叠块（卡片级）。
   原来只在 variants 面板里渲染，但走条带视图的卡（如 Selosse 有 8 年份 + 3 版次）根本不开面板，
   瑕疵款被吞掉。这里独立算一次，条带视图也能看到。
   分类口径：标签瑕疵 / 液面偏低 / 胶囊封口 / 包装破损 / 瓶身污损 / 其他 */
function defectBlock(it){
  const V = it.variants || {};
  const all = (V.other_years || []).concat(V.other_editions || []).concat(V.related || []);
  const ds = all.filter(o => o.defect && String(o.defect).trim());
  if(!ds.length) return "";
  const rows = ds.map(o => {
    const cur = o.currency === "CNY" ? "¥" : (o.currency === "HKD" ? "HK$" : (o.currency || "HK$") + " ");
    return '<div class="var-row">'+
      '<span class="var-label">'+esc(o.label || "")+'</span>'+
      '<span class="var-price">'+cur+money(o.p)+'</span>'+
      (o.ch ? '<span class="var-ch">'+esc(o.ch)+'</span>' : '')+
      '<span class="badge" style="font-size:10px;border-color:#c47052;color:#d08a70">'+esc(o.defect)+'</span>'+
    '</div>';
  }).join("");
  return '<details class="var-defect" style="margin-top:8px">'+
    '<summary>瑕疵款参考价（不参与比价与主价判定）· '+ds.length+' 条</summary>'+
    '<div style="padding:2px 0 4px">'+rows+'</div></details>';
}

function versionStrip(it){
  /* 2026-12-13：泛化到年份卡（other_years）+ 版次卡（other_editions）。
     统一用 label 里的数字当 x 轴：4 位=年份，3 位=版本号；同号去重后按数字升序。 */
  const V = it.variants || {};
  const raw = (V.other_years || []).concat(V.other_editions || []);
  const rows0 = raw.map(e => {
    const lab = String(e.label || "");
    const m = lab.match(/(?:19|20)\d{2}|\d{3}/);
    if(!m) return null;
    return { ed: parseInt(m[0], 10), p: e.p || 0, isMain: /主价/.test(lab) };
  }).filter(Boolean);
  if(rows0.length < 3) return "";
  const uniq = {};
  rows0.forEach(r => { if(!uniq[r.ed] || (r.p > 0 && uniq[r.ed].p === 0)) uniq[r.ed] = r; });
  const rows = Object.keys(uniq).map(k => uniq[k]).sort((a, b) => a.ed - b.ed);

  const priced = rows.filter(r => r.p > 0).sort((a, b) => a.p - b.p);
  if(priced.length < 3) return "";
  /* 收藏级阈值：最低价 ×1.6。不用中位数——菲丽宝娜 3 个老版会把中位抬到 4773，
     反而让 1998 的 5190 不算收藏级。 */
  const base = priced[0].p;
  const rankOf = {};
  priced.forEach((r, i) => { rankOf[r.ed] = i; });
  const n = priced.length;

  const cheapest = priced[0], newest = rows.filter(r => r.p > 0).slice(-1)[0],
        main = rows.find(r => r.isMain) || rows.find(r => r.p && it.hk && Math.abs(r.p - it.hk.p) < 1);
  /* 12 个版本在 400px 宽里柱顶全标价格会糊成一团，只标最便宜/主价/最新 3 个，其余 hover 看 */
  const keyEds = {};
  [cheapest.ed, newest.ed, main && main.ed].forEach(e => { if(e) keyEds[e] = 1; });

  let bars = "";
  rows.forEach(r => {
    if(!r.p){
      bars += '<div class="vstrip-col na" title="'+r.ed+' 未收录"><div class="vstrip-bar" style="height:14%"></div>'+
              '<div class="vstrip-e">'+r.ed+'</div></div>';
      return;
    }
    /* 30-86%：留出顶部价格标签与底部版本号的空间，100% 会把标签挤出容器。
       2026-12-13：手机端改 40-100%（原 30-86% 在 64px 容器里差异只有 4px，肉眼看不出高低） */
    const narrow = window.innerWidth < 640;
    const h = (narrow ? 40 : 30) + (rankOf[r.ed] / (n - 1 || 1)) * (narrow ? 60 : 56);
    const cls = r.p > base * 1.6 ? "collect" : (r.isMain ? "main" : "");
    const lbl = keyEds[r.ed]
      ? '<div class="vstrip-p">'+money(r.p)+'</div>'
      : '<div class="vstrip-p" style="visibility:hidden">0</div>';
    bars += '<div class="vstrip-col '+cls+'" title="'+r.ed+'ème HK$'+money(r.p)+'">'+ lbl +
            '<div class="vstrip-bar" style="height:'+h.toFixed(0)+'%"></div>'+
            '<div class="vstrip-e">'+r.ed+'</div></div>';
  });

  const sufOf = ed => String(ed).length === 3 ? "ème" : "";
  let tips = "最便宜 <b>" + cheapest.ed + sufOf(cheapest.ed) + " HK$" + money(cheapest.p) + "</b>";
  if(main && main.p && cheapest.p < main.p){
    tips += "（比主价低 " + ((main.p - cheapest.p) / main.p * 100).toFixed(0) + "%）";
  }
  tips += " · 最新 <b>" + newest.ed + sufOf(newest.ed) + " HK$" + money(newest.p) + "</b>";
  const na = rows.filter(r => !r.p).length;
  if(na) tips += " · " + na + " 个版本未收录";
  const collect = priced.filter(r => r.p > base * 1.6);
  if(collect.length){
    /* 2026-12-13：手机端每版本一行，避免 "164ème ¥6,200" 被拆成两行 */
    const cl = collect.map(r => r.ed + sufOf(r.ed) + " ¥" + money(r.p));
    tips += window.innerWidth < 640
      ? "<br><span style='color:#c47052'>▮ 收藏级老版</span>：年份久、存量少，溢价 2-5 倍<br>" + cl.join("<br>")
      : "<br><span style='color:#c47052'>▮ 收藏级老版</span>（" + cl.join(" / ") + "）：年份久、存量少，溢价 2-5 倍";
  }

  return '<div class="vstrip">' + bars + '</div>' +
         '<div class="vstrip-tips">💡 ' + tips + '</div>';
}

function spark(it){
  const h = (typeof H !== "undefined" && H && H[it.id]) || null;
  if(!h || h.length < 3) return ""; /* 2 点算不出趋势，只会有 0.0% 噪音 */
  const ps = h.map(x=>x[1]);
  const mn = Math.min.apply(null,ps), mx = Math.max.apply(null,ps);
  const rng = (mx - mn) || 1, W = 64, HH = 20;
  const pts = ps.map(function(p,i){
    const x = (i/(ps.length-1)*W).toFixed(1);
    const y = (HH - 1 - (p-mn)/rng*(HH-2)).toFixed(1);
    return x+","+y;
  }).join(" ");
  const last = ps[ps.length-1], first = ps[0], chg = (last-first)/first*100;
  const cls = chg > 0.05 ? "up" : (chg < -0.05 ? "down" : "flat");
  const tip = "价格历史 "+ps.length+" 次采集：" + first + " → " + last + "（区间 " + mn + "–" + mx + "）";
  return '<span class="spark '+cls+'" title="'+esc(tip)+'">'+
    '<svg viewBox="0 0 '+W+' '+HH+'" width="'+W+'" height="'+HH+'" aria-hidden="true">'+
    '<polyline points="'+pts+'" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>'+
    '</svg><em>'+(chg>0?"+":"")+chg.toFixed(1)+'%</em></span>';
}

/* 2026-12-13：品牌聚合时整组都无内地价，由品牌头部统一说明，卡内不再逐张重复。
   priceRows 是 cardHTML 内部调用的独立函数，拿不到 opts，故用模块级标志传递。 */
let SUPPRESS_CN_NOTE = false;
function priceRows(it){
  const c = state.cur;
  const priceSearchUrl = "https://www.price.com.hk/search.php?q=" +
    encodeURIComponent(it.house_en + " " + it.cuvee_en);
  const packCn = /整箱|6×|6 x|箱/.test(it.cn.spec||"");
  const packHk = /整箱|6×|6 x|箱/.test(it.hk.spec||"");
  const mo = it.mo || { p:0, currency:"MOP" };
  /* C(2026-12-16): 礼盒比主价便宜 ≥5% 时提示。
     B 规则下礼盒通常已是主价，这里是防御：漏映射 / 不同版本礼盒更便宜时，让用户看得见 */
  const giftTip = (() => {
    const hp = it.hk && it.hk.p;
    if(!hp) return "";
    let best = null;
    const cy = String(it.vintage || "");
    for(const o of (it.hk_offers||[])){
      const os_ = String(o.spec||"")+String(o.note||"");
      if(!/礼盒|gift\s*box|greenbox/i.test(os_)) continue;
      if(cy && cy !== "NV" && !os_.includes(cy)) continue;   // 年份不符（如 krug-vintage 2011 礼盒）不算更划算
      if(offerSize(o) !== 750) continue;                     // 2026-12-18：大瓶礼盒不能与单瓶主价比
      const v = priceOf(o);
      if(v > 0 && v < hp && (!best || v < best.v)) best = { v: v, ch: o.ch };
    }
    if(!best || best.v >= hp * 0.95) return "";
    return '<div class="gift-save">礼盒装更划算：' + esc(best.ch) + ' HK$' + money(best.v) +
           '（比主价省 HK$' + money(hp - best.v) + '）</div>';
  })();
  const moCNY = mo.p ? mo.p * FX : 0;

  /* 2026-12-12：多报价摘要。原来 hk_offers 只在「明细」展开里，用户以为"其他年份没显示"。
     现在价格行下面直接给一行：另有 N 个报价 · 最低–最高 · 含哪些年份 */
  const offSummary = (it) => {
    /* 2026-12-12：优先读 variants.other_years（结构化年份），没有再退回 hk_offers。
       原来只读 offers，Krug/DP 这类"同款多年份"的年份梯度看不出来。 */
    const vy = (((it.variants || {}).other_years) || []).filter(v => v && v.p > 0);
    if(vy.length >= 2){
      const ps = vy.map(v => v.p);
      const lo = Math.min.apply(null, ps), hi = Math.max.apply(null, ps);
      const labels = vy.map(v => String(v.label || "")).filter(Boolean).sort();
      const range = lo === hi ? money(lo) : money(lo) + '–' + money(hi);
      return '<div class="dnote">另有 ' + vy.length + ' 个年份 · HK$' + range +
             ' · 含 ' + labels.join("/") + '（点「明细」看逐年报价与来源）</div>';
    }
    const arr = it.hk_offers;
    if(!arr || arr.length < 2) return "";
    /* 2026-12-13：整箱报价（6×750ml）不能并入单支价区间，否则凯歌黄牌会显示 "HK$284–1,788"
       2026-12-18：大瓶/半瓶同理（1.5L 是 2 倍多的价），一并排除出"单支价区间" */
    const valid = arr.filter(o => o.p && !/下架|无货/.test((o.stock||"") + (o.p||""))
      && !/整箱|6\s*[×x]\s*(?:75|750)/i.test(o.spec||"")
      && offerSize(o) === 750);
    if(valid.length < 2) return "";
    const ps = valid.map(priceOf).filter(v => v > 0);
    if(!ps.length) return "";
    const lo = Math.min.apply(null, ps), hi = Math.max.apply(null, ps);
    const yrs = [];
    valid.forEach(o => {
      const m = String(o.spec||"").match(/(19|20)\d{2}/);
      if(m && yrs.indexOf(m[0]) < 0) yrs.push(m[0]);
    });
    yrs.sort();
    const yrTxt = yrs.length > 1 ? " · 含 " + yrs.join("/") + " 年份" : "";
    const range = lo === hi ? money(lo) : money(lo) + '–' + money(hi);
    return '<div class="dnote">另有 ' + (valid.length - 1) + ' 个报价 · HK$' + range + yrTxt + '（点「明细」看全部）</div>';
  };

  /* MO: 三地最低价地区（仅用于移动端默认展开，不生成跨地价差结论）
     FIX: P2-2 已符合，此处补注释说明——primary 只在 p>0 中选最低，p===0 不参与；三地全为 0 时 primary 为空串，三行均不带 primary 类 */
  const vals = { cn: it.cn.p || 0, hk: hkCNY(it), mo: moCNY };
  let primary = "", min = Infinity;
  ["cn","hk","mo"].forEach(k=>{ if(vals[k] > 0 && vals[k] < min){ min = vals[k]; primary = k; } });
  const rowCls = k => "prow " + k + (primary === k ? " primary" : "");
  const pid = k => "pm-" + esc(it.id) + "-" + k;
  const expBtn = k => '<button class="pexp" type="button" aria-expanded="false" aria-controls="'+pid(k)+'">明细</button>';

  let cnHTML, hkHTML, moHTML;

  if(it.cn.p){
    const isPresale = !!it.cn.presale;
    const cnLbl = isPresale ? "预售到手" : "国内最低";
    const cnMain = c==="CNY" ? "¥"+money(it.cn.p) : "HK$"+money(it.cn.p/FX);
    const cnAlt  = c==="CNY" ? "" : " · 约¥"+money(it.cn.p);
    const cnDirect = isProduct(it.cn);
    const cnHref = esc(safeUrl(it.cn.url) || "#");
    const cnHost = esc(host(it.cn.url));
    const cnBtn = (isPresale && !it.cn.url)
      ? '<span class="na" role="note">微信小程序内查看</span>'
      : '<a class="btn" href="'+cnHref+'" target="_blank" rel="noopener noreferrer" aria-label="'+(cnDirect?'去购买':'查看来源')+'（'+cnHost+'）">'+
        (cnDirect?'去购买 ↗':'查看来源 ↗')+'</a><span class="dom">'+cnHost+'</span>';
    const [shipLo, shipHi] = String(it.cn.shipCostRange||"").split("-").map(Number);
    const cnShip = (isPresale && shipLo && shipHi)
      ? '<span class="conv"> · 含运费约¥'+money(it.cn.p + shipLo)+'–¥'+money(it.cn.p + shipHi)+'（运费 ¥'+shipLo+'–'+shipHi+'）</span>'
      : '';
    cnHTML = '<div class="'+rowCls("cn")+'"><span class="lbl">'+cnLbl+'</span><span class="amt'+(primary==='cn'?' gold':'')+'">'+cnMain+(packCn?'*':'')+'</span>'+ /* F2-fix2: 金色指向真实最低价，不再固定内地 */
      (cnAlt?'<span class="conv">'+cnAlt+'</span>':'')+ cnShip + (SRC_TXT[it.cn.sourceType]?'<span class="srcbadge">'+SRC_TXT[it.cn.sourceType]+'</span>':'') + expBtn("cn") +
      '<div class="pmore" id="'+pid("cn")+'">'+cnBtn+'<span class="pdate">'+esc(it.cn.date)+'<wbr>'+dateAge(it.cn.date)+'</span></div>'+
      '<div class="ch">'+esc(it.cn.ch)+'</div>'+
      (it.cn.note?'<div class="dnote">'+esc(it.cn.note)+'</div>':'')+'</div>'; /* EDIT: 2026-12-09 有价主价行补渲染 note */
  } else if(it.group === "C" && !(it.cn_offers || []).length) {
    /* 2026-12-13：小农组 11/12 无内地报价，由组头统一说明（见 render 的 C 组分支），
       卡内不再逐张渲染"国内最低 无正规零售渠道"占高度 */
    cnHTML = "";
  } else {
    /* 2026-12-13：note 标了「无正规零售渠道」时，标题改掉——原来一律显示"未查到"，
       读起来像我们没查，实际是内地没有该酒款的一手零售。 */
    const noCnCh = /无正规零售渠道/.test((it.cn && it.cn.note) || "");
    cnHTML = '<div class="prow cn"><span class="lbl">国内最低</span><span class="na">'+
      (noCnCh ? '无正规零售渠道' : '未查到可点击购买链接')+'</span>'+
      /* 2026-12-13：标题行已写"无正规零售渠道"，note 去掉同样前缀，避免一句说两遍；
         品牌聚合时整组都无内地价，则由品牌头部统一说明（opts.suppressCn），卡内不再重复 */
      (it.cn.note && !SUPPRESS_CN_NOTE ? '<div class="dnote">'+esc(String(it.cn.note).replace(/^无正规零售渠道\s*[·•]\s*/, ""))+'</div>':'')+'</div>';
  }

  if(it.hk.p){
    const hkMain = "HK$"+money(it.hk.p);
    const hkAlt  = c==="CNY" ? " · 约¥"+money(hkCNY(it)) : "";
    const hkDirect = isProduct(it.hk);
    const hkHref = esc(safeUrl(it.hk.url) || "#");
    const hkHost = esc(host(it.hk.url));
    hkHTML = '<div class="'+rowCls("hk")+'"><span class="lbl">香港最低</span><span class="amt'+(primary==='hk'?' gold':'')+'">'+hkMain+(packHk?'*':'')+'</span>'+
      /* C(2026-12-16): 主价本身是礼盒（B 规则下常见）时，价格旁也打"礼盒"标 */
      (/礼盒|gift\s*box/i.test(String(it.hk.spec||""))?'<span class="giftbadge">礼盒</span>':'')+
      spark(it) + /* F2-fix2: 金色指向真实最低价，不再固定内地 */
      (hkAlt?'<span class="conv">'+hkAlt+'</span>':'')+ expBtn("hk") +
      '<div class="pmore" id="'+pid("hk")+'">'+
        '<a class="btn sec" href="'+hkHref+'" target="_blank" rel="noopener noreferrer" aria-label="'+(hkDirect?'查看酒商':'查看来源')+'（'+hkHost+'）">'+
        (hkDirect?'查看酒商 ↗':'查看来源 ↗')+'</a>'+
        '<span class="dom">'+hkHost+'</span><span class="pdate">'+esc(it.hk.date)+'<wbr>'+dateAge(it.hk.date)+'</span>'+
        '<a class="btn sec" href="'+priceSearchUrl+'" target="_blank" rel="noopener noreferrer">price.com.hk 更多报价 ↗</a>'+
      '</div>'+
      offSummary(it) +
      giftTip +
      sizesLine(it) +
      '<div class="ch">'+esc(it.hk.m)+'</div>'+
      (it.hk.note?'<div class="dnote">'+esc(it.hk.note)+'</div>':'')+'</div>'; /* EDIT: 2026-12-09 有价主价行补渲染 note */
  } else {
    if(isPresale(it)){
      hkHTML = '<div class="prow hk"><span class="lbl">香港报价</span><span class="na">内地预售商品，不适用香港比价</span></div>';
    } else {
      hkHTML = '<div class="prow hk"><span class="lbl">香港最低</span><span class="na">未查到稳定公开报价</span>'+
        (it.hk.note?'<div class="dnote">'+esc(it.hk.note)+'</div>':'')+
        '<div class="ch"><a class="btn sec" href="'+priceSearchUrl+'" target="_blank" rel="noopener noreferrer">在 price.com.hk 搜索报价 ↗</a></div></div>';
    }
  }

  /* 2026-12-13：澳门维度整体砍掉（46/50 张无价，纯噪音）。data.js 里 mo 数据保留，
     将来要恢复只需把下面这行改回原来的 if/else 渲染块。 */
  moHTML = "";

  /* ASTRA: WS 均价仅参考，不参与价差 / gap 排序 / pill.cheap / 三地最低价 */
  const ws = it.ws || { avg:0, currency:"USD", volume_ml:750 };
  /* FIX: P3-2 WS 行守卫：仅 wsCNY>0 才渲染 .wsrow，否则整行不输出（不显示“未查到”占位）；
     ws.avg>0 且 ws_vintages 非空时，其他年份均价走详情折叠懒渲染（detailsHTML 处已有实现，无需重复加） */
  const wsHTML = wsCNY(it) > 0
    ? '<div class="wsrow"><span class="lbl">WS 均价</span><span>≈ ¥'+money(wsCNY(it))+
      '（'+esc(ws.currency)+' '+money(ws.avg)+'，ex-tax，'+(ws.volume_ml||750)+'ml）</span>'+
      (ws.date?'<span>· '+esc(ws.date)+'</span>':'')+'</div>'
    : '';

  return '<div class="prices">'+cnHTML+hkHTML+moHTML+wsHTML+'</div>'+freshHTML(it)+buyWarnHTML(it);
}

/* 2026-12-14: 已过峰值款在价格旁明确劝阻饮用购买。
   原来只在 aging badge 写"已过峰值"，但 Salon 1959 标价 HK$74,700 旁无任何提示，
   容易被当成可饮用的高端货买走。这里只说事实（已过峰值 + 仅收藏意义），不评价价格。 */
/* 2026-12-14: 报价陈旧度。香港报价全部带采集日期（180 条，最新 12-14），
   但 >7 天的 13 款在页面上看不出"这个价是两周前核实的"。
   价格库最怕的不是贵，是不知道多旧——所以把核实日期直接印在价格下面。
   >30 天转红（红色已校验 5.89:1，琥珀 8.77:1，均达 AA）。 */
function freshHTML(it){
  const ds = (it.hk_offers || []).map(o => o.date)
    .filter(d => /^\d{4}-\d{2}-\d{2}/.test(d || "")).sort();
  if(!ds.length) return "";
  const latest = ds[ds.length - 1];
  const t = Date.UTC(+latest.slice(0,4), +latest.slice(5,7)-1, +latest.slice(8,10));
  const days = Math.floor((Date.now() - t) / 864e5);
  if(!(days > 7)) return "";
  const lvl = days > 30 ? "old" : "warn";
  return '<div class="fresh '+lvl+'" title="香港报价最后核实日期，'+days+' 天前">'+
    esc(latest)+' 核实 · 已 '+days+' 天</div>';
}

function buyWarnHTML(it){
  if(!/已过峰值/.test(String(it.aging||""))) return "";
  return '<div class="buy-warn" role="note" title="'+esc(it.aging||"")+'">'+
    '<b>不建议饮用购买</b><span>已过适饮峰值，仅具收藏／拍卖意义</span></div>';
}

/* 2026-12-18：容量识别。优先读结构化 o.size，没有就从 spec/note 文本兜底。
   默认 750 —— 主价与比价只认 750ml，大瓶/半瓶只在明细里展示并打标。 */
const SIZE_RULES = [
  [15000, /15\s*l\b|nabuchodonosor|nebuchadnezzar/i],
  [18000, /18\s*l\b/i],
  [12000, /12\s*l\b|balthazar/i],
  [9000,  /9\s*l\b|salmanazar/i],
  [6000,  /6\s*l\b|mathusalem|methuselah/i],
  [3000,  /3\s*l\b|jeroboam|300\s*cl/i],
  [1500,  /1[.,]5\s*l\b|magnum|150\s*cl/i],
  [375,   /375\s*ml|37[.,]5\s*cl|half\s*bottle|半瓶|小瓶/i]
];
function offerSize(o){
  if(o && o.size) return Number(o.size);
  /* 只认 spec，**绝不读 note**：note 里经常提到别的容量（"疑 375ml 半瓶"、"1.5L 装 HK$945"），
     读了会把 750ml 报价误判成大瓶 —— 2026-12-18 实测 Delamotte 613 / PJ 398 就是这么错标的。 */
  const s = String((o && o.spec) || "");
  for(const [ml, rx] of SIZE_RULES){ if(rx.test(s)) return ml; }
  return 750;
}
function sizeLabel(ml){
  if(ml === 375) return "375ml";
  if(ml === 750) return "750ml";
  return (ml / 1000) + "L";
}
/* 2026-12-18：从 offer 的 p 串里取价。**不能**用 replace(/[^\d.]/g,"") ——
   "HK$686（1.5L）" 会被剥成 6861.5（把容量 1.5 也算进价格）。必须只取第一个数字段。 */
function priceOf(o){
  const m = String((o && o.p) || "").match(/(?:HK\$|US\$|¥|€|\$)?\s*([\d,]+(?:\.\d+)?)/);
  return m ? parseFloat(m[1].replace(/,/g, "")) : NaN;
}
/* 2026-12-18 Step 2：卡内"其他容量"汇总。只统计有货且有价的非 750 报价，
   主价口径不受影响（大瓶不进主价、不进比价、不进历史）。 */
/* 2026-12-18：整箱/多支装倍数。offerSize 只认单瓶容量，遇到 "6×750ml 整箱" 会返回 750，
   整箱价就被当成单瓶价 —— 跨店价差会算出 500%+ 的假价差（实测 Veuve YL 285→1,788、
   Charles Heidsieck 314→1,979、Bollinger 400→2,268 全是 6 支箱装）。
   这里把倍数单独取出来，凡 packCount>1 一律不进单瓶比价。 */
const PACK_RE = /(\d+)\s*[×xX*]\s*(\d+(?:\.\d+)?)\s*(ml|cl|l)\b/i;
function packCount(o){
  const s = String((o && o.spec) || "");
  const m = s.match(PACK_RE);
  if(m) return Math.max(1, Number(m[1]));
  const m2 = s.match(/(\d+)\s*[支瓶]\s*(?:装|箱|套)/);
  return m2 ? Math.max(1, Number(m2[1])) : 1;
}
const isMultiPack = o => packCount(o) > 1;

/* 2026-12-18：跨店价差 —— 同款、同规格（750ml 单瓶）、同批次内的最低/最高价。
   ① 只取 750ml 单瓶：整箱/大瓶不进（否则价差虚高）
   ② 按批次分组：hk_offers 常混着 "750ml · 2020" 与 "750ml · NV"，
      直接取 min/max 会把 2020 版和 NV 版比出 30% 假价差
   ③ 取"报价条数最多的那一组"，≥2 家才算；再剔除 > 组内中位 2.5 倍的离群值
      （数据里仍有未标整箱的高价，宁可少算也不错算）
   只做展示与筛选，不改主价、不进历史、不进两地价差。 */
/* 2026-12-19：分组键从「只取年份」收紧为「spec 归一后完全一致」。
   只按年份分会把三种东西混成一组，实测出三条假价差：
     Jacquesson「Cuvée 743 / 743 延迟除渣 / Cuvée 748」→ 743 和 748 是不同编号
     Ulysse Collin「2019 / NV / Les Maillons V19」→ 不同地块
     PJ Belle Époque「2013 / 2014 Rosé 礼盒 / 2013 GreenBox」→ 不同款式
   现在把容量去掉后整串比，未标批次按 nv 归（256 条 hk_offers 里 53 条只写 "750ml"）。 */
function specBatchKey(o){
  let t = String((o && o.spec) || "").toLowerCase().replace(/\s+/g, " ").trim();
  t = t.replace(/^(750\s*ml|75\s*cl)\s*[·|]?\s*/, "");          /* 去容量 */
  t = t.replace(/\bnv\b|non[- ]vintage/g, "nv");
  t = t.replace(/[·|]/g, " ").replace(/\s+/g, " ").trim();
  return t || "nv";
}
/* 缓存：同一张卡会被排序、组头、卡面各调一次，WeakMap 以卡对象为键，D 是常量不会变 */
const _spCache = new WeakMap();
function shopSpread(it){
  if(_spCache.has(it)) return _spCache.get(it);
  const res = _shopSpread(it);
  _spCache.set(it, res);
  return res;
}
function _shopSpread(it){
  const pool = (it.hk_offers || []).filter(o =>
    offerSize(o) === 750 && !isMultiPack(o) && o.p && priceOf(o) > 0 &&
    !/下架|无货|售罄|缺货|已售|Sold/i.test(String(o.stock || "") + String(o.p || ""))
  );
  if(pool.length < 2) return null;
  const g = new Map();
  for(const o of pool){
    const k = specBatchKey(o);
    if(!g.has(k)) g.set(k, []);
    g.get(k).push(o);
  }
  const best = [...g.values()].sort((a, b) => b.length - a.length)[0];
  if(!best || best.length < 2) return null;
  const sorted = best.map(o => ({ p: priceOf(o), ch: o.ch })).sort((a, b) => a.p - b.p);
  const med = sorted[Math.floor(sorted.length / 2)].p;
  const kept = sorted.filter(x => x.p <= med * 2.5);
  if(kept.length < 2) return null;
  const lo = kept[0], hi = kept[kept.length - 1];
  if(!(hi.p > lo.p)) return null;
  return { lo: lo.p, hi: hi.p, n: kept.length, save: hi.p - lo.p,
           pct: (hi.p - lo.p) / lo.p * 100, lowCh: lo.ch, highCh: hi.ch,
           batch: specBatchKey(best[0]) };
}

/* 卡面一行：同款跨店价差。≥20% 用金色标出来（这才是"值得跑一趟"的款）。
   完整报价明细不在这里展开，点卡片看「香港酒商 offer」。 */
/* 2026-12-24：单点依赖明示。原来 shopSpread 在"只有 1 家渠道"时返回 null，
   spreadLine 拿到 null 就返回 ""，页面什么都不显示 —— 用户会以为"这款没有价差"，
   实际是"根本没法比价"。实测 66 张有港价的卡里 40 张属于这种情况（61%）。
   比价站的核心承诺是"帮你比过价"，沉默等于暗示已经比过，会误导下单。 */
function singleSourceLine(it){
  if(!(it.hk && it.hk.p > 0)) return "";
  const ch = new Set();
  for(const o of (it.hk_offers || [])){
    if(offerSize(o) !== 750 || isMultiPack(o)) continue;
    if(!o.p || priceOf(o) <= 0) continue;
    if(/下架|无货|售罄|缺货|已售|Sold/i.test(String(o.stock || "") + String(o.p || ""))) continue;
    ch.add(String(o.ch || "").replace(/（price\.com\.hk）/,""));
  }
  ch.add(String(it.hk.m || "").replace(/（price\.com\.hk）/,""));
  ch.delete("");
  /* ≥2 家但 shopSpread 仍返回 null = 不同批次/规格，属另一类口径问题，这里不越界 */
  if(ch.size > 1) return "";
  const who = [...ch][0] || "";
  /* 措辞要点：说的是"没法横向比价"，不是"价格不可信" —— 数据是真的，只是覆盖面窄。
     渠道名卡片右侧已显示，这里不重复，保证窄卡一行放得下。 */
  const tip = "该款在香港仅查到 1 家渠道的 750ml 报价" + (who ? "（" + who + "）" : "") +
    "，没有第二家可比，因此无法形成跨店价差。价格本身是该渠道的真实报价，" +
    "下单前建议自行核实库存与运费。";
  return '<div class="spread single" title="' + esc(tip) + '">' +
    '<span>仅 1 家渠道报价</span>' +
    '<span class="sp-tag-dim">无法横向比价</span></div>';
}

function spreadLine(it){
  const s = shopSpread(it);
  if(!s) return singleSourceLine(it);
  const hot = s.pct >= 20;
  const bt = s.batch === "nv" ? " · NV"
           : (/^(19|20)\d{2}$/.test(s.batch) ? " · " + s.batch + " 版" : "");
  return '<div class="spread' + (hot ? ' hot' : '') + '" title="同款同规格（750ml 单瓶）'+s.n+' 家报价'+bt+
    '：最低 '+esc(s.lowCh)+' HK$'+money(s.lo)+'，最高 '+esc(s.highCh)+' HK$'+money(s.hi)+
    '，差价 HK$'+money(s.save)+'。整箱与大瓶已排除。">'+
    '<span>同款 '+s.n+' 家'+bt+'</span>'+
    '<b>HK$'+money(s.lo)+'–'+money(s.hi)+'</b>'+
    (hot ? '<span class="sp-tag">最高贵 '+Math.round(s.pct)+'%</span>'
         : '<span>价差 '+Math.round(s.pct)+'%</span>')+
    '</div>';
}

function otherSizes(it){
  const acc = new Map();
  for(const o of (it.hk_offers || [])){
    const sz = offerSize(o);
    if(sz === 750) continue;
    if(!o.p || /下架|无货|售罄|缺货/i.test(String(o.stock||"") + String(o.p||""))) continue;
    const v = priceOf(o);
    if(!(v > 0)) continue;
    const cur = acc.get(sz);
    if(cur){ cur.n++; if(v < cur.low) cur.low = v; }
    else acc.set(sz, { size: sz, low: v, n: 1 });
  }
  return [...acc.values()].sort((a, b) => a.size - b.size);
}
function sizesLine(it){
  const arr = otherSizes(it);
  if(!arr.length) return "";
  const txt = arr.map(s => sizeLabel(s.size) + ' <b>HK$' + money(s.low) + '</b>').join(' · ');
  const n = arr.reduce((a, s) => a + s.n, 0);
  return '<div class="sizes" title="非 750ml 标准瓶，共 ' + n + ' 个报价，价格不与单瓶直接比较；展开「明细」查看">另有 ' +
         txt + '</div>';
}

function offerHTML(o, kind){
  /* 徽标文案统一走顶层 SRC_TXT（2026-12-15） */
  const srcTxt = SRC_TXT[o.sourceType] || "";
  const isGift = /礼盒|gift\s*box|greenbox|禮盒/i.test(String(o.spec||"")+String(o.note||""));
  const sz = offerSize(o);
  const szBadge = sz !== 750
    ? '<span class="szbadge" title="非 750ml 标准瓶，价格不可与单瓶直接比较">'+sizeLabel(sz)+'</span>' : '';
  return '<div class="offer"><div class="ol1"><span class="op">'+esc(o.p)+'</span><span class="os">'+esc(o.spec)+'</span>'+
    szBadge+(isGift?'<span class="giftbadge">礼盒</span>':'')+(srcTxt?'<span class="srcbadge">'+srcTxt+'</span>':'')+'</div>'+
    '<div class="om">'+esc(o.ch)+'</div>'+
    '<div class="on">税费/运费：'+esc(o.tax)+' ｜ 库存：'+esc(o.stock)+' ｜ 查询：'+esc(o.date)+'</div>'+
    (o.note?'<div class="on">备注：'+esc(o.note)+'</div>':'')+
    (o.url?'<div class="oa"><a class="btn '+(kind==='hk'||kind==='mo'||isSrc(o.url)?'sec':'')+'" href="'+esc(safeUrl(o.url)||"#")+'" target="_blank" rel="noopener noreferrer">'+(isSrc(o.url)?'查看来源':(kind==='hk'||kind==='mo'?'查看酒商':'去购买'))+' ↗</a><span class="dom">'+esc(host(o.url))+'</span></div>':'')+
    '</div>';
}

/* ASTRA: 详情与 ws_vintages 首次展开时才生成，避免 iPhone 一次性挂载 38 份 offer DOM */
function detailsHTML(it){
  const moOffers = it.mo_offers || [];
  const wsv = it.ws_vintages || [];
  return '<h4>国内渠道 offer（'+it.cn_offers.length+'）</h4>'+
    (it.cn_offers.length?it.cn_offers.map(o=>offerHTML(o,'cn')).join(''):'<div class="on">未查到</div>')+
    '<h4 class="hk">香港酒商 offer（'+it.hk_offers.length+'）</h4>'+
    (function(){
      /* 2026-12-18 Step 2：750ml 在前，其他容量单独成组（避免大瓶价混进单瓶列表） */
      const all = it.hk_offers || [];
      if(!all.length) return isPresale(it) ? '<div class="on">内地预售商品，不适用香港比价</div>' : '<div class="on">未查到</div>';
      const btl = all.filter(o => offerSize(o) === 750);
      const oth = all.filter(o => offerSize(o) !== 750).sort((a, b) => offerSize(a) - offerSize(b));
      return btl.map(o => offerHTML(o, 'hk')).join('') +
        (oth.length
          ? '<div class="szgrp">其他容量（'+oth.length+'）<span>非 750ml 标准瓶，价格不与单瓶比较</span></div>' +
            oth.map(o => offerHTML(o, 'hk')).join('')
          : '');
    })()+
    '<h4 class="mo">澳门渠道 offer（'+moOffers.length+'）</h4>'+
    (moOffers.length?moOffers.map(o=>offerHTML(o,'mo')).join(''):'<div class="on">未查到</div>')+
    siblingsHTML(it)+
    variantHTML(it)+
    (wsv.length?'<details class="wsv"><summary>WS 其他年份均价（'+wsv.length+'）</summary><div class="wsv-body"></div></details>':'')+
    (it.notes?'<div class="notes">备注：'+esc(it.notes)+'</div>':'');
}

/* VARIANT: 同款不同版本折叠块（跨版本参考价，不参与三地比价）
   DEFECT: 数据层单数组 + defect 字段；渲染分 var-clean（干净品）/ var-defect（瑕疵品，默认收起）
   硬规则：瑕疵品区块只逐个列，不算最低价、不显参考区间、不做任何 summary；primary/min 只从干净品算 */
function variantHTML(it){
  const v = it.variants; if(!v) return '';
  const oy = v.other_years||[], oe = v.other_editions||[], rl = v.related||[];
  const total = oy.length + oe.length + rl.length;
  if(total === 0) return '';
  if(total < 2) return '<div class="notes">版本数据不足，下一轮补采</div>';
  const pn = o => typeof o.p === 'number' ? o.p : (parseFloat(String(o.p||'').replace(/[^0-9.]/g,''))||0);
  const flagged = o => /待核/.test(o.note||'');
  const isDefect = o => !!(o.defect && String(o.defect).trim());
  const isPresale = o => /预售|首付款|全款预付/.test((o.note||'')+(o.ch||''));
  /* 币种：原价 o.currency 缺省按 HKD（历史数据）；MOP 与 HKD 1:1 */
  const curOf = o => (o.currency || 'HKD');
  const toCNY = o => { const c=curOf(o), v=pn(o); return c==='HKD'||c==='MOP' ? v*FX : c==='USD' ? v*USD_TO_CNY : c==='EUR' ? v*EUR_TO_CNY : v; };
  const SYM = {CNY:'¥', HKD:'HK$', MOP:'MOP$', USD:'US$', EUR:'€'};
  const fmtCur = o => SYM[curOf(o)] + pn(o).toLocaleString();
  /* 非 CNY 追加 ≈¥ 折算；CNY 原生不追加 */
  const priceText = o => {
    if(pn(o) <= 0) return '无';
    const base = fmtCur(o);
    return curOf(o)==='CNY' ? base : base + ' <span style="opacity:.7">≈¥'+Math.round(toCNY(o)).toLocaleString()+'</span>';
  };
  const all = oy.concat(oe).concat(rl);

  /* 瑕疵品完全不参与 primary / min 判定；预售/首付款款也不参与 min */
  const clean = all.filter(o => !isDefect(o));
  const defects = all.filter(o => isDefect(o));
  const valid = clean.filter(o => pn(o) > 0 && !flagged(o) && !isPresale(o));
  /* 跨版本最低统一折 CNY 比较 */
  const minObj = valid.length ? valid.reduce((a,b)=> toCNY(a)<=toCNY(b)?a:b) : null;

  /* 排序：other_years 按年份降序；other_editions 按 label 数字降序；无价置底；不再按价格排 */
  const yearOf = o => { const m=String(o.label||'').match(/(19|20)\d{2}/); return m?+m[0]:-Infinity; };
  const numIn = o => { const m=String(o.label||'').replace(/(19|20)\d{2}/,'').match(/\d+/); return m?+m[0]:-Infinity; };
  const byNumDesc = key => (a,b) => {
    const pa=pn(a)>0, pb=pn(b)>0;
    if(pa!==pb) return pa?-1:1;          // 有价优先
    const va=key(a), vb=key(b);
    if(va!==vb) return vb-va;
    return String(a.label||'').localeCompare(String(b.label||''));
  };
  const desc = byNumDesc(yearOf);          // 兼容既有 grp 调用
  /* 瑕疵块排序：按年份/版次降序（有价按价降序，无价置底），刻意不强调"最便宜" */
  const descDefect = arr => arr.slice().sort((a,b)=>{
    const pa = pn(a), pb = pn(b);
    if(pa>0 && pb>0) return pb-pa;
    if(pa>0) return -1;
    if(pb>0) return 1;
    return String(b.label||'').localeCompare(String(a.label||''));
  });

  const dateTxt = o => o.date ? '<span style="opacity:.55;font-size:var(--fs-xs)">'+esc(o.date)+'</span>' : '';
  /* 来源徽标文案走顶层 SRC_TXT（2026-12-15 去重）；urlType==="product" 不显示 */
  const srcbadge = o => {
    if(o.urlType === "product") return "";
    const t = SRC_TXT[o.sourceType];
    return t ? ' <span class="srcbadge">'+esc(t)+'</span>' : "";
  };
  const row = o => {
    const hasP = pn(o) > 0;
    const isMain = /主价/.test(o.note||'');
    return '<div class="var-row'+(hasP?'':' no-price')+'">'
      + '<span class="var-label">'+esc(o.label||'')
      + (isMain?' <span style="font-size:var(--fs-2xs);color:var(--gold);border:1px solid var(--gold-dim);border-radius:var(--r-pill);padding:0 6px;font-weight:600">主价</span>':'')+'</span>'
      + '<span class="var-price" style="white-space:nowrap;font-variant-numeric:tabular-nums">'+priceText(o)+'</span>'
      + (hasP?'<span class="var-ch">'+esc(o.ch||'')+(o.note&&!isMain?'（'+esc(o.note)+'）':'')+'</span>'+srcbadge(o)+dateTxt(o):'')
      + (hasP&&o.url?'<a class="var-link" href="'+esc(o.url)+'" target="_blank" rel="noopener">查看来源</a>':'')
      + '</div>';
  };

  /* 瑕疵行：版次·瑕疵简称 | 价格 | 渠道 | [瑕疵] 徽标 | 链接 —— 逐行，无汇总 */
  const drow = o => {
    const hasP = pn(o) > 0;
    const short = String(o.defect||'').trim();
    return '<div class="var-row">'
      + '<span class="var-label">'+esc(o.label||'')
      + ' <span class="defect-badge">'+esc(short)+'</span></span>'
      + '<span class="var-price">'+priceText(o)+'</span>'
      + '<span class="var-ch">'+esc(o.ch||'')+'</span>'+srcbadge(o)+dateTxt(o)
      + (o.url?'<a class="var-link" href="'+esc(o.url)+'" target="_blank" rel="noopener">查看来源</a>':'')
      + '</div>';
  };

  const cap = t => '<div style="margin:7px 0 2px;font-weight:600;opacity:.85">'+t+'</div>';
  const grp = (t,arr,key) => arr.length ? cap(t+'（'+arr.length+'）') + arr.slice().sort(byNumDesc(key)).map(row).join('') : '';

  /* 跨版本最低统一折 CNY 后展示（多币种可比） */
  /* 必修2：按 kind 分组 year/edition/cuvee/base；head 只统计 year+edition */
  const KIND_ED = /P2|P3|除渣|礼盒|Vinothèque|Late Release|Collection|L\.?V\.?|Édition|Edition|It[ée]ration/i;
  const classify = o => {
    const L = String(o.label||'');
    if(/Base\s*20\d{2}/i.test(L)) return 'base';
    if(KIND_ED.test(L)) return 'edition';
    if(/(19|20)\d{2}/.test(L)) return 'year';
    return 'cuvee';
  };
  const nonDef = all.filter(o=>!isDefect(o));
  const gYear = nonDef.filter(o=>classify(o)==='year');
  const gEd   = nonDef.filter(o=>classify(o)==='edition');
  const gCuv  = nonDef.filter(o=>classify(o)==='cuvee');
  const gBase = nonDef.filter(o=>classify(o)==='base');
  const yearEdValid = gYear.concat(gEd).filter(o=>pn(o)>0 && !flagged(o) && !isPresale(o));
  const yearEdMin = yearEdValid.length ? yearEdValid.reduce((a,b)=> toCNY(a)<=toCNY(b)?a:b) : null;
  const hasYE = gYear.length || gEd.length;
  const head = hasYE
    ? '<div style="margin:2px 0 6px;font-size:var(--fs-xs);opacity:.86">跨版本参考最低：'
      + (yearEdMin ? fmtCur(yearEdMin)+'（'+esc(yearEdMin.label||'')+'）· 约¥'+Math.round(toCNY(yearEdMin)).toLocaleString() : '—')
      + '</div>'
    : '';

  const defectBlock = defects.length
    ? '<details class="var-defect"><summary>瑕疵品参考价（不参与比价与主价判定）</summary>'
      + '<div style="padding:2px 0 4px">'
      + descDefect(defects).map(drow).join('')
      + '</div></details>'
    : '';

  const sumTitle = hasYE ? '其他版本（跨版本参考价，不参与三地比价）'
    : gCuv.length ? '同门其他款（参考价，不参与三地比价）'
    : gBase.length ? '其他基酒年份（参考价，不参与三地比价）'
    : '其他版本（跨版本参考价，不参与三地比价）';
  return '<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600">'+sumTitle
    + (it.id === 'jacquesson-cuvee-743' ? ' · 主价对应 743 号' : '')+'</summary>'
    + '<div class="var-clean" style="padding:4px 0 2px">'+head
    + grp('其他年份', gYear, yearOf)
    + grp('其他版次/系列', gEd, numIn)
    + grp('同门其他款', gCuv, yearOf)
    + grp('其他基酒年份', gBase, yearOf)
    + '</div>'
    + defectBlock
    + '</details>';
}

/* ASTRA: 卡片首次展开时填充详情，ws_vintages 再按需填充 */
function fillDetails(card){
  const box = card.querySelector(".details");
  if(!box || box.dataset.loaded === "1") return;
  const it = D.find(x => x.id === card.dataset.id);
  if(!it) return;
  box.innerHTML = detailsHTML(it);
  box.dataset.loaded = "1";
  box.querySelectorAll(".wsv").forEach(d=>{
    d.addEventListener("toggle", ()=>{
      if(!d.open || d.dataset.loaded === "1") return;
      const src = D.find(x => x.id === card.dataset.id);
      const body = d.querySelector(".wsv-body");
      if(!src || !body) return;
      body.innerHTML = (src.ws_vintages||[]).map(v=>
        '<div class="on">'+esc(v.vintage)+'：≈ ¥'+money(Number(v.avg||0) * wsRate(v.currency||"USD"))+
        '（'+esc(v.currency||"USD")+' '+money(v.avg||0)+'）</div>').join('');
      d.dataset.loaded = "1";
    });
  });
}

function cardHTML(it, opts){
  SUPPRESS_CN_NOTE = !!(opts && opts.suppressCn);
  const _c = chgPct(it);
  /* 只显示涨/跌（<0.05% 视为持平不占位 —— 24/26 都挂"持平"会变噪音） */
  const chgBadge = (_c == null || Math.abs(_c) < 0.05) ? "" :
    (_c > 0 ? '<span class="badge chg up" title="较上次采集 +'+_c.toFixed(1)+'%">↑ '+_c.toFixed(1)+'%</span>'
            : '<span class="badge chg down" title="较上次采集 '+_c.toFixed(1)+'%">↓ '+Math.abs(_c).toFixed(1)+'%</span>');
  const both = it.cn.p && it.hk.p;
  /* 2026-12-12：onlyHk 有价≠数据不足。原来只要缺一边就打"数据不足"，
     导致 Krug Collection(仅 HK 8420)/Clos du Mesnil(仅 HK 15920) 被误标 */
  const onlyHk = !it.cn.p && it.hk.p > 0;
  const onlyCn = it.cn.p > 0 && !it.hk.p;
  const isD = isPresale(it);
  /* 2026-12-12：阈值 30 天 → 7 天。实测 16 张卡的港价是 11 天前的，页面毫无提示。
     香槟价格波动快，7 天以上就该让用户知道"这是旧价"。 */
  /* 2026-12-13：note 已明确标注「无货/已下架」的，date 停在最后报价日是正常状态，
     不该再标黄⚠️（会被误读成"数据陈旧/不准"）。只对"声称有货但久未复核"的标黄。 */
  const noStock = s => /无货|已下架|市面无货|无正规零售|无一手零售/.test(s || "");
  /* 只对「有价且声称有货」的一侧判陈旧；p=0 表示本来就没有报价，不存在"过期" */
  const stale = (it.cn.p && !noStock(it.cn.note) && daysSince(it.cn.date) > 7)
    || (it.hk.p && !noStock(it.hk.note) && daysSince(it.hk.date) > 7)
    || (it.mo && it.mo.p && !noStock(it.mo.note) && daysSince(it.mo.date) > 7);
  /* D 组按设计只有内地预售报价，不打 .dim（半透明）也不挂“数据不足”，否则会被误读成缺数据 */
  const cls = "card" + ((both||isD)?"":" dim") + (stale?" stale":"");
  const cid = esc(it.id);
  const altTxt = esc(it.house_cn+" "+it.cuvee_cn+"（"+it.house_en+" "+it.cuvee_en+"）酒标示意");
  /* ASTRA: 仅做 Wine-Searcher 深链接，不下载或嵌入其图片 */
  const wsParts = String(it.house_en+" "+it.cuvee_en).trim().split(/\s+/).filter(Boolean);
  const wsUrl = "https://www.wine-searcher.com/find/" + wsParts.map(encodeURIComponent).join("+");
  /* 2027-01-01：无价卡不再一律写「数据不足」——按 status 说清是缺货、下架还是本来就没渠道
     （status 由 _validate 守卫：非 ok 只允许出现在无主价的卡上） */
  const NONE_BADGE = {
    out_of_stock: ['暂无在售', '曾经有售，近期复核已售罄，当前暂无在售'],
    delisted: ['已下架', '原有商品页已下架，不再作为在售报价'],
    no_listing: ['暂无零售渠道', '内地与香港均无零售渠道，暂无可比报价'],
    data_insufficient: ['数据不足', '公开渠道暂无可核验报价']
  };
  const nb = NONE_BADGE[it.status] || NONE_BADGE.data_insufficient;
  const noneBadge = '<span class="badge none" title="'+esc(nb[1])+'">'+nb[0]+'</span>';
  return '<article class="'+cls+'" id="card-'+cid+'" data-id="'+cid+'">'+
    '<div class="card-main" tabindex="0" role="button" aria-expanded="false" aria-controls="d-'+cid+'" aria-label="'+esc(it.house_cn)+' '+esc(it.cuvee_cn)+'">'+
      '<div class="thumbwrap"><button class="fav" type="button" data-fav="'+cid+'" aria-pressed="'+(isFav(it.id)?'true':'false')+'" aria-label="收藏 '+esc(it.house_cn)+' '+esc(it.cuvee_cn)+'">'+(isFav(it.id)?'★':'☆')+'</button><div class="thumb"><img src="'+esc(it.image)+'" alt="'+altTxt+'" loading="lazy" decoding="async"></div>'+
      '<a class="wslink" href="'+esc(safeUrl(wsUrl))+'" target="_blank" rel="noopener noreferrer" aria-label="Wine-Searcher 查酒标图">查酒标图 → Wine-Searcher</a></div>'+
      '<div class="info">'+
        '<h3 class="name-cn">'+esc(it.house_cn)+' '+esc(it.cuvee_cn)+'</h3>'+
        '<p class="name-en">'+esc(it.house_en)+' '+esc(it.cuvee_en)+'</p>'+
        /* 2026-12-13：手机端 vintage 截断——"NV（各批次除渣日不同）" 占 2 个标签位，
           把「小农·第一梯队」挤到第二行；括号内说明移到 title（长按可见） */
        '<div class="badges"><span class="badge v" title="'+esc(it.vintage)+'">'+esc(window.innerWidth<640?String(it.vintage||"").replace(/[（(][^)）]*[)）]/g,"").trim():it.vintage)+'</span>'+
        (it.dosageLevel?'<span class="badge dz" title="补糖量等级：'+esc(it.dosageLevel)+'">'+esc(it.dosageLevel)+'</span>':'')+
        (it.village?'<span class="badge" title="村庄：'+esc(it.village)+' · '+esc(it.region||"")+(it.cru?' · '+esc(it.cru):'')+'">'+esc(it.village)+'</span>':
         it.cru?'<span class="badge" title="级别：'+esc(it.cru)+' · 多村混酿（无单一村庄，大区见 '+esc(it.region||"—")+'）">'+esc(it.cru)+'</span>':'')+
        (it.aging?'<span class="badge ag" title="适饮期：'+esc(it.aging)+(it.production?' · 产量 '+esc(it.production):'')+'">'+esc(it.aging.split("·")[0].trim())+'</span>':'')+
        (it.baseVintage?'<span class="badge bv" title="NV 基年：'+esc(String(it.baseVintage))+(it.baseNote?' · '+esc(it.baseNote):'')+'">基年 '+esc(String(it.baseVintage))+'</span>':'')+
        (it.baseVintage===null&&it.baseNote?'<span class="badge bv" title="'+esc(it.baseNote)+'">无单一基年</span>':'')+
        (it.ratingChip?'<span class="badge rt" title="专业评分：'+esc(it.ratingTitle)+(it.ratingSrc?'\n来源：'+esc(it.ratingSrc):'')+'">'+esc(it.ratingChip)+'</span>':'')+
        (!it.ratingChip&&it.ratingNote?'<span class="badge rt" title="'+esc(it.ratingNote)+'">暂无公开评分</span>':'')+
        (it.group==="C"&&it.lineTier?'<span class="badge line" title="产品线层级（描述性标签，不参与价格与比价计算）">'+esc(it.lineTier)+'</span>':'')+
        (it.group==="C"&&houseTierOf(it)?'<span class="badge tier" title="梯队（酒庄级，仅作展示，不参与价格与比价）· '+esc(houseTierOf(it))+(tierMetaOf(it).basis?'\n依据：'+esc(tierMetaOf(it).basis):'')+'">小农·'+esc(houseTierOf(it))+'</span>':
         isPresale(it)?'<span class="badge tier">预售 · '+esc((it.cn&&it.cn.presale&&it.cn.presale.platform)||it.platform||"平台")+'</span>':
         '<span class="badge">'+esc(it.group)+' 组</span>')+
        ((both||isD)?'':(onlyHk?'<span class="badge">仅香港有价</span>':
                          onlyCn?'<span class="badge">仅内地有价</span>':
                          noneBadge))+chgBadge+'</div>'+
        priceRows(it)+
        spreadLine(it)+
        /* 2026-12-13：C 组无内地价时不生成价差块（组头已统一说明，避免每张卡都写"数据不足"） */
        (it.group === "C" && !it.cn.p ? "" : diffHTML(it))+
        packSummary(it)+
        versionStrip(it)+
        defectBlock(it)+
      '</div>'+
    '</div>'+
    '<div class="details" id="d-'+cid+'" data-loaded="0"></div></article>';
}

function tableHTML(list){
  let h = '<div class="table-wrap"><table><thead><tr>'+
    '<th scope="col">酒款中文名</th><th scope="col">酒款英文名</th><th scope="col">国内最低价</th><th scope="col">国内渠道</th><th scope="col">国内购买链接</th>'+
    '<th scope="col">香港最低价</th><th scope="col">香港酒商</th><th scope="col">香港网站链接</th>'+
    '<th scope="col">WS 均价</th><th scope="col">价差</th><th scope="col">查询日期</th>'+
    '</tr></thead><tbody>';
  list.forEach(it=>{
    const isD = isPresale(it);
    const mo = it.mo || { p:0, currency:"MOP" };
    const moP = mo.p || 0;
    const moCell = moP
      ? '<div class="tname">'+(mo.currency === "HKD" ? "HK$" : "MOP ")+money(moP)+'</div>'+
        '<div class="ten">≈ HK$'+money(moP)+' / ≈ ¥'+money(moP*MOP_TO_CNY)+'</div>'
      : '<span class="na">未查到</span>';
    /* ASTRA: WS 均价仅展示，不参与价差 */
    const w = it.ws || { avg:0, currency:"USD" };
    const wsCell = w.avg
      ? '≈ ¥'+money(wsCNY(it))+'<div class="ten">（'+esc(w.currency)+' '+money(w.avg)+'）</div>'
      : '<span class="na">未查到</span>';
    const shipR = String(it.cn.shipCostRange||"").split("-").map(Number);
    const vm = vintageMismatch(it);
    const g = vm ? null : gapPct(it);
    let diff = '<span class="na">'+(vm || '数据不足')+'</span>';
    if(g!==null){
      const abs=Math.abs(g);
      diff = abs<=5 ? '接近 '+g.toFixed(1)+'%' : (g>0?'香港便宜 ':'内地便宜 ')+abs.toFixed(1)+'%';
    }
    /* D 组没有香港报价，表格里明确写“不适用”，且空 URL 不生成 href="#" 的假链接 */
    if(isD) diff = '<span class="na">预售 · 不比较</span>';
    h += '<tr>'+
      '<td><div class="tname">'+esc(it.house_cn)+' '+esc(it.cuvee_cn)+'</div><div class="ten">'+esc(it.vintage)+(it.dosageLevel?' · '+esc(it.dosageLevel):'')+(it.group==="C"&&houseTierOf(it)?' · '+esc(houseTierOf(it)):'')+'</div></td>'+
      '<td><div class="ten">'+esc(it.house_en)+'<br>'+esc(it.cuvee_en)+'</div></td>'+
      '<td class="num">'+(it.cn.p?'¥'+money(it.cn.p)+(isD&&shipR[0]&&shipR[1]?'<div class="ten">含运 ¥'+money(it.cn.p+shipR[0])+'–'+money(it.cn.p+shipR[1])+'</div>':''):'<span class="na">未查到</span>')+'</td>'+
      '<td>'+(it.cn.p?esc(it.cn.ch):'<span class="na">未查到</span>')+'</td>'+
      '<td>'+(it.cn.p?(isD&&!it.cn.url?'<span class="na" role="note">微信小程序内查看</span>':'<a class="lk" href="'+esc(safeUrl(it.cn.url)||"#")+'" target="_blank" rel="noopener noreferrer">'+(isProduct(it.cn)?'购买':'来源')+' · '+esc(host(it.cn.url))+' ↗</a>'):'<span class="na">未查到</span>')+'</td>'+
      '<td class="num">'+(it.hk.p?'HK$'+money(it.hk.p):(isD?'<span class="na">不适用</span>':'<span class="na">未查到</span>'))+'</td>'+
      '<td>'+(it.hk.p?esc(it.hk.m):(isD?'<span class="na">不适用</span>':'<span class="na">未查到</span>'))+'</td>'+
      '<td>'+(it.hk.p?'<a class="lk" href="'+esc(safeUrl(it.hk.url)||"#")+'" target="_blank" rel="noopener noreferrer">'+(isProduct(it.hk)?'酒商':'来源')+' · '+esc(host(it.hk.url))+' ↗</a>':(isD?'<span class="na">不适用</span>':'<span class="na">未查到</span>'))+'</td>'+
      
      '<td>'+wsCell+'</td>'+
      '<td>'+diff+'</td>'+
      '<td><span class="ten">'+esc(it.cn.date)+'</span></td>'+
    '</tr>';
  });
  return h+'</tbody></table></div>';
}

function match(it){
  if(state.q){
    const qs = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const V = it.variants || {};
    const vAll = (V.other_years || []).concat(V.other_editions || []).concat(V.related || []);
    const hay = [
      it.house_cn, it.house_en, it.cuvee_cn, it.cuvee_en, it.vintage, it.notes, it.id,
      it.cn && it.cn.ch, it.hk && it.hk.m, it.mo && it.mo.m,
      (it.cn_offers || []).map(o => o.ch).join(" "),
      (it.hk_offers || []).map(o => o.ch).join(" "),
      (it.mo_offers || []).map(o => o.ch).join(" "),
      /* variants 的 label/ch/note 也进索引：搜"174"能命中 Krug GC 174ème，搜"2012"能命中 DP 年份 */
      vAll.map(o => [o.label, o.ch, o.note].join(" ")).join(" "),
      isPresale(it) && it.platform ? it.platform : ""
    ].join(" ").toLowerCase();
    if(!qs.every(t => hay.includes(t))) return false;
  }
  /* 只看收藏：独立于 state.f 的维度 */
  if(state.fav && !isFav(it.id)) return false;
  const f = state.f;
  if(f==="gap" && !(it.cn.p && it.hk.p && !vintageMismatch(it))) return false;
  /* 2026-12-18：跨店价差筛选 —— 同款 750ml 单瓶、同批次、≥2 家在售，且价差 ≥20% */
  if(f==="spread"){
    const sp = shopSpread(it);
    if(!sp || sp.pct < 20) return false;
  }
  if(f==="cmp" && !(it.cn.p && it.hk.p && !vintageMismatch(it))) return false;
  if((f==="A"||f==="B1"||f==="B2"||f==="C") && it.group!==f) return false;
  /* 2026-12-18：梯队筛选（酒庄级）。非 C 组酒庄没有梯队，任何梯队筛选都不命中 */
  if(f==="t1"||f==="t2"||f==="t3"){
    const want = { t1:"第一梯队", t2:"第二梯队", t3:"第三梯队" }[f];
    if(houseTierOf(it) !== want) return false;
  }
  if(f==="presale" && !isPresale(it)) return false;
  if(f==="gift" && !hasGift(it)) return false;
  if(f==="instock" && !hasStock(it)) return false;
  if(f.startsWith("p:")){
    const band = PRICE_CHIPS.find(b => b.k === f);
    const p = priceCNYForFilter(it);
    if(!band || !p) return false;
    if(p < band.min || p >= band.max) return false;
  }
  /* 2026-12-13：瑕疵款——卡级 defect 或 variants 里有 defect 条目都算 */
  if(f==="defect"){
    const V = it.variants || {};
    const vAll = (V.other_years||[]).concat(V.other_editions||[]).concat(V.related||[]);
    if(!it.defect && !vAll.some(v => v.defect)) return false;
  }

  const sc = state.scope;
  const moP = it.mo && it.mo.p;
  if(sc==="cn" && !(it.cn.p && !it.hk.p)) return false;
  if(sc==="hk" && !(!it.cn.p && it.hk.p)) return false;
  if(sc==="both" && !(it.cn.p && it.hk.p)) return false;
  /* ASTRA: WS 均价不进入任何价差/筛选计算 */
  if(sc==="mo" && !(moP && !it.cn.p && !it.hk.p)) return false;
  if(sc==="three" && !(it.cn.p && it.hk.p && moP)) return false;
  if(sc==="moany" && !moP) return false;
  if(!matchesFacets(it)) return false;
  return true;
}

function sortList(list){
  const s = state.f==="gap" ? "gap" : state.sort;
  /* 2026-12-12：默认视图按品牌聚合。原来按 data.js 顺序，同酒庄（如 Krug 6 款 / Veuve 5 款）
     被拆散在各处，用户看不出"这个牌子有几款、价差多少"。
     规则：同 house_en 的卡连续；品牌之间按该品牌最低港价升序（无价的排最后）。
     用户主动选了价格排序（cn/hk/mo/gap）时不聚合——那是全局价格视角，聚合会破坏排序语义。 */
  if(s==="default"){
    /* 2026-12-13：先按 A→B→C→D 分组排序。原来直接用 data.js 顺序，D 组（平台预售 7 款）
       恰好排在文件最前，导致首屏全是"首付款 ¥356 / 尾款 ¥606"这种复杂信息，
       而用户最关心的常规零售价被挤到下面。sort 稳定，同组内顺序不变。 */
    const GRP = {A:0, B:1, C:2, D:3};
    const base = list.slice().sort((a,b)=>(GRP[a.group]||9)-(GRP[b.group]||9));
    const g = {}, order = [];
    base.forEach(x=>{
      const h = x.house_en || String(x.id).split("-")[0];
      if(!g[h]){ g[h] = []; order.push(h); }
      g[h].push(x);
    });
    const minOf = h => {
      const ps = g[h].map(x => x.hk.p || 0).filter(v => v > 0);
      return ps.length ? Math.min.apply(null, ps) : Infinity;
    };
    /* 品牌之间保持 data.js 首次出现顺序（A 组每品牌仅 1 款，顺序完全不变；避免打乱原有设计）。
       品牌内部按港价升序，无价排最后。 */
    order.forEach(h=>{
      g[h].sort((a,b)=>{
        const pa = a.hk.p || Infinity, pb = b.hk.p || Infinity;
        return pa - pb;
      });
    });
    return order.reduce((acc,h)=> acc.concat(g[h]), []);
  }
  const arr = list.slice();
  if(s==="cn") arr.sort((a,b)=>(a.cn.p||1e9)-(b.cn.p||1e9));
  if(s==="hk") arr.sort((a,b)=>(a.hk.p||1e9)-(b.hk.p||1e9));
  /* MO: 澳门价排序；无澳门价的排最后（MOP/HKD 按 1:1）。ASTRA: ws.avg 不参与排序 */
  if(s==="mo") arr.sort((a,b)=>((a.mo&&a.mo.p)||1e9)-((b.mo&&b.mo.p)||1e9));
  /* 2026-12-14: 按评分降序；无分（maxRating=null）一律沉底，不用 0 分冒充 */
  if(s==="rating") arr.sort((a,b)=>{
    const ra=maxRating(a), rb=maxRating(b);
    if(ra===null&&rb===null) return 0;
    if(ra===null) return 1;
    if(rb===null) return -1;
    return rb-ra;
  });
  if(s==="gap") arr.sort((a,b)=>{
    const ga=vintageMismatch(a)?null:gapPct(a), gb=vintageMismatch(b)?null:gapPct(b);
    if(ga===null&&gb===null) return 0;
    if(ga===null) return 1;
    if(gb===null) return -1;
    return Math.abs(gb)-Math.abs(ga);
  });
  /* 2026-12-18：跨店价差大→小。没有可算价差（<2 家同批次报价）的款沉底，不拿 0 冒充 */
  if(s==="spread") arr.sort((a,b)=>{
    const sa=shopSpread(a), sb=shopSpread(b);
    if(!sa&&!sb) return 0;
    if(!sa) return 1;
    if(!sb) return -1;
    return sb.pct-sa.pct;
  });
  return arr;
}

/* ------------------------------------------------------------------
 * 待办（任务 13，暂未执行）：主价格改为"年份对齐后取最低"
 * 现状：cn.p / hk.p 是人工从 cn_offers / hk_offers 里挑的最低可下单报价；
 *       vintageMismatch() 只在展示层拦住不对等的比较，主价格本身没重选。
 * 方向：给关键 offer 补 vintage 字段后，从 offers 中筛选
 *       (stock !== "无货" && stock !== "已售出") 且非大瓶装、且年份与对侧一致的
 *       最低报价作为主价；找不到同年代报价时，主价降级为"无同港年份对齐报价"。
 * 前置：cn_offers / hk_offers 目前没有逐条 vintage，强行实现会引入更多手工数据。
 * ------------------------------------------------------------------ */
/* 视图容器缓存，避免每次渲染重复查询 DOM */
const $sort = document.getElementById("sort");
const $sortNote = document.getElementById("sortNote");
const $cnt  = document.getElementById("cnt");
const $cv   = document.getElementById("cardview");
const $tv   = document.getElementById("tableview");

/* ========== 2026-12-18：C 组「同酒庄多产品线」聚合 ==========
   只影响展示：不动 data.js、不动主价/比价/历史。
   lineTier（产品线层级）与 HOUSE_NOTE（酒庄定位）是描述性字段，不参与任何价格计算。
   为什么不是「梯队块里再套品牌块」：Egly-Ouriet 的 Prémices 在第一梯队、
   Crayères/Bisseuil/Vrigny 在第三梯队，套在梯队里会被拆成两个欧格丽，目标落空。
   所以改成「品牌块优先，块内按产品线层级排序」，梯队信息留在卡内 badge 与品牌头。 */
const LINE_RANK = { "入门":1, "一级园":2, "特级园":3, "单一地块":4, "年份":5, "旗舰":6 };
const TIER_RANK = { "第一梯队":1, "第二梯队":2, "第三梯队":3 };
/* 2026-12-18：梯队是「酒庄」属性，统一从 enrich.js 的 HOUSE_TIER 取，卡上的 tier 只作兜底。
   按卡存会出事：同一家酒庄的不同款被分到两个梯队，页面上拆成两个品牌块。 */
const tierMetaOf = it => (typeof HOUSE_TIER !== "undefined" && it.house_en && HOUSE_TIER[it.house_en]) || {};
const houseTierOf = it => tierMetaOf(it).tier || it.tier || "";
const lineRank = it => LINE_RANK[it.lineTier] || 9;
const tierRank = it => TIER_RANK[houseTierOf(it)] || 9;
const houseNoteOf = h => (typeof HOUSE_NOTE !== "undefined" && HOUSE_NOTE[h]) || {};

function houseBlocks(items, mode){
  /* 排序模式下（按评分/香港价/内地价/澳门价），块内必须沿用该排序，不能强行按产品线层级，
     否则「组内降序」会断掉（test_sortfilter.js 按 div.grid 分段校验）。 */
  const cmpItem = (a,b)=>{
    if(mode === "rating"){
      const ra = maxRating(a), rb = maxRating(b);
      if(ra === null && rb === null) return 0;
      if(ra === null) return 1;
      if(rb === null) return -1;
      return rb - ra;
    }
    if(mode === "hk") return ((a.hk.p||1e9) - (b.hk.p||1e9));
    if(mode === "cn") return ((a.cn.p||1e9) - (b.cn.p||1e9));
    if(mode === "mo") return (((a.mo&&a.mo.p)||1e9) - ((b.mo&&b.mo.p)||1e9));
    if(mode === "gap"){
      const ga = vintageMismatch(a) ? null : gapPct(a), gb = vintageMismatch(b) ? null : gapPct(b);
      if(ga === null && gb === null) return 0;
      if(ga === null) return 1;
      if(gb === null) return -1;
      return Math.abs(gb) - Math.abs(ga);
    }
    /* 2026-12-18：跨店价差模式，块内同样按价差降序（梯队仍是块间主序，见下方 sort） */
    if(mode === "spread"){
      const sa = shopSpread(a), sb = shopSpread(b);
      if(!sa && !sb) return 0;
      if(!sa) return 1;
      if(!sb) return -1;
      return sb.pct - sa.pct;
    }
    return lineRank(a)-lineRank(b) || tierRank(a)-tierRank(b) || ((a.hk.p||Infinity)-(b.hk.p||Infinity));
  };
  const by = new Map();
  for(const it of items){
    const k = it.house_en || it.id;
    if(!by.has(k)) by.set(k, []);
    by.get(k).push(it);
  }
  const blocks = [...by.entries()].map(([house, arr])=>{
    arr.sort(cmpItem);
    const ranks = [...new Set(arr.map(tierRank))].sort((x,y)=>x-y);
    const tiers = ranks.map(r=>Object.keys(TIER_RANK).find(k=>TIER_RANK[k]===r));
    const ps = arr.map(i=>i.hk.p||0).filter(v=>v>0);
    const rs = arr.map(maxRating).filter(v=>v!==null);
    const gs = arr.map(i => vintageMismatch(i) ? 0 : Math.abs(gapPct(i) || 0));
    return { house, cn: houseNoteOf(house).cn || arr[0].house_cn, note: houseNoteOf(house).note || "",
             items: arr, tiers, top: Math.min(...arr.map(tierRank)),
             best: rs.length ? Math.max(...rs) : -1,
             gBest: gs.length ? Math.max(...gs) : 0,
             total: D.filter(x => x.group === "C" && (x.house_en || x.id) === house).length,
             lo: ps.length ? Math.min(...ps) : 0, hi: ps.length ? Math.max(...ps) : 0 };
  });
  /* 2026-12-18：梯队升为主序 —— 第一梯队整块在最前，梯队内再"多产品线在前、款多者先"。
     原来 a.top 排在 am/bm 之后，跨梯队的顺序会被款数打乱，梯队就不再是"排"出来的。 */
  blocks.sort((a,b)=>{
    if(a.top !== b.top) return a.top - b.top;
    const am = a.total > 1 ? 0 : 1, bm = b.total > 1 ? 0 : 1;
    if(am !== bm) return am - bm;
    if(mode === "rating" && a.best !== b.best) return b.best - a.best;
    if(mode === "gap" && a.gBest !== b.gBest) return b.gBest - a.gBest;
    /* 2026-12-18：块间按首款跨店价差排（梯队仍是第一主序，不会打散三梯队分区） */
    if(mode === "spread"){
      const sa = shopSpread(a.items[0]), sb = shopSpread(b.items[0]);
      const va = sa ? sa.pct : -1, vb = sb ? sb.pct : -1;
      if(va !== vb) return vb - va;
    }
    if(a.items.length !== b.items.length) return b.items.length - a.items.length;
    return (a.lo || Infinity) - (b.lo || Infinity);
  });
  return blocks;
}

function brandHeadHTML(b){
  const priceTxt = b.lo ? (b.hi > b.lo ? "HK$"+money(b.lo)+"–"+money(b.hi) : "HK$"+money(b.lo)) : "暂无香港报价";
  /* 2026-12-18：梯队是酒庄级，一个品牌块只可能有一个梯队，不再有"跨梯队"。
     品牌头直接写"梯队 · 短标签 — 凭什么在这一档"，比藏在 title 里可读。 */
  const tm = tierMetaOf(b.items[0] || {});
  const tierTxt = tm.tier ? tm.tier + (tm.tag ? " · " + tm.tag : "") + (tm.basis ? " — " + tm.basis : "") : "";
  /* 2026-12-24：单卡块压成一行 —— 该酒庄全站只有 1 款时，品牌头 3 行（梯队/basis/价格）比卡片本身还高，且连续出现 9 次。完整信息收进 title。 */
  if(b.total === 1){
    const tip = [tierTxt, priceTxt, b.note].filter(Boolean).join(" ｜ ");
    return '<div class="brand-head single" title="'+esc(tip)+'">'+
      '<span class="bh-name">'+esc(b.house)+'</span>'+
      '<span class="bh-cn">'+esc(b.cn)+'</span>'+
      (tm.tier?'<span class="bh-tier-inline">'+esc(tm.tier+(tm.tag?" · "+tm.tag:""))+'</span>':'')+
      '</div>';
  }
  /* 产品线 ≠ 卡数：年份款会拆多张卡（Egly 的 2014/2016 同属 Brut Millésime）。
     line 字段由 enrich.js 提供；没有时退回 cuvee_cn，一个款算一条线。 */
  const lineKey = x => x.line || x.cuvee_cn || x.id;
  const linesAll = new Set(D.filter(x => x.group === "C" && (x.house_en || x.id) === b.house).map(lineKey)).size;
  /* 2027-01-01：无价卡收进折叠区后，品牌头按「有报价 / 全站」说清，
     否则 Selosse 3 张卡配「11 条产品线」读者会以为漏渲染 */
  const cntTxt = b.np
    ? b.items.length + " / 共 " + b.total + " 款有报价"
    : b.items.length === b.total
      ? linesAll + " 条产品线" + (b.total > linesAll ? " · " + b.total + " 款" : "")
      : "可见 " + b.items.length + " / 共 " + b.total + " 款";
  return '<div class="brand-head">'+
    '<div class="bh-top"><span class="bh-name">'+esc(b.house)+'</span><span class="bh-cn">'+esc(b.cn)+'</span>'+
      '<span class="bh-cnt">'+esc(cntTxt)+'</span></div>'+
    '<div class="bh-meta">'+esc(priceTxt)+(b.note?' · '+esc(b.note):'')+'</div>'+
    (tierTxt?'<div class="bh-tier">'+esc(tierTxt)+'</div>':'')+
    '</div>';
}

/* 卡内「同酒庄其他产品线」—— 用 data-target 跳转（卡片没有原生 id 锚点，见 cardHTML） */
function siblingsHTML(it){
  if(it.group !== "C" || !it.house_en) return "";
  const sib = D.filter(x => x.group === "C" && x.house_en === it.house_en && x.id !== it.id)
               .sort((a,b)=> lineRank(a)-lineRank(b) || tierRank(a)-tierRank(b));
  if(!sib.length) return "";
  return '<h4>同酒庄其他产品线（'+sib.length+'）</h4>'+
    '<div class="siblings">'+sib.map(x=>{
      const p = x.hk.p ? "HK$"+money(x.hk.p) : "暂无报价";
      const cn = String(x.cuvee_cn || x.cuvee_en || "");
      const showLine = x.lineTier && cn.indexOf(x.lineTier) < 0;   /* 款名里已含"一级园"就不再重复 */
      return '<a href="#card-'+esc(x.id)+'" data-target="'+esc(x.id)+'">'+
        '<span class="sb-name">'+esc(cn)+'</span>'+
        (showLine?'<span class="sb-line">'+esc(x.lineTier)+'</span>':'')+
        '<span class="sb-p'+(x.hk.p?'':' na')+'">'+p+'</span></a>';
    }).join("")+'</div>';
}

/* ========== 2026-12-29：B2「年份顶级」系列块 + 年份梯 ==========
   32 张高矮不一（501–936px）的 3 列卡 → 13 个酒庄块 + 32 行等高的年份行，
   行内相对价格横条让价格曲线可竖扫；点行展开仍是原来那张完整卡片。
   只接管 B2 默认卡片视图；表格/搜索聚合/用户主动价格排序沿用原逻辑。 */
const vlVintageNum = it => {
  const m = String(it.vintage || "").match(/(19|20)\d{2}/);
  return m ? Number(m[0]) : -1;               // NV / 无年份垫底
};
const vlShortDate = d => {
  const s = String(d || "");
  return s.length >= 10 ? s.slice(5) : s;
};
/* 系列名（去年份/括注）：同酒庄下多产品线才显示副行，避免「水晶香槟 2015/2014…」重复 8 次 */
const vlSeries = it => String(it.cuvee_cn || it.cuvee_en || "").replace(/(19|20)\d{2}/g, "").replace(/[（(].*$/, "").trim();
/* 园地名（英文、去年份）：B1 单一园/园地款的分组 key —— 园地才是可比单位，
   Krug 的 Ambonnay / Mesnil、Philipponnat 的 Goisses / Cintres 是不同园地，不混成一个块
   （B1 无独立 estate 字段，园地混在 cuvee 名里，需去年份/括注提取） */
const vlEstate = it => String(it.cuvee_en || it.cuvee_cn || "").replace(/(19|20)\d{2}/g, "").replace(/[（(].*$/, "").trim();
function vintageLadderHTML(items, opts){
  opts = opts || {};
  /* 分组 key 与块头可定制：B2 按酒庄聚合，B1 按「酒庄 · 园地」聚合（单一园语义） */
  const keyOf = opts.keyOf || (it => it.house_en || it.id);
  const headOf = opts.head || (arr => ({ name: arr[0].house_en, cn: arr[0].house_cn }));
  const byKey = new Map();
  for(const it of items){
    const k = keyOf(it);
    if(!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push(it);
  }
  const blocks = [...byKey.entries()].map(([key, arr])=>{
    /* 年份倒序（新→旧，NV 垫底）；同年份按 cuvee 名称稳定排 */
    arr.sort((a,b)=> vlVintageNum(b)-vlVintageNum(a)
      || String(a.cuvee_en||"").localeCompare(String(b.cuvee_en||"")));
    const ps = arr.map(x=>x.hk.p||0).filter(v=>v>0);
    const hd = headOf(arr);
    return { house: hd.name, cn: hd.cn, items: arr,
             lo: ps.length ? Math.min.apply(null, ps) : 0,
             hi: ps.length ? Math.max.apply(null, ps) : 0,
             multiCuvee: new Set(arr.map(vlSeries)).size > 1 };
  });
  blocks.sort((a,b)=> b.items.length - a.items.length
    || (a.lo||Infinity)-(b.lo||Infinity)
    || a.house.localeCompare(b.house));

  let h = '<div class="vl-cols"><span>年份</span><span>评分</span><span>香港最低</span>'+
    '<span>内地最低</span><span>价差</span><span>报价</span><span>核实</span><span>价格曲线</span><span></span></div>';
  blocks.forEach(b=>{
    const span = b.lo
      ? (b.hi > b.lo ? "HK$"+money(b.lo)+"–"+money(b.hi) : "HK$"+money(b.lo))
      : "暂无香港报价";
    h += '<div class="vl-block"><div class="vl-head"><span class="vl-name">'+esc(b.house)+'</span>'+
      '<span class="vl-cn">'+esc(b.cn)+'</span>'+
      '<span class="vl-cnt">'+b.items.length+' 个年份 · '+esc(span)+'</span></div>';
    b.items.forEach(it=>{
      const cid = esc(it.id);
      const vn = vlVintageNum(it);
      const yr = vn > 0 ? String(vn)
        : (String(it.vintage || "NV").replace(/[（(].*$/, "").trim().replace(/^—+$/, "") || "NV");
      const rating = maxRating(it);
      const ratingTip = it.ratingChip
        ? "专业评分：" + it.ratingChip + (it.ratingTitle ? "（" + it.ratingTitle + "）" : "")
        : (it.ratingNote || "暂无公开评分");
      const hkP = it.hk.p || 0, cnP = it.cn.p || 0;
      const mm = vintageMismatch(it);
      const gp = mm ? null : gapPct(it);
      const gpTxt = gp === null ? "—" : (gp > 0 ? "+" : "") + Math.round(gp) + "%";
      const gpCls = gp === null ? "na" : (gp > 0 ? "hi" : "lo");
      const gpTip = mm ? ("价差口径：" + mm)
        : (gp === null ? "两地价差" : "内地相对香港 " + (gp > 0 ? "高" : "低") + Math.abs(Math.round(gp)) + "%");
      const offs = (it.hk_offers || []).length;
      const dt = it.hk.date || it.cn.date || "";
      const pct = b.hi > 0 && hkP > 0 ? Math.max(5, Math.round(hkP / b.hi * 100)) : 0;
      const tip = [it.house_cn + " " + it.cuvee_cn, it.vintage,
        hkP ? "香港 HK$" + money(hkP) : "香港无报价",
        cnP ? "内地 ¥" + money(cnP) : "",
        offs + " 家渠道报价", dt ? "核实 " + dt : ""].filter(Boolean).join(" ｜ ");
      h += '<div class="vl-item'+(hkP && hkP===b.lo ? ' low':'')+'" data-id="'+cid+'">'+
        '<button class="vl-row" type="button" aria-expanded="false" aria-controls="vl-d-'+cid+'" title="'+esc(tip)+'">'+
          '<span class="vl-y">'+esc(yr)+(b.multiCuvee?'<small>'+esc(it.cuvee_cn)+'</small>':'')+'</span>'+
          '<span class="vl-rt" title="'+esc(ratingTip)+'">'+(rating !== null ? Math.round(rating) : "—")+'</span>'+
          '<span class="vl-hk">'+(hkP ? "HK$"+money(hkP) : "—")+'</span>'+
          '<span class="vl-cn" title="'+(cnP?'内地最低到手价':'')+'">'+(cnP ? "¥"+money(cnP) : "")+'</span>'+
          '<span class="vl-gp '+gpCls+'" title="'+esc(gpTip)+'">'+gpTxt+'</span>'+
          '<span class="vl-of" title="'+(offs<=1?'仅 1 家渠道报价，无法横向比价':'香港 '+offs+' 家渠道报价')+'">'+offs+' 家</span>'+
          '<span class="vl-dt'+(dt && daysSince(dt)>7?' old':'')+'" title="'+(dt?'核实 '+dt+dateAge(dt):'无核实日期')+'">'+esc(vlShortDate(dt))+'</span>'+
          '<span class="vl-bar"><i style="width:'+pct+'%"></i></span>'+
          '<span class="vl-exp">展开 ▾</span>'+
        '</button><div class="vl-detail" id="vl-d-'+cid+'"></div></div>';
    });
    h += '</div>';
  });
  return h;
}

/* ========== 2026-12-30：A 组「名庄主线」按酒庄折叠 ==========
   A 组 32 张卡里 6 家多款酒庄占 21 张（Roederer 一家 8 张 ≈ 3,831px）。
   多款酒庄收成「块头 + 款行」，行点开懒加载完整卡片（复用 .vl-item/.vl-row 的点击委托与 Esc 逻辑）；
   单款酒庄仍平铺成卡，保持原顺序不重排（Krug GC 这类入口款不能被挤到末尾）。
   A 组不画相对价格横条：NV / 年份 / 桃红混排，横条会被误读成「同款年份价差」。 */
function houseFoldHTML(items){
  const byKey = new Map();
  for(const it of items){
    const k = it.house_en || it.id;
    if(!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push(it);
  }
  let h = '<p class="tnote" style="margin:0 0 8px">按酒庄聚合、块内按香港价升序；单款酒庄仍平铺成卡。'+
    '点任一行展开完整卡片与渠道明细。</p>';
  let chunk = [];
  const flush = () => {
    if(!chunk.length) return;
    h += '<div class="grid">' + chunk.map(it => cardHTML(it)).join("") + '</div>';
    chunk = [];
  };
  byKey.forEach(arr => {
    if(arr.length === 1){ chunk.push(arr[0]); return; }
    flush();
    const ps = arr.map(x => x.hk.p || 0).filter(v => v > 0);
    const lo = ps.length ? Math.min.apply(null, ps) : 0;
    const hi = ps.length ? Math.max.apply(null, ps) : 0;
    const span = lo ? (hi > lo ? "HK$"+money(lo)+"–"+money(hi) : "HK$"+money(lo)) : "暂无香港报价";
    h += '<div class="vl-block vl-a"><div class="vl-head"><span class="vl-name">'+esc(arr[0].house_en)+'</span>'+
      '<span class="vl-cn">'+esc(arr[0].house_cn)+'</span>'+
      '<span class="vl-cnt">'+arr.length+' 款 · '+esc(span)+'</span></div>'+
      '<div class="vl-cols"><span>款名</span><span>年份</span><span>评分</span><span>香港最低</span>'+
      '<span>内地最低</span><span>报价</span><span>核实</span><span></span></div>';
    arr.forEach(it => {
      const cid = esc(it.id);
      const vn = vlVintageNum(it);
      const yr = vn > 0 ? String(vn) : "NV";
      const nm = vlSeries(it) || it.cuvee_cn || it.cuvee_en || "";
      const rating = maxRating(it);
      const ratingTip = it.ratingChip
        ? "专业评分：" + it.ratingChip + (it.ratingTitle ? "（" + it.ratingTitle + "）" : "")
        : (it.ratingNote || "暂无公开评分");
      const hkP = it.hk.p || 0, cnP = it.cn.p || 0;
      const offs = (it.hk_offers || []).length;
      const dt = it.hk.date || it.cn.date || "";
      const tip = [it.house_cn + " " + it.cuvee_cn, it.vintage,
        hkP ? "香港 HK$" + money(hkP) : "香港无报价",
        cnP ? "内地 ¥" + money(cnP) : "",
        offs + " 家渠道报价", dt ? "核实 " + dt : ""].filter(Boolean).join(" ｜ ");
      h += '<div class="vl-item" data-id="'+cid+'">'+
        '<button class="vl-row" type="button" aria-expanded="false" aria-controls="vl-d-'+cid+'" title="'+esc(tip)+'">'+
          '<span class="vl-nm">'+esc(nm)+'</span>'+
          '<span class="vl-y">'+esc(yr)+'</span>'+
          '<span class="vl-rt" title="'+esc(ratingTip)+'">'+(rating !== null ? Math.round(rating) : "—")+'</span>'+
          '<span class="vl-hk">'+(hkP ? "HK$"+money(hkP) : "—")+'</span>'+
          '<span class="vl-cn" title="'+(cnP?'内地最低到手价':'')+'">'+(cnP ? "¥"+money(cnP) : "")+'</span>'+
          '<span class="vl-of" title="'+(offs<=1?'仅 1 家渠道报价，无法横向比价':'香港 '+offs+' 家渠道报价')+'">'+offs+' 家</span>'+
          '<span class="vl-dt'+(dt && daysSince(dt)>7?' old':'')+'" title="'+(dt?'核实 '+dt+dateAge(dt):'无核实日期')+'">'+esc(vlShortDate(dt))+'</span>'+
          '<span class="vl-exp">展开 ▾</span>'+
        '</button><div class="vl-detail" id="vl-d-'+cid+'"></div></div>';
    });
    h += '</div>';
  });
  flush();
  return h;
}

function render(){
  saveState();
  $sort.disabled = state.f === "gap";
  $sort.title = state.f === "gap" ? "价差视图已固定按价差排序" : "";
  /* Lens 4（judgment）：禁用原因常显，不依赖 title 悬停 */
  if($sortNote) $sortNote.hidden = state.f !== "gap";
  /* P1 (2026-12-10)：数据 normalize 防白屏——任一字段缺失都补默认对象/值，
     避免下游 it.cn.p / it.hk.p / it.mo.p / it.ws.avg 等取值抛 TypeError 导致整页崩溃。 */
  D.forEach(it=>{
    it.cn = it.cn || {};
    it.hk = it.hk || {};
    it.mo = it.mo || {p:0};
    it.ws = it.ws || {avg:0};
  });
  const list = D.filter(match);
  $cnt.textContent = list.length + " / " + D.length + " 款";

  $cv.style.display = state.view==="card" ? "" : "none";
  $tv.style.display = state.view==="table" ? "" : "none";

  /* Lens 5（writing.md›Best practices）：空状态要引导下一步，并尽可能给按钮或链接——
     筛选空态给「清空全部筛选」，搜索空态复用输入框内的 ×；无数据空态保持轻文本 */
  if(!list.length){
    const f = state.facets;
    const noData = (f.bottle && f.bottle !== "750") || f.special ||
      f.producer === "CM" || f.producer === "UNKNOWN";
    const text = noData ? "暂未收录，后续补充。"
      : state.fav ? "还没有收藏的款 —— 点卡片右上角 ☆ 收藏。"
      : facetsActive() ? "没有符合当前分类筛选的酒款，试试清空风格/预算。"
      : "没有匹配的酒款，换个关键词或筛选试试。";
    let msg = '<div class="empty">' + esc(text);
    if(!noData && facetsActive()){
      msg += '<div><button type="button" class="fclear empty-clear">清空全部筛选</button></div>';
    }else if(!noData && state.q){ /* P2: 纯搜索空态补「清空搜索」按钮 (2026-12-10) */
      msg += '<div><button type="button" class="fclear empty-qclear">清空搜索</button></div>';
    }
    msg += '</div>';
    $cv.innerHTML = msg;
    $tv.innerHTML = state.view==="table" ? msg : "";
    if(!noData && facetsActive()){
      const ec = $cv.querySelector(".empty-clear"), et = $tv.querySelector(".empty-clear");
      const reset = ()=>{
        state.facets = { styles:[], price:"", producer:"", bottle:"", special:"", region:"", village:"", cru:"", dosage:"", age:"", vintage:"" };
        state.f = "all";
        state.q = ""; state.scope = ""; state.sort = "default";
        qEl.value = ""; document.getElementById("scope").value = ""; $sort.value = "default";
        sw.classList.remove("has");
        syncChipState();
        syncFacetUI();
        chipsBox.dispatchEvent(new Event("change"));   // 触发 IIFE 里已挂的 syncBtn
        render();
      };
      if(ec) ec.addEventListener("click", reset);
      if(et) et.addEventListener("click", reset);
    }else if(!noData && state.q){ /* P2: 清空搜索并重新渲染 (2026-12-10) */
      const qc = $cv.querySelector(".empty-qclear"), qt = $tv.querySelector(".empty-qclear");
      const qclear = ()=>{ state.q=""; qEl.value=""; sw.classList.remove("has"); render(); };
      if(qc) qc.addEventListener("click", qclear);
      if(qt) qt.addEventListener("click", qclear);
    }
    return;
  }

  const sorted = sortList(list);

  /* 表格视图：只建表格，不再顺带构建 33 张卡片（原先白做一次全量拼串 + DOM 解析） */
  if(state.view === "table"){
    $cv.innerHTML = "";
    $tv.innerHTML = tableHTML(sorted);
    return;
  }

  /* 搜索有结果时：按酒庄聚合 + 组内价格升序（解决"同酒庄被 A/B/C 拆散，看不全"）
     2026-12-12：搜 Krug 原来只显示 A 组 1 款，其余 4 款在 B 组要滚屏才看到；5 款价差 17 倍却无法横向比较 */
  if(state.q && sorted.length >= 2){
    const byHouse = {};
    sorted.forEach(i=>{
      const h = i.house_en || String(i.id).split("-")[0];
      (byHouse[h] = byHouse[h] || []).push(i);
    });
    const priceOf = x => { const v = hkCNY(x); return v > 0 ? v : (x.cn.p || 0); }; // 排序用（统一折算 CNY）
    const priceHKD = x => x.hk.p ? x.hk.p : (x.cn.p ? x.cn.p / FX : 0);            // 显示用（HKD 原值）
    const houses = Object.keys(byHouse).sort((a,b)=>{
      const A = byHouse[a], B = byHouse[b];
      if(A.length !== B.length) return B.length - A.length;      // 款多的酒庄在前
      const pa = Math.min.apply(null, A.map(priceOf).filter(v=>v>0)) || Infinity;
      const pb = Math.min.apply(null, B.map(priceOf).filter(v=>v>0)) || Infinity;
      return pa - pb;
    });
    let h2 = "";
    houses.forEach(h=>{
      const items = byHouse[h].slice().sort((x,y)=>(priceOf(x)||Infinity)-(priceOf(y)||Infinity));
      const ps = items.map(priceHKD).filter(v=>v>0);
      const lo = ps.length ? Math.min.apply(null, ps) : 0;
      const hi = ps.length ? Math.max.apply(null, ps) : 0;
      const span = (items.length > 1 && hi > lo) ? " · 价差 HK$"+money(lo)+"–"+money(hi) : "";
      /* 2026-12-13：品牌内多款无内地价时（Cristal 7 款里 6 款），头部说一次，
         无价卡不再逐张重复；有价的卡（如 Cristal 2015 ¥2,688）照常显示。 */
      const noCnCnt = items.filter(x => !x.cn.p).length;
      const showCnTip = items.length > 1 && noCnCnt >= 2;
      const cnTip = showCnTip
        ? '<p style="margin:6px 0 0;font-size:12px;color:var(--muted,#8a93a0)">该品牌 '+items.length+' 款，其中 '+noCnCnt+' 款内地无一手零售报价（各款原因见卡片明细）</p>'
        : '';
      h2 += '<div class="group-head"><h2><span class="tag">'+esc(h)+'</span>'+
        (items.length > 1 ? "按价格从低到高" : "")+
        '<span class="badge" style="margin-left:auto">'+items.length+' 款'+span+'</span></h2>'+
        (items.length > 1 ? '<p>同一酒庄的款按价格升序排列，便于横向比较；年份见各卡标题。</p>' : '')+cnTip+'</div>';
      h2 += '<div class="grid">'+items.map(x=>cardHTML(x, {suppressCn: showCnTip && !x.cn.p})).join('')+'</div>';
    });
    $cv.innerHTML = h2;
    $tv.innerHTML = "";
    if(window.__foldNotes) window.__foldNotes();   /* 2026-12-18：动态渲染后重跑长 note 折叠 */
    return;
  }

  /* 2026-12-13：原为 ["D","A","B","C"]，D 组（平台预售）占首屏。改成 A→B→C→D。 */
  /* P1(2026-12-16)：B 拆为 B1/B2；D 组已拆为渠道属性（isPresale），不再渲染 */
  const groups = ["A","B1","B2","C"];
  let html = state.f==="gap"
    ? '<div class="gapnote">价差参考：仅列出两地均有报价且年份对等的酒款，在各自 A/B/C 组内按价差比例排序。跨组不作优劣比较。</div>'
    : (state.sort==="spread" || state.f==="spread"
        ? '<div class="gapnote">跨店价差：同一款、同一规格（750ml 单瓶）、同一批次，在不同香港酒商之间的最低/最高价；整箱与大瓶已排除，离群报价已剔除。排序只在 A / B1 / B2 / C <b>各组内</b>生效，跨组不合并——组头的「本组最高」是各组的真实上限。</div>'
        : "");
  groups.forEach(g=>{
    const items = g==="all" ? sorted : sorted.filter(i=>i.group===g);
    if(!items.length) return;
    const meta = GROUPS[g];
    /* 2026-12-18：梯队 chip 是 C 的子筛选，组头要标出「当前在哪一档」，
       否则用户只看到 28 款、以为 C 组少了酒。 */
    const tierCtx = g==="C" ? ({t1:"第一梯队", t2:"第二梯队", t3:"第三梯队"}[state.f] || "") : "";
    /* 2026-12-18：跨店价差视图下，组头标本组最高价差 —— 排序是组内的，
       不标的话用户会问「为什么 64% 的款排在 44% 后面」。 */
    const spShow = state.f==="spread" || state.sort==="spread";
    const spTop = spShow ? items.map(shopSpread).filter(Boolean).sort((a,b)=>b.pct-a.pct)[0] : null;
    html += '<div class="group-head"><h2><span class="tag">'+esc(g)+'</span>'+esc(meta.name.replace(/^[A-Z] · /,""))+
      (tierCtx?'<span class="badge tier">'+esc(tierCtx)+'</span>':'')+
      (spTop?'<span class="badge tier">本组最高 '+Math.round(spTop.pct)+'%</span>':'')+
      '<span class="badge" style="margin-left:auto">'+items.length+' 款</span></h2>'+
      '<p>'+esc(tierCtx ? (TIER_DESC[tierCtx]||"")+" · 当前仅显示该梯队；点「小农香槟」可看全部三档。" : meta.desc)+'</p></div>';
    if(g==="A" && state.sort==="default" && state.view==="card"){
      html += houseFoldHTML(items);
      return;
    }
    if((g==="B2"||g==="B1") && state.sort==="default" && state.view==="card"){
      const noCn = items.filter(i => !i.cn.p).length;
      const one = items.filter(i => (i.hk_offers||[]).length <= 1).length;
      /* B2 按酒庄聚合；B1 单一园按「酒庄 · 园地」聚合（园地才是可比单位，
         Krug 的 Ambonnay/Mesnil、Philipponnat 的 Goisses/Cintres 不混块） */
      const ladder = g==="B1"
        ? { agg:"按园地聚合（酒庄 · 园地）",
            opts:{ keyOf: it => it.house_en + "·" + vlEstate(it),
                   head: arr => ({ name: vlEstate(arr[0]), cn: arr[0].house_en + " · " + arr[0].house_cn }) } }
        : { agg:"按酒庄聚合", opts:null };
      const cnTxt = noCn===items.length ? '全部仅香港有报价' : '<b>'+noCn+'</b> 款仅香港有报价';
      /* noCn===N 时不再写「N 款中 N 款…」（重复），改为「N 款全部…」 */
      const cnLead = noCn===items.length ? items.length+' 款' : items.length+' 款中 ';
      html += '<p class="tnote" style="margin:0 0 8px">'+ladder.agg+'、年份倒序（NV 垫底）；'+
        cnLead+cnTxt+'、<b>'+one+'</b> 款仅 1 家渠道报价（无法横向比价）。'+
        '点任一年份行展开完整卡片与渠道明细。</p>';
      html += vintageLadderHTML(items, ladder.opts);
      return;
    }
    if(g==="C"){
      /* 2026-12-13：C 组 11/12 无内地价，卡内不再逐张渲染"国内最低 无正规零售渠道"，改由组头统一说明 */
      const noCnCnt = items.filter(i => !i.cn.p).length;
      if(noCnCnt >= 2){
        html += '<p class="tnote" style="margin:2px 0 10px">本组 ' + items.length + ' 款中 <b>' + noCnCnt +
          '</b> 款仅香港有报价；内地需通过 Wine-Searcher 检索或香港代购，无稳定一手零售渠道。</p>';
      }
      /* 2026-12-24：三梯队分区 + 区内品牌块聚合（下方是唯一实现，上方历史注释已合并）。
         梯队按「酒庄」定（enrich.js HOUSE_TIER），一家酒庄只会出现在一个梯队里，
         不会像 2026-12-18 之前那样被拆成两个品牌块。
         区内：多产品线酒庄各成一块（块内按产品线层级排）；单款酒庄在末尾平铺、
         不渲染品牌头 —— 否则「3 行品牌头 + 1 张卡」比卡片本身还高。 */
      const blocks = houseBlocks(items, state.sort);
      /* 2027-01-01：无价卡收纳 —— 每梯队把「无主价」的卡收到末尾折叠区（默认收起）。
         主价 = 港价或内地价；_validate 已守卫「status 非 ok 的卡必定无主价」，这里按有无主价判定即可。
         搜索词在时整组展开（用户要的是「有没有这款」，不是「先折叠」）。 */
      const hasMain = x => (x.hk && x.hk.p > 0) || (x.cn && x.cn.p > 0);
      const foldOn = !state.q;
      const NP_LABEL = { out_of_stock:"暂无在售", delisted:"已下架", no_listing:"暂无零售渠道", data_insufficient:"数据不足" };
      html += '<p class="tnote" style="margin:2px 0 10px">梯队按<b>酒庄</b>分：看二级市场共识度与流动性，<b>不看单款价格</b>；'+
        '同一酒庄的多款已归并为品牌块，块内按产品线层级排列。梯队仅作展示，不参与比价。</p>';
      ["第一梯队","第二梯队","第三梯队"].forEach(tier=>{
        const tb = blocks.filter(b => b.top === TIER_RANK[tier]);
        if(!tb.length) return;
        const cnt = tb.reduce((n,b)=>n+b.items.length, 0);
        html += '<div class="tsub"><span class="tname">'+esc(tier+(TIER_ALIAS[tier]?' · '+TIER_ALIAS[tier]:''))+'</span>'+
          '<span class="tdesc">'+esc(TIER_DESC[tier]||"")+'</span>'+
          '<span class="tcount">'+tb.length+' 家 · '+cnt+' 款</span></div>';
        /* 拆：有主价的块留在上方；无主价的卡收进本梯队末尾的折叠区 */
        const priced = [], np = [];
        tb.forEach(b=>{
          const pk = b.items.filter(hasMain);
          b.items.filter(x=>!hasMain(x)).forEach(x=>np.push(x));
          if(!pk.length) return;
          const ps = pk.map(i=>i.hk.p||0).filter(v=>v>0);
          priced.push(Object.assign({}, b, { items: pk, np: b.items.length - pk.length,
            lo: ps.length ? Math.min(...ps) : 0, hi: ps.length ? Math.max(...ps) : 0 }));
        });
        const multi  = priced.filter(b => b.items.length > 1);
        const single = priced.filter(b => b.items.length <= 1);
        multi.forEach(b=>{
          html += brandHeadHTML(b) + '<div class="grid">'+b.items.map(cardHTML).join('')+'</div>';
        });
        if(single.length){
          /* 2026-12-24：只有 1 家时不写这句（tsub 已给梯队信息，卡片有 badge），
             否则「提示语 + 1 张卡」比一个正常品牌块还占地方。 */
          if(single.length >= 2)
          html += '<p class="tnote" style="margin:6px 0 8px">单一产品线酒庄（本组仅收录 1 款，无可聚合的产品线）</p>';
          html += '<div class="grid">'+single.flatMap(b=>b.items).map(cardHTML).join('')+'</div>';
        }
        if(np.length){
          const st = {};
          np.forEach(x=>{ st[x.status] = (st[x.status]||0)+1; });
          const sum = Object.keys(NP_LABEL).filter(k=>st[k]).map(k=>NP_LABEL[k]+" "+st[k]).join(" · ");
          html += '<details class="npfold"'+(foldOn?'':' open')+'><summary>暂无报价 · '+np.length+' 款'+
            (sum?'<span class="np-sum">'+esc(sum)+'</span>':'')+'</summary>'+
            '<div class="np-body"><p class="np-lead">以下 '+np.length+' 款当前没有可核验的在售主价（缺货 / 下架 / 无零售渠道），仍保留卡片供查年份、规格与历史记录；补到主价后会自动回到上方。</p>'+
            '<div class="grid">'+np.map(cardHTML).join('')+'</div></div></details>';
        }
      });
      return;
    }
    html += '<div class="grid">'+items.map(cardHTML).join('')+'</div>';
  });
  $cv.innerHTML = html;
  $tv.innerHTML = "";
  if(window.__foldNotes) window.__foldNotes();   /* 2026-12-18：动态渲染后重跑长 note 折叠 */
}

/* ---------- events ---------- */
const chipsBox = document.getElementById("chips");

/* chip 激活态唯一同步点。梯队 chip 逻辑上属于 C 组（⊂ 小农香槟）：
   选中任一梯队时，C chip 挂 parent-on，提示「仍在 C 组内，只是收窄到某档」。 */
function syncChipState(){
  [...chipsBox.querySelectorAll(".chip")].forEach(c=>{
    if(c.dataset.k === "fav") return;
    const on = c.dataset.k === state.f;
    c.classList.toggle("on", on);
    c.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const cChip = chipsBox.querySelector('.chip[data-k="C"]');
  if(cChip) cChip.classList.toggle("parent-on", ["t1","t2","t3"].includes(state.f));
  /* 梯队子分组默认收起：只有落在 C 组（或其中某一档）时才展开。
     默认视图少 3 个 chip，也让「梯队 ⊂ 小农」这层关系靠交互本身表达。 */
  if(tierBox) tierBox.hidden = !["C","t1","t2","t3"].includes(state.f);
}
/* 连续出现的 sub 项共用一个 .chip-subgroup 容器（带「小农梯队」标签），
   遇到非 sub 项即关闭，保证梯队不会和「礼盒装」等一级分类混在一个框里。 */
let subBox = null;   /* 构建期游标：连续 sub 项共用，遇到非 sub 项即置 null */
let tierBox = null;  /* 容器引用：构建结束后保留，供 syncChipState 控制显隐 */
[...FILTERS, ...PRICE_CHIPS].forEach(f=>{
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip" + (f.k==="all"?" on":"") + (f.sub?" sub":"");
  b.textContent = f.t; b.dataset.k = f.k;
  b.setAttribute("aria-pressed", f.k === "all" ? "true" : "false");
  b.onclick = ()=>{
    state.f = f.k;
    syncChipState();
    render();
  };
  if(f.sub){
    if(!subBox){
      subBox = document.createElement("div");
      subBox.className = "chip-subgroup";
      subBox.setAttribute("role", "group");
      subBox.setAttribute("aria-label", "小农香槟 · 梯队（子筛选）");
      const lab = document.createElement("span");
      lab.className = "lab"; lab.textContent = "小农梯队";
      subBox.appendChild(lab);
      chipsBox.appendChild(subBox);
      tierBox = subBox;
    }
    subBox.appendChild(b);
  }else{
    subBox = null;
    chipsBox.appendChild(b);
  }
});
syncChipState();   /* 初始态按 state.f 同步：默认 all → 梯队子分组收起 */

/* 只看收藏：独立维度（不是 state.f），挂在 chips 末尾 */
(function(){
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.id = "favOnly"; b.dataset.k = "fav";
  b.textContent = "★ 收藏"; b.setAttribute("aria-pressed","false");
  b.onclick = ()=>{
    state.fav = !state.fav;
    b.classList.toggle("on", state.fav);
    b.setAttribute("aria-pressed", state.fav ? "true" : "false");
    render();
  };
  chipsBox.appendChild(b);
})();

/* 2026-12-14 P0：口径条上的"只看可比价"按钮 → 等价于点"可比价" chip */
(function(){
  var btn=document.getElementById("onlyCmp");
  if(!btn) return;
  btn.addEventListener("click",function(){
    var t=[].slice.call(chipsBox.children).filter(function(c){return c.dataset.k==="cmp";})[0];
    if(t){ t.click(); window.scrollTo({top:document.getElementById("chips").offsetTop-80,behavior: motionOK() ? "smooth" : "auto"}); }
  });
})();

/* ---------- 多维分类筛选 UI（快捷入口 + 风格/预算/生产商/瓶型/特色） ---------- */
const facetsBox = document.getElementById("facets");

function facetOn(type, k){
  return type === "styles"
    ? state.facets.styles.indexOf(k) >= 0
    : state.facets[type] === k;
}
function syncFacetUI(){
  [...facetsBox.querySelectorAll(".chip")].forEach(b=>{
    const on = facetOn(b.dataset.facet, b.dataset.k);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}
function setFacet(type, k, multi){
  const f = state.facets;
  if(multi){
    const i = f.styles.indexOf(k);
    if(i >= 0) f.styles.splice(i, 1); else f.styles.push(k);
  } else {
    f[type] = f[type] === k ? "" : k;
  }
  syncFacetUI();
  render();
}
function facetChip(type, k, label, multi){
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip";
  b.dataset.facet = type; b.dataset.k = k;
  b.textContent = label;
  const on = facetOn(type, k);
  b.classList.toggle("on", on);
  b.setAttribute("aria-pressed", on ? "true" : "false");
  b.addEventListener("click", ()=>setFacet(type, k, multi));
  return b;
}
function facetRow(label, nodes){
  const row = document.createElement("div"); row.className = "frow";
  const lb = document.createElement("span"); lb.className = "flabel"; lb.textContent = label;
  const box = document.createElement("div"); box.className = "fchips";
  box.setAttribute("role", "group"); box.setAttribute("aria-label", label);
  nodes.forEach(n=>box.appendChild(n));
  row.append(lb, box);
  return row;
}
(function buildFacets(){
  facetsBox.innerHTML = "";
  facetsBox.appendChild(facetRow("快捷", [
    facetChip("producer", "RM", "小农精选", false),
    facetChip("bottle", "375", "375ml 小瓶", false),
    facetChip("special", "any", "特色酒款", false)
  ]));
  facetsBox.appendChild(facetRow("地区", REGION_KEYS.map(r=>facetChip("region", r.k, r.t, false))));
  /* 2026-12-14: 专业字段维度，选项来自 FIELD_OPTS 聚合结果 */
  if(FIELD_OPTS.village.length)
    facetsBox.appendChild(facetRow("村庄", FIELD_OPTS.village.map(([k,c])=>facetChip("village", k, k+"（"+c+"）", false))));
  if(FIELD_OPTS.cru.length)
    facetsBox.appendChild(facetRow("级别", FIELD_OPTS.cru.map(([k,c])=>facetChip("cru", k, k+"（"+c+"）", false))));
  /* 2026-12-24：NV / 年份。基础分类轴，放在补糖之前 */
  facetsBox.appendChild(facetRow("年份", VINTAGE_KEYS.map(v=>facetChip("vintage", v.k, v.t, false))));
  if(FIELD_OPTS.dosage.length)
    facetsBox.appendChild(facetRow("补糖", FIELD_OPTS.dosage.map(([k,c])=>facetChip("dosage", k, k+"（"+c+"）", false))));
  if(FIELD_OPTS.age.length)
    facetsBox.appendChild(facetRow("适饮期", FIELD_OPTS.age.map(([k,t])=>facetChip("age", k, t, false))));
  facetsBox.appendChild(facetRow("风格", STYLE_KEYS.map(s=>facetChip("styles", s, s, true))));
  facetsBox.appendChild(facetRow("预算", PRICE_BANDS.map(b=>facetChip("price", b.k, b.t, false))));
  facetsBox.appendChild(facetRow("生产商", PRODUCER_KEYS.map(p=>facetChip("producer", p.k, p.t, false))));
  facetsBox.appendChild(facetRow("瓶型", BOTTLE_KEYS.map(b=>facetChip("bottle", b.k, b.t, false))));
  facetsBox.appendChild(facetRow("特色", SPECIAL_KEYS.map(s=>facetChip("special", s.k, s.t, false))));

  const clearRow = document.createElement("div"); clearRow.className = "frow";
  const lb = document.createElement("span"); lb.className = "flabel";
  const clear = document.createElement("button");
  clear.type = "button"; clear.className = "fclear"; clear.textContent = "清空分类筛选";
  clear.addEventListener("click", ()=>{
    state.facets = { styles:[], price:"", producer:"", bottle:"", special:"", region:"", village:"", cru:"", dosage:"", age:"", vintage:"" };
    syncFacetUI();
    render();
  });
  clearRow.append(lb, clear);
  facetsBox.appendChild(clearRow);
})();

const qEl = document.getElementById("q"), sw = document.getElementById("sw");

/* 输入防抖 120ms + 0ms 合帧：避免每次按键都全量重建 33 张卡片。
   用 setTimeout 而非按帧回调：后台标签页、headless、部分 webview 下按帧回调不触发。 */
let _rTimer = 0, _rRaf = 0;
function renderSoon(delay){
  clearTimeout(_rTimer);
  clearTimeout(_rRaf);
  _rTimer = setTimeout(()=>{
    _rRaf = setTimeout(()=>{ _rRaf = 0; render(); }, 0);
  }, delay || 0);
}

qEl.addEventListener("input", ()=>{
  state.q = qEl.value.trim();
  sw.classList.toggle("has", !!state.q);
  renderSoon(120);
  /* P1 补全 (2026-12-10)：q 同步写入 hash（防抖 200ms），便于分享/回退。
     writeHash 为函数声明，已提升，此处调用安全。 */
  writeHashSoon(200);
});
document.getElementById("clr").onclick = ()=>{ clearTimeout(_rTimer); clearTimeout(_rRaf); qEl.value=""; state.q=""; sw.classList.remove("has"); render(); qEl.focus(); writeHash(); };

document.getElementById("viewseg").addEventListener("click", e=>{
  const b = e.target.closest("button"); if(!b) return;
  state.view = b.dataset.view;
  [...e.currentTarget.children].forEach(x=>x.classList.toggle("on", x===b));
  render();
});

/* 窄屏强制卡片视图：桌面切到表格后缩窗，不会停留在无切换入口的表格 */
const narrowMQ = window.matchMedia("(max-width:719px)");
function ensureCardOnNarrow(e){
  if(!(e.matches || narrowMQ.matches)) return;
  if(state.view === "card") return;
  state.view = "card";
  [...document.getElementById("viewseg").children].forEach(x=>{
    x.classList.toggle("on", x.dataset.view === "card");
  });
  render();
}
if(narrowMQ.addEventListener) narrowMQ.addEventListener("change", ensureCardOnNarrow);
else if(narrowMQ.addListener) narrowMQ.addListener(ensureCardOnNarrow);
ensureCardOnNarrow(narrowMQ);
document.getElementById("curseg").addEventListener("click", e=>{
  const b = e.target.closest("button"); if(!b) return;
  state.cur = b.dataset.cur;
  [...e.currentTarget.children].forEach(x=>x.classList.toggle("on", x===b));
  render();
});
document.getElementById("sort").addEventListener("change", e=>{ state.sort = e.target.value; render(); });
document.getElementById("scope").addEventListener("change", e=>{ state.scope = e.target.value; render(); });

/* 深度链接：初始化时按白名单解析一次 hash（合法值才生效，非法值回退默认），
   并让控件选中态跟随 state；之后监听 hashchange，支持前进/后退与分享链接。 */
restoreState();
applyHash();
syncSegUI();
/* 记录自己写入的 hash，避免 writeHash 触发的 hashchange（replaceState 失败回退 location.hash 时会触发）
   造成多余的一次 applyHash+render 往返。外部复制链接/手改 URL 仍正常响应。 */
let _lastWrittenHash = null;
window.addEventListener("hashchange", ()=>{
  const now = location.hash || "";
  if(_lastWrittenHash !== null && now === _lastWrittenHash){ _lastWrittenHash = null; return; }
  _lastWrittenHash = null;
  if(!applyHash()) return;
  syncSegUI();
  render();
});

/* 展开/收起：统一入口，同步 aria-expanded */
function toggleCard(main){
  const card = main.closest(".card");
  if(!card) return;
  const open = card.classList.toggle("open");
  main.setAttribute("aria-expanded", open ? "true" : "false");
  /* ASTRA: 展开时才生成详情 DOM */
  if(open) fillDetails(card);
}

/* P0 (2026-12-10)：图片 onerror 全局委托（capture=true，error 事件不冒泡）。
   取代原先 cardHTML 里的内联 onerror——那会把未转义的 it.image 拼进 JS 字符串字面量，存在 XSS 缺口。
   现改为在 $cv 上统一捕获 img 加载失败，复用 phFor(it) 生成占位图；phFor 返回 data:URI，不会再失败，无死循环。 */
document.getElementById("cardview").addEventListener("error", e=>{
  const img = e.target;
  if(!img || img.tagName !== "IMG") return;
  const card = img.closest(".card"); if(!card) return;
  const it = D.find(x => x.id === card.dataset.id); if(!it) return;
  img.onerror = null;
  /* 三级回退: webp→png→data:URI 占位。dataset 标记防同一级重复触发 */
  const src = img.getAttribute("src") || "";
  if(!img.dataset.fb && /\.webp$/i.test(src)){
    img.dataset.fb = "1";
    img.src = src.replace(/\.webp$/i, ".png");
  } else if(!img.dataset.fb2 && /\.png$/i.test(src)){
    img.dataset.fb2 = "1";
    img.src = phFor(it);
  } else {
    img.src = phFor(it);
  }
}, true);

document.getElementById("cardview").addEventListener("click", e=>{
  /* MO: 窄屏下展开/收起非最低价地区的报价明细 */
  const exp = e.target.closest(".pexp");
  if(exp){
    const row = exp.closest(".prow");
    if(row){
      const open = row.classList.toggle("open");
      exp.setAttribute("aria-expanded", open ? "true" : "false");
      exp.textContent = open ? "收起" : "明细";
    }
    return;
  }
  /* 收藏星标：先于下面的 a/button 守卫处理（它本身就是 button） */
  const fb = e.target.closest(".fav");
  if(fb){
    const on = toggleFav(fb.dataset.fav);
    fb.setAttribute("aria-pressed", on ? "true" : "false");
    fb.textContent = on ? "★" : "☆";
    if(state.fav) render();
    return;
  }
  /* 2026-12-29：B2 年份梯行——首次展开才生成那张完整卡片（图/渠道/Wine-Searcher/备注全在） */
  const vlRow = e.target.closest(".vl-row");
  if(vlRow){
    const item = vlRow.closest(".vl-item");
    if(!item) return;
    const open = item.classList.toggle("open");
    vlRow.setAttribute("aria-expanded", open ? "true" : "false");
    const exp = vlRow.querySelector(".vl-exp");
    if(exp) exp.textContent = open ? "收起 ▴" : "展开 ▾";
    if(open && !item.dataset.loaded){
      const it = D.find(x => x.id === item.dataset.id);
      const box = item.querySelector(".vl-detail");
      if(it && box){
        box.innerHTML = cardHTML(it);
        item.dataset.loaded = "1";
        if(window.__foldNotes) window.__foldNotes();
      }
    }
    return;
  }
  /* 2026-12-18：点长 note 只展开这段文字，不连带展开整张卡的明细（原来两个一起开，页面会跳） */
  if(e.target.closest(".dnote.long")) return;
  if(e.target.closest("a, button")) return;
  const main = e.target.closest(".card-main");
  if(main) toggleCard(main);
});

/* 2026-12-18：C 组卡内「同酒庄其他产品线」跳转。
   目标卡的详情是按需渲染的（fillDetails + dataset.loaded 守卫），
   所以必须先展开再滚动，否则滚过去是一片空白。 */
$cv.addEventListener("click", e=>{
  const a = e.target.closest("[data-target]");
  if(!a) return;
  const tgt = String(a.dataset.target || "").replace(/["'\\]/g, "");
  let card = $cv.querySelector('.card[data-id="'+tgt+'"]');
  /* 2026-12-29：B2 年份梯的行卡片是按需生成的，目标未展开时先展开该行 */
  if(!card){
    const vlItem = $cv.querySelector('.vl-item[data-id="'+tgt+'"]');
    if(vlItem){
      const row = vlItem.querySelector(".vl-row");
      if(row && !vlItem.classList.contains("open")) row.click();
      card = vlItem.querySelector(".card");
    }
  }
  if(!card) return;
  /* 2027-01-01：目标卡若在「暂无报价」折叠区里，先展开折叠区再滚过去 */
  const fold = card.closest("details.npfold");
  if(fold && !fold.open) fold.open = true;
  e.preventDefault();
  if(!card.classList.contains("open")){
    const m = card.querySelector(".card-main");
    if(m) toggleCard(m);
  }
  card.scrollIntoView({ behavior: motionOK() ? "smooth" : "auto", block: "center" });
  card.classList.add("flash");
  setTimeout(()=>card.classList.remove("flash"), 1500);
});

/* 键盘：Enter / Space 展开（role=button 的应有行为） */
document.getElementById("cardview").addEventListener("keydown", e=>{
  /* A5 (2026-12-15)：Esc 关闭已展开的卡片，焦点还给 .card-main。
     放在守卫之前：焦点已移入展开区（链接/按钮）时也必须能退出，否则键盘用户没有退路。 */
  if(e.key === "Escape"){
    const vlItem = e.target.closest(".vl-item.open");
    if(vlItem){
      const row = vlItem.querySelector(".vl-row");
      vlItem.classList.remove("open");
      if(row){ row.setAttribute("aria-expanded","false"); row.focus(); }
      e.preventDefault();
      return;
    }
    const card = e.target.closest(".card");
    if(card && card.classList.contains("open")){
      const main = card.querySelector(".card-main");
      card.classList.remove("open");
      if(main){ main.setAttribute("aria-expanded","false"); main.focus(); }
      e.preventDefault();
      return;
    }
  }
  if (e.target.closest("a, button, summary")) return; /* P0 守卫: 焦点在链接/按钮/summary 内时不拦截 Enter/Space (2026-12-10) */
  if(e.key!=="Enter" && e.key!==" " && e.key!=="Spacebar") return;
  const main = e.target.closest(".card-main");
  if(!main) return;
  e.preventDefault();
  toggleCard(main);
});

/* 回到顶部 */
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", ()=>{
  toTop.classList.toggle("on", window.scrollY > 600);
}, {passive:true});
toTop.addEventListener("click", ()=>{
  const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* 2026-12-15：本页可长到 44000px，全程 smooth 实测 1.7s 才回顶，反而拖沓且中途无法打断。
     超过 6000px 直接跳（"回到顶部"的语义是"立刻回去"，不是"滑回去"）。 */
  const far = window.scrollY > 6000;
  window.scrollTo({top:0, behavior: (isReduced || far) ? "auto" : "smooth"}); /* P2: 尊重减少动态 (2026-12-10) */
});

/* 汇率 / 更新日期三处同步 */
const fxText = "1 HKD = " + FX + " CNY";
document.getElementById("fxline").textContent = FX_DATE + " ECB · 报价日期见各卡";
document.getElementById("fxfoot").textContent = fxText;
document.getElementById("fxsrc").textContent = FX_SOURCE;
document.getElementById("upd").textContent = UPDATED;
/* 页头条数动态化：总条数与 D 组（平台预售）条数均由 D 数组实时计算，扩条目后自动跟随 */
document.getElementById("cnt-total").textContent = D.length;
document.getElementById("cnt-d").textContent = D.filter(isPresale).length;
/* 2026-12-14 P0：可比价款数（两地有报价且年份/批次可比），页头与口径条共用 */
(function(){
  var n = D.filter(function(x){ return x.cn.p && x.hk.p && !vintageMismatch(x); }).length;
  ["cnt-cmp","cnt-cmp2"].forEach(function(id){ var el=document.getElementById(id); if(el) el.textContent=n; });
})();
document.title = "香港香槟价格库 · " + D.length + " 款一手报价（含中国内地比价）";
document.getElementById("updfoot").textContent = UPDATED;
/* 覆盖动态统计（必修6）：按 D 数组实时算三地覆盖，不再写死"本次复核 14 款" */
const cnN=D.filter(x=>x.cn&&x.cn.p>0).length,
      hkN=D.filter(x=>x.hk&&x.hk.p>0).length,
      moN=D.filter(x=>x.mo&&x.mo.p>0).length,
      all3=D.filter(x=>x.cn&&x.cn.p>0&&x.hk&&x.hk.p>0&&x.mo&&x.mo.p>0).length;
document.getElementById("coverageNote").innerHTML =
  "覆盖 "+D.length+" 款：内地 "+cnN+" · 香港 "+hkN+" · 两地齐全 "+all3
  + "。<span>"+COVERAGE_NOTE+"</span>";

/* 数据日期一致性自检：有报价晚于 UPDATED 时提示（不阻断渲染） */
(function(){
  const dates = [];
  D.forEach(d => {
    if(d.cn && d.cn.date) dates.push(d.cn.date);
    if(d.hk && d.hk.date) dates.push(d.hk.date);
    [...(d.cn_offers||[]), ...(d.hk_offers||[])].forEach(o => o.date && dates.push(o.date));
  });
  dates.sort();
  const max = dates[dates.length-1] || "";
  if(max && max > UPDATED) console.warn("[数据] 最新报价日期 " + max + " 晚于 UPDATED=" + UPDATED + "，请同步修改");
})();

/* 2027-01-01：原「分类待核对」控制台清单已删。
   该标记不再写进用户可见备注（分类依据直接写成陈述句留在备注里），
   构建期由 _validate.js 的 INTERNAL_RE 拦截，写回来自动报错。 */

render();
