# sources.md · 香槟价格对比数据来源

> 交付物：`champagne-price-compare.html`（单页网站）、`images/`（占位图）、`sources.md`（本文件）
> 查询日期：**2026-12-01**（首批；后续逐批复核，逐条报价日期见下方各卡表格；页面更新时间 **2026-12-31** = 全表最新报价日，与页面 UPDATED 同口径自动取最大 date）
> 汇率：**1 HKD = 0.8515 CNY**（欧洲央行参考价 2026-12-04，HKD→CNY 0.85151，取 0.8515；2026-12-07 为周一，欧洲央行当日参考价尚未发布，故用最近交易日。实际结汇以银行牌价为准。）
> WS 换算：**USD→CNY 6.6735、EUR→CNY 7.2381**（欧洲央行参考价 2026-12-08）；WS 均价为 ex-tax 参考，不参与三地价差。
> 覆盖酒款：**118 款**（A 组 32 + B1 14 + B2 32 + C 组 40）；两地均有报价 **22 款**，仅香港 **76 款**，仅内地 **2 款**，两地均无 **18 款**，其中年份对齐、可生成价差结论的 **20 款**；另有 **4 款**有澳门报价（MOP/HKD 按 1:1 近似，不并入内地与香港价差结论）。

---

## 0. 先读：三条硬规则

1. **不编造。** 查不到即写“未查到”，并列出已查渠道与查询日期；页面不显示 0，缺失值不参与最低价比较。
2. **只收现货一手零售价。** 已排除拍卖价、二手回收价、无库存预售/期货、纯询价页面。
3. **跨组不下结论。** A/B/C 仅作“比较组”用于默认分组与组内比价；价差结论只出现在同一酒款的两地对比或同一酒款不同渠道之间。

---

## 1. 覆盖渠道清单与未覆盖原因

### 1.1 香港（可在线查价，实际取价渠道）
- `12-bottles.odoo.com`（涉及：雅克·瑟洛斯）
- `altayawines.com`（涉及：拉芒迪-贝尼耶）
- `bidvino.com`（涉及：路易王妃）
- `burgundycave.com`（涉及：雅克·瑟洛斯、唐培里侬、路易王妃、库克、拉芒迪-贝尼耶、赛万）
- `cellar-door.wine`（涉及：蒂姿）
- `cuvees.com`（涉及：乔治拉瓦）
- `eastpowerhk.com`（涉及：库克、雅克·瑟洛斯）
- `eshop.enoteca.com.hk`（涉及：朗颂）
- `ginsbergchan.com`（涉及：雅克·瑟洛斯、欧格丽、库克、沙龙、唐培里侬）
- `hk.ackerwines.com`（涉及：库克）
- `hk.maisonone.com`（涉及：唐培里侬、库克、凯歌）
- `hkairportshop.com`（涉及：堡林爵）
- `hkliquorstore.com`（涉及：凯歌）
- `hkonlinewineshop.com`（涉及：欧格丽、沙龙、巴黎之花、凯歌、酩悦、朗颂、哈雪、路易王妃、库克、罗兰百悦、拉芒迪-贝尼耶、德乐梦、蒂姿、汝纳特、亨利·吉罗）
- `jebsenwinesandspirits.com`（涉及：堡林爵）
- `kerrywines.com`（涉及：雅克松）
- `kingswine.hk`（涉及：欧格丽、哈雪）
- `lyndhurstwine.com`（涉及：欧格丽、菲丽宝娜、库克、堡林爵、泰亭哲、罗兰百悦、凯歌、拉芒迪-贝尼耶、珍妮玫瑰、罗杰古龙、巴黎之花）
- `majorcellar.com`（涉及：泰亭哲、雅克松）
- `millesima.com.hk`（涉及：库克、菲丽宝娜、唐培里侬、路易王妃、巴黎之花、泰亭哲、赛万、杜洛儿）
- `msquarewine.com`（涉及：巴黎之花、凯歌、路易王妃、库克、唐培里侬）
- `mywineman.com`（涉及：凯歌）
- `openbottle.com.hk`（涉及：巴黎之花、酩悦）
- `price.com.hk`（涉及：唐培里侬、堡林爵、罗兰百悦、朗颂、路易王妃、巴黎之花）
- `rngwine.com`（涉及：路易王妃、堡林爵、唐培里侬、朗颂、赛万）
- `shop.theclub.com.hk`（涉及：堡林爵）
- `sogo.com.hk`（涉及：库克、堡林爵、唐培里侬、巴黎之花、酩悦、泰亭哲、罗兰百悦）
- `solera.com.hk`（涉及：库克、雅克·瑟洛斯）
- `tencellars.hk`（涉及：拉芒迪-贝尼耶）
- `thevintageclub.hk`（涉及：欧格丽、拉芒迪-贝尼耶、罗杰古龙、菲丽宝娜）
- `twomoreglasses.com`（涉及：欧格丽、沙龙、库克、唐培里侬、堡林爵、凯歌、朗颂、哈雪、罗兰百悦、拉芒迪-贝尼耶、雅克松、蒂姿、路易王妃、亨利·吉罗）
- `vintagegrandcru.com`（涉及：雅克·瑟洛斯、库克、堡林爵、唐培里侬、泰亭哲、珍妮玫瑰）
- `vynluna.com`（涉及：乔治拉瓦、尤利西斯·科林）
- `watsonswine.com`（涉及：库克）
- `winepleasehk.com`（涉及：哈雪）
- `y18.hk`（涉及：乔治拉瓦、珍妮玫瑰、尤利西斯·科林）
- `ycscellars.com`（涉及：库克）
- `yohohongkong.com`（涉及：泰亭哲、欧格丽）
- 另引用媒体稿 / 二级市场页面（已在备注标明，不作最低价）：`am730.com.hk`（屈臣氏 La Grande Année 2018 售价报道）、`sovy-net.com`（二手已售，仅作排除示例）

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
| HKD→CNY | 0.8515 | 欧洲央行 2026-12-04 参考价 0.85151，取 0.8515 |
| 内地“最低到手价” | 商品价 + 必选运费 + 税费 − 普通可用券 | 不含需新客/凑单/会员门槛的券；使用普通券的已在备注说明 |
| 香港“最低本地到手价” | 商品价（多为免税/含税） | 酒商本地配送费在备注列出；未计跨境费用 |
| 价差百分比 | (内地价 − 港价折人民币) / 港价折人民币 | 仅同酒款比较；“接近”判定为绝对值 ≤ 5% |

---

## 3. 逐款数据与来源链接

### A 大厂标准款

#### 唐培里侬 年份香槟 2018（Dom Pérignon Vintage 2018）· 2018

- 内地最低：未查到
- 香港最低：HK$1,380（Two More Glasses，约 ¥1,175）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：唐培里侬 年份香槟 2018 独立卡（2026-12-13 从 dom-perignon-vintage 拆出，原卡见同系列）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Millesima Hong Kong | HK$1,747 | 750ml · 2018 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-dom-perignon-set.html) | 2026-12-01 | 2015 年 HK$1,891；2012 年 HK$2,04 |
| 香港 | Two More Glasses | HK$1,398 | 750ml · 2018 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/dom-perignon-2018-1x75cl) | 2026-12-11 | 2018 备选渠道 |
| 香港 | Burgundy Cave | HK$1,480 | 750ml · 2018 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/dom-perignon-vintage-2018-1-75cl) | 2026-12-10 | 来自原卡 variants |

#### 唐培里侬 年份香槟 2015（Dom Pérignon Vintage 2015）· 2015

- 内地最低：¥1,445.9（亿点免税 billiondf）
- 香港最低：HK$1,270（price.com.hk 聚合，约 ¥1,081）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：唐培里侬 年份香槟 2015 独立卡（2026-12-13 从 dom-perignon-vintage 拆出，原卡见同系列）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | price.com.hk 聚合 | HK$1,270 | 750ml · 2015 | 按页面运费规则 | 有货 | [price.com.hk](https://www.price.com.hk/product.php?p=656013) | 2026-12-10 | 来自原卡 variants |
| 香港 | HK Online Wine Shop | HK$1,638 | 750ml · 2015 | 按页面规则 | 有货 | — | 2026-12-19 | spread_hunt 补采；商品名「Dom Perignon 2015 (1x75cl)」，规格由标题判定 |
| 香港 | Two More Glasses | HK$1,780 | 750ml · 2015 | 按页面规则 | 有货 | — | 2026-12-19 | spread_hunt 补采；商品名「Dom Perignon 2015 (1x75cl)」，规格由标题判定 |
| 香港 | 順悅洋酒（price.com.hk） | HK$1,000 | 750ml · 2015 | 按页面规则 | 少量 | [price.com.hk](https://www.price.com.hk/product.php?p=656013) | 2026-12-29 | price.com.hk 平台报价；商家自更新 2026-12-29；价格来自平台聚合列表 |
| 香港 | 文熙酒業（price.com.hk） | HK$1,270 | 750ml · 2015 | 按页面规则 | 查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=656013) | 2026-12-29 | price.com.hk 平台报价；商家自更新 2026-12-29；价格来自平台聚合列表 |
| 香港 | Wine Galaxy 酒海（price.com.hk） | HK$1,280 | 750ml · 2015 | 按页面规则 | 查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=656013) | 2026-12-28 | price.com.hk 平台报价；商家自更新 2026-12-28；价格来自平台聚合列表 |
| 香港 | 保森國際（price.com.hk） | HK$1,380 | 750ml · 2015 | 按页面规则 | 查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=656013) | 2026-10-14 | price.com.hk 平台报价；商家自更新 2026-10-14；价格来自平台聚合列表；2026-12-30 复核仍在列，商家未更新 |
| 香港 | Star4U 傳聲精品（price.com.hk） | HK$1,400 | 750ml · 2015 | 按页面规则 | 大量 | [price.com.hk](https://www.price.com.hk/product.php?p=656013) | 2026-12-19 | price.com.hk 平台报价；商家自更新 2026-12-19；价格来自平台聚合列表 |
| 香港 | Leighton Wine（price.com.hk） | HK$1,450 | 750ml · 2015 | 按页面规则 | 大量 | [price.com.hk](https://www.price.com.hk/product.php?p=656013) | 2026-12-28 | price.com.hk 平台报价；商家自更新 2026-12-28；价格来自平台聚合列表 |

#### 路易王妃 珍藏系列 242（Louis Roederer Collection 242）· NV（基年 2017）

- 内地最低：未查到
- 香港最低：HK$780（bidvino.com，约 ¥664）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Louis Roederer Brut Premier 已停产，官方以 Collection 系列（242/243…）接替其无年份标准款定位，故以 242 作为标准款锚点。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | Delta Cellar（上海）· 经 Wine-Searcher 收录 | ¥460 | 750ml | 含 13% 增值税，运费未计 | 有货 | [wine-searcher.com](https://www.wine-searcher.com/find/Louis+Roederer+Collection+242) | 2026-12-01 | 非直达商品页（比价站聚合）；商家自述规格存疑，2026-12-15 起不作主价，仅留档 |
| 内地 | 京东 / 天猫 搜索页（未逐店核价） | 约 ¥500+ | 750ml | 含税，多为包邮 | 需自行确认 | [search.jd.com](https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20242) | 2026-12-01 | 平台搜索页，非直达商品页；价格区间波动大，未纳入最低价 |
| 香港 | Millesima Hong Kong | 已下架 | 6×75cl · Collection 242 | — | 已下架 | [millesima.com.hk](https://www.millesima.com.hk/producer-louis-roederer.html?page=2) | 2026-12-07 | 2026-12-07 复核：242 整箱已不再列售；现售 245 单支 HK$559.5（不同版本） |

#### 库克 陈年香槟（大特调）（Krug Grande Cuvée）· NV · 173ème Édition

- 内地最低：¥2,120（槟客生活馆 iChampagne（有赞））
- 香港最低：HK$1,458（HK Online Wine Shop，约 ¥1,241）
- 澳门报价：未查到与页面 173ème 同版本的澳门报价；样本为 161ème HK$5,000，版本不同不可直接比较
- WS 均价：未查到
- 备注：Grande Cuvée 各 Édition 价差明显（167–174 由 HK$1,375 至 HK$2,800），此处取当日在售最新常规版 173ème。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 酒窝网 95bd.com | ¥1,980 | 750ml 单支 | 满 ¥150 免邮，含税 | 有货 | [95bd.com](https://www.95bd.com/product-827.html) | 2026-12-07 | 6 支装 ¥11,500（折合 ¥1,917/瓶）；2026-12-07 复核同价 |
| 内地 | 葡萄酒资讯网 市场参考价 | 参考价 ¥1,690 | 750ml | — | 非售卖页 | [winesinfo.com](https://www.winesinfo.com/jiupingV2/DaogouAll.aspx?wid=104833) | 2026-12-01 | 媒体参考价，非可下单价格，未纳入最低价 |
| 香港 | Solera | HK$1,430 | 750ml · 173ème | 送货 HK$100，满 HK$2,000 免 | 38 瓶 | [solera.com.hk](https://solera.com.hk/shop/krug-grande-cuvee-173-750ml-10955) | 2026-12-15 | 直达商品页（JSON-LD price 1,430）；2026-12-15 复核，12-07 为 1,375 已上调 |
| 香港 | 屈臣氏酒窖 Watson's Wine | HK$1,725 | 750ml · 173ème 礼盒 | 满 HK$500 免运 | 有货 | [watsonswine.com](https://www.watsonswine.com/p/BP_142863) | 2026-12-07 | 2026-12-07 复核：礼盒装 HK$1,725（高于 Solera，未计入最低价）；2026-12-16 实测站点 403 Access Denied，链接可能失效 |
| 香港 | 崇光 Freshmart（SOGO） | HK$1,599 | 750ml | 门店/网购店取 | 缺货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 缺货，不计入最低价；非直达商品页 |
| 香港 | Two More Glasses | HK$1,580 | 750ml · 173ème | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/krug-grande-cuvee-173-eme-edition-brut-nv-1x75cl) | 2026-12-11 | 173ème 备选渠道；高于主价 HK$1,375，主价不动 |
| 香港 | Two More Glasses | HK$1,568 | 750ml · 174ème | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/krug-grande-cuvee-174-eme-edition-brut-nv-1x75cl) | 2026-12-11 | 174ème 备选渠道 |

#### 堡林爵 特酿香槟（Bollinger Special Cuvée Brut）· NV

- 内地最低：¥474.1（PJF Wines 品酒坊海外（全球购））
- 香港最低：HK$400（Lyndhurst Wine，约 ¥341）
- 澳门报价：MOP 440（龙之都贸易，≈ ¥375）
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 堡林爵自营旗舰店 | ¥548 | 750ml 单支 | 含税，自营包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%A0%A1%E6%9E%97%E7%88%B5%20%E7%89%B9%E9%85%BF%E9%A6%99%E6%A7%9F) | 2026-12-01 | 6 支箱 ¥3,288（折合 ¥548/瓶）；平台搜索页为来源页 |
| 内地 | 京东 · 柳泽酒类专营店 | ¥669.8 | 750ml 单支 | 含税，运费按店铺规则 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%A0%A1%E6%9E%97%E7%88%B5%20%E7%89%B9%E9%85%BF%E9%A6%99%E6%A7%9F) | 2026-12-01 | 常卖价 ¥788；第三方店，非最低 |
| 香港 | 崇光 Freshmart（SOGO） | HK$478 | 750ml | 门店自取/送货按百货规则 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 非直达商品页 |
| 香港 | HKairport Shop | HK$576 | 750ml | 机场店自取 | 有货 | [hkairportshop.com](https://hkairportshop.com/eshop_en/mgs_bollinger) | 2026-12-01 | 需经机场离港/自取，价格较高 |
| 香港 | price.com.hk 聚合（順悅洋酒 / 燕子皇） | HK$420 | 750ml | 按页面运费规则 | 庫存：查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=336579) | 2026-12-09 | 聚合价，具体商户需在 price.com.hk 页内查看；低于主价 HK$478（-12.1%）  |
| 香港 | Lyndhurst Wine | HK$400 | 750ml | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/bollinger-special-cuvee) | 2026-12-10 | 原记录 HK$478（2026-12-01），现价 HK$400（2026-12-10） |
| 香港 | Two More Glasses | HK$2,268 | 6×750ml 整箱 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/bollinger-special-cuvee-6x75cl-1?_pos=2&_psq=6x75cl&_psid=03e5b2dab&_ss=e) | 2026-12-13 | 6 支整箱 HK$2,268，折 HK$378.0/瓶；整箱折算比单支便宜 5.5% |
| 香港 | Jebsen Wines & Spirits 捷成 | HK$1,200 | 1.5L · NV | 按页面运费规则 | 有货 | [jebsenwinesandspirits.com](https://jebsenwinesandspirits.com/products/bollinger-special-cuvee-magnum-1500ml-nv) | 2026-12-18 | 1.5L 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |
| 香港 | Jebsen Wines & Spirits 捷成 | HK$2,800 | 3L · NV | 按页面运费规则 | 有货 | [jebsenwinesandspirits.com](https://jebsenwinesandspirits.com/products/bollinger-special-cuvee-jeroboam-3000ml-nv) | 2026-12-18 | 3L 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |
| 澳门 | 龙之都贸易 | MOP 440 | 750ml | 澳门本地零售，运费未计 | 有货 | — | 2026-12-09 | 用户提供样本；澳门本地渠道 |
| 澳门 | HKTVmall（四季之屋） | HK$498 | 750ml | 直送澳门，运费按平台规则 | 有货 | — | 2026-12-09 | 用户提供样本；可直送澳门 |

#### 唐培里侬 年份香槟 2017（Dom Pérignon Vintage 2017）· 2017

- 内地最低：¥1,309（宝华酒类海外专营店（全球购））
- 香港最低：HK$1,309（price.com.hk 聚合，约 ¥1,115）
- 澳门报价：未查到与页面 2017 同一年份的澳门报价；样本为 2015 年 HK$1,428，年份不同不可直接比较
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 唐培里侬年份香槟 750ml | ¥2,049 | 750ml | 含税，京东物流 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%94%90%E5%9F%B9%E9%87%8C%E4%BE%AC%20%E5%B9%B4%E4%BB%BD%E9%A6%99%E6%A7%9F) | 2026-12-01 | 来源页为平台搜索页 |
| 内地 | 亿点免税 billiondf | ¥1,445.86 | 750ml · 2015 | 包邮包税 | 页面标注无货 | [billiondf.com](https://www.billiondf.com/brand/brand_skus?brand_id=376) | 2026-12-01 | 无货，不计入最低价；2013 年 ¥1,446.22、2017 年 ¥1,292 亦多显示无货 |
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥1,719 | 750ml 单支 | 含税，满 ¥1,000 减 ¥80 | 有货 | [item.jd.com](https://item.jd.com/10240547682767.html) | 2026-12-09 | 券后 ¥1,719（到手价 ¥1,799，满 1000 减 80） |
| 香港 | 崇光 Freshmart（SOGO） | HK$1,598 | 750ml · 2017 | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 非直达商品页 |
| 香港 | Maison One | HK$1,615 起 | 750ml · 2017 | 按页面规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/) | 2026-12-01 | 非直达商品页（首页在售列表） |
| 香港 | price.com.hk 聚合（Wine Galaxy / 燕子皇 / Alcove） | HK$1,309 | 750ml · 2017 | 按页面运费规则 | 庫存：少量/查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=689900) | 2026-12-04 | 聚合价，具体商户需在 price.com.hk 页内查看；低于主价 HK$1,598（-18.1%）  |

#### 巴黎之花 特级干型香槟（Perrier-Jouët Grand Brut）· NV

- 内地最低：¥315.8（京东 · 名庄葡萄酒自营旗舰店）
- 香港最低：HK$293（Open Bottle，约 ¥249）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东全球购 · 香槟及起泡酒自营旗舰店 | ¥324.8 /瓶 | 6×750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%89%B9%E7%BA%A7%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F) | 2026-12-01 | 整箱价 ¥1,949，非单瓶；平台搜索页为来源页 |
| 内地 | 京东 单支参考价 | ¥339 | 750ml | 含税 | 需确认 | [dir.jd.com](https://dir.jd.com/guide/jd-geo-guide-ya-ke-bin-sai-si-xiang-bin-v1) | 2026-12-01 | 京东消费决策页标注参考价，非实时报价 |
| 香港 | HK Online Wine Shop | HK$280 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | 崇光 Freshmart（SOGO） | HK$398 | 750ml | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 1.5L 装 HK$945 |
| 香港 | Open Bottle | HK$295 | 750ml | 按页面运费规则 | 有货 | [openbottle.com.hk](https://openbottle.com.hk/products/perrier-jouet-grand-brut-nv) | 2026-12-13 | 2026-12-13 实测 |
| 香港 | msquarewine.com | HK$799 | 1.5L · NV | 按页面运费规则 | 有货 | [msquarewine.com](https://msquarewine.com/product/perrier-jouet-grand-brut-nv-magnum-1-5l/) | 2026-12-18 | 1.5L 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |

#### 凯歌 黄牌皇牌香槟（Veuve Clicquot Yellow Label Brut）· NV

- 内地最低：¥321（拼多多 · VEUVECLICQ 旗舰店）
- 香港最低：HK$284（HK Online Wine Shop，约 ¥242）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 天猫 · kuajingcom 海外专营店 | ¥358 | 750ml | 含税，跨境运费按店铺 | 有货 | [s.taobao.com](https://s.taobao.com/search?q=%E5%87%AF%E6%AD%8C%E7%9A%87%E7%89%8C%E9%A6%99%E6%A7%9F750ml) | 2026-12-01 | 平台搜索页为来源页 |
| 内地 | 京东 单支参考价 | ¥339 | 750ml | 含税 | 需确认 | [dir.jd.com](https://dir.jd.com/guide/jd-geo-guide-kai-ge-huang-pai-xiang-bin-v1) | 2026-12-01 | 京东决策页参考价；极干型 ¥329、有码磨码版 ¥325 |
| 内地 | 京东 · 凯歌黄牌自营/旗舰店 | ¥305 | 750ml 单支 | 含税，满 ¥21 减 ¥20 | 有货 | [item.jd.com](https://item.jd.com/10100795969031.html) | 2026-12-09 | 券后 ¥305（到手价 ¥325，满 21 减 20） |
| 香港 | msquarewine.com | HK$365 | 750ml · NV 礼盒 | 按页面运费规则 | 有货 | [msquarewine.com](https://msquarewine.com/product/veuve-clicquot-ponsardin-brut-nv-gift-box/) | 2026-12-16 | 礼盒装（非单瓶，不参与主价） |
| 香港 | HK Online Wine Shop | HK$285 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | HK Liquor Store | HK$368 | 750ml | 按页面运费规则 | 有货 | [hkliquorstore.com](https://hkliquorstore.com/shop?order=name+desc&category=102) | 2026-12-01 | 礼盒装 HK$388；375ml HK$268 |
| 香港 | HK Online Wine Shop | HK$1,697 | 6×750ml 整箱 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/veuve-clicquot-yellow-label-nv-6x75cl?_pos=9&_psq=6x75cl&_psid=ce62add1f&_ss=e) | 2026-12-13 | 6 支整箱 HK$1,697，折 HK$282.8/瓶；与单支基本持平（-0.4%） |
| 香港 | Two More Glasses | HK$1,788 | 6×750ml 整箱 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/veuve-clicquot-yellow-label-nv-6x75cl-2?_pos=5&_psq=6x75cl&_psid=03e5b2dab&_ss=e) | 2026-12-13 | 6 支整箱 HK$1,788，折 HK$298.0/瓶；整箱折算比单支贵 4.9%（疑规格或标价异常，不作为推荐） |
| 香港 | MyWineMan | HK$888 | 1.5L · NV | 按页面运费规则 | 有货 | [mywineman.com](https://mywineman.com/products/veuve-clicquot-brut-1-5-litres) | 2026-12-18 | 1.5L 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |

#### 酩悦 帝国香槟（Moët & Chandon Impérial Brut）· NV

- 内地最低：¥347.8（西隐葡萄酒官方旗舰店）
- 香港最低：HK$253（Open Bottle，约 ¥215）
- 澳门报价：MOP 320（新八佰伴 eStore，≈ ¥272）
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 京东超市葡萄酒自营 | ¥369（券后 ¥329） | 750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E9%85%A9%E6%82%A6%E7%BB%8F%E5%85%B8%E9%A6%99%E6%A7%9F750ml) | 2026-12-01 | 满 300 减 40 为普通可用券，已在备注注明；平台搜索页为来源页 |
| 内地 | 酒窝网 95bd.com | ¥388 | 750ml | 满 ¥150 免邮 | 有货 | [95bd.com](http://www.95bd.com/) | 2026-12-01 | 非直达商品页（首页限时特惠位） |
| 香港 | HK Online Wine Shop | HK$268 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | 崇光 Freshmart（SOGO） | HK$299 | 750ml | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 原价 HK$308 |
| 香港 | Open Bottle | HK$253 | 750ml | 按页面运费规则 | 有货 | [openbottle.com.hk](https://openbottle.com.hk/products/moet-chandon-brut-imperial-nv-1) | 2026-12-13 | 2026-12-13 实测 |
| 澳门 | 新八佰伴 eStore | MOP 320 | 750ml | 澳门本地零售，运费未计 | 有货 | — | 2026-12-09 | 用户提供样本；常规价 MOP 445 |

#### 泰亭哲 珍藏干型香槟（Taittinger Brut Réserve）· NV

- 内地最低：¥350（帝皇美酒海外专营店（全球购））
- 香港最低：HK$325（Lyndhurst Wine，约 ¥277）
- 澳门报价：HK$395（HKTVmall（Yeastify），≈ ¥336）
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 泰亭哲香槟礼盒装 | ¥369 | 750ml 礼盒 | 含税 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E6%B3%B0%E4%BA%AD%E5%93%B2%E7%8F%8D%E8%97%8F%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F) | 2026-12-01 | 京东决策页标注参考价；平台搜索页为来源页 |
| 内地 | cdf 会员购（中免） | ¥316（历史） | 750ml | 包邮包税 | 历史促销 | [pinpai.smzdm.com](https://pinpai.smzdm.com/439296/youhui) | 2026-12-01 | 2024 年促销记录，非当日可核验报价，未计入最低价 |
| 内地 | 京东 · 名庄酒 | ¥344 | 750ml | 含税 | 有货 | [item.jd.com](https://item.jd.com/5875744.html) | 2026-12-09 | 搜索卡 DOM 价，非详情页 |
| 香港 | Lyndhurst Wine | HK$325 | 750ml | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | 友和 YOHO | HK$365 | 750ml | 满 HK$800 免运 | 现货（3–5 工作日） | [yohohongkong.com](https://m.yohohongkong.com/zh-cn/product/208133) | 2026-12-01 | 由云窖出售及配送 |
| 香港 | 崇光 Freshmart（SOGO） | HK$398 | 750ml | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 原价 HK$498 |
| 澳门 | HKTVmall（Yeastify） | HK$395 | 750ml | 直送澳门，运费按平台规则 | 有货 | — | 2026-12-09 | 用户提供样本；未提供商品链接 |

#### 罗兰百悦 特酿香槟（Laurent-Perrier La Cuvée Brut）· NV

- 内地最低：¥311（拼多多 · 正品行货）
- 香港最低：HK$315（price.com.hk 聚合，约 ¥268）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥399 | 750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E7%BD%97%E5%85%B0%E7%99%BE%E6%82%A6%20%E9%A6%99%E6%A7%9F750ml) | 2026-12-01 | 常卖价 ¥379；平台搜索页为来源页 |
| 内地 | 京东国际 · 广州保税仓直发 | ¥373 起 | 750ml | 保税，含税 | 需确认 | [search.jd.com](https://search.jd.com/Search?keyword=%E7%BD%97%E5%85%B0%E7%99%BE%E6%82%A6%20%E9%A6%99%E6%A7%9F750ml) | 2026-12-01 | 第三方保税报价，未逐店核验库存 |
| 内地 | 京东 · 名庄酒 | ¥344 | 750ml | 含税 | 有货 | [item.jd.com](https://item.jd.com/100125088662.html) | 2026-12-09 | 搜索卡 DOM 价，非详情页 |
| 香港 | 崇光 Freshmart（SOGO） | HK$398 | 750ml | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 非直达商品页 |
| 香港 | 燕子皇酒行（price.com.hk） | HK$315 | 750ml | 按页面运费规则 | 庫存：查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=555857) | 2026-12-14 | price.com.hk 平台报价；商家自更新 2026-12-14；价格来自平台聚合列表 |
| 香港 | Lyndhurst Wine | HK$360 | 750ml | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/laurent-perrier-la-cuvee) | 2026-12-10 | 原记录 HK$398（2026-12-01），现价 HK$360（2026-12-10） |

#### 朗颂 黑标香槟（Lanson Le Black Label Brut）· NV

- 内地最低：¥398.1（全球购）
- 香港最低：HK$315（price.com.hk 聚合，约 ¥268）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：香港主价为 price.com.hk 聚合价 HK$315（2026-12-10），另有 twomoreglasses HK$423。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 玖香四季酒类旗舰店 | ¥5,880 /6瓶 | 6×750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%85%B0%E9%A2%82%E9%BB%91%E8%89%B2%E7%8F%8D%E8%97%8F%E9%A6%99%E6%A7%9F) | 2026-12-01 | 折合 ¥980/瓶；单瓶渠道未查到稳定报价；平台搜索页为来源页 |
| 香港 | Enoteca（香港） | HK$686（1.5L） | 1500ml Magnum | 按页面运费规则 | 仅余 3 支 | [eshop.enoteca.com.hk](https://eshop.enoteca.com.hk/03ls50912400n-lanson-le-black-label-brut-champagne-nv-1500ml.html) | 2026-12-01 | 非 750ml，容量不同不参与最低价比较 |
| 香港 | Two More Glasses | HK$1,158（1.5L） | 1500ml Magnum | 含税 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x150cl) | 2026-12-01 | 非 750ml，不参与最低价比较 |
| 香港 | 燕子皇酒行（price.com.hk） | HK$315 | 750ml NV | 按页面运费规则 | 庫存：查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=240071) | 2026-12-14 | 补空缺（原 HK 主价 0）；达阈值  |
| 香港 | Two More Glasses | HK$423 | 750ml | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x75cl) | 2026-12-10 | 补 HK 空缺，2026-12-10 收录 |
| 香港 | HK Online Wine Shop | HK$320 | 375ml · NV | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/champagne-lanson-le-black-label-brut-nv-1x37-5cl) | 2026-12-18 | 375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |
| 香港 | HK Online Wine Shop | HK$2,064 | 3L · NV | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/champagne-lanson-le-black-label-brut-nv-1x300cl) | 2026-12-18 | 3L 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |
| 香港 | Two More Glasses | HK$320 | 375ml · NV | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x37-5cl) | 2026-12-18 | 375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |
| 香港 | Two More Glasses | HK$2,408 | 3L · NV | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x300cl) | 2026-12-18 | 3L 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |

#### 哈雪 珍藏干型香槟（Charles Heidsieck Brut Réserve）· NV

- 内地最低：¥538（天猫 · 酒云网旗舰店）
- 香港最低：HK$328（HK Online Wine Shop，约 ¥279）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 天猫 · 酒云网旗舰店 | ¥538 | 750ml | 含税，运费按店铺 | 有货 | [s.taobao.com](https://s.taobao.com/search?q=%E5%93%88%E9%9B%AA%E7%8F%8D%E8%97%8F%E9%A6%99%E6%A7%9F) | 2026-12-01 | 平台搜索页为来源页 |
| 内地 | 京东 · 威爵酒类专营店 | ¥598 | 750ml | 含税 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%93%88%E9%9B%AA%E7%8F%8D%E8%97%8F%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F) | 2026-12-01 | 常卖价与现价一致 |
| 内地 | 京东 参考价（不同 SKU） | ¥559 / ¥699 | 750ml | 含税 | 需确认 | [dir.jd.com](https://dir.jd.com/guide/jd-geo-guide-cha-er-si-xiang-bin-v1) | 2026-12-01 | 京东决策页参考区间，非实时报价 |
| 香港 | HK Online Wine Shop | HK$314 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | Two More Glasses | HK$338 | 750ml | 含税 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/zh-hant/products/charles-heidsieck-brut-reserve-nv-1x75cl) | 2026-12-01 | 原价 HK$438 |
| 香港 | kingswine.hk | HK$385 | 750ml | 运费结账计 | 中环 4 支 / 仓库 6+ | [kingswine.hk](https://kingswine.hk/collections/wine/products/champagne-charles-heidsieck-brut-reserve-na-330371010175) | 2026-12-01 | 门店库存可查 |
| 香港 | HK Online Wine Shop | HK$1,979 | 6×750ml 整箱 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/charles-heidsieck-brut-reserve-nv-6x75cl?_pos=10&_psq=6x75cl&_psid=ce62add1f&_ss=e) | 2026-12-13 | 6 支整箱 HK$1,979，折 HK$329.8/瓶；整箱折算比单支便宜 5.2% |

#### 德乐梦 白中白极干型香槟（Delamotte Blanc de Blancs Brut）· NV

- 内地最低：¥476（德而塔酒窖 · 有赞预售）；含运费约 ¥493–512（运费 ¥17–36/瓶）
- 香港最低：HK$613（HK Online Wine Shop，约 ¥522）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：平台预售，首付款制。到手价 ¥476=服务费 ¥71+尾款 ¥405；含运费总价约 ¥493–512（+运费 ¥17–36）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥238 | 750ml | 服务费 ¥71 + 预付款 ¥167；顺丰运费约 ¥17–36 | 在售，库存 5 件 | — | 2026-12-02 | 尾款 ¥405；到手价约 ¥476，含运费约 ¥493–512；预计 2026年10-12月到港 |
| 香港 | HK Online Wine Shop | HK$613 | 750ml · NV | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/delamotte-blanc-de-blancs-nv-1x75cl) | 2026-12-18 | 2026-12-18 补采；altayawines 另有 HK$290（疑 375ml 半瓶）与 HK$550，未采用 |
| 香港 | Two More Glasses | HK$620 | 750ml · NV | 按页面规则 | 有货 | — | 2026-12-19 | spread_hunt 补采；商品名「Delamotte Blanc de Blancs NV (1x75cl)」，规格由标题判定 |

#### 蒂姿 经典干型起泡葡萄酒（Deutz Brut Classic）· NV

- 内地最低：未查到；含运费约 ¥17–36（运费 ¥17–36/瓶）
- 香港最低：HK$329（HK Online Wine Shop，约 ¥280）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：平台预售，首付款制。到手价 ¥412=服务费 ¥61+尾款约 ¥351；含运费总价约 ¥429–448（+运费 ¥17–36）。当前已下架，可关注补货。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥206 | 750ml | 服务费 ¥61 + 预付款 ¥145；顺丰运费约 ¥17–36 | 已下架，可能补货 | — | 2026-12-02 | 尾款约 ¥351；到手价约 ¥412，含运费约 ¥429–448；预计 2026年10-12月到港 |
| 内地 | 亿点免税 billiondf | ¥317 | 750ml | 跨境保税，运费按平台规则 | 有货 | [billiondf.com](https://www.billiondf.com/product/234155.html?cat1_id=all) | 2026-12-19 | 2026-12-19 亿点免税（跨境保税）¥317；商品名「Deutz 德茨经典香槟 750毫升 | Deutz Brut 750ml ¥ 316.74 316.74」；跨境保税价，非内地专柜/商超零售价 |
| 香港 | HK Online Wine Shop | HK$329 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/deutz-brut-classic-champagne-nv-1x75cl) | 2026-12-10 | 补 HK 空缺，2026-12-10 收录 |
| 香港 | Cellar Door Wine | HK$268 | 375ml · NV | 按页面运费规则 | 有货 | [cellar-door.wine](https://cellar-door.wine/products/champagne-deutz-brut-classic-nv-375ml) | 2026-12-18 | 375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |
| 香港 | Cellar Door Wine | HK$995 | 1.5L · NV | 按页面运费规则 | 有货 | [cellar-door.wine](https://cellar-door.wine/products/champagne-deutz-brut-classic-nv-magnum) | 2026-12-18 | 1.5L 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |
| 香港 | HK Online Wine Shop | HK$298 | 375ml · NV | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/deutz-brut-classic-champagne-nv-1x37-5cl) | 2026-12-18 | 375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |
| 香港 | Two More Glasses | HK$328 | 375ml · NV | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/deutz-brut-classic-champagne-nv-1x37-5cl) | 2026-12-18 | 375ml 装，非 750ml 标准瓶：只作明细，不参与主价与比价 |

#### 汝纳特 R 香槟（Ruinart R de Ruinart Brut）· NV

- 内地最低：未查到；含运费约 ¥17–36（运费 ¥17–36/瓶）
- 香港最低：HK$458（HK Online Wine Shop，约 ¥390）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：平台预售，首付款制。到手价 ¥485=服务费 ¥72+尾款约 ¥413；含运费总价约 ¥502–521（+运费 ¥17–36）。当前已下架，可关注补货。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥242 | 750ml | 服务费 ¥72 + 预付款 ¥170；顺丰运费约 ¥17–36 | 已下架，可能补货 | — | 2026-12-02 | 尾款约 ¥413；到手价约 ¥485，含运费约 ¥502–521；预计 2026年10-12月到港 |
| 内地 | 亿点免税 billiondf | ¥437 | 750ml | 跨境保税，运费按平台规则 | 有货 | [billiondf.com](https://www.billiondf.com/product/755335.html?cat1_id=all) | 2026-12-19 | 2026-12-19 亿点免税（跨境保税）¥437；商品名「Ruinart 瑞纳特 乾型香槟 750 毫升 | Ruinart Brut Champagne 750ml ¥ 436」；跨境保税价，非内地专柜/商超零售价 |
| 香港 | HK Online Wine Shop | HK$458 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/r-de-ruinart-brut-nv-1x75cl) | 2026-12-10 | 补 HK 空缺，2026-12-10 收录 |
| 香港 | HK Online Wine Shop | HK$458 | 750ml · NV | 按页面规则 | 有货 | — | 2026-12-19 | spread_hunt 补采；商品名「R de Ruinart Brut NV (1x75cl)」，规格由标题判定 |
| 香港 | Two More Glasses | HK$550 | 750ml · NV | 按页面规则 | 有货 | — | 2026-12-19 | spread_hunt 补采；商品名「R de Ruinart Brut NV (1x75cl)」，规格由标题判定 |

#### 巴黎之花 白中白香槟（Perrier-Jouët Blanc de Blancs Brut）· NV

- 内地最低：¥652（德而塔酒窖 · 有赞预售）；含运费约 ¥669–688（运费 ¥17–36/瓶）
- 香港最低：HK$500（price.com.hk 聚合，约 ¥426）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：平台预售，首付款制。到手价 ¥652=服务费 ¥97+尾款约 ¥555；含运费总价约 ¥669–688（+运费 ¥17–36）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥326 | 750ml | 服务费 ¥97 + 预付款 ¥229；顺丰运费约 ¥17–36 | 在售，库存 4 件 | — | 2026-12-02 | 尾款约 ¥555；到手价约 ¥652，含运费约 ¥669–688；预计 2026年10-12月到港 |
| 香港 | msquarewine.com | HK$558 | 750ml · NV 礼盒 | 按页面运费规则 | 有货 | [msquarewine.com](https://msquarewine.com/product/perrier-jouet-blanc-de-blancs-nv-gift-box/) | 2026-12-16 | 礼盒装（非单瓶，不参与主价） |
| 香港 | Lyndhurst Wine | HK$588 | 750ml | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/perrier-jouet-blanc-de-blancs) | 2026-12-10 | 补 HK 空缺，2026-12-10 收录 |
| 香港 | price.com.hk 聚合 | HK$500 | 750ml | 按页面运费规则 | 见商户页 | [price.com.hk](https://www.price.com.hk/product.php?p=617293) | 2026-12-10 | price.com.hk 聚合价，具体商户需在页内查看；价格 HK$500（2026-12-10） |

#### 路易王妃 年份香槟 2015（Louis Roederer Vintage Brut 2015）· 2015

- 内地最低：¥712（德而塔酒窖 · 有赞预售）；含运费约 ¥729–748（运费 ¥17–36/瓶）
- 香港最低：HK$1,019（Millesima Hong Kong，约 ¥868）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：平台预售，首付款制。到手价 ¥712=服务费 ¥106+尾款约 ¥606；含运费总价约 ¥729–748（+运费 ¥17–36）。年份 2015，不与其他年份合并比价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥356 | 750ml · 2015 | 服务费 ¥106 + 预付款 ¥250；顺丰运费约 ¥17–36 | 在售，库存 8 件 | — | 2026-12-02 | 尾款约 ¥606；到手价约 ¥712，含运费约 ¥729–748；预计 2026年10-12月到港 |
| 香港 | Millesima Hong Kong | HK$1,019 | 750ml · 2015（礼盒 + 2 杯） | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-louis-roederer-coffret-vintage-2-flutes-2015-cc-cc-1.html) | 2026-12-18 | 2026-12-18 实测；无裸瓶 750ml 在售，仅 1.5L 洋装 HK$1,621 |

#### 布鲁诺·帕亚尔 年份特干型（Bruno Paillard Brut Millésimé）· 2012

- 内地最低：¥1,269（品酒坊 PJFWines）
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：平台预售，全款预付；微信端入口，不参与两地价差比较。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 品酒坊 PJFWines | ¥1,269 | 750ml | 全款预付，跨境直邮 | 有货 / 库存 1 件 | — | 2026-12-11 | 微信端预售；预售发货，到货期以平台页为准；价格以平台页为准 |

#### 菲丽宝娜 皇家珍藏桃红（Philipponnat Royale Reserve Rosé）· NV

- 内地最低：未查到
- 香港最低：HK$2,970（The Vintage Club，约 ¥2,529）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | The Vintage Club | HK$2,970 | 750ml | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/philipponnat-royale-reserve-rose-75-cl) | 2026-12-13 | 2026-12-13 实测；同庄入门桃红 |

#### 菲丽宝娜 马勒伊一级园特干型（Philipponnat Mareuil-sur-Ay 1er Cru Extra Brut）· 2014

- 内地最低：未查到
- 香港最低：HK$1,370（Lyndhurst Wine，约 ¥1,167）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | Lyndhurst Wine | HK$1,370 | 750ml | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/philipponnat-mareuil-sur-ay-1er-cru-extra-brut-2014) | 2026-12-13 | 2026-12-13 实测；一级园年份款 |

#### 堡林爵 PN 系列 AYC21（Bollinger PN AYC 21）· NV

- 内地最低：未查到
- 香港最低：HK$1,200（Jebsen Wines & Spirits 捷成，约 ¥1,022）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | Jebsen Wines & Spirits 捷成 | HK$1,200 | 750ml | 按页面运费规则 | 有货 | [jebsenwinesandspirits.com](https://jebsenwinesandspirits.com/products/bollinger-pn-ayc21) | 2026-12-13 | 2026-12-13 实测；100% Pinot Noir 单一地块系列 |

#### 堡林爵 伟大年份桃红（Bollinger La Grande Année Rosé）· 2014

- 内地最低：¥1,495（亿点免税 billiondf）
- 香港最低：HK$1,485（Jebsen Wines & Spirits 捷成，约 ¥1,264）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | Jebsen Wines & Spirits 捷成 | HK$1,485 | 750ml | 按页面运费规则 | 有货 | [jebsenwinesandspirits.com](https://jebsenwinesandspirits.com/products/bollinger-la-grande-annee-rose-2014) | 2026-12-13 | 2026-12-13 实测；LGA 桃红版 |

#### 路易王妃 白中白特干型（Louis Roederer Brut Blanc de Blancs）· 2016

- 内地最低：未查到
- 香港最低：HK$980（Two More Glasses，约 ¥834）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | Two More Glasses | HK$980 | 750ml | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/champagne-louis-roederer-brut-blanc-de-blancs-2016-1x75cl) | 2026-12-13 | 2026-12-13 实测；白中白年份款 |

#### 酩悦 冰镇帝国（Moët & Chandon Ice Impérial）· NV

- 内地最低：¥416（亿点免税 billiondf）
- 香港最低：HK$317（Open Bottle，约 ¥270）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | Open Bottle | HK$318 | 750ml | 按页面运费规则 | 有货 | [openbottle.com.hk](https://openbottle.com.hk/products/moet-chandon-ice-imperial-nv) | 2026-12-13 | 2026-12-13 实测；加冰饮用法 |

#### 酩悦 年份香槟（Moët & Chandon Grand Vintage）· 2012

- 内地最低：未查到
- 香港最低：HK$477（Open Bottle，约 ¥406）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | Open Bottle | HK$479 | 750ml | 按页面运费规则 | 有货 | [openbottle.com.hk](https://openbottle.com.hk/products/moet-chandon-grand-vintage-2012) | 2026-12-13 | 2026-12-13 实测；年份款 |

#### 路易王妃 白中白特干型（Louis Roederer Brut Blanc de Blancs）· 2019

- 内地最低：未查到
- 香港最低：HK$890（bidvino.com，约 ¥758）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售 |
| 香港 | bidvino.com | HK$890 | 750ml | 按页面运费规则 | 有货 | [bidvino.com](https://bidvino.com/products/louis-roederer-brut-blanc-de-blancs-2019) | 2026-12-23 | 2026-12-23 实测；白中白年份款 |

#### 路易王妃 年份香槟 2018（Louis Roederer Vintage Brut 2018）· 2018

- 内地最低：未查到
- 香港最低：HK$798（bidvino.com，约 ¥679）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售 |
| 香港 | bidvino.com | HK$798 | 750ml | 按页面运费规则 | 有货 | [bidvino.com](https://bidvino.com/products/louis-roederer-brut-vintage-2018) | 2026-12-23 | 2026-12-23 实测；裸瓶无盒 |

#### 路易王妃 桃红香槟 2017（Louis Roederer Brut Rosé 2017）· 2017

- 内地最低：未查到
- 香港最低：HK$740（bidvino.com，约 ¥630）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售 |
| 香港 | bidvino.com | HK$740 | 750ml | 按页面运费规则 | 有货 | [bidvino.com](https://bidvino.com/products/louis-roederer-champagne-brut-rose-2017) | 2026-12-23 | 2026-12-23 实测；裸瓶无盒 |

#### 路易王妃 白标半干 245（Louis Roederer Carte Blanche Collection 245）· NV（基年 2020）

- 内地最低：未查到
- 香港最低：HK$549（bidvino.com，约 ¥467）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售 |
| 香港 | bidvino.com | HK$549 | 750ml | 按页面运费规则 | 有货 | [bidvino.com](https://bidvino.com/products/louis-roederer-carte-blanche-collection-245) | 2026-12-23 | 2026-12-23 实测；Demi-Sec 半干型，Collection 245 基年 2020 |

#### 路易王妃 珍藏系列 246（Louis Roederer Collection 246）· NV（基年 2021）

- 内地最低：未查到
- 香港最低：HK$529（bidvino.com，约 ¥450）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售 |
| 香港 | bidvino.com | HK$529 | 750ml | 按页面运费规则 | 有货 | [bidvino.com](https://bidvino.com/products/louis-roederer-collection-246-naked-no-box) | 2026-12-23 | 2026-12-23 实测；裸瓶无盒 |

#### 亨利·吉罗 MV20（基年 2020）（Henri Giraud MV20）· NV（基年 2020）

- 内地最低：未查到
- 香港最低：HK$1,578（HK Online Wine Shop，约 ¥1,344）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售深链 |
| 香港 | HK Online Wine Shop | HK$1,578 | 750ml · NV | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/henri-giraud-mv20-1x75cl) | 2026-12-23 | 裸瓶 |
| 香港 | Two More Glasses | HK$1,650 | 750ml · 礼盒 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/henri-giraud-mv20-with-giftbox-1x75cl) | 2026-12-23 | 礼盒装 |

### B1 单一园

#### 库克 安博奈园（Krug Clos d'Ambonnay）· 2006

- 内地最低：未查到
- 香港最低：HK$24,528（Millesima Hong Kong，约 ¥20,886）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Clos d'Ambonnay 为 Krug 黑中白单一园旗舰，产量极低；2006 为本次唯一查到的一手零售在售年份；其余年份全渠道无货，不编拍卖价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Millesima Hong Kong | HK$24,528 | 750ml · 2006（礼盒） | 按页面运费规则 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-krug-clos-d-ambonnay-2006.html) | 2026-12-11 | 主价；单瓶 75cl |

#### 菲丽宝娜 高士园（Philipponnat Clos des Goisses）· 2015

- 内地最低：未查到
- 香港最低：HK$2,050（Lyndhurst Wine，约 ¥1,746）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：L.V. 为 Long Vieillissement 长陈年版，与普通年份分开列示；Millesima 2014 HK$2,288.50 / 2015 HK$2,273.50 为备选，未计入最低价；2012 Millesima 页面为 Jeroboam 3L 容量门不过，RNG HK$2,350 已售罄。2008/2003 全渠道无货。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Lyndhurst Wine | HK$2,050 | 750ml · 2015 | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/philipponnat-clos-des-goisses-extra-brut-2015) | 2026-12-11 | 主价：2015 HK$2,050（lyndhurst，同价年份取较新） |
| 香港 | Lyndhurst Wine | HK$2,050 | 750ml · 2014 | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/philipponnat-clos-des-goisses-extra-brut-2014) | 2026-12-11 | 2014 同价，主价取较新 2015 |
| 香港 | Millesima Hong Kong | HK$2,273.50 | 750ml · 2015 | 按页面运费规则 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-philipponnat-clos-des-goisses-2015.html) | 2026-12-11 | Millesima 2015 单瓶 75cl，备选，未计入最低价 |
| 香港 | Millesima Hong Kong | HK$2,288.50 | 750ml · 2014 | 按页面运费规则 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-philipponnat-clos-des-goisses-2014.html) | 2026-12-11 | Millesima 2014 单瓶 75cl，备选，未计入最低价 |

#### 沙龙 梅斯尼尔白中白 2013（Salon Le Mesnil 2013）· 2013

- 内地最低：未查到
- 香港最低：HK$7,440（HK Online Wine Shop，约 ¥6,335）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Salon 仅单一年份单一 cuvée，老年份主要在拍卖/二手流通；1964/1976 为 Magnum 容量不符未收录；1983/1988/1996/1997/1999/2002/2004/2006/2007 有售罄报价留档；1990/1995 全渠道查无。1971 为 Low Level 瑕疵品，单列瑕疵块不参与比价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | HK Online Wine Shop | HK$7,440 | 750ml · 2013 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/salon-2013-1x75cl) | 2026-12-11 | 主价：当前有货年份中最低 |
| 香港 | Two More Glasses | HK$8,350 | 750ml · 2013 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/salon-2013-1x75cl) | 2026-12-11 | 2013 备选渠道；高于主价 HK$7,440，主价不动 |

#### 库克 梅斯尼尔园白中白 2008（Krug Clos du Mesnil 2008）· 2008

- 内地最低：未查到
- 香港最低：HK$15,920（Millesima Hong Kong，约 ¥13,556）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2008 主价 Millesima HK$15,920；ginsbergchan URL 含 -2010 为 Shopify 遗留 slug，页面实际为 2008。2026-12-11 VGC 补入 1989/1996/2002/2003 四个年份单瓶现货（均 Bottle/Normal condition/ADD TO CART 三关通过，评分与库存见各行 note）；1985/1998/2000/2004/2006 仍无现货故 p:0 显示无（ginsbergchan/kingswine 历史售罄留档）；price.com.hk/Enoteca/RNG 年份分类页均无该款现货。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Millesima Hong Kong | HK$15,920 | 750ml · 2008（礼盒） | 按页面运费规则 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-krug-clos-du-mesnil-2008.html) | 2026-12-11 | 2008 主价 |
| 香港 | Ginsberg Chan | HK$17,300 | 750ml · 2008 | 按页面运费规则 | 有货（仅 2 瓶） | [ginsbergchan.com](https://ginsbergchan.com/products/krug-clos-du-mesnil-2010) | 2026-12-11 | ginsbergchan URL 含 -2010 为 Shopify 遗留 slug，页面实际为 2008 |
| 香港 | Two More Glasses | HK$17,888 | 750ml · 2008（礼盒） | 按页面运费规则 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/products/krug-clos-du-mesnil-brut-blanc-de-blancs-2008-with-gift-box-1x75cl) | 2026-12-11 | 2008 备选 |
| 香港 | Lyndhurst Wine | HK$18,800 | 750ml · 2008 | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/krug-clos-du-mesnil-2008) | 2026-12-11 | 2008 备选 |

#### 库克 梅斯尼尔园白中白 1989（Krug Clos du Mesnil 1989）· 1989

- 内地最低：未查到
- 香港最低：HK$19,760（Vintage Grand Cru，约 ¥16,826）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：库克 梅斯尼尔园白中白 1989 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Vintage Grand Cru | HK$19,760 | 750ml · 1989 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-1989) | 2026-12-12 | 不同年份 1989；渠道参考价 |

#### 库克 梅斯尼尔园白中白 1996（Krug Clos du Mesnil 1996）· 1996

- 内地最低：未查到
- 香港最低：HK$23,480（Vintage Grand Cru，约 ¥19,993）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：库克 梅斯尼尔园白中白 1996 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Vintage Grand Cru | HK$23,480 | 750ml · 1996 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-1996) | 2026-12-12 | 不同年份 1996；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页 |

#### 库克 梅斯尼尔园白中白 2002（Krug Clos du Mesnil 2002）· 2002

- 内地最低：未查到
- 香港最低：HK$14,870（Vintage Grand Cru，约 ¥12,662）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：库克 梅斯尼尔园白中白 2002 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Vintage Grand Cru | HK$14,870 | 750ml · 2002 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-2002) | 2026-12-12 | 不同年份 2002；渠道参考价 |

#### 库克 梅斯尼尔园白中白 2003（Krug Clos du Mesnil 2003）· 2003

- 内地最低：未查到
- 香港最低：HK$10,090（Vintage Grand Cru，约 ¥8,592）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：库克 梅斯尼尔园白中白 2003 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Vintage Grand Cru | HK$10,090 | 750ml · 2003 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-2003) | 2026-12-12 | 不同年份 2003；渠道参考价 |

#### 库克 梅斯尼尔园白中白 2009（Krug Clos du Mesnil 2009）· 2009

- 内地最低：未查到
- 香港最低：HK$11,400（Ginsberg Chan，约 ¥9,707）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：库克 梅斯尼尔园白中白 2009 独立卡（2026-12-13 从 krug-clos-du-mesnil 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$11,400 | 750ml · 2009 | 按页面运费规则 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/products/krug-clos-de-mesnil-2009) | 2026-12-11 | 2009 最低 |
| 香港 | Millesima Hong Kong | HK$11,446 | 750ml · 2009（礼盒） | 按页面运费规则 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-krug-clos-du-mesnil-2009.html) | 2026-12-11 | 2009 备选 |

#### 沙龙 梅斯尼尔白中白 2015（Salon Le Mesnil 2015）· 2015

- 内地最低：未查到
- 香港最低：HK$9,900（Ginsberg Chan，约 ¥8,430）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：沙龙 梅斯尼尔白中白 2015 独立卡（2026-12-13 从 salon-le-mesnil 拆出，原卡见同系列）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$7,500 | 750ml · 2015 | 按页面运费规则 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/products/salon-2031) | 2026-12-11 | 2015 年份，非主价（主价取 2013 HK$7,440） |
| 香港 | Two More Glasses | HK$9,190 | 750ml · 2015 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/products/salon-2015-1x75cl) | 2026-12-11 | 2015 备选 |

#### 沙龙 梅斯尼尔白中白 1959（Salon Le Mesnil 1959）· 1959

- 内地最低：未查到
- 香港最低：HK$74,700（Two More Glasses，约 ¥63,607）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：沙龙 梅斯尼尔白中白 1959 独立卡（2026-12-13 从 salon-le-mesnil 拆出，原卡见同系列）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Two More Glasses | HK$74,700 | 750ml · 1959 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/products/salon-1959-1x75cl) | 2026-12-11 | 老年份 |

#### 沙龙 梅斯尼尔白中白 1971（Salon Le Mesnil 1971）· 1971

- 内地最低：未查到
- 香港最低：HK$31,350（Two More Glasses，约 ¥26,695）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：沙龙 梅斯尼尔白中白 1971 独立卡（2026-12-13 从 salon-le-mesnil 拆出，原卡见同系列）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Two More Glasses | HK$31,350 | 750ml · 1971 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/products/salon-1971-low-level-1x75cl) | 2026-12-11 | 来自原卡 variants |

#### 菲丽宝娜 辛特园（Philipponnat Les Cintres）· 2012

- 内地最低：未查到
- 香港最低：HK$4,400（The Vintage Club，约 ¥3,747）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | The Vintage Club | HK$4,400 | 750ml | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/champagne-philipponnat-les-cintres-2012) | 2026-12-13 | 2026-12-13 实测；Clos des Goisses 内单一地块 |

#### 雅克松 阿依·瓦泽尔园特干 2008（Jacquesson Aÿ Vauzelle Terme Extra Brut 2008）· 2008

- 内地最低：未查到
- 香港最低：HK$1,688（Kerry Wines，约 ¥1,437）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-29 | 内地无一手零售深链 |
| 香港 | Kerry Wines | HK$1,688 | 750ml · 2008 | 按页面运费规则 | 有货 | [kerrywines.com](https://www.kerrywines.com/w4k471cf8ca8.html) | 2026-12-29 | 直达商品页；Product Code W4K471CF8CA8；AG 96 |

### B2 年份顶级 Prestige Cuvée

#### 路易王妃 水晶香槟 2015（Louis Roederer Cristal 2015）· 2015

- 内地最低：¥2,303（京东 · 香槟京东自营旗舰店）
- 香港最低：HK$1,950（HK Online Wine Shop，约 ¥1,660）
- 澳门报价：MOP 2,480（ERV Wine，≈ ¥2,112）
- WS 均价：未查到
- 备注：不同年份分别列示，不合并为单一最低价。Vinothèque 为晚除渣版本，与标准版同年份并存；2004 有货，2012/2008 无公开零售。ginsbergchan 2002 Vinothèque Magnum 售罄且 1500ml 容量门不过，未收录。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥2,688 | 750ml · 2016 礼盒 | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F) | 2026-12-01 | 平台搜索页为来源页 |
| 内地 | 京东 · 香槟京东自营旗舰店 | ¥2,699 | 750ml · 2016 礼盒 | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F) | 2026-12-01 | 常卖价 ¥2,479 |
| 内地 | 京东 · 樾熠旗舰店 | ¥4,759 | 750ml · 2012 | 含税 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F) | 2026-12-01 | 2012 老年份，不作为同年份最低价比较 |
| 内地 | 京东（2026-11-11 促销记录） | ¥2,898.6 | 750ml · 2015 礼盒 | 含税 | 促销已结束 | [smzdm.com](https://m.smzdm.com/p/185888717) | 2026-12-01 | 历史促销价，未计入最低价 |
| 香港 | msquarewine.com | HK$2,180 | 750ml · 2016 礼盒 | 按页面运费规则 | 有货 | [msquarewine.com](https://msquarewine.com/product/louis-roederer-cristal-brut-2016-gift-box/) | 2026-12-16 | 礼盒装（2016，非本卡 2015；不参与主价） |
| 香港 | Millesima Hong Kong | HK$2,270 | 750ml · 2015 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/bottle-champagne.html?page=4) | 2026-12-01 | 非直达商品页 |
| 香港 | RNG Wine | HK$4,850 | 750ml · 2008 Late Release | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/categories/2008) | 2026-12-01 | 不同年份，单独列示不与 2015 合并 |
| 香港 | HK Online Wine Shop | HK$1,950 | 750ml · 2015 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/louis-roederer-cristal-2015-with-gift-box-1x75cl) | 2026-12-10 | 礼盒装；价格低于原普通版记录 HK$2,270（2026-12-01），包装状态待复核（hkonline 429 限流未核实） |
| 香港 | Burgundy Cave | HK$3,300 | 750ml · 1999 礼盒 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/louis-roederer-cristal-gift-box-1999-1-75cl-1) | 2026-12-12 | 不同年份 1999 |
| 澳门 | ERV Wine | MOP 2,480 | 750ml · 2015 礼盒 | 澳门本地配送，运费未计 | 有货 | — | 2026-12-09 | 用户提供样本；澳门本地线上酒商 |

#### 路易王妃 水晶香槟 2014（Louis Roederer Cristal 2014）· 2014

- 内地最低：未查到
- 香港最低：HK$1,890（Burgundy Cave，约 ¥1,609）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：路易王妃 水晶香槟 2014 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Burgundy Cave | HK$1,890 | 750ml · 2014 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/louis-roederer-cristal-2014-1-75cl-1) | 2026-12-10 | 来自原卡 variants |
| 香港 | HK Online Wine Shop | HK$1,980 | 750ml · 2014 | 按页面规则 | 有货 | — | 2026-12-19 | spread_hunt 补采；商品名「Louis Roederer Cristal Brut 2014 (1x75cl)」，规格由标题判定 |
| 香港 | Two More Glasses | HK$2,480 | 750ml · 2014 | 按页面规则 | 有货 | — | 2026-12-19 | spread_hunt 补采；商品名「Louis Roederer Cristal 2014 (1x75cl)」，规格由标题判定 |
| 香港 | Star4U 傳聲精品（price.com.hk） | HK$2,280 | 750ml · 2014 | 按页面规则 | 查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=554076) | 2026-11-14 | price.com.hk 平台报价；商家自更新 2026-11-14；价格来自平台聚合列表；2026-12-30 复核仍在列，商家未更新 |
| 香港 | Leighton Wine（price.com.hk） | HK$2,400 | 750ml · 2014 | 按页面规则 | 少量 | [price.com.hk](https://www.price.com.hk/product.php?p=554076) | 2026-12-28 | price.com.hk 平台报价；商家自更新 2026-12-28；价格来自平台聚合列表 |

#### 路易王妃 水晶香槟 2013（Louis Roederer Cristal 2013）· 2013

- 内地最低：未查到
- 香港最低：HK$1,980（price.com.hk 聚合，约 ¥1,686）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：路易王妃 水晶香槟 2013 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | price.com.hk 聚合 | HK$1,980 | 750ml · 2013 | 按页面运费规则 | 有货 | [price.com.hk](https://www.price.com.hk/) | 2026-12-10 | 来自原卡 variants |
| 香港 | 天玥酒莊 Moonlight Wine（price.com.hk） | HK$1,980 | 750ml · 2013 | 按页面规则 | 少量 | [price.com.hk](https://www.price.com.hk/product.php?p=523058) | 2026-12-02 | price.com.hk 平台报价；商家自更新 2026-12-02；价格来自平台聚合列表 |
| 香港 | Opak Cellar（price.com.hk） | HK$2,380 | 750ml · 2013 | 按页面规则 | 查詢 | [price.com.hk](https://www.price.com.hk/product.php?p=523058) | 2026-08-27 | price.com.hk 平台报价；商家自更新 2026-08-27；价格来自平台聚合列表；2026-12-30 复核仍在列，商家未更新 |

#### 路易王妃 水晶香槟 2012（Louis Roederer Cristal 2012）· 2012

- 内地最低：¥2,705（亿点免税 billiondf）
- 香港最低：HK$1,880（Burgundy Cave，约 ¥1,601）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：路易王妃 水晶香槟 2012 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Burgundy Cave | HK$1,880 | 750ml · 2012 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/louis-roederer-cristal-2012-1-75cl) | 2026-12-10 | 来自原卡 variants |

#### 路易王妃 水晶香槟 2009（Louis Roederer Cristal 2009）· 2009

- 内地最低：未查到
- 香港最低：HK$1,900（Burgundy Cave，约 ¥1,618）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：路易王妃 水晶香槟 2009 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Burgundy Cave | HK$1,900 | 750ml · 2009 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/louis-roederer-cristal-2009-1-75cl) | 2026-12-10 | 来自原卡 variants |

#### 路易王妃 水晶香槟 2006（Louis Roederer Cristal 2006）· 2006

- 内地最低：未查到
- 香港最低：HK$1,850（Burgundy Cave，约 ¥1,575）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：路易王妃 水晶香槟 2006 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Burgundy Cave | HK$1,850 | 750ml · 2006 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/louis-roederer-cristal-2006-1-75cl-4) | 2026-12-12 | 不同年份 2006 |

#### 路易王妃 水晶香槟 2005（Louis Roederer Cristal 2005）· 2005

- 内地最低：未查到
- 香港最低：HK$2,050（Burgundy Cave，约 ¥1,746）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：路易王妃 水晶香槟 2005 独立卡（2026-12-13 从 louis-roederer-cristal 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Burgundy Cave | HK$2,050 | 750ml · 2005 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/louis-roederer-cristal-2005-1-75cl-2) | 2026-12-12 | 不同年份 2005 |

#### 库克 年份香槟 2008（Krug Vintage 2008）· 2008（另有 2011 / 2013）

- 内地最低：未查到
- 香港最低：HK$3,780（East Power Vins 力東貿易，约 ¥3,219）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：按年份分别列示；内地无稳定公开一手零售渠道。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 | ¥4,499 | 750ml · 2008 单支 | 含税包邮 | 已售400+ | [item.jd.com](https://item.jd.com/10239082325739.html) | 2026-12-09 | 到手价（¥4,769−满减）；搜索卡 DOM，建议复核  |
| 香港 | East Power Vins 力東貿易 | HK$3,780 | 750ml · 2008 | 按页面规则 | 4 支 | [eastpowerhk.com](http://www.eastpowerhk.com/product_detail.php?id=3425) | 2026-12-07 | 直达商品页；2026-12-07 复核涨价 HK$100 |
| 香港 | Maison One | HK$3,080 起 | 750ml · 2013 | 按页面规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/) | 2026-12-01 | 不同年份，单独列示 |
| 香港 | Millesima Hong Kong | HK$2,650 | 750ml · 2011 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-krug-oaxaca.html) | 2026-12-01 | 不同年份；2006 年 HK$2,801、2008 年 HK$4,242 |
| 香港 | Burgundy Cave | HK$2,395 | 750ml · 2013 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/krug-vintage-brut-2013-1-75cl-1) | 2026-12-12 | 不同年份 2013；低于现有「3,080 起」 |
| 香港 | Burgundy Cave | HK$2,390 | 750ml · 2011 礼盒 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/krug-vintage-brut-gift-box-2011-1-75cl) | 2026-12-12 | 不同年份 2011；低于现有 2,650 |

#### 库克 年份香槟 2004（Krug Vintage 2004）· 2004

- 内地最低：未查到
- 香港最低：HK$3,180（HK Online Wine Shop，约 ¥2,708）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Krug Vintage 2004 独立卡；同系列其他年份见 Krug Vintage 2004 / 2006 / 2008 卡。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | HK Online Wine Shop | HK$3,180 | 750ml · 2004 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/krug-vintage-2004-1x75cl?_pos=1&_psq=Krug+Vintage+2004&_psid=6f01f8998&_ss=e) | 2026-12-13 | 2026-12-13 实测 |
| 香港 | Two More Glasses | HK$3,180 | 750ml · 2004 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/krug-2004-brut-1x75cl?_pos=1&_psq=Krug+Vintage+2004&_psid=645f2d113&_ss=e) | 2026-12-13 | 2026-12-13 实测 |

#### 库克 年份香槟 2006（Krug Vintage 2006）· 2006

- 内地最低：未查到
- 香港最低：HK$2,650（Burgundy Cave，约 ¥2,256）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Krug Vintage 2006 独立卡；同系列其他年份见 Krug Vintage 2004 / 2006 / 2008 卡。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Burgundy Cave | HK$2,650 | 750ml · 2006 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/krug-vintage-brut-2006-1-75cl-2?_pos=1&_psq=Krug+Vintage+2006&_psid=4d4089b34&_ss=e) | 2026-12-13 | 主价：7 站实测最低 |
| 香港 | HK Online Wine Shop | HK$3,380 | 750ml · 2006 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/krug-vintage-2006-1x75cl?_pos=1&_psq=Krug+Vintage+2006&_psid=1cf413737&_ss=e) | 2026-12-13 | 2026-12-13 实测 |
| 香港 | Two More Glasses | HK$4,280 | 750ml · 2006 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/krug-vintage-2006-1x75cl?_pos=1&_psq=Krug+Vintage+2006&_psid=f32b17e1e&_ss=e) | 2026-12-13 | 2026-12-13 实测 |

#### 库克 桃红香槟（Krug Rosé）· NV · 29ème Édition

- 内地最低：¥1,599（淘宝 · EFW世界名庄甄选）
- 香港最低：HK$2,250（msquarewine.com，约 ¥1,916）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-12 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Millesima Hong Kong | HK$2,801 | 750ml · 29ème Édition | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-krug-rose-29eme-edition-0000-c-cc-1.html) | 2026-12-18 | 2026-12-18 实测 75CL 现货；单瓶非礼盒 |
| 香港 | msquarewine.com | HK$2,380 | 750ml · 29ème 礼盒 | 按页面运费规则 | 有货 | [msquarewine.com](https://msquarewine.com/product/krug-rose-29eme-edition-gift-box/) | 2026-12-18 | 礼盒装（单瓶 750ml + 礼盒）；2026-12-18 起作主价 |
| 香港 | Maison One | HK$2,675（无货） | 750ml · 29ème Édition | 按页面运费规则 | 无货 | [hk.maisonone.com](https://hk.maisonone.com/products/krug-rose-29eme-edition) | 2026-12-12 | 无货，不计入最低价；2026-12-12 实测 products.json |

#### 库克 窖藏系列（晚除渣）（Krug Collection）· —（各年份释出）

- 内地最低：未查到
- 香港最低：HK$8,420（Vintage Grand Cru，约 ¥7,170）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Krug Collection 为酒庄晚除渣窖藏释出（非 P2；P2 属唐培里侬）。2026-12-11 VGC 核验 Collection 1995 单瓶 750ml 现货 HK$8,420（Bottle/Normal condition/库存 1/ADD TO CART，CT94），作香港主价；内地仍无可核验现货页。友誠酒藏 HK$1,504.8 未标年份且远低于常规价位，仍判疑似异常不作数；Acker 为 1.5L 且非香港本地库存，仅参考。（图为同酒庄相近款示意）

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫、酒窝网、亿点免税，均无 Collection 现货页 |
| 香港 | Vintage Grand Cru | HK$8,420 | 750ml · Collection 1995 | 按页面运费规则 | 1 瓶 In Stock | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/809-krug-collection-1995) | 2026-12-11 | Bottle/Normal condition/ADD TO CART 三关通过；CT94；晚除渣窖藏 Collection 1995 |
| 香港 | 友誠酒藏 YCS Cellars | HK$1,504.8（疑似异常） | 750ml | 按页面规则 | 香港现货 | [ycscellars.com](https://www.ycscellars.com/products/krug-collection-8) | 2026-12-01 | 远方低于 Collection 常规价位（国际市场约 US$1,000+），版面信息简略且未标年份，判为疑似异常/需人工确认，不作为最低价 |
| 香港 | Acker Hong Kong | HK$54,211 | 1979 · 1.5L | 按页面规则 | 纽约库存 | [hk.ackerwines.com](https://hk.ackerwines.com/shop-wine/producer/krug?add-to-cart=476633) | 2026-12-01 | 大瓶装且非香港本地库存，仅作参考，不参与最低价 |

#### 堡林爵 伟大年份香槟（Bollinger La Grande Année）· 2015（另有 2018）

- 内地最低：未查到
- 香港最低：HK$1,330（Lyndhurst Wine，约 ¥1,132）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：按年份分别列示；内地无稳定公开一手零售渠道。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫、酒窝网，未见表价明确的 LGA 现货 |
| 香港 | HKairport Shop | HK$1,190（原价 HK$1,400） | 750ml · 2015 | 机场店，离港自取 | 有货 | [hkairportshop.com](https://hkairportshop.com/eshop_en/mgs_bollinger) | 2026-12-01 | 非直达商品页（品牌页） |
| 香港 | 屈臣氏酒窖 Watson's Wine（媒体稿标注） | HK$1,500 | 750ml · 2018 | — | 限量礼盒 2026-07 起门店发售 | — | 2026-12-01 | 不同年份；媒体稿标注售价，未取得商品页，需人工确认｜2026-12-18 体检：链接不可达（连接超时），链接已移除 |
| 香港 | Vintage Grand Cru | HK$2,860 | 750ml · 1990 | 按页面规则 | 11 支 | [vintagegrandcru.com](http://www.vintagegrandcru.com/portfolio/others) | 2026-12-01 | 老年份，单独列示 |

#### 堡林爵 晚除渣年份香槟（Bollinger R.D. (Récemment Dégorgé)）· 2008

- 内地最低：未查到
- 香港最低：HK$3,000（Jebsen Wines & Spirits 捷成，约 ¥2,555）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 | ¥2,269 | 750ml · 2008 单支 | 含税包邮 | 有货 | [item.jd.com](https://item.jd.com/10136065567947.html) | 2026-12-09 | 新人价（¥2,399−首购礼金10−每500减30）；搜索卡 DOM，建议复核  |
| 香港 | Jebsen Wines & Spirits 捷成 | HK$3,000 | 750ml · 2008 · 3rd Disgorgement | 按页面运费规则 | 有货 | [jebsenwinesandspirits.com](https://jebsenwinesandspirits.com/products/bollinger-r-d-2008-3rd-disgorgement-750ml) | 2026-12-18 | 2026-12-18 补采，全站搜索命中 |
| 香港 | RNG Wine | HK$2,350 | 750ml · 2008 | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/categories/2008) | 2026-12-01 | 非直达商品页 |
| 香港 | The Club（HKTV 会员平台） | HK$1,968 | 750ml · 2008 | 按平台运费 | 有货 | [shop.theclub.com.hk](https://shop.theclub.com.hk/bollinger-r-d-extra-brut-2008-cr-jb-bol-rdeb) | 2026-12-01 | 需指定信用卡/The Club 会员资格，属会员价，未计入最低价 |
| 香港 | HKairport Shop | HK$2,980 | 750ml · 2008 | 机场店自取 | 有货 | [hkairportshop.com](https://hkairportshop.com/eshop_en/mgs_bollinger) | 2026-12-01 | 非直达商品页 |
| 香港 | Vintage Grand Cru | HK$3,400 | 750ml · 1996 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/portfolio?region=champagne) | 2026-12-12 | 不同年份 1996；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页 |
| 香港 | Vintage Grand Cru | HK$2,650 | 750ml · 1997 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/portfolio?region=champagne) | 2026-12-12 | 不同年份 1997；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页 |

#### 唐培里侬 P2 二度绽放 2008（Dom Pérignon P2 · Plénitude 2 2008）· 2008

- 内地最低：未查到
- 香港最低：HK$3,850（msquarewine.com，约 ¥3,278）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：P2（Deuxième Plénitude）为唐培里侬的晚除渣系列；库克并无官方 P2 产品线，库克对应款为 Krug Collection。（图为同酒庄相近款示意）

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 亿点免税 billiondf | ¥3,052.37（无货） | 750ml 礼盒 · P2 | 包邮包税 | 无货 | [billiondf.com](https://www.billiondf.com/brand/brand_skus?brand_id=376) | 2026-12-01 | 无货，不计入最低价 |
| 内地 | 亿点免税 billiondf | ¥3,385 | 750ml · P2 | 包邮包税 | 库存待确认 | [billiondf.com](https://www.billiondf.com/brand/brand_skus?brand_id=376) | 2026-12-01 | 页面未明确现货，需人工确认后使用 |
| 内地 | 亿点免税 billiondf | ¥3,180（无货） | 750ml · P2 | 包邮包税 | 无货 | [billiondf.com](https://www.billiondf.com/brand/brand_skus?brand_id=376) | 2026-12-01 | 无货 |
| 香港 | 屈臣氏酒窖 Watson's Wine | 已下架 | 750ml · 2006 礼盒 | — | 已下架（Item No Longer Available） | — | 2026-12-07 | 2026-12-07 复核：商品已停售｜2026-12-18 体检：原页 410 永久删除，链接已移除 |
| 香港 | Millesima Hong Kong | HK$3,855 | 750ml · 2008 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-2008.html) | 2026-12-01 | 2008 礼盒装 HK$3,939；2000 年 HK$4,432 |
| 香港 | RNG Wine | HK$3,880 | 750ml · 2008 | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/categories/2008) | 2026-12-01 | 原价 HK$4,380，现价 HK$3,880 |
| 香港 | Burgundy Cave | HK$4,080 | 750ml · 2008 礼盒 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/dom-perignon-p2-plenitude-brut-gift-box-2008-1-75cl) | 2026-12-09 | 2008 礼盒装，补空缺；直达商品页  |
| 香港 | msquarewine.com | HK$3,850 | 750ml · 2008 礼盒 | 按页面运费规则 | 有货 | [msquarewine.com](https://msquarewine.com/product/dom-perignon-plenitude-p2-2008-gift-box/) | 2026-12-16 | 礼盒装（非单瓶，不参与主价） |
| 香港 | Vintage Grand Cru | HK$3,710 | 750ml · 2008 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/1372-dom-perignon-p2-2008) | 2026-12-12 | 渠道参考价（B 类） |

#### 唐培里侬 P2 二度绽放 2003（Dom Pérignon P2 · Plénitude 2 2003）· 2003

- 内地最低：未查到
- 香港最低：HK$3,300（Vintage Grand Cru，约 ¥2,810）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：唐培里侬 P2 二度绽放 2003 独立卡（2026-12-13 从 dom-perignon-p2 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Vintage Grand Cru | HK$3,300 | 750ml · 2003 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/1372-dom-perignon-p2-2003) | 2026-12-12 | 不同年份 2003；渠道参考价 |

#### 唐培里侬 P2 二度绽放 2000（Dom Pérignon P2 · Plénitude 2 2000）· 2000

- 内地最低：未查到
- 香港最低：HK$3,520（Vintage Grand Cru，约 ¥2,997）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：唐培里侬 P2 二度绽放 2000 独立卡（2026-12-13 从 dom-perignon-p2 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Vintage Grand Cru | HK$3,520 | 750ml · 2000 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/1372-dom-perignon-p2-2000) | 2026-12-12 | 不同年份 2000；渠道参考价 |

#### 唐培里侬 P2 二度绽放 1999（Dom Pérignon P2 · Plénitude 2 1999）· 1999

- 内地最低：未查到
- 香港最低：HK$5,050（Ginsberg Chan，约 ¥4,300）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：唐培里侬 P2 二度绽放 1999 独立卡（2026-12-13 从 dom-perignon-p2 拆出）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$5,050 | 750ml · 1999（标题1999 / handle 2001，年份存疑） | 按页面运费规则 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/products/dom-perignon-p2-2001) | 2026-12-12 | 不同年份 1999；标题与 handle 年份不 |

#### 巴黎之花 美丽时光年份香槟（Perrier-Jouët Belle Époque）· 2013

- 内地最低：¥1,333.4（京东 · 名庄葡萄酒自营旗舰店）
- 香港最低：HK$1,349（HK Online Wine Shop，约 ¥1,149）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份（2013/2014）分别列示。内地主价 1,333.44 为京东自营 2014 版（2026-12-14）；明细 ¥1,680（樾熠旗舰店，2026-12-01，未标年份）与 ¥2,079（自营 2014 礼盒）分属不同店铺/包装，价差不代表同款。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 樾熠旗舰店 | ¥1,680 | 750ml | 含税 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%BE%8E%E4%B8%BD%E6%97%B6%E5%85%89) | 2026-12-01 | 平台搜索页为来源页；年份未标（仅 750ml），仅参考、不参与主价判定 |
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥2,079 | 750ml · 2014 礼盒 | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%BE%8E%E4%B8%BD%E6%97%B6%E5%85%89) | 2026-12-01 | 常卖价 ¥2,168；自营礼盒装 |
| 香港 | msquarewine.com | HK$1,430 | 750ml · 2014 Rosé 礼盒 | 按页面运费规则 | 有货 | [msquarewine.com](https://msquarewine.com/product/perrier-jouet-belle-epoque-rose-gift-box-2014/) | 2026-12-16 | 礼盒装（Rosé 2014，非本卡 2013 普通版；不参与主价） |
| 香港 | Millesima Hong Kong | HK$1,891 | 750ml · 2013 GreenBox + 2 杯 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/bottle-champagne.html?page=4) | 2026-12-01 | 非直达商品页 |
| 香港 | HK Online Wine Shop | HK$1,349 | 750ml · 2013 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/perrier-jouet-belle-epoque-2013-1x75cl) | 2026-12-15 | 直达商品页；2026-12-15 复核 HK$1,349（12-10 为 1,249，已上调） |

#### 凯歌 年份香槟（Veuve Clicquot Vintage Brut）· 2015

- 内地最低：未查到
- 香港最低：HK$560（Maison One，约 ¥477）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：年份香槟，2015 年（另有其他年份分别列示）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-12 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Maison One | HK$560 | 750ml · 2015 | 按页面运费规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/products/veuve-clicquot-vintage-2015) | 2026-12-12 | 2026-12-12 实测 |

#### 凯歌 年份桃红（Veuve Clicquot Vintage Rosé）· 2015

- 内地最低：未查到
- 香港最低：HK$605（Maison One，约 ¥515）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：年份桃红。桃红无对应 styleTag，按既有约定归入「混酿」。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-12 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Maison One | HK$605 | 750ml · 2015 | 按页面运费规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/products/veuve-clicquot-vintage-rose-2015) | 2026-12-12 | 2026-12-12 实测 |

#### 凯歌 贵妇桃红（Veuve Clicquot La Grande Dame Rosé）· 2012（另有 2006）

- 内地最低：未查到
- 香港最低：HK$2,005（Maison One，约 ¥1,707）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份分别列示。2012 为主价口径，2006 在 offers。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-12 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Maison One | HK$2,005 | 750ml · 2012 | 按页面运费规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/products/veuve-clicquot-la-grande-dame-2012-rose) | 2026-12-12 | 2026-12-12 实测 |
| 香港 | Maison One | HK$1,920 | 750ml · 2006 | 按页面运费规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/products/veuve-clicquot-la-grande-dame-2006-rose) | 2026-12-12 | 2026-12-12 实测；不同年份 |

#### 凯歌 贵妇年份香槟（Veuve Clicquot La Grande Dame）· 2015（另有 2018）

- 内地最低：¥1,104（亿点免税 billiondf）
- 香港最低：HK$1,550（Lyndhurst Wine，约 ¥1,320）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份分别列示。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫；仅见葡萄酒资讯网 1998 年参考价 ¥1,689，非售卖页 |
| 香港 | Lyndhurst Wine | HK$1,550 | 750ml · 2015 | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/collections/veuve-clicquot) | 2026-12-01 | 直达系列页 |
| 香港 | HK Liquor Store | HK$1,588 | 750ml · 2018 无盒 | 按页面运费规则 | 有货 | [hkliquorstore.com](https://hkliquorstore.com/shop?order=name+desc&category=102) | 2026-12-01 | 2018 带盒 HK$1,648；不同年份单独列示 |
| 香港 | Maison One | HK$1,600 | 750ml · 2018 | 按页面规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/) | 2026-12-01 | 非直达商品页 |

#### 泰亭哲 香槟伯爵白中白（Taittinger Comtes de Champagne Blanc de Blancs）· 2015（另有 2012 / 2006）

- 内地最低：¥1,598（淘宝 · Wine Beacon白月光）
- 香港最低：HK$1,130（Lyndhurst Wine，约 ¥962）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份分别列示，不合并最低价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫；仅见 2024 年 ¥2,260 促销记录与淘宝“¥3,480 起”无法核验 |
| 香港 | Lyndhurst Wine | HK$1,200 | 750ml · 2015 | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/collections/taittinger/products/taittinger-champagne-comtes-de-champagne-blanc-de-blancs-2015) | 2026-12-07 | 直达商品页；2026-12-07 复核价 |
| 香港 | Major Cellar | HK$1,380 | 750ml · 2006 | 按页面运费规则 | 有货 | [majorcellar.com](https://majorcellar.com/product/default/lastest?category=5&page=62&per-page=12&show=12) | 2026-12-01 | 老年份，单独列示 |
| 香港 | Millesima Hong Kong | HK$9,755 | 750ml · 2012 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/bottle-champagne.html?page=4) | 2026-12-01 | 2014 年 HK$9,027；该渠道定价显著偏高，仅作参考 |
| 香港 | Vintage Grand Cru | HK$2,920 | 750ml · 1995 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/portfolio?region=champagne) | 2026-12-12 | 不同年份 1995；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页 |

#### 罗兰百悦 盛世香槟（Laurent-Perrier Grand Siècle）· N°25（多年份混酿，无年份）

- 内地最低：未查到
- 香港最低：HK$1,440（Two More Glasses，约 ¥1,226）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：本款为无年份顶级款（多年份混酿），按需求注明“顶级款 / 多年份混酿”；N°25 与 N°26 为不同 Iteration，分别列示。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫、酒窝网，无 Grand Siècle 现货页 |
| 香港 | Two More Glasses | HK$1,440 | 750ml · N°25 | 含税 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/products/laurent-perrier-grand-siecle-n25-nv-1x75cl) | 2026-12-01 | 直达商品页 |
| 香港 | Lyndhurst Wine | HK$1,780 | 750ml · N°26 | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/) | 2026-12-01 | N°26 较新批次，单独列示 |
| 香港 | HK Online Wine Shop | HK$1,798 | 750ml · N°26 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/zh/products/laurent-perrier-grand-siecle-n26-nv-1x75cl) | 2026-12-01 | 直达商品页 |

#### 哈雪 千年白中白年份香槟（Charles Heidsieck Blanc des Millénaires）· 2004（另有 2017）

- 内地最低：未查到
- 香港最低：HK$1,714（HK Online Wine Shop，约 ¥1,459）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份分别列示。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫，无 Blanc des Millénaires 现货页 |
| 香港 | HK Online Wine Shop | HK$1,714 | 750ml · 2004 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/charles-heidsieck-blanc-des-millenaires-2004-1x75cl) | 2026-12-13 | 2026-12-13 复核直达商品页 |
| 香港 | Wine Please HK | HK$1,750 | 750ml · 2017 | 按页面运费规则 | 有货 | [winepleasehk.com](https://winepleasehk.com/collections/new) | 2026-12-01 | 带礼盒 HK$2,050；不同年份单独列示 |
| 香港 | Sovy（二级市场） | HK$5,524 | 750ml · 1990 | 香港免税 | 已售出 | [sovy-net.com](http://sovy-net.com/winesrv/salesitem/6a74b7646faeb04a0656ae11/Charles-Heidsieck/La-Collection-Crayeres-Blanc-des-Millenaires/1990) | 2026-12-01 | 二手/已售，按规则排除，不参与最低价 |
| 香港 | Wine Please HK | HK$1,240 | 750ml · 2007 | 按页面运费规则 | 有货 | [winepleasehk.com](https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2007) | 2026-12-09 | 不同年份，单独列示  |
| 香港 | Wine Please HK | HK$1,400 | 750ml · 2017 | 按页面运费规则 | 有货 | [winepleasehk.com](https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2017) | 2026-12-09 | 不同年份，单独列示  |
| 香港 | Two More Glasses | HK$1,746 | 750ml · 2017 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/charles-heidsieck-blanc-des-millenaires-2017-1x75cl) | 2026-12-11 | 2017 备选渠道；主价为 2004 HK$1,680，主价不动 |
| 香港 | Wine Please HK | HK$1,400 | 750ml · 2017 | 按页面运费规则 | 有货 | [winepleasehk.com](https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2017) | 2026-12-13 | 2026-12-13 实测；不同年份 |
| 香港 | Wine Please HK | HK$1,451 | 750ml · 2014 | 按页面运费规则 | 有货 | [winepleasehk.com](https://winepleasehk.com/products/charles-heidsieck-blanc-des-millenaires-2014) | 2026-12-13 | 2026-12-13 实测；不同年份 |

#### 朗颂 贵族特酿年份香槟（Lanson Noble Cuvée Brut Millésimé）· 2008

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：按需求优先查 Noble Cuvée Brut；Clos Lanson 未查到可核验公开报价。（图为同酒庄相近款示意）

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫，无 Noble Cuvée 现货页 |
| 香港 | RNG Wine | HK$1,280 | 750ml · 2008 | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/categories/2008) | 2026-12-01 | 非直达商品页；Clos Lanson 未查到公开一手报价 |

#### 蒂姿 致敬威廉·蒂姿（Deutz Hommage à William Deutz）· 2015

- 内地最低：未查到
- 香港最低：HK$1,415（Cellar Door Wine，约 ¥1,205）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | Cellar Door Wine | HK$1,415 | 750ml | 按页面运费规则 | 有货 | [cellar-door.wine](https://cellar-door.wine/products/champagne-deutz-cuvee-hommage-a-william-deutz-pinot-noir-cote-glaciere-brut-2015) | 2026-12-13 | 2026-12-13 实测；同庄顶级款 |

#### 蒂姿 蒂姿之爱白中白（Deutz Amour de Deutz Blanc de Blancs）· 2013

- 内地最低：未查到
- 香港最低：HK$1,920（Cellar Door Wine，约 ¥1,635）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | Cellar Door Wine | HK$1,920 | 750ml | 按页面运费规则 | 有货 | [cellar-door.wine](https://cellar-door.wine/search?q=Amour+de+Deutz) | 2026-12-13 | 2026-12-13 实测；同庄白中白年份款 |

#### 菲丽宝娜 永恒珍藏特干型（Philipponnat Reserve Perpetuelle Brut）· NV

- 内地最低：未查到
- 香港最低：HK$450（The Vintage Club，约 ¥383）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | The Vintage Club | HK$450 | 750ml | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/philipponnat-reserve-perpetuelle-brut) | 2026-12-13 | 2026-12-13 实测；同庄入门款 |

#### 路易王妃 水晶香槟 2016（Louis Roederer Cristal 2016）· 2016

- 内地最低：未查到
- 香港最低：HK$2,250（bidvino.com，约 ¥1,916）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售 |
| 香港 | bidvino.com | HK$2,250 | 750ml | 按页面运费规则 | 有货 | [bidvino.com](https://bidvino.com/products/louis-roederer-cristal-brut-vintage-2017) | 2026-12-23 | 2026-12-23 实测；裸瓶无盒（标题与 SKU=2016，URL slug 为 2017，以标题/SKU 为准） |

#### 杜洛儿 香妃 2002（Duval-Leroy Femme de Champagne 2002）· 2002

- 内地最低：未查到
- 香港最低：HK$2,308（Millesima Hong Kong，约 ¥1,965）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售深链 |
| 香港 | Millesima Hong Kong | HK$2,308 | 750ml · 2002 | 按页面运费规则 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-duval-leroy-femme-de-champagne-grand-cru-2002.html) | 2026-12-23 | 直达商品页 In-Stock；Brut Nature 0 补糖 |

### C 小农香槟（三梯队）

**第一梯队**

#### 雅克·瑟洛斯 年份特干（Jacques Selosse Extra Brut Millésimé）· 2013

- 内地最低：未查到
- 香港最低：HK$12,690（Vintage Grand Cru，约 ¥10,806）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：高阶款 V.O./Rosé/Ambonnay/Carelles/Millésimé 2010 经 VGC 逐条核实（Bottle/Normal condition/In Stock）后入库 variants；Substance 全渠道售罄 p:0；Initial 独立主条目 jacques-selosse-initial 主价 HK$3,650 不动，VGC HK$3,970 作其备选。DUBL ESSE 为合作款（非自家香槟），Ratafia 为 70cl 利口酒，均不收录。2004 除渣款有品相瑕疵（Imperfect Label），单列瑕疵块不参与比价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Vintage Grand Cru | HK$11,850 | 750ml · 2013 | 按页面运费规则 | 有货（8 瓶） | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/1180-jacques-selosse-millesime-2013) | 2026-12-11 | 主价；Bottle/Normal condition/In Stock；RP96 |
| 香港 | Ginsberg Chan | HK$12,690 | 750ml · 2013 | 含税 | 有货（库存 4） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-extra-brut-premier-cru-millesime-2014) | 2026-12-11 | 原主价（2026-12-11 入库），VGC 同年份 HK$11,850 更低，降为备选；原价 HK$14,100 折后 |
| 香港 | Burgundy Cave | HK$8,500 | 750ml · 2004 除渣 · 标签瑕疵 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/jacques-selosse-extra-brut-blanc-de-blancs-grand-cru-disgorged-2004-imperfect-label-nv-1-75cl) | 2026-12-11 | 品相瑕疵（Imperfect Label），进瑕疵块，不参与主价/跨版本最低 |
| 香港 | Vintage Grand Cru | HK$12,950 | 750ml · 2010 | 按页面运费规则 | 有货 | [vintagegrandcru.com](https://www.vintagegrandcru.com/portfolio?region=champagne) | 2026-12-12 | 不同年份 2010；渠道参考价｜2026-12-18 体检：原商品页 404，改指香槟目录页 |

#### 欧格丽 克雷耶尔园（Egly-Ouriet Les Crayères）· NV

- 内地最低：未查到
- 香港最低：HK$2,050（Ginsberg Chan，约 ¥1,746）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：此款为 NV 无年份，不同除渣批次/基酒年份见 variants。Egly 其他酒款（Les Vignes de Vrigny / Les Vignes de Bisseuil / Les Prémices / Grand Cru Millésime 等）非 Les Crayères，不混入本款。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$2,050 | 750ml · Les Crayeres BdB NV | 按页面运费规则 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/products/egly-ouriet-les-crayeres-blanc-de-noirs-grand-cru-extra-brut-nv) | 2026-12-11 | 主价；NV 无年份 |
| 香港 | Lyndhurst Wine | HK$2,300 | 750ml · Base 2017 | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/egly-ouriet-blanc-de-noirs-vieilles-vignes-grand-cru-brut) | 2026-12-18 | 2026-12-18 实测 available |
| 香港 | HK Online Wine Shop | HK$2,376 | 750ml · Base 2017 | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/egly-ouriet-blanc-de-noirs-vieilles-vignes-grand-cru-brut-base-2017-1x75cl) | 2026-12-18 | 2026-12-18 实测 available |
| 香港 | Two More Glasses | HK$2,475 | 750ml · Base 2017 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/egly-ouriet-blanc-de-noirs-vieilles-vignes-grand-cru-brut-base-2017-1x75cl) | 2026-12-18 | 2026-12-18 suggest 显示有货（商品页对脚本 403，用户浏览器可开） |
| 香港 | kingswine.hk | HK$2,640 | 750ml · Base 2014 | 按页面运费规则 | 售罄（sold out） | [kingswine.hk](https://kingswine.hk/products/33417900000btb2014) | 2026-12-18 | 2026-12-18 实测售罄 |

#### 雅克·瑟洛斯 初始白中白香槟（Jacques Selosse Initial Blanc de Blancs Brut）· NV（各批次除渣日不同）

- 内地最低：未查到
- 香港最低：HK$3,650（East Power Vins 力東貿易，约 ¥3,108）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：小农香槟受批次/除渣日影响极大，不同批次分别列示。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥4,999 | 750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E7%91%9F%E6%B4%9B%E6%96%AF%20%E6%9C%80%E5%88%9D%E7%99%BD%E4%B8%AD%E7%99%BD%E9%A6%99%E6%A7%9F) | 2026-12-01 | 平台搜索页为来源页 |
| 香港 | East Power Vins 力東貿易 | HK$3,650 | 750ml | 按页面规则 | 6 支 | [eastpowerhk.com](http://www.eastpowerhk.com?lang_id=2/) | 2026-12-01 | 非直达商品页 |
| 香港 | 12 Bottles（Cuvées） | HK$3,900 | 750ml · 2025 除渣 | 按页面运费规则 | 有货 | [12-bottles.odoo.com](https://12-bottles.odoo.com/shop/wine-sparkling-5/nyeti01-16-0750-nyetimber-blanc-de-blancs-2016-6845) | 2026-12-01 | 批次（除渣日）不同，单独列示 |
| 香港 | Ginsberg Chan | HK$4,300 | 750ml | 含税；满 HK$3,000 免运 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/collections/jacques-selosse/products/jacques-selosse-brut-initial-nv-35) | 2026-12-01 | 直达商品页 |
| 香港 | Solera | HK$4,500 | 750ml · 2020 | 满 HK$2,000 免运 | 9 支 | [solera.com.hk](https://www.solera.com.hk/jacques-selosse-initial-2020-750ml.html) | 2026-12-01 | 直达商品页 |
| 香港 | Vintage Grand Cru | HK$3,970 | 750ml · NV (BdB) | 按页面运费规则 | 有货（36 瓶） | [vintagegrandcru.com](https://www.vintagegrandcru.com/wines/1656-jacques-selosse-initial-blanc-de-blancs-nv-0) | 2026-12-11 | 备选；Bottle/Normal condition/In Stock 已核实；高于当前主价 HK$3,650，主价不动 |

#### 欧格丽 初酿特干型香槟（Egly-Ouriet Les Prémices Extra Brut）· NV

- 内地最低：未查到
- 香港最低：HK$530（Lyndhurst Wine，约 ¥451）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东第三方所售 ¥1,599 为 Les Vignes de Bisseuil 一级园，非 Les Prémices，不可混用 |
| 香港 | Lyndhurst Wine | HK$530 | 750ml | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/egly-ouriet-les-premices-brut) | 2026-12-18 | 2026-12-18 实测 available；主价 |
| 香港 | 友和 YOHO（云窖供货） | HK$540 | 750ml | 满 HK$800 免运 | 现货 3–5 工作日 | [yohohongkong.com](https://www.yohohongkong.com/zh-cn/product/211292) | 2026-12-01 | 原价 HK$594 |
| 香港 | kingswine.hk | HK$588 | 750ml · 单瓶 | 按页面运费规则 | 有货 | [kingswine.hk](https://kingswine.hk/products/champagne-egly-ouriet-les-premices-brut-nv-330163610075) | 2026-12-18 | 2026-12-18 实测 available |
| 香港 | The Vintage Club | HK$1,320 | 1.5L · Magnum | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/egly-ouriet-les-premices-nv-magnum-1-5l) | 2026-12-18 | 1 x 1.5L 单支；同站 3×1.5L 箱装 HK$3,762（此前误记为 1.5L 单支价，已修正） |

#### 欧格丽 比塞伊一级园（Egly-Ouriet Les Vignes de Bisseuil 1er Cru）· NV

- 内地最低：未查到
- 香港最低：HK$748（HK Online Wine Shop，约 ¥637）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-14 新增卡。Les Vignes de Bisseuil 为 1er Cru 单一园（Bisseuil 村），70% Chardonnay + 15% Pinot Noir + 15% Meunier。与 Les Prémices / Les Vignes de Vrigny / Les Crayères 均非同一酒款，不可混用。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | HK Online Wine Shop | HK$748 | 750ml · NV（Dig. 2026） | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/egly-ouriet-1er-cru-les-vignes-de-bisseuil-dig-2026-1x75cl) | 2026-12-18 | 2026-12-18 补采，全站搜索命中（单瓶，非整箱） |
| 香港 | Two More Glasses | HK$778 | 750ml · NV（Dig. 2026） | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/egly-ouriet-1er-cru-les-vignes-de-bisseuil-dig-2026-1x75cl) | 2026-12-18 | 2026-12-18 suggest 显示有货 |
| 香港 | The Vintage Club | HK$3,900 / 整箱6瓶 | 6 x 75cl · 折单瓶 HK$650 | 按页面运费规则 | 售罄（sold out） | [thevintageclub.hk](https://thevintageclub.hk/products/egly-ouriet-les-vignes-de-bisseuil-1er-cru-nv) | 2026-12-18 | SKU: VSSK-03156-Case (6 x 75CL)；划线原价 HK$700/瓶 |

#### 雅克·瑟洛斯 原版白中白（Jacques Selosse Version Originale (V.O.) Blanc de Blancs Grand Cru）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。V.O. = Version Originale，葡萄来自 Avize 坡度更高的地块，风格比 Initial 更内敛、更追求纯粹；香港无现货，仅有历史挂单。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$3,850 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-v-o-blanc-de-blancs-grand-cru-nv-14) | 2026-12-18 | 7 条挂单里的中位价 |
| 香港 | Ginsberg Chan | HK$4,300 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-v-o-blanc-de-blancs-grand-cru-nv-19) | 2026-12-18 | 另有 extra-brut 同名挂单同价 |
| 香港 | Ginsberg Chan | HK$4,500 | 750ml · Extra Brut | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-extra-brut-v-o-grand-cru-nv-3) | 2026-12-18 | 7 条挂单里的最高价 |
| 香港 | Ginsberg Chan | HK$1,900 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-v-o-blanc-de-blancs-grand-cru-nv-7) | 2026-12-18 | 价格显著低于其余 6 条（疑旧价或规格差异），未核实前不作参考 |

#### 雅克·瑟洛斯 本质特级园（Jacques Selosse Substance Grand Cru (Solera)）· NV（索雷拉）

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。酒庄标志款：索雷拉系统（1986 年起）逐年补入新酒，氧化风格，蜂蜜/干杏/坚果；香港常年无现货，主要走配额与二级市场。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$2,250 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-brut-substance-grand-cru-nv-4) | 2026-12-18 | 10 条挂单最低价 |
| 香港 | Ginsberg Chan | HK$2,800 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-brut-substance-grand-cru-nv-8) | 2026-12-18 | 同价另有 -7 / -10 两条 |
| 香港 | Ginsberg Chan | HK$2,900 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-brut-substance-grand-cru-nv-16) | 2026-12-18 | 同价另有 -15 |
| 香港 | Ginsberg Chan | HK$6,100 | 750ml · Extra Brut | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-extra-brut-substance-grand-cru-nv-31) | 2026-12-18 | 10 条挂单最高价，疑较早批次 |

#### 雅克·瑟洛斯 桃红特级园（Jacques Selosse Brut Rose Grand Cru）· NV

- 内地最低：未查到
- 香港最低：HK$6,380（Burgundy Cave，约 ¥5,433）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Selosse 桃红被行内视作最稀有的粉红香槟之一（Ambonnay 黑皮诺为主）；补糖按 Extra Brut 记（酒庄整体低补糖），商品页标 Brut，待官方页核实。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Burgundy Cave | HK$6,380 | 750ml · NV（Disg. 2014） | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/jacques-selosse-brut-rose-disgorged-2014-nv-1-75cl) | 2026-12-18 | 主价；1*75cl，2014 除渣 |
| 香港 | Ginsberg Chan | HK$5,950 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-brut-rose-nv-1) | 2026-12-18 | 未标除渣年份 |

#### 雅克·瑟洛斯 山麓单一园（Jacques Selosse Sous le Mont (Lieu-Dit) Extra Brut）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Sous le Mont 位于 Mareuil-sur-Ay，黑皮诺为主的黑中白；渠道标题对级别写法不一（Grand Cru / Premier Cru），本卡按地块所在村记 Premier Cru。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$5,400 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-extra-brut-sous-le-mont-grand-cru-nv) | 2026-12-18 | 标题写 Grand Cru；地块实属 Mareuil-sur-Ay 一级园，见 notes |
| 香港 | Ginsberg Chan | HK$5,900 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-extra-brut-sous-le-mont-premier-cru-nv) | 2026-12-18 | 标题写 Premier Cru，与本卡口径一致 |
| 香港 | Ginsberg Chan | HK$6,100 | 750ml · NV | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/jacques-selosse-extra-brut-substance-grand-cru-nv-3) | 2026-12-18 | 同系列更高挂单 |

#### 雅克·瑟洛斯 尚特琳单一园（Jacques Selosse Les Chantereines (Lieu-Dit) Blanc de Blancs）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Avize 特级园单一地块（白中白），2010 年起推出的 6 款 Lieux-Dits 之一；香港无零售渠道。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|

#### 雅克·瑟洛斯 卡雷勒单一园（Jacques Selosse Les Carelles (Lieu-Dit) Blanc de Blancs）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Le Mesnil-sur-Oger 特级园单一地块（白中白），6 款 Lieux-Dits 之一。同名地块另有 Leclerc-Briant 出品，非 Selosse，不可混用。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|

#### 雅克·瑟洛斯 沙隆之路单一园（Jacques Selosse Chemin de Chalons (Lieu-Dit) Blanc de Blancs）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Oger 特级园单一地块（白中白），6 款 Lieux-Dits 之一；香港无零售渠道。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|

#### 雅克·瑟洛斯 法隆坡单一园（Jacques Selosse La Cote Faron (Lieu-Dit) Blanc de Noirs）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Ay 特级园单一地块（黑中白），6 款 Lieux-Dits 之一；香港无零售渠道。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|

#### 雅克·瑟洛斯 园末单一园（Jacques Selosse Le Bout du Clos (Lieu-Dit) Blanc de Noirs）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Ambonnay 特级园单一地块（黑中白），6 款 Lieux-Dits 之一；香港无零售渠道。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|

#### 欧格丽 维里尼一级园（Egly-Ouriet Les Vignes de Vrigny 1er Cru）· NV

- 内地最低：未查到
- 香港最低：HK$680（Lyndhurst Wine，约 ¥579）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-14 新增卡。Les Vignes de Vrigny 为 1er Cru 单一园（Vrigny 村），100% Pinot Meunier 黑中白。与 Roger Coulon 'Esprit de Vrigny' 是同村不同酒庄，不可混用。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Lyndhurst Wine | HK$680 | 750ml · 单瓶 | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/egly-ouriet-les-vignes-de-vrigny-1er-cru) | 2026-12-18 | 2026-12-18 实测 available；主价改用它 |
| 香港 | Ginsberg Chan | HK$690 | 750ml · 单瓶 | 按页面运费规则 | 售罄（sold out） | [ginsbergchan.com](https://ginsbergchan.com/products/egly-ouriet-les-vignes-de-vrigny-extra-brut-1er-cru-nv-7) | 2026-12-18 | 原主价；2026-12-18 实测仍售罄 |
| 香港 | kingswine.hk | HK$810 | 750ml · Base 2017 | 按页面运费规则 | 售罄（sold out） | [kingswine.hk](https://kingswine.hk/products/33453150000btb2017) | 2026-12-18 | 2026-12-18 实测售罄 |
| 香港 | The Vintage Club | HK$620 | 750ml · 单瓶 | 按页面运费规则 | 售罄（sold out） | [thevintageclub.hk](https://thevintageclub.hk/products/egly-ouriet-les-vignes-de-vrigny-1er-cru-nv) | 2026-12-18 | 2026-12-18 实测售罄；整箱 6×75cl 亦售罄 |

#### 欧格丽 特级园经典干型（Egly-Ouriet Brut Grand Cru (Tradition / Extra Brut)）· NV

- 内地最低：未查到
- 香港最低：HK$850（Ginsberg Chan，约 ¥724）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Brut Grand Cru 是酒庄基石款（香港渠道常称 Brut Tradition / Extra Brut），混酿自 Ambonnay / Bouzy / Verzenay 等特级村，黑皮诺约 70%。与 Les Crayères（Ambonnay 老藤单一地块）不是同一款，不可合并最低价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$850 | 750ml · NV | 按页面运费规则 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/products/egly-ouriet-grand-cru-brut-nv-6) | 2026-12-18 | 主价；商品页 Default Title 单瓶，实测 available |
| 香港 | kingswine.hk | HK$950 | 750ml · Tradition Grand Cru | 按页面运费规则 | 有货 | [kingswine.hk](https://kingswine.hk/products/champagne-egly-ouriet-tradition-grand-cru-brut-nv-330129310075) | 2026-12-18 | 同款另称 Tradition Grand Cru Brut，香港渠道命名差异 |
| 香港 | The Vintage Club | HK$750 | 750ml · Base 2015 / Disg. 2020 | 按页面运费规则 | 售罄（sold out） | [thevintageclub.hk](https://thevintageclub.hk/products/egly-ouriet-champagne-grand-cru-brut-nv-base-15-disg-jul-2020) | 2026-12-18 | 单瓶与 6×75cl 箱装均售罄 |

#### 欧格丽 年份特级园 2016（Egly-Ouriet Brut Millesime Grand Cru 2016）· 2016

- 内地最低：未查到
- 香港最低：HK$3,050（Ginsberg Chan，约 ¥2,597）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。年份香槟只在优秀年份生产；2016 为酒庄近年代表作之一。年份款单独列卡，不与 NV 款混算最低价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$3,050 | 750ml · 2016 | 按页面运费规则 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/products/egly-ouriet-grand-cru-extra-brut-millesime-2016) | 2026-12-18 | 主价；2026-12-18 实测 available |

#### 欧格丽 年份特级园 2014（Egly-Ouriet Brut Millesime Grand Cru 2014）· 2014

- 内地最低：未查到
- 香港最低：HK$4,100（Ginsberg Chan，约 ¥3,491）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。2014 年份特级园；与 2016 分列两张卡（年份差异大，不合并最低价）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Ginsberg Chan | HK$4,100 | 750ml · 2014 | 按页面运费规则 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/products/egly-ouriet-grand-cru-millesime-extra-brut-2014) | 2026-12-18 | 主价；2026-12-18 实测 available |
| 香港 | The Vintage Club | HK$4,880 | 750ml · 2014 | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/egly-ouriet-millesime-2014-grand-cru) | 2026-12-18 | 1 x 0,75 L 单瓶；同站 6 瓶箱装 HK$27,876 |

#### 欧格丽 延长陈酿特级园（Egly-Ouriet V.P. (Vieillissement Prolonge) Grand Cru）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。V.P. = Vieillissement Prolonge，超长酒泥陈酿（约 88 个月）的无年份特级园，定位在 Les Crayeres 之上；香港 750ml 长期缺货，仅有 Magnum。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | The Vintage Club | HK$2,700 | 1.5L · Magnum | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/egly-ouriet-vp-grand-cru-nv-magnum) | 2026-12-18 | 1 Magnum 单支；同站 3×1.5L 箱装 HK$7,710。大瓶不作主价 |
| 香港 | kingswine.hk | HK$1,500 | 750ml · Base 2013 | 按页面运费规则 | 售罄（sold out） | [kingswine.hk](https://kingswine.hk/products/33451070000btb2013) | 2026-12-18 | 750ml 最低历史报价，当前售罄 |

#### 欧格丽 特级园桃红（Egly-Ouriet Brut Rose Grand Cru）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增。Brut Rose Grand Cru 为黑皮诺+霞多丽混酿的特级园桃红；2026-12 香港无任何渠道在售，暂无报价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|

#### 欧格丽 布塞白中白（Egly-Ouriet Les Bussets Blanc de Blancs Grand Cru）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增。Les Bussets 是酒庄第一款白中白：霞多丽来自 1902 年种植的老藤（Ambonnay），酒泥陈酿 7 年后除渣，补糖 1 g/L；2026 年首次发布，尚未进香港。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|

#### 拉芒迪-贝尼耶 纬度白中白特干型香槟（Larmandier-Bernier Latitude Blanc de Blancs Extra Brut）· NV

- 内地最低：未查到
- 香港最低：HK$470（Lyndhurst Wine，约 ¥400）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫，无 Latitude 现货页 |
| 香港 | Ten Cellars | 已缺货，无标价 | 750ml | — | 缺货（页面提示 request it） | [tencellars.hk](https://www.tencellars.hk/champagne-extra-brut-latitude-larmandier-bernier.html) | 2026-12-07 | 2026-12-07 复核：缺货，页面不再显示价格 |
| 香港 | Lyndhurst Wine | HK$470 | 750ml | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/larmandier-bernier-latitude-extra-brut) | 2026-12-18 | 主价；2026-12-18 实测（WA 91） |
| 香港 | Two More Glasses | HK$498 | 750ml · 1x75cl | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/larmandier-bernier-latitude-extra-brut-nv-1x75cl) | 2026-12-18 | 2026-12-18 实测 available |
| 香港 | Altaya Wines | HK$595 | 750ml · NV | 按页面运费规则 | 有货 | [altayawines.com](https://altayawines.com/products/lar0106c01nv00) | 2026-12-18 | 2026-12-18 实测 available；同站 1.5L 1,190 |
| 香港 | The Vintage Club | HK$1,190 | 1.5L · NV | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/larmandier-bernier-latitude-blanc-de-blancs-extra-brut-nv-magnum) | 2026-12-18 | 1 Magnum 单支；3,391.5 是 3 支箱装价，已更正为单支 1,190。大瓶只作明细，不参与主价与比价 |

#### 拉芒迪-贝尼耶 经线白中白（Larmandier-Bernier Longitude Blanc de Blancs Premier Cru Extra Brut）· NV

- 内地最低：未查到
- 香港最低：HK$538（Altaya Wines，约 ¥458）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Longitude 取自 Vertus / Oger / Avize / Cramant 沿第四经线分布的霞多丽，风格线性、矿物感强，与 Latitude 的圆润形成对照。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Altaya Wines | HK$538 | 750ml · NV | 按页面运费规则 | 有货 | [altayawines.com](https://altayawines.com/products/lar0107c01nv00) | 2026-12-18 | 主价；750ML 单瓶 |
| 香港 | Two More Glasses | HK$538 | 750ml · NV | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/larmandier-bernier-longitude-blanc-de-blancs-premier-cru-extra-brut-nv-1x75cl) | 2026-12-18 | 同价；1x75cl |
| 香港 | Lyndhurst Wine | HK$550 | 750ml · NV | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/larmandier-bernier-longitude-blanc-de-blancs-premier-cru-extra-brut) | 2026-12-18 | 满 HK$1,000 免运 |
| 香港 | HK Online Wine Shop | HK$552 | 750ml · NV | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/products/larmandier-bernier-longitude-blanc-de-blancs-premier-cru-extra-brut-nv-1x75cl) | 2026-12-18 | 1x75cl |
| 香港 | The Vintage Club | HK$590 | 750ml · NV | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/larmandier-bernier-longitude-blanc-de-blancs-extra-brut-1er-cru-nv) | 2026-12-18 | 1 Bottle (75 CL)；同站 6 支箱装更贵，不采 |
| 香港 | The Vintage Club | HK$1,390 | 1.5L · Magnum | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/larmandier-bernier-longitude-blanc-de-blancs-extra-brut-1er-cru-nv-magnum) | 2026-12-18 | 1 Magnum 单支；3 支箱装 HK$3,781，非单支价 |

#### 拉芒迪-贝尼耶 韦尔蒂风土无补糖（Larmandier-Bernier Terre de Vertus Non Dose Premier Cru）· 2017

- 内地最低：未查到
- 香港最低：HK$830（Lyndhurst Wine，约 ¥707）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。来自 Vertus 一级村中坡 Les Barillers 单一地块，不补糖（Non-Dose），是酒庄最早的单一园香槟之一，咸鲜感与纯净度是标志。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Lyndhurst Wine | HK$830 | 750ml · 2017 | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/larmandier-bernier-terre-de-vertus-non-dose-1er-cru-2017) | 2026-12-18 | 主价；2017 年份 |
| 香港 | The Vintage Club | HK$880 | 750ml · 2017 | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/larmandier-bernier-terre-de-vertus-non-dose-1er-cru-2017) | 2026-12-18 | 1 Bottle (75 CL) |
| 香港 | Burgundy Cave | HK$1,100 | 750ml · 2009 | 按页面运费规则 | 有货 | [burgundycave.com](https://burgundycave.com/products/ch-tdvlrb09) | 2026-12-18 | 2009 年份，老年份溢价；不参与主价比较 |
| 香港 | The Vintage Club | HK$1,590 | 1.5L · 2015 Magnum | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/larmandier-bernier-terre-de-vertus-non-dose-1er-cru-2015-magnum) | 2026-12-18 | 1 Magnum 单支；3 支箱装 HK$4,650 |

#### 拉芒迪-贝尼耶 阿维兹之路（Larmandier-Bernier Les Chemins d'Avize Grand Cru Blanc de Blancs）· 2016

- 内地最低：未查到
- 香港最低：HK$1,290（Altaya Wines，约 ¥1,098）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。Avize 特级园单一园（地块级表达），2016 年份；ginsbergchan 另有 2011–2016 多条挂单但全部售罄，未采入主价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Altaya Wines | HK$1,290 | 750ml · 2016 | 按页面运费规则 | 有货 | [altayawines.com](https://altayawines.com/products/lar0109c012016) | 2026-12-18 | 主价；750ML |
| 香港 | Lyndhurst Wine | HK$1,380 | 750ml · 2016 | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/larmandier-bernier-chemin-davize-grand-cru-extra-brut-2016) | 2026-12-18 | 标题写 Chemin（单数），同一款 |
| 香港 | Two More Glasses | HK$1,380 | 750ml · 2016 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/larmandier-bernier-les-chemins-davize-millesime-2016-1x75cl) | 2026-12-18 | 1x75cl |
| 香港 | The Vintage Club | HK$1,380 | 750ml · 2016 | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/larmandier-bernier-les-chemins-davize-grand-cru-blanc-de-blancs-extra-brut-2016) | 2026-12-18 | 1 Bottle (75 CL)；6 支箱装 HK$7,878 |

#### 拉芒迪-贝尼耶 黎凡特老藤（Larmandier-Bernier Vieille Vigne du Levant Grand Cru Blanc de Blancs）· 2014

- 内地最低：未查到
- 香港最低：HK$1,210（Lyndhurst Wine，约 ¥1,030）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。50–80 年老藤（Cramant / Oger / Avize 特级园），曾名 Vieille Vigne de Cramant；酒庄旗舰与声誉基石，Côte des Blancs 标杆之一。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | Lyndhurst Wine | HK$1,210 | 750ml · 2014 | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/larmandier-bernier-vieilles-vignes-du-levant-extra-brut-2014) | 2026-12-18 | 主价；2014 年份 |
| 香港 | The Vintage Club | HK$1,300 | 750ml · 2015 | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/larmandier-bernier-vieille-vigne-du-levant-grand-cru-blanc-de-blancs-2015) | 2026-12-18 | 2015 年份，跨年份参考 |

#### 拉芒迪-贝尼耶 放血桃红（Larmandier-Bernier Rose de Saignee Extra Brut Premier Cru）· NV

- 内地最低：未查到
- 香港最低：HK$790（The Vintage Club，约 ¥673）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。放血法（Saignée）酿造的桃红，Vertus 一级村黑皮诺，产量极少，果味鲜活、结构严谨。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 香港 | The Vintage Club | HK$790 | 750ml · NV | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/larmandier-bernier-champagne-1er-cru-rose-de-saignee-extra-brut-nv) | 2026-12-18 | 主价；1 Bottle (75 CL) |
| 香港 | Lyndhurst Wine | HK$830 | 750ml · NV | 按页面运费规则 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/larmandier-bernier-rose-de-saignee-extra-brut-1er-cru) | 2026-12-18 | 满 HK$1,000 免运 |

#### 拉芒迪-贝尼耶 特别俱乐部（Larmandier-Bernier Special Club (Trait d'Union)）· 年份版

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：2026-12-18 新增卡。法国 Trait d'Union 顶尖独立香槟联盟成员特酿，只在优秀年份生产；风格介于 Terre de Vertus 与 Vieille Vigne du Levant 之间。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|

**第二梯队**

#### 乔治拉瓦 橡树园一级园自然干型（Georges Laval Les Chênes Brut Nature 1er Cru）· 2018

- 内地最低：未查到
- 香港最低：HK$2,280（Cuvees，约 ¥1,941）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：中文名“乔治拉瓦”为通用译名（屈臣氏酒窖官微作“乔治拉威尔”）。Georges Laval 年产仅约 2 万瓶，两地均按单瓶报价。Les Chênes 的葡萄品种比例未在官方页面标注，此处暂按混酿归类。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Vynluna Wines | HK$2,470 | 750ml · 2018 | 按页面运费规则 | 香港现货 | [vynluna.com](https://www.vynluna.com/search?q=Georges%20Laval) | 2026-12-01 | 已下架·直达商品页；原价 HK$2,600 |
| 香港 | Cuvees | HK$2,580 | 750ml · 2018 | 满 HK$1,500 免运，否则 HK$90–150 | 有货 | [cuvees.com](https://www.cuvees.com/shop/wine-sparkling-5/laval04-nv-0750-georges-laval-premier-cru-brut-nature-les-chenes-2018-5258) | 2026-12-01 | 直达商品页 |
| 香港 | y18.hk | HK$5,168 /瓶 | 6×750ml · 2015 | 预售，2–4 周发货 | 预售 | [y18.hk](https://www.y18.hk/index.php?route=product/search&search=Georges%20Laval) | 2026-12-01 | 已下架·预售价，按规则排除，不计入最低价 |

#### 珍妮玫瑰 薇莱园黑中白（Cédric Bouchard Roses de Jeanne · Val Vilaine）· 2018

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：“珍妮玫瑰”为 Champagne Roses de Jeanne 的官方中文名（红樽坊代理用名），酒庄注册名 Cédric Bouchard。单一园、单一年份、零补糖，价格对年份极敏感。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Vintage Grand Cru | HK$1,620 | 750ml · 2018 | 按页面运费规则 | 6 支 | [vintagegrandcru.com](https://www.vintagegrandcru.com/zh-HK/producers/608-cedric-bouchard) | 2026-12-01 | 非直达商品页；2016 年 HK$2,480 |
| 香港 | Lyndhurst Wine | HK$1,850 | 750ml · 2023 | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/collections/champagne/products/cedric-bouchard-roses-de-jeanne-vv-cote-de-val-vilaine-blanc-de-noirs-2023) | 2026-12-01 | 不同年份，单独列示；直达商品页 |
| 香港 | y18.hk | HK$1,866 /瓶 | 6×750ml | 预售，2–4 周发货 | 预售 | [y18.hk](https://www.y18.hk/index.php?route=product/search&search=Cedric%20Bouchard) | 2026-12-01 | 已下架·预售价，按规则排除 |

#### 赛万 开端一级园（Savart L'Ouverture 1er Cru Brut）· NV

- 内地最低：未查到
- 香港最低：HK$620.4（Millesima Hong Kong，约 ¥528）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：“赛万”为 Champagne Savart 的中文通用译名（屈臣氏酒窖官微用“赛万”，另有“萨瓦尔”）。庄主 Frédéric Savart，以 Ecueil 一级村黑皮诺为主。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Millesima Hong Kong | HK$620 | 750ml · NV | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-savart-l-ouverture-premier-cru-brut-blanc-de-noirs-0000-cu-cc-1.html) | 2026-12-18 | 2026-12-18 实测 75CL 现货（同页 6 瓶装 HK$3,613 不采） |
| 香港 | Burgundy Cave | HK$490 | 750ml | 运费结账计算 | 售罄（2026-12-15 实测 OutOfStock） | [burgundycave.com](https://burgundycave.com/products/frederic-savart-louverture-blanc-de-noirs-premier-cru-brut-nv-1-75cl) | 2026-12-01 | 直达商品页 |
| 香港 | CBT Wines | HK$550 | 750ml | 按页面运费规则 | 新到货 | — | 2026-12-01 | 原价 HK$620；非直达商品页（新品列表）｜2026-12-18 体检：站点不可达（连接被重置），链接已移除 |
| 香港 | RNG Wine | HK$560 | 750ml | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/zh-hant/pages/frederic-savart) | 2026-12-01 | 原价 HK$680；非直达商品页（品牌页） |

#### 皮埃尔·皮特 珍藏奥热白中白特级园香槟（Pierre Péters Réserve Oger Blanc de Blancs Grand Cru）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：两地均无稳定公开一手零售价，列入“数据不足”，不参与排序与最低价比较。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫；仅见微信闪购文（限时价，无公开商品页），按规则不计入 |
| 香港 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：Lyndhurst、Wine Please、Millesima HK、Ginsberg+Chan；wwxplorer 显示 HKD 3,291–6,657 为整箱区间，无法折算单支 |

#### 尤利西斯·科林 皮埃里耶园白中白特干型（Ulysse Collin Les Pierrières Blanc de Blancs Extra Brut）· 2019

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Les Pierrières 与 Les Maillons 为不同单一园，不可混为一款；本表以 Les Pierrières（白中白）为主口径。留档：ginsbergchan.com 曾见 HK$2,700（2026-12-10 核实），页面显示 SOLD OUT 且仅标除渣日期 deg 05/02/2024、无 Base 年份，库存门/版本门不过，未入库。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | y18.hk | HK$2,890 | 750ml · 2019 | 按页面运费规则 | In Stock | [y18.hk](https://www.y18.hk/index.php?route=product/search&search=Ulysse%20Collin) | 2026-12-01 | 已下架·直达商品页；原价 HK$3,200 |
| 香港 | y18.hk | HK$3,808 | 750ml · NV | 按页面运费规则 | In Stock | [y18.hk](https://www.y18.hk/index.php?route=product/search&search=Ulysse%20Collin) | 2026-12-01 | 已下架·NV 无年份版本，单独列示 |
| 香港 | Vynluna Wines | HK$2,375 | 750ml · Les Maillons V19 | 按页面运费规则 | 香港现货 | [vynluna.com](https://www.vynluna.com/search?q=Ulysse%20Collin) | 2026-12-01 | 已下架·不同单一园（Les Maillons 黑中白），不参与本款最低价 |

**第三梯队**

#### 雅克松 743 号特酿（Jacquesson Cuvée 743 Extra Brut）· NV（743 号）

- 内地最低：未查到
- 香港最低：HK$948（Kerry Wines，约 ¥807）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Cuvée 700 系列每个编号对应一个基年，743 与 741/742/746 不可混为同款。中文名“雅克松”为通用译名，另有“雅克森”。Jacquesson 为 NM 酒商（非 RM 独立酒农），故不列入「小农精选（RM）」。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 淘宝第三方“¥1,650 起”为 Dizy Terres Rouges 单一园，非 Cuvée 743，不可核验库存，不采用 |
| 香港 | Kerry Wines | HK$948 | 750ml · Cuvée 743 | 按页面运费规则 | 有货 | [kerrywines.com](https://www.kerrywines.com/catalog/product/view/id/14984) | 2026-12-15 | 直达商品页；2026-12-15 复核 HK$948（12-07 特价为 850，已结束） |
| 香港 | Major Cellar | HK$980 | 750ml · 743 延迟除渣 | 按页面运费规则 | 有货 | [majorcellar.com](https://majorcellar.com/product/default/index?page=41&per-page=12) | 2026-12-01 | Dégorgement Tardif 延迟除渣版，与常规 743 不同 |
| 香港 | Two More Glasses | HK$598 | 750ml · Cuvée 748 | 按页面运费规则 | 有货 | [twomoreglasses.com](https://twomoreglasses.com/products/champagne-jacquesson-cuvee-748-1x75cl) | 2026-12-11 | Cuvée 748 备选渠道；与主款 743 不同版次 |

#### 罗杰古龙 埃里-奥迪一级园特干型（Roger Coulon Heri-Hodie 1er Cru Extra Brut）· NV

- 内地最低：未查到
- 香港最低：HK$450（Lyndhurst Wine，约 ¥383）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Héritage 系列现以 Heri-Hodie 命名销售；中文名“罗杰古龙”为通用译名。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Lyndhurst Wine | HK$450 | 750ml | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/zh/collections/champagne/products/roger-coulon-heri-hodie-1er-cru-extra-brut) | 2026-12-01 | 直达商品页；RP 89 |
| 香港 | The Vintage Club | HK$480 起 | 750ml | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/pages/champagne-roger-coulon) | 2026-12-01 | 非直达商品页（品牌页） |
| 香港 | Lyndhurst Wine | HK$595 | 750ml · L'Hommee | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/zh/collections/roger-coulon) | 2026-12-01 | 不同酒款（L'Hommee），单独列示 |

#### 夏尔·杜福 布斯德孔图尔 #13（Charles Dufour Bulles de Comptoir #13）· NV

- 内地最低：¥799（品酒坊 PJFWines）
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：平台预售，全款预付；微信端入口，不参与两地价差比较。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 品酒坊 PJFWines | ¥799 | 750ml | 全款预付，跨境直邮 | 有货 / 预售 7 天发货 | — | 2026-12-11 | 微信端预售；预售 7 天发货；价格以平台页为准 |

#### 罗杰古龙 维德米亚零补糖（Roger Coulon Vindemia Zero Dosage 1er Cru）· NV

- 内地最低：未查到
- 香港最低：HK$2,394（The Vintage Club，约 ¥2,038）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | The Vintage Club | HK$2,394 | 750ml | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/roger-coulon-vindemia-zero-dosage-1er-cru-nv) | 2026-12-13 | 2026-12-13 实测；同庄顶级零补糖 |

#### 罗杰古龙 上帕尔塔特级园白中白（Roger Coulon Les Hauts Partas Grand Cru Blanc de Blancs）· 2018

- 内地最低：未查到
- 香港最低：HK$5,187（The Vintage Club，约 ¥4,417）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-13 | 内地无一手零售 |
| 香港 | The Vintage Club | HK$5,187 | 750ml | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/products/roger-coulon-les-hauts-partas-grand-cru-blanc-de-blancs-2018) | 2026-12-13 | 2026-12-13 实测；特级园单一地块 |

**第二梯队**

#### 奥古斯丁 大地女神桃红（Augustin Cuvée Gaïa）· NV

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售深链 |

**第一梯队**

#### 阿格帕特 阿维佐伊白中白 2019（Agrapart Avizoise Blanc de Blancs 2019）· 2019

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-23 | 内地无一手零售深链 |

---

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

C 组 40 条按用户指定的三个梯队展示（数据字段 tier），梯队只是展示标签，**不改变比价逻辑**：小农香槟仍只做“同一酒款两地对比”，不跨品牌比谁更便宜。

| 梯队 | 定位 | 本页收录 |
|---|---|---|
| 第一梯队 | 硬通货 / 蓝筹股 | 雅克·瑟洛斯、欧格丽、拉芒迪-贝尼耶、阿格帕特（29 款） |
| 第二梯队 | 八仙过海，各显神通 | 乔治拉瓦、珍妮玫瑰、赛万、皮埃尔·皮特、尤利西斯·科林、奥古斯丁（6 款） |
| 第三梯队 | 潜力概念股 | 雅克松、罗杰古龙、夏尔·杜福（5 款） |

**用户清单中两个“中文名待确认”品牌的核对结果：**

| 用户写法 | 核对结论 | 依据 |
|---|---|---|
| 珍妮玫瑰 | **已确认** = Champagne Roses de Jeanne（酒庄注册名 Cédric Bouchard），中文名“珍妮玫瑰”为其中国代理红樽坊的官方用名 | 红樽坊发售文、知味葡萄酒专稿 |
| 赛万 | **已确认** = Champagne Savart（庄主 Frédéric Savart），屈臣氏酒窖官微写“Savart 赛万”，另有译名“萨瓦尔” | 屈臣氏酒窖《小农香槟夏日特辑》 |

两个品牌均已在港找到可核验的一手现货报价，故**未**降级为 brand_pending。原 C 组的 Chartogne-Taillet 已按新清单移出（不在指定梯队内）。

### 4.2 年份对齐机制：不生成价差结论的酒款

页面不靠人工打标，而由 `vintageMismatch()` 依据每条数据的 `vcn`（国内报价年份）/ `vhk`（香港报价年份）自动判断。规则：

| 情形 | 判定 |
|---|---|
| vcn、vhk 都为空（NV / 未标） | 视为对等，可比较 |
| 两者都有值且相同 | 对等，可比较 |
| 两者都有值但不同 | 不比较，提示“年份/批次不同” |
| 只有一边有值 | 不比较，提示“香港未标年份”/“国内未标年份” |

当前被拦下的酒款（查询日 2026-12-01）：

- **路易王妃 水晶香槟 2015**（Louis Roederer Cristal 2015）｜国内 2016 / 香港 2015 → true（内地：¥2,303；香港：HK$1,950）
- **巴黎之花 美丽时光年份香槟**（Perrier-Jouët Belle Époque）｜国内 2014 / 香港 2013 → true（内地：¥1,333.4；香港：HK$1,349）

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

- 全部 118 款**均未取得可合法使用的品牌官方产品正面图**（品牌官网图片受版权保护，酒商图片不允许转存再分发）。
- 因此统一使用自制 SVG 占位图，命名规则 `images/<id>.svg`，尺寸 600×750、统一比例，图上明确标注“图片待补 · PLACEHOLDER”。
- 待补图时：把真实图片按同比例（建议 600×750，WebP/JPEG，宽度 ≤600px）放入 `images/`，文件名与 JSON 中 `image` 字段一致即可，无需改代码；缺失时自动回退 `images/placeholder.svg`。
- 如需替换为官方图，请自行取得品牌方或酒商授权，并在本文件登记来源与授权方式。

---

## 8. 链接失效记录与维护

- 本次核验（2026-12-01）全部链接均可打开；以下类型**天然易失效**，页面已加“查询日期 + 域名”便于识别，失效时请以域名回站内搜索：
  - 电商限时价/促销位：SOGO 香槟分类页、HK Online Wine Shop 首页在售位、Lyndhurst 首页、Millesima 分页列表、RNG Wine 年份分类页、HK Liquor Store 分页店铺页、hkairportshop 品牌页。
  - 酒商价目表页：Solera 的 Krug 价目博文、East Power 首页新品表。
- **维护方式**：打开 `data.js`，搜索 `const D = [`，每条记录结构统一：
  ```js
  { id, group, house_en, house_cn, cuvee_en, cuvee_cn, vintage, image,
    cn:{p, ch, url, date, spec, note},
    hk:{p, m, url, date, spec, note},
    cn_offers:[{p, ch, spec, tax, stock, url, date, note}],
    hk_offers:[...], notes }
  ```
  改价只改 `cn.p` / `hk.p`（0 表示“未查到”），同时改 `date`；新增渠道往对应 `*_offers` 里加一条即可。
- 改完记得同步改：页面 `UPDATED` 常量（顶部日期自动跟随）。
- 重建本文件：`node make_sources.js`（读取 `data.js` 与 HTML 渲染脚本，保证文档与页面一致）；重建占位图：`python make_images.py`。

---

## 9. 打开、部署与手机查看

**方式一：本地直接打开（最快）**
1. 整个文件夹（html + images/ + sources.md）保持在一起，双击 `champagne-price-compare.html`。
2. 手机看：把文件夹拷进手机（或用微信/QQ 传文件），用系统浏览器打开 html；iOS 建议用“文件”App 长按 → 共享 → 用 Safari 打开。

**方式二：GitHub Pages（推荐，随时随地打开）**
1. 新建仓库，上传 `champagne-price-compare.html`（改名为 `index.html`）与 `images/`。
2. Settings → Pages → Source 选 `main` / root → 保存，等 1 分钟得到 `https://<用户名>.github.io/<仓库>/`。

**方式三：Netlify 拖拽**
打开 app.netlify.com/drop，把整个文件夹拖进去，立即得到 https 链接。

**加到手机主屏（像 App 一样）**
- iOS Safari：打开链接 → 分享 → 添加到主屏幕。
- Android Chrome：右上角菜单 → 添加到主屏幕。

---

## 10. 页面功能自检清单

- [x] 118 款全部出现，A 32 / B1 14 / B2 32 / C 40，默认按组展示（A → B1 → B2 → C）
- [x] 每张卡片正反两行：国内最低（金额 · 渠道 · 去购买 · 域名 · 日期）/ 香港最低（HK$ · 约¥ · 酒商 · 查看酒商 · 域名 · 日期）
- [x] 未查到时显示“未查到可点击购买链接”/“未查到稳定公开报价”，不显示 0
- [x] 点击卡片展开全部渠道 offer（价格、规格、税费运费、库存、链接、日期、备注）
- [x] 表格视图含 10 列（手机 ≤719px 隐藏该视图，桌面保留）：中文名 / 英文名 / 国内最低价 / 国内渠道 / 国内链接 / 香港最低价 / 香港酒商 / 香港链接 / 价差 / 查询日期，手机可横向滚动
- [x] 搜索（酒庄/酒款）、分组筛选、仅有单边价、两地均有、价差最大、CNY⇄HKD 切换
- [x] 外链全部 `target="_blank" rel="noopener noreferrer"`，按钮文案按“商品页 / 来源页”区分去购买、查看酒商、查看来源，旁边显示域名
- [x] 图片懒加载 + alt（中英文名）+ 加载失败回退占位图
- [x] 无 CDN 依赖、系统字体、viewport 正确，375px 无横向溢出（表格单独横向滚动）

---

## 11. 页面辅助机制（2026-12-02 迭代汇总）

| 机制 | 触发条件 | 页面表现 |
|---|---|---|
| 年份对齐 | vcn / vhk 不一致或单边缺失 | 价差区显示“不生成价差结论”，并追加一行“年份/批次不同：国内 X / 香港 Y，价格不可直接比较” |
| 整箱折算 | 任一侧 spec 含“整箱 / 6× / 箱” | 该侧价格数字加 `*`，价差区加灰标“整箱折算”与说明行“* 整箱折算价，单瓶不可直接购买” |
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

- 现状：`cn.p` / `hk.p` 是人工从 `cn_offers` / `hk_offers` 里挑的最低可下单报价；`vintageMismatch()` 只在展示层拦住不对等的比较，主价格本身没有重选。
- 方向：给关键 offer 补 `vintage` 字段后，从 offers 中筛选「有货、非大瓶装、年份与对侧一致」的最低报价作为主价；找不到同年代报价时，主价降级为“无同港年份对齐报价”。
- 前置条件：`cn_offers` / `hk_offers` 目前没有逐条 `vintage`，强行实现会引入更多手工数据，故先观察 10–12 的拦截效果。
