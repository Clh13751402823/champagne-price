/* ================================================================
 * data.js — 香槟比价数据集（从 champagne-price-compare.html 抽出）
 * 改价 / 加款 / 变体只动本文件；浏览器全局 const D / EDIT_LOG 可读。
 * 字段说明见 HTML 内联顶部注释；结构规则以 _validate.js 为准。
 * ================================================================ */

const D = [
{id:"krug-clos-dambonnay", group:"B1", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克", cuvee_en:"Clos d'Ambonnay", cuvee_cn:"安博奈园", vintage:"2006", image:"images/krug-clos-dambonnay.webp",
 bottleSize:750, producerType:"NM", special:"", styleTags:["单一园","年份"],
  dosageLevel:"Brut", vcn:"", vhk:"2006",
 cn:{p:0, ch:"", url:"", date:"2026-12-11", spec:"750ml", note:"无正规零售渠道 · 内地无可核验现货页"},
 hk:{p:24528, m:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-krug-clos-d-ambonnay-2006.html", date:"2026-12-11", spec:"750ml · 2006（礼盒）", note:"2006 全渠道唯一一手零售；单瓶 75cl In Stock；直达商品页"}, 
 cn_offers:[],
 hk_offers:[
  {p:"HK$24,528", ch:"Millesima Hong Kong", spec:"750ml · 2006（礼盒）", tax:"按页面运费规则", stock:"有货", url:"https://www.millesima.com.hk/champagne-krug-clos-d-ambonnay-2006.html", date:"2026-12-11", note:"主价；单瓶 75cl"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"}, ws_vintages:[],
 variants:{ /* VARIANT: krug-clos-dambonnay 年份 */
  other_years:[
   {kind:"year",label:"2006", p:24528, currency:"HKD", ch:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-krug-clos-d-ambonnay-2006.html",urlType:"product", date:"2026-12-11", note:"主价"},
   {kind:"year",label:"2000", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
   {kind:"year",label:"1998", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
   {kind:"year",label:"1995", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"}
  ],
  other_editions:[], related:[]
 },
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"}, mo_offers:[],
 notes:"Clos d'Ambonnay 为 Krug 黑中白单一园旗舰，产量极低；2006 为本次唯一查到的一手零售在售年份；其余年份全渠道无货，不编拍卖价。"},
{id:"jacques-selosse", group:"C", tier:"第一梯队", status:"ok",
 house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯", cuvee_en:"Extra Brut Millésimé", cuvee_cn:"年份特干", vintage:"2013", image:"images/jacques-selosse.webp",
 bottleSize:750, producerType:"RM", special:"", styleTags:["小农","年份"],
  dosageLevel:"Extra Brut", vcn:"", vhk:"2013",
 cn:{p:0, ch:"", url:"", date:"2026-12-11", spec:"750ml", note:"无正规零售渠道 · 内地无可核验现货页"},
 hk:{p:12690, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1180-jacques-selosse-millesime-2013", date:"2026-12-13", spec:"750ml · 2013", note:"主价取 2013 HK$11,850（VGC）；入库前核实：Bottle 750ml / Normal condition / 8 瓶 In Stock / ADD TO CART"}, 
 cn_offers:[],
 hk_offers:[
  {p:"HK$11,850", ch:"Vintage Grand Cru", spec:"750ml · 2013", tax:"按页面运费规则", stock:"有货（8 瓶）", url:"https://www.vintagegrandcru.com/wines/1180-jacques-selosse-millesime-2013", date:"2026-12-11", note:"主价；Bottle/Normal condition/In Stock；RP96"},
  {p:"HK$12,690", ch:"Ginsberg Chan", spec:"750ml · 2013", tax:"含税", stock:"有货（库存 4）", url:"https://ginsbergchan.com/products/jacques-selosse-extra-brut-premier-cru-millesime-2014", date:"2026-12-11", note:"原主价（2026-12-11 入库），VGC 同年份 HK$11,850 更低，降为备选；原价 HK$14,100 折后"},
  {p:"HK$8,500", ch:"Burgundy Cave", spec:"750ml · 2004 除渣 · 标签瑕疵", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/jacques-selosse-extra-brut-blanc-de-blancs-grand-cru-disgorged-2004-imperfect-label-nv-1-75cl", date:"2026-12-11", note:"品相瑕疵（Imperfect Label），进瑕疵块，不参与主价/跨版本最低"}
 ,
   {p:"HK$12,950", ch:"Vintage Grand Cru", spec:"750ml · 2010", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", date:"2026-12-12", note:"不同年份 2010；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页"}],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"}, ws_vintages:[],
 variants:{ /* VARIANT: jacques-selosse 版次/除渣批次 */
  other_years:[
   {kind:"year",label:"Selosse · Millésimé 2013", p:11850, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1180-jacques-selosse-millesime-2013",urlType:"product", date:"2026-12-11", note:"主价；Bottle/Normal/8 瓶 In Stock；原 ginsbergchan HK$12,690 降备选"},
   {kind:"year",label:"Selosse · Millésimé 2010", p:12950, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1180-jacques-selosse-millesime-2010",urlType:"product", date:"2026-12-11", note:"Bottle/Normal/1 瓶 In Stock；RP96"},
   {kind:"cuvee",label:"Selosse · V.O.", p:4250, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1604-jacques-selosse-version-originale-nv-0",urlType:"product", date:"2026-12-11", note:"Version Originale NV；Bottle/Normal/11 瓶；RP96"},
   {kind:"cuvee",label:"Selosse · Rosé", p:5810, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1800-jacques-selosse-brut-rose-nv-0",urlType:"product", date:"2026-12-11", note:"Brut Rosé NV；Bottle/Normal/14 瓶；RP96"},
   {kind:"cuvee",label:"Selosse · Ambonnay", p:5920, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1720-jacques-selosse-ambonnay-le-bout-du-clos-nv-0",urlType:"product", date:"2026-12-11", note:"Le Bout du Clos NV；Bottle/Normal/12 瓶；RP97"},
   {kind:"cuvee",label:"Selosse · Carelles", p:6170, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1718-jacques-selosse-les-carelles-nv-0",urlType:"product", date:"2026-12-11", note:"Les Carelles NV；Bottle/Normal/8 瓶；RP96"},
   {kind:"cuvee",label:"Selosse · Substance", p:0, currency:"HKD", ch:"", url:"", date:"2026-12-11", note:"ginsbergchan 多条全售罄（HK$6,100）；Sovy/Cru World Wine 线索无法实时核实，p:0 显示无"},
   {kind:"cuvee",label:"Selosse · Exquise", p:0, currency:"HKD", ch:"", url:"", date:"2026-12-11", note:"售罄"}
  ],
  other_editions:[
   {kind:"edition",label:"2004 除渣 · Blanc de Blancs GC（品相瑕疵）", p:8500, currency:"HKD", ch:"Burgundy Cave", url:"https://burgundycave.com/products/jacques-selosse-extra-brut-blanc-de-blancs-grand-cru-disgorged-2004-imperfect-label-nv-1-75cl",urlType:"product", date:"2026-12-11", note:"Imperfect Label 标签瑕疵", defect:"标签瑕疵"},
   {kind:"cuvee",label:"Selosse · Initial（BdB NV）", p:3970, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1656-jacques-selosse-initial-blanc-de-blancs-nv-0",urlType:"product", date:"2026-12-11", note:"Bottle/Normal/36 瓶；仅作版本列示，独立条目 jacques-selosse-initial 当前 HK$3,650 不变"},
   {kind:"edition",label:"Lieux Dits Collection NV（6 瓶箱）", p:0, currency:"HKD", ch:"", url:"", date:"2026-12-11", note:"整箱 6 瓶非单瓶口径，未收录"}
  ],
  related:[]
 },
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"}, mo_offers:[],
 notes:"高阶款 V.O./Rosé/Ambonnay/Carelles/Millésimé 2010 经 VGC 逐条核实（Bottle/Normal condition/In Stock）后入库 variants；Substance 全渠道售罄 p:0；Initial 独立主条目 jacques-selosse-initial 主价 HK$3,650 不动，VGC HK$3,970 作其备选。DUBL ESSE 为合作款（非自家香槟），Ratafia 为 70cl 利口酒，均不收录。2004 除渣款有品相瑕疵（Imperfect Label），单列瑕疵块不参与比价。"},
{id:"egly-ouriet-les-crayeres", group:"C", tier:"第一梯队", status:"ok",
 house_en:"Egly-Ouriet", house_cn:"欧格丽", cuvee_en:"Les Crayères", cuvee_cn:"克雷耶尔园", vintage:"NV", image:"images/egly-ouriet-les-crayeres.webp",
 bottleSize:750, producerType:"RM", special:"", styleTags:["小农","单一园"],
  dosageLevel:"Extra Brut", vcn:"", vhk:"NV",
 cn:{p:0, ch:"", url:"", date:"2026-12-11", spec:"750ml", note:"无正规零售渠道 · 内地无可核验现货页"},
 hk:{p:2050, m:"Ginsberg Chan", url:"https://ginsbergchan.com/products/egly-ouriet-les-crayeres-blanc-de-noirs-grand-cru-extra-brut-nv", date:"2026-12-11", spec:"750ml · NV", note:"此款为 NV 无年份，不同除渣批次/基酒年份见 variants；当前有货最低"}, 
 cn_offers:[],
 hk_offers:[
   {p:"HK$2,050", ch:"Ginsberg Chan", spec:"750ml · Les Crayeres BdB NV", tax:"按页面运费规则", stock:"有货", url:"https://ginsbergchan.com/products/egly-ouriet-les-crayeres-blanc-de-noirs-grand-cru-extra-brut-nv", date:"2026-12-11", note:"主价；NV 无年份"},
   {p:"HK$2,300", ch:"Lyndhurst Wine", spec:"750ml · Base 2017", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/egly-ouriet-blanc-de-noirs-vieilles-vignes-grand-cru-brut", date:"2026-12-18", note:"2026-12-18 实测 available"},
   {p:"HK$2,376", ch:"HK Online Wine Shop", spec:"750ml · Base 2017", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/egly-ouriet-blanc-de-noirs-vieilles-vignes-grand-cru-brut-base-2017-1x75cl", date:"2026-12-18", note:"2026-12-18 实测 available"},
   {p:"HK$2,475", ch:"Two More Glasses", spec:"750ml · Base 2017", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/egly-ouriet-blanc-de-noirs-vieilles-vignes-grand-cru-brut-base-2017-1x75cl", date:"2026-12-18", note:"2026-12-18 suggest 显示有货（商品页对脚本 403，用户浏览器可开）"},
   {p:"HK$2,640", ch:"kingswine.hk", spec:"750ml · Base 2014", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://kingswine.hk/products/33417900000btb2014", date:"2026-12-18", note:"2026-12-18 实测售罄"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"}, ws_vintages:[],
 variants:{ /* VARIANT: egly-ouriet-les-crayeres 批次 */
  other_years:[
   {kind:"year",label:"Egly · 2011", p:3280, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/2190-egly-ouriet-grand-cru-brut-millesime-2011",urlType:"product", date:"2026-12-11", note:"Grand Cru Brut Millésimé 2011；Bottle/Normal/4 瓶 In Stock；RP95"},
   {kind:"edition",label:"Egly · 其他除渣批次", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"}
  ],
  other_editions:[], related:[]
 },
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"}, mo_offers:[],
 notes:"此款为 NV 无年份，不同除渣批次/基酒年份见 variants。Egly 其他酒款（Les Vignes de Vrigny / Les Vignes de Bisseuil / Les Prémices / Grand Cru Millésime 等）非 Les Crayères，不混入本款。"},
{id:"philipponnat-clos-des-goisses", group:"B1", tier:"", status:"ok",
 house_en:"Philipponnat", house_cn:"菲丽宝娜", cuvee_en:"Clos des Goisses", cuvee_cn:"高士园", vintage:"2015", image:"images/philipponnat-clos-des-goisses.svg",
 bottleSize:750, producerType:"NM", special:"", styleTags:["单一园","年份"],
  dosageLevel:"Brut", vcn:"", vhk:"2015",
 cn:{p:0, ch:"", url:"", date:"2026-12-11", spec:"750ml", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$2,050 可参考）"},
 hk:{p:2050, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/philipponnat-clos-des-goisses-extra-brut-2015", date:"2026-12-11", spec:"750ml · 2015", note:"主价取 2015 HK$2,050（lyndhurst，同价年份取较新）；WE96/JS96；直达商品页"}, 
 cn_offers:[],
 hk_offers:[
  {p:"HK$2,050", ch:"Lyndhurst Wine", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/philipponnat-clos-des-goisses-extra-brut-2015", date:"2026-12-11", note:"主价：2015 HK$2,050（lyndhurst，同价年份取较新）"},
  {p:"HK$2,050", ch:"Lyndhurst Wine", spec:"750ml · 2014", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/philipponnat-clos-des-goisses-extra-brut-2014", date:"2026-12-11", note:"2014 同价，主价取较新 2015"},
  {p:"HK$2,273.50", ch:"Millesima Hong Kong", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://www.millesima.com.hk/champagne-philipponnat-clos-des-goisses-2015.html", date:"2026-12-11", note:"Millesima 2015 单瓶 75cl，备选，未计入最低价"},
  {p:"HK$2,288.50", ch:"Millesima Hong Kong", spec:"750ml · 2014", tax:"按页面运费规则", stock:"有货", url:"https://www.millesima.com.hk/champagne-philipponnat-clos-des-goisses-2014.html", date:"2026-12-11", note:"Millesima 2014 单瓶 75cl，备选，未计入最低价"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 variants:{ /* VARIANT: philipponnat-clos-des-goisses 年份 + L.V. 长陈年版次 */
  other_years:[
   {kind:"year",label:"2015（主价）", p:2050, currency:"HKD", ch:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/philipponnat-clos-des-goisses-extra-brut-2015",urlType:"product", date:"2026-12-11", note:"主卡片 hk.p 即此版；Millesima 单瓶 HK$2,273.50 备选"},
   {kind:"year",label:"2014", p:2050, currency:"HKD", ch:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/philipponnat-clos-des-goisses-extra-brut-2014",urlType:"product", date:"2026-12-11", note:"同价备选；Millesima 单瓶 HK$2,288.50"},
   {kind:"year",label:"2008", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
   {kind:"year",label:"2003", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"}
  ],
  other_editions:[
   {kind:"edition",label:"L.V. 2001", p:4773, currency:"HKD", ch:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-philipponnat-clos-des-goisses-lv-2001.html",urlType:"product", date:"2026-12-11", note:"Long Vieillissement 长陈年"},
   {kind:"edition",label:"L.V. 2000", p:5000, currency:"HKD", ch:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-philipponnat-clos-des-goisses-lv-2000.html",urlType:"product", date:"2026-12-11", note:"Long Vieillissement 长陈年"},
   {kind:"edition",label:"L.V. 1998", p:5190, currency:"HKD", ch:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-philipponnat-clos-des-goisses-lv-1998.html",urlType:"product", date:"2026-12-11", note:"Long Vieillissement 长陈年"}
  ],
  related:[]
 },
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"L.V. 为 Long Vieillissement 长陈年版，与普通年份分开列示；Millesima 2014 HK$2,288.50 / 2015 HK$2,273.50 为备选，未计入最低价；2012 Millesima 页面为 Jeroboam 3L 容量门不过，RNG HK$2,350 已售罄。2008/2003 全渠道无货。"},
 {id:"salon-le-mesnil", group:"B1", status:"ok", house_en:"Salon", house_cn:"沙龙",
  cuvee_en:"Le Mesnil 2013", cuvee_cn:"梅斯尼尔白中白 2013", vintage:"2013", image:"images/salon-le-mesnil.webp",
  bottleSize:750, producerType:"RM", special:"", styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", tier:"",
  vcn:"", vhk:"2013",
  cn:{p:0, ch:"", url:"", date:"2026-12-11", spec:"750ml", note:"无正规零售渠道 · 内地无可核验现货页"},
 hk:{p:7440, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/salon-2013-1x75cl", date:"2026-12-11", spec:"750ml · 2013", note:"主价取 2013 HK$7,440（当前有货年份中最低）；直达商品页"}, 
  cn_offers:[],
  hk_offers:[
   {p:"HK$7,440", ch:"HK Online Wine Shop", spec:"750ml · 2013", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/salon-2013-1x75cl", date:"2026-12-11", note:"主价：当前有货年份中最低"},
   {p:"HK$8,350", ch:"Two More Glasses", spec:"750ml · 2013", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/salon-2013-1x75cl", date:"2026-12-11", note:"2013 备选渠道；高于主价 HK$7,440，主价不动"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  variants:{ /* VARIANT: salon-le-mesnil 年份 */
   other_years:[
    {kind:"year",label:"2008", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"2007", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"2006", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"2004", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"2002", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"1999", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"1997", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"1996", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"1995", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"1990", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"year",label:"1988", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"}
   ],
   other_editions:[], related:[]
  },
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"Salon 仅单一年份单一 cuvée，老年份主要在拍卖/二手流通；1964/1976 为 Magnum 容量不符未收录；1983/1988/1996/1997/1999/2002/2004/2006/2007 有售罄报价留档；1990/1995 全渠道查无。1971 为 Low Level 瑕疵品，单列瑕疵块不参与比价。"},

 {id:"krug-clos-du-mesnil", group:"B1", status:"ok", house_en:"Krug", house_cn:"库克",
  cuvee_en:"Clos du Mesnil 2008", cuvee_cn:"梅斯尼尔园白中白 2008", vintage:"2008", image:"images/krug-clos-du-mesnil.webp",
  bottleSize:750, producerType:"NM", special:"", styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", tier:"",
  vcn:"", vhk:"2008",
  cn:{p:0, ch:"", url:"", date:"2026-12-11", spec:"750ml", note:"无正规零售渠道 · 内地无可核验现货页"},
  hk:{p:15920, m:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-krug-clos-du-mesnil-2008.html", date:"2026-12-11", spec:"750ml · 2008（礼盒）", note:"2008 全渠道最低；In Stock；直达商品页"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$15,920", ch:"Millesima Hong Kong", spec:"750ml · 2008（礼盒）", tax:"按页面运费规则", stock:"有货", url:"https://www.millesima.com.hk/champagne-krug-clos-du-mesnil-2008.html", date:"2026-12-11", note:"2008 主价"},
   {p:"HK$17,300", ch:"Ginsberg Chan", spec:"750ml · 2008", tax:"按页面运费规则", stock:"有货（仅 2 瓶）", url:"https://ginsbergchan.com/products/krug-clos-du-mesnil-2010", date:"2026-12-11", note:"ginsbergchan URL 含 -2010 为 Shopify 遗留 slug，页面实际为 2008"},
   {p:"HK$17,888", ch:"Two More Glasses", spec:"750ml · 2008（礼盒）", tax:"按页面运费规则", stock:"有货", url:"https://www.twomoreglasses.com/products/krug-clos-du-mesnil-brut-blanc-de-blancs-2008-with-gift-box-1x75cl", date:"2026-12-11", note:"2008 备选"},
   {p:"HK$18,800", ch:"Lyndhurst Wine", spec:"750ml · 2008", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/krug-clos-du-mesnil-2008", date:"2026-12-11", note:"2008 备选"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  variants:{ /* VARIANT: krug-clos-du-mesnil 年份 */
   other_years:[
   {kind:"year",label:"2008", p:15920, currency:"HKD", ch:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-krug-clos-du-mesnil-2008.html",urlType:"product", date:"2026-12-11", note:"主价"},
   {kind:"year",label:"2006", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
   {kind:"year",label:"2004", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
   {kind:"year",label:"2000", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
   {kind:"year",label:"1998", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
   {kind:"year",label:"1985", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"}
  ],
   other_editions:[], related:[]
  },
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2008 主价 Millesima HK$15,920；ginsbergchan URL 含 -2010 为 Shopify 遗留 slug，页面实际为 2008。2026-12-11 VGC 补入 1989/1996/2002/2003 四个年份单瓶现货（均 Bottle/Normal condition/ADD TO CART 三关通过，评分与库存见各行 note）；1985/1998/2000/2004/2006 仍无现货故 p:0 显示无（ginsbergchan/kingswine 历史售罄留档）；price.com.hk/Enoteca/RNG 年份分类页均无该款现货。"},

/* ================= A. 大厂标准款 ================= */
{
 id:"krug-clos-du-mesnil-1989", group:"B1", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Clos du Mesnil 1989", cuvee_cn:"梅斯尼尔园白中白 1989", vintage:"1989",
 vcn:"1989", vcnSource:"product-page", vhk:"1989", vhkSource:"product-page",
 styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-clos-du-mesnil.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:19760, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-1989", date:"2026-12-11", spec:"750ml · 1989", note:"2026-12-13 拆卡自 krug-clos-du-mesnil"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$19,760", ch:"Vintage Grand Cru", spec:"750ml · 1989", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-1989", date:"2026-12-12", note:"不同年份 1989；渠道参考价"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"库克 梅斯尼尔园白中白 1989 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。"
},
{
 id:"krug-clos-du-mesnil-1996", group:"B1", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Clos du Mesnil 1996", cuvee_cn:"梅斯尼尔园白中白 1996", vintage:"1996",
 vcn:"1996", vcnSource:"product-page", vhk:"1996", vhkSource:"product-page",
 styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-clos-du-mesnil.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:23480, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-1996", date:"2026-12-11", spec:"750ml · 1996", note:"2026-12-13 拆卡自 krug-clos-du-mesnil"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$23,480", ch:"Vintage Grand Cru", spec:"750ml · 1996", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-1996", date:"2026-12-12", note:"不同年份 1996；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"库克 梅斯尼尔园白中白 1996 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。"
},
{
 id:"krug-clos-du-mesnil-2002", group:"B1", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Clos du Mesnil 2002", cuvee_cn:"梅斯尼尔园白中白 2002", vintage:"2002",
 vcn:"2002", vcnSource:"product-page", vhk:"2002", vhkSource:"product-page",
 styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-clos-du-mesnil.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:14870, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-2002", date:"2026-12-11", spec:"750ml · 2002", note:"2026-12-13 拆卡自 krug-clos-du-mesnil"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$14,870", ch:"Vintage Grand Cru", spec:"750ml · 2002", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-2002", date:"2026-12-12", note:"不同年份 2002；渠道参考价"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"库克 梅斯尼尔园白中白 2002 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。"
},
{
 id:"krug-clos-du-mesnil-2003", group:"B1", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Clos du Mesnil 2003", cuvee_cn:"梅斯尼尔园白中白 2003", vintage:"2003",
 vcn:"2003", vcnSource:"product-page", vhk:"2003", vhkSource:"product-page",
 styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-clos-du-mesnil.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:10090, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-2003", date:"2026-12-11", spec:"750ml · 2003", note:"2026-12-13 拆卡自 krug-clos-du-mesnil"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$10,090", ch:"Vintage Grand Cru", spec:"750ml · 2003", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-2003", date:"2026-12-12", note:"不同年份 2003；渠道参考价"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"库克 梅斯尼尔园白中白 2003 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。"
},
{
 id:"krug-clos-du-mesnil-2009", group:"B1", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Clos du Mesnil 2009", cuvee_cn:"梅斯尼尔园白中白 2009", vintage:"2009",
 vcn:"2009", vcnSource:"product-page", vhk:"2009", vhkSource:"product-page",
 styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-clos-du-mesnil.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:11400, m:"Ginsberg Chan", url:"https://ginsbergchan.com/products/krug-clos-de-mesnil-2009", date:"2026-12-11", spec:"750ml · 2009", note:"2026-12-13 拆卡自 krug-clos-du-mesnil"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$11,400", ch:"Ginsberg Chan", spec:"750ml · 2009", tax:"按页面运费规则", stock:"有货", url:"https://ginsbergchan.com/products/krug-clos-de-mesnil-2009", date:"2026-12-11", note:"2009 最低"},
   {p:"HK$11,446", ch:"Millesima Hong Kong", spec:"750ml · 2009（礼盒）", tax:"按页面运费规则", stock:"有货", url:"https://www.millesima.com.hk/champagne-krug-clos-du-mesnil-2009.html", date:"2026-12-11", note:"2009 备选"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"库克 梅斯尼尔园白中白 2009 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。"
},
{
 id:"dom-perignon-vintage-2018", group:"A", tier:"", status:"ok",
 house_en:"Dom Pérignon", house_cn:"唐培里侬",
 cuvee_en:"Vintage 2018", cuvee_cn:"年份香槟 2018", vintage:"2018",
 vcn:"2018", vcnSource:"unconfirmed", vhk:"2018", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/dom-perignon-vintage.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,398 可参考）"},
 hk:{p:1380, m:"Two More Glasses", url:"https://twomoreglasses.com/products/dom-perignon-2018-1x75cl", date:"2026-12-16", spec:"750ml · 2018", note:"2026-12-13 拆卡自 dom-perignon-vintage"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$1,747", ch:"Millesima Hong Kong", spec:"750ml · 2018", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/champagne-dom-perignon-set.html", date:"2026-12-01", note:"2015 年 HK$1,891；2012 年 HK$2,04"},
   {p:"HK$1,398", ch:"Two More Glasses", spec:"750ml · 2018", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/dom-perignon-2018-1x75cl", date:"2026-12-11", note:"2018 备选渠道"},
   {p:"HK$1,480", ch:"Burgundy Cave", spec:"750ml · 2018", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/dom-perignon-vintage-2018-1-75cl", date:"2026-12-10", note:"来自原卡 variants"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"唐培里侬 年份香槟 2018 独立卡（2026-12-13 从 dom-perignon-vintage 拆出，原卡见同系列）。"
},
{
 id:"dom-perignon-vintage-2015", group:"A", tier:"", status:"ok",
 house_en:"Dom Pérignon", house_cn:"唐培里侬",
 cuvee_en:"Vintage 2015", cuvee_cn:"年份香槟 2015", vintage:"2015",
 vcn:"2015", vcnSource:"unconfirmed", vhk:"2015", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/dom-perignon-vintage.webp",
 cn:{p:1445.86, ch:"亿点免税 billiondf", url:"https://www.billiondf.com/brand/brand_skus?brand_id=376", date:"2026-12-13", spec:"750ml · 2015", note:"2026-12-13 拆自 dom-perignon-vintage 的 cn_offers"},
 hk:{p:1270, m:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=656013", date:"2026-12-13", spec:"750ml · 2015", note:"2026-12-13 拆卡自 dom-perignon-vintage"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$1,270", ch:"price.com.hk 聚合", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://www.price.com.hk/product.php?p=656013", date:"2026-12-10", note:"来自原卡 variants"},
  {p:"HK$1,638", ch:"HK Online Wine Shop", spec:"750ml · 2015", tax:"按页面规则", stock:"有货", url:"", date:"2026-12-19", note:"spread_hunt 补采；商品名「Dom Perignon 2015 (1x75cl)」，规格由标题判定"},
  {p:"HK$1,780", ch:"Two More Glasses", spec:"750ml · 2015", tax:"按页面规则", stock:"有货", url:"", date:"2026-12-19", note:"spread_hunt 补采；商品名「Dom Perignon 2015 (1x75cl)」，规格由标题判定"},
  {p:"HK$1,000", ch:"順悅洋酒（price.com.hk）", spec:"750ml · 2015", tax:"按页面规则", stock:"少量", url:"https://www.price.com.hk/product.php?p=656013", date:"2026-12-29", note:"price.com.hk 平台报价；商家自更新 2026-12-29；价格来自平台聚合列表"},
  {p:"HK$1,270", ch:"文熙酒業（price.com.hk）", spec:"750ml · 2015", tax:"按页面规则", stock:"查詢", url:"https://www.price.com.hk/product.php?p=656013", date:"2026-12-29", note:"price.com.hk 平台报价；商家自更新 2026-12-29；价格来自平台聚合列表"},
  {p:"HK$1,280", ch:"Wine Galaxy 酒海（price.com.hk）", spec:"750ml · 2015", tax:"按页面规则", stock:"查詢", url:"https://www.price.com.hk/product.php?p=656013", date:"2026-12-28", note:"price.com.hk 平台报价；商家自更新 2026-12-28；价格来自平台聚合列表"},
  {p:"HK$1,380", ch:"保森國際（price.com.hk）", spec:"750ml · 2015", tax:"按页面规则", stock:"查詢", url:"https://www.price.com.hk/product.php?p=656013", date:"2026-10-14", note:"price.com.hk 平台报价；商家自更新 2026-10-14；价格来自平台聚合列表；2026-12-30 复核仍在列，商家未更新"},
  {p:"HK$1,400", ch:"Star4U 傳聲精品（price.com.hk）", spec:"750ml · 2015", tax:"按页面规则", stock:"大量", url:"https://www.price.com.hk/product.php?p=656013", date:"2026-12-19", note:"price.com.hk 平台报价；商家自更新 2026-12-19；价格来自平台聚合列表"},
  {p:"HK$1,450", ch:"Leighton Wine（price.com.hk）", spec:"750ml · 2015", tax:"按页面规则", stock:"大量", url:"https://www.price.com.hk/product.php?p=656013", date:"2026-12-28", note:"price.com.hk 平台报价；商家自更新 2026-12-28；价格来自平台聚合列表"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"唐培里侬 年份香槟 2015 独立卡（2026-12-13 从 dom-perignon-vintage 拆出，原卡见同系列）。"
},
{
 id:"salon-le-mesnil-2015", group:"B1", tier:"", status:"ok",
 house_en:"Salon", house_cn:"沙龙",
 cuvee_en:"Le Mesnil 2015", cuvee_cn:"梅斯尼尔白中白 2015", vintage:"2015",
 vcn:"2015", vcnSource:"unconfirmed", vhk:"2015", vhkSource:"product-page",
 styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/salon-le-mesnil.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 独立卡；与 2013 同为常规年份"},
 hk:{p:9900, m:"Ginsberg Chan", url:"https://ginsbergchan.com/products/salon-2031", date:"2026-12-17", spec:"750ml · 2015", note:"2026-12-13 拆卡自 salon-le-mesnil"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$7,500", ch:"Ginsberg Chan", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://ginsbergchan.com/products/salon-2031", date:"2026-12-11", note:"2015 年份，非主价（主价取 2013 HK$7,440）"},
   {p:"HK$9,190", ch:"Two More Glasses", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://www.twomoreglasses.com/products/salon-2015-1x75cl", date:"2026-12-11", note:"2015 备选"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"沙龙 梅斯尼尔白中白 2015 独立卡（2026-12-13 从 salon-le-mesnil 拆出，原卡见同系列）。"
},
{
 id:"salon-le-mesnil-1959", group:"B1", tier:"", status:"ok",
 house_en:"Salon", house_cn:"沙龙",
 cuvee_en:"Le Mesnil 1959", cuvee_cn:"梅斯尼尔白中白 1959", vintage:"1959",
 vcn:"1959", vcnSource:"unconfirmed", vhk:"1959", vhkSource:"product-page",
 styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/salon-le-mesnil.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 独立卡；收藏级老年份，单条报价"},
 hk:{p:74700, m:"Two More Glasses", url:"https://www.twomoreglasses.com/products/salon-1959-1x75cl", date:"2026-12-13", spec:"750ml · 1959", note:"2026-12-13 拆卡自 salon-le-mesnil"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$74,700", ch:"Two More Glasses", spec:"750ml · 1959", tax:"按页面运费规则", stock:"有货", url:"https://www.twomoreglasses.com/products/salon-1959-1x75cl", date:"2026-12-11", note:"老年份"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"沙龙 梅斯尼尔白中白 1959 独立卡（2026-12-13 从 salon-le-mesnil 拆出，原卡见同系列）。"
},
{
 id:"salon-le-mesnil-1971", group:"B1", tier:"", status:"ok",
 house_en:"Salon", house_cn:"沙龙",
 cuvee_en:"Le Mesnil 1971", cuvee_cn:"梅斯尼尔白中白 1971", vintage:"1971",
 vcn:"1971", vcnSource:"unconfirmed", vhk:"1971", vhkSource:"product-page",
 styleTags:["单一园", "年份", "白中白"],
  dosageLevel:"Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/salon-le-mesnil.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 独立卡；收藏级老年份，低水位（Low Level），品质存疑"},
 hk:{p:31350, m:"Two More Glasses", url:"https://www.twomoreglasses.com/products/salon-1971-low-level-1x75cl", date:"2026-12-13", spec:"750ml · 1971", note:"2026-12-13 拆卡自 salon-le-mesnil"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$31,350", ch:"Two More Glasses", spec:"750ml · 1971", tax:"按页面运费规则", stock:"有货", url:"https://www.twomoreglasses.com/products/salon-1971-low-level-1x75cl", date:"2026-12-11", note:"来自原卡 variants"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"沙龙 梅斯尼尔白中白 1971 独立卡（2026-12-13 从 salon-le-mesnil 拆出，原卡见同系列）。"
},
{
 id:"louis-roederer-collection-242", group:"A", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Collection 242", cuvee_cn:"珍藏系列 242", vintage:"NV（基年 2017）",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-collection-242.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"2026-12-15 降级：Wine-Searcher 为比价站聚合页（非直达零售页），且商家自述「标价单位或容量存疑」，不符合「同源·同规格·可下单」三条口径，不作内地主价。原记录：Delta Cellar（上海）¥460 含 13% 增值税、有货、不含运费。明细仍可查，见 cn_offers"},
 hk:{p:780, m:"bidvino.com", url:"https://bidvino.com/products/louis-roederer-collection-242-box-with-2-glass", date:"2026-12-18", spec:"750ml · NV（礼盒 + 2 杯）", note:"2026-12-18 补：bidvino 现货礼盒装（750ml 单瓶 + 2 杯）HK$780，按 B 规则作主价；Millesima 该款只有 6L Mathusalem 不采｜历史：2026-12-15 降级：原主价 HK$3,969 经核为 Millesima 上「Louis Roederer Hommage à Camille Volibarts 2020」3×75CL 的价格（另一酒款，SKU F1841/20/C/CB/3），非 Collection 242；Millesima 现仅有 Collection 242 的 6L Mathusalem（HK$5,462），无 750ml 单瓶。故不作香港主价。待核线索：bidvino.com 有 Collection 242（礼盒+2 杯 HK$780、列表 HK$1,380），750ml 单瓶口径需人工确认｜历史：六支装已下架（原 HK$3,203/瓶）；现售 245 单支 HK$559.5、243 三支礼盒 HK$1,670，均为不同版本"},
 cn_offers:[
   {sourceType:"channel", p:"¥460", ch:"Delta Cellar（上海）· 经 Wine-Searcher 收录", spec:"750ml", tax:"含 13% 增值税，运费未计", stock:"有货", url:"https://www.wine-searcher.com/find/Louis+Roederer+Collection+242", date:"2026-12-01", note:"非直达商品页（比价站聚合）；商家自述规格存疑，2026-12-15 起不作主价，仅留档"},
   {sourceType:"channel",p:"约 ¥500+", ch:"京东 / 天猫 搜索页（未逐店核价）", spec:"750ml", tax:"含税，多为包邮", stock:"需自行确认", url:"https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20242", date:"2026-12-01", note:"平台搜索页，非直达商品页；价格区间波动大，未纳入最低价"}
 ],
 hk_offers:[
   {p:"已下架", ch:"Millesima Hong Kong", spec:"6×75cl · Collection 242", tax:"—", stock:"已下架", url:"https://www.millesima.com.hk/producer-louis-roederer.html?page=2", date:"2026-12-07", note:"2026-12-07 复核：242 整箱已不再列售；现售 245 单支 HK$559.5（不同版本）"}
 ,
   ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[], other_editions:[
   {kind:"edition", label:"Collection 245", p:398, currency:"HKD", ch:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/champagne-louis-roederer-collection-245-1x75cl", urlType:"product", sourceType:"channel", date:"2026-12-13", note:"750ml 已核验"}], related:[]},
 notes:"Louis Roederer Brut Premier 已停产，官方以 Collection 系列（242/243…）接替其无年份标准款定位，故以 242 作为标准款锚点。"
},
{
 id:"krug-grande-cuvee", group:"A", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Grande Cuvée", cuvee_cn:"陈年香槟（大特调）", vintage:"NV · 173ème Édition",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-grande-cuvee.webp", /* ASTRA: AI 生成图加载失败时回退同名 SVG */
 cn:{p:2120, ch:"槟客生活馆 iChampagne（有赞）", url:"https://detail.youzan.com/show/goods?alias=2oj0cbzut68jkrp", date:"2026-12-14", spec:"750ml 单支", note:"2026-12-14 拼多多百亿补贴 券后 ¥1,419（版本未标，疑似非 173ème）；槟客 173ème ¥2,120 为主价"},
 hk:{p:1458, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/krug-grande-cuvee-173-eme-edition-brut-nv-1x75cl", date:"2026-12-15", spec:"750ml · 173ème", note:"直达商品页（InStock）；2026-12-15 复核 HK$1,458。原 m 标 Solera、url 指 Solera 博客价目表，但 1,458 实为 hkonlinewineshop 报价，已更正为真实来源；更低直达报价见明细（Solera HK$1,430、twomoreglasses 1,568 起）；香港送货 HK$100，满 HK$2,000 免"},
 cn_offers:[
   {p:"¥1,980", ch:"酒窝网 95bd.com", spec:"750ml 单支", tax:"满 ¥150 免邮，含税", stock:"有货", url:"https://www.95bd.com/product-827.html", date:"2026-12-07", note:"6 支装 ¥11,500（折合 ¥1,917/瓶）；2026-12-07 复核同价"},
   {p:"参考价 ¥1,690", ch:"葡萄酒资讯网 市场参考价", spec:"750ml", tax:"—", stock:"非售卖页", url:"https://www.winesinfo.com/jiupingV2/DaogouAll.aspx?wid=104833", date:"2026-12-01", note:"媒体参考价，非可下单价格，未纳入最低价"}
 ],
 hk_offers:[
   {p:"HK$1,430", ch:"Solera", spec:"750ml · 173ème", tax:"送货 HK$100，满 HK$2,000 免", stock:"38 瓶", url:"https://solera.com.hk/shop/krug-grande-cuvee-173-750ml-10955", date:"2026-12-15", note:"直达商品页（JSON-LD price 1,430）；2026-12-15 复核，12-07 为 1,375 已上调"},
   {p:"HK$1,725", ch:"屈臣氏酒窖 Watson's Wine", spec:"750ml · 173ème 礼盒", tax:"满 HK$500 免运", stock:"有货", url:"https://www.watsonswine.com/p/BP_142863", date:"2026-12-07", note:"2026-12-07 复核：礼盒装 HK$1,725（高于 Solera，未计入最低价）；2026-12-16 实测站点 403 Access Denied，链接可能失效"},
   {p:"HK$1,599", ch:"崇光 Freshmart（SOGO）", spec:"750ml", tax:"门店/网购店取", stock:"缺货", url:"https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne", date:"2026-12-01", note:"缺货，不计入最低价；非直达商品页"},
   {p:"HK$1,580", ch:"Two More Glasses", spec:"750ml · 173ème", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/krug-grande-cuvee-173-eme-edition-brut-nv-1x75cl", date:"2026-12-11", note:"173ème 备选渠道；高于主价 HK$1,375，主价不动"},
   {p:"HK$1,568", ch:"Two More Glasses", spec:"750ml · 174ème", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/krug-grande-cuvee-174-eme-edition-brut-nv-1x75cl", date:"2026-12-11", note:"174ème 备选渠道"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
  variants:{ /* VARIANT: krug-grande-cuvee 其他版次 */ 
   other_years:[],
   other_editions:[
   {kind:"edition", label:"174ème Édition", p:1450, currency:"HKD", ch:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/krug-grande-cuvee-174eme", urlType:"product", date:"2026-12-13", note:"2026-12-13 实测；hkonline HK$1,460"},
   {kind:"edition",label:"173ème Édition（主价）", p:1375, currency:"HKD", ch:"Solera（上环）", url:"https://solera.com.hk/blog/in-the-know-by-solera-2/krug-grande-cuvee-editions-hong-kong-52",urlType:"channel",sourceType:"channel", date:"2026-12-10", note:"主卡片 hk.p 即此版"},
   {kind:"edition", label:"172ème Édition", p:1650, currency:"HKD", ch:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/krug-grande-cuvee-172-eme-edition-brut-nv-1x75cl", urlType:"product", date:"2026-12-13", note:"2026-12-13 实测"},
   {kind:"edition",label:"171ème Édition", p:1380, currency:"HKD", ch:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=616381",urlType:"channel",sourceType:"platform", date:"2026-12-10", note:""},
   {kind:"edition",label:"170ème Édition", p:1380, currency:"HKD", ch:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=578963",urlType:"channel",sourceType:"platform", date:"2026-12-10", note:"礼盒装"},
   {kind:"edition",label:"169ème Édition", p:1380, currency:"HKD", ch:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=521359",urlType:"channel",sourceType:"platform", date:"2026-12-10", note:""},
   {kind:"edition",label:"168ème Édition", p:1580, currency:"HKD", ch:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=489269",urlType:"channel",sourceType:"platform", date:"2026-12-10", note:""},
   {kind:"edition",label:"167ème Édition", p:0, currency:"HKD", ch:"", url:"", date:"2026-12-10", note:"无公开零售报价"},
   {kind:"edition",label:"166ème Édition", p:1580, currency:"HKD", ch:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=381563",urlType:"channel",sourceType:"platform", date:"2026-12-10", note:"礼盒装"},
   {kind:"edition", label:"165ème Édition", p:2400, currency:"HKD", ch:"Burgundy Cave", url:"https://burgundycave.com/products/krug-grande-cuvee-165eme-edition-2009-base-nv-1-75cl", urlType:"product", date:"2026-12-13", note:"2009 基酒；收藏级"},
  ],
   related:[]
  },
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到与页面 173ème 同版本的澳门报价；样本为 161ème HK$5,000，版本不同不可直接比较"},
 mo_offers:[],
 notes:"Grande Cuvée 各 Édition 价差明显（167–174 由 HK$1,375 至 HK$2,800），此处取当日在售最新常规版 173ème。"
},
{
 id:"bollinger-special-cuvee", group:"A", tier:"", status:"ok",
 house_en:"Bollinger", house_cn:"堡林爵",
 cuvee_en:"Special Cuvée Brut", cuvee_cn:"特酿香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/bollinger-special-cuvee.webp",
 cn:{sourceType:"channel",p:474.05, ch:"PJF Wines 品酒坊海外（全球购）", url:"https://search.jd.com/Search?keyword=%E5%A0%A1%E6%9E%97%E7%88%B5%20%E7%89%B9%E9%85%BF%E9%A6%99%E6%A7%9F", date:"2026-12-14", spec:"750ml 单支", note:"2026-12-14 京东 750ml ¥474.05 为主价（PJF Wines 全球购）｜历史：拼多多 ¥259.99 标题含「7xxml」疑为 375ml，规格待核，未计入"},
 hk:{p:400, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/bollinger-special-cuvee", date:"2026-12-10", spec:"750ml", note:"主价为 lyndhurstwine.com 报价（2026-12-10）；另有 price.com.hk 聚合 HK$420；原记录 HK$478（2026-12-01），现价 HK$400（2026-12-10）"}, /* FIX: 主价渠道名同步 2026-12-10 */
 cn_offers:[
   {sourceType:"channel",p:"¥548", ch:"京东 · 堡林爵自营旗舰店", spec:"750ml 单支", tax:"含税，自营包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E5%A0%A1%E6%9E%97%E7%88%B5%20%E7%89%B9%E9%85%BF%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"6 支箱 ¥3,288（折合 ¥548/瓶）；平台搜索页为来源页"},
   {sourceType:"channel",p:"¥669.8", ch:"京东 · 柳泽酒类专营店", spec:"750ml 单支", tax:"含税，运费按店铺规则", stock:"有货", url:"https://search.jd.com/Search?keyword=%E5%A0%A1%E6%9E%97%E7%88%B5%20%E7%89%B9%E9%85%BF%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"常卖价 ¥788；第三方店，非最低"}
 ],
 hk_offers:[
   {p:"HK$478", ch:"崇光 Freshmart（SOGO）", spec:"750ml", tax:"门店自取/送货按百货规则", stock:"有货", url:"https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$576", ch:"HKairport Shop", spec:"750ml", tax:"机场店自取", stock:"有货", url:"https://hkairportshop.com/eshop_en/mgs_bollinger", date:"2026-12-01", note:"需经机场离港/自取，价格较高"},
 {p:"HK$420", ch:"price.com.hk 聚合（順悅洋酒 / 燕子皇）", spec:"750ml", tax:"按页面运费规则", stock:"庫存：查詢", url:"https://www.price.com.hk/product.php?p=336579", date:"2026-12-09", note:"聚合价，具体商户需在 price.com.hk 页内查看；低于主价 HK$478（-12.1%） "},
 {p:"HK$400", ch:"Lyndhurst Wine", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/bollinger-special-cuvee", date:"2026-12-10", note:"原记录 HK$478（2026-12-01），现价 HK$400（2026-12-10）"},
   {p:"HK$2,268", ch:"Two More Glasses", spec:"6×750ml 整箱", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/bollinger-special-cuvee-6x75cl-1?_pos=2&_psq=6x75cl&_psid=03e5b2dab&_ss=e", date:"2026-12-13", note:"6 支整箱 HK$2,268，折 HK$378.0/瓶；整箱折算比单支便宜 5.5%"},
   {p:"HK$1,200", ch:"Jebsen Wines & Spirits 捷成", spec:"1.5L · NV", size:1500, tax:"按页面运费规则", stock:"有货", url:"https://jebsenwinesandspirits.com/products/bollinger-special-cuvee-magnum-1500ml-nv", date:"2026-12-18", note:"1.5L 装，非 750ml 标准瓶：只作明细，不参与主价与比价"},
   {p:"HK$2,800", ch:"Jebsen Wines & Spirits 捷成", spec:"3L · NV", size:3000, tax:"按页面运费规则", stock:"有货", url:"https://jebsenwinesandspirits.com/products/bollinger-special-cuvee-jeroboam-3000ml-nv", date:"2026-12-18", note:"3L 装，非 750ml 标准瓶：只作明细，不参与主价与比价"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:440, currency:"MOP", m:"龙之都贸易", url:"", date:"2026-12-09", spec:"750ml", note:"澳门本地零售 MOP 440；另有 HKTVmall（四季之屋）HK$498 可直送澳门", direct:false},
 mo_offers:[
   {sourceType:"user", p:"MOP 440", currency:"MOP", ch:"龙之都贸易", spec:"750ml", tax:"澳门本地零售，运费未计", stock:"有货", url:"", date:"2026-12-09", note:"用户提供样本；澳门本地渠道"},
   {sourceType:"user", p:"HK$498", currency:"HKD", ch:"HKTVmall（四季之屋）", spec:"750ml", tax:"直送澳门，运费按平台规则", stock:"有货", url:"", date:"2026-12-09", note:"用户提供样本；可直送澳门"}
 ],
 notes:""
},
{
 id:"dom-perignon-vintage", group:"A", tier:"", status:"ok",
 house_en:"Dom Pérignon", house_cn:"唐培里侬",
 cuvee_en:"Vintage 2017", cuvee_cn:"年份香槟 2017", vintage:"2017",
 vcn:"2017", vcnSource:"product-page", vhk:"2017", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/dom-perignon-vintage.webp",
 cn:{p:1309, ch:"宝华酒类海外专营店（全球购）", url:"https://item.jd.com/10240547682767.html", date:"2026-12-14", spec:"750ml · 2017", note:"2026-12-14 拼多多百亿补贴 券后 ¥1,185（保税仓，年份未标）；京东 2017 版 ¥1,309 为主价"},
 hk:{p:1309, m:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=689900", date:"2026-12-10", spec:"750ml · 2017", note:"price.com.hk 聚合价 HK$1,309（区间 1,309–1,450，取最低）· 2026-12-10"}, /* FIX: 主价渠道名同步 2026-12-10 */
 cn_offers:[
   {sourceType:"channel",p:"¥2,049", ch:"京东 · 唐培里侬年份香槟 750ml", spec:"750ml", tax:"含税，京东物流", stock:"有货", url:"https://search.jd.com/Search?keyword=%E5%94%90%E5%9F%B9%E9%87%8C%E4%BE%AC%20%E5%B9%B4%E4%BB%BD%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"来源页为平台搜索页"},
   {p:"¥1,445.86", ch:"亿点免税 billiondf", spec:"750ml · 2015", tax:"包邮包税", stock:"页面标注无货", url:"https://www.billiondf.com/brand/brand_skus?brand_id=376", date:"2026-12-01", note:"无货，不计入最低价；2013 年 ¥1,446.22、2017 年 ¥1,292 亦多显示无货"},
   {p:"¥1,719", ch:"京东 · 名庄葡萄酒自营旗舰店", spec:"750ml 单支", tax:"含税，满 ¥1,000 减 ¥80", stock:"有货", url:"https://item.jd.com/10240547682767.html", date:"2026-12-09", note:"券后 ¥1,719（到手价 ¥1,799，满 1000 减 80）"} /* FIX: 补京东券后价 2026-12-10 */ ],
 hk_offers:[
   {p:"HK$1,598", ch:"崇光 Freshmart（SOGO）", spec:"750ml · 2017", tax:"门店自取/送货", stock:"有货", url:"https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$1,615 起", ch:"Maison One", spec:"750ml · 2017", tax:"按页面规则", stock:"有货", url:"https://hk.maisonone.com/", date:"2026-12-01", note:"非直达商品页（首页在售列表）"},
   {p:"HK$1,309", ch:"price.com.hk 聚合（Wine Galaxy / 燕子皇 / Alcove）", spec:"750ml · 2017", tax:"按页面运费规则", stock:"庫存：少量/查詢", url:"https://www.price.com.hk/product.php?p=689900", date:"2026-12-04", note:"聚合价，具体商户需在 price.com.hk 页内查看；低于主价 HK$1,598（-18.1%） "}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
  variants:{ /* VARIANT: dom-perignon-vintage 其他年份 */ 
   other_years:[],
   other_editions:[
    {kind:"edition",label:"P3（各年份）", p:0, currency:"HKD", ch:"", url:"", date:"", note:"P3 版次，未采集"},
   ],
   related:[],
   pending_variants:[ /* 不渲染：价格待核的候选版本 */
    {kind:"edition",label:"P2 · 2008", p:3710, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", urlType:"channel", sourceType:"channel", date:"2026-12-11", note:"P2 2008，VGC，OWC6 口径待确认（整箱/单支/礼盒不明），暂不入库"},
    {kind:"edition",label:"Murakami Edition 2015", p:2430, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", urlType:"channel", sourceType:"channel", date:"2026-12-11", note:"村上隆联名版 2015，VGC，OWC6 口径待确认（整箱/单支/礼盒不明），暂不入库"},
    {kind:"year",label:"1998", p:1450, currency:"HKD", ch:"Ginsberg Chan", url:"https://ginsbergchan.com/products/dom-perignon-vintage-2075", note:"价格待核（远低于市场）"},
    {kind:"year",label:"1992", p:1350, currency:"HKD", ch:"Ginsberg Chan", url:"https://ginsbergchan.com/products/dom-perignon-vintage-2087", note:"价格待核（远低于市场）"},
    {kind:"year",label:"1993", p:1350, currency:"HKD", ch:"Ginsberg Chan", url:"https://ginsbergchan.com/products/dom-perignon-vintage-2090", note:"价格待核（远低于市场）"},
    {kind:"year",label:"1999", p:1050, currency:"HKD", ch:"Ginsberg Chan", url:"https://ginsbergchan.com/products/dom-perignon-vintage-2078", note:"价格待核（远低于市场）"},
    {kind:"year",label:"2002", p:1150, currency:"HKD", ch:"Ginsberg Chan", url:"https://ginsbergchan.com/products/dom-perignon-vintage-2084", note:"价格待核（远低于市场）"},
    {kind:"year",label:"2000", p:1150, currency:"HKD", ch:"Ginsberg Chan", url:"https://ginsbergchan.com/products/dom-perignon-vintage-2110", note:"价格待核（远低于市场）"},
    {kind:"year",label:"2004", p:1050, currency:"HKD", ch:"Ginsberg Chan", url:"https://ginsbergchan.com/products/dom-perignon-vintage-2108", note:"价格待核（远低于市场）"}
   ]
  },

 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到与页面 2017 同一年份的澳门报价；样本为 2015 年 HK$1,428，年份不同不可直接比较"},
 mo_offers:[],
 notes:""
},
{
 id:"perrier-jouet-grand-brut", group:"A", tier:"", status:"ok",
 house_en:"Perrier-Jouët", house_cn:"巴黎之花",
 cuvee_en:"Grand Brut", cuvee_cn:"特级干型香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/perrier-jouet-grand-brut.webp",
 cn:{sourceType:"channel",p:315.84, ch:"京东 · 名庄葡萄酒自营旗舰店", url:"https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%89%B9%E7%BA%A7%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F", date:"2026-12-14", spec:"750ml 单支", note:"2026-12-14 京东登录态实测：自营 750ml，新人价 ¥369；2026-12-19 淘宝核对：零售普遍 ¥439（另有 ¥321 海外裸瓶），京东 ¥315.84 属新人/促销价，非日常零售价"},
 hk:{p:293, m:"Open Bottle", url:"https://openbottle.com.hk/products/perrier-jouet-grand-brut-nv", date:"2026-12-31", spec:"750ml", note:"2026-12-13 实测 HK$295（openbottle.com.hk 直达商品页）｜历史：原 HK$318（HK Online Wine Shop，列表页）"},
 cn_offers:[
   {sourceType:"channel",p:"¥324.8 /瓶", ch:"京东全球购 · 香槟及起泡酒自营旗舰店", spec:"6×750ml", tax:"含税包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%89%B9%E7%BA%A7%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"整箱价 ¥1,949，非单瓶；平台搜索页为来源页"},
   {sourceType:"channel",p:"¥339", ch:"京东 单支参考价", spec:"750ml", tax:"含税", stock:"需确认", url:"https://dir.jd.com/guide/jd-geo-guide-ya-ke-bin-sai-si-xiang-bin-v1", date:"2026-12-01", note:"京东消费决策页标注参考价，非实时报价"}
 ],
 hk_offers:[
   {p:"HK$280", ch:"HK Online Wine Shop", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$398", ch:"崇光 Freshmart（SOGO）", spec:"750ml", tax:"门店自取/送货", stock:"有货", url:"https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne", date:"2026-12-01", note:"1.5L 装 HK$945"},
   {p:"HK$295", ch:"Open Bottle", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://openbottle.com.hk/products/perrier-jouet-grand-brut-nv", date:"2026-12-13", note:"2026-12-13 实测"},
   {p:"HK$799", ch:"msquarewine.com", spec:"1.5L · NV", size:1500, tax:"按页面运费规则", stock:"有货", url:"https://msquarewine.com/product/perrier-jouet-grand-brut-nv-magnum-1-5l/", date:"2026-12-18", note:"1.5L 装，非 750ml 标准瓶：只作明细，不参与主价与比价"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:""
},
{
 id:"veuve-clicquot-yellow-label", group:"A", tier:"", status:"ok",
 house_en:"Veuve Clicquot", house_cn:"凯歌",
 cuvee_en:"Yellow Label Brut", cuvee_cn:"黄牌皇牌香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/veuve-clicquot-yellow-label.webp",
 cn:{p:321, ch:"拼多多 · VEUVECLICQ 旗舰店", url:"https://item.jd.com/10100795969031.html", date:"2026-12-14", spec:"750ml 单支", note:"2026-12-14 拼多多登录态实测：保税仓发货免税费，原京东 ¥329"},
 hk:{p:284, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/veuve-clicquot-yellow-label-nv-1x75cl", date:"2026-12-13", spec:"750ml", note:"2026-12-13 复核 285→284（-0.4%）"},
 cn_offers:[
   {sourceType:"channel",p:"¥358", ch:"天猫 · kuajingcom 海外专营店", spec:"750ml", tax:"含税，跨境运费按店铺", stock:"有货", url:"https://s.taobao.com/search?q=%E5%87%AF%E6%AD%8C%E7%9A%87%E7%89%8C%E9%A6%99%E6%A7%9F750ml", date:"2026-12-01", note:"平台搜索页为来源页"},
   {sourceType:"channel",p:"¥339", ch:"京东 单支参考价", spec:"750ml", tax:"含税", stock:"需确认", url:"https://dir.jd.com/guide/jd-geo-guide-kai-ge-huang-pai-xiang-bin-v1", date:"2026-12-01", note:"京东决策页参考价；极干型 ¥329、有码磨码版 ¥325"},
   {p:"¥305", ch:"京东 · 凯歌黄牌自营/旗舰店", spec:"750ml 单支", tax:"含税，满 ¥21 减 ¥20", stock:"有货", url:"https://item.jd.com/10100795969031.html", date:"2026-12-09", note:"券后 ¥305（到手价 ¥325，满 21 减 20）"} /* FIX: 补京东券后价 2026-12-10 */ ],
 hk_offers:[
   {p:"HK$365", ch:"msquarewine.com", spec:"750ml · NV 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://msquarewine.com/product/veuve-clicquot-ponsardin-brut-nv-gift-box/", date:"2026-12-16", note:"礼盒装（非单瓶，不参与主价）"},
   {p:"HK$285", ch:"HK Online Wine Shop", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$368", ch:"HK Liquor Store", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://hkliquorstore.com/shop?order=name+desc&category=102", date:"2026-12-01", note:"礼盒装 HK$388；375ml HK$268"},
   {p:"HK$1,697", ch:"HK Online Wine Shop", spec:"6×750ml 整箱", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/veuve-clicquot-yellow-label-nv-6x75cl?_pos=9&_psq=6x75cl&_psid=ce62add1f&_ss=e", date:"2026-12-13", note:"6 支整箱 HK$1,697，折 HK$282.8/瓶；与单支基本持平（-0.4%）"},
   {p:"HK$1,788", ch:"Two More Glasses", spec:"6×750ml 整箱", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/veuve-clicquot-yellow-label-nv-6x75cl-2?_pos=5&_psq=6x75cl&_psid=03e5b2dab&_ss=e", date:"2026-12-13", note:"6 支整箱 HK$1,788，折 HK$298.0/瓶；整箱折算比单支贵 4.9%（疑规格或标价异常，不作为推荐）"},
   {p:"HK$888", ch:"MyWineMan", spec:"1.5L · NV", size:1500, tax:"按页面运费规则", stock:"有货", url:"https://mywineman.com/products/veuve-clicquot-brut-1-5-litres", date:"2026-12-18", note:"1.5L 装，非 750ml 标准瓶：只作明细，不参与主价与比价"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:""
},
{
 id:"moet-imperial", group:"A", tier:"", status:"ok",
 house_en:"Moët & Chandon", house_cn:"酩悦",
 cuvee_en:"Impérial Brut", cuvee_cn:"帝国香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/moet-imperial.webp",
 cn:{p:347.8, ch:"西隐葡萄酒官方旗舰店", url:"https://item.jd.com/10025068560187.html", date:"2026-12-14", spec:"750ml 单支", note:"2026-12-14 京东 ¥347.8 为当前主价（西隐葡萄酒官方旗舰店）｜历史：拼多多百亿补贴券后 ¥257（已拼 16.8 万件，规格待核），未计入"},
 hk:{p:253, m:"Open Bottle", url:"https://openbottle.com.hk/products/moet-chandon-brut-imperial-nv-1", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测 HK$253（openbottle.com.hk 直达商品页）｜历史：原 HK$295（HK Online Wine Shop，列表页）"},
 cn_offers:[
   {sourceType:"channel",p:"¥369（券后 ¥329）", ch:"京东 · 京东超市葡萄酒自营", spec:"750ml", tax:"含税包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E9%85%A9%E6%82%A6%E7%BB%8F%E5%85%B8%E9%A6%99%E6%A7%9F750ml", date:"2026-12-01", note:"满 300 减 40 为普通可用券，已在备注注明；平台搜索页为来源页"},
   {p:"¥388", ch:"酒窝网 95bd.com", spec:"750ml", tax:"满 ¥150 免邮", stock:"有货", url:"http://www.95bd.com/", date:"2026-12-01", note:"非直达商品页（首页限时特惠位）"}
 ],
 hk_offers:[
   {p:"HK$268", ch:"HK Online Wine Shop", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$299", ch:"崇光 Freshmart（SOGO）", spec:"750ml", tax:"门店自取/送货", stock:"有货", url:"https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne", date:"2026-12-01", note:"原价 HK$308"},
   {p:"HK$253", ch:"Open Bottle", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://openbottle.com.hk/products/moet-chandon-brut-imperial-nv-1", date:"2026-12-13", note:"2026-12-13 实测"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:320, currency:"MOP", m:"新八佰伴 eStore", url:"", date:"2026-12-09", spec:"750ml", note:"澳门本地零售；常规价 MOP 445，现价 MOP 320", direct:false},
 mo_offers:[
   {sourceType:"user", p:"MOP 320", currency:"MOP", ch:"新八佰伴 eStore", spec:"750ml", tax:"澳门本地零售，运费未计", stock:"有货", url:"", date:"2026-12-09", note:"用户提供样本；常规价 MOP 445"}
 ],
 notes:""
},
{
 id:"taittinger-brut-reserve", group:"A", tier:"", status:"ok",
 house_en:"Taittinger", house_cn:"泰亭哲",
 cuvee_en:"Brut Réserve", cuvee_cn:"珍藏干型香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/taittinger-brut-reserve.webp",
 cn:{p:350, ch:"帝皇美酒海外专营店（全球购）", url:"https://item.jd.com/5875744.html", date:"2026-12-14", spec:"750ml 单支", note:"2026-12-14 京东实测：750ml 正装，到手约 ¥370"},
 hk:{p:325, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/taittinger-brut-reserve", date:"2026-12-13", spec:"750ml", note:"2026-12-13 复核，价格未变"},
 cn_offers:[
   {sourceType:"channel",p:"¥369", ch:"京东 · 泰亭哲香槟礼盒装", spec:"750ml 礼盒", tax:"含税", stock:"有货", url:"https://search.jd.com/Search?keyword=%E6%B3%B0%E4%BA%AD%E5%93%B2%E7%8F%8D%E8%97%8F%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"京东决策页标注参考价；平台搜索页为来源页"},
   {sourceType:"channel",p:"¥316（历史）", ch:"cdf 会员购（中免）", spec:"750ml", tax:"包邮包税", stock:"历史促销", url:"https://pinpai.smzdm.com/439296/youhui", date:"2026-12-01", note:"2024 年促销记录，非当日可核验报价，未计入最低价"},
   {p:"¥344", ch:"京东 · 名庄酒", spec:"750ml", tax:"含税", stock:"有货", url:"https://item.jd.com/5875744.html", date:"2026-12-09", note:"搜索卡 DOM 价，非详情页"} /* FIX: 补京东搜索卡价 2026-12-10 */ ],
 hk_offers:[
   {p:"HK$325", ch:"Lyndhurst Wine", spec:"750ml", tax:"满 HK$1,000 免运", stock:"有货", url:"https://lyndhurstwine.com/", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$365", ch:"友和 YOHO", spec:"750ml", tax:"满 HK$800 免运", stock:"现货（3–5 工作日）", url:"https://m.yohohongkong.com/zh-cn/product/208133", date:"2026-12-01", note:"由云窖出售及配送"},
   {p:"HK$398", ch:"崇光 Freshmart（SOGO）", spec:"750ml", tax:"门店自取/送货", stock:"有货", url:"https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne", date:"2026-12-01", note:"原价 HK$498"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:395, currency:"HKD", m:"HKTVmall（Yeastify）", url:"", date:"2026-12-09", spec:"750ml", note:"HKTVmall 的 Yeastify 出售，可直送澳门；价格为本次提供样本，未逐页核验", direct:false},
 mo_offers:[
   {sourceType:"user", p:"HK$395", currency:"HKD", ch:"HKTVmall（Yeastify）", spec:"750ml", tax:"直送澳门，运费按平台规则", stock:"有货", url:"", date:"2026-12-09", note:"用户提供样本；未提供商品链接"}
 ],
 notes:""
},
{
 id:"laurent-perrier-la-cuvee", group:"A", tier:"", status:"ok",
 house_en:"Laurent-Perrier", house_cn:"罗兰百悦",
 cuvee_en:"La Cuvée Brut", cuvee_cn:"特酿香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/laurent-perrier-la-cuvee.webp",
 cn:{p:310.99, ch:"拼多多 · 正品行货", url:"https://item.jd.com/100125088662.html", date:"2026-12-14", spec:"750ml 单支", note:"2026-12-14 拼多多实测：原瓶进口正品行货，原京东 ¥344.64"},
 hk:{p:315, m:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=555857", date:"2026-12-10", spec:"750ml", note:"price.com.hk 聚合 HK$315（2026-12-10）；lyndhurst HK$360"}, /* FIX: 主价渠道名同步 2026-12-10 */
 cn_offers:[
   {sourceType:"channel",p:"¥399", ch:"京东 · 名庄葡萄酒自营旗舰店", spec:"750ml", tax:"含税包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E7%BD%97%E5%85%B0%E7%99%BE%E6%82%A6%20%E9%A6%99%E6%A7%9F750ml", date:"2026-12-01", note:"常卖价 ¥379；平台搜索页为来源页"},
   {sourceType:"channel",p:"¥373 起", ch:"京东国际 · 广州保税仓直发", spec:"750ml", tax:"保税，含税", stock:"需确认", url:"https://search.jd.com/Search?keyword=%E7%BD%97%E5%85%B0%E7%99%BE%E6%82%A6%20%E9%A6%99%E6%A7%9F750ml", date:"2026-12-01", note:"第三方保税报价，未逐店核验库存"},
   {p:"¥344", ch:"京东 · 名庄酒", spec:"750ml", tax:"含税", stock:"有货", url:"https://item.jd.com/100125088662.html", date:"2026-12-09", note:"搜索卡 DOM 价，非详情页"} /* FIX: 补京东搜索卡价 2026-12-10 */ ],
 hk_offers:[
   {p:"HK$398", ch:"崇光 Freshmart（SOGO）", spec:"750ml", tax:"门店自取/送货", stock:"有货", url:"https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne", date:"2026-12-01", note:"非直达商品页"},
 {p:"HK$315", ch:"燕子皇酒行（price.com.hk）", spec:"750ml", tax:"按页面运费规则", stock:"庫存：查詢", url:"https://www.price.com.hk/product.php?p=555857", date:"2026-12-14", note:"price.com.hk 平台报价；商家自更新 2026-12-14；价格来自平台聚合列表"},
 {p:"HK$360", ch:"Lyndhurst Wine", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/laurent-perrier-la-cuvee", date:"2026-12-10", note:"原记录 HK$398（2026-12-01），现价 HK$360（2026-12-10）"} 
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:""
},
{
 id:"lanson-black-label", group:"A", tier:"", status:"ok",
 house_en:"Lanson", house_cn:"朗颂",
 cuvee_en:"Le Black Label Brut", cuvee_cn:"黑标香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/lanson-black-label.webp",
 cn:{p:398.05, ch:"全球购", url:"https://item.jd.com/10135645539508.html", date:"2026-12-14", spec:"750ml · NV", note:"2026-12-14 京东实测：黑牌 NV，到手约 ¥419"},
 hk:{p:315, m:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=240071", date:"2026-12-10", spec:"750ml", note:"price.com.hk 聚合 HK$315（2026-12-10）；750ml 无一手报价，仅 magnum 有货（Enoteca HK$686 / TMG HK$1,158）"},
 cn_offers:[
   {sourceType:"channel",p:"¥5,880 /6瓶", ch:"京东 · 玖香四季酒类旗舰店", spec:"6×750ml", tax:"含税包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E5%85%B0%E9%A2%82%E9%BB%91%E8%89%B2%E7%8F%8D%E8%97%8F%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"折合 ¥980/瓶；单瓶渠道未查到稳定报价；平台搜索页为来源页"}
 ],
 hk_offers:[
   {p:"HK$686（1.5L）", ch:"Enoteca（香港）", spec:"1500ml Magnum", tax:"按页面运费规则", stock:"仅余 3 支", url:"https://eshop.enoteca.com.hk/03ls50912400n-lanson-le-black-label-brut-champagne-nv-1500ml.html", date:"2026-12-01", note:"非 750ml，容量不同不参与最低价比较"},
   {p:"HK$1,158（1.5L）", ch:"Two More Glasses", spec:"1500ml Magnum", tax:"含税", stock:"有货", url:"https://www.twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x150cl", date:"2026-12-01", note:"非 750ml，不参与最低价比较"},
 {p:"HK$315", ch:"燕子皇酒行（price.com.hk）", spec:"750ml NV", tax:"按页面运费规则", stock:"庫存：查詢", url:"https://www.price.com.hk/product.php?p=240071", date:"2026-12-14", note:"补空缺（原 HK 主价 0）；达阈值 "},
 {p:"HK$423", ch:"Two More Glasses", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x75cl", date:"2026-12-10", note:"补 HK 空缺，2026-12-10 收录"},
   {p:"HK$320", ch:"HK Online Wine Shop", spec:"375ml · NV", size:375, tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/champagne-lanson-le-black-label-brut-nv-1x37-5cl", date:"2026-12-18", note:"375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价"},
   {p:"HK$2,064", ch:"HK Online Wine Shop", spec:"3L · NV", size:3000, tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/champagne-lanson-le-black-label-brut-nv-1x300cl", date:"2026-12-18", note:"3L 装，非 750ml 标准瓶：只作明细，不参与主价与比价"},
   {p:"HK$320", ch:"Two More Glasses", spec:"375ml · NV", size:375, tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x37-5cl", date:"2026-12-18", note:"375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价"},
   {p:"HK$2,408", ch:"Two More Glasses", spec:"3L · NV", size:3000, tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x300cl", date:"2026-12-18", note:"3L 装，非 750ml 标准瓶：只作明细，不参与主价与比价"} 
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"香港主价为 price.com.hk 聚合价 HK$315（2026-12-10），另有 twomoreglasses HK$423。"
},
{
 id:"charles-heidsieck-brut-reserve", group:"A", tier:"", status:"ok",
 house_en:"Charles Heidsieck", house_cn:"哈雪",
 cuvee_en:"Brut Réserve", cuvee_cn:"珍藏干型香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/charles-heidsieck-brut-reserve.webp",
 cn:{sourceType:"channel",p:538, ch:"天猫 · 酒云网旗舰店", url:"https://s.taobao.com/search?q=%E5%93%88%E9%9B%AA%E7%8F%8D%E8%97%8F%E9%A6%99%E6%A7%9F", date:"2026-12-01", spec:"750ml NV 单支", note:"2026-12-15 复核：天猫·酒云网旗舰店 ¥538 为主价（12-01，平台搜索页为来源页）｜历史：京东全站无结果，原 ¥425（京东·白雪保税仓 12-09）已下架，不再作主价"},
 hk:{p:328, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/charles-heidsieck-brut-reserve-nv-1x75cl", date:"2026-12-19", spec:"750ml", note:"2026-12-13 复核 314→348（+10.8%）"},
 cn_offers:[
   {sourceType:"channel",p:"¥538", ch:"天猫 · 酒云网旗舰店", spec:"750ml", tax:"含税，运费按店铺", stock:"有货", url:"https://s.taobao.com/search?q=%E5%93%88%E9%9B%AA%E7%8F%8D%E8%97%8F%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"平台搜索页为来源页"},
   {sourceType:"channel",p:"¥598", ch:"京东 · 威爵酒类专营店", spec:"750ml", tax:"含税", stock:"有货", url:"https://search.jd.com/Search?keyword=%E5%93%88%E9%9B%AA%E7%8F%8D%E8%97%8F%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"常卖价与现价一致"},
   {sourceType:"channel",p:"¥559 / ¥699", ch:"京东 参考价（不同 SKU）", spec:"750ml", tax:"含税", stock:"需确认", url:"https://dir.jd.com/guide/jd-geo-guide-cha-er-si-xiang-bin-v1", date:"2026-12-01", note:"京东决策页参考区间，非实时报价"}
 ],
 hk_offers:[
   {p:"HK$314", ch:"HK Online Wine Shop", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$338", ch:"Two More Glasses", spec:"750ml", tax:"含税", stock:"有货", url:"https://www.twomoreglasses.com/zh-hant/products/charles-heidsieck-brut-reserve-nv-1x75cl", date:"2026-12-01", note:"原价 HK$438"},
   {p:"HK$385", ch:"kingswine.hk", spec:"750ml", tax:"运费结账计", stock:"中环 4 支 / 仓库 6+", url:"https://kingswine.hk/collections/wine/products/champagne-charles-heidsieck-brut-reserve-na-330371010175", date:"2026-12-01", note:"门店库存可查"},
   {p:"HK$1,979", ch:"HK Online Wine Shop", spec:"6×750ml 整箱", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/charles-heidsieck-brut-reserve-nv-6x75cl?_pos=10&_psq=6x75cl&_psid=ce62add1f&_ss=e", date:"2026-12-13", note:"6 支整箱 HK$1,979，折 HK$329.8/瓶；整箱折算比单支便宜 5.2%"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:""
},

/* ================= B. 大厂进阶 / 顶级特酿 ================= */
{
 id:"louis-roederer-cristal", group:"B2", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Cristal 2015", cuvee_cn:"水晶香槟 2015", vintage:"2015",
 vcn:"2016", vhk:"2015",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-cristal.webp",
 cn:{sourceType:"channel",p:2303.04, ch:"京东 · 香槟京东自营旗舰店", url:"https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F", date:"2026-12-14", spec:"750ml · 礼盒装 2015", note:"2026-12-14 京东实测：自营礼盒装 2015 限时折后价，到手约 ¥2499"},
 hk:{p:1950, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/louis-roederer-cristal-2015-with-gift-box-1x75cl", date:"2026-12-15", spec:"750ml · 2015（礼盒）", note:"直达商品页（/products/ 礼盒装，InStock）；2026-12-15 复核 HK$1,950（页面 JSON-LD price）。原 note 把 Millesima 的 HK$2,270 记成了本渠道价、并把该页误标为列表页，已更正；Millesima HK$2,270 见明细"}, /* FIX: 主价渠道名同步 2026-12-10 */
 cn_offers:[
   {sourceType:"channel",p:"¥2,688", ch:"京东 · 名庄葡萄酒自营旗舰店", spec:"750ml · 2016 礼盒", tax:"含税包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"平台搜索页为来源页"},
   {sourceType:"channel",p:"¥2,699", ch:"京东 · 香槟京东自营旗舰店", spec:"750ml · 2016 礼盒", tax:"含税包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"常卖价 ¥2,479"},
   {sourceType:"channel",p:"¥4,759", ch:"京东 · 樾熠旗舰店", spec:"750ml · 2012", tax:"含税", stock:"有货", url:"https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"2012 老年份，不作为同年份最低价比较"},
   {sourceType:"channel",p:"¥2,898.6", ch:"京东（2026-11-11 促销记录）", spec:"750ml · 2015 礼盒", tax:"含税", stock:"促销已结束", url:"https://m.smzdm.com/p/185888717", date:"2026-12-01", note:"历史促销价，未计入最低价"}
 ],
 hk_offers:[
   {p:"HK$2,180", ch:"msquarewine.com", spec:"750ml · 2016 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://msquarewine.com/product/louis-roederer-cristal-brut-2016-gift-box/", date:"2026-12-16", note:"礼盒装（2016，非本卡 2015；不参与主价）"},
   {p:"HK$2,270", ch:"Millesima Hong Kong", spec:"750ml · 2015", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/bottle-champagne.html?page=4", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$4,850", ch:"RNG Wine", spec:"750ml · 2008 Late Release", tax:"按页面运费规则", stock:"有货", url:"https://www.rngwine.com/categories/2008", date:"2026-12-01", note:"不同年份，单独列示不与 2015 合并"},
   {p:"HK$1,950", ch:"HK Online Wine Shop", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/louis-roederer-cristal-2015-with-gift-box-1x75cl", date:"2026-12-10", note:"礼盒装；价格低于原普通版记录 HK$2,270（2026-12-01），包装状态待复核（hkonline 429 限流未核实）"},
   {p:"HK$3,300", ch:"Burgundy Cave", spec:"750ml · 1999 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-gift-box-1999-1-75cl-1", date:"2026-12-12", note:"不同年份 1999"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
  variants:{ /* VARIANT: louis-roederer-cristal 标准/Vinothèque/Late Release */ 
   other_years:[
   
   {kind:"year",label:"2015 · 标准（主价）", p:1950, currency:"HKD", ch:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/louis-roederer-cristal-2015-with-gift-box-1x75cl",urlType:"product", date:"2026-12-10", note:"主卡片 hk.p 即此版"},
   {kind:"edition",label:"2008 · Late Release", p:4850, currency:"HKD", ch:"RNG Wine", url:"https://www.rngwine.com/",urlType:"channel",sourceType:"channel", date:"2026-12-10", note:"晚除渣；渠道页（非直达商品页）"}
  ],
   other_editions:[ /* EDIT: 2026-12-11 Vinothèque 版本按实际采集落地 */
    {kind:"edition",label:"2004 · Vinothèque", p:8413, currency:"HKD", ch:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-louis-roederer-cristal-vinotheque-2004.html",urlType:"product", date:"2026-12-11", note:"晚除渣版本，In Stock 750ml"},
    {kind:"edition",label:"2012 · Vinothèque", p:0, currency:"HKD", ch:"", url:"", date:"2026-12-11", note:"无公开零售"},
    {kind:"edition",label:"2008 · Vinothèque", p:0, currency:"HKD", ch:"", url:"", date:"2026-12-11", note:"无公开零售"}
   ],
   related:[]
  },
 mo:{p:2480, currency:"MOP", m:"ERV Wine", url:"", date:"2026-12-09", spec:"750ml · 2015 礼盒", note:"澳门本地线上酒商；2015 年份礼盒装，与香港报价年份一致", direct:false},
 mo_offers:[
   {sourceType:"user", p:"MOP 2,480", currency:"MOP", ch:"ERV Wine", spec:"750ml · 2015 礼盒", tax:"澳门本地配送，运费未计", stock:"有货", url:"", date:"2026-12-09", note:"用户提供样本；澳门本地线上酒商"}
 ],
 notes:"不同年份分别列示，不合并为单一最低价。Vinothèque 为晚除渣版本，与标准版同年份并存；2004 有货，2012/2008 无公开零售。ginsbergchan 2002 Vinothèque Magnum 售罄且 1500ml 容量门不过，未收录。"},
{
 id:"louis-roederer-cristal-2014", group:"B2", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Cristal 2014", cuvee_cn:"水晶香槟 2014", vintage:"2014",
 vcn:"2014", vcnSource:"product-page", vhk:"2014", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-cristal.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,890 可参考）"},
 hk:{p:1890, m:"Burgundy Cave", url:"https://burgundycave.com/products/louis-roederer-cristal-2014-1-75cl-1", date:"2026-12-10", spec:"750ml · 2014", note:"2026-12-13 拆卡自 louis-roederer-cristal"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$1,890", ch:"Burgundy Cave", spec:"750ml · 2014", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-2014-1-75cl-1", date:"2026-12-10", note:"来自原卡 variants"},
  {p:"HK$1,980", ch:"HK Online Wine Shop", spec:"750ml · 2014", tax:"按页面规则", stock:"有货", url:"", date:"2026-12-19", note:"spread_hunt 补采；商品名「Louis Roederer Cristal Brut 2014 (1x75cl)」，规格由标题判定"},
  {p:"HK$2,480", ch:"Two More Glasses", spec:"750ml · 2014", tax:"按页面规则", stock:"有货", url:"", date:"2026-12-19", note:"spread_hunt 补采；商品名「Louis Roederer Cristal 2014 (1x75cl)」，规格由标题判定"},
  {p:"HK$2,280", ch:"Star4U 傳聲精品（price.com.hk）", spec:"750ml · 2014", tax:"按页面规则", stock:"查詢", url:"https://www.price.com.hk/product.php?p=554076", date:"2026-11-14", note:"price.com.hk 平台报价；商家自更新 2026-11-14；价格来自平台聚合列表；2026-12-30 复核仍在列，商家未更新"},
  {p:"HK$2,400", ch:"Leighton Wine（price.com.hk）", spec:"750ml · 2014", tax:"按页面规则", stock:"少量", url:"https://www.price.com.hk/product.php?p=554076", date:"2026-12-28", note:"price.com.hk 平台报价；商家自更新 2026-12-28；价格来自平台聚合列表"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"路易王妃 水晶香槟 2014 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。"
},
{
 id:"louis-roederer-cristal-2013", group:"B2", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Cristal 2013", cuvee_cn:"水晶香槟 2013", vintage:"2013",
 vcn:"2013", vcnSource:"product-page", vhk:"2013", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-cristal.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,980 可参考）"},
 hk:{p:1980, m:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=523058", date:"2026-12-10", spec:"750ml · 2013", note:"2026-12-13 拆卡自 louis-roederer-cristal；2026-12-23 url 由站点首页补为产品页 p=523058（原首页 URL 抓不到报价，导致 fetch_pricecomhk 漏掉本卡）"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$1,980", ch:"price.com.hk 聚合", spec:"750ml · 2013", tax:"按页面运费规则", stock:"有货", url:"https://www.price.com.hk/", date:"2026-12-10", note:"来自原卡 variants"},
  {p:"HK$1,980", ch:"天玥酒莊 Moonlight Wine（price.com.hk）", spec:"750ml · 2013", tax:"按页面规则", stock:"少量", url:"https://www.price.com.hk/product.php?p=523058", date:"2026-12-02", note:"price.com.hk 平台报价；商家自更新 2026-12-02；价格来自平台聚合列表"},
  {p:"HK$2,380", ch:"Opak Cellar（price.com.hk）", spec:"750ml · 2013", tax:"按页面规则", stock:"查詢", url:"https://www.price.com.hk/product.php?p=523058", date:"2026-08-27", note:"price.com.hk 平台报价；商家自更新 2026-08-27；价格来自平台聚合列表；2026-12-30 复核仍在列，商家未更新"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"路易王妃 水晶香槟 2013 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。"
},
{
 id:"louis-roederer-cristal-2012", group:"B2", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Cristal 2012", cuvee_cn:"水晶香槟 2012", vintage:"2012",
 vcn:"2012", vcnSource:"product-page", vhk:"2012", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-cristal.webp",
 cn:{p:2705, ch:"亿点免税 billiondf", url:"https://www.billiondf.com/product/167584.html?cat1_id=all", urlType:"product", date:"2026-12-19", spec:"750ml", note:"2026-12-19 亿点免税（跨境保税）¥2705；商品名「路易王妃水晶珍藏香槟 2012 750ml ¥ 2705 2705」；跨境保税价，非内地专柜/商超零售价"},
 hk:{p:1880, m:"Burgundy Cave", url:"https://burgundycave.com/products/louis-roederer-cristal-2012-1-75cl", date:"2026-12-10", spec:"750ml · 2012", note:"2026-12-13 拆卡自 louis-roederer-cristal"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$1,880", ch:"Burgundy Cave", spec:"750ml · 2012", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-2012-1-75cl", date:"2026-12-10", note:"来自原卡 variants"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"路易王妃 水晶香槟 2012 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。"
},
{
 id:"louis-roederer-cristal-2009", group:"B2", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Cristal 2009", cuvee_cn:"水晶香槟 2009", vintage:"2009",
 vcn:"2009", vcnSource:"product-page", vhk:"2009", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-cristal.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:1900, m:"Burgundy Cave", url:"https://burgundycave.com/products/louis-roederer-cristal-2009-1-75cl", date:"2026-12-10", spec:"750ml · 2009", note:"2026-12-13 拆卡自 louis-roederer-cristal"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$1,900", ch:"Burgundy Cave", spec:"750ml · 2009", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-2009-1-75cl", date:"2026-12-10", note:"来自原卡 variants"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"路易王妃 水晶香槟 2009 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。"
},
{
 id:"louis-roederer-cristal-2006", group:"B2", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Cristal 2006", cuvee_cn:"水晶香槟 2006", vintage:"2006",
 vcn:"2006", vcnSource:"product-page", vhk:"2006", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-cristal.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:1850, m:"Burgundy Cave", url:"https://burgundycave.com/products/louis-roederer-cristal-2006-1-75cl-4", date:"2026-12-10", spec:"750ml · 2006", note:"2026-12-13 拆卡自 louis-roederer-cristal"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$1,850", ch:"Burgundy Cave", spec:"750ml · 2006", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-2006-1-75cl-4", date:"2026-12-12", note:"不同年份 2006"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"路易王妃 水晶香槟 2006 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。"
},
{
 id:"louis-roederer-cristal-2005", group:"B2", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Cristal 2005", cuvee_cn:"水晶香槟 2005", vintage:"2005",
 vcn:"2005", vcnSource:"product-page", vhk:"2005", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-cristal.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:2050, m:"Burgundy Cave", url:"https://burgundycave.com/products/louis-roederer-cristal-2005-1-75cl", date:"2026-12-10", spec:"750ml · 2005", note:"2026-12-13 拆卡自 louis-roederer-cristal"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$2,050", ch:"Burgundy Cave", spec:"750ml · 2005", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-2005-1-75cl-2", date:"2026-12-12", note:"不同年份 2005"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"路易王妃 水晶香槟 2005 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。"
},
{
 id:"krug-vintage", group:"B2", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Vintage 2008", cuvee_cn:"年份香槟 2008", vintage:"2008（另有 2011 / 2013）",
 vcn:"2008", vcnSource:"product-page", vhk:"2008", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-vintage.webp",
 cn:{p:0, ch:"京东", url:"https://item.jd.com/10239082325739.html", date:"2026-12-09", spec:"750ml · 2008 单支", note:"2026-12-15 降级：京东全站搜索无结果（2026-12-14 复核，库克年份/Krug 均无），原主价 ¥4,499 系 12-09 最后报价、已无法下单，不作内地主价。原记录保留在 cn_offers"},
 hk:{p:3780, m:"East Power Vins 力東貿易", url:"http://www.eastpowerhk.com/product_detail.php?id=3425", date:"2026-12-07", spec:"750ml · 2008", note:"2026-12-07 复核：HK$3,780（原记录 HK$3,680，+100）；香港现货 4 支"},
 cn_offers:[
 {p:"¥4,499", ch:"京东", spec:"750ml · 2008 单支", tax:"含税包邮", stock:"已售400+", url:"https://item.jd.com/10239082325739.html", date:"2026-12-09", note:"到手价（¥4,769−满减）；搜索卡 DOM，建议复核 "}
 ],
 hk_offers:[
   {p:"HK$3,780", ch:"East Power Vins 力東貿易", spec:"750ml · 2008", tax:"按页面规则", stock:"4 支", url:"http://www.eastpowerhk.com/product_detail.php?id=3425", date:"2026-12-07", note:"直达商品页；2026-12-07 复核涨价 HK$100"},
   {p:"HK$3,080 起", ch:"Maison One", spec:"750ml · 2013", tax:"按页面规则", stock:"有货", url:"https://hk.maisonone.com/", date:"2026-12-01", note:"不同年份，单独列示"},
   {p:"HK$2,650", ch:"Millesima Hong Kong", spec:"750ml · 2011", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/champagne-krug-oaxaca.html", date:"2026-12-01", note:"不同年份；2006 年 HK$2,801、2008 年 HK$4,242"}
 ,
   {p:"HK$2,395", ch:"Burgundy Cave", spec:"750ml · 2013", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/krug-vintage-brut-2013-1-75cl-1", date:"2026-12-12", note:"不同年份 2013；低于现有「3,080 起」"},
   {p:"HK$2,390", ch:"Burgundy Cave", spec:"750ml · 2011 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/krug-vintage-brut-gift-box-2011-1-75cl", date:"2026-12-12", note:"不同年份 2011；低于现有 2,650"},
   ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[
   {kind:"year", label:"2013", p:2395, currency:"HKD", ch:"Burgundy Cave", url:"https://burgundycave.com/products/krug-vintage-brut-2013-1-75cl-1", urlType:"product", date:"2026-12-12", note:""},
   {kind:"year", label:"2011", p:2390, currency:"HKD", ch:"Burgundy Cave", url:"https://burgundycave.com/products/krug-vintage-brut-gift-box-2011-1-75cl", urlType:"product", date:"2026-12-12", note:"礼盒"},
  ], other_editions:[], related:[]},
  notes:"按年份分别列示；内地无稳定公开一手零售渠道。"
},
{
 id:"krug-vintage-2004", group:"B2", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Vintage 2004", cuvee_cn:"年份香槟 2004", vintage:"2004",
 vcn:"", vcnSource:"unconfirmed", vhk:"2004", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-vintage.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:3180, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/krug-vintage-2004-1x75cl?_pos=1&_psq=Krug+Vintage+2004&_psid=6f01f8998&_ss=e", date:"2026-12-13", spec:"750ml · 2004", note:"2026-12-13 建卡；7 站实测 2 条有货，最低 HK$3,180"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$3,180", ch:"HK Online Wine Shop", spec:"750ml · 2004", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/krug-vintage-2004-1x75cl?_pos=1&_psq=Krug+Vintage+2004&_psid=6f01f8998&_ss=e", date:"2026-12-13", note:"2026-12-13 实测"},
   {p:"HK$3,180", ch:"Two More Glasses", spec:"750ml · 2004", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/krug-2004-brut-1x75cl?_pos=1&_psq=Krug+Vintage+2004&_psid=645f2d113&_ss=e", date:"2026-12-13", note:"2026-12-13 实测"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"Krug Vintage 2004 独立卡；同系列其他年份见 Krug Vintage 2004 / 2006 / 2008 卡。"
},
{
 id:"krug-vintage-2006", group:"B2", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Vintage 2006", cuvee_cn:"年份香槟 2006", vintage:"2006",
 vcn:"", vcnSource:"unconfirmed", vhk:"2006", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-vintage.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:2650, m:"Burgundy Cave", url:"https://burgundycave.com/products/krug-vintage-brut-2006-1-75cl-2?_pos=1&_psq=Krug+Vintage+2006&_psid=4d4089b34&_ss=e", date:"2026-12-13", spec:"750ml · 2006", note:"2026-12-13 建卡；7 站实测 3 条有货，最低 HK$2,650"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  hk_offers:[
    {p:"HK$2,650", ch:"Burgundy Cave", spec:"750ml · 2006", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/krug-vintage-brut-2006-1-75cl-2?_pos=1&_psq=Krug+Vintage+2006&_psid=4d4089b34&_ss=e", date:"2026-12-13", note:"主价：7 站实测最低"},
    {p:"HK$3,380", ch:"HK Online Wine Shop", spec:"750ml · 2006", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/krug-vintage-2006-1x75cl?_pos=1&_psq=Krug+Vintage+2006&_psid=1cf413737&_ss=e", date:"2026-12-13", note:"2026-12-13 实测"},
   {p:"HK$4,280", ch:"Two More Glasses", spec:"750ml · 2006", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/krug-vintage-2006-1x75cl?_pos=1&_psq=Krug+Vintage+2006&_psid=f32b17e1e&_ss=e", date:"2026-12-13", note:"2026-12-13 实测"}
 ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"Krug Vintage 2006 独立卡；同系列其他年份见 Krug Vintage 2004 / 2006 / 2008 卡。"
},
{
 id:"krug-rose", group:"B2", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克", cuvee_en:"Rosé", cuvee_cn:"桃红香槟",
 vintage:"NV · 29ème Édition", vcn:"", vhk:"", vhkSource:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-vintage.webp",
 cn:{p:1599, ch:"淘宝 · EFW世界名庄甄选", url:"https://www.baidu.com/s?wd=%E5%BA%93%E5%85%8B%E6%A1%83%E7%BA%A2%E9%A6%99%E6%A7%9F%20%E4%BB%B7%E6%A0%BC", date:"2026-12-14", spec:"750ml · 礼盒装", sourceType:"channel", note:"2026-12-14 淘宝登录态实测：礼盒装，29人付款"},
 hk:{p:2250, m:"msquarewine.com", url:"https://msquarewine.com/product/krug-rose-29eme-edition/", date:"2026-12-18", spec:"750ml · 29ème Édition", note:"2026-12-18 补：msquare 单瓶现货 HK$2,250（29ème，非礼盒，直达商品页）；礼盒版 HK$2,380 / Millesima HK$2,801 见 hk_offers｜历史：Maison One HK$2,675 于 2026-12-12 实测无货"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-12", note:"京东 / 天猫站内检索未见可核验现货页"}],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 hk_offers:[
   {p:"HK$2,801", ch:"Millesima Hong Kong", spec:"750ml · 29ème Édition", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/champagne-krug-rose-29eme-edition-0000-c-cc-1.html", date:"2026-12-18", note:"2026-12-18 实测 75CL 现货；单瓶非礼盒"},
   {p:"HK$2,380", ch:"msquarewine.com", spec:"750ml · 29ème 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://msquarewine.com/product/krug-rose-29eme-edition-gift-box/", date:"2026-12-18", note:"礼盒装（单瓶 750ml + 礼盒）；2026-12-18 起作主价"},
   {p:"HK$2,675（无货）", ch:"Maison One", spec:"750ml · 29ème Édition", tax:"按页面运费规则", stock:"无货", url:"https://hk.maisonone.com/products/krug-rose-29eme-edition", date:"2026-12-12", note:"无货，不计入最低价；2026-12-12 实测 products.json"}]
},
{
 id:"krug-collection", group:"B2", tier:"", status:"ok",
 house_en:"Krug", house_cn:"库克",
 cuvee_en:"Collection", cuvee_cn:"窖藏系列（晚除渣）", vintage:"—（各年份释出）",
 vcn:"", vhk:"1995", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/krug-vintage.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 内地无一手零售报价，需海淘或香港购买"},
 hk:{p:8420, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/809-krug-collection-1995", date:"2026-12-11", spec:"750ml · Collection 1995", note:"VGC 产品页三关通过：Bottle/Normal condition/库存 1/ADD TO CART；CT94；2026-12-11 复核"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫、酒窝网、亿点免税，均无 Collection 现货页"}
 ],
 hk_offers:[
   {p:"HK$8,420", ch:"Vintage Grand Cru", spec:"750ml · Collection 1995", tax:"按页面运费规则", stock:"1 瓶 In Stock", url:"https://www.vintagegrandcru.com/wines/809-krug-collection-1995", date:"2026-12-11", note:"Bottle/Normal condition/ADD TO CART 三关通过；CT94；晚除渣窖藏 Collection 1995"},
   {p:"HK$1,504.8（疑似异常）", ch:"友誠酒藏 YCS Cellars", spec:"750ml", tax:"按页面规则", stock:"香港现货", url:"https://www.ycscellars.com/products/krug-collection-8", date:"2026-12-01", note:"远方低于 Collection 常规价位（国际市场约 US$1,000+），版面信息简略且未标年份，判为疑似异常/需人工确认，不作为最低价"},
   {p:"HK$54,211", ch:"Acker Hong Kong", spec:"1979 · 1.5L", tax:"按页面规则", stock:"纽约库存", url:"https://hk.ackerwines.com/shop-wine/producer/krug?add-to-cart=476633", date:"2026-12-01", note:"大瓶装且非香港本地库存，仅作参考，不参与最低价"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[{kind:"year", label:"1979", p:54211, currency:"HKD", ch:"Acker Hong Kong", url:"https://hk.ackerwines.com/shop-wine/producer/krug?add-to-cart=476633", urlType:"channel", sourceType:"channel", date:"2026-12-01", note:"大瓶装且非香港本地库存，仅作参考，不参与最低价"}], other_editions:[], related:[]},
 notes:"Krug Collection 为酒庄晚除渣窖藏释出（非 P2；P2 属唐培里侬）。2026-12-11 VGC 核验 Collection 1995 单瓶 750ml 现货 HK$8,420（Bottle/Normal condition/库存 1/ADD TO CART，CT94），作香港主价；内地仍无可核验现货页。友誠酒藏 HK$1,504.8 未标年份且远低于常规价位，仍判疑似异常不作数；Acker 为 1.5L 且非香港本地库存，仅参考。（图为同酒庄相近款示意）"
},
{
 id:"bollinger-la-grande-annee", group:"B2", tier:"", status:"ok",
 house_en:"Bollinger", house_cn:"堡林爵",
 cuvee_en:"La Grande Année", cuvee_cn:"伟大年份香槟", vintage:"2015（另有 2018）",
 vcn:"", vcnSource:"unconfirmed", vhk:"2015", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/bollinger-la-grande-annee.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,330 可参考）"},
 hk:{p:1330, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/bollinger-la-grande-annee-2015", date:"2026-12-13", spec:"750ml · 2015", note:"2026-12-13 复核 2015 年份 HK$1,330（原 1,190 来自 hkairportshop，该站触发阿里云验证码无法访问，改渠道取 Lyndhurst）"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫、酒窝网，未见表价明确的 LGA 现货"}
 ],
 hk_offers:[
   {p:"HK$1,190（原价 HK$1,400）", ch:"HKairport Shop", spec:"750ml · 2015", tax:"机场店，离港自取", stock:"有货", url:"https://hkairportshop.com/eshop_en/mgs_bollinger", date:"2026-12-01", note:"非直达商品页（品牌页）"},
   {p:"HK$1,500", ch:"屈臣氏酒窖 Watson's Wine（媒体稿标注）", spec:"750ml · 2018", tax:"—", stock:"限量礼盒 2026-07 起门店发售", url:"", date:"2026-12-01", note:"不同年份；媒体稿标注售价，未取得商品页，需人工确认｜2026-12-18 体检：链接不可达（连接超时），链接已移除"},
   {p:"HK$2,860", ch:"Vintage Grand Cru", spec:"750ml · 1990", tax:"按页面规则", stock:"11 支", url:"http://www.vintagegrandcru.com/portfolio/others", date:"2026-12-01", note:"老年份，单独列示"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[{kind:"year", label:"1990", p:2860, currency:"HKD", ch:"Vintage Grand Cru", url:"http://www.vintagegrandcru.com/portfolio/others", urlType:"channel", sourceType:"channel", date:"2026-12-01", note:"老年份，单独列示"}], other_editions:[], related:[]},
 notes:"按年份分别列示；内地无稳定公开一手零售渠道。"
},
{
 id:"bollinger-rd", group:"B2", tier:"", status:"ok",
 house_en:"Bollinger", house_cn:"堡林爵",
 cuvee_en:"R.D. (Récemment Dégorgé)", cuvee_cn:"晚除渣年份香槟", vintage:"2008",
 vcn:"2008", vcnSource:"product-page", vhk:"2008", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/bollinger-rd.webp",
 cn:{p:0, ch:"京东", url:"https://item.jd.com/10136065567947.html", date:"2026-12-09", spec:"750ml · 2008 单支", note:"2026-12-15 降级：京东全站搜索无结果（2026-12-14 复核），原主价 ¥2,269 系 12-09 最后报价、已无法下单，不作内地主价。原记录保留在 cn_offers"},
 hk:{p:3000, m:"Jebsen Wines & Spirits 捷成", url:"https://jebsenwinesandspirits.com/products/bollinger-r-d-2008-3rd-disgorgement-750ml", date:"2026-12-18", spec:"750ml · 2008 · 3rd Disgorgement", note:"2026-12-18 补：gap_hunt 全站搜索命中 jebsen 现货 HK$3,000（R.D. 2008 3rd Disgorgement，捷成行货）｜历史：rngwine 商品页 OutOfStock（售罄），原 HK$2,350 不作主价；同站 2nd Disgorgement HK$2,578 当时无货未采"},
 cn_offers:[
 {p:"¥2,269", ch:"京东", spec:"750ml · 2008 单支", tax:"含税包邮", stock:"有货", url:"https://item.jd.com/10136065567947.html", date:"2026-12-09", note:"新人价（¥2,399−首购礼金10−每500减30）；搜索卡 DOM，建议复核 "}
 ],
 hk_offers:[
   {p:"HK$3,000", ch:"Jebsen Wines & Spirits 捷成", spec:"750ml · 2008 · 3rd Disgorgement", tax:"按页面运费规则", stock:"有货", url:"https://jebsenwinesandspirits.com/products/bollinger-r-d-2008-3rd-disgorgement-750ml", date:"2026-12-18", note:"2026-12-18 补采，gap_hunt 全站搜索命中"},
   {p:"HK$2,350", ch:"RNG Wine", spec:"750ml · 2008", tax:"按页面运费规则", stock:"有货", url:"https://www.rngwine.com/categories/2008", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$1,968", ch:"The Club（HKTV 会员平台）", spec:"750ml · 2008", tax:"按平台运费", stock:"有货", url:"https://shop.theclub.com.hk/bollinger-r-d-extra-brut-2008-cr-jb-bol-rdeb", date:"2026-12-01", note:"需指定信用卡/The Club 会员资格，属会员价，未计入最低价"},
   {p:"HK$2,980", ch:"HKairport Shop", spec:"750ml · 2008", tax:"机场店自取", stock:"有货", url:"https://hkairportshop.com/eshop_en/mgs_bollinger", date:"2026-12-01", note:"非直达商品页"}
 ,
   {p:"HK$3,400", ch:"Vintage Grand Cru", spec:"750ml · 1996", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", date:"2026-12-12", note:"不同年份 1996；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页"},
   {p:"HK$2,650", ch:"Vintage Grand Cru", spec:"750ml · 1997", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", date:"2026-12-12", note:"不同年份 1997；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页"}],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[{kind:"year", label:"1997", p:2650, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", urlType:"channel", sourceType:"channel", date:"2026-12-12", note:"不同年份 1997；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页"},
   {kind:"year", label:"1996", p:3400, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", urlType:"channel", sourceType:"channel", date:"2026-12-12", note:"不同年份 1996；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页"}], other_editions:[], related:[]},
 notes:""
},
{
 id:"dom-perignon-p2", group:"B2", tier:"", status:"ok",
 house_en:"Dom Pérignon", house_cn:"唐培里侬",
 cuvee_en:"P2 · Plénitude 2 2008", cuvee_cn:"P2 二度绽放 2008", vintage:"2008",
 vcn:"", vcnSource:"unconfirmed", vhk:"2008", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/dom-perignon-vintage.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 亿点免税 ¥3,052.37（礼盒）标注无货，¥3,385 库存待确认"},
 hk:{p:3850, m:"msquarewine.com", url:"https://msquarewine.com/product/dom-perignon-plenitude-p2-2008-gift-box/", date:"2026-12-16", spec:"750ml · 2008（礼盒）", note:"2026-12-12 主价改真实最低 HK$3,855（原 4,970 为 Watson's 礼盒价，非最低）；其他年份 1999/2000/2003 见 offers；2026-12-16 起改用礼盒装主价"},
 cn_offers:[
   {p:"¥3,052.37（无货）", ch:"亿点免税 billiondf", spec:"750ml 礼盒 · P2", tax:"包邮包税", stock:"无货", url:"https://www.billiondf.com/brand/brand_skus?brand_id=376", date:"2026-12-01", note:"无货，不计入最低价"},
   {p:"¥3,385", ch:"亿点免税 billiondf", spec:"750ml · P2", tax:"包邮包税", stock:"库存待确认", url:"https://www.billiondf.com/brand/brand_skus?brand_id=376", date:"2026-12-01", note:"页面未明确现货，需人工确认后使用"},
   {p:"¥3,180（无货）", ch:"亿点免税 billiondf", spec:"750ml · P2", tax:"包邮包税", stock:"无货", url:"https://www.billiondf.com/brand/brand_skus?brand_id=376", date:"2026-12-01", note:"无货"}
 ],
 hk_offers:[
   {p:"已下架", ch:"屈臣氏酒窖 Watson's Wine", spec:"750ml · 2006 礼盒", tax:"—", stock:"已下架（Item No Longer Available）", url:"", date:"2026-12-07", note:"2026-12-07 复核：商品已停售｜2026-12-18 体检：原页 410 永久删除，链接已移除"},
   {p:"HK$3,855", ch:"Millesima Hong Kong", spec:"750ml · 2008", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/champagne-2008.html", date:"2026-12-01", note:"2008 礼盒装 HK$3,939；2000 年 HK$4,432"},
   {p:"HK$3,880", ch:"RNG Wine", spec:"750ml · 2008", tax:"按页面运费规则", stock:"有货", url:"https://www.rngwine.com/categories/2008", date:"2026-12-01", note:"原价 HK$4,380，现价 HK$3,880"},
   {p:"HK$4,080", ch:"Burgundy Cave", spec:"750ml · 2008 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/dom-perignon-p2-plenitude-brut-gift-box-2008-1-75cl", date:"2026-12-09", note:"2008 礼盒装，补空缺；直达商品页 "},
   {p:"HK$3,850", ch:"msquarewine.com", spec:"750ml · 2008 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://msquarewine.com/product/dom-perignon-plenitude-p2-2008-gift-box/", date:"2026-12-16", note:"礼盒装（非单瓶，不参与主价）"},
   {p:"HK$3,710", ch:"Vintage Grand Cru", spec:"750ml · 2008", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/1372-dom-perignon-p2-2008", date:"2026-12-12", note:"渠道参考价（B 类）"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[], other_editions:[], related:[]},
 notes:"P2（Deuxième Plénitude）为唐培里侬的晚除渣系列；库克并无官方 P2 产品线，库克对应款为 Krug Collection。（图为同酒庄相近款示意）"
},
{
 id:"dom-perignon-p2-2003", group:"B2", tier:"", status:"ok",
 house_en:"Dom Pérignon", house_cn:"唐培里侬",
 cuvee_en:"P2 · Plénitude 2 2003", cuvee_cn:"P2 二度绽放 2003", vintage:"2003",
 vcn:"2003", vcnSource:"product-page", vhk:"2003", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/dom-perignon-vintage.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:3300, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1372-dom-perignon-p2-2003", date:"2026-12-12", spec:"750ml · 2003", note:"2026-12-13 拆卡自 dom-perignon-p2"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$3,300", ch:"Vintage Grand Cru", spec:"750ml · 2003", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/1372-dom-perignon-p2-2003", date:"2026-12-12", note:"不同年份 2003；渠道参考价"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"唐培里侬 P2 二度绽放 2003 独立卡（2026-12-13 从 dom-perignon-p2 拆出）。"
},
{
 id:"dom-perignon-p2-2000", group:"B2", tier:"", status:"ok",
 house_en:"Dom Pérignon", house_cn:"唐培里侬",
 cuvee_en:"P2 · Plénitude 2 2000", cuvee_cn:"P2 二度绽放 2000", vintage:"2000",
 vcn:"2000", vcnSource:"product-page", vhk:"2000", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/dom-perignon-vintage.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:3520, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/wines/1372-dom-perignon-p2-2000", date:"2026-12-12", spec:"750ml · 2000", note:"2026-12-13 拆卡自 dom-perignon-p2"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$3,520", ch:"Vintage Grand Cru", spec:"750ml · 2000", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/1372-dom-perignon-p2-2000", date:"2026-12-12", note:"不同年份 2000；渠道参考价"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"唐培里侬 P2 二度绽放 2000 独立卡（2026-12-13 从 dom-perignon-p2 拆出）。"
},
{
 id:"dom-perignon-p2-1999", group:"B2", tier:"", status:"ok",
 house_en:"Dom Pérignon", house_cn:"唐培里侬",
 cuvee_en:"P2 · Plénitude 2 1999", cuvee_cn:"P2 二度绽放 1999", vintage:"1999",
 vcn:"1999", vcnSource:"product-page", vhk:"1999", vhkSource:"product-page",
 styleTags:["混酿", "年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/dom-perignon-vintage.webp",
 cn:{p:0, ch:"", url:"", date:"", spec:"", note:"无正规零售渠道 · 内地无该年份一手零售报价"},
 hk:{p:5050, m:"Ginsberg Chan", url:"https://ginsbergchan.com/products/dom-perignon-p2-2001", date:"2026-12-12", spec:"750ml · 1999", note:"2026-12-13 拆卡自 dom-perignon-p2"},
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 hk_offers:[
   {p:"HK$5,050", ch:"Ginsberg Chan", spec:"750ml · 1999（标题1999 / handle 2001，年份存疑）", tax:"按页面运费规则", stock:"有货", url:"https://ginsbergchan.com/products/dom-perignon-p2-2001", date:"2026-12-12", note:"不同年份 1999；标题与 handle 年份不"}
  ],
 cn_offers:[],
 mo_offers:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"唐培里侬 P2 二度绽放 1999 独立卡（2026-12-13 从 dom-perignon-p2 拆出）。"
},
{
 id:"perrier-jouet-belle-epoque", group:"B2", tier:"", status:"ok",
 house_en:"Perrier-Jouët", house_cn:"巴黎之花",
 cuvee_en:"Belle Époque", cuvee_cn:"美丽时光年份香槟", vintage:"2013",
 vcn:"2014", vhk:"2013",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/perrier-jouet-belle-epoque.webp",
 cn:{sourceType:"channel",p:1333.44, ch:"京东 · 名庄葡萄酒自营旗舰店", url:"https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%BE%8E%E4%B8%BD%E6%97%B6%E5%85%89", date:"2026-12-14", spec:"750ml · 2014", note:"2026-12-14 京东实测：自营 2014 版，新人价 ¥1499"},
 hk:{p:1349, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/perrier-jouet-belle-epoque-2013-1x75cl", date:"2026-12-15", spec:"750ml · 2013", note:"直达商品页（/products/ 单品页，可加入购物车）；2026-12-15 复核现价 HK$1,349（页面 JSON-LD price），12-10 为 HK$1,249 已上调；原记录 HK$1,891（Millesima，12-01）"}, /* FIX: 主价渠道名同步 2026-12-10 */
 cn_offers:[
   {sourceType:"channel",p:"¥1,680", ch:"京东 · 樾熠旗舰店", spec:"750ml", tax:"含税", stock:"有货", url:"https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%BE%8E%E4%B8%BD%E6%97%B6%E5%85%89", date:"2026-12-01", note:"平台搜索页为来源页；年份未标（仅 750ml），仅参考、不参与主价判定"},
   {sourceType:"channel",p:"¥2,079", ch:"京东 · 名庄葡萄酒自营旗舰店", spec:"750ml · 2014 礼盒", tax:"含税包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%BE%8E%E4%B8%BD%E6%97%B6%E5%85%89", date:"2026-12-01", note:"常卖价 ¥2,168；自营礼盒装"}
 ],
 hk_offers:[
   {p:"HK$1,430", ch:"msquarewine.com", spec:"750ml · 2014 Rosé 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://msquarewine.com/product/perrier-jouet-belle-epoque-rose-gift-box-2014/", date:"2026-12-16", note:"礼盒装（Rosé 2014，非本卡 2013 普通版；不参与主价）"},
   {p:"HK$1,891", ch:"Millesima Hong Kong", spec:"750ml · 2013 GreenBox + 2 杯", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/bottle-champagne.html?page=4", date:"2026-12-01", note:"非直达商品页"},
 {p:"HK$1,349", ch:"HK Online Wine Shop", spec:"750ml · 2013", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/perrier-jouet-belle-epoque-2013-1x75cl", date:"2026-12-15", note:"直达商品页；2026-12-15 复核 HK$1,349（12-10 为 1,249，已上调）"} 
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[
   {kind:"year", label:"2015", p:1199, currency:"HKD", ch:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/perrier-jouet-belle-epoque-2015-1x75cl", urlType:"product", sourceType:"channel", date:"2026-12-13", note:""},
   {kind:"year", label:"2014", p:1485, currency:"HKD", ch:"Two More Glasses", url:"https://twomoreglasses.com/products/perrier-jouet-belle-epoque-2014-1x75cl", urlType:"product", sourceType:"channel", date:"2026-12-13", note:""},
  ], other_editions:[], related:[]},
  notes:"不同年份（2013/2014）分别列示。内地主价 1,333.44 为京东自营 2014 版（2026-12-14）；明细 ¥1,680（樾熠旗舰店，2026-12-01，未标年份）与 ¥2,079（自营 2014 礼盒）分属不同店铺/包装，价差不代表同款。"
},
{
 id:"veuve-clicquot-vintage", group:"B2", tier:"", status:"ok",
 house_en:"Veuve Clicquot", house_cn:"凯歌", cuvee_en:"Vintage Brut", cuvee_cn:"年份香槟",
 vintage:"2015", vcn:"", vhk:"2015", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/veuve-clicquot-yellow-label.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-12", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$560 可参考）"},
 hk:{p:560, m:"Maison One", url:"https://hk.maisonone.com/products/veuve-clicquot-vintage-2015", date:"2026-12-12", spec:"750ml · 2015", note:"2026-12-12 实测 products.json 有货 HK$560"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-12", note:"京东 / 天猫站内检索未见可核验现货页"}],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 hk_offers:[{p:"HK$560", ch:"Maison One", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://hk.maisonone.com/products/veuve-clicquot-vintage-2015", date:"2026-12-12", note:"2026-12-12 实测"}],
 notes:"年份香槟，2015 年（另有其他年份分别列示）。"
},
{
 id:"veuve-clicquot-vintage-rose", group:"B2", tier:"", status:"ok",
 house_en:"Veuve Clicquot", house_cn:"凯歌", cuvee_en:"Vintage Rosé", cuvee_cn:"年份桃红",
 vintage:"2015", vcn:"", vhk:"2015", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/veuve-clicquot-yellow-label.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-12", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$605 可参考）"},
 hk:{p:605, m:"Maison One", url:"https://hk.maisonone.com/products/veuve-clicquot-vintage-rose-2015", date:"2026-12-12", spec:"750ml · 2015", note:"2026-12-12 实测 products.json 有货 HK$605"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-12", note:"京东 / 天猫站内检索未见可核验现货页"}],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 hk_offers:[{p:"HK$605", ch:"Maison One", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://hk.maisonone.com/products/veuve-clicquot-vintage-rose-2015", date:"2026-12-12", note:"2026-12-12 实测"}],
 notes:"年份桃红。桃红无对应 styleTag，按既有约定归入「混酿」。"
},
{
 id:"veuve-clicquot-la-grande-dame-rose", group:"B2", tier:"", status:"ok",
 house_en:"Veuve Clicquot", house_cn:"凯歌", cuvee_en:"La Grande Dame Rosé", cuvee_cn:"贵妇桃红",
 vintage:"2012（另有 2006）", vcn:"", vhk:"2012", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/veuve-clicquot-la-grande-dame.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-12", spec:"", note:"无正规零售渠道 · 内地无可核验现货页"},
 hk:{p:2005, m:"Maison One", url:"https://hk.maisonone.com/products/veuve-clicquot-la-grande-dame-2012-rose", date:"2026-12-12", spec:"750ml · 2012", note:"2026-12-12 实测 products.json 有货 HK$2,005；2006 年份 HK$1,920 见 offers"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-12", note:"京东 / 天猫站内检索未见可核验现货页"}],
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 hk_offers:[{p:"HK$2,005", ch:"Maison One", spec:"750ml · 2012", tax:"按页面运费规则", stock:"有货", url:"https://hk.maisonone.com/products/veuve-clicquot-la-grande-dame-2012-rose", date:"2026-12-12", note:"2026-12-12 实测"},{p:"HK$1,920", ch:"Maison One", spec:"750ml · 2006", tax:"按页面运费规则", stock:"有货", url:"https://hk.maisonone.com/products/veuve-clicquot-la-grande-dame-2006-rose", date:"2026-12-12", note:"2026-12-12 实测；不同年份"}],
variants:{other_years:[{kind:"year", label:"2006", p:1920, currency:"HKD", ch:"Maison One", url:"https://hk.maisonone.com/products/veuve-clicquot-la-grande-dame-2006-rose", urlType:"product", sourceType:"channel", date:"2026-12-12", note:"2026-12-12 实测；不同年份"}], other_editions:[], related:[]},
 notes:"不同年份分别列示。2012 为主价口径，2006 在 offers。"
},
{
 id:"veuve-clicquot-la-grande-dame", group:"B2", tier:"", status:"ok",
 house_en:"Veuve Clicquot", house_cn:"凯歌",
 cuvee_en:"La Grande Dame", cuvee_cn:"贵妇年份香槟", vintage:"2015（另有 2018）",
 vcn:"", vcnSource:"unconfirmed", vhk:"2015", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/veuve-clicquot-la-grande-dame.webp",
 cn:{p:1104, ch:"亿点免税 billiondf", url:"https://www.billiondf.com/product/1360605.html?cat1_id=all", urlType:"product", date:"2026-12-19", spec:"750ml", note:"2026-12-19 亿点免税（跨境保税）¥1104；商品名「凯歌 贵妇香槟 750毫升丨Veuve Clicquot La Grande Dame 750ml ¥ 1104.31 」；跨境保税价，非内地专柜/商超零售价"},
 hk:{p:1550, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/veuve-clicquot-la-grande-dame-2015", date:"2026-12-13", spec:"750ml", note:"2026-12-13 复核 2015 年份，价格未变"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫；仅见葡萄酒资讯网 1998 年参考价 ¥1,689，非售卖页"}
 ],
 hk_offers:[
   {p:"HK$1,550", ch:"Lyndhurst Wine", spec:"750ml · 2015", tax:"满 HK$1,000 免运", stock:"有货", url:"https://lyndhurstwine.com/collections/veuve-clicquot", date:"2026-12-01", note:"直达系列页"},
   {p:"HK$1,588", ch:"HK Liquor Store", spec:"750ml · 2018 无盒", tax:"按页面运费规则", stock:"有货", url:"https://hkliquorstore.com/shop?order=name+desc&category=102", date:"2026-12-01", note:"2018 带盒 HK$1,648；不同年份单独列示"},
   {p:"HK$1,600", ch:"Maison One", spec:"750ml · 2018", tax:"按页面规则", stock:"有货", url:"https://hk.maisonone.com/", date:"2026-12-01", note:"非直达商品页"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[{kind:"year", label:"2018", p:1588, currency:"HKD", ch:"HK Liquor Store", url:"https://hkliquorstore.com/shop?order=name+desc&category=102", urlType:"channel", sourceType:"channel", date:"2026-12-01", note:"2018 带盒 HK$1,648；不同年份单独列示"}], other_editions:[], related:[]},
 notes:"不同年份分别列示。"
},
{
 id:"taittinger-comtes-de-champagne", group:"B2", tier:"", status:"ok",
 house_en:"Taittinger", house_cn:"泰亭哲",
 cuvee_en:"Comtes de Champagne Blanc de Blancs", cuvee_cn:"香槟伯爵白中白", vintage:"2015（另有 2012 / 2006）",
 vcn:"", vhk:"2015",
 styleTags:["白中白","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/taittinger-comtes-de-champagne.webp",
 cn:{p:1598, ch:"淘宝 · Wine Beacon白月光", url:"https://www.baidu.com/s?wd=%E6%B3%B0%E4%BA%AD%E5%93%B2%E4%BC%AF%E7%88%B5%E7%99%BD%E4%B8%AD%E7%99%BD%20%E4%BB%B7%E6%A0%BC", date:"2026-12-14", spec:"750ml", sourceType:"channel", note:"2026-12-14 淘宝登录态实测：优惠后价，同款另有 2006 版 ¥1,751"},
 hk:{p:1130, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/collections/taittinger/products/taittinger-champagne-comtes-de-champagne-blanc-de-blancs-2015", date:"2026-12-17", spec:"750ml · 2015", note:"2026-12-07 复核：2015 现货 HK$1,200（原记录 HK$1,498，-298）；满 HK$1,000 免运；直达商品页"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫；仅见 2024 年 ¥2,260 促销记录与淘宝“¥3,480 起”无法核验"}
 ],
 hk_offers:[
   {p:"HK$1,200", ch:"Lyndhurst Wine", spec:"750ml · 2015", tax:"满 HK$1,000 免运", stock:"有货", url:"https://lyndhurstwine.com/collections/taittinger/products/taittinger-champagne-comtes-de-champagne-blanc-de-blancs-2015", date:"2026-12-07", note:"直达商品页；2026-12-07 复核价"},
   {p:"HK$1,380", ch:"Major Cellar", spec:"750ml · 2006", tax:"按页面运费规则", stock:"有货", url:"https://majorcellar.com/product/default/lastest?category=5&page=62&per-page=12&show=12", date:"2026-12-01", note:"老年份，单独列示"},
   {p:"HK$9,755", ch:"Millesima Hong Kong", spec:"750ml · 2012", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/bottle-champagne.html?page=4", date:"2026-12-01", note:"2014 年 HK$9,027；该渠道定价显著偏高，仅作参考"}
 ,
   {p:"HK$2,920", ch:"Vintage Grand Cru", spec:"750ml · 1995", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", date:"2026-12-12", note:"不同年份 1995；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页"}],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[{kind:"year", label:"2012", p:9755, currency:"HKD", ch:"Millesima Hong Kong", url:"https://www.millesima.com.hk/bottle-champagne.html?page=4", urlType:"channel", sourceType:"channel", date:"2026-12-01", note:"2014 年 HK$9,027；该渠道定价显著偏高，仅作参考"},
   {kind:"year", label:"2006", p:1380, currency:"HKD", ch:"Major Cellar", url:"https://majorcellar.com/product/default/lastest?category=5&page=62&per-page=12&show=12", urlType:"channel", sourceType:"channel", date:"2026-12-01", note:"老年份，单独列示"},
   {kind:"year", label:"1995", p:2920, currency:"HKD", ch:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/portfolio?region=champagne", urlType:"channel", sourceType:"channel", date:"2026-12-12", note:"不同年份 1995；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页"}], other_editions:[], related:[]},
 notes:"不同年份分别列示，不合并最低价。"
},
{
 id:"laurent-perrier-grand-siecle", group:"B2", tier:"", status:"ok",
 house_en:"Laurent-Perrier", house_cn:"罗兰百悦",
 cuvee_en:"Grand Siècle", cuvee_cn:"盛世香槟", vintage:"N°25（多年份混酿，无年份）",
 vcn:"", vhk:"N°25",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/laurent-perrier-grand-siecle.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,440 可参考）"},
 hk:{p:1440, m:"Two More Glasses", url:"https://twomoreglasses.com/products/laurent-perrier-grand-siecle-n25-nv-1x75cl", date:"2026-12-13", spec:"750ml", note:"2026-12-13 复核 N25，价格未变 · ⚠️ 大陆部分网络可能需要特殊网络环境"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫、酒窝网，无 Grand Siècle 现货页"}
 ],
 hk_offers:[
   {p:"HK$1,440", ch:"Two More Glasses", spec:"750ml · N°25", tax:"含税", stock:"有货", url:"https://www.twomoreglasses.com/products/laurent-perrier-grand-siecle-n25-nv-1x75cl", date:"2026-12-01", note:"直达商品页"},
   {p:"HK$1,780", ch:"Lyndhurst Wine", spec:"750ml · N°26", tax:"满 HK$1,000 免运", stock:"有货", url:"https://lyndhurstwine.com/", date:"2026-12-01", note:"N°26 较新批次，单独列示"},
   {p:"HK$1,798", ch:"HK Online Wine Shop", spec:"750ml · N°26", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/zh/products/laurent-perrier-grand-siecle-n26-nv-1x75cl", date:"2026-12-01", note:"直达商品页"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[], other_editions:[{kind:"edition", label:"Itération N°26", p:1780, currency:"HKD", ch:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/laurent-perrier-grand-siecle-n26-nv-1x75cl", urlType:"product", sourceType:"channel", date:"2026-12-13", note:"较新批次；hkonlinewineshop 另有 HK$1,798"}], related:[]},
 notes:"本款为无年份顶级款（多年份混酿），按需求注明“顶级款 / 多年份混酿”；N°25 与 N°26 为不同 Iteration，分别列示。"
},
{
 id:"charles-heidsieck-blanc-des-millenaires", group:"B2", tier:"", status:"ok",
 house_en:"Charles Heidsieck", house_cn:"哈雪",
 cuvee_en:"Blanc des Millénaires", cuvee_cn:"千年白中白年份香槟", vintage:"2004（另有 2017）",
 vcn:"", vcnSource:"unconfirmed", vhk:"2004", vhkSource:"product-page",
 styleTags:["白中白","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/charles-heidsieck-blanc-des-millenaires.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 内地无一手零售报价，需海淘或香港购买"},
 hk:{p:1714, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/charles-heidsieck-blanc-des-millenaires-2004-1x75cl", date:"2026-12-13", spec:"750ml · 2004", note:"hkonlinewineshop 2004 现货（2026-12-13 复核）；twomoreglasses HK$1,785 略高"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫，无 Blanc des Millénaires 现货页"}
 ],
 hk_offers:[
   {p:"HK$1,714", ch:"HK Online Wine Shop", spec:"750ml · 2004", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/charles-heidsieck-blanc-des-millenaires-2004-1x75cl", date:"2026-12-13", note:"2026-12-13 复核直达商品页"},
   {p:"HK$1,750", ch:"Wine Please HK", spec:"750ml · 2017", tax:"按页面运费规则", stock:"有货", url:"https://winepleasehk.com/collections/new", date:"2026-12-01", note:"带礼盒 HK$2,050；不同年份单独列示"},
   {p:"HK$5,524", ch:"Sovy（二级市场）", spec:"750ml · 1990", tax:"香港免税", stock:"已售出", url:"http://sovy-net.com/winesrv/salesitem/6a74b7646faeb04a0656ae11/Charles-Heidsieck/La-Collection-Crayeres-Blanc-des-Millenaires/1990", date:"2026-12-01", note:"二手/已售，按规则排除，不参与最低价"},
 {p:"HK$1,240", ch:"Wine Please HK", spec:"750ml · 2007", tax:"按页面运费规则", stock:"有货", url:"https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2007", date:"2026-12-09", note:"不同年份，单独列示 "},
 {p:"HK$1,400", ch:"Wine Please HK", spec:"750ml · 2017", tax:"按页面运费规则", stock:"有货", url:"https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2017", date:"2026-12-09", note:"不同年份，单独列示 "},
   {p:"HK$1,746", ch:"Two More Glasses", spec:"750ml · 2017", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/charles-heidsieck-blanc-des-millenaires-2017-1x75cl", date:"2026-12-11", note:"2017 备选渠道；主价为 2004 HK$1,680，主价不动"}
  ,
   {p:"HK$1,400", ch:"Wine Please HK", spec:"750ml · 2017", tax:"按页面运费规则", stock:"有货", url:"https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2017", date:"2026-12-13", note:"2026-12-13 实测；不同年份"},
   {p:"HK$1,451", ch:"Wine Please HK", spec:"750ml · 2014", tax:"按页面运费规则", stock:"有货", url:"https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2014", date:"2026-12-13", note:"2026-12-13 实测；不同年份"}],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[{kind:"year", label:"2017", p:1400, currency:"HKD", ch:"Wine Please HK", url:"https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2017", urlType:"product", sourceType:"channel", date:"2026-12-09", note:"不同年份，单独列示 "},
   {kind:"year", label:"2014", p:1451, currency:"HKD", ch:"Wine Please HK", url:"https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2014", urlType:"product", sourceType:"channel", date:"2026-12-13", note:"2026-12-13 实测；不同年份"},
   {kind:"year", label:"2007", p:1240, currency:"HKD", ch:"Wine Please HK", url:"https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2007", urlType:"product", sourceType:"channel", date:"2026-12-09", note:"不同年份，单独列示 "},
   {kind:"year", label:"1990", p:5524, currency:"HKD", ch:"Sovy（二级市场）", url:"http://sovy-net.com/winesrv/salesitem/6a74b7646faeb04a0656ae11/Charles-Heidsieck/La-Collection-Crayeres-Blanc-des-Millenaires/1990", urlType:"channel", sourceType:"channel", date:"2026-12-01", note:"二手/已售，按规则排除，不参与最低价"}], other_editions:[], related:[]},
 notes:"不同年份分别列示。"
},
{
 id:"lanson-noble-cuvee", group:"B2", tier:"", status:"ok",
 house_en:"Lanson", house_cn:"朗颂",
 cuvee_en:"Noble Cuvée Brut Millésimé", cuvee_cn:"贵族特酿年份香槟", vintage:"2008",
 vcn:"", vcnSource:"unconfirmed", vhk:"2008", vhkSource:"product-page",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/lanson-black-label.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 内地无一手零售报价，需海淘或香港购买"},
 hk:{p:0, m:"RNG Wine", url:"https://www.rngwine.com/products/lanson-noble-cuvee-brut-millesime-2008-rp93", date:"2026-12-13", spec:"750ml · 2008", note:"2026-12-15 降级：rngwine availability=OutOfStock（售罄），原主价 HK$1,280 系售罄前报价，不作香港主价。原记录保留在 hk_offers"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫，无 Noble Cuvée 现货页"}
 ],
 hk_offers:[
   {p:"HK$1,280", ch:"RNG Wine", spec:"750ml · 2008", tax:"按页面运费规则", stock:"有货", url:"https://www.rngwine.com/categories/2008", date:"2026-12-01", note:"非直达商品页；Clos Lanson 未查到公开一手报价"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[
   {kind:"year", label:"2012", p:1536, currency:"HKD", ch:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/champagne-lanson-noble-cuvee-brut-2012-1x75cl", urlType:"product", sourceType:"channel", date:"2026-12-13", note:""},
   {kind:"year", label:"2004", p:1584, currency:"HKD", ch:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/champagne-lanson-noble-cuvee-blanc-de-blancs-2004-1x75cl", urlType:"product", sourceType:"channel", date:"2026-12-13", note:"Blanc de Blancs 版本"},
   {kind:"year", label:"2002", p:1584, currency:"HKD", ch:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/champagne-lanson-noble-cuvee-brut-2002-1x75cl", urlType:"product", sourceType:"channel", date:"2026-12-13", note:""}
  ], other_editions:[], related:[]},
 notes:"按需求优先查 Noble Cuvée Brut；Clos Lanson 未查到可核验公开报价。（图为同酒庄相近款示意）"
},

/* ================= C. 最著名小农香槟 ================= */
{
 id:"jacques-selosse-initial", batchDiff:true, group:"C", tier:"第一梯队", status:"ok",
 house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
 cuvee_en:"Initial Blanc de Blancs Brut", cuvee_cn:"初始白中白香槟", vintage:"NV（各批次除渣日不同）",
 vcn:"", vhk:"",
 styleTags:["白中白"],
  dosageLevel:"Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/jacques-selosse-initial.webp",
 cn:{sourceType:"channel",p:0, ch:"京东 · 名庄葡萄酒自营旗舰店", url:"https://search.jd.com/Search?keyword=%E7%91%9F%E6%B4%9B%E6%96%AF%20%E6%9C%80%E5%88%9D%E7%99%BD%E4%B8%AD%E7%99%BD%E9%A6%99%E6%A7%9F", date:"2026-12-01", spec:"750ml", note:"2026-12-15 降级：京东全站搜索无结果（2026-12-14 复核），原主价 ¥4,999 无来源页且无法下单，不作内地主价。原记录保留在 cn_offers"},
 hk:{p:3650, m:"East Power Vins 力東貿易", url:"http://www.eastpowerhk.com?lang_id=2/", date:"2026-12-18", spec:"750ml · NV", note:"2026-12-18 更新：市面有货，主价取 East Power HK$3,650（2026-12-01 报价，库存 6 支）；同款在售：Vintage Grand Cru HK$3,970（12-11，36 瓶）/ Ginsberg+Chan HK$4,300 / winebuff HK$4,980（2009 除渣）｜历史：2026-12-15 曾因「复核 9 站无 Initial」降级为 0，原 HK$3,650 记录保留在 hk_offers"},
 cn_offers:[
   {sourceType:"channel",p:"¥4,999", ch:"京东 · 名庄葡萄酒自营旗舰店", spec:"750ml", tax:"含税包邮", stock:"有货", url:"https://search.jd.com/Search?keyword=%E7%91%9F%E6%B4%9B%E6%96%AF%20%E6%9C%80%E5%88%9D%E7%99%BD%E4%B8%AD%E7%99%BD%E9%A6%99%E6%A7%9F", date:"2026-12-01", note:"平台搜索页为来源页"}
 ],
 hk_offers:[
   {p:"HK$3,650", ch:"East Power Vins 力東貿易", spec:"750ml", tax:"按页面规则", stock:"6 支", url:"http://www.eastpowerhk.com?lang_id=2/", date:"2026-12-01", note:"非直达商品页"},
   {p:"HK$3,900", ch:"12 Bottles（Cuvées）", spec:"750ml · 2025 除渣", tax:"按页面运费规则", stock:"有货", url:"https://12-bottles.odoo.com/shop/wine-sparkling-5/nyeti01-16-0750-nyetimber-blanc-de-blancs-2016-6845", date:"2026-12-01", note:"批次（除渣日）不同，单独列示"},
   {p:"HK$4,300", ch:"Ginsberg Chan", spec:"750ml", tax:"含税；满 HK$3,000 免运", stock:"有货", url:"https://ginsbergchan.com/collections/jacques-selosse/products/jacques-selosse-brut-initial-nv-35", date:"2026-12-01", note:"直达商品页"},
   {p:"HK$4,500", ch:"Solera", spec:"750ml · 2020", tax:"满 HK$2,000 免运", stock:"9 支", url:"https://www.solera.com.hk/jacques-selosse-initial-2020-750ml.html", date:"2026-12-01", note:"直达商品页"},
 {p:"HK$3,970", ch:"Vintage Grand Cru", spec:"750ml · NV (BdB)", tax:"按页面运费规则", stock:"有货（36 瓶）", url:"https://www.vintagegrandcru.com/wines/1656-jacques-selosse-initial-blanc-de-blancs-nv-0", date:"2026-12-11", note:"备选；Bottle/Normal condition/In Stock 已核实；高于当前主价 HK$3,650，主价不动"} 
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[], other_editions:[{kind:"edition", label:"2025 除渣", p:3900, currency:"HKD", ch:"12 Bottles（Cuvées）", url:"https://12-bottles.odoo.com/shop/wine-sparkling-5/nyeti01-16-0750-nyetimber-blanc-de-blancs-2016-6845", urlType:"channel", sourceType:"channel", date:"2026-12-01", note:"批次（除渣日）不同，单独列示"},
   {kind:"edition", label:"2020 除渣", p:4500, currency:"HKD", ch:"Solera", url:"https://www.solera.com.hk/jacques-selosse-initial-2020-750ml.html", urlType:"channel", sourceType:"channel", date:"2026-12-01", note:"直达商品页"}], related:[]},
 notes:"小农香槟受批次/除渣日影响极大，不同批次分别列示。"
},
{
 id:"egly-ouriet-les-premices", group:"C", tier:"第一梯队", status:"ok",
 house_en:"Egly-Ouriet", house_cn:"欧格丽",
 cuvee_en:"Les Prémices Extra Brut", cuvee_cn:"初酿特干型香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/egly-ouriet-les-premices.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · Les Prémices 现货页（京东仅见 Les Vignes de Bisseuil ¥1,599，非同一酒款）"},
 hk:{p:530, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/egly-ouriet-les-premices-brut", date:"2026-12-13", spec:"750ml", note:"2026-12-13 复核，价格未变"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"京东第三方所售 ¥1,599 为 Les Vignes de Bisseuil 一级园，非 Les Prémices，不可混用"}
 ],
 hk_offers:[
   {p:"HK$530", ch:"Lyndhurst Wine", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/egly-ouriet-les-premices-brut", date:"2026-12-18", note:"2026-12-18 实测 available；主价"},
   {p:"HK$540", ch:"友和 YOHO（云窖供货）", spec:"750ml", tax:"满 HK$800 免运", stock:"现货 3–5 工作日", url:"https://www.yohohongkong.com/zh-cn/product/211292", date:"2026-12-01", note:"原价 HK$594"},
   {p:"HK$588", ch:"kingswine.hk", spec:"750ml · 单瓶", tax:"按页面运费规则", stock:"有货", url:"https://kingswine.hk/products/champagne-egly-ouriet-les-premices-brut-nv-330163610075", date:"2026-12-18", note:"2026-12-18 实测 available"},
   {p:"HK$1,320", ch:"The Vintage Club", spec:"1.5L · Magnum", size:1500, tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/egly-ouriet-les-premices-nv-magnum-1-5l", date:"2026-12-18", note:"1 x 1.5L 单支；同站 3×1.5L 箱装 HK$3,762（此前误记为 1.5L 单支价，已修正）"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:""
},
 {
  id:"egly-ouriet-les-vignes-de-bisseuil", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Egly-Ouriet", house_cn:"欧格丽",
  cuvee_en:"Les Vignes de Bisseuil 1er Cru", cuvee_cn:"比塞伊一级园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/egly-ouriet-les-vignes-de-bisseuil.webp",
  cn:{p:0, ch:"", url:"", date:"2026-12-14", spec:"", note:"2026-12-14 实测：京东全站（Egly / Egly-Ouriet / 欧格丽 / Bisseuil 四种关键词）均无结果；淘宝未登录无法核验"},
  hk:{p:748, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/egly-ouriet-1er-cru-les-vignes-de-bisseuil-dig-2026-1x75cl", date:"2026-12-18", spec:"750ml · NV（Dig. 2026）", note:"2026-12-18 补：gap_hunt 全站搜索命中 hkonlinewineshop 单瓶现货 HK$748（NV，Dig. 2026）｜历史：thevintageclub 仅售整箱且售罄，原 HK$650（整箱折单瓶）不作主价，记录保留在 hk_offers"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$748", ch:"HK Online Wine Shop", spec:"750ml · NV（Dig. 2026）", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/egly-ouriet-1er-cru-les-vignes-de-bisseuil-dig-2026-1x75cl", date:"2026-12-18", note:"2026-12-18 补采，gap_hunt 全站搜索命中（单瓶，非整箱）"},
   {p:"HK$778", ch:"Two More Glasses", spec:"750ml · NV（Dig. 2026）", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/egly-ouriet-1er-cru-les-vignes-de-bisseuil-dig-2026-1x75cl", date:"2026-12-18", note:"2026-12-18 suggest 显示有货"},
   {p:"HK$3,900 / 整箱6瓶", ch:"The Vintage Club", spec:"6 x 75cl · 折单瓶 HK$650", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://thevintageclub.hk/products/egly-ouriet-les-vignes-de-bisseuil-1er-cru-nv", date:"2026-12-18", note:"SKU: VSSK-03156-Case (6 x 75CL)；划线原价 HK$700/瓶"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-14 新增卡。Les Vignes de Bisseuil 为 1er Cru 单一园（Bisseuil 村），70% Chardonnay + 15% Pinot Noir + 15% Meunier。与 Les Prémices / Les Vignes de Vrigny / Les Crayères 均非同一酒款，不可混用。"
 },
 {
  id:"jacques-selosse-vo", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"Version Originale (V.O.) Blanc de Blancs Grand Cru", cuvee_cn:"原版白中白",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","特级园","白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/jacques-selosse-vo.jpg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站实测：ginsbergchan 有 7 条挂单（HK$1,900–4,500）但全部售罄；Millesima 与 price.com.hk 无此款｜补采：python _batch1/gap_hunt.py --only jacques-selosse-vo"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$3,850", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-v-o-blanc-de-blancs-grand-cru-nv-14", date:"2026-12-18", note:"7 条挂单里的中位价"},
   {p:"HK$4,300", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-v-o-blanc-de-blancs-grand-cru-nv-19", date:"2026-12-18", note:"另有 extra-brut 同名挂单同价"},
   {p:"HK$4,500", ch:"Ginsberg Chan", spec:"750ml · Extra Brut", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-extra-brut-v-o-grand-cru-nv-3", date:"2026-12-18", note:"7 条挂单里的最高价"},
   {p:"HK$1,900", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-v-o-blanc-de-blancs-grand-cru-nv-7", date:"2026-12-18", note:"价格显著低于其余 6 条（疑旧价或规格差异），未核实前不作参考"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。V.O. = Version Originale，葡萄来自 Avize 坡度更高的地块，风格比 Initial 更内敛、更追求纯粹；香港无现货，仅有历史挂单。"
 },
 {
  id:"jacques-selosse-substance", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"Substance Grand Cru (Solera)", cuvee_cn:"本质特级园",
  vintage:"NV（索雷拉）", vcn:"", vhk:"NV（索雷拉）",
  styleTags:["小农","特级园","索雷拉"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/jacques-selosse-substance.jpg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站实测：ginsbergchan 有 10 条挂单（HK$2,250–6,100）全部售罄；Millesima 无此款｜补采：python _batch1/gap_hunt.py --only jacques-selosse-substance"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$2,250", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-brut-substance-grand-cru-nv-4", date:"2026-12-18", note:"10 条挂单最低价"},
   {p:"HK$2,800", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-brut-substance-grand-cru-nv-8", date:"2026-12-18", note:"同价另有 -7 / -10 两条"},
   {p:"HK$2,900", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-brut-substance-grand-cru-nv-16", date:"2026-12-18", note:"同价另有 -15"},
   {p:"HK$6,100", ch:"Ginsberg Chan", spec:"750ml · Extra Brut", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-extra-brut-substance-grand-cru-nv-31", date:"2026-12-18", note:"10 条挂单最高价，疑较早批次"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。酒庄标志款：索雷拉系统（1986 年起）逐年补入新酒，氧化风格，蜂蜜/干杏/坚果；香港常年无现货，主要走配额与二级市场。"
 },
 {
  id:"jacques-selosse-rose", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"Brut Rose Grand Cru", cuvee_cn:"桃红特级园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","特级园","桃红"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/jacques-selosse-rose.png",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:6380, m:"Burgundy Cave", url:"https://burgundycave.com/products/jacques-selosse-brut-rose-disgorged-2014-nv-1-75cl", date:"2026-12-18", spec:"750ml · NV（Disg. 2014）", note:"2026-12-18 实测现货 HK$6,380（Burgundy Cave，1×75cl，2014 除渣）；全港仅此一条在售｜历史：ginsbergchan HK$5,950 售罄"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$6,380", ch:"Burgundy Cave", spec:"750ml · NV（Disg. 2014）", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/jacques-selosse-brut-rose-disgorged-2014-nv-1-75cl", date:"2026-12-18", note:"主价；1*75cl，2014 除渣"},
   {p:"HK$5,950", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-brut-rose-nv-1", date:"2026-12-18", note:"未标除渣年份"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Selosse 桃红被行内视作最稀有的粉红香槟之一（Ambonnay 黑皮诺为主）；补糖按 Extra Brut 记（酒庄整体低补糖），商品页标 Brut，待官方页核实。"
 },
 {
  id:"jacques-selosse-sous-le-mont", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"Sous le Mont (Lieu-Dit) Extra Brut", cuvee_cn:"山麓单一园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园","黑中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/jacques-selosse-sous-le-mont.jpg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站实测：ginsbergchan 4 条挂单（HK$5,400–6,100）全部售罄｜补采：python _batch1/gap_hunt.py --only jacques-selosse-sous-le-mont"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$5,400", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-extra-brut-sous-le-mont-grand-cru-nv", date:"2026-12-18", note:"标题写 Grand Cru；地块实属 Mareuil-sur-Ay 一级园，见 notes"},
   {p:"HK$5,900", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-extra-brut-sous-le-mont-premier-cru-nv", date:"2026-12-18", note:"标题写 Premier Cru，与本卡口径一致"},
   {p:"HK$6,100", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/jacques-selosse-extra-brut-substance-grand-cru-nv-3", date:"2026-12-18", note:"同系列更高挂单"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Sous le Mont 位于 Mareuil-sur-Ay，黑皮诺为主的黑中白；渠道标题对级别写法不一（Grand Cru / Premier Cru），本卡按地块所在村记 Premier Cru。"
 },
 {
  id:"jacques-selosse-les-chantereines", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"Les Chantereines (Lieu-Dit) Blanc de Blancs", cuvee_cn:"尚特琳单一园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园","白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/placeholder.svg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站 + Millesima + price.com.hk 均无挂单（产量极小，基本只在二级市场流通）｜补采：python _batch1/gap_hunt.py --only jacques-selosse-les-chantereines"},
  cn_offers:[],
  hk_offers:[],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Avize 特级园单一地块（白中白），2010 年起推出的 6 款 Lieux-Dits 之一；香港无零售渠道。"
 },
 {
  id:"jacques-selosse-les-carelles", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"Les Carelles (Lieu-Dit) Blanc de Blancs", cuvee_cn:"卡雷勒单一园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园","白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/placeholder.svg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站 + Millesima + price.com.hk 均无挂单；注意别把 Leclerc-Briant 的 Les Carelles 2018 当成这款｜补采：python _batch1/gap_hunt.py --only jacques-selosse-les-carelles"},
  cn_offers:[],
  hk_offers:[],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Le Mesnil-sur-Oger 特级园单一地块（白中白），6 款 Lieux-Dits 之一。同名地块另有 Leclerc-Briant 出品，非 Selosse，不可混用。"
 },
 {
  id:"jacques-selosse-chemin-de-chalons", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"Chemin de Chalons (Lieu-Dit) Blanc de Blancs", cuvee_cn:"沙隆之路单一园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园","白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/placeholder.svg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站 + Millesima + price.com.hk 均无挂单｜补采：python _batch1/gap_hunt.py --only jacques-selosse-chemin-de-chalons"},
  cn_offers:[],
  hk_offers:[],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Oger 特级园单一地块（白中白），6 款 Lieux-Dits 之一；香港无零售渠道。"
 },
 {
  id:"jacques-selosse-la-cote-faron", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"La Cote Faron (Lieu-Dit) Blanc de Noirs", cuvee_cn:"法隆坡单一园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园","黑中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/placeholder.svg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站 + Millesima + price.com.hk 均无挂单｜补采：python _batch1/gap_hunt.py --only jacques-selosse-la-cote-faron"},
  cn_offers:[],
  hk_offers:[],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Ay 特级园单一地块（黑中白），6 款 Lieux-Dits 之一；香港无零售渠道。"
 },
 {
  id:"jacques-selosse-le-bout-du-clos", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Jacques Selosse", house_cn:"雅克·瑟洛斯",
  cuvee_en:"Le Bout du Clos (Lieu-Dit) Blanc de Noirs", cuvee_cn:"园末单一园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园","黑中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/placeholder.svg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站 + Millesima + price.com.hk 均无挂单｜补采：python _batch1/gap_hunt.py --only jacques-selosse-le-bout-du-clos"},
  cn_offers:[],
  hk_offers:[],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Ambonnay 特级园单一地块（黑中白），6 款 Lieux-Dits 之一；香港无零售渠道。"
 },
 {
  id:"egly-ouriet-les-vignes-de-vrigny", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Egly-Ouriet", house_cn:"欧格丽",
  cuvee_en:"Les Vignes de Vrigny 1er Cru", cuvee_cn:"维里尼一级园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园","黑中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/egly-ouriet-les-vignes-de-vrigny.webp",
  cn:{p:0, ch:"", url:"", date:"2026-12-14", spec:"", note:"2026-12-14 实测：京东全站无 Egly-Ouriet；淘宝未登录无法核验"},
  hk:{p:680, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/egly-ouriet-les-vignes-de-vrigny-1er-cru", date:"2026-12-18", spec:"750ml · 单瓶", note:"2026-12-18 补：Lyndhurst 单瓶现货 HK$680（100% Pinot Meunier 黑中白），主价由 0 恢复；此前 12-15 因全渠道断货降级｜历史：ginsbergchan HK$690 售罄、thevintageclub 整箱折 600 售罄，原记录见 hk_offers"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$680", ch:"Lyndhurst Wine", spec:"750ml · 单瓶", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/egly-ouriet-les-vignes-de-vrigny-1er-cru", date:"2026-12-18", note:"2026-12-18 实测 available；主价改用它"},
   {p:"HK$690", ch:"Ginsberg Chan", spec:"750ml · 单瓶", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://ginsbergchan.com/products/egly-ouriet-les-vignes-de-vrigny-extra-brut-1er-cru-nv-7", date:"2026-12-18", note:"原主价；2026-12-18 实测仍售罄"},
   {p:"HK$810", ch:"kingswine.hk", spec:"750ml · Base 2017", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://kingswine.hk/products/33453150000btb2017", date:"2026-12-18", note:"2026-12-18 实测售罄"},
   {p:"HK$620", ch:"The Vintage Club", spec:"750ml · 单瓶", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://thevintageclub.hk/products/egly-ouriet-les-vignes-de-vrigny-1er-cru-nv", date:"2026-12-18", note:"2026-12-18 实测售罄；整箱 6×75cl 亦售罄"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-14 新增卡。Les Vignes de Vrigny 为 1er Cru 单一园（Vrigny 村），100% Pinot Meunier 黑中白。与 Roger Coulon 'Esprit de Vrigny' 是同村不同酒庄，不可混用。"
 },
 {
  id:"egly-ouriet-brut-grand-cru", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Egly-Ouriet", house_cn:"欧格丽",
  cuvee_en:"Brut Grand Cru (Tradition / Extra Brut)", cuvee_cn:"特级园经典干型",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","特级园","混酿"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/egly-ouriet-brut-grand-cru.jpg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:850, m:"Ginsberg Chan", url:"https://ginsbergchan.com/products/egly-ouriet-grand-cru-brut-nv-6", date:"2026-12-18", spec:"750ml · NV", note:"2026-12-18 实测现货 HK$850（ginsbergchan 单瓶）；kingswine 同款称 Tradition Grand Cru HK$950 在售｜历史：thevintageclub 单瓶 HK$750 于 2026-12-18 实测售罄"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$850", ch:"Ginsberg Chan", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://ginsbergchan.com/products/egly-ouriet-grand-cru-brut-nv-6", date:"2026-12-18", note:"主价；商品页 Default Title 单瓶，实测 available"},
   {p:"HK$950", ch:"kingswine.hk", spec:"750ml · Tradition Grand Cru", tax:"按页面运费规则", stock:"有货", url:"https://kingswine.hk/products/champagne-egly-ouriet-tradition-grand-cru-brut-nv-330129310075", date:"2026-12-18", note:"同款另称 Tradition Grand Cru Brut，香港渠道命名差异"},
   {p:"HK$750", ch:"The Vintage Club", spec:"750ml · Base 2015 / Disg. 2020", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://thevintageclub.hk/products/egly-ouriet-champagne-grand-cru-brut-nv-base-15-disg-jul-2020", date:"2026-12-18", note:"单瓶与 6×75cl 箱装均售罄"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Brut Grand Cru 是酒庄基石款（香港渠道常称 Brut Tradition / Extra Brut），混酿自 Ambonnay / Bouzy / Verzenay 等特级村，黑皮诺约 70%。与 Les Crayères（Ambonnay 老藤单一地块）不是同一款，不可合并最低价。"
 },
 {
  id:"egly-ouriet-brut-millesime-2016", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Egly-Ouriet", house_cn:"欧格丽",
  cuvee_en:"Brut Millesime Grand Cru 2016", cuvee_cn:"年份特级园 2016",
  vintage:"2016", vcn:"", vhk:"2016",
  styleTags:["小农","特级园","年份"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/egly-ouriet-brut-millesime-2016.jpg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:3050, m:"Ginsberg Chan", url:"https://ginsbergchan.com/products/egly-ouriet-grand-cru-extra-brut-millesime-2016", date:"2026-12-18", spec:"750ml · 2016", note:"2026-12-18 实测现货 HK$3,050（ginsbergchan，单瓶 Default Title）；全渠道仅此一家有 2016"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$3,050", ch:"Ginsberg Chan", spec:"750ml · 2016", tax:"按页面运费规则", stock:"有货", url:"https://ginsbergchan.com/products/egly-ouriet-grand-cru-extra-brut-millesime-2016", date:"2026-12-18", note:"主价；2026-12-18 实测 available"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。年份香槟只在优秀年份生产；2016 为酒庄近年代表作之一。年份款单独列卡，不与 NV 款混算最低价。"
 },
 {
  id:"egly-ouriet-brut-millesime-2014", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Egly-Ouriet", house_cn:"欧格丽",
  cuvee_en:"Brut Millesime Grand Cru 2014", cuvee_cn:"年份特级园 2014",
  vintage:"2014", vcn:"", vhk:"2014",
  styleTags:["小农","特级园","年份"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/egly-ouriet-brut-millesime-2014.jpg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:4100, m:"Ginsberg Chan", url:"https://ginsbergchan.com/products/egly-ouriet-grand-cru-millesime-extra-brut-2014", date:"2026-12-18", spec:"750ml · 2014", note:"2026-12-18 实测现货 HK$4,100（ginsbergchan 单瓶）；thevintageclub 单瓶 HK$4,880 亦在售"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$4,100", ch:"Ginsberg Chan", spec:"750ml · 2014", tax:"按页面运费规则", stock:"有货", url:"https://ginsbergchan.com/products/egly-ouriet-grand-cru-millesime-extra-brut-2014", date:"2026-12-18", note:"主价；2026-12-18 实测 available"},
   {p:"HK$4,880", ch:"The Vintage Club", spec:"750ml · 2014", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/egly-ouriet-millesime-2014-grand-cru", date:"2026-12-18", note:"1 x 0,75 L 单瓶；同站 6 瓶箱装 HK$27,876"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。2014 年份特级园；与 2016 分列两张卡（年份差异大，不合并最低价）。"
 },
 {
  id:"egly-ouriet-vp", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Egly-Ouriet", house_cn:"欧格丽",
  cuvee_en:"V.P. (Vieillissement Prolonge) Grand Cru", cuvee_cn:"延长陈酿特级园",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","特级园","超长陈酿"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/egly-ouriet-vp.webp",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18 实测：750ml 全渠道无在售（kingswine Base 2013 HK$1,500 售罄、ginsbergchan 4 条 VP 均售罄）；仅 thevintageclub 有 1.5L Magnum HK$2,700，按规则大瓶不作主价，见 hk_offers"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$2,700", ch:"The Vintage Club", spec:"1.5L · Magnum", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/egly-ouriet-vp-grand-cru-nv-magnum", date:"2026-12-18", note:"1 Magnum 单支；同站 3×1.5L 箱装 HK$7,710。大瓶不作主价"},
   {p:"HK$1,500", ch:"kingswine.hk", spec:"750ml · Base 2013", tax:"按页面运费规则", stock:"售罄（sold out）", url:"https://kingswine.hk/products/33451070000btb2013", date:"2026-12-18", note:"750ml 最低历史报价，当前售罄"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。V.P. = Vieillissement Prolonge，超长酒泥陈酿（约 88 个月）的无年份特级园，定位在 Les Crayeres 之上；香港 750ml 长期缺货，仅有 Magnum。"
 },
 {
  id:"egly-ouriet-brut-rose", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Egly-Ouriet", house_cn:"欧格丽",
  cuvee_en:"Brut Rose Grand Cru", cuvee_cn:"特级园桃红",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","特级园","桃红"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/placeholder.svg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】15 个香港渠道（Shopify 全站 suggest 搜索）+ price.com.hk 搜索均无在售，Egly 桃红配额极少、常年缺货｜补采：python _batch1/gap_hunt.py --only egly-ouriet-brut-rose"},
  cn_offers:[],
  hk_offers:[],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Brut Rose Grand Cru 为黑皮诺+霞多丽混酿的特级园桃红；2026-12 香港无任何渠道在售，卡先建、价留空。【待补采】主价与渠道一有货即补，别用别的酒庄桃红凑价。"
 },
 {
  id:"egly-ouriet-les-bussets", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Egly-Ouriet", house_cn:"欧格丽",
  cuvee_en:"Les Bussets Blanc de Blancs Grand Cru", cuvee_cn:"布塞白中白",
  vintage:"NV", vcn:"", vhk:"NV",
  styleTags:["小农","单一园","白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/placeholder.svg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 个渠道 + price.com.hk 均无此款（2026 年首发，尚未进香港）｜补采：python _batch1/gap_hunt.py --only egly-ouriet-les-bussets"},
  cn_offers:[],
  hk_offers:[],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Les Bussets 是酒庄第一款白中白：霞多丽来自 1902 年种植的老藤（Ambonnay），酒泥陈酿 7 年后除渣，补糖 1 g/L；2026 年首次发布。【待补采】尚未进香港，进港后补主价。"
 },
 {
 id:"larmandier-bernier-latitude", group:"C", tier:"第一梯队", status:"ok",
 house_en:"Larmandier-Bernier", house_cn:"拉芒迪-贝尼耶",
 cuvee_en:"Latitude Blanc de Blancs Extra Brut", cuvee_cn:"纬度白中白特干型香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/larmandier-bernier-latitude.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 内地无一手零售报价，需海淘或香港购买"},
 hk:{p:470, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/larmandier-bernier-latitude-extra-brut", date:"2026-12-18", spec:"750ml", note:"2026-12-18 实测 Lyndhurst HK$470（Default Title 单瓶）；Two More Glasses 498 / Altaya 595 均在售｜历史：2026-12-07 Lyndhurst HK$490、Ten Cellars 缺货无标价"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫，无 Latitude 现货页"}
 ],
 hk_offers:[
   {p:"已缺货，无标价", ch:"Ten Cellars", spec:"750ml", tax:"—", stock:"缺货（页面提示 request it）", url:"https://www.tencellars.hk/champagne-extra-brut-latitude-larmandier-bernier.html", date:"2026-12-07", note:"2026-12-07 复核：缺货，页面不再显示价格"},
   {p:"HK$470", ch:"Lyndhurst Wine", spec:"750ml", tax:"满 HK$1,000 免运", stock:"有货", url:"https://lyndhurstwine.com/products/larmandier-bernier-latitude-extra-brut", date:"2026-12-18", note:"主价；2026-12-18 实测（WA 91）"},
   {p:"HK$498", ch:"Two More Glasses", spec:"750ml · 1x75cl", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/larmandier-bernier-latitude-extra-brut-nv-1x75cl", date:"2026-12-18", note:"2026-12-18 实测 available"},
   {p:"HK$595", ch:"Altaya Wines", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://altayawines.com/products/lar0106c01nv00", date:"2026-12-18", note:"2026-12-18 实测 available；同站 1.5L 1,190"},
   {p:"HK$1,190", ch:"The Vintage Club", spec:"1.5L · NV", size:1500, tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/larmandier-bernier-latitude-blanc-de-blancs-extra-brut-nv-magnum", date:"2026-12-18", note:"1 Magnum 单支；3,391.5 是 3 支箱装价，已更正为单支 1,190。大瓶只作明细，不参与主价与比价"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:""
},
 {
  id:"larmandier-bernier-longitude", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Larmandier-Bernier", house_cn:"拉芒迪-贝尼耶",
  cuvee_en:"Longitude Blanc de Blancs Premier Cru Extra Brut", cuvee_cn:"经线白中白",
  vintage:"NV", vcn:"", vhk:"",
  styleTags:["小农","一级园","白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/larmandier-bernier-longitude.png",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:538, m:"Altaya Wines", url:"https://altayawines.com/products/lar0107c01nv00", date:"2026-12-18", spec:"750ml · NV", note:"2026-12-18 实测现货 HK$538（Altaya 750ML）；Two More Glasses 538 / Lyndhurst 550 / HK Online 552 / The Vintage Club 590 均在售"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$538", ch:"Altaya Wines", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://altayawines.com/products/lar0107c01nv00", date:"2026-12-18", note:"主价；750ML 单瓶"},
   {p:"HK$538", ch:"Two More Glasses", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/larmandier-bernier-longitude-blanc-de-blancs-premier-cru-extra-brut-nv-1x75cl", date:"2026-12-18", note:"同价；1x75cl"},
   {p:"HK$550", ch:"Lyndhurst Wine", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/larmandier-bernier-longitude-blanc-de-blancs-premier-cru-extra-brut", date:"2026-12-18", note:"满 HK$1,000 免运"},
   {p:"HK$552", ch:"HK Online Wine Shop", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/larmandier-bernier-longitude-blanc-de-blancs-premier-cru-extra-brut-nv-1x75cl", date:"2026-12-18", note:"1x75cl"},
   {p:"HK$590", ch:"The Vintage Club", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/larmandier-bernier-longitude-blanc-de-blancs-extra-brut-1er-cru-nv", date:"2026-12-18", note:"1 Bottle (75 CL)；同站 6 支箱装更贵，不采"},
   {p:"HK$1,390", ch:"The Vintage Club", spec:"1.5L · Magnum", size:1500, tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/larmandier-bernier-longitude-blanc-de-blancs-extra-brut-1er-cru-nv-magnum", date:"2026-12-18", note:"1 Magnum 单支；3 支箱装 HK$3,781，非单支价"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Longitude 取自 Vertus / Oger / Avize / Cramant 沿第四经线分布的霞多丽，风格线性、矿物感强，与 Latitude 的圆润形成对照。"
 },
 {
  id:"larmandier-bernier-terre-de-vertus", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Larmandier-Bernier", house_cn:"拉芒迪-贝尼耶",
  cuvee_en:"Terre de Vertus Non Dose Premier Cru", cuvee_cn:"韦尔蒂风土无补糖",
  vintage:"2017", vcn:"", vhk:"",
  styleTags:["小农","单一园","白中白"],
  dosageLevel:"Dosage Zéro", producerType:"RM", bottleSize:750, special:"",
  image:"images/larmandier-bernier-terre-de-vertus.jpg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:830, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/larmandier-bernier-terre-de-vertus-non-dose-1er-cru-2017", date:"2026-12-18", spec:"750ml · 2017", note:"2026-12-18 实测现货 HK$830（Lyndhurst，2017）；The Vintage Club 2017 HK$880 在售；Burgundy Cave 另有 2009 HK$1,100"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$830", ch:"Lyndhurst Wine", spec:"750ml · 2017", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/larmandier-bernier-terre-de-vertus-non-dose-1er-cru-2017", date:"2026-12-18", note:"主价；2017 年份"},
   {p:"HK$880", ch:"The Vintage Club", spec:"750ml · 2017", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/larmandier-bernier-terre-de-vertus-non-dose-1er-cru-2017", date:"2026-12-18", note:"1 Bottle (75 CL)"},
   {p:"HK$1,100", ch:"Burgundy Cave", spec:"750ml · 2009", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/ch-tdvlrb09", date:"2026-12-18", note:"2009 年份，老年份溢价；不参与主价比较"},
   {p:"HK$1,590", ch:"The Vintage Club", spec:"1.5L · 2015 Magnum", size:1500, tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/larmandier-bernier-terre-de-vertus-non-dose-1er-cru-2015-magnum", date:"2026-12-18", note:"1 Magnum 单支；3 支箱装 HK$4,650"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。来自 Vertus 一级村中坡 Les Barillers 单一地块，不补糖（Non-Dose），是酒庄最早的单一园香槟之一，咸鲜感与纯净度是标志。"
 },
 {
  id:"larmandier-bernier-les-chemins-davize", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Larmandier-Bernier", house_cn:"拉芒迪-贝尼耶",
  cuvee_en:"Les Chemins d'Avize Grand Cru Blanc de Blancs", cuvee_cn:"阿维兹之路",
  vintage:"2016", vcn:"", vhk:"",
  styleTags:["小农","单一园","白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/larmandier-bernier-les-chemins-davize.png",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:1290, m:"Altaya Wines", url:"https://altayawines.com/products/lar0109c012016", date:"2026-12-18", spec:"750ml · 2016", note:"2026-12-18 实测现货 HK$1,290（Altaya，2016）；Lyndhurst / Two More Glasses / The Vintage Club 同为 2016，均 HK$1,380"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$1,290", ch:"Altaya Wines", spec:"750ml · 2016", tax:"按页面运费规则", stock:"有货", url:"https://altayawines.com/products/lar0109c012016", date:"2026-12-18", note:"主价；750ML"},
   {p:"HK$1,380", ch:"Lyndhurst Wine", spec:"750ml · 2016", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/larmandier-bernier-chemin-davize-grand-cru-extra-brut-2016", date:"2026-12-18", note:"标题写 Chemin（单数），同一款"},
   {p:"HK$1,380", ch:"Two More Glasses", spec:"750ml · 2016", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/larmandier-bernier-les-chemins-davize-millesime-2016-1x75cl", date:"2026-12-18", note:"1x75cl"},
   {p:"HK$1,380", ch:"The Vintage Club", spec:"750ml · 2016", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/larmandier-bernier-les-chemins-davize-grand-cru-blanc-de-blancs-extra-brut-2016", date:"2026-12-18", note:"1 Bottle (75 CL)；6 支箱装 HK$7,878"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。Avize 特级园单一园（地块级表达），2016 年份；ginsbergchan 另有 2011–2016 多条挂单但全部售罄，未采入主价。"
 },
 {
  id:"larmandier-bernier-vieille-vigne-du-levant", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Larmandier-Bernier", house_cn:"拉芒迪-贝尼耶",
  cuvee_en:"Vieille Vigne du Levant Grand Cru Blanc de Blancs", cuvee_cn:"黎凡特老藤",
  vintage:"2014", vcn:"", vhk:"",
  styleTags:["小农","特级园","老藤"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/larmandier-bernier-vieille-vigne-du-levant.jpg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:1210, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/larmandier-bernier-vieilles-vignes-du-levant-extra-brut-2014", date:"2026-12-18", spec:"750ml · 2014", note:"2026-12-18 实测现货 HK$1,210（Lyndhurst，2014）；The Vintage Club 2015 HK$1,300 在售"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$1,210", ch:"Lyndhurst Wine", spec:"750ml · 2014", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/larmandier-bernier-vieilles-vignes-du-levant-extra-brut-2014", date:"2026-12-18", note:"主价；2014 年份"},
   {p:"HK$1,300", ch:"The Vintage Club", spec:"750ml · 2015", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/larmandier-bernier-vieille-vigne-du-levant-grand-cru-blanc-de-blancs-2015", date:"2026-12-18", note:"2015 年份，跨年份参考"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。50–80 年老藤（Cramant / Oger / Avize 特级园），曾名 Vieille Vigne de Cramant；酒庄旗舰与声誉基石，Côte des Blancs 标杆之一。"
 },
 {
  id:"larmandier-bernier-rose-de-saignee", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Larmandier-Bernier", house_cn:"拉芒迪-贝尼耶",
  cuvee_en:"Rose de Saignee Extra Brut Premier Cru", cuvee_cn:"放血桃红",
  vintage:"NV", vcn:"", vhk:"",
  styleTags:["小农","一级园","桃红"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/larmandier-bernier-rose-de-saignee.png",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:790, m:"The Vintage Club", url:"https://thevintageclub.hk/products/larmandier-bernier-champagne-1er-cru-rose-de-saignee-extra-brut-nv", date:"2026-12-18", spec:"750ml · NV", note:"2026-12-18 实测现货 HK$790（The Vintage Club，1 Bottle 75CL）；Lyndhurst HK$830 在售；6 支箱装 HK$4,503 不作单支价"},
  cn_offers:[],
  hk_offers:[
   {p:"HK$790", ch:"The Vintage Club", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/larmandier-bernier-champagne-1er-cru-rose-de-saignee-extra-brut-nv", date:"2026-12-18", note:"主价；1 Bottle (75 CL)"},
   {p:"HK$830", ch:"Lyndhurst Wine", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/larmandier-bernier-rose-de-saignee-extra-brut-1er-cru", date:"2026-12-18", note:"满 HK$1,000 免运"}
  ],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。放血法（Saignée）酿造的桃红，Vertus 一级村黑皮诺，产量极少，果味鲜活、结构严谨。"
 },
 {
  id:"larmandier-bernier-special-club", group:"C", tier:"第一梯队", status:"ok",
  house_en:"Larmandier-Bernier", house_cn:"拉芒迪-贝尼耶",
  cuvee_en:"Special Club (Trait d'Union)", cuvee_cn:"特别俱乐部",
  vintage:"年份版", vcn:"", vhk:"",
  styleTags:["小农","年份","特酿"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
  image:"images/placeholder.svg",
  cn:{p:0, ch:"", url:"", date:"2026-12-18", spec:"", note:"2026-12-18：内地无该款一手零售；京东/淘宝未逐一核验"},
  hk:{p:0, m:"", url:"", date:"2026-12-18", spec:"", note:"【待补采 2026-12-18】香港 15 站 + Millesima + price.com.hk 均无挂单（Trait d'Union 联盟成员特酿，只在优秀年份生产，流通极少）｜补采：python _batch1/gap_hunt.py --only larmandier-bernier-special-club"},
  cn_offers:[],
  hk_offers:[],
  ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
  ws_vintages:[],
  mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
  mo_offers:[],
  notes:"2026-12-18 新增卡。法国 Trait d'Union 顶尖独立香槟联盟成员特酿，只在优秀年份生产；风格介于 Terre de Vertus 与 Vieille Vigne du Levant 之间。"
 },
{
 id:"georges-laval-les-chenes", group:"C", tier:"第二梯队",
 house_en:"Georges Laval", house_cn:"乔治拉瓦",
 cuvee_en:"Les Chênes Brut Nature 1er Cru", cuvee_cn:"橡树园一级园自然干型", vintage:"2018",
 vcn:"", vhk:"2018",
 styleTags:["混酿","年份"],
  dosageLevel:"Dosage Zéro", producerType:"RM", bottleSize:750, special:"",
 image:"images/georges-laval-les-chenes.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 本次未取得可核验的内地现货商品页"},
 hk:{p:2280, m:"Cuvees", url:"https://www.cuvees.com/shop/wine-sparkling-5/laval04-nv-0750-georges-laval-premier-cru-brut-nature-les-chenes-2018-5258", date:"2026-12-12", spec:"750ml · 2018", note:"2026-12-12 实测直达页 HK$2,280（cuvees.com）｜历史：原 Vynluna HK$2,470 已下架（站内搜索无此商品）"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"京东 / 天猫站内检索未见可核验现货页"}
 ],
 hk_offers:[
   {p:"HK$2,470", ch:"Vynluna Wines", spec:"750ml · 2018", tax:"按页面运费规则", stock:"香港现货", url:"https://www.vynluna.com/search?q=Georges%20Laval", date:"2026-12-01", note:"已下架·直达商品页；原价 HK$2,600"},
   {p:"HK$2,580", ch:"Cuvees", spec:"750ml · 2018", tax:"满 HK$1,500 免运，否则 HK$90–150", stock:"有货", url:"https://www.cuvees.com/shop/wine-sparkling-5/laval04-nv-0750-georges-laval-premier-cru-brut-nature-les-chenes-2018-5258", date:"2026-12-01", note:"直达商品页"},
   {p:"HK$5,168 /瓶", ch:"y18.hk", spec:"6×750ml · 2015", tax:"预售，2–4 周发货", stock:"预售", url:"https://www.y18.hk/index.php?route=product/search&search=Georges%20Laval", date:"2026-12-01", note:"已下架·预售价，按规则排除，不计入最低价"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"中文名“乔治拉瓦”为通用译名（屈臣氏酒窖官微作“乔治拉威尔”）。Georges Laval 年产仅约 2 万瓶，两地均按单瓶报价。 [分类待核对：Les Chênes 的品种比例未在页面标注，暂按混酿归类]",
},
{
 id:"cedric-bouchard-roses-de-jeanne", group:"C", tier:"第二梯队",
 house_en:"Cédric Bouchard", house_cn:"珍妮玫瑰",
 cuvee_en:"Roses de Jeanne · Val Vilaine", cuvee_cn:"薇莱园黑中白", vintage:"2018",
 vcn:"", vhk:"2018",
 styleTags:["黑中白","年份"],
  dosageLevel:"Dosage Zéro", producerType:"RM", bottleSize:750, special:"",
 image:"images/cedric-bouchard-roses-de-jeanne.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 内地由红樽坊代理，公开渠道无标价现货页"},
 hk:{p:0, m:"Vintage Grand Cru", url:"https://www.vintagegrandcru.com/zh-HK/producers/608-cedric-bouchard", date:"2026-12-01", spec:"750ml · 2018", note:"2026-12-15 降级：2018 无货（2026-12-13 复核 lyndhurst 仅 VV 2023 HK$1,850，无 2018），原主价 HK$1,620 系 12-01 最后报价，不作香港主价。原记录保留在 hk_offers"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"京东 / 天猫站内检索未见可核验现货页"}
 ],
 hk_offers:[
   {p:"HK$1,620", ch:"Vintage Grand Cru", spec:"750ml · 2018", tax:"按页面运费规则", stock:"6 支", url:"https://www.vintagegrandcru.com/zh-HK/producers/608-cedric-bouchard", date:"2026-12-01", note:"非直达商品页；2016 年 HK$2,480"},
   {p:"HK$1,850", ch:"Lyndhurst Wine", spec:"750ml · 2023", tax:"满 HK$1,000 免运", stock:"有货", url:"https://lyndhurstwine.com/collections/champagne/products/cedric-bouchard-roses-de-jeanne-vv-cote-de-val-vilaine-blanc-de-noirs-2023", date:"2026-12-01", note:"不同年份，单独列示；直达商品页"},
   {p:"HK$1,866 /瓶", ch:"y18.hk", spec:"6×750ml", tax:"预售，2–4 周发货", stock:"预售", url:"https://www.y18.hk/index.php?route=product/search&search=Cedric%20Bouchard", date:"2026-12-01", note:"已下架·预售价，按规则排除"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
variants:{other_years:[{kind:"year", label:"2023", p:1850, currency:"HKD", ch:"Lyndhurst Wine", url:"https://lyndhurstwine.com/collections/champagne/products/cedric-bouchard-roses-de-jeanne-vv-cote-de-val-vilaine-blanc-de-noirs-2023", urlType:"product", sourceType:"channel", date:"2026-12-01", note:"不同年份，单独列示；直达商品页"}], other_editions:[], related:[]},
 notes:"“珍妮玫瑰”为 Champagne Roses de Jeanne 的官方中文名（红樽坊代理用名），酒庄注册名 Cédric Bouchard。单一园、单一年份、零补糖，价格对年份极敏感。"
},
{
 id:"savart-louverture", group:"C", tier:"第二梯队",
 house_en:"Savart", house_cn:"赛万",
 cuvee_en:"L'Ouverture 1er Cru Brut", cuvee_cn:"开端一级园", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["黑中白"],
  dosageLevel:"Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/savart-louverture.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 酒庄约 70% 产量仅在法国境内销售"},
 hk:{p:620.4, m:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-savart-l-ouverture-premier-cru-brut-blanc-de-noirs-0000-cu-cc-1.html", date:"2026-12-18", spec:"750ml · NV", note:"2026-12-18 补：Millesima HK 单瓶现货 HK$620（直达商品页，75CL 有货）｜历史：burgundycave 2026-12-15 实测 OutOfStock（售罄），原 HK$490 不作主价；CBT HK$550 / RNG HK$560 均为非直达页面报价"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"京东 / 天猫站内检索未见可核验现货页"}
 ],
 hk_offers:[
   {p:"HK$620", ch:"Millesima Hong Kong", spec:"750ml · NV", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/champagne-savart-l-ouverture-premier-cru-brut-blanc-de-noirs-0000-cu-cc-1.html", date:"2026-12-18", note:"2026-12-18 实测 75CL 现货（同页 6 瓶装 HK$3,613 不采）"},
   {p:"HK$490", ch:"Burgundy Cave", spec:"750ml", tax:"运费结账计算", stock:"售罄（2026-12-15 实测 OutOfStock）", url:"https://burgundycave.com/products/frederic-savart-louverture-blanc-de-noirs-premier-cru-brut-nv-1-75cl", date:"2026-12-01", note:"直达商品页"},
   {p:"HK$550", ch:"CBT Wines", spec:"750ml", tax:"按页面运费规则", stock:"新到货", url:"", date:"2026-12-01", note:"原价 HK$620；非直达商品页（新品列表）｜2026-12-18 体检：站点不可达（连接被重置），链接已移除"},
   {p:"HK$560", ch:"RNG Wine", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://www.rngwine.com/zh-hant/pages/frederic-savart", date:"2026-12-01", note:"原价 HK$680；非直达商品页（品牌页）"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"“赛万”为 Champagne Savart 的中文通用译名（屈臣氏酒窖官微用“赛万”，另有“萨瓦尔”）。庄主 Frédéric Savart，以 Ecueil 一级村黑皮诺为主。"
},
{
 id:"pierre-peters-reserve-oger", group:"C", tier:"第二梯队", status:"data_insufficient",
 house_en:"Pierre Péters", house_cn:"皮埃尔·皮特",
 cuvee_en:"Réserve Oger Blanc de Blancs Grand Cru", cuvee_cn:"珍藏奥热白中白特级园香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["白中白"],
  dosageLevel:"Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/pierre-peters-reserve-oger.webp",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 仅见限时闪购 5XX 元，无公开商品页"},
 hk:{p:0, m:"", url:"", date:"2026-12-01", spec:"", note:"未查到单支公开报价；仅见 12 支整箱与 Cuvée de Réserve 混列报价，无法确认单支价"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：京东、天猫；仅见微信闪购文（限时价，无公开商品页），按规则不计入"}
 ],
 hk_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"已查：Lyndhurst、Wine Please、Millesima HK、Ginsberg+Chan；wwxplorer 显示 HKD 3,291–6,657 为整箱区间，无法折算单支"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"两地均无稳定公开一手零售价，列入“数据不足”，不参与排序与最低价比较。"
},
{
 id:"ulysse-collin-les-pierrieres", group:"C", tier:"第二梯队",
 house_en:"Ulysse Collin", house_cn:"尤利西斯·科林",
 cuvee_en:"Les Pierrières Blanc de Blancs Extra Brut", cuvee_cn:"皮埃里耶园白中白特干型", vintage:"2019",
 vcn:"", vhk:"2019",
 styleTags:["白中白","年份"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/ulysse-collin-les-pierrieres.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 本次未取得可核验的内地现货商品页"},
 hk:{p:0, m:"", url:"", date:"2026-12-12", spec:"", note:"已下架：2026-12-12 核实 y18.hk / Vynluna 两个 url 均 404，站内搜索无此商品，不作在售价"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"京东 / 天猫站内检索未见可核验现货页"}
 ],
 hk_offers:[
   {p:"HK$2,890", ch:"y18.hk", spec:"750ml · 2019", tax:"按页面运费规则", stock:"In Stock", url:"https://www.y18.hk/index.php?route=product/search&search=Ulysse%20Collin", date:"2026-12-01", note:"已下架·直达商品页；原价 HK$3,200"},
   {p:"HK$3,808", ch:"y18.hk", spec:"750ml · NV", tax:"按页面运费规则", stock:"In Stock", url:"https://www.y18.hk/index.php?route=product/search&search=Ulysse%20Collin", date:"2026-12-01", note:"已下架·NV 无年份版本，单独列示"},
   {p:"HK$2,375", ch:"Vynluna Wines", spec:"750ml · Les Maillons V19", tax:"按页面运费规则", stock:"香港现货", url:"https://www.vynluna.com/search?q=Ulysse%20Collin", date:"2026-12-01", note:"已下架·不同单一园（Les Maillons 黑中白），不参与本款最低价"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
  variants:{ /* VARIANT: ulysse-collin-les-pierrieres Base 年份 */ 
   other_years:[
    {kind:"base",label:"Base 2016", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"base",label:"Base 2017", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"base",label:"Base 2019", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
    {kind:"base",label:"Base 2020", p:0, currency:"HKD", ch:"", url:"", date:"", note:"未采集"},
   ],
   other_editions:[],
   related:[]
  },
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"Les Pierrières 与 Les Maillons 为不同单一园，不可混为一款；本表以 Les Pierrières（白中白）为主口径。留档：ginsbergchan.com 曾见 HK$2,700（2026-12-10 核实），页面显示 SOLD OUT 且仅标除渣日期 deg 05/02/2024、无 Base 年份，库存门/版本门不过，未入库。"
},
{
 id:"jacquesson-cuvee-743", group:"C", tier:"第三梯队",
 house_en:"Jacquesson", house_cn:"雅克松",
 cuvee_en:"Cuvée 743 Extra Brut", cuvee_cn:"743 号特酿", vintage:"NV（743 号）",
 vcn:"", vhk:"743",
 styleTags:["混酿"],
  dosageLevel:"Extra Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/jacquesson-cuvee-743.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 内地仅见第三方“¥1,650 起”，且为 Dizy Terres Rouges 单一园，非本款"},
 hk:{p:948, m:"Kerry Wines", url:"https://www.kerrywines.com/catalog/product/view/id/14984", date:"2026-12-15", spec:"750ml", note:"直达商品页（In stock，Product Code W4K574MBKCNV）；2026-12-15 复核品牌页 HK$948，12-07 特价 HK$850 已结束；原记录 HK$400 已失效"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"淘宝第三方“¥1,650 起”为 Dizy Terres Rouges 单一园，非 Cuvée 743，不可核验库存，不采用"}
 ],
 hk_offers:[
   {p:"HK$948", ch:"Kerry Wines", spec:"750ml · Cuvée 743", tax:"按页面运费规则", stock:"有货", url:"https://www.kerrywines.com/catalog/product/view/id/14984", date:"2026-12-15", note:"直达商品页；2026-12-15 复核 HK$948（12-07 特价为 850，已结束）"},
   {p:"HK$980", ch:"Major Cellar", spec:"750ml · 743 延迟除渣", tax:"按页面运费规则", stock:"有货", url:"https://majorcellar.com/product/default/index?page=41&per-page=12", date:"2026-12-01", note:"Dégorgement Tardif 延迟除渣版，与常规 743 不同"},
   {p:"HK$598", ch:"Two More Glasses", spec:"750ml · Cuvée 748", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/champagne-jacquesson-cuvee-748-1x75cl", date:"2026-12-11", note:"Cuvée 748 备选渠道；与主款 743 不同版次"}
  ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
  variants:{ /* VARIANT: jacquesson-cuvee-743 Cuvée 700 系列 */ 
   other_years:[],
   other_editions:[
    {kind:"cuvee",label:"Cuvée 748", p:580, currency:"HKD", ch:"kingswine.hk", url:"https://kingswine.hk/",urlType:"channel",sourceType:"channel", date:"2026-12-10", note:"渠道页（非直达商品页）"},
    {kind:"cuvee",label:"Cuvée 746", p:480, currency:"HKD", ch:"Burgundy Cave", url:"https://burgundycave.com/",urlType:"channel",sourceType:"channel", date:"2026-12-10", note:"渠道页（非直达商品页）"},
    {kind:"cuvee",label:"Cuvée 745", p:0, currency:"HKD", ch:"", url:"", date:"", note:"无公开零售报价"},
    {kind:"cuvee",label:"Cuvée 744", p:0, currency:"HKD", ch:"", url:"", date:"", note:"无公开零售报价"},
    {kind:"cuvee",label:"Cuvée 743（主价）", p:850, currency:"HKD", ch:"Kerry Wines", url:"https://www.kerrywines.com/",urlType:"channel",sourceType:"channel", date:"2026-12-10", note:"主卡片 hk.p 即此版；渠道页（非直达商品页）"},
    {kind:"cuvee",label:"Cuvée 742", p:0, currency:"HKD", ch:"", url:"", date:"", note:"无公开零售报价"},
    {kind:"cuvee",label:"Cuvée 741", p:0, currency:"HKD", ch:"", url:"", date:"", note:"无公开零售报价"},
    {kind:"cuvee",label:"Cuvée 739", p:0, currency:"HKD", ch:"", url:"", date:"", note:"无公开零售报价"},
    {kind:"cuvee",label:"Cuvée 738", p:0, currency:"HKD", ch:"", url:"", date:"", note:"无公开零售报价"},
    {kind:"cuvee",label:"Cuvée 737", p:695, currency:"HKD", ch:"Burgundy Cave", url:"https://burgundycave.com/",urlType:"channel",sourceType:"channel", date:"2026-12-10", note:"渠道页（非直达商品页）"},
   ],
   related:[]
  },
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"Cuvée 700 系列每个编号对应一个基年，743 与 741/742/746 不可混为同款。中文名“雅克松”为通用译名，另有“雅克森”。 [分类待核对：Jacquesson 为 NM 酒商，非 RM 独立酒农，故不纳入“小农精选（RM）”]",
},
{
 id:"roger-coulon-heri-hodie", group:"C", tier:"第三梯队",
 house_en:"Roger Coulon", house_cn:"罗杰古龙",
 cuvee_en:"Heri-Hodie 1er Cru Extra Brut", cuvee_cn:"埃里-奥迪一级园特干型", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/roger-coulon-heri-hodie.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-01", spec:"", note:"无正规零售渠道 · 本次未取得可核验的内地现货商品页"},
 hk:{p:450, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/roger-coulon-heri-hodie-1er-cru-extra-brut", date:"2026-12-13", spec:"750ml", note:"2026-12-13 复核，价格未变"},
 cn_offers:[
   {p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-01", note:"京东 / 天猫站内检索未见可核验现货页"}
 ],
 hk_offers:[
   {p:"HK$450", ch:"Lyndhurst Wine", spec:"750ml", tax:"满 HK$1,000 免运", stock:"有货", url:"https://lyndhurstwine.com/zh/collections/champagne/products/roger-coulon-heri-hodie-1er-cru-extra-brut", date:"2026-12-01", note:"直达商品页；RP 89"},
   {p:"HK$480 起", ch:"The Vintage Club", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/pages/champagne-roger-coulon", date:"2026-12-01", note:"非直达商品页（品牌页）"},
   {p:"HK$595", ch:"Lyndhurst Wine", spec:"750ml · L'Hommee", tax:"满 HK$1,000 免运", stock:"有货", url:"https://lyndhurstwine.com/zh/collections/roger-coulon", date:"2026-12-01", note:"不同酒款（L'Hommee），单独列示"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"Héritage 系列现以 Heri-Hodie 命名销售；中文名“罗杰古龙”为通用译名。"
},
/* ================= D. 平台预售（跨境预售，首付款制；运费 ¥17–36/瓶） ================= */
{
 id:"delta-delamotte-blanc-de-blancs", group:"A", tier:"", status:"ok",
 house_en:"Delamotte", house_cn:"德乐梦",
 cuvee_en:"Blanc de Blancs Brut", cuvee_cn:"白中白极干型香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["白中白"],
  dosageLevel:"Extra Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/delta-delamotte-blanc-de-blancs.webp",
 cn:{p:476, ch:"德而塔酒窖 · 有赞预售", url:"",urlType:"channel", date:"2026-12-02", spec:"750ml",
     shipCostRange:"17-36",
     note:"2026-12-14 复核：槟客生活馆同款仅 2018 年份 ¥1,080（年份不符，不作主价）；德而塔 NV 预售 ¥476（12-02）无公开页可复核",
     presale:{platform:"德而塔酒窖",mode:"deposit",currency:"CNY",payNow:238,serviceFee:71,prepayment:167,balance:405,shipCostMin:17,shipCostMax:36,arrive:"预计 2026年10-12月到港",orderRefundable:false,prepaymentRefundable:true,refundable:false,note:"预付款付尾款后原路退回；不支持整体退款；库存 5 件"}},
 hk:{p:613, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/delamotte-blanc-de-blancs-nv-1x75cl", date:"2026-12-18", spec:"750ml · NV", note:"2026-12-18 补：gap_hunt 全站搜索命中 hkonlinewineshop 单瓶现货 HK$613；altayawines 另有 HK$290（疑 375ml 半瓶）未采用。内地德而塔仍为预售渠道，见 cn_offers"},
 cn_offers:[
   {p:"首付款 ¥238", ch:"德而塔酒窖", spec:"750ml", tax:"服务费 ¥71 + 预付款 ¥167；顺丰运费约 ¥17–36", stock:"在售，库存 5 件", url:"", date:"2026-12-02", note:"尾款 ¥405；到手价约 ¥476，含运费约 ¥493–512；预计 2026年10-12月到港"}
 ],
 hk_offers:[
   {p:"HK$613", ch:"HK Online Wine Shop", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/delamotte-blanc-de-blancs-nv-1x75cl", date:"2026-12-18", note:"2026-12-18 补采；altayawines 另有 HK$290（疑 375ml 半瓶）与 HK$550，未采用"},
  {p:"HK$620", ch:"Two More Glasses", spec:"750ml · NV", tax:"按页面规则", stock:"有货", url:"", date:"2026-12-19", note:"spread_hunt 补采；商品名「Delamotte Blanc de Blancs NV (1x75cl)」，规格由标题判定"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"平台预售，首付款制。到手价 ¥476=服务费 ¥71+尾款 ¥405；含运费总价约 ¥493–512（+运费 ¥17–36）。"
},
{
 id:"delta-deutz-brut-classic", group:"A", tier:"", status:"ok",
 house_en:"Deutz", house_cn:"蒂姿",
 cuvee_en:"Brut Classic", cuvee_cn:"经典干型起泡葡萄酒", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/delta-deutz-brut-classic.webp",
 cn:{p:0, ch:"德而塔酒窖 · 有赞预售", url:"",urlType:"channel", date:"2026-12-02", spec:"750ml",
     shipCostRange:"17-36",
     note:"2026-12-15 降级：该商品已下架，原主价 ¥412（首付款 ¥206 + 尾款约 ¥351 到手价，运费 ¥17–36）不作内地主价。原记录保留在 cn_offers",
     presale:{platform:"德而塔酒窖",mode:"deposit",currency:"CNY",payNow:206,serviceFee:61,prepayment:145,balance:351,shipCostMin:17,shipCostMax:36,arrive:"预计 2026年10-12月到港",orderRefundable:false,prepaymentRefundable:true,refundable:false,note:"预付款付尾款后原路退回；不支持整体退款；当前已下架，可能补货"}},
 hk:{p:329, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/deutz-brut-classic-champagne-nv-1x75cl", date:"2026-12-10", spec:"750ml", note:"原无香港报价；2026-12-10 补录"},
 cn_offers:[
   {p:"首付款 ¥206", ch:"德而塔酒窖", spec:"750ml", tax:"服务费 ¥61 + 预付款 ¥145；顺丰运费约 ¥17–36", stock:"已下架，可能补货", url:"", date:"2026-12-02", note:"尾款约 ¥351；到手价约 ¥412，含运费约 ¥429–448；预计 2026年10-12月到港"},
  {p:"¥317", ch:"亿点免税 billiondf", spec:"750ml", tax:"跨境保税，运费按平台规则", stock:"有货", url:"https://www.billiondf.com/product/234155.html?cat1_id=all", date:"2026-12-19", note:"2026-12-19 亿点免税（跨境保税）¥317；商品名「Deutz 德茨经典香槟 750毫升 | Deutz Brut 750ml ¥ 316.74 316.74」；跨境保税价，非内地专柜/商超零售价"}
 ],
 hk_offers:[ {p:"HK$329", ch:"HK Online Wine Shop", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/deutz-brut-classic-champagne-nv-1x75cl", date:"2026-12-10", note:"补 HK 空缺，2026-12-10 收录"},
   {p:"HK$268", ch:"Cellar Door Wine", spec:"375ml · NV", size:375, tax:"按页面运费规则", stock:"有货", url:"https://cellar-door.wine/products/champagne-deutz-brut-classic-nv-375ml", date:"2026-12-18", note:"375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价"},
   {p:"HK$995", ch:"Cellar Door Wine", spec:"1.5L · NV", size:1500, tax:"按页面运费规则", stock:"有货", url:"https://cellar-door.wine/products/champagne-deutz-brut-classic-nv-magnum", date:"2026-12-18", note:"1.5L 装，非 750ml 标准瓶：只作明细，不参与主价与比价"},
   {p:"HK$298", ch:"HK Online Wine Shop", spec:"375ml · NV", size:375, tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/deutz-brut-classic-champagne-nv-1x37-5cl", date:"2026-12-18", note:"375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价"},
   {p:"HK$328", ch:"Two More Glasses", spec:"375ml · NV", size:375, tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/deutz-brut-classic-champagne-nv-1x37-5cl", date:"2026-12-18", note:"375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价"} ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"平台预售，首付款制。到手价 ¥412=服务费 ¥61+尾款约 ¥351；含运费总价约 ¥429–448（+运费 ¥17–36）。当前已下架，可关注补货。"
},
{
 id:"delta-ruinart-r-brut", group:"A", tier:"", status:"ok",
 house_en:"Ruinart", house_cn:"汝纳特",
 cuvee_en:"R de Ruinart Brut", cuvee_cn:"R 香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/delta-ruinart-r-brut.webp",
 cn:{p:0, ch:"德而塔酒窖 · 有赞预售", url:"",urlType:"channel", date:"2026-12-02", spec:"750ml",
     shipCostRange:"17-36",
     note:"2026-12-15 降级：该商品已下架，原主价 ¥485（首付款 ¥242 + 尾款约 ¥413 到手价，运费 ¥17–36）不作内地主价。原记录保留在 cn_offers",
     presale:{platform:"德而塔酒窖",mode:"deposit",currency:"CNY",payNow:242,serviceFee:72,prepayment:170,balance:413,shipCostMin:17,shipCostMax:36,arrive:"预计 2026年10-12月到港",orderRefundable:false,prepaymentRefundable:true,refundable:false,note:"预付款付尾款后原路退回；不支持整体退款；当前已下架，可能补货"}},
 hk:{p:458, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/r-de-ruinart-brut-nv-1x75cl", date:"2026-12-10", spec:"750ml", note:"原无香港报价；2026-12-10 补录"},
 cn_offers:[
   {p:"首付款 ¥242", ch:"德而塔酒窖", spec:"750ml", tax:"服务费 ¥72 + 预付款 ¥170；顺丰运费约 ¥17–36", stock:"已下架，可能补货", url:"", date:"2026-12-02", note:"尾款约 ¥413；到手价约 ¥485，含运费约 ¥502–521；预计 2026年10-12月到港"},
  {p:"¥437", ch:"亿点免税 billiondf", spec:"750ml", tax:"跨境保税，运费按平台规则", stock:"有货", url:"https://www.billiondf.com/product/755335.html?cat1_id=all", date:"2026-12-19", note:"2026-12-19 亿点免税（跨境保税）¥437；商品名「Ruinart 瑞纳特 乾型香槟 750 毫升 | Ruinart Brut Champagne 750ml ¥ 436」；跨境保税价，非内地专柜/商超零售价"}
 ],
 hk_offers:[ {p:"HK$458", ch:"HK Online Wine Shop", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/r-de-ruinart-brut-nv-1x75cl", date:"2026-12-10", note:"补 HK 空缺，2026-12-10 收录"},
  {p:"HK$458", ch:"HK Online Wine Shop", spec:"750ml · NV", tax:"按页面规则", stock:"有货", url:"", date:"2026-12-19", note:"spread_hunt 补采；商品名「R de Ruinart Brut NV (1x75cl)」，规格由标题判定"},
  {p:"HK$550", ch:"Two More Glasses", spec:"750ml · NV", tax:"按页面规则", stock:"有货", url:"", date:"2026-12-19", note:"spread_hunt 补采；商品名「R de Ruinart Brut NV (1x75cl)」，规格由标题判定"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"平台预售，首付款制。到手价 ¥485=服务费 ¥72+尾款约 ¥413；含运费总价约 ¥502–521（+运费 ¥17–36）。当前已下架，可关注补货。"
},
{
 id:"delta-perrier-jouet-blanc-de-blancs", group:"A", tier:"", status:"ok",
 house_en:"Perrier-Jouët", house_cn:"巴黎之花",
 cuvee_en:"Blanc de Blancs Brut", cuvee_cn:"白中白香槟", vintage:"NV",
 vcn:"", vhk:"",
 styleTags:["白中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/delta-perrier-jouet-blanc-de-blancs.webp",
 cn:{p:652, ch:"德而塔酒窖 · 有赞预售", url:"",urlType:"channel", date:"2026-12-02", spec:"750ml",
     shipCostRange:"17-36",
     note:"首付款 ¥326（服务费 97 + 预付 229）+ 尾款约 ¥555 → 到手 ¥652；运费 ¥17–36；库存 4",
     presale:{platform:"德而塔酒窖",mode:"deposit",currency:"CNY",payNow:326,serviceFee:97,prepayment:229,balance:555,shipCostMin:17,shipCostMax:36,arrive:"预计 2026年10-12月到港",orderRefundable:false,prepaymentRefundable:true,refundable:false,note:"预付款付尾款后原路退回；不支持整体退款；库存 4 件"}},
 hk:{p:500, m:"price.com.hk 聚合", url:"https://www.price.com.hk/product.php?p=617293", date:"2026-12-10", spec:"750ml", note:"原无香港报价；2026-12-10 补录；另有 lyndhurst HK$588"},
 cn_offers:[
   {p:"首付款 ¥326", ch:"德而塔酒窖", spec:"750ml", tax:"服务费 ¥97 + 预付款 ¥229；顺丰运费约 ¥17–36", stock:"在售，库存 4 件", url:"", date:"2026-12-02", note:"尾款约 ¥555；到手价约 ¥652，含运费约 ¥669–688；预计 2026年10-12月到港"}
 ],
 hk_offers:[ {p:"HK$558", ch:"msquarewine.com", spec:"750ml · NV 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://msquarewine.com/product/perrier-jouet-blanc-de-blancs-nv-gift-box/", date:"2026-12-16", note:"礼盒装（非单瓶，不参与主价）"},
 {p:"HK$588", ch:"Lyndhurst Wine", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/perrier-jouet-blanc-de-blancs", date:"2026-12-10", note:"补 HK 空缺，2026-12-10 收录"},
 {p:"HK$500", ch:"price.com.hk 聚合", spec:"750ml", tax:"按页面运费规则", stock:"见商户页", url:"https://www.price.com.hk/product.php?p=617293", date:"2026-12-10", note:"price.com.hk 聚合价，具体商户需在页内查看；价格 HK$500（2026-12-10）"} ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"平台预售，首付款制。到手价 ¥652=服务费 ¥97+尾款约 ¥555；含运费总价约 ¥669–688（+运费 ¥17–36）。"
},
{
 id:"delta-louis-roederer-vintage-2015", group:"A", tier:"", status:"ok",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Vintage Brut 2015", cuvee_cn:"年份香槟 2015", vintage:"2015",
 vcn:"2015", vhk:"",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/delta-louis-roederer-vintage-2015.webp",
 cn:{p:712, ch:"德而塔酒窖 · 有赞预售", url:"",urlType:"channel", date:"2026-12-02", spec:"750ml",
     shipCostRange:"17-36",
     note:"首付款 ¥356（服务费 106 + 预付 250）+ 尾款约 ¥606 → 到手 ¥712；运费 ¥17–36；库存 8",
     presale:{platform:"德而塔酒窖",mode:"deposit",currency:"CNY",payNow:356,serviceFee:106,prepayment:250,balance:606,shipCostMin:17,shipCostMax:36,arrive:"预计 2026年10-12月到港",orderRefundable:false,prepaymentRefundable:true,refundable:false,note:"预付款付尾款后原路退回；不支持整体退款；库存 8 件"}},
 hk:{p:1019, m:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-louis-roederer-coffret-vintage-2-flutes-2015-cc-cc-1.html", date:"2026-12-18", spec:"750ml · 2015（礼盒 + 2 杯）", note:"2026-12-18 补：Millesima 该年份仅 75CL 礼盒装（1 瓶 + 2 杯）HK$1,019 现货；同款 1.5L 洋装 HK$1,621 规格不同不采。内地德而塔为预售渠道，见 cn_offers"},
 cn_offers:[
   {p:"首付款 ¥356", ch:"德而塔酒窖", spec:"750ml · 2015", tax:"服务费 ¥106 + 预付款 ¥250；顺丰运费约 ¥17–36", stock:"在售，库存 8 件", url:"", date:"2026-12-02", note:"尾款约 ¥606；到手价约 ¥712，含运费约 ¥729–748；预计 2026年10-12月到港"}
 ],
 hk_offers:[
   {p:"HK$1,019", ch:"Millesima Hong Kong", spec:"750ml · 2015（礼盒 + 2 杯）", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/champagne-louis-roederer-coffret-vintage-2-flutes-2015-cc-cc-1.html", date:"2026-12-18", note:"2026-12-18 实测；无裸瓶 750ml 在售，仅 1.5L 洋装 HK$1,621"}
 ],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"},
 ws_vintages:[], /* ASTRA: WS 其他年份均价，结构 {vintage, avg, currency}，懒渲染 */
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
 notes:"平台预售，首付款制。到手价 ¥712=服务费 ¥106+尾款约 ¥606；含运费总价约 ¥729–748（+运费 ¥17–36）。年份 2015，不与其他年份合并比价。"
},
{
 id:"pjf-charles-dufour-13", group:"C", platform:"品酒坊 PJFWines", tier:"第三梯队", status:"ok",
 house_en:"Charles Dufour", house_cn:"夏尔·杜福", cuvee_en:"Bulles de Comptoir #13", cuvee_cn:"布斯德孔图尔 #13", vintage:"NV",
 vcn:"", vcnSource:"unconfirmed", vhk:"", vhkSource:"unconfirmed",
 bottleSize:750, producerType:"RM", special:"", styleTags:["小农","混酿"],
  dosageLevel:"Extra Brut", image:"images/pjf-charles-dufour-13.svg",
 cn:{p:799, ch:"品酒坊 PJFWines", spec:"750ml", tax:"全款预付，跨境直邮", stock:"有货 / 预售 7 天发货", url:"", urlType:"wechat", sourceType:"user", date:"2026-12-11",
     note:"全款预售，预售 7 天发货；微信小程序内购买，价格以平台页为准",
     presale:{platform:"品酒坊 PJFWines", mode:"full", currency:"CNY", payNow:799, serviceFee:0, prepayment:0, balance:0,
       shipCostMin:null, shipCostMax:null, shipNote:"运费以平台页为准", arrive:"预售 7 天发货",
       orderRefundable:null, prepaymentRefundable:null, refundNote:"以平台页为准",
       note:"全款预付；无首付/尾款拆分"}},
 hk:{p:0, m:"", url:"", date:"", spec:"", note:"品酒坊为内地平台，无香港报价。"},
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 cn_offers:[
   {p:"¥799", ch:"品酒坊 PJFWines", spec:"750ml", tax:"全款预付，跨境直邮", stock:"有货 / 预售 7 天发货", url:"", urlType:"wechat", sourceType:"user", date:"2026-12-11", note:"微信端预售；预售 7 天发货；价格以平台页为准"}
 ],
 hk_offers:[], mo_offers:[],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"}, ws_vintages:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"平台预售，全款预付；微信端入口，不参与两地价差比较。"
},
{
 id:"pjf-bruno-paillard-2012", group:"A", platform:"品酒坊 PJFWines", tier:"", status:"ok",
 house_en:"Bruno Paillard", house_cn:"布鲁诺·帕亚尔", cuvee_en:"Brut Millésimé", cuvee_cn:"年份特干型", vintage:"2012",
 vcn:"", vcnSource:"unconfirmed", vhk:"", vhkSource:"unconfirmed",
 bottleSize:750, producerType:"NM", special:"", styleTags:["混酿","年份"],
  dosageLevel:"Extra Brut", image:"images/pjf-bruno-paillard-2012.svg",
 cn:{p:1269, ch:"品酒坊 PJFWines", spec:"750ml", tax:"全款预付，跨境直邮", stock:"有货 / 库存 1 件", url:"", urlType:"wechat", sourceType:"user", date:"2026-12-11",
     note:"2026-12-14 复核：槟客生活馆同酒庄仅 Assemblage 2015 ¥1,180（年份不符，不作主价）；品酒坊 2012 预售 ¥1,269（12-11）无公开页",
     presale:{platform:"品酒坊 PJFWines", mode:"full", currency:"CNY", payNow:1269, serviceFee:0, prepayment:0, balance:0,
       shipCostMin:null, shipCostMax:null, shipNote:"运费以平台页为准", arrive:"预售发货，到货期以平台页为准",
       orderRefundable:null, prepaymentRefundable:null, refundNote:"以平台页为准",
       note:"全款预付；无首付/尾款拆分"}},
 hk:{p:0, m:"", url:"", date:"", spec:"", note:"品酒坊为内地平台，无香港报价。"},
 mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 cn_offers:[
   {p:"¥1,269", ch:"品酒坊 PJFWines", spec:"750ml", tax:"全款预付，跨境直邮", stock:"有货 / 库存 1 件", url:"", urlType:"wechat", sourceType:"user", date:"2026-12-11", note:"微信端预售；预售发货，到货期以平台页为准；价格以平台页为准"}
 ],
 hk_offers:[], mo_offers:[],
 ws:{avg:0, currency:"USD", volume_ml:750, date:"", source:"Wine-Searcher"}, ws_vintages:[],
 variants:{other_years:[], other_editions:[], related:[]},
 notes:"平台预售，全款预付；微信端入口，不参与两地价差比较。"
},
{
 id:"philipponnat-royale-reserve-rose", group:"A", tier:"",
 house_en:"Philipponnat", house_cn:"菲丽宝娜",
 cuvee_en:"Royale Reserve Rosé", cuvee_cn:"皇家珍藏桃红",
 vintage:"NV", vcn:"", vhk:"",
 styleTags:["桃红","混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/philipponnat-clos-des-goisses.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$2,970 可参考）"},
 hk:{p:2970, m:"The Vintage Club", url:"https://thevintageclub.hk/products/philipponnat-royale-reserve-rose-75-cl", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；同庄入门桃红"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$2,970", ch:"The Vintage Club", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/philipponnat-royale-reserve-rose-75-cl", date:"2026-12-13", note:"2026-12-13 实测；同庄入门桃红"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"philipponnat-les-cintres-2012", group:"B1", tier:"",
 house_en:"Philipponnat", house_cn:"菲丽宝娜",
 cuvee_en:"Les Cintres", cuvee_cn:"辛特园",
 vintage:"2012", vcn:"", vhk:"2012",
 styleTags:["白中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/philipponnat-clos-des-goisses.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$4,400 可参考）"},
 hk:{p:4400, m:"The Vintage Club", url:"https://thevintageclub.hk/products/champagne-philipponnat-les-cintres-2012", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；Clos des Goisses 内单一地块"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$4,400", ch:"The Vintage Club", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/champagne-philipponnat-les-cintres-2012", date:"2026-12-13", note:"2026-12-13 实测；Clos des Goisses 内单一地块"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"roger-coulon-vindemia", group:"C", tier:"第三梯队",
 house_en:"Roger Coulon", house_cn:"罗杰古龙",
 cuvee_en:"Vindemia Zero Dosage 1er Cru", cuvee_cn:"维德米亚零补糖",
 vintage:"NV", vcn:"", vhk:"",
 styleTags:["混酿","零补糖"],
  dosageLevel:"Dosage Zéro", producerType:"RM", bottleSize:750, special:"",
 image:"images/roger-coulon-heri-hodie.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$2,394 可参考）"},
 hk:{p:2394, m:"The Vintage Club", url:"https://thevintageclub.hk/products/roger-coulon-vindemia-zero-dosage-1er-cru-nv", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；同庄顶级零补糖"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$2,394", ch:"The Vintage Club", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/roger-coulon-vindemia-zero-dosage-1er-cru-nv", date:"2026-12-13", note:"2026-12-13 实测；同庄顶级零补糖"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"roger-coulon-les-hauts-partas", group:"C", tier:"第三梯队",
 house_en:"Roger Coulon", house_cn:"罗杰古龙",
 cuvee_en:"Les Hauts Partas Grand Cru Blanc de Blancs", cuvee_cn:"上帕尔塔特级园白中白",
 vintage:"2018", vcn:"", vhk:"2018",
 styleTags:["白中白"],
  dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/roger-coulon-heri-hodie.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$5,187 可参考）"},
 hk:{p:5187, m:"The Vintage Club", url:"https://thevintageclub.hk/products/roger-coulon-les-hauts-partas-grand-cru-blanc-de-blancs-2018", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；特级园单一地块"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$5,187", ch:"The Vintage Club", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/roger-coulon-les-hauts-partas-grand-cru-blanc-de-blancs-2018", date:"2026-12-13", note:"2026-12-13 实测；特级园单一地块"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"deutz-hommage-william-deutz-2015", group:"B2", tier:"",
 house_en:"Deutz", house_cn:"蒂姿",
 cuvee_en:"Hommage à William Deutz", cuvee_cn:"致敬威廉·蒂姿",
 vintage:"2015", vcn:"", vhk:"2015",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/delta-deutz-brut-classic.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,415 可参考）"},
 hk:{p:1415, m:"Cellar Door Wine", url:"https://cellar-door.wine/products/champagne-deutz-cuvee-hommage-a-william-deutz-pinot-noir-cote-glaciere-brut-2015", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；同庄顶级款"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$1,415", ch:"Cellar Door Wine", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://cellar-door.wine/products/champagne-deutz-cuvee-hommage-a-william-deutz-pinot-noir-cote-glaciere-brut-2015", date:"2026-12-13", note:"2026-12-13 实测；同庄顶级款"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"deutz-amour-de-deutz-2013", group:"B2", tier:"",
 house_en:"Deutz", house_cn:"蒂姿",
 cuvee_en:"Amour de Deutz Blanc de Blancs", cuvee_cn:"蒂姿之爱白中白",
 vintage:"2013", vcn:"", vhk:"2013",
 styleTags:["白中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/delta-deutz-brut-classic.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,920 可参考）"},
 hk:{p:1920, m:"Cellar Door Wine", url:"https://cellar-door.wine/search?q=Amour+de+Deutz", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；同庄白中白年份款"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$1,920", ch:"Cellar Door Wine", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://cellar-door.wine/search?q=Amour+de+Deutz", date:"2026-12-13", note:"2026-12-13 实测；同庄白中白年份款"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"philipponnat-reserve-perpetuelle", group:"B2",
 house_en:"Philipponnat", house_cn:"菲丽宝娜",
 cuvee_en:"Reserve Perpetuelle Brut", cuvee_cn:"永恒珍藏特干型",
 vintage:"NV", vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Extra Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/philipponnat-clos-des-goisses.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$450 可参考）"},
 hk:{p:450, m:"The Vintage Club", url:"https://thevintageclub.hk/products/philipponnat-reserve-perpetuelle-brut", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；同庄入门款"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$450", ch:"The Vintage Club", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://thevintageclub.hk/products/philipponnat-reserve-perpetuelle-brut", date:"2026-12-13", note:"2026-12-13 实测；同庄入门款"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"philipponnat-mareuil-sur-ay-2014", group:"A",
 house_en:"Philipponnat", house_cn:"菲丽宝娜",
 cuvee_en:"Mareuil-sur-Ay 1er Cru Extra Brut", cuvee_cn:"马勒伊一级园特干型",
 vintage:"2014", vcn:"", vhk:"2014",
 styleTags:["混酿"],
  dosageLevel:"Extra Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/philipponnat-clos-des-goisses.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,370 可参考）"},
 hk:{p:1370, m:"Lyndhurst Wine", url:"https://lyndhurstwine.com/products/philipponnat-mareuil-sur-ay-1er-cru-extra-brut-2014", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；一级园年份款"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$1,370", ch:"Lyndhurst Wine", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://lyndhurstwine.com/products/philipponnat-mareuil-sur-ay-1er-cru-extra-brut-2014", date:"2026-12-13", note:"2026-12-13 实测；一级园年份款"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"bollinger-pn-ayc21", group:"A",
 house_en:"Bollinger", house_cn:"堡林爵",
 cuvee_en:"PN AYC 21", cuvee_cn:"PN 系列 AYC21",
 vintage:"NV", vcn:"", vhk:"",
 styleTags:["黑中白"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/bollinger-special-cuvee.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$1,200 可参考）"},
 hk:{p:1200, m:"Jebsen Wines & Spirits 捷成", url:"https://jebsenwinesandspirits.com/products/bollinger-pn-ayc21", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；100% Pinot Noir 单一地块系列"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$1,200", ch:"Jebsen Wines & Spirits 捷成", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://jebsenwinesandspirits.com/products/bollinger-pn-ayc21", date:"2026-12-13", note:"2026-12-13 实测；100% Pinot Noir 单一地块系列"}
 ],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"bollinger-lga-rose-2014", group:"A",
 house_en:"Bollinger", house_cn:"堡林爵",
 cuvee_en:"La Grande Année Rosé", cuvee_cn:"伟大年份桃红",
 vintage:"2014", vcn:"", vhk:"2014",
 styleTags:["桃红"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/bollinger-special-cuvee.webp", status:"ok",
 cn:{p:1495, ch:"亿点免税 billiondf", url:"https://www.billiondf.com/product/1336358.html?cat1_id=all", urlType:"product", date:"2026-12-19", spec:"750ml", note:"2026-12-19 亿点免税（跨境保税）¥1495；商品名「Bollinger 堡林爵 年份桃红香槟2014年 12.5%/750ml ¥ 1495 1495」；跨境保税价，非内地专柜/商超零售价"},
 hk:{p:1485, m:"Jebsen Wines & Spirits 捷成", url:"https://jebsenwinesandspirits.com/products/bollinger-la-grande-annee-rose-2014", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；LGA 桃红版"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$1,485", ch:"Jebsen Wines & Spirits 捷成", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://jebsenwinesandspirits.com/products/bollinger-la-grande-annee-rose-2014", date:"2026-12-13", note:"2026-12-13 实测；LGA 桃红版"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"louis-roederer-bdb-2016", group:"A",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Brut Blanc de Blancs", cuvee_cn:"白中白特干型",
 vintage:"2016", vcn:"", vhk:"2016",
 styleTags:["白中白"],
  dosageLevel:"Extra Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-collection-242.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$980 可参考）"},
 hk:{p:980, m:"Two More Glasses", url:"https://twomoreglasses.com/products/champagne-louis-roederer-brut-blanc-de-blancs-2016-1x75cl", date:"2026-12-13", spec:"750ml", note:"2026-12-13 实测；白中白年份款"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$980", ch:"Two More Glasses", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/champagne-louis-roederer-brut-blanc-de-blancs-2016-1x75cl", date:"2026-12-13", note:"2026-12-13 实测；白中白年份款"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"moet-ice-imperial", group:"A",
 house_en:"Moët & Chandon", house_cn:"酩悦",
 cuvee_en:"Ice Impérial", cuvee_cn:"冰镇帝国",
 vintage:"NV", vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Demi-Sec", producerType:"NM", bottleSize:750, special:"",
 image:"images/moet-imperial.webp", status:"ok",
 cn:{p:416, ch:"亿点免税 billiondf", url:"https://www.billiondf.com/product/949252.html?cat1_id=all", urlType:"product", date:"2026-12-19", spec:"750ml", note:"2026-12-19 亿点免税（跨境保税）¥416；商品名「酩悦Ice香槟 0.75L ¥ 415.56 415.56」；跨境保税价，非内地专柜/商超零售价"},
 hk:{p:317, m:"Open Bottle", url:"https://openbottle.com.hk/products/moet-chandon-ice-imperial-nv", date:"2026-12-29", spec:"750ml", note:"2026-12-13 实测；加冰饮用法"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$318", ch:"Open Bottle", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://openbottle.com.hk/products/moet-chandon-ice-imperial-nv", date:"2026-12-13", note:"2026-12-13 实测；加冰饮用法"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"moet-grand-vintage-2012", group:"A",
 house_en:"Moët & Chandon", house_cn:"酩悦",
 cuvee_en:"Grand Vintage", cuvee_cn:"年份香槟",
 vintage:"2012", vcn:"", vhk:"2012",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/moet-imperial.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-13", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$479 可参考）"},
 hk:{p:477, m:"Open Bottle", url:"https://openbottle.com.hk/products/moet-chandon-grand-vintage-2012", date:"2026-12-31", spec:"750ml", note:"2026-12-13 实测；年份款"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-13", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$479", ch:"Open Bottle", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://openbottle.com.hk/products/moet-chandon-grand-vintage-2012", date:"2026-12-13", note:"2026-12-13 实测；年份款"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"louis-roederer-cristal-2016", group:"B2",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Cristal 2016", cuvee_cn:"水晶香槟 2016",
 vintage:"2016", vcn:"2016", vhk:"2016",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-cristal.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$2,250 可参考）"},
 hk:{p:2250, m:"bidvino.com", url:"https://bidvino.com/products/louis-roederer-cristal-brut-vintage-2017", date:"2026-12-23", spec:"750ml", note:"2026-12-23 实测；裸瓶无盒（标题与 SKU=2016，URL slug 为 2017，以标题/SKU 为准）"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$2,250", ch:"bidvino.com", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://bidvino.com/products/louis-roederer-cristal-brut-vintage-2017", date:"2026-12-23", note:"2026-12-23 实测；裸瓶无盒（标题与 SKU=2016，URL slug 为 2017，以标题/SKU 为准）"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"louis-roederer-bdb-2019", group:"A",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Brut Blanc de Blancs", cuvee_cn:"白中白特干型",
 vintage:"2019", vcn:"", vhk:"2019",
 styleTags:["白中白"],
  dosageLevel:"Extra Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-collection-242.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$890 可参考）"},
 hk:{p:890, m:"bidvino.com", url:"https://bidvino.com/products/louis-roederer-brut-blanc-de-blancs-2019", date:"2026-12-23", spec:"750ml", note:"2026-12-23 实测；白中白年份款"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$890", ch:"bidvino.com", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://bidvino.com/products/louis-roederer-brut-blanc-de-blancs-2019", date:"2026-12-23", note:"2026-12-23 实测；白中白年份款"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"louis-roederer-vintage-2018", group:"A",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Vintage Brut 2018", cuvee_cn:"年份香槟 2018",
 vintage:"2018", vcn:"2018", vhk:"",
 styleTags:["混酿","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/delta-louis-roederer-vintage-2015.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$798 可参考）"},
 hk:{p:798, m:"bidvino.com", url:"https://bidvino.com/products/louis-roederer-brut-vintage-2018", date:"2026-12-23", spec:"750ml", note:"2026-12-23 实测；裸瓶无盒"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$798", ch:"bidvino.com", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://bidvino.com/products/louis-roederer-brut-vintage-2018", date:"2026-12-23", note:"2026-12-23 实测；裸瓶无盒"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"louis-roederer-rose-2017", group:"A",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Brut Rosé 2017", cuvee_cn:"桃红香槟 2017",
 vintage:"2017", vcn:"2017", vhk:"",
 styleTags:["桃红","年份"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/placeholder.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$740 可参考）"},
 hk:{p:740, m:"bidvino.com", url:"https://bidvino.com/products/louis-roederer-champagne-brut-rose-2017", date:"2026-12-23", spec:"750ml", note:"2026-12-23 实测；裸瓶无盒"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$740", ch:"bidvino.com", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://bidvino.com/products/louis-roederer-champagne-brut-rose-2017", date:"2026-12-23", note:"2026-12-23 实测；裸瓶无盒"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"louis-roederer-carte-blanche-245", group:"A",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Carte Blanche Collection 245", cuvee_cn:"白标半干 245",
 vintage:"NV（基年 2020）", vcn:"", vhk:"",
 styleTags:["半干"],
  dosageLevel:"Demi-Sec", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-collection-242.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"无正规零售渠道 · 内地需代购或香港购买（港价 HK$549 可参考）"},
 hk:{p:549, m:"bidvino.com", url:"https://bidvino.com/products/louis-roederer-carte-blanche-collection-245", date:"2026-12-23", spec:"750ml", note:"2026-12-23 实测；Demi-Sec 半干型，Collection 245 基年 2020"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$549", ch:"bidvino.com", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://bidvino.com/products/louis-roederer-carte-blanche-collection-245", date:"2026-12-23", note:"2026-12-23 实测；Demi-Sec 半干型，Collection 245 基年 2020"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"louis-roederer-collection-246", group:"A",
 house_en:"Louis Roederer", house_cn:"路易王妃",
 cuvee_en:"Collection 246", cuvee_cn:"珍藏系列 246",
 vintage:"NV（基年 2021）", vcn:"", vhk:"",
 styleTags:["混酿"],
  dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/louis-roederer-collection-242.webp", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"无正规渠道 · 内地需代购或香港购买（港价 HK$529 可参考）"},
 hk:{p:529, m:"bidvino.com", url:"https://bidvino.com/products/louis-roederer-collection-246-naked-no-box", date:"2026-12-23", spec:"750ml", note:"2026-12-23 实测；裸瓶无盒"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售"}],
 hk_offers:[{p:"HK$529", ch:"bidvino.com", spec:"750ml", tax:"按页面运费规则", stock:"有货", url:"https://bidvino.com/products/louis-roederer-collection-246-naked-no-box", date:"2026-12-23", note:"2026-12-23 实测；裸瓶无盒"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"duval-leroy-femme-de-champagne-2002", group:"B2",
 house_en:"Duval-Leroy", house_cn:"杜洛儿",
 cuvee_en:"Femme de Champagne 2002", cuvee_cn:"香妃 2002",
 vintage:"2002", vcn:"2002", vhk:"2002",
 styleTags:["混酿", "年份"],
 dosageLevel:"Dosage Zéro", producerType:"NM", bottleSize:750, special:"",
 image:"images/placeholder.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"内地无正规渠道 · 香港 HK$2,308 可参考"},
 hk:{p:2308, m:"Millesima Hong Kong", url:"https://www.millesima.com.hk/champagne-duval-leroy-femme-de-champagne-grand-cru-2002.html", date:"2026-12-23", spec:"750ml · 2002", note:"2026-12-23 实测现货；Grand Cru Brut Nature，酒泥陈年 20 年；RP 92 / DE 96 / JS 94"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售深链"}],
 hk_offers:[{p:"HK$2,308", ch:"Millesima Hong Kong", spec:"750ml · 2002", tax:"按页面运费规则", stock:"有货", url:"https://www.millesima.com.hk/champagne-duval-leroy-femme-de-champagne-grand-cru-2002.html", date:"2026-12-23", note:"直达商品页 In-Stock；Brut Nature 0 补糖"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"henri-giraud-mv20", group:"A",
 house_en:"Henri Giraud", house_cn:"亨利·吉罗",
 cuvee_en:"MV20", cuvee_cn:"MV20（基年 2020）",
 vintage:"NV（基年 2020）", vcn:"", vhk:"",
 styleTags:["混酿", "特级园"],
 dosageLevel:"Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/placeholder.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"内地无正规渠道 · 香港 HK$1,578 可参考"},
 hk:{p:1578, m:"HK Online Wine Shop", url:"https://hkonlinewineshop.com/products/henri-giraud-mv20-1x75cl", date:"2026-12-23", spec:"750ml · NV", note:"2026-12-23 实测；Aÿ 特级村；另有 Two More Glasses 礼盒 HK$1,650、酒庄亚洲站 HK$2,000"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售深链"}],
 hk_offers:[{p:"HK$1,578", ch:"HK Online Wine Shop", spec:"750ml · NV", tax:"按页面运费规则", stock:"有货", url:"https://hkonlinewineshop.com/products/henri-giraud-mv20-1x75cl", date:"2026-12-23", note:"裸瓶"},
   {p:"HK$1,650", ch:"Two More Glasses", spec:"750ml · 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://twomoreglasses.com/products/henri-giraud-mv20-with-giftbox-1x75cl", date:"2026-12-23", note:"礼盒装"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"augustin-cuvee-gaia", group:"C", tier:"第二梯队",
 house_en:"Augustin", house_cn:"奥古斯丁",
 cuvee_en:"Cuvée Gaïa", cuvee_cn:"大地女神桃红",
 vintage:"NV", vcn:"", vhk:"",
 styleTags:["桃红", "零补糖", "老藤"],
 dosageLevel:"Dosage Zéro", producerType:"RM", bottleSize:750, special:"",
 image:"images/placeholder.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"内地淘宝第三方 ¥1,988 起，非直达商品页，不作主价"},
 hk:{p:0, m:"", url:"", date:"2026-12-23", spec:"", note:"香港零挂单（2026-12-23 实测 18 站无货）；台湾/内地有零星配额"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售深链"}],
 hk_offers:[],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"agrapart-avizoise-2019", group:"C", tier:"第一梯队",
 house_en:"Agrapart", house_cn:"阿格帕特",
 cuvee_en:"Avizoise Blanc de Blancs 2019", cuvee_cn:"阿维佐伊白中白 2019",
 vintage:"2019", vcn:"2019", vhk:"",
 styleTags:["白中白", "特级园", "单一园"],
 dosageLevel:"Extra Brut", producerType:"RM", bottleSize:750, special:"",
 image:"images/placeholder.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-23", spec:"", note:"内地有赞 PJF WINES 有 2018，未见 2019；不作主价"},
 hk:{p:0, m:"", url:"", date:"2026-12-23", spec:"", note:"香港零挂单（2026-12-23 实测）；台湾 iCheers NT$6,800（约 HK$1,650）、法国 finestwine €152.5/瓶（6 瓶箱）"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-23", note:"内地无一手零售深链"}],
 hk_offers:[],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
},
{
 id:"jacquesson-ay-vauzelle-terme-2008", group:"B1",
 house_en:"Jacquesson", house_cn:"雅克松",
 cuvee_en:"Aÿ Vauzelle Terme Extra Brut 2008", cuvee_cn:"阿依·瓦泽尔园特干 2008",
 vintage:"2008", vcn:"2008", vhk:"2008",
 styleTags:["黑中白", "特级园", "单一园", "年份"],
 dosageLevel:"Extra Brut", producerType:"NM", bottleSize:750, special:"",
 image:"images/placeholder.svg", status:"ok",
 cn:{p:0, ch:"", url:"", date:"2026-12-29", spec:"", note:"内地无一手零售渠道；酒易/团购页标价不作主价"},
 hk:{p:1688, m:"Kerry Wines", url:"https://www.kerrywines.com/w4k471cf8ca8.html", date:"2026-12-29", spec:"750ml · 2008", note:"直达商品页（W4K471CF8CA8，In stock，AG 96）；Aÿ 特级村 0.30ha 单一园黑中白；该站 Cloudflare 拦截自动抓取，价与库存经搜索索引商品页摘要核实，建议人工复核"},
 cn_offers:[{p:"未查到", ch:"—", spec:"750ml", tax:"—", stock:"—", url:"", date:"2026-12-29", note:"内地无一手零售深链"}],
 hk_offers:[{p:"HK$1,688", ch:"Kerry Wines", spec:"750ml · 2008", tax:"按页面运费规则", stock:"有货", url:"https://www.kerrywines.com/w4k471cf8ca8.html", date:"2026-12-29", note:"直达商品页；Product Code W4K471CF8CA8；AG 96"}],
 variants:{other_years:[], other_editions:[]}, mo:{p:0, currency:"MOP", m:"", url:"", date:"", spec:"", note:"未查到"},
 mo_offers:[],
}
];

/* EDIT_LOG：历史编辑备注留档（必修3 从展示字段迁出，不参与渲染） */
const EDIT_LOG = [{"id":"pjf-charles-dufour-13","edit":"2026-12-11 新增"},{"id":"pjf-bruno-paillard-2012","edit":"2026-12-11 新增"},{"id":"krug-clos-dambonnay","edit":"2026-12-11 新增"},{"id":"jacques-selosse","edit":"2026-12-11 主价 12690→11850 (VGC)"},{"id":"egly-ouriet-les-crayeres","edit":"2026-12-11 新增"},{"id":"philipponnat-clos-des-goisses","edit":"2026-12-11 新增"},{"id":"salon-le-mesnil","edit":"2026-12-11 salon-le-mesnil 主价改 2013 7440"},{"id":"bollinger-special-cuvee","edit":"2026-12-09 聚合页去重"},{"id":"bollinger-special-cuvee","edit":"2026-12-10 bollinger-special-cuvee"},{"id":"dom-perignon-vintage","edit":"2026-12-09 价格更新 — 京东券后到手价"},{"id":"dom-perignon-vintage","edit":"2026-12-09 聚合页去重"},{"id":"veuve-clicquot-yellow-label","edit":"2026-12-09 价格更新 — 京东券后到手价"},{"id":"moet-imperial","edit":"2026-12-09 价格更新 — 京东平台补贴价"},{"id":"taittinger-brut-reserve","edit":"2026-12-09 价格更新 — 京东搜索卡价"},{"id":"laurent-perrier-la-cuvee","edit":"2026-12-09 价格更新 — 京东搜索卡价"},{"id":"laurent-perrier-la-cuvee","edit":"2026-12-09 价格更新 — 达阈值 HK offer"},{"id":"laurent-perrier-la-cuvee","edit":"2026-12-10 laurent-perrier-la-cuvee"},{"id":"lanson-black-label","edit":"2026-12-09 价格更新 — 京东单支价，整箱放 note"},{"id":"lanson-black-label","edit":"2026-12-09 价格更新 — 补 HK 空缺"},{"id":"lanson-black-label","edit":"2026-12-10 lanson-black-label"},{"id":"charles-heidsieck-brut-reserve","edit":"2026-12-09 价格更新 — 京东搜索卡价"},{"id":"louis-roederer-cristal","edit":"2026-12-10 louis-roederer-cristal"},{"id":"krug-vintage","edit":"2026-12-09 价格更新 — 补 CN 空缺，京东搜索卡到手价"},{"id":"krug-vintage","edit":"2026-12-09 价格更新 — 补 CN 空缺 offer"},{"id":"bollinger-rd","edit":"2026-12-09 价格更新 — 补 CN 空缺，京东搜索卡新人价"},{"id":"bollinger-rd","edit":"2026-12-09 价格更新 — 补 CN 空缺 offer"},{"id":"dom-perignon-p2","edit":"2026-12-09 价格更新 — 补 HK 空缺"},{"id":"perrier-jouet-belle-epoque","edit":"2026-12-10 perrier-jouet-belle-epoque"},{"id":"charles-heidsieck-blanc-des-millenaires","edit":"2026-12-09 价格更新 — 补充 offer（2007≠基线2004）"},{"id":"charles-heidsieck-blanc-des-millenaires","edit":"2026-12-09 价格更新 — 补充 offer（2017≠基线2004）"},{"id":"jacques-selosse-initial","edit":"2026-12-11 Initial VGC 备选"},{"id":"delta-perrier-jouet-blanc-de-blancs","edit":"2026-12-10 delta-perrier-jouet-blanc-de-blancs price.com.hk"},{"id":"krug-rose","edit":"2026-12-12 新增（Maison One 29ème HK$2,675 无货，仅占位）"},{"id":"veuve-clicquot-vintage","edit":"2026-12-12 新增（Maison One 2015 HK$560 有货）"},{"id":"veuve-clicquot-vintage-rose","edit":"2026-12-12 新增（Maison One 2015 HK$605 有货）"},{"id":"veuve-clicquot-la-grande-dame-rose","edit":"2026-12-12 新增（Maison One 2012 HK$2,005 / 2006 HK$1,920）"},{"id":"taittinger-brut-reserve","edit":"2026-12-13 P0 复核旧价 325→325"},{"id":"veuve-clicquot-la-grande-dame","edit":"2026-12-13 P0 复核旧价 1550→1550"},{"id":"egly-ouriet-les-premices","edit":"2026-12-13 P0 复核旧价 530→530"},{"id":"roger-coulon-heri-hodie","edit":"2026-12-13 P0 复核旧价 450→450"},{"id":"perrier-jouet-grand-brut","edit":"2026-12-13 P0 复核旧价 280→318"},{"id":"veuve-clicquot-yellow-label","edit":"2026-12-13 P0 复核旧价 285→284"},{"id":"moet-imperial","edit":"2026-12-13 P0 复核旧价 268→295"},{"id":"charles-heidsieck-brut-reserve","edit":"2026-12-13 P0 复核旧价 314→348"},{"id":"laurent-perrier-grand-siecle","edit":"2026-12-13 P0 复核旧价 1440→1440"},{"id":"krug-rose","edit":"2026-12-13 P1 补内地价（百度商品频道，淘宝第三方未核验）"},{"id":"taittinger-comtes-de-champagne","edit":"2026-12-13 P1 补内地价（百度商品频道，淘宝第三方未核验）"},{"id":"bollinger-rd","edit":"2026-12-13 复核：价格未变，渠道已售罄（OutOfStock）"},{"id":"lanson-noble-cuvee","edit":"2026-12-13 复核：价格未变，渠道已售罄（OutOfStock）"},{"id":"savart-louverture","edit":"2026-12-13 复核：价格未变，渠道已售罄（OutOfStock）"},{"id":"bollinger-la-grande-annee","edit":"2026-12-13 换渠道 1190→1330（hkairportshop 验证码→Lyndhurst）"},{"id":"charles-heidsieck-blanc-des-millenaires","edit":"2026-12-13 补 2014/2017 offers（主价 2004 未复核）"},{"id":"charles-heidsieck-blanc-des-millenaires","edit":"2026-12-13 标注该年份市面无货"},{"id":"jacques-selosse-initial","edit":"2026-12-13 标注该年份市面无货"},{"id":"cedric-bouchard-roses-de-jeanne","edit":"2026-12-13 标注该年份市面无货"},{"id":"lanson-noble-cuvee","edit":"2026-12-13 variants 补 3 个年份（suggest 抓取+人工核对）"},{"id":"perrier-jouet-belle-epoque","edit":"2026-12-13 variants 补 3 个年份（suggest 抓取+人工核对）"},{"id":"laurent-perrier-grand-siecle","edit":"2026-12-13 variants 补 N°26 批次（从现有 offers 生成）"},{"id":"louis-roederer-collection-242","edit":"2026-12-13 variants 补 Collection 245/246（750ml 已核验；247 半瓶/244 Magnum 排除）"},{"id":"krug-vintage-2004","edit":"2026-12-13 新增（7站实测 HK$3,180，拆独立卡）"},{"id":"krug-vintage-2006","edit":"2026-12-13 新增（7站实测 HK$2,650，拆独立卡）"},{"id":"dom-perignon-vintage-2018","edit":"2026-12-13 新增（从 dom-perignon-vintage 拆出 2018）"},{"id":"dom-perignon-vintage-2015","edit":"2026-12-13 新增（从 dom-perignon-vintage 拆出 2015）"},{"id":"salon-le-mesnil-2015","edit":"2026-12-13 新增（从 salon-le-mesnil 拆出 2015）"},{"id":"salon-le-mesnil-1959","edit":"2026-12-13 新增（从 salon-le-mesnil 拆出 1959）"},{"id":"salon-le-mesnil-1971","edit":"2026-12-13 新增（从 salon-le-mesnil 拆出 1971）"},{"id":"krug-clos-du-mesnil-2009","edit":"2026-12-13 新增（从 krug-clos-du-mesnil 拆出 2009）"},{"id":"krug-clos-du-mesnil-2003","edit":"2026-12-13 新增（从 krug-clos-du-mesnil 拆出 2003）"},{"id":"krug-clos-du-mesnil-2002","edit":"2026-12-13 新增（从 krug-clos-du-mesnil 拆出 2002）"},{"id":"krug-clos-du-mesnil-1996","edit":"2026-12-13 新增（从 krug-clos-du-mesnil 拆出 1996）"},{"id":"krug-clos-du-mesnil-1989","edit":"2026-12-13 新增（从 krug-clos-du-mesnil 拆出 1989）"},{"id":"louis-roederer-cristal-2005","edit":"2026-12-13 新增（从 louis-roederer-cristal 拆出 2005）"},{"id":"louis-roederer-cristal-2006","edit":"2026-12-13 新增（从 louis-roederer-cristal 拆出 2006）"},{"id":"louis-roederer-cristal-2009","edit":"2026-12-13 新增（从 louis-roederer-cristal 拆出 2009）"},{"id":"louis-roederer-cristal-2012","edit":"2026-12-13 新增（从 louis-roederer-cristal 拆出 2012）"},{"id":"louis-roederer-cristal-2013","edit":"2026-12-13 新增（从 louis-roederer-cristal 拆出 2013）"},{"id":"louis-roederer-cristal-2014","edit":"2026-12-13 新增（从 louis-roederer-cristal 拆出 2014）"},{"id":"dom-perignon-p2-1999","edit":"2026-12-13 新增（从 dom-perignon-p2 拆出 1999）"},{"id":"dom-perignon-p2-2000","edit":"2026-12-13 新增（从 dom-perignon-p2 拆出 2000）"},{"id":"dom-perignon-p2-2003","edit":"2026-12-13 新增（从 dom-perignon-p2 拆出 2003）"},{"id":"krug-grande-cuvee","edit":"2026-12-13 补 162/165/172 版本；164 改 6200（原 1100 已售罄）；174 换 lyndhurst 1450"},{"id":"perrier-jouet-grand-brut","edit":"2026-12-13 新增 Open Bottle 渠道 HK$295"},{"id":"moet-imperial","edit":"2026-12-13 新增 Open Bottle 渠道 HK$253"},{"id":"philipponnat-clos-des-goisses","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"},{"id":"dom-perignon-vintage-2018","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"},{"id":"louis-roederer-cristal-2014","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"},{"id":"louis-roederer-cristal-2013","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"},{"id":"bollinger-la-grande-annee","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"},{"id":"veuve-clicquot-vintage","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"},{"id":"veuve-clicquot-vintage-rose","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"},{"id":"veuve-clicquot-la-grande-dame","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"},{"id":"laurent-perrier-grand-siecle","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"}
,{"id":"philipponnat-royale-reserve-rose","edit":"2026-12-13 新增（新站采集，见 6 站扩采集）"},{"id":"philipponnat-les-cintres-2012","edit":"2026-12-13 新增（新站采集，见 6 站扩采集）"},{"id":"roger-coulon-vindemia","edit":"2026-12-13 新增（新站采集，见 6 站扩采集）"},{"id":"roger-coulon-les-hauts-partas","edit":"2026-12-13 新增（新站采集，见 6 站扩采集）"},{"id":"deutz-hommage-william-deutz-2015","edit":"2026-12-13 新增（新站采集，见 6 站扩采集）"},{"id":"deutz-amour-de-deutz-2013","edit":"2026-12-13 新增（新站采集，见 6 站扩采集）"},{"id":"philipponnat-reserve-perpetuelle","edit":"2026-12-13 新增（新站采集，已有酒庄新款）"},{"id":"philipponnat-mareuil-sur-ay-2014","edit":"2026-12-13 新增（新站采集，已有酒庄新款）"},{"id":"bollinger-pn-ayc21","edit":"2026-12-13 新增（新站采集，已有酒庄新款）"},{"id":"bollinger-lga-rose-2014","edit":"2026-12-13 新增（新站采集，已有酒庄新款）"},{"id":"louis-roederer-bdb-2016","edit":"2026-12-13 新增（新站采集，已有酒庄新款）"},{"id":"moet-ice-imperial","edit":"2026-12-13 新增（新站采集，已有酒庄新款）"},{"id":"moet-grand-vintage-2012","edit":"2026-12-13 新增（新站采集，已有酒庄新款）"},{"id":"egly-ouriet-les-vignes-de-bisseuil","edit":"2026-12-14 新增（thevintageclub 整箱 6×75cl HK$3,900 折单瓶 HK$650，售罄；京东全站无）"},{"id":"egly-ouriet-les-vignes-de-vrigny","edit":"2026-12-14 新增（ginsbergchan 单瓶 HK$690 售罄 / thevintageclub 整箱 HK$3,600 折 600；京东全站无）"},{"id":"lanson-black-label","edit":"2026-12-14 note 精简 230→89 字（历次编辑历史归 EDIT_LOG，note 只留当前状态）"},{"id":"jacques-selosse-initial","edit":"2026-12-14 note 精简 176→56 字（9 站名合并）"},{"id":"*batch-note-slim","edit":"2026-12-14 批量精简 10 条超长 note（dp-vintage/lp-cuvee/lanson/lr-cristal/ch-blanc/delta×4），全部 ≤90 字"},{"id":"*dosage-level","edit":"2026-12-14 新增 dosageLevel 字段 86/86 覆盖（自动推导 29 + 酒庄默认 56 + 特例 1：酩悦Ice=Demi-Sec）"},{"id":"egly-ouriet-brut-grand-cru","edit":"2026-12-18 新增（ginsbergchan HK$850 现货 / kingswine 950 现货；thevintageclub 750 售罄）"},{"id":"egly-ouriet-brut-millesime-2016","edit":"2026-12-18 新增（ginsbergchan HK$3,050 现货，全渠道唯一 2016）"},{"id":"egly-ouriet-brut-millesime-2014","edit":"2026-12-18 新增（ginsbergchan HK$4,100 / thevintageclub 4,880，均现货）"},{"id":"egly-ouriet-vp","edit":"2026-12-18 新增（750ml 全渠道售罄，仅 1.5L Magnum HK$2,700 有货，大瓶不作主价）"},{"id":"egly-ouriet-brut-rose","edit":"2026-12-18 新增（香港 15 站 + price.com.hk 均无在售，占位卡，有货即补）"},{"id":"egly-ouriet-les-bussets","edit":"2026-12-18 新增（2026 年首发第一款白中白，香港未进，占位卡）"},{"id":"jacques-selosse-vo","edit":"2026-12-18 新增（V.O.；ginsbergchan 7 条挂单 1,900–4,500 全售罄，待补采）"},{"id":"jacques-selosse-substance","edit":"2026-12-18 新增（Substance 索雷拉；10 条挂单 2,250–6,100 全售罄，待补采）"},{"id":"jacques-selosse-rose","edit":"2026-12-18 新增（Burgundy Cave HK$6,380 现货，Disg. 2014）"},{"id":"jacques-selosse-sous-le-mont","edit":"2026-12-18 新增（Sous le Mont 单一园；4 条挂单全售罄，待补采）"},{"id":"jacques-selosse-les-chantereines","edit":"2026-12-18 新增（Lieux-Dits：Avize GC BdB，香港无挂单，待补采）"},{"id":"jacques-selosse-les-carelles","edit":"2026-12-18 新增（Lieux-Dits：Le Mesnil GC BdB，香港无挂单，待补采）"},{"id":"jacques-selosse-chemin-de-chalons","edit":"2026-12-18 新增（Lieux-Dits：Oger GC BdB，香港无挂单，待补采）"},{"id":"jacques-selosse-la-cote-faron","edit":"2026-12-18 新增（Lieux-Dits：Ay GC BdN，香港无挂单，待补采）"},{"id":"jacques-selosse-le-bout-du-clos","edit":"2026-12-18 新增（Lieux-Dits：Ambonnay GC BdN，香港无挂单，待补采）"},{"id":"larmandier-bernier-longitude","edit":"2026-12-18 新增（Altaya HK$538 现货，5 家 538–590 均在售）"},{"id":"larmandier-bernier-terre-de-vertus","edit":"2026-12-18 新增（Lyndhurst 2017 HK$830；另 2009 / 2015 Magnum）"},{"id":"larmandier-bernier-les-chemins-davize","edit":"2026-12-18 新增（Altaya 2016 HK$1,290；另 3 家 1,380）"},{"id":"larmandier-bernier-vieille-vigne-du-levant","edit":"2026-12-18 新增（Lyndhurst 2014 HK$1,210；TVC 2015 1,300）"},{"id":"larmandier-bernier-rose-de-saignee","edit":"2026-12-18 新增（TVC HK$790 / Lyndhurst 830）"},{"id":"larmandier-bernier-special-club","edit":"2026-12-18 新增（香港无挂单，待补采）"},{"id":"larmandier-bernier-latitude","edit":"2026-12-18 主价 595→470（Lyndhurst 实测）；1.5L 3,391.5→1,190（原为 3 支箱装价）"},{"id":"louis-roederer-cristal-2016","edit":"2026-12-23 新增（bidvino 裸瓶 HK$2,250）"},{"id":"louis-roederer-bdb-2019","edit":"2026-12-23 新增（bidvino HK$890）"},{"id":"louis-roederer-vintage-2018","edit":"2026-12-23 新增（bidvino HK$798）"},{"id":"louis-roederer-rose-2017","edit":"2026-12-23 新增（bidvino HK$740）"},{"id":"louis-roederer-carte-blanche-245","edit":"2026-12-23 新增（bidvino HK$549，Demi-Sec）"},{"id":"louis-roederer-collection-246","edit":"2026-12-23 新增（bidvino 裸瓶 HK$529；原为 collection-242 的 variant）"},{"id":"duval-leroy-femme-de-champagne-2002","edit":"2026-12-23 新增（Millesima HK 2002 现货 HK$2,308）"},{"id":"henri-giraud-mv20","edit":"2026-12-23 新增（HK Online Wine Shop HK$1,578）"},{"id":"augustin-cuvee-gaia","edit":"2026-12-23 新增（香港零挂单，待补采）"},{"id":"agrapart-avizoise-2019","edit":"2026-12-23 新增（香港零挂单，待补采）"},{"id":"philipponnat-mareuil-sur-ay-2014","edit":"2026-12-24 移组 B1→A：酒庄官网写明 La Rémissonne 在 2006/2008/2014 是「多个地块混酿」，非单一园；改归入门年份款"},{"id":"jacquesson-ay-vauzelle-terme-2008","edit":"2026-12-29 新增（Kerry Wines 2008 直达商品页 HK$1,688 现货；Aÿ 特级村单一园黑中白，归 B1）"},{"id": "louis-roederer-cristal-2013", "edit": "2026-12-30 复核 p=523058：删已不在列表的臻橋酒行 1980；Opak 2380 仍 08-27 未更新，保留并标注"},{"id": "dom-perignon-vintage-2015", "edit": "2026-12-30 复核 p=656013：順悅/文熙 12-29、Wine Galaxy/Leighton 12-28、Star4U 12-19；保森 1380 仍 10-14 未更新，保留并标注"},{"id": "louis-roederer-cristal-2014", "edit": "2026-12-30 复核 p=554076：Leighton 12-28；Star4U 2280 仍 11-14 未更新，保留并标注"},{"id": "laurent-perrier-la-cuvee", "edit": "2026-12-30 复核 p=555857：燕子皇 315 更新至 12-14；修 note 过期「低于主价 HK$398」"},{"id": "lanson-black-label", "edit": "2026-12-30 复核 p=240071：燕子皇 315 更新至 12-14"}];
