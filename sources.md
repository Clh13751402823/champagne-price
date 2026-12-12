# sources.md · 香槟价格对比数据来源

> 交付物：`champagne-price-compare.html`（单页网站）、`images/`（占位图）、`sources.md`（本文件）
> 查询日期：**2026-12-01**（D 组德而塔预售为 **2026-12-02**；2026-12-07 复核 14 款，其余沿用原查询日期；页面更新时间 2026-12-07）
> 汇率：**1 HKD = 0.8515 CNY**（欧洲央行参考价 2026-12-04，HKD→CNY 0.85151，取 0.8515；2026-12-07 为周一，欧洲央行当日参考价尚未发布，故用最近交易日。实际结汇以银行牌价为准。）
> WS 换算：**USD→CNY 6.6735、EUR→CNY 7.2381**（欧洲央行参考价 2026-12-08）；WS 均价为 ex-tax 参考，不参与三地价差。
> 覆盖酒款：**38 款**（D 组预售 5 + A 组 11 + B 组 12 + C 组 10）；两地均有报价 **12 款**，仅香港 **16 款**，仅内地 **7 款**，两地均无 **3 款**，其中年份对齐、可生成价差结论的 **9 款**；另有 **4 款**有澳门报价（MOP/HKD 按 1:1 近似，不并入内地与香港价差结论）。

---

## 0. 先读：三条硬规则

1. **不编造。** 查不到即写“未查到”，并列出已查渠道与查询日期；页面不显示 0，缺失值不参与最低价比较。
2. **只收现货一手零售价。** 已排除拍卖价、二手回收价、无库存预售/期货、纯询价页面。
3. **跨组不下结论。** A/B/C 仅作“比较组”用于默认分组与组内比价；价差结论只出现在同一酒款的两地对比或同一酒款不同渠道之间。

---

## 1. 覆盖渠道清单与未覆盖原因

### 1.1 香港（可在线查价，实际取价渠道）
- `12-bottles.odoo.com`（涉及：雅克·瑟洛斯）
- `burgundycave.com`（涉及：赛万）
- `cbtwines.co`（涉及：赛万）
- `cuvees.com`（涉及：乔治拉瓦）
- `eastpowerhk.com`（涉及：库克、雅克·瑟洛斯）
- `eshop.enoteca.com.hk`（涉及：朗颂）
- `ginsbergchan.com`（涉及：雅克·瑟洛斯）
- `hk.ackerwines.com`（涉及：库克）
- `hk.maisonone.com`（涉及：唐培里侬、库克、凯歌）
- `hkairportshop.com`（涉及：堡林爵）
- `hkliquorstore.com`（涉及：凯歌）
- `hkonlinewineshop.com`（涉及：巴黎之花、凯歌、酩悦、哈雪、罗兰百悦）
- `kerrywines.com`（涉及：雅克松）
- `kingswine.hk`（涉及：哈雪）
- `lyndhurstwine.com`（涉及：泰亭哲、凯歌、罗兰百悦、哈雪、欧格丽、拉芒迪-贝尼耶、珍妮玫瑰、罗杰古龙）
- `majorcellar.com`（涉及：泰亭哲、雅克松）
- `millesima.com.hk`（涉及：路易王妃、唐培里侬、库克、巴黎之花、泰亭哲）
- `rngwine.com`（涉及：路易王妃、堡林爵、唐培里侬、朗颂、赛万）
- `shop.theclub.com.hk`（涉及：堡林爵）
- `sogo.com.hk`（涉及：库克、堡林爵、唐培里侬、巴黎之花、酩悦、泰亭哲、罗兰百悦）
- `solera.com.hk`（涉及：库克、雅克·瑟洛斯）
- `tencellars.hk`（涉及：拉芒迪-贝尼耶）
- `thevintageclub.hk`（涉及：罗杰古龙）
- `twomoreglasses.com`（涉及：朗颂、哈雪、罗兰百悦）
- `vintagegrandcru.com`（涉及：堡林爵、珍妮玫瑰）
- `vynluna.com`（涉及：乔治拉瓦、尤利西斯·科林）
- `watsonswine.com`（涉及：库克、唐培里侬）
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

### D 德而塔预售（5款 / 首付款制 / 不参与两地比价）

> 德而塔酒窖为内地有赞 / 微信小程序店铺，跨境预售、首付款制。到手价 = 服务费 + 尾款（预付款在付尾款后原路退回，不计入成本）；不含运费，快递预计 ¥17–36/瓶，含运费总价 = 到手价 + ¥17~¥36。无香港报价，不参与内地 vs 香港价差比较；小程序链接非 http(s)，页面不提供外链。

#### 德乐梦 白中白极干型香槟（Delamotte Blanc de Blancs Brut）· NV

- 预售到手：¥476（德而塔酒窖 · 有赞预售）；含运费约 ¥493–512（运费 ¥17–36/瓶）
- 香港最低：不适用（内地预售商品，无香港报价）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：德而塔预售，首付款制。到手价 ¥476=服务费 ¥71+尾款 ¥405；含运费总价约 ¥493–512（+运费 ¥17–36）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥238 | 750ml | 服务费 ¥71 + 预付款 ¥167；顺丰运费约 ¥17–36 | 在售，库存 5 件 | — | 2026-12-02 | 尾款 ¥405；到手价约 ¥476，含运费约 ¥493–512；预计 2026年10-12月到港 |

#### 蒂姿 经典干型起泡葡萄酒（Deutz Brut Classic）· NV

- 预售到手：¥412（德而塔酒窖 · 有赞预售）；含运费约 ¥429–448（运费 ¥17–36/瓶）
- 香港最低：不适用（内地预售商品，无香港报价）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：德而塔预售，首付款制。到手价 ¥412=服务费 ¥61+尾款约 ¥351；含运费总价约 ¥429–448（+运费 ¥17–36）。当前已下架，可关注补货。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥206 | 750ml | 服务费 ¥61 + 预付款 ¥145；顺丰运费约 ¥17–36 | 已下架，可能补货 | — | 2026-12-02 | 尾款约 ¥351；到手价约 ¥412，含运费约 ¥429–448；预计 2026年10-12月到港 |

#### 汝纳特 R 香槟（Ruinart R de Ruinart Brut）· NV

- 预售到手：¥485（德而塔酒窖 · 有赞预售）；含运费约 ¥502–521（运费 ¥17–36/瓶）
- 香港最低：不适用（内地预售商品，无香港报价）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：德而塔预售，首付款制。到手价 ¥485=服务费 ¥72+尾款约 ¥413；含运费总价约 ¥502–521（+运费 ¥17–36）。当前已下架，可关注补货。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥242 | 750ml | 服务费 ¥72 + 预付款 ¥170；顺丰运费约 ¥17–36 | 已下架，可能补货 | — | 2026-12-02 | 尾款约 ¥413；到手价约 ¥485，含运费约 ¥502–521；预计 2026年10-12月到港 |

#### 巴黎之花 白中白香槟（Perrier-Jouët Blanc de Blancs Brut）· NV

- 预售到手：¥652（德而塔酒窖 · 有赞预售）；含运费约 ¥669–688（运费 ¥17–36/瓶）
- 香港最低：不适用（内地预售商品，无香港报价）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：德而塔预售，首付款制。到手价 ¥652=服务费 ¥97+尾款约 ¥555；含运费总价约 ¥669–688（+运费 ¥17–36）。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥326 | 750ml | 服务费 ¥97 + 预付款 ¥229；顺丰运费约 ¥17–36 | 在售，库存 4 件 | — | 2026-12-02 | 尾款约 ¥555；到手价约 ¥652，含运费约 ¥669–688；预计 2026年10-12月到港 |

#### 路易王妃 年份香槟 2015（Louis Roederer Vintage Brut 2015）· 2015

- 预售到手：¥712（德而塔酒窖 · 有赞预售）；含运费约 ¥729–748（运费 ¥17–36/瓶）
- 香港最低：不适用（内地预售商品，无香港报价）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：德而塔预售，首付款制。到手价 ¥712=服务费 ¥106+尾款约 ¥606；含运费总价约 ¥729–748（+运费 ¥17–36）。年份 2015，不与其他年份合并比价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 德而塔酒窖 | 首付款 ¥356 | 750ml · 2015 | 服务费 ¥106 + 预付款 ¥250；顺丰运费约 ¥17–36 | 在售，库存 8 件 | — | 2026-12-02 | 尾款约 ¥606；到手价约 ¥712，含运费约 ¥729–748；预计 2026年10-12月到港 |

### A 大厂标准款

#### 路易王妃 珍藏系列 242（Louis Roederer Collection 242）· NV（基年 2017）

- 内地最低：¥460（Delta Cellar（上海）· 经 Wine-Searcher 收录）
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Louis Roederer Brut Premier 已停产，官方以 Collection 系列（242/243…）接替其无年份标准款定位，故以 242 作为标准款锚点。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | Delta Cellar（上海）· Wine-Searcher 收录 | ¥460 | 750ml | 含 13% 增值税，运费未计 | 有货 | [wine-searcher.com](https://www.wine-searcher.com/find/Louis+Roederer+Collection+242) | 2026-12-01 | 非直达商品页；Wine-Searcher 页面标注 China: Shanghai |
| 内地 | 京东 / 天猫 搜索页（未逐店核价） | 约 ¥500+ | 750ml | 含税，多为包邮 | 需自行确认 | [search.jd.com](https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20242) | 2026-12-01 | 平台搜索页，非直达商品页；价格区间波动大，未纳入最低价 |
| 香港 | Millesima Hong Kong | 已下架 | 6×75cl · Collection 242 | — | 已下架 | [millesima.com.hk](https://www.millesima.com.hk/producer-louis-roederer.html?page=2) | 2026-12-07 | 2026-12-07 复核：242 整箱已不再列售；现售 245 单支 HK$559.5（不同版本） |

#### 库克 陈年香槟（大特调）（Krug Grande Cuvée）· NV · 173ème Édition

- 内地最低：¥1,980（酒窝网 95bd.com）
- 香港最低：HK$1,375（Solera（上环），约 ¥1,171）
- 澳门报价：未查到与页面 173ème 同版本的澳门报价；样本为 161ème HK$5,000，版本不同不可直接比较
- WS 均价：未查到
- 备注：Grande Cuvée 各 Édition 价差明显（167–174 由 HK$1,375 至 HK$2,800），此处取当日在售最新常规版 173ème。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 酒窝网 95bd.com | ¥1,980 | 750ml 单支 | 满 ¥150 免邮，含税 | 有货 | [95bd.com](https://www.95bd.com/product-827.html) | 2026-12-07 | 6 支装 ¥11,500（折合 ¥1,917/瓶）；2026-12-07 复核同价 |
| 内地 | 葡萄酒资讯网 市场参考价 | 参考价 ¥1,690 | 750ml | — | 非售卖页 | [winesinfo.com](https://www.winesinfo.com/jiupingV2/DaogouAll.aspx?wid=104833) | 2026-12-01 | 媒体参考价，非可下单价格，未纳入最低价 |
| 香港 | Solera | HK$1,375 | 750ml · 173ème | 送货 HK$100，满 HK$2,000 免 | 38 瓶 | [solera.com.hk](https://solera.com.hk/blog/in-the-know-by-solera-2/krug-grande-cuvee-editions-hong-kong-52) | 2026-12-07 | 非直达商品页（价目表页）；2026-12-07 复核同价 |
| 香港 | 屈臣氏酒窖 Watson's Wine | HK$1,725 | 750ml · 173ème 礼盒 | 满 HK$500 免运 | 有货 | [watsonswine.com](https://www.watsonswine.com/p/BP_142863) | 2026-12-07 | 2026-12-07 复核：礼盒装 HK$1,725（高于 Solera，未计入最低价） |
| 香港 | 崇光 Freshmart（SOGO） | HK$1,599 | 750ml | 门店/网购店取 | 缺货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 缺货，不计入最低价；非直达商品页 |

#### 堡林爵 特酿香槟（Bollinger Special Cuvée Brut）· NV

- 内地最低：¥548（京东 · 堡林爵自营旗舰店）
- 香港最低：HK$478（崇光 Freshmart（SOGO），约 ¥407）
- 澳门报价：MOP 440（龙之都贸易，≈ ¥375）
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 堡林爵自营旗舰店 | ¥548 | 750ml 单支 | 含税，自营包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%A0%A1%E6%9E%97%E7%88%B5%20%E7%89%B9%E9%85%BF%E9%A6%99%E6%A7%9F) | 2026-12-01 | 6 支箱 ¥3,288（折合 ¥548/瓶）；平台搜索页为来源页 |
| 内地 | 京东 · 柳泽酒类专营店 | ¥669.8 | 750ml 单支 | 含税，运费按店铺规则 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%A0%A1%E6%9E%97%E7%88%B5%20%E7%89%B9%E9%85%BF%E9%A6%99%E6%A7%9F) | 2026-12-01 | 常卖价 ¥788；第三方店，非最低 |
| 香港 | 崇光 Freshmart（SOGO） | HK$478 | 750ml | 门店自取/送货按百货规则 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 非直达商品页 |
| 香港 | HKairport Shop（机场店） | HK$576 | 750ml | 机场店自取 | 有货 | [hkairportshop.com](https://hkairportshop.com/eshop_en/mgs_bollinger) | 2026-12-01 | 需经机场离港/自取，价格较高 |
| 澳门 | 龙之都贸易 | MOP 440 | 750ml | 澳门本地零售，运费未计 | 有货 | — | 2026-12-09 | 用户提供样本；澳门本地渠道 |
| 澳门 | HKTVmall（四季之屋） | HK$498 | 750ml | 直送澳门，运费按平台规则 | 有货 | — | 2026-12-09 | 用户提供样本；可直送澳门 |

#### 唐培里侬 年份香槟（Dom Pérignon Vintage）· 2017（另有 2015 / 2018）

- 内地最低：¥2,049（京东 · 唐培里侬年份香槟 750ml）
- 香港最低：HK$1,598（崇光 Freshmart（SOGO），约 ¥1,361）
- 澳门报价：未查到与页面 2017 同一年份的澳门报价；样本为 2015 年 HK$1,428，年份不同不可直接比较
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 唐培里侬年份香槟 750ml | ¥2,049 | 750ml | 含税，京东物流 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%94%90%E5%9F%B9%E9%87%8C%E4%BE%AC%20%E5%B9%B4%E4%BB%BD%E9%A6%99%E6%A7%9F) | 2026-12-01 | 来源页为平台搜索页 |
| 内地 | 亿点免税 billiondf（跨境保税） | ¥1,445.86 | 750ml · 2015 | 包邮包税 | 页面标注无货 | [billiondf.com](https://www.billiondf.com/brand/brand_skus?brand_id=376) | 2026-12-01 | 无货，不计入最低价；2013 年 ¥1,446.22、2017 年 ¥1,292 亦多显示无货 |
| 香港 | 崇光 Freshmart（SOGO） | HK$1,598 | 750ml · 2017 | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 非直达商品页 |
| 香港 | Millesima Hong Kong | HK$1,747 | 750ml · 2018 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-dom-perignon-set.html) | 2026-12-01 | 2015 年 HK$1,891；2012 年 HK$2,043 |
| 香港 | Maison One Hong Kong | HK$1,615 起 | 750ml · 2017 | 按页面规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/) | 2026-12-01 | 非直达商品页（首页在售列表） |

#### 巴黎之花 特级干型香槟（Perrier-Jouët Grand Brut）· NV

- 内地最低：¥324.8（京东全球购 · 香槟及起泡酒自营旗舰店）
- 香港最低：HK$280（HK Online Wine Shop，约 ¥238）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东全球购 · 香槟及起泡酒自营旗舰店 | ¥324.8 /瓶 | 6×750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%89%B9%E7%BA%A7%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F) | 2026-12-01 | 整箱价 ¥1,949，非单瓶；平台搜索页为来源页 |
| 内地 | 京东 单支参考价 | ¥339 | 750ml | 含税 | 需确认 | [dir.jd.com](https://dir.jd.com/guide/jd-geo-guide-ya-ke-bin-sai-si-xiang-bin-v1) | 2026-12-01 | 京东消费决策页标注参考价，非实时报价 |
| 香港 | HK Online Wine Shop | HK$280 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | 崇光 Freshmart（SOGO） | HK$398 | 750ml | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 1.5L 装 HK$945 |

#### 凯歌 黄牌皇牌香槟（Veuve Clicquot Yellow Label Brut）· NV

- 内地最低：¥358（天猫 · kuajingcom 海外专营店）
- 香港最低：HK$285（HK Online Wine Shop，约 ¥243）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 天猫 · kuajingcom 海外专营店 | ¥358 | 750ml | 含税，跨境运费按店铺 | 有货 | [s.taobao.com](https://s.taobao.com/search?q=%E5%87%AF%E6%AD%8C%E7%9A%87%E7%89%8C%E9%A6%99%E6%A7%9F750ml) | 2026-12-01 | 平台搜索页为来源页 |
| 内地 | 京东 单支参考价 | ¥339 | 750ml | 含税 | 需确认 | [dir.jd.com](https://dir.jd.com/guide/jd-geo-guide-kai-ge-huang-pai-xiang-bin-v1) | 2026-12-01 | 京东决策页参考价；极干型 ¥329、有码磨码版 ¥325 |
| 香港 | HK Online Wine Shop | HK$285 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | HK Liquor Store | HK$368 | 750ml | 按页面运费规则 | 有货 | [hkliquorstore.com](https://hkliquorstore.com/shop?order=name+desc&category=102) | 2026-12-01 | 礼盒装 HK$388；375ml HK$268 |

#### 酩悦 帝国香槟（Moët & Chandon Impérial Brut）· NV

- 内地最低：¥369（京东 · 酩悦轩尼诗官方旗舰店 / 京东超市）
- 香港最低：HK$268（HK Online Wine Shop，约 ¥228）
- 澳门报价：MOP 320（新八佰伴 eStore，≈ ¥272）
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 京东超市葡萄酒自营 | ¥369（券后 ¥329） | 750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E9%85%A9%E6%82%A6%E7%BB%8F%E5%85%B8%E9%A6%99%E6%A7%9F750ml) | 2026-12-01 | 满 300 减 40 为普通可用券，已在备注注明；平台搜索页为来源页 |
| 内地 | 酒窝网 95bd.com | ¥388 | 750ml | 满 ¥150 免邮 | 有货 | [95bd.com](http://www.95bd.com/) | 2026-12-01 | 非直达商品页（首页限时特惠位） |
| 香港 | HK Online Wine Shop | HK$268 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | 崇光 Freshmart（SOGO） | HK$299 | 750ml | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 原价 HK$308 |
| 澳门 | 新八佰伴 eStore | MOP 320 | 750ml | 澳门本地零售，运费未计 | 有货 | — | 2026-12-09 | 用户提供样本；常规价 MOP 445 |

#### 泰亭哲 珍藏干型香槟（Taittinger Brut Réserve）· NV

- 内地最低：¥369（京东 · 泰亭哲香槟礼盒装）
- 香港最低：HK$325（Lyndhurst Wine，约 ¥277）
- 澳门报价：HK$395（HKTVmall（Yeastify），≈ ¥336）
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 泰亭哲香槟礼盒装 | ¥369 | 750ml 礼盒 | 含税 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E6%B3%B0%E4%BA%AD%E5%93%B2%E7%8F%8D%E8%97%8F%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F) | 2026-12-01 | 京东决策页标注参考价；平台搜索页为来源页 |
| 内地 | cdf 会员购（中免） | ¥316（历史） | 750ml | 包邮包税 | 历史促销 | [pinpai.smzdm.com](https://pinpai.smzdm.com/439296/youhui) | 2026-12-01 | 2024 年促销记录，非当日可核验报价，未计入最低价 |
| 香港 | Lyndhurst Wine | HK$325 | 750ml | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | 友和 YOHO | HK$365 | 750ml | 满 HK$800 免运 | 现货（3–5 工作日） | [yohohongkong.com](https://m.yohohongkong.com/zh-cn/product/208133) | 2026-12-01 | 由云窖出售及配送 |
| 香港 | 崇光 Freshmart（SOGO） | HK$398 | 750ml | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 原价 HK$498 |
| 澳门 | HKTVmall（Yeastify） | HK$395 | 750ml | 直送澳门，运费按平台规则 | 有货 | — | 2026-12-09 | 用户提供样本；未提供商品链接 |

#### 罗兰百悦 特酿香槟（Laurent-Perrier La Cuvée Brut）· NV

- 内地最低：¥399（京东 · 名庄葡萄酒自营旗舰店）
- 香港最低：HK$398（崇光 Freshmart（SOGO），约 ¥339）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥399 | 750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E7%BD%97%E5%85%B0%E7%99%BE%E6%82%A6%20%E9%A6%99%E6%A7%9F750ml) | 2026-12-01 | 常卖价 ¥379；平台搜索页为来源页 |
| 内地 | 京东国际 · 广州保税仓直发 | ¥373 起 | 750ml | 保税，含税 | 需确认 | [search.jd.com](https://search.jd.com/Search?keyword=%E7%BD%97%E5%85%B0%E7%99%BE%E6%82%A6%20%E9%A6%99%E6%A7%9F750ml) | 2026-12-01 | 第三方保税报价，未逐店核验库存 |
| 香港 | 崇光 Freshmart（SOGO） | HK$398 | 750ml | 门店自取/送货 | 有货 | [sogo.com.hk](https://www.sogo.com.hk/tc/catalog/freshmart/wine-sake/champagne-and-sparkling-wine/champagne) | 2026-12-01 | 非直达商品页 |

#### 朗颂 黑标香槟（Lanson Le Black Label Brut）· NV

- 内地最低：¥980（京东 · 玖香四季酒类旗舰店（6 瓶整箱））
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：香港未查到 750ml 单瓶现货报价，按要求列入“数据不足”，不参与价差结论。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 玖香四季酒类旗舰店 | ¥5,880 /6瓶 | 6×750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%85%B0%E9%A2%82%E9%BB%91%E8%89%B2%E7%8F%8D%E8%97%8F%E9%A6%99%E6%A7%9F) | 2026-12-01 | 折合 ¥980/瓶；单瓶渠道未查到稳定报价；平台搜索页为来源页 |
| 香港 | Enoteca（香港） | HK$686（1.5L） | 1500ml Magnum | 按页面运费规则 | 仅余 3 支 | [eshop.enoteca.com.hk](https://eshop.enoteca.com.hk/03ls50912400n-lanson-le-black-label-brut-champagne-nv-1500ml.html) | 2026-12-01 | 非 750ml，容量不同不参与最低价比较 |
| 香港 | Two More Glasses | HK$1,158（1.5L） | 1500ml Magnum | 含税 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/products/champagne-lanson-le-black-label-brut-nv-1x150cl) | 2026-12-01 | 非 750ml，不参与最低价比较 |

#### 哈雪 珍藏干型香槟（Charles Heidsieck Brut Réserve）· NV

- 内地最低：¥538（天猫 · 酒云网旗舰店）
- 香港最低：HK$314（HK Online Wine Shop，约 ¥267）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 天猫 · 酒云网旗舰店 | ¥538 | 750ml | 含税，运费按店铺 | 有货 | [s.taobao.com](https://s.taobao.com/search?q=%E5%93%88%E9%9B%AA%E7%8F%8D%E8%97%8F%E9%A6%99%E6%A7%9F) | 2026-12-01 | 平台搜索页为来源页 |
| 内地 | 京东 · 威爵酒类专营店 | ¥598 | 750ml | 含税 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%93%88%E9%9B%AA%E7%8F%8D%E8%97%8F%E5%B9%B2%E5%9E%8B%E9%A6%99%E6%A7%9F) | 2026-12-01 | 常卖价与现价一致 |
| 内地 | 京东 参考价（不同 SKU） | ¥559 / ¥699 | 750ml | 含税 | 需确认 | [dir.jd.com](https://dir.jd.com/guide/jd-geo-guide-cha-er-si-xiang-bin-v1) | 2026-12-01 | 京东决策页参考区间，非实时报价 |
| 香港 | HK Online Wine Shop | HK$314 | 750ml | 按页面运费规则 | 有货 | [hkonlinewineshop.com](https://hkonlinewineshop.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | Two More Glasses | HK$338 | 750ml | 含税 | 有货 | [twomoreglasses.com](https://www.twomoreglasses.com/zh-hant/products/charles-heidsieck-brut-reserve-nv-1x75cl) | 2026-12-01 | 原价 HK$438 |
| 香港 | King's Wine Cellar 帝醇酒莊 | HK$385 | 750ml | 运费结账计 | 中环 4 支 / 仓库 6+ | [kingswine.hk](https://kingswine.hk/collections/wine/products/champagne-charles-heidsieck-brut-reserve-na-330371010175) | 2026-12-01 | 门店库存可查 |

### B 大厂进阶 / 顶级特酿（12款）

#### 路易王妃 水晶香槟（Louis Roederer Cristal）· 2016（另有 2015 / 2008）

- 内地最低：¥2,688（京东 · 名庄葡萄酒自营旗舰店（2016 礼盒））
- 香港最低：HK$2,270（Millesima Hong Kong，约 ¥1,933）
- 澳门报价：MOP 2,480（ERV Wine，≈ ¥2,112）
- WS 均价：未查到
- 备注：不同年份分别列示，不合并为单一最低价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥2,688 | 750ml · 2016 礼盒 | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F) | 2026-12-01 | 平台搜索页为来源页 |
| 内地 | 京东 · 香槟京东自营旗舰店 | ¥2,699 | 750ml · 2016 礼盒 | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F) | 2026-12-01 | 常卖价 ¥2,479 |
| 内地 | 京东 · 樾熠旗舰店 | ¥4,759 | 750ml · 2012 | 含税 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E8%B7%AF%E6%98%93%E7%8E%8B%E5%A6%83%20%E6%B0%B4%E6%99%B6%E9%A6%99%E6%A7%9F) | 2026-12-01 | 2012 老年份，不作为同年份最低价比较 |
| 内地 | 京东（2026-11-11 促销记录） | ¥2,898.6 | 750ml · 2015 礼盒 | 含税 | 促销已结束 | [smzdm.com](https://m.smzdm.com/p/185888717) | 2026-12-01 | 历史促销价，未计入最低价 |
| 香港 | Millesima Hong Kong | HK$2,270 | 750ml · 2015 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/bottle-champagne.html?page=4) | 2026-12-01 | 非直达商品页 |
| 香港 | RNG Wine | HK$4,850 | 750ml · 2008 Late Release | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/categories/2008) | 2026-12-01 | 不同年份，单独列示不与 2015 合并 |
| 澳门 | ERV Wine | MOP 2,480 | 750ml · 2015 礼盒 | 澳门本地配送，运费未计 | 有货 | — | 2026-12-09 | 用户提供样本；澳门本地线上酒商 |

#### 库克 年份香槟（Krug Vintage）· 2008（另有 2011 / 2013）

- 内地最低：未查到
- 香港最低：HK$3,780（East Power Vins 力東貿易，约 ¥3,219）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：按年份分别列示；内地无稳定公开一手零售渠道。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫、酒窝网、亿点免税，均未见可核验的 Krug Vintage 现货页 |
| 香港 | East Power Vins 力東貿易 | HK$3,780 | 750ml · 2008 | 按页面规则 | 4 支 | [eastpowerhk.com](http://www.eastpowerhk.com/product_detail.php?id=3425) | 2026-12-07 | 直达商品页；2026-12-07 复核涨价 HK$100 |
| 香港 | Maison One Hong Kong | HK$3,080 起 | 750ml · 2013 | 按页面规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/) | 2026-12-01 | 不同年份，单独列示 |
| 香港 | Millesima Hong Kong | HK$2,650 | 750ml · 2011 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-krug-oaxaca.html) | 2026-12-01 | 不同年份；2006 年 HK$2,801、2008 年 HK$4,242 |

#### 库克 窖藏系列（晚除渣）（Krug Collection）· —（各年份释出）

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Krug Collection 为酒庄晚除渣窖藏释出（非 P2；P2 属唐培里侬）。两地均无可核验的一手现货零售价，列入“数据不足”。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫、酒窝网、亿点免税，均无 Collection 现货页 |
| 香港 | 友誠酒藏 YCS Cellars | HK$1,504.8（疑似异常） | 750ml | 按页面规则 | 香港现货 | [ycscellars.com](https://www.ycscellars.com/products/krug-collection-8) | 2026-12-01 | 远方低于 Collection 常规价位（国际市场约 US$1,000+），版面信息简略且未标年份，判为疑似异常/需人工确认，不作为最低价 |
| 香港 | Acker Hong Kong | HK$54,211 | 1979 · 1.5L | 按页面规则 | 纽约库存 | [hk.ackerwines.com](https://hk.ackerwines.com/shop-wine/producer/krug?add-to-cart=476633) | 2026-12-01 | 大瓶装且非香港本地库存，仅作参考，不参与最低价 |

#### 堡林爵 伟大年份香槟（Bollinger La Grande Année）· 2015（另有 2018）

- 内地最低：未查到
- 香港最低：HK$1,190（HKairport Shop（香港机场店），约 ¥1,013）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：按年份分别列示；内地无稳定公开一手零售渠道。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫、酒窝网，未见表价明确的 LGA 现货 |
| 香港 | HKairport Shop | HK$1,190（原价 HK$1,400） | 750ml · 2015 | 机场店，离港自取 | 有货 | [hkairportshop.com](https://hkairportshop.com/eshop_en/mgs_bollinger) | 2026-12-01 | 非直达商品页（品牌页） |
| 香港 | 屈臣氏酒窖 Watson's Wine（媒体稿标注） | HK$1,500 | 750ml · 2018 | — | 限量礼盒 2026-07 起门店发售 | [am730.com.hk](https://www.am730.com.hk/article/1038831) | 2026-12-01 | 不同年份；媒体稿标注售价，未取得商品页，需人工确认 |
| 香港 | Vintage Grand Cru | HK$2,860 | 750ml · 1990 | 按页面规则 | 11 支 | [vintagegrandcru.com](http://www.vintagegrandcru.com/portfolio/others) | 2026-12-01 | 老年份，单独列示 |

#### 堡林爵 晚除渣年份香槟（Bollinger R.D. (Récemment Dégorgé)）· 2008

- 内地最低：未查到
- 香港最低：HK$2,350（RNG Wine，约 ¥2,001）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫、酒窝网，无 R.D. 现货页 |
| 香港 | RNG Wine | HK$2,350 | 750ml · 2008 | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/categories/2008) | 2026-12-01 | 非直达商品页 |
| 香港 | The Club（HKTV 会员平台） | HK$1,968 | 750ml · 2008 | 按平台运费 | 有货 | [shop.theclub.com.hk](https://shop.theclub.com.hk/bollinger-r-d-extra-brut-2008-cr-jb-bol-rdeb) | 2026-12-01 | 需指定信用卡/The Club 会员资格，属会员价，未计入最低价 |
| 香港 | HKairport Shop | HK$2,980 | 750ml · 2008 | 机场店自取 | 有货 | [hkairportshop.com](https://hkairportshop.com/eshop_en/mgs_bollinger) | 2026-12-01 | 非直达商品页 |

#### 唐培里侬 P2 二度绽放（Dom Pérignon P2 · Plénitude 2）· 2006（另有 2008 / 2000）

- 内地最低：未查到
- 香港最低：未查到
- 澳门报价：未查到
- WS 均价：未查到
- 备注：P2（Deuxième Plénitude）为唐培里侬的晚除渣系列；库克并无官方 P2 产品线，库克对应款为 Krug Collection。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 亿点免税 billiondf（跨境保税） | ¥3,052.37（无货） | 750ml 礼盒 · P2 | 包邮包税 | 无货 | [billiondf.com](https://www.billiondf.com/brand/brand_skus?brand_id=376) | 2026-12-01 | 无货，不计入最低价 |
| 内地 | 亿点免税 billiondf | ¥3,385 | 750ml · P2 | 包邮包税 | 库存待确认 | [billiondf.com](https://www.billiondf.com/brand/brand_skus?brand_id=376) | 2026-12-01 | 页面未明确现货，需人工确认后使用 |
| 内地 | 亿点免税 billiondf | ¥3,180（无货） | 750ml · P2 | 包邮包税 | 无货 | [billiondf.com](https://www.billiondf.com/brand/brand_skus?brand_id=376) | 2026-12-01 | 无货 |
| 香港 | 屈臣氏酒窖 Watson's Wine | 已下架 | 750ml · 2006 礼盒 | — | 已下架（Item No Longer Available） | [watsonswine.com](https://www.watsonswine.com/en/wine/dom-perignon-p2-vintage-2006-with-gift-box-/p/BP_337943) | 2026-12-07 | 2026-12-07 复核：商品已停售 |
| 香港 | Millesima Hong Kong | HK$3,855 | 750ml · 2008 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/champagne-2008.html) | 2026-12-01 | 2008 礼盒装 HK$3,939；2000 年 HK$4,432 |
| 香港 | RNG Wine | HK$3,880 | 750ml · 2008 | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/categories/2008) | 2026-12-01 | 原价 HK$4,380，现价 HK$3,880 |

#### 巴黎之花 美丽时光年份香槟（Perrier-Jouët Belle Époque）· 2014（另有 2013）

- 内地最低：¥1,680（京东 · 樾熠旗舰店）
- 香港最低：HK$1,891（Millesima Hong Kong，约 ¥1,610）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份（2013/2014）分别列示。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 樾熠旗舰店 | ¥1,680 | 750ml | 含税 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%BE%8E%E4%B8%BD%E6%97%B6%E5%85%89) | 2026-12-01 | 平台搜索页为来源页 |
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥2,079 | 750ml · 2014 礼盒 | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E5%B7%B4%E9%BB%8E%E4%B9%8B%E8%8A%B1%20%E7%BE%8E%E4%B8%BD%E6%97%B6%E5%85%89) | 2026-12-01 | 常卖价 ¥2,168；自营礼盒装 |
| 香港 | Millesima Hong Kong | HK$1,891 | 750ml · 2013 GreenBox + 2 杯 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/bottle-champagne.html?page=4) | 2026-12-01 | 非直达商品页 |

#### 凯歌 贵妇年份香槟（Veuve Clicquot La Grande Dame）· 2015（另有 2018 / 2008）

- 内地最低：未查到
- 香港最低：HK$1,550（Lyndhurst Wine，约 ¥1,320）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份分别列示。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫；仅见葡萄酒资讯网 1998 年参考价 ¥1,689，非售卖页 |
| 香港 | Lyndhurst Wine | HK$1,550 | 750ml · 2015 | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/collections/veuve-clicquot) | 2026-12-01 | 直达系列页 |
| 香港 | HK Liquor Store | HK$1,588 | 750ml · 2018 无盒 | 按页面运费规则 | 有货 | [hkliquorstore.com](https://hkliquorstore.com/shop?order=name+desc&category=102) | 2026-12-01 | 2018 带盒 HK$1,648；不同年份单独列示 |
| 香港 | Maison One Hong Kong | HK$1,600 | 750ml · 2018 | 按页面规则 | 有货 | [hk.maisonone.com](https://hk.maisonone.com/) | 2026-12-01 | 非直达商品页 |

#### 泰亭哲 香槟伯爵白中白（Taittinger Comtes de Champagne Blanc de Blancs）· 2015（另有 2013 / 2012）

- 内地最低：未查到
- 香港最低：HK$1,200（Lyndhurst Wine，约 ¥1,022）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份分别列示，不合并最低价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫；仅见 2024 年 ¥2,260 促销记录与淘宝“¥3,480 起”无法核验 |
| 香港 | Lyndhurst Wine | HK$1,200 | 750ml · 2015 | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/collections/taittinger/products/taittinger-champagne-comtes-de-champagne-blanc-de-blancs-2015) | 2026-12-07 | 直达商品页；2026-12-07 复核价 |
| 香港 | Major Cellar | HK$1,380 | 750ml · 2006 | 按页面运费规则 | 有货 | [majorcellar.com](https://majorcellar.com/product/default/lastest?category=5&page=62&per-page=12&show=12) | 2026-12-01 | 老年份，单独列示 |
| 香港 | Millesima Hong Kong | HK$9,755 | 750ml · 2012 | 不含运费 | 有货 | [millesima.com.hk](https://www.millesima.com.hk/bottle-champagne.html?page=4) | 2026-12-01 | 2014 年 HK$9,027；该渠道定价显著偏高，仅作参考 |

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
- 香港最低：HK$1,680（Lyndhurst Wine，约 ¥1,431）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：不同年份分别列示。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫，无 Blanc des Millénaires 现货页 |
| 香港 | Lyndhurst Wine | HK$1,680 | 750ml · 2004 | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/) | 2026-12-01 | 非直达商品页 |
| 香港 | Wine Please HK | HK$1,750 | 750ml · 2017 | 按页面运费规则 | 有货 | [winepleasehk.com](https://winepleasehk.com/collections/new) | 2026-12-01 | 带礼盒 HK$2,050；不同年份单独列示 |
| 香港 | Sovy（二级市场） | HK$5,524 | 750ml · 1990 | 香港免税 | 已售出 | [sovy-net.com](http://sovy-net.com/winesrv/salesitem/6a74b7646faeb04a0656ae11/Charles-Heidsieck/La-Collection-Crayeres-Blanc-des-Millenaires/1990) | 2026-12-01 | 二手/已售，按规则排除，不参与最低价 |

#### 朗颂 贵族特酿年份香槟（Lanson Noble Cuvée Brut Millésimé）· 2008

- 内地最低：未查到
- 香港最低：HK$1,280（RNG Wine，约 ¥1,090）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：按需求优先查 Noble Cuvée Brut；Clos Lanson 未查到可核验公开报价。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫，无 Noble Cuvée 现货页 |
| 香港 | RNG Wine | HK$1,280 | 750ml · 2008 | 按页面运费规则 | 有货 | [rngwine.com](https://www.rngwine.com/categories/2008) | 2026-12-01 | 非直达商品页；Clos Lanson 未查到公开一手报价 |

### C 小农香槟（三梯队 / 10款）

**第一梯队**

#### 雅克·瑟洛斯 初始白中白香槟（Jacques Selosse Initial Blanc de Blancs Brut）· NV（各批次除渣日不同）

- 内地最低：¥4,999（京东 · 名庄葡萄酒自营旗舰店）
- 香港最低：HK$3,650（East Power Vins 力東貿易，约 ¥3,108）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：小农香槟受批次/除渣日影响极大，不同批次分别列示。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | 京东 · 名庄葡萄酒自营旗舰店 | ¥4,999 | 750ml | 含税包邮 | 有货 | [search.jd.com](https://search.jd.com/Search?keyword=%E7%91%9F%E6%B4%9B%E6%96%AF%20%E6%9C%80%E5%88%9D%E7%99%BD%E4%B8%AD%E7%99%BD%E9%A6%99%E6%A7%9F) | 2026-12-01 | 平台搜索页为来源页 |
| 香港 | East Power Vins 力東貿易 | HK$3,650 | 750ml | 按页面规则 | 6 支 | [eastpowerhk.com](http://www.eastpowerhk.com?lang_id=2/) | 2026-12-01 | 非直达商品页 |
| 香港 | 12 Bottles（Cuvées） | HK$3,900 | 750ml · 2025 除渣 | 按页面运费规则 | 有货 | [12-bottles.odoo.com](https://12-bottles.odoo.com/shop/wine-sparkling-5/nyeti01-16-0750-nyetimber-blanc-de-blancs-2016-6845) | 2026-12-01 | 批次（除渣日）不同，单独列示 |
| 香港 | Ginsberg+Chan | HK$4,300 | 750ml | 含税；满 HK$3,000 免运 | 有货 | [ginsbergchan.com](https://ginsbergchan.com/collections/jacques-selosse/products/jacques-selosse-brut-initial-nv-35) | 2026-12-01 | 直达商品页 |
| 香港 | Solera | HK$4,500 | 750ml · 2020 | 满 HK$2,000 免运 | 9 支 | [solera.com.hk](https://www.solera.com.hk/jacques-selosse-initial-2020-750ml.html) | 2026-12-01 | 直达商品页 |

#### 欧格丽 初酿特干型香槟（Egly-Ouriet Les Prémices Extra Brut）· NV

- 内地最低：未查到
- 香港最低：HK$530（Lyndhurst Wine，约 ¥451）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东第三方所售 ¥1,599 为 Les Vignes de Bisseuil 一级园，非 Les Prémices，不可混用 |
| 香港 | Lyndhurst Wine | HK$530 | 750ml | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/zh/collections/egly-ouriet/products/egly-ouriet-les-premices-brut) | 2026-12-01 | 直达商品页 |
| 香港 | 友和 YOHO（云窖供货） | HK$540 | 750ml | 满 HK$800 免运 | 现货 3–5 工作日 | [yohohongkong.com](https://www.yohohongkong.com/zh-cn/product/211292) | 2026-12-01 | 原价 HK$594 |

#### 拉芒迪-贝尼耶 纬度白中白特干型香槟（Larmandier-Bernier Latitude Blanc de Blancs Extra Brut）· NV

- 内地最低：未查到
- 香港最低：HK$490（Lyndhurst Wine，约 ¥417）
- 澳门报价：未查到
- WS 均价：未查到

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 已查：京东、天猫，无 Latitude 现货页 |
| 香港 | Ten Cellars | 已缺货，无标价 | 750ml | — | 缺货（页面提示 request it） | [tencellars.hk](https://www.tencellars.hk/champagne-extra-brut-latitude-larmandier-bernier.html) | 2026-12-07 | 2026-12-07 复核：缺货，页面不再显示价格 |
| 香港 | Lyndhurst Wine | HK$490 | 750ml | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/products/larmandier-bernier-latitude-extra-brut) | 2026-12-07 | WA 91；2026-12-07 复核价，作为当前最低 |

**第二梯队**

#### 乔治拉瓦 橡树园一级园自然干型（Georges Laval Les Chênes Brut Nature 1er Cru）· 2018

- 内地最低：未查到
- 香港最低：HK$2,470（Vynluna Wines，约 ¥2,103）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：中文名“乔治拉瓦”为通用译名（屈臣氏酒窖官微作“乔治拉威尔”）。Georges Laval 年产仅约 2 万瓶，两地均按单瓶报价。 [分类待核对：Les Chênes 的品种比例未在页面标注，暂按混酿归类]

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Vynluna Wines | HK$2,470 | 750ml · 2018 | 按页面运费规则 | 香港现货 | [vynluna.com](https://www.vynluna.com/champagne-sparkling/p/georges-laval-les-chenes-cumieres-premier-cru-brut-nature-2018-bt) | 2026-12-01 | 直达商品页；原价 HK$2,600 |
| 香港 | Cuvees | HK$2,580 | 750ml · 2018 | 满 HK$1,500 免运，否则 HK$90–150 | 有货 | [cuvees.com](https://www.cuvees.com/shop/wine-sparkling-5/laval04-nv-0750-georges-laval-premier-cru-brut-nature-les-chenes-2018-5258) | 2026-12-01 | 直达商品页 |
| 香港 | y18.hk（6 支整箱） | HK$5,168 /瓶 | 6×750ml · 2015 | 预售，2–4 周发货 | 预售 | [y18.hk](https://www.y18.hk/Georges-Laval-Les-Chenes-Brut-Nature-Premier-Cru-Cumieres-2015-(6-x-750ml)-PO-09-0430815) | 2026-12-01 | 预售价，按规则排除，不计入最低价 |

#### 珍妮玫瑰 薇莱园黑中白（Cédric Bouchard Roses de Jeanne · Val Vilaine）· 2018

- 内地最低：未查到
- 香港最低：HK$1,620（Vintage Grand Cru，约 ¥1,379）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：“珍妮玫瑰”为 Champagne Roses de Jeanne 的官方中文名（红樽坊代理用名），酒庄注册名 Cédric Bouchard。单一园、单一年份、零补糖，价格对年份极敏感。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Vintage Grand Cru | HK$1,620 | 750ml · 2018 | 按页面运费规则 | 6 支 | [vintagegrandcru.com](https://www.vintagegrandcru.com/zh-HK/producers/608-cedric-bouchard) | 2026-12-01 | 非直达商品页；2016 年 HK$2,480 |
| 香港 | Lyndhurst Wine | HK$1,850 | 750ml · 2023 | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/collections/champagne/products/cedric-bouchard-roses-de-jeanne-vv-cote-de-val-vilaine-blanc-de-noirs-2023) | 2026-12-01 | 不同年份，单独列示；直达商品页 |
| 香港 | y18.hk（6 支整箱） | HK$1,866 /瓶 | 6×750ml | 预售，2–4 周发货 | 预售 | [y18.hk](https://www.y18.hk/Cedric-Bouchard-Roses-de-Jeanne-Cote-de-Val-Vilaine-NV-(6-x-750ml)-PO-19-0554689) | 2026-12-01 | 预售价，按规则排除 |

#### 赛万 开端一级园（Savart L'Ouverture 1er Cru Brut）· NV

- 内地最低：未查到
- 香港最低：HK$490（Burgundy Cave，约 ¥417）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：“赛万”为 Champagne Savart 的中文通用译名（屈臣氏酒窖官微用“赛万”，另有“萨瓦尔”）。庄主 Frédéric Savart，以 Ecueil 一级村黑皮诺为主。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | Burgundy Cave | HK$490 | 750ml | 运费结账计算 | 24 支 | [burgundycave.com](https://burgundycave.com/products/frederic-savart-louverture-blanc-de-noirs-premier-cru-brut-nv-1-75cl) | 2026-12-01 | 直达商品页 |
| 香港 | CBT Wines | HK$550 | 750ml | 按页面运费规则 | 新到货 | [cbtwines.co](https://cbtwines.co/new-arrivals) | 2026-12-01 | 原价 HK$620；非直达商品页（新品列表） |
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
- 香港最低：HK$2,890（y18.hk，约 ¥2,461）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Les Pierrières 与 Les Maillons 为不同单一园，不可混为一款；本表以 Les Pierrières（白中白）为主口径。

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 京东 / 天猫站内检索未见可核验现货页 |
| 香港 | y18.hk | HK$2,890 | 750ml · 2019 | 按页面运费规则 | In Stock | [y18.hk](https://www.y18.hk/Ulysse-Collin-Les-Pierrieres-Blanc-de-Blancs-Extra-Brut-2019-y18) | 2026-12-01 | 直达商品页；原价 HK$3,200 |
| 香港 | y18.hk | HK$3,808 | 750ml · NV | 按页面运费规则 | In Stock | [y18.hk](https://www.y18.hk/Ulysse-Collin-Les-Pierrieres-Blanc-de-Blancs--(750ml)-LC35-X-03695) | 2026-12-01 | NV 无年份版本，单独列示 |
| 香港 | Vynluna Wines | HK$2,375 | 750ml · Les Maillons V19 | 按页面运费规则 | 香港现货 | [vynluna.com](https://www.vynluna.com/champagne-sparkling/p/georges-laval-les-chenes-cumieres-premier-cru-brut-nature-2018-bt) | 2026-12-01 | 不同单一园（Les Maillons 黑中白），不参与本款最低价 |

**第三梯队**

#### 雅克松 743 号特酿（Jacquesson Cuvée 743 Extra Brut）· NV（743 号）

- 内地最低：未查到
- 香港最低：HK$850（Kerry Wines，约 ¥724）
- 澳门报价：未查到
- WS 均价：未查到
- 备注：Cuvée 700 系列每个编号对应一个基年，743 与 741/742/746 不可混为同款。中文名“雅克松”为通用译名，另有“雅克森”。 [分类待核对：Jacquesson 为 NM 酒商，非 RM 独立酒农，故不纳入“小农精选（RM）”]

| 市场 | 渠道 / 酒商 | 价格 | 规格 | 税费 / 运费 | 库存 | 链接 | 查询日期 | 备注 |
|---|---|---|---|---|---|---|---|---|
| 内地 | — | 未查到 | 750ml | — | — | — | 2026-12-01 | 淘宝第三方“¥1,650 起”为 Dizy Terres Rouges 单一园，非 Cuvée 743，不可核验库存，不采用 |
| 香港 | Kerry Wines | HK$850 | 750ml · Cuvée 743 | 按页面运费规则 | 有货 | [kerrywines.com](https://www.kerrywines.com/catalog/category/view/id/1521/?wine_winery=6652) | 2026-12-07 | 特价（原价 HK$948）；非直达商品页；2026-12-07 复核 |
| 香港 | Major Cellar | HK$980 | 750ml · 743 延迟除渣 | 按页面运费规则 | 有货 | [majorcellar.com](https://majorcellar.com/product/default/index?page=41&per-page=12) | 2026-12-01 | Dégorgement Tardif 延迟除渣版，与常规 743 不同 |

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
| 香港 | The Vintage Wine Club | HK$480 起 | 750ml | 按页面运费规则 | 有货 | [thevintageclub.hk](https://thevintageclub.hk/pages/champagne-roger-coulon) | 2026-12-01 | 非直达商品页（品牌页） |
| 香港 | Lyndhurst Wine | HK$595 | 750ml · L'Hommee | 满 HK$1,000 免运 | 有货 | [lyndhurstwine.com](https://lyndhurstwine.com/zh/collections/roger-coulon) | 2026-12-01 | 不同酒款（L'Hommee），单独列示 |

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

C 组 10 条按用户指定的三个梯队展示（数据字段 tier），梯队只是展示标签，**不改变比价逻辑**：小农香槟仍只做“同一酒款两地对比”，不跨品牌比谁更便宜。

| 梯队 | 定位 | 本页收录 |
|---|---|---|
| 第一梯队 | 硬通货 / 蓝筹股 | 雅克·瑟洛斯、欧格丽、拉芒迪-贝尼耶 |
| 第二梯队 | 八仙过海，各显神通 | 乔治拉瓦、珍妮玫瑰、赛万、皮埃尔·皮特、尤利西斯·科林 |
| 第三梯队 | 潜力概念股 | 雅克松、罗杰古龙 |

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

- **唐培里侬 年份香槟**（Dom Pérignon Vintage）｜国内 未标 / 香港 2017 → 国内未标年份（内地：¥2,049；香港：HK$1,598）
- **路易王妃 水晶香槟**（Louis Roederer Cristal）｜国内 2016 / 香港 2015 → 年份/批次不同（内地：¥2,688；香港：HK$2,270）
- **库克 年份香槟**（Krug Vintage）｜国内 未标 / 香港 2008 → 国内未标年份（内地：未查到；香港：HK$3,780）
- **巴黎之花 美丽时光年份香槟**（Perrier-Jouët Belle Époque）｜国内 2014 / 香港 2013 → 年份/批次不同（内地：¥1,680；香港：HK$1,891）
- **泰亭哲 香槟伯爵白中白**（Taittinger Comtes de Champagne Blanc de Blancs）｜国内 未标 / 香港 2015 → 国内未标年份（内地：未查到；香港：HK$1,200）
- **罗兰百悦 盛世香槟**（Laurent-Perrier Grand Siècle）｜国内 未标 / 香港 N°25 → 国内未标年份（内地：未查到；香港：HK$1,440）
- **乔治拉瓦 橡树园一级园自然干型**（Georges Laval Les Chênes Brut Nature 1er Cru）｜国内 未标 / 香港 2018 → 国内未标年份（内地：未查到；香港：HK$2,470）
- **珍妮玫瑰 薇莱园黑中白**（Cédric Bouchard Roses de Jeanne · Val Vilaine）｜国内 未标 / 香港 2018 → 国内未标年份（内地：未查到；香港：HK$1,620）
- **尤利西斯·科林 皮埃里耶园白中白特干型**（Ulysse Collin Les Pierrières Blanc de Blancs Extra Brut）｜国内 未标 / 香港 2019 → 国内未标年份（内地：未查到；香港：HK$2,890）
- **雅克松 743 号特酿**（Jacquesson Cuvée 743 Extra Brut）｜国内 未标 / 香港 743 → 国内未标年份（内地：未查到；香港：HK$850）
- **路易王妃 年份香槟 2015**（Louis Roederer Vintage Brut 2015）｜国内 2015 / 香港 未标 → 香港未标年份（内地：¥712；香港：未查到）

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

- 全部 38 款**均未取得可合法使用的品牌官方产品正面图**（品牌官网图片受版权保护，酒商图片不允许转存再分发）。
- 因此统一使用自制 SVG 占位图，命名规则 `images/<id>.svg`，尺寸 600×750、统一比例，图上明确标注“图片待补 · PLACEHOLDER”。
- 待补图时：把真实图片按同比例（建议 600×750，WebP/JPEG，宽度 ≤600px）放入 `images/`，文件名与 JSON 中 `image` 字段一致即可，无需改代码；缺失时自动回退 `images/placeholder.svg`。
- 如需替换为官方图，请自行取得品牌方或酒商授权，并在本文件登记来源与授权方式。

---

## 8. 链接失效记录与维护

- 本次核验（2026-12-01）全部链接均可打开；以下类型**天然易失效**，页面已加“查询日期 + 域名”便于识别，失效时请以域名回站内搜索：
  - 电商限时价/促销位：SOGO 香槟分类页、HK Online Wine Shop 首页在售位、Lyndhurst 首页、Millesima 分页列表、RNG Wine 年份分类页、HK Liquor Store 分页店铺页、hkairportshop 品牌页。
  - 酒商价目表页：Solera 的 Krug 价目博文、East Power 首页新品表。
- **维护方式**：打开 `champagne-price-compare.html`，搜索 `const D = [`，每条记录结构统一：
  ```js
  { id, group, house_en, house_cn, cuvee_en, cuvee_cn, vintage, image,
    cn:{p, ch, url, date, spec, note},
    hk:{p, m, url, date, spec, note},
    cn_offers:[{p, ch, spec, tax, stock, url, date, note}],
    hk_offers:[...], notes }
  ```
  改价只改 `cn.p` / `hk.p`（0 表示“未查到”），同时改 `date`；新增渠道往对应 `*_offers` 里加一条即可。
- 改完记得同步改：页面 `UPDATED` 常量（顶部日期自动跟随）。
- 重建本文件：`node make_sources.js`（直接读取 HTML 内嵌数据，保证文档与页面一致）；重建占位图：`python make_images.py`。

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

- [x] 38 款全部出现，D/A/B/C = 5/11/12/10，默认按组展示（D 组置顶）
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
