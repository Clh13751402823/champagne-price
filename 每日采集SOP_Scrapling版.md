# 香槟比价站 · 每日采集 SOP（Scrapling 版）

> 更新：2026-12-12　工作目录：`E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\`
> 采集对象：`data.js` 内 46 卡（A11/B16/C12/D7）对应的公开一手零售价
> **本版替代旧的 `采集流程_豆包.md` / `每日采集提示词_豆包.md`**——旧版引用的 `fast_collect.js` / `collect_dp_vgc.js` / `collect_vgc_all.js` 等脚本已从 `_batch1/` 清理，照旧文档会跑空。

---

## 每日耗时总览

| 环节 | 时间 | 谁做 |
|---|---|---|
| 脚本（`daily.py`：采集+diff+回写+日报） | **约 1 分钟**（56-70 秒） | 自动化 08:00 自己跑 |
| 看日报 + 人工收尾（第七节待复核项） | **5-10 分钟** | 你 |
| 隔天/周末补 B 类（`--tier all`） | 约 2 分 40 秒 | 你手动 |
| **日常合计** | **约 6-11 分钟** | |

> 全流程无需手动开浏览器。失败会如实记入 gaps 并在日报第五节列出，不编造数据。

---

## 〇、为什么换 Scrapling（一句话）

旧方案 A 类走 `products.json` 直 fetch（33 秒，够快）、B/C 类必须开 Edge CDP（会掉线、要手动重启）。**Scrapling 用一套 Python 工具统一执行**：实测静态 `Fetcher` 对 ginsbergchan 会被 403，**统一用 `StealthyFetcher`**（隐身浏览器 + 过 Cloudflare + 自适应元素定位抗改版），A/B/C 三类一套代码跑完，不再依赖手动开 Edge。**主收益**：① A 类破了旧方案限流的两站（hkonlinewineshop/kingswine）；② B/C 类不用再维护 Edge CDP。

---

## 一、环境（已装，位置固定）

| 项 | 值 |
|---|---|
| Python | ⚠️ **用系统 Python**：`C:\Users\123\.workbuddy\binaries\python\versions\3.13.12\python`（下方 bash 里变量 `SYS`） |
| Scrapling + 依赖 | ✅ **系统 Python 里完整可用**（scrapling 0.5.3 + curl_cffi + patchright + browserforge + playwright-blocker + apify + msgspec + anyio + protego，import 实测 OK） |
| ⚠️ 别用 venv | `envs\default\Scripts\python.exe` 那个 venv **缺依赖**（import 报 `playwright_blocker`/`curl_cffi` 缺失），别用它 |
| 浏览器二进制 | 已在 `C:\Users\123\AppData\Local\ms-playwright\`（chromium 1248/1259），无需重下 |
| 参考实现 | 本项目 `_batch1/scrap_collect.py`（A/B/C 三档均已真实跑通）；拍立得项目的 `jd_collect_all.py` 可参考登录态用法 |

**2026-12-12 实测抓取验证**（系统 Python）：
- ginsbergchan products.json：`StealthyFetcher` → 200，579KB，含 dom-perignon，43 秒
- VGC portfolio page=1：`StealthyFetcher` → 200（自动跟 307 跳转），240KB，含 Krug/Dom Perignon，25 张卡，50 秒
- 两站静态 `Fetcher` 均不适用/被挡，**统一用 StealthyFetcher**

**验证环境是否就绪**（每天开工先跑一次）：
```bash
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
"$SYS" -c "from scrapling.fetchers import Fetcher, StealthyFetcher; print('scrapling OK')"
```
若报 `ModuleNotFoundError` → 确认没用错 venv（用上面系统 Python 路径），修复见 §七。

---

## 二、三个 Fetcher 怎么选（核心）

> **⚠️ 2026-12-12 实测校准（ginsbergchan.com products.json，务必先看）**：
> - `Fetcher.get()` → **403 被挡**；`FetcherSession(impersonate='chrome', stealthy_headers=True)` → 仍 **403**
> - `StealthyFetcher.fetch(solve_cloudflare=True, network_idle=True)` → **200 成功**（579KB，含 dom-perignon），耗时 **43 秒/站**
>
> **结论**：A 类 Shopify 站不要一律用静态 Fetcher——被 403 就必须切 StealthyFetcher。Scrapling 的 curl_cffi 指纹过不了 ginsbergchan（旧的 node fetch 能过，是工具差异不是站点变了）。**A 类若追求速度可保留 node fetch（33 秒）；Scrapling 主值在 B/C 类反爬站**。

| Fetcher | 适用 | 对应本站渠道 | 反爬能力 |
|---|---|---|---|
| `Fetcher.get(url)` | 无防护静态页 / 公开 JSON / 不需 JS（**ginsbergchan 会 403，别用**） | price.com.hk/product.php、无防护商品页 | TLS 指纹模拟、headers、HTTP/3、`impersonate="chrome"` |
| `StealthyFetcher.fetch(url, headless=True, network_idle=True, solve_cloudflare=True)` | 动态页 / 反爬 / 需 JS（**A 类被 403 时也用它**） | A 类 Shopify（403 时）、B 类 VGC/winepleasehk/maisonone、C 类 millesima/burgundycave | 过 Cloudflare Turnstile/Interstitial、fingerprint spoofing |
| `StealthySession` | 需登录态 / 多步 | 京东（cf. 拍立得 `jd_collect_all.py` 带 `user_data_dir`）、需登录站 | 持久化 cookie/会话 |

**自适应定位（抗网站改版）**：选中一次元素后 `.find_similar()` 可让 Scrapling 在结构微调后重新定位，减少选择器失效——这是替代"改 DOM 就要改脚本"的关键能力。

```python
from scrapling.fetchers import StealthyFetcher
import json

# 本站统一入口：StealthyFetcher（A/B/C 通吃；实测静态 Fetcher 对 ginsbergchan 403）
# fast 参数（脚本实际用这套，实测单页 150s→32s）：
#   disable_resources 拦图片/CSS/字体 ｜ block_ads 拦广告 ｜ 不等 network_idle（wait=800）
#   DOM 结构不受影响（拦的是资源不是 HTML）
# ⚠️ 参数名是 useragent，不是 user_agent —— 传错会被静默忽略
def fetch(url, wait=800, timeout=60000):
    return StealthyFetcher.fetch(url, headless=True, timeout=timeout, wait=wait,
                                 useragent=UA, solve_cloudflare=True,
                                 disable_resources=True, block_ads=True)

# A 类：products.json 是标准 JSON，直接 json.loads（不是 HTML 解析）
data = json.loads(fetch('https://ginsbergchan.com/products.json?limit=250').body)
for p in data['products']:
    title = p['title']; price = p['variants'][0]['price']; handle = p['handle']

# B/C 类：HTML 页，用统一解析接口（CSS / XPath / find_all / 文本）
page = fetch('https://www.vintagegrandcru.com/portfolio?region=champagne')
for el in page.css('.product-row'):
    href = el.css('a[href^="/wines/"]')[0].attrib['href']
    price = el.css('[class*=price]')[0].text
```

> 只有**无防护的静态站**才考虑 `Fetcher.get()`（如 price.com.hk 部分页）；本站 A 类实测 403，一律走 StealthyFetcher。

---

## 三、采集渠道清单（沿用既有知识，改由 Scrapling 执行）

### A 类 · Shopify 标准站（`StealthyFetcher` + products.json）
| 域名 | 入口 | 注意 |
|---|---|---|
| ginsbergchan.com | `/products.json?limit=250` | 过滤 `available:true`，很多 SOLD；静态 Fetcher 会 403 |
| hkonlinewineshop.com | 同上 | 旧方案限流，StealthyFetcher 实测可采；脚本串行 + 站间 2s |
| kingswine.hk | 同上 | 同上 |
| twomoreglasses.com | 同上 | 混卖杯子/葡萄酒，靠 KW 过滤香槟 |

### B 类 · 非标准店（`StealthyFetcher.fetch` + network_idle）
| 域名 | 采集方式 | 备注 |
|---|---|---|
| vintagegrandcru.com | `portfolio?region=champagne&page=1..6` | 老年份/OWC 多，标待核验 |
| winepleasehk.com | 目录/搜索页 | |
| thevintageclub.hk | 目录页 | |
| hk.maisonone.com | 目录页 | |

### C 类 · 聚合/单品页（**脚本已接入，但有速度/精度限制，见 §八**）
| 域名 | 采集方式 | sourceType |
|---|---|---|
| price.com.hk | `product.php?p=<id>` 已知 id 直接取；新 id 用 `StealthyFetcher` | platform |
| millesima.com.hk | 商品详情页 | product |
| burgundycave.com | `/products/<slug>` | product |
| kerrywines.com | 分类页（HTTP 403 反爬，在 `C_SKIP`） | channel |
| rngwine.com | **直达商品页**（慢站 50-265s，仅 `--tier all` 跑；原分类页会误采菜单价区间） | product |
| cuvees.com | 商品详情页（Georges Laval 的替代渠道，2026-12-12 接入） | product |
| solera.com.hk | 部分是 blog 内容页 | user 待核 |
| **lyndhurstwine.com**（8 url） | **Shopify：`/products.json` 一次拿 250 产品**（4-10s，不逐页） | product |
| **burgundycave.com** | **Shopify：`/products.json`**（同上） | product |
| eastpowerhk.com / y18.hk / vynluna.com 等 | 商品页，脚本从 data.js 自动读 url（fast 模式并发） | product/channel |

C 类 url **不硬编码**：`scrap_collect.py --tier C` 从 `data.js` 的 cn/hk/mo 字段动态提取白名单域名 url；其中 `C_SHOPIFY` 名单内的站自动走 products.json。

### （暂不采）需登录/APP
京东（cn）/澳门渠道：无公开 JSON；拍立得项目有登录态方案（`jd_login.py` + `StealthyFetcher` + user_data_dir），香槟站无此需求，沿用快照。

---

## 四、核心酒款清单（按优先级，沿用）

> `data.js` 46 卡的实际分布是 A 组 11 / B 组 16 / C 组 12 / D 组 7。下面是按**酒庄重要性**排的采集优先级，与 data.js 的 `group` 字段不是同一维度——采集不看 group，看的是这款酒值不值得每天盯。

**顶级/高频（每天必采）**：
- **Dom Pérignon**：Vintage(2015/2017/2018)、P2(2000/2006/2008)、P3、Rosé、Vinothèque
- **Krug**：GC(164–174ème)、Vintage(2008/2011/2013)、Rosé(26/27/28ème)、Clos du Mesnil(1989/1996/2002/2003)、Collection(1995)
- **Salon**(2013/2015)、**Jacques Selosse**(Millésimé/Initial/V.O./Rosé)
- **Cristal**(2008–2015)、**Clos des Goisses**(2013–2015 + L.V.)

**次优先（有变再采）**：Egly Les Crayères、Jacquesson 737/743/746/748、Bollinger R.D./LGA、CH Blanc des Millénaires、Veuve Grande Dame、Lanson Noble Cuvée、Taittinger Comtes、Laurent-Perrier Grand Siècle

---

## 五、每日流程

> **⚙️ 已配置两个自动化**：
> - 每天 **08:00**「每日采集（ac档）」跑 `daily.py`（A+C，约 1 分钟）
> - 每周日 **09:00**「每周全量（含B类）」跑 `daily.py --tier all`（约 2 分 40 秒）
> 产出采集 JSON + diff + data.js 回写 + history.js + 日报，无需人工盯。要改时间或暂停，在自动化管理里操作。人工只需看日报第七节「待人工复核」。

1. **开工**：跑 §一 的 import 验证；确认今天日期
2. **一键完成（推荐）**：`"$SYS" daily.py`
   - 自动做 5 步：采集（默认 `ac` 档）→ diff 涨跌（自动找同档基线）→ **回写 data.js（页面数据源）** → **记价格历史并重建 history.js** → 生成日报
   - 回写规则见 §八 `apply_prices.py`：只按 `map_collect.json` 里 10 张已确认口径的卡写 `hk.p`/`hk.date`，口径不符（整箱/别的年份/别的版本）一律不写
   - 产出：`_batch1/collect_scrapling_<日期>_ac.json`（次日基线）、`_batch1/diff_<日期>.md`（涨跌清单）、`每日采集_<日期>.md`（日报七节）
   - 实测：**1-2 分钟**跑完 5 步，58 条
   - 变体：`daily.py --tier all`（含 B 类）、`--date 2026-12-13`、`--max-urls 24`、`--force-c`

   **B 类渠道参考价隔天或周末补**：`"$SYS" daily.py --tier all`（A+B+C 并行约 2 分 40 秒）。B 类 78 条多为渠道参考价（不入库），不必每天跑
3. **只补跑 diff**（已有采集 JSON 时）：`"$SYS" diff_collect.py --today collect_scrapling_<今天>_ac.json --prev collect_scrapling_<昨天>_ac.json`
4. **人工收尾**：日报第七节「待人工复核」逐条看（消失/疑似下架、regex 兜底价）

> 采集脚本 `scrap_collect.py` 输出 `collect_scrapling_<日期>_<tier>.json`；对比脚本 `diff_collect.py` 输出涨跌清单（见 §八）。参考 `每日采集_2026-12-11.md` 为报告格式基准（含变动清单/新增/下架/缺口/留档/待拍板七节）。
>

---

## 六、采集纪律（不可违反）

1. **只采公开一手零售价**：拍卖/二手/回收/询价/B2B 不要；保密/需登录标 `user` 或跳过，**不猜价**。
2. **Sold/无货必标**：`available:false` 不当在售价。
3. **整箱/单支口径**：OWC/6支/12支/礼盒价 note 写明，不当单瓶价入库。
4. **不编造 url**：每条带可核验 url；渠道页 `urlType:"channel"`、商品页 `"product"`；有价格必带 `date`。
5. **老年份待核验**：Krug Collection/Clos du Mesnil、DP 老年份若来源拍卖/二手，标待核验，不按一手入库。
6. **限流处理**：脚本已串行 + 站间 2s；仍被限流就拉长 `time.sleep` 或换 StealthyFetcher 的 `wait` 时间；仍失败记入 JSON 的 `gaps`，不臆断下架。
7. **日期用实际查询日**：不要统一写某天。

---

## 七、环境修复（依赖缺失时）

**先确认用对了 Python**——系统 Python（`versions\3.13.12\python`）依赖齐全；venv（`envs\default\Scripts\python.exe`）缺依赖。绝大多数报错是选错环境。

若确实需要补装（2026-12-12 踩坑记录）：
- ❌ `pip install "scrapling[fetchers]"` 官方源：卡在 playwright 42.7MB 下载（十几分钟）
- ❌ 清华源整体装：报 `click>=8.3.0` 找不到 + 缺 `curl_cffi`
- ✅ **可行做法**：curl_cffi 用官方源单装（2.1MB），其余用清华源逐包装：
```bash
PIP="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python -m pip"
$PIP install curl_cffi                                    # 官方源
$PIP install playwright patchright browserforge playwright-blocker apify-fingerprint-datapoints msgspec anyio protego -i https://pypi.tuna.tsinghua.edu.cn/simple
```
浏览器二进制已在 ms-playwright 缓存，通常不用重下；若缺则 `"$SYS" -m playwright install chromium`。

---

## 八、采集脚本（已落地 + 实测）

`_batch1/` 里旧的 `fast_collect.js` / `collect_*.js` 已清理，**现用脚本：`_batch1/scrap_collect.py`**（Scrapling 版，2026-12-12 实测通过）。

```bash
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站/_batch1"
"$SYS" scrap_collect.py --tier ac      # ★每日主价快档：A+C 并行，约 1 分钟（跳过 B 渠道参考价）
"$SYS" scrap_collect.py --tier A       # A 类 4 站 Shopify，约 50-75 秒
"$SYS" scrap_collect.py --tier B       # B 类 VGC 6 页，并发3 约 93 秒
"$SYS" scrap_collect.py --tier C       # C 类全量 24 url，约 1 分 45 秒（含 rngwine 慢站约 6 分钟）
"$SYS" scrap_collect.py --tier all     # A+B+C 三档并行，约 2 分 40 秒（隔天或周末跑一次）
# 可选 --date YYYY-MM-DD / --out 自定义输出
```

**实测结果（2026-12-12）**：
| 档 | 结果 | 耗时 | 缺口 |
|---|---|---|---|
| A 类 | 4 站全 200（含旧方案限流的 hkonlinewineshop/kingswine），命中 **17 条**（KW 已修勃艮第误命中） | 50-75 秒 | 0 |
| B 类 | VGC 6 页全采，命中 **78 条**（老年份/OWC 全标待核） | **93 秒**（并发3；串行 3.5 分钟） | 0 |
| C 类 | **全部 24 个 url，命中 41 条**（Shopify 支 35 + 通用支 6） | **1 分 44 秒** | 6（`C_SKIP` 跳过）+ rngwine 2 + hkairportshop 1 |
| **`--tier ac`** ★ | **58 条**（A17+C41，跳过 B） | **70 秒** | 9 |
| `--tier all` | **136 条**（A17+B78+C41） | **2 分 42 秒**（三档并行；串行 5-6 分钟） | 9 |

> **并发策略（2026-12-12 实测）**：B 类 `AsyncStealthySession(max_pages=3)` 并发抓 6 页，3.5 分钟→93 秒，卡片数与串行一致；`--tier all` 用 `ThreadPoolExecutor(3)` 让 A/B/C 三档同时跑（不同域名无冲突），总时长取 max 而非 sum。实测 136 条数据完全一致。
> **已实测不可行**（别再试）：VGC 静态 Fetcher（403）、关 solve_cloudflare（403）、StealthySession 复用（拿不到渲染后 DOM，卡片 0）。

**C 类三层优化（2026-12-12，从 10 分钟/4 页 → 1 分 44 秒/全量）**：
1. **Shopify 支走 products.json**：`lyndhurstwine.com`（8 个 url）、`burgundycave.com`（1 个）实测都是 Shopify，`/products.json` 一次拿 250 产品（4-10 秒），不再逐页。命中 35 条，价格字段直接来自 JSON（最可靠）。
2. **通用支 fast 模式 + 并发 4**：`disable_resources=True` + `block_ads=True` + 不等 `network_idle`（`wait=800`），单页 150s→**32s**（快 4.7 倍，DOM 结构不受影响）；`AsyncStealthySession(max_pages=4)` 并发抓。
3. **价格三级提取 `extract_price()`**（单测 5/5 过，`test_price_pick.py`）：
   - ① JSON-LD `@type:Product` 的 `price`（最可靠，实测 millesima `price:15920`）
   - ② 通用内嵌 `"price":N`
   - ③ 高频货币正则兜底（过滤 <100 的运费/推荐位）
   - 输出 note 标注用了哪种方法（`json-ld`/`inline-json`/`regex`）
4. **商品页标题校验 `verify_title()`**：从 data.js 的 id 拆关键词（如 `krug-clos-du-mesnil` → krug/clos/mesnil，去 blanc/brut/nv 等停用词），要求页面 ≥2 个命中——**防 url 失效后跳到别的商品抓到错价**（实测能识别 `dom-perignon-vintage` 页面实为 Cristal 的错位）。校验通过才采价，失败进 gaps。

**⚠️ C 类已知缺口（站点级限制，非脚本缺陷）——已内置 `C_SKIP` 默认跳过省时间**：
| 域名 | 原因 | 状态 |
|---|---|---|
| price.com.hk | **Cloudflare Turnstile managed 挑战**，solve_cloudflare 3 次均失败；real_chrome 需本机 Chrome（当前无） | 默认跳过，`--force-c` 可试 |
| watsonswine.com | HTTP 410 页面已删除 | 默认跳过 |
| vynluna.com / y18.hk | HTTP 404 url 失效，需在 data.js 更新 url | 默认跳过 |
| kerrywines.com | HTTP 403 反爬（Magento） | 默认跳过 |
| hkairportshop.com | 价格 JS 动态渲染，三级提取未命中；**且标题校验失败**（页面商品与 data.js 不符） | 进 gaps |

> `C_SKIP` 里的域名每日默认跳过（记入 gaps 说明原因），避免在必失败的站上浪费 5+ 分钟；需要重试加 `--force-c`。
>
> 精度提醒：通用支少数走 `regex` 兜底的建议下单前复核；Shopify 支与 `json-ld` 方法的价格可直接采信。

输出：`collect_scrapling_<日期>_<tier>.json`（含 date/source/count/gaps/products，每条带 site/title/price/url/available/sourceType/date/note）。

**脚本内置采集纪律**：KW 正则过滤香槟 + `NOT_CHAMPAGNE` 排除勃艮第/波尔多产区词（防 Comtes Lafon 误命中）；`available:false` 的 Sold 不入库；整箱/老年份 note 标待核；不编造 url；date 用实际查询日。

> B 类实测含 Bouchard Ursules 2012/2013（VGC HK$3,620/2,860）——注意这是**渠道参考价**，Ursules 是否入库仍待拍板（线 A 边界：C 组 Batch 3）。

### 一键日报脚本 `daily.py`（★每日就用这个）

```bash
"$SYS" daily.py                # 默认 ac 档：采集 + diff + 日报，一次跑完
"$SYS" daily.py --tier all     # 含 B 类渠道参考价
```

自动产出三份：
| 文件 | 内容 |
|---|---|
| `_batch1/collect_scrapling_<日期>_<tier>.json` | 原始数据（次日基线） |
| `_batch1/diff_<日期>.md` | 涨/跌/新增/消失四段完整清单 |
| `每日采集_<日期>.md` | 日报七节（概览/变动/新增/下架/缺口/留档/待复核） |
| `../data.js`（根目录） | **页面数据源，按 `map_collect.json` 回写 `hk.p`/`hk.date`** |
| `../history.js`（根目录） | **价格历史，页面 sparkline 数据源**（`_batch1/price_history.json` 生成） |

基线自动找：`_batch1/` 下最近一份**同档**采集 JSON（排除当天）。首次运行无基线只出当日快照，次日自动开始对比。
日报第二节变动清单直接来自 diff；第五节缺口来自采集 gaps（含 `C_SKIP` 跳过原因）；第七节列出需人工复核项。

**实测（2026-12-12）**：ac 档 56-70 秒，58 条，日报 + diff 同时生成；diff 分支已验证（涨0/跌0/新增0/消失0/持平58）。

### 价格回写脚本 `apply_prices.py`（采集 → 页面）

采集只产 JSON，页面读的是 `data.js`，中间靠这个脚本打通。

```bash
"$SYS" apply_prices.py --date 2026-12-12           # dry-run 看差异
"$SYS" apply_prices.py --date 2026-12-12 --write   # 实际写入
```

**只改 `hk` 对象的 `p` 和 `date`**，url/m/spec/note/offers 一律不动。

匹配靠 `_batch1/map_collect.json` 固化映射（10 张卡，`confirmed_at: 2026-12-12`）：
- `by: "title"` + `key` = 采集条目标题，`site` = 渠道 → 当天 JSON 里精确找
- **口径不符的卡不映射**，列在 `excluded` 里并写明原因：6x75cl 整箱、别的年份（DP 2018 vs 卡 2017）、别的版本（Krug GC 174/169 vs 卡 173）、老酒（Veuve 1990s）

`daily.py` 已内置这一步（第 3 步），每天自动跑，无需手动。

新增卡要能自动更新时，往 `map_collect.json` 的 `mapping` 里加一条（先确认年份/版本/瓶型与卡一致）。

### 变动对比脚本 `diff_collect.py`

采集的**核心产出是涨跌清单**，用这个脚本比两份采集 JSON 得出来：

```bash
"$SYS" diff_collect.py --today collect_scrapling_<今天>_all.json --prev collect_scrapling_<昨天>_all.json
# 无基线时只出当日快照：--today X.json
# 可选 --json 存结构化结果
```

输出四段：**涨 / 跌 / 新增在售 / 消失（需人工复核下架）** + 持平统计。匹配键 `site + 归一化 title`（去产品 ID 前缀/标点），价格解析兼容 `HK$ 4,640`/`5050.00`/`¥1,280`。

**2026-12-12 实测**：
- 构造数据验证全分支：1375→1580 判 +14.9%、8000→7500 判 -6.2%（跨币种解析 OK）、新增/消失各 1 条，全部正确
- **真实端到端**：今日 A 类 17 条 vs 12-11 报告记录价基线 6 条 → 涨 1（Salon 2013 twomoreglasses 8350→8730，+4.6%）、持平 5、新增 11。基线文件 `_batch1/baseline_2026-12-11_from_report.json`（从 `每日采集_2026-12-11.md` 真实记录价提取，非当日原始 JSON）

> 日常使用时基线就是前一天的 `collect_scrapling_<日期>_<tier>.json`，不用手工造；上面的基线文件仅用于本次演示。

---

## 九、配套文档

**根目录**
- 本文件 — 采集 SOP
- `每日采集_<日期>.md` — 日报（daily.py 自动写，格式基准见 `每日采集_2026-12-11.md`）
- `sources.md` — 已核验来源清单

**`docs/`**
- `交接提示词_豆包.md` — 项目规则纪律
- `_deprecated_采集流程_豆包.md` — 旧版采集流程（已被本文件取代，仅存档）
- `Batch2简报.md` / `UI评审_像素君.md` / `流程优化执行方案_豆包.md` / `润色执行提示词.md`

**`_archive/`**（一次性脚本与备份，仅供追溯，不要执行）
- `scripts/` — bench/probe/diag 类探测脚本 + 旧 Edge CDP 方案
- `backup/` — 旧快照与页面备份

---

## 十、排障与回滚

### 常见故障对照

| 现象 | 先查 | 处置 |
|---|---|---|
| 采集 0 条 | 跑 §一 import 验证；`collect_scrapling_<日期>_ac.json` 的 `gaps` | 全 gaps → 大概率 IP 被限或网络断，隔 30 分钟重跑 |
| 某个站全失败 | 单独 `--tier C --force-c` 试；看 gaps 里的 reason | 站点级限制（见 §八 `C_SKIP` 表）就不用再试 |
| 单页卡住 60s+ | 日志里的 `Page.goto: Timeout` | 该站是慢站 → 加进 `C_SLOW`，改串行 + 120s |
| 价格明显不对（如 Bollinger RD 报 $500） | 点开 url 看上下文 | 多半采到菜单价区间/推荐位；`extract_price` 已过滤"以下/under/起"，仍错就加 `C_SKIP` |
| 抓到别的酒款的价格 | `verify_title` 是否通过 | 失败会进 gaps；若误放行，说明 id 关键词太弱，补 `SITE_NOTE` 或换 url |
| data.js 页面打不开 | `node _validate.js` | 报错就回滚，见下方 git 命令 |
| diff 把整批判成"新增/消失" | 基线档位是否一致 | `ac` 只能对 `ac`、`all` 只能对 `all`，混档必错 |

### 回滚（改坏了立刻执行）

```bash
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站"

# 1) 只回滚数据文件（最常见）
git checkout -- data.js

# 2) 回滚到上一个提交（含脚本改动）
git log --oneline -5          # 先看要回哪
git reset --hard <commit>

# 3) 只回滚某一次提交的文件
git checkout <commit> -- data.js

# 回滚后必须验证
node _validate.js                      # 期望 OK 46 items
python _batch1/test_price_pick.py      # 期望 9/9 通过
```

### 加新卡到自动回写

1. 先在 `data.js` 加卡，确认 `vintage`/`vhk`/`bottleSize` 写准（这是回写的口径依据）
2. 跑一次 `daily.py`，在 `_batch1/collect_scrapling_<日期>_ac.json` 里找到该款的 title 和 site
3. 往 `_batch1/map_collect.json` 的 `mapping` 加一条：
   ```json
   "你的卡id": {"by": "title", "key": "采集里的完整标题", "site": "渠道域名", "reason": "为什么口径一致"}
   ```
4. 下次 `daily.py` 自动回写。**口径不确定就先别加**，宁可不动价。

### 判断"这条采集能不能回写"的三条硬标准

1. **年份对得上**：卡 `vhk: 2015`，采集标题必须是 2015（NV 卡除外）
2. **瓶型对得上**：`6x75cl`/`Magnum`/`1.5L` 一律不回写单瓶卡
3. **版本对得上**：Krug GC 卡是 173ème，174ème/169ème 不回写

三条全过才写；有一条不符就进 `map_collect.json` 的 `excluded` 并写明原因。
