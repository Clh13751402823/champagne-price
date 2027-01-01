// 数据自检脚本：运行 node _validate.js，输出 OK <条数> 或错误清单
// 用途：每批入库后必跑，拦截字段类型/缺失/重复等数据质量问题
const fs=require('fs'),vm=require('vm');
const path=require('path');
const dataJs=fs.readFileSync(path.join(__dirname,'data.js'),'utf8');
const ctx={};vm.createContext(ctx);
vm.runInContext(dataJs+'\n;globalThis.__D=D;globalThis.__LOG=EDIT_LOG;',ctx);
const D=ctx.__D,e=[],ids=new Set();
/* 2026-12-18：梯队是酒庄级（enrich.js HOUSE_TIER 为唯一真相），C 组卡上的 tier 只是冗余副本，
   必须与表一致 —— 否则同一家酒庄会被拆到两个梯队，前端品牌块跟着裂开。 */
const ec={};vm.createContext(ec);
vm.runInContext(fs.readFileSync(path.join(__dirname,'enrich.js'),'utf8')+';globalThis.__T=HOUSE_TIER;',ec);
const HOUSE_TIER=ec.__T;
const isPresale=it=>!!(it.cn&&it.cn.presale);   /* P0(2026-12-16)：D 组拆为渠道属性，group 只放 A/B/C */
const req=(o,k)=>{if(!o[k])e.push(o.id+': missing '+k)};
/* EDIT_LOG：新增条目必须有「YYYY-MM-DD 新增」留档；基线为 2026-12-11 现存 46 id（已抽到 data.js） */
const EDIT_LOG=ctx.__LOG;
const logged=new Set(EDIT_LOG.map(x=>x.id));
const BASELINE_IDS=new Set(["krug-clos-dambonnay","jacques-selosse","egly-ouriet-les-crayeres","philipponnat-clos-des-goisses","salon-le-mesnil","krug-clos-du-mesnil","louis-roederer-collection-242","krug-grande-cuvee","bollinger-special-cuvee","dom-perignon-vintage","perrier-jouet-grand-brut","veuve-clicquot-yellow-label","moet-imperial","taittinger-brut-reserve","laurent-perrier-la-cuvee","lanson-black-label","charles-heidsieck-brut-reserve","louis-roederer-cristal","krug-vintage","krug-collection","bollinger-la-grande-annee","bollinger-rd","dom-perignon-p2","perrier-jouet-belle-epoque","veuve-clicquot-la-grande-dame","taittinger-comtes-de-champagne","laurent-perrier-grand-siecle","charles-heidsieck-blanc-des-millenaires","lanson-noble-cuvee","jacques-selosse-initial","egly-ouriet-les-premices","larmandier-bernier-latitude","georges-laval-les-chenes","cedric-bouchard-roses-de-jeanne","savart-louverture","pierre-peters-reserve-oger","ulysse-collin-les-pierrieres","jacquesson-cuvee-743","roger-coulon-heri-hodie","delta-delamotte-blanc-de-blancs","delta-deutz-brut-classic","delta-ruinart-r-brut","delta-perrier-jouet-blanc-de-blancs","delta-louis-roederer-vintage-2015","pjf-charles-dufour-13","pjf-bruno-paillard-2012"]);
D.forEach(it=>{
 if(ids.has(it.id))e.push('dup '+it.id);ids.add(it.id);
 if(!['A','B1','B2','C'].includes(it.group))e.push(it.id+': group');
 ['house_cn','house_en','cuvee_cn','cuvee_en','vintage','image'].forEach(k=>req(it,k));
 if(it.image && !fs.existsSync(path.join(__dirname,it.image))) e.push(it.id+': image 文件不存在 '+it.image);
 if(!BASELINE_IDS.has(it.id) && !logged.has(it.id)) e.push(it.id+': 新增 id 未进 EDIT_LOG');
 if(!Array.isArray(it.styleTags))e.push(it.id+': styleTags');
 if(typeof it.bottleSize!=='number')e.push(it.id+': bottleSize');
 if(it.group==='C'){
  const ht=HOUSE_TIER[it.house_en];
  if(!ht) e.push(it.id+': C 组酒庄未在 HOUSE_TIER 登记（'+(it.house_en||'空 house_en')+'）');
  else{
   if(!['第一梯队','第二梯队','第三梯队'].includes(ht.tier)) e.push(it.id+': HOUSE_TIER tier 枚举');
   if(it.tier!==ht.tier) e.push(it.id+': tier 与 HOUSE_TIER 不一致（卡「'+it.tier+'」/ 表「'+ht.tier+'」）');
  }
 }
 ['cn','hk','mo'].forEach(r=>{if(!it[r]||typeof it[r].p!=='number')e.push(it.id+': '+r+'.p')});
 ['cn_offers','hk_offers','mo_offers'].forEach(k=>{if(!Array.isArray(it[k]))e.push(it.id+': '+k)});
 /* offer 字符串价格：4 位及以上必须带千分位逗号 */
 const PRICE_RE=/(¥|HK\$|US\$|€)\s*(\d[\d,]*)/g;
 ['cn_offers','hk_offers','mo_offers'].forEach(k=>{ (it[k]||[]).forEach(o=>{
   if(typeof o.p!=='string')return; let m;
   while((m=PRICE_RE.exec(o.p))){ if(/^\d{4,}$/.test(m[2])) e.push(it.id+' offer '+o.p+' 缺千分位'); }
 });});
 if(!isPresale(it)&&it.cn.p>0&&(!it.cn.date||(!it.cn.url&&it.cn.sourceType!=="user")))e.push(it.id+': cn date/url 或 sourceType=user');
 if(it.hk.p>0&&(!it.hk.date||!it.hk.url))e.push(it.id+': hk date/url');
 if(isPresale(it)){const p=it.cn.presale;
  if(!p||typeof p!=='object')e.push(it.id+': presale');
  else{
   ['platform','mode','payNow','currency'].forEach(k=>{if(p[k]===undefined||p[k]==='')e.push(it.id+': presale.'+k)});
   if(!['deposit','full','tax-opt'].includes(p.mode))e.push(it.id+': presale.mode');
   if(p.mode==='deposit'){
     /* 主价已降级为 0（下架/无货）时不再对账；presale 字段作为历史记录保留 */
     if(it.cn.p>0&&p.serviceFee+p.balance!==it.cn.p)e.push(it.id+': p≠serviceFee+balance');
     if(p.payNow!==p.serviceFee+p.prepayment)e.push(it.id+': payNow≠serviceFee+prepayment');
     if(p.prepayment<0)e.push(it.id+': prepayment<0');
   } else if(p.mode==='full'){
     if(it.cn.p!==p.payNow)e.push(it.id+': full p≠payNow');
     if(p.serviceFee!==0||p.prepayment!==0||p.balance!==0)e.push(it.id+': full 费用字段应全0');
   }
   if(p.shipCostMin!==null&&p.shipCostMax!==null&&p.shipCostMin>p.shipCostMax)e.push(it.id+': shipCostMin>Max');
   ['orderRefundable','prepaymentRefundable'].forEach(k=>{
     const v=p[k];
     if(typeof v!=='boolean'&&v!==null)e.push(it.id+': presale.'+k+' 非boolean/null');
     if(v===null&&!p.refundNote)e.push(it.id+': presale.'+k+' null缺refundNote');
   });
   if(p.shipCostMin===null&&!p.shipNote)e.push(it.id+': shipCost null缺shipNote');
  }
  if(!it.cn.date)e.push(it.id+': cn.date 必填');
  if(!it.cn.url&&!it.cn.urlType)e.push(it.id+': cn.url/urlType 至少一个');
 }
 const v=it.variants||{};
 [...(v.other_years||[]),...(v.other_editions||[])].forEach(o=>{
  if(!['CNY','HKD','USD','EUR','MOP'].includes(o.currency))e.push(it.id+': var currency '+o.currency);
  if(o.p>0&&(!o.date||!o.url))e.push(it.id+': var '+o.label+' date/url');
  if(o.p>0){
   if(!o.url)e.push(it.id+': var '+o.label+' url 空');
   if(!['product','channel','wechat','login'].includes(o.urlType))e.push(it.id+': var '+o.label+' urlType 枚举');
   if(o.urlType!=='product'&&!['user','platform','official','channel'].includes(o.sourceType))e.push(it.id+': var '+o.label+' sourceType 必填');
  }
 });
 /* kind 护栏：每个 variant（含 pending）必须显式 kind，且与渲染层 classify(label) 严格同构 */
 const KIND_ED=/P2|P3|除渣|礼盒|Vinothèque|Late Release|Collection|L\.?V\.?|Édition|Edition|It[ée]ration/i;
 const kindOf=o=>{const L=String(o.label||'');
  if(/Base\s*20\d{2}/i.test(L))return 'base';
  if(KIND_ED.test(L))return 'edition';
  if(/(19|20)\d{2}/.test(L))return 'year';
  return 'cuvee';};
 [...(v.other_years||[]),...(v.other_editions||[]),...(v.related||[]),...(v.pending_variants||[])].forEach(o=>{
  if(!['year','edition','cuvee','base'].includes(o.kind))e.push(it.id+': var '+o.label+' kind 枚举缺失');
  else if(o.kind!==kindOf(o))e.push(it.id+': var '+o.label+' kind='+o.kind+' 与 label 规则不一致');
 });
});
/* 必修3：展示字段不得包含块注释标记（斜杠星号） */
if(JSON.stringify(D).includes("/*")||JSON.stringify(D).includes("*/")) e.push("display field contains block comment marker");
/* 2026-12-31：status 是「卡片报价状态」，前端徽章直接读它 —— 非 ok 只允许出现在无主价的卡上 */
const ST_OK=['ok','out_of_stock','delisted','no_listing','data_insufficient'];
D.forEach(it=>{
 if(!ST_OK.includes(it.status)) e.push(it.id+': status 枚举（'+it.status+'）');
 else if(it.status!=='ok' && (it.cn.p>0||it.hk.p>0)) e.push(it.id+': status='+it.status+' 但仍有主价（有价即 ok）');
});
/* 2026-12-31：用户可见文本不得夹带内部标记 / 运维指令。
   notes → 卡片明细「备注」；cn.note / hk.note / mo.note → 主价行下的 .dnote，页面原样渲染；
   cn_offers[].note / hk_offers[].note / mo_offers[].note → 明细里每条 offer 的「备注：」（offerHTML）。
   历史上 [分类待核对]、【待补采】、gap_hunt.py 命令行、「见 hk_offers」就是这样漏到前台的。 */
const VIS_FIELDS=[['notes',it=>it.notes],['cn.note',it=>it.cn&&it.cn.note],['hk.note',it=>it.hk&&it.hk.note],['mo.note',it=>it.mo&&it.mo.note]];
const INTERNAL_RE=/\[分类待核对|【待补采|补采：|gap_hunt|_batch1\/|EDIT_LOG|\bhk_offers\b|\bcn_offers\b|python\s/i;
D.forEach(it=>{
 VIS_FIELDS.forEach(([k,get])=>{
  const m=String(get(it)||'').match(INTERNAL_RE);
  if(m) e.push(it.id+' '+k+' 含内部标记「'+m[0]+'」');
 });
 /* 2027-01-01：明细级 offer.note 也会被 offerHTML 渲染成「备注：」，同样要扫 */
 ['cn_offers','hk_offers','mo_offers'].forEach(k=>(it[k]||[]).forEach((o,i)=>{
  const m=String(o.note||'').match(INTERNAL_RE);
  if(m) e.push(it.id+' '+k+'['+i+'].note 含内部标记「'+m[0]+'」');
 }));
});
console.log(e.length?e.join('\n'):'OK '+D.length+' items');process.exit(e.length?1:0);
