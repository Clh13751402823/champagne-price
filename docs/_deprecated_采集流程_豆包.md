# 香槟多渠道价格采集流程 · 给豆包

> ⚠️ **本文档已废弃（2026-12-12）**：文中引用的 `fast_collect.js`/`collect_*.js`/Edge CDP 脚本已从 `_batch1/` 清理，请以 **`每日采集SOP_Scrapling版.md`** 为准（Scrapling 驱动，脚本自拉浏览器）。本文件仅留作历史参考。

> 每天执行一次，采集核心香槟酒款的多渠道公开一手零售价。**每天只改「今天日期」即可复用。**
> 工作目录：`E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\_batch1\`（采集脚本都在这）

---

## 〇、核心提效（必读，33 秒 vs 半小时）

**Shopify 站的 `products.json` 是公开静态 JSON，直接 `node fetch` 即可，不要开浏览器。** 实测 4 个 Shopify 站 33 秒采完（vs 旧浏览器方式半小时）。

- **A 类 Shopify 站** → 跑 `node fast_collect.js`（串行 + 站间停 2.5s 避限流，**不开浏览器**）
- **B 类 VGC/portfolio** → 才用 Edge CDP（VGC 无 products.json，必须浏览器渲染）
- **C 类 price.com.hk** → 已知 `p=id` 直接 fetch `product.php`；新 id 才用 CDP 搜

**每日流程**：① `node fast_collect.js`（33 秒采 A 类）→ ② Edge CDP 只采 B 类 → ③ 合并去重 → ④ 出变动报告。总时间 3–5 分钟。

---

## 一、开工前置

1. **A 类 Shopify 站**：直接 `node fast_collect.js`，**不需要 Edge CDP**
2. **B/C 类（VGC/portfolio/聚合）**：需先启动 Edge CDP：
```
Get-Process msedge -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Process "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" -ArgumentList '--remote-debugging-port=9222','--user-data-dir=C:\Users\123\AppData\Local\Temp\edge-cdp-profile','about:blank'
Start-Sleep 6   # curl http://127.0.0.1:9222/json/version 确认存活；掉了就重启
```
3. **今天日期**：`<填今天 YYYY-MM-DD>`，作为所有采到报价的 `date`

---

## 二、采集渠道清单（三类）

### A 类 · Shopify 标准店（`fast_collect.js` 直接 fetch，不开浏览器）
| 域名 | products.json | 注意 |
|---|---|---|
| ginsbergchan.com | ✅ | 过滤 `available:true`，很多 SOLD |
| hkonlinewineshop.com | ✅ | 并发会 `local_rate_limited`，串行+延迟 |
| kingswine.hk | ✅ | 同上 |
| twomoreglasses.com | ✅ | 混卖杯子/葡萄酒，靠 KW 过滤香槟 |

### B 类 · 非标准店（Edge CDP 抓 portfolio/目录卡片，products.json 无效）
| 域名 | 采集方式 |
|---|---|
| vintagegrandcru.com | `portfolio?region=champagne&page=1..6` 抓卡片；老年份/整箱多 |
| winepleasehk.com | 目录/搜索页抓卡片 |
| thevintageclub.hk | 目录页 |
| hk.maisonone.com | 目录页 |

**脚本**：`collect_dp_vgc.js`（改 `KW` 正则换目标酒）或 `collect_vgc_all.js`。

### C 类 · 聚合/单品页（逐商品页抓价）
| 域名 | 采集方式 | sourceType |
|---|---|---|
| price.com.hk | `product.php?p=<id>` 聚合产品页；首页搜不到用已知 p=id | platform |
| millesima.com.hk | 商品详情页 | product |
| burgundycave.com | `/products/<slug>` 商品页 | product |
| kerrywines.com / rngwine.com | 店铺首页/搜索（落地页非直达） | channel |
| solera.com.hk | 部分是 **blog 内容页**（非商品页），标 user 待核 | user |

---

## 三、核心酒款清单（按优先级）

**顶级/高频（每天必采）**：
- **Dom Pérignon**：Vintage（2015/2017/2018）、P2（2000/2006/2008）、P3、Rosé、Vinothèque
- **Krug**：Grande Cuvée（164–174ème Édition）、Vintage（2008/2011/2013）、Rosé（26/27/28ème）、Clos du Mesnil（1989/1996/2002/2003）、Collection（1995）
- **Salon**（2013/2015 在售年份）、**Jacques Selosse**（Millésimé/Initial/V.O./Rosé）
- **Louis Roederer Cristal**（2008–2015）、**Philipponnat Clos des Goisses**（2013–2015 + L.V.）

**次优先（有变再采）**：
Egly-Ouriet Les Crayères、Jacquesson Cuvée（737/743/746/748）、Bollinger R.D./La Grande Année、Charles Heidsieck Blanc des Millénaires、Veuve Clicquot La Grande Dame、Lanson Noble Cuvée、Taittinger Comtes、Laurent-Perrier Grand Siècle

---

## 四、fast_collect.js 说明（A 类主力）

- 改目标酒：编辑脚本顶部 `KW` 正则。**已修正**：`L\.V\.`（原 `l.v.` 会误匹配 Liversan/Live）+ 加 `champagne` 限定过滤非香槟（杯子/橄榄油/波尔多误命中）
- 输出 `fast_collect_<日期>.json`，每条含 `site/title/price/url`
- 串行 + 站间停 2.5s 避 `local_rate_limited`；单站最多 3 页
- **不要开 Edge 浏览器**（直接 fetch 即可）

---

## 五、采集纪律（前任踩过的坑）

1. **只采公开一手零售价**：拍卖/二手/回收/询价/B2B 不要。价格保密/需登录/微信端标 `sourceType:"user"` 或跳过，**不猜价**。
2. **Sold/无货必须标注**：ginsbergchan 等过滤 `available`；无货标「无货/已下架」，不当在售价。
3. **整箱/单支口径**：标价若是整箱（OWC/6支/12支）或礼盒，note 写明口径；整箱价不当单瓶价入库。
4. **不编造 url**：每条价必须带可核验 url；渠道页标 `urlType:"channel"`，商品页标 `product`。
5. **Edge CDP 会掉**：采集中途失败先 `curl http://127.0.0.1:9222/json/version` 确认，掉了按第一节重启。
6. **复用脚本改关键词**：不要重写采集逻辑，改 `_batch1/` 对应脚本的 `KW` 正则或域名即可。
7. **老年份（Krug Collection/Clos du Mesnil/DP 老年份）**：若来源是拍卖/二手，不得按「公开一手零售」入库，标待核验。

---

## 六、输出（每天一份报告）

采集完输出 `每日采集_<日期>.md`，含：

1. **变动清单**：酒款 | 渠道 | 旧价 → 新价 | 涨跌 | date | url（只列有变动的）
2. **新增在售**：之前无价、今天有公开价的（酒款/年份/渠道/价/url）
3. **下架/无货**：之前有价、今天无货或下架的
4. **未采集/缺口**：哪些渠道今天失败（CDP 掉/反爬/需登录/限流）、哪些酒款没采到公开价
5. **原始数据**：采集 JSON 存 `_batch1/`（命名 `collect_<日期>_<渠道>.json` 或 `fast_collect_<日期>.json`）

**对比基线**：与上一次采集报告对比得变动；首次无基线只列当日快照。

---

## 七、可复用要点

- 采集脚本都在 `_batch1/`，**改关键词/域名复用，不要重写采集逻辑**（`cdp.js` 已封装 CDP，`fast_collect.js` 已封装 Shopify fetch）
- 每天只改「今天日期」，其余流程不变
- 采集 JSON 留 `_batch1/` 作次日对比基线
- 遇新渠道先小样本试探（1–2 个商品页）确认可采再全量
- 配套文档：`交接提示词_豆包.md`（项目规则纪律）、`豆包脚本配置清单.md`（全部可复用脚本）
