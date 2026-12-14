# 香槟比价站 · 每日采集 SOP（Scrapling 版）

**版本 v2.7** ｜ **更新 2026-12-14 00:22** ｜ **状态：可用（已通过全流程测试 + 文档自检）**

| 项 | 值 |
|---|---|
| 工作目录 | `E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\` |
| 采集对象 | `data.js` 内 **86 卡**（A18/B41/C20/D7）的公开一手零售价 |
| 自动任务 | 每天 08:00 `daily.py`（ac 档，约 1 分钟）；每周日 09:00 `--tier all` |
| 人工耗时 | 5-10 分钟（看日报 + 收尾） |

## 版本变更

| 版本 | 日期 | 变更 |
|---|---|---|
| v1.0 | 2026-12-12 | 初版。Scrapling 三档采集（A/B/C）、每日流程、采集纪律、排障回滚 |
| **v2.0** | **2026-12-13** | ① 新增第十一章：多版本/整箱/版本条带（11.1-11.10）<br>② 卡数 46→71（年份拆卡导致 B 组 16→39）<br>③ 删掉已不存在的脚本引用（gc_write/gc_dedup/pack_write）<br>④ 统一 Python 路径为系统解释器 `$SYS`<br>⑤ 补目录、备份策略、数据回流章节 |
| **v2.1** | **2026-12-13 18:30** | **全流程实测校准**（6 阶段测试，data.js md5 未变）<br />① §八 实测表格全换：A 类 4 站 17 条 → **9 站 93 条 / 134s**；ac 58→**132 条 / 118s**；all 136→**214 条 / 133s**<br />② 新增「diff 误判的三种情况」（采集范围变更/过滤规则变更/基线错误）<br />③ rngwine「慢站 50-265s」→ **16s**<br />④ 补 `--tier A` 单跑回写只有 4/10 的说明<br />⑤ 日报七节 → **八节**（补「未收录但有货」）<br />⑥ venv 警告改为「无 venv，统一用系统 Python」 |
| **v2.2** | **2026-12-13 20:46** | **移动端适配**（iPhone 13 Pro Max 428×926 实测）<br />① 新增第十二章：7 项适配 + 3 个必踩的坑 + 验证脚本<br />② 表格 11 列 → 手机端 4 列（总宽 1120→360px，无横滑）<br />③ 版本条带 240→374px（12 柱全可见）<br />④ 图片列 84→60px（一屏 1 张卡 → 2 张）<br />⑤ 柱高手机端 40-100%、vintage 标签截断、收藏级说明每版本一行 |

| **v2.4** | **2026-12-14 23:20** | **评分与信任信号补齐**（同日 3 轮）<br />① 映射 23 → **27 条**（标题 slug 命中 + 价格与卡 HK 价差 ≤3% 双重校验，挡掉串年份/串桃红 4 例）<br />② 评分覆盖 33/86 → **50/86**（补 18 款主力年份，排除 Cristal Rosé 2013 等 3 例串款）<br />③ 卡片新增报价陈旧度提示（香港报价 >7 天显示核实日期与天数，>30 天转红）<br />④ 对比度 AA 达标（#b5654a 4.04 → #c47052 4.75）<br />⑤ 排序新增「组内：评分高→低」，筛选新增村庄/级别/补糖/适饮期 4 维 |
| **v2.3** | **2026-12-13 21:46** | **数据状态对齐**（v2.2 之后又改了 4 轮代码，文档未跟）<br />① 卡数 71→**84**（A18/B41/C18/D7），新增 13 张卡（菲丽宝娜5/罗杰古龙2/蒂姿2/堡林爵2/路易王妃1/酩悦2）<br />② 映射 10 → **23**（当次值，v2.4 起为 27）<br />③ B 类并发 3→**6**：330s→**51s**（快 6.5 倍，81 条不变）<br />④ 实测耗时全换：ac **118s/132条**、all **133s/214条**、A 类 **134s/93条**<br />⑤ 日报第七节→**第八节**（待复核在第八节）<br />⑥ `_validate` 期望 **OK 86 items**（v2.3 时为 84，随卡池增长同步）<br />⑦ 新增**瑕疵款筛选**（7 个 chip）+ `verify_dom.py` 11 条 DOM 断言
| **v2.4** | **2026-12-13 22:00** | **文档自检机制**（根治漂移）<br />① 新增 `check_sop.py`：从 data.js/map_collect.json/脚本源码/日报现读真值，比对 SOP 7 项数字<br />② 全量检查（`check_all`）：不只查'真值存在'，而是所有同类数字必须等于真值——负向测试证明只查存在会漏<br />③ 不一致报行号+修复建议并 exit 1，可接 CI<br />④ §11.7 加第 5 步「文档自检」<br />⑤ 本次 SOP 已通过 7/7 自检

| **v2.5** | **2026-12-13 22:50** | **链接审计后数据同步**<br />① Krug GC **12 版 → 10 版**（165–174ème）：162/164ème 的 burgundycave 页面实测 404，已从 variants 删除<br />② 全文 6 处「12 版 / 162–174」描述同步为「10 版 / 165–174」<br />③ §11.10 的 164ème 售罄教训补「后续已删」说明<br />④ 收藏级说明示例改用现存在版本（165ème / 166ème）

| **v2.6** | **2026-12-14 00:05** | **新增第十三章 公网部署**<br />① 13.1 部署前 9 项检查（SEO/OG/封面/robots/sitemap/_headers/preload/版权声明）<br />② 13.2 三步上线（set_domain.py → git remote → Cloudflare Pages）<br />③ 13.3 缓存策略 + 13.4 daily.py 第 6 步自动 push<br />④ 13.5 说明 CSP 保留 `file:` 的理由（双场景兼容，非疏漏）<br />⑤ 13.7 已知限制 + 13.8 五个部署期踩的坑（phFor 二次失败/lazy 误判/stale 误标黄/过采样 17 倍）

| **v2.7** | **2026-12-14 00:22** | **新增 §11.11 提交前自动快检（pre-commit）**<br />① 钩子入库 `_batch1/git-hooks/pre-commit` + `core.hooksPath` 启用命令<br />② 只跑两条快检（check_sop 1.5s + check.js --quick 0.4s），浏览器链明确不进钩子<br />③ 失败处理 / `--no-verify` 逃生口 / 完整链仍需手动<br />④ 记录 CRLF 坑（`.gitattributes` 强制 LF）<br />⑤ 同步修复 `check.js` 3 处硬编码总数（46/7 → 动态读 `D.length`）与 `check_sop.py` ROOT 绝对路径
| **v2.8** | **2026-12-14 13:20** | **Egly-Ouriet 扩款 +2**<br />① 卡数 84→**86**（C 组 18→**20**）：新增 `egly-ouriet-les-vignes-de-bisseuil`（比塞伊一级园）/ `egly-ouriet-les-vignes-de-vrigny`（维里尼一级园）<br />② 价格口径警示：thevintageclub 两款均为**整箱 6×75cl**（HK$3,900 / HK$3,600），采集抓到的 HK$700/620 是**划线原价**，主价改记折单瓶 HK$650 / 单瓶 ginsbergchan HK$690<br />③ 两款当前均 **sold out**；内地京东全站无 Egly-Ouriet（4 种关键词实测），淘宝未登录无法核验<br />④ `_validate` 期望 **OK 86 items**

> **本版替代旧的 `采集流程_豆包.md` / `每日采集提示词_豆包.md`**——旧版引用的 `fast_collect.js` / `collect_dp_vgc.js` / `collect_vgc_all.js` 等脚本已从 `_batch1/` 清理，照旧文档会跑空。

**维护提醒**：数据或脚本变动后，同步更新本文件对应章节 + 上面的版本变更表。文档过期比没文档更坑。

---

## 目录

| 章 | 内容 | 什么时候看 |
|---|---|---|
| 〇 | 为什么换 Scrapling | 只想知道值不值得 |
| 一 | Python 路径、依赖、venv 坑 | **每天开工先看** |
| 二 | Fetcher 三选一 | 加新站时 |
| 三 | A/B/C 三类渠道 + 可采状态 | 加新站时 |
| 四 | 哪些款每天盯 | 调整优先级时 |
| 五 | 08:00 自动跑 + 人工收尾 | **每天** |
| 六 | 7 条硬规矩 | 写数据前 |
| 七 | 依赖缺失怎么补 | 环境坏了 |
| 八 | 4 个脚本用法 + 实测耗时 | **每天** |
| 九 | 相关文档索引 | 找资料 |
| 十 | 采集侧故障 + git 回滚 + 备份 | 出问题 |
| **十一** | **多版本 / 整箱 / 条带** | 加新卡、补版本 |
| **十二** | **移动端适配**（iPhone 13 Pro Max 428×926） | 改手机端样式时 |
| └ 11.1 | 三种形态决策树（拆卡 or 条带） | **先看这个** |
| └ 11.6 | 五个数据陷阱 | 数据不对时 |
| └ 11.7 | 验证清单（含 DOM 断言 + 文档自检） | **每次改完必跑** |
| └ 11.9 | 页面/数据/视觉排障表 | **出问题先查** |
| └ 11.10 | 数据回流与刷新触发 | 季度维护 |
| └ 11.11 | **提交前自动快检**（pre-commit） | 启用钩子、提交被拦时 |
| └ 12.3 | DOM 断言验证（弃用截图） | 改页面样式时 |
| **十三** | **公网部署**（SEO / 缓存 / 自动推送） | 首次上线、换域名时 |
| └ 13.1 | 部署前 9 项检查清单 | 上线前 |
| └ 13.2 | 三步上线（域名→仓库→CF Pages） | **上线必看** |
| └ 13.7 | 已知限制（9张陈旧/1张无图） | 别当 bug 修 |
| └ 13.8 | 5 个部署期踩的坑 | 改图片/stale 前 |

---

## 每日耗时总览

| 环节 | 时间 | 谁做 |
|---|---|---|
| 脚本（`daily.py`：采集+diff+回写+日报） | **约 2 分钟**（118 秒） | 自动化 08:00 自己跑 |
| 看日报 + 人工收尾（第八节待复核项） | **5-10 分钟** | 你 |
| 隔天/周末补 B 类（`--tier all`） | 约 133 秒（B 类并发已改 6） | 你手动 |
| **日常合计** | **约 7-12 分钟** | |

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
| ⚠️ 无 venv | 本项目**统一用系统 Python**，没有 venv。若某天出现 venv（如 `envs\default\Scripts\python.exe`），**一律不要用**——历史经验是缺依赖（`playwright_blocker`/`curl_cffi` 缺失） |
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

**2026-12-13 新探测的 Shopify 站**（都可用 `/products.json?limit=250` 一次拿全量）：

| 域名 | 商品数 | 香槟相关 | 备注 |
|---|---|---|---|
| **openbottle.com.hk** | 250 | 19 | ★ 实测有更低报价（巴黎之花 295 / 酩悦 253） |
| jebsenwinesandspirits.com | 250 | 25 | 捷成，代理多个香槟品牌 |
| cellar-door.wine | 247 | 21 | 香槟专门零售 |
| mywineman.com | 250 | 16 | 欧洲产区为主 |
| thevintageclub.hk | 250 | 37 | ★ 香槟占比最高，已采（菲丽宝娜 2200 / 罗杰古龙 480） |
| altayawines.com | 250 | 0 | 标题不含 champagne，匹配不到 |

> **2026-12-13 已接入 `scrap_collect.py` 的 A 类**（`SHOPIFY` 列表）：A 类从 4 站扩到 **9 站**，实测单次 98 条 / 约 2 分钟（原 15 条 / 45 秒）。
>
> 同步改了两处过滤：
> - `KW` 补 `deutz|ruinart|delamotte|savart|pierre peters|coulon|laval|champagne`（原来 cellar-door 21 个香槟命中 0）
> - `NOT_CHAMPAGNE` 补 `6\s*x`（无空格整箱）、`jeroboam|3000ml|3l`、`gift\s*(set|box)`、`tumbler`（champagne 兜底后会混进杯具/大瓶/礼盒）

> **匹配注意**：直接用 house_en + cuvee 关键词会大量错配。2026-12-13 实测 20 条命中里只有 2 条可用——「凯歌贵妇桃红」匹配到入门 Brut Rosé、「路易王妃 242」匹配到 246、「拉芒迪纬度」匹配到 Longitude（经度）。**必须逐条核标题，`|价差|>50%` 一律人工确认。**

### 已探测但不可用的站（别再试）

| 域名 | 状态 |
|---|---|
| winecenturyhk.com | HTTP 403 |
| enoteca.com.hk | HTTP 403 |
| winebuff.com.hk / hkwinestore.com | HTTP 404 |
| rareandfinewines.com | 返回非 JSON |
| pontiwinecellars.com | 连接被拒 |
| champagnegallery.hk / thechampagnecompany.com.hk / thefinewineexperience.com 等 | 域名不存在 |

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
| rngwine.com | **直达商品页**（2026-12-13 实测 16s，已不算慢；原分类页会误采菜单价区间，必须直达商品页） | product |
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

> `data.js` **86 卡**的实际分布是 A 组 18 / B 组 41 / C 组 20 / D 组 7（B 组偏多是因年份拆卡：Krug Vintage 3 张、Cristal 7 张、DP Vintage 3 张；2026-12-13 新增 13 张卡：菲丽宝娜 5 / 罗杰古龙 2 / 蒂姿 2 / 堡林爵 2 / 路易王妃 1 / 酩悦 2，其中部分落在 C 组）。下面是按**酒庄重要性**排的采集优先级，与 data.js 的 `group` 字段不是同一维度——采集不看 group，看的是这款酒值不值得每天盯。

**顶级/高频（每天必采）**：
- **Dom Pérignon**：Vintage(2015/2017/2018)、P2(2000/2006/2008)、P3、Rosé、Vinothèque
- **Krug**：GC(165–174ème)、Vintage(2008/2011/2013)、Rosé(26/27/28ème)、Clos du Mesnil(1989/1996/2002/2003)、Collection(1995)
- **Salon**(2013/2015)、**Jacques Selosse**(Millésimé/Initial/V.O./Rosé)
- **Cristal**(2008–2015)、**Clos des Goisses**(2013–2015 + L.V.)

**次优先（有变再采）**：Egly Les Crayères、Jacquesson 737/743/746/748、Bollinger R.D./LGA、CH Blanc des Millénaires、Veuve Grande Dame、Lanson Noble Cuvée、Taittinger Comtes、Laurent-Perrier Grand Siècle

---

## 五、每日流程

> **⚙️ 已配置两个自动化**：
> - 每天 **08:00**「每日采集（ac档）」跑 `daily.py`（A+C，约 **118 秒 / 132 条**）
> - 每周日 **09:00**「每周全量（含B类）」跑 `daily.py --tier all`（约 **133 秒 / 214 条**）
> 产出采集 JSON + diff + data.js 回写 + history.js + 日报，无需人工盯。要改时间或暂停，在自动化管理里操作。人工只需看日报**第八节**「待人工复核」。

1. **开工**：跑 §一 的 import 验证；确认今天日期
2. **一键完成（推荐）**：`"$SYS" daily.py`
   - 自动做 5 步：采集（默认 `ac` 档）→ diff 涨跌（自动找同档基线）→ **回写 data.js（页面数据源）** → **记价格历史并重建 history.js** → 生成日报
   - 回写规则见 §八 `apply_prices.py`：只按 `map_collect.json` 里 **23 条**已确认口径的卡写 `hk.p`/`hk.date`，口径不符（整箱/别的年份/别的版本）一律不写
   - 产出：`_batch1/collect_scrapling_<日期>_ac.json`（次日基线）、`_batch1/diff_<日期>.md`（涨跌清单）、`每日采集_<日期>.md`（日报八节）
   - 实测：**118 秒**跑完 5 步，**132 条**
   - 变体：`daily.py --tier all`（含 B 类）、`--date 2026-12-13`、`--max-urls 24`、`--force-c`

   **B 类渠道参考价隔天或周末补**：`"$SYS" daily.py --tier all`（A+B+C 并行约 **133 秒**）。B 类 81 条多为渠道参考价（不入库），不必每天跑
3. **只补跑 diff**（已有采集 JSON 时）：`"$SYS" diff_collect.py --today collect_scrapling_<今天>_ac.json --prev collect_scrapling_<昨天>_ac.json`
4. **人工收尾**：日报**第八节**「待人工复核」逐条看（消失/疑似下架、regex 兜底价）

> 采集脚本 `scrap_collect.py` 输出 `collect_scrapling_<日期>_<tier>.json`；对比脚本 `diff_collect.py` 输出涨跌清单（见 §八）。参考 `每日采集_2026-12-11.md` 为早期格式基准（现为八节：概览/变动/新增/下架/缺口/留档/未收录但有货/待复核）。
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
"$SYS" scrap_collect.py --tier A       # A 类 9 站 Shopify，约 130 秒 / 93 条
"$SYS" scrap_collect.py --tier B       # B 类 VGC 6 页，并发6 约 51 秒
"$SYS" scrap_collect.py --tier C       # C 类全量 24 url，约 1 分 45 秒（含 rngwine 慢站约 6 分钟）
"$SYS" scrap_collect.py --tier all     # A+B+C 三档并行，约 133 秒（隔天或周末跑一次）
# 可选 --date YYYY-MM-DD / --out 自定义输出
```

**实测结果（2026-12-12）**：
| 档 | 结果 | 耗时 | 缺口 |
|---|---|---|---|
| A 类 | **9 站**全 200（含 2026-12-13 新增的 openbottle/thevintageclub/jebsen/cellar-door/mywineman），命中 **93 条** | **134 秒** | 0 |
| B 类 | VGC 6 页全采，命中 **81 条**（老年份/OWC 全标待核） | **51 秒**（并发6；并发3 时约 330s） | 0 |
| C 类 | Shopify 支 33 条 + 通用支 6 条 + rngwine 1 条 = **40 条** | 约 1 分 45 秒 | 5（`C_SKIP` 跳过）+ hkairportshop |
| **`--tier ac`** ★ | **132 条**（A93+C40，跳过 B） | **118 秒** | 6 |
| `--tier all` | **214 条**（A93+B81+C40） | **133 秒**（三档并行） | 5 |

> **2026-12-13 实测校准**（SOP 全流程跑通测试）：以上为真实数据，替换了旧的 4 站口径（17 条 / 136 条）。**A 类站数变化时务必同步更新本表**，否则日报和文档对不上。

> **并发策略（2026-12-13 校准）**：B 类 `AsyncStealthySession(max_pages=6)` 并发抓 6 页，**330 秒 → 51 秒（快 6.5 倍）**，81 条一条不少（并发 3 时 93 秒，已改 6）。`--tier all` 用 `ThreadPoolExecutor(3)` 让 A/B/C 三档同时跑（不同域名无冲突），总时长取 max 而非 sum。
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
| `每日采集_<日期>.md` | 日报**八节**（概览/变动/新增/下架/缺口/留档/**未收录但有货**/待复核） |
| `../data.js`（根目录） | **页面数据源，按 `map_collect.json` 回写 `hk.p`/`hk.date`** |
| `../history.js`（根目录） | **价格历史，页面 sparkline 数据源**（`_batch1/price_history.json` 生成） |

基线自动找：`_batch1/` 下最近一份**同档**采集 JSON（排除当天）。首次运行无基线只出当日快照，次日自动开始对比。
日报第二节变动清单直接来自 diff；第五节缺口来自采集 gaps（含 `C_SKIP` 跳过原因）；**第八节**列出需人工复核项。

**实测（2026-12-13）**：ac 档 **118 秒，132 条**，日报 + diff 同时生成。
（2026-12-12 旧数据 56-70 秒 / 58 条，是 A 类只有 4 站时的口径，已作废。）

### 价格回写脚本 `apply_prices.py`（采集 → 页面）

采集只产 JSON，页面读的是 `data.js`，中间靠这个脚本打通。

```bash
"$SYS" apply_prices.py --date 2026-12-12           # dry-run 看差异
"$SYS" apply_prices.py --date 2026-12-12 --write   # 实际写入
```

**只改 `hk` 对象的 `p` 和 `date`**，url/m/spec/note/offers 一律不动。

匹配靠 `_batch1/map_collect.json` 固化映射（**27 条**，2026-12-13 从 10 扩到 23；2026-12-14 用「标题 slug 命中 + 价格与卡 HK 价差 ≤3%」双重校验再扩到 27）：
- `by: "title"` + `key` = 采集条目标题，`site` = 渠道 → 当天 JSON 里精确找
- **口径不符的卡不映射**，列在 `excluded` 里并写明原因：6x75cl 整箱、别的年份（DP 2018 vs 卡 2017）、别的版本（Krug GC 174/169 vs 卡 173）、老酒（Veuve 1990s）

`daily.py` 已内置这一步（第 3 步），每天自动跑，无需手动。

> **⚠️ 单独跑 `--tier A` 时回写能力只有约 4/27**（2026-12-13 实测）：多数映射卡的数据源在 C/B/D 档（millesima=C、京东=D 组不采、cuvees=C），A 档根本采不到。想看完整回写效果必须跑 `ac` 或 `all`。**这不是 bug，是映射表的跨档依赖。**

### 13.x 历史曲线怎么长（重要，别急着"补数据"）

**历史只能靠时间累积，不能补。** 当前 `map_collect.json` 有 27 条映射，每天采集一次 = 每款每天 +1 个点。

| 用途 | 需要点数 | 现实等待 |
|---|---|---|
| 卡片 spark 线出现 | ≥3 点 | 约 3 天 |
| 看得出涨跌方向 | ≥20 点 | 约 3 周连续采集（含中断/周末，保守按 3 个月算） |

**红线**：不要为了"曲线好看"去回填估算值、跨站价或历史拍卖价。历史序列必须**同源同款同规格（750ml 一手零售）**，否则会画出根本不存在的涨跌（详见 13.y 的双重校验）。

### 13.y 加新采集源的前置条件（2026-12-14 实测）

想扩历史覆盖只能**加源**，但必须先过三道闸：

1. **口径闸**：一手零售、单瓶 750ml。目录页价、整箱价、大瓶价（`1*M`/`1.5L`/`3L`）、比价站聚合价**一律不入历史**。典型反例：VGC（vintagegrandcru.com）目录页 81 条虽有报价，note 已标"不按一手单瓶入库"，**不要因为"有数据"就往历史里塞**。
2. **依赖闸**：`scrapling` 0.5.4 顶层 `import playwright_blocker`（连静态引擎也要），该包在本机装不上 → **整个 scrapling 不可用**（2026-12-14 实测）。
   **2026-12-15 已解**：Shopify 站不需要浏览器，新增 `fetch_json()` 走 **`curl_cffi` + `impersonate="chrome"`** 直连 `products.json`（实测 burgundycave HTTP 200 / 1250 商品 / 6 页），失败才回落到 stealth。结果单独落 `_batch1/_shopify_<day>.json`，由 `history_store.py --record` 一并读入。
   仍需 stealth 的只剩**过 Cloudflare 的站**（lyndhurstwine.com：curl_cffi 403）。
3. **映射闸**：新商品要映射到卡，必须同时满足
   - 标题 slug 命中卡 id；
   - 价格与卡 HK 价差 **≤3%**（防历史混源造成假涨跌）；
   - 桃红/白款关键词一致、年份一致（NV 卡只接受无年份标题）。
   通过后写进 `map_collect.json`，再 `--backfill` + `--build-js`。

**已发现的改进（代码已改，待环境恢复实跑）**：`collect_c_shopify` 原来只拉 `products.json?limit=250` 第 1 页。实测 burgundycave 全站 500 商品 / 120 个香槟，**第 2 页有 50 个被漏掉**。已改为逐页拉直到返回数 < limit（最多 5 页）。环境恢复后跑 `--tier ac` 即可验证商品池是否翻倍。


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

### ⚠️ diff 误判的三种情况（2026-12-13 实测，看日报前必读）

`diff_collect.py` 的"涨/跌/新增/消失"**不总是市场变化**，以下三种情况会误判：

| 情况 | 表现 | 真相 | 怎么识别 |
|---|---|---|---|
| **① 采集范围变更** | 一次"新增 80+ 条" | 新接入了采集站，不是新上架 | 看日报第一节「站点条数」是否出现新站 |
| **② 过滤规则变更** | 一次"消失 10 条" | 改了 `NOT_CHAMPAGNE`（如加 `6\s*x` 过滤整箱），旧条目被滤掉 | 检查消失条目是否都含"6x75cl / Gift Box / Magnum" |
| **③ 基线数据错误** | 单条幅度 >200%（如 `500 → 2350`，+370%） | 昨天的基线是错采的（菜单价区间），今天修正 | 幅度 >200% 一律人工核对 url |

**实例（2026-12-13）**：
- 新增 83 条 = A 类从 4 站扩到 9 站
- 消失 10 条 = 新增了 `6\s*x` / `gift\s*(set|box)` 过滤，整箱/礼盒装被滤掉
- 涨 1 条（bollinger-rd 500→2350）= 基线错采修正

**建议**：改采集范围或过滤规则的那天，日报的 diff 只作参考，不作为市场判断依据。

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

### 改数据前的备份（比回滚更省事）

```bash
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站"
cp data.js data.js.bak        # 改前 1 秒，改坏后不用翻 git
```

git 也能救，但要翻 commit；`cp` 更直接。改完确认无误再 `rm data.js.bak`。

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
node _validate.js                      # 期望 OK 86 items
"$SYS" _batch1/test_price_pick.py      # 期望 9/9 通过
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

---

## 十一、多版本与整箱（2026-12-13 新增）

> **本节所有命令都假设已定义 `SYS`**（见 §一）：
> ```bash
> SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
> ```
> 每开新终端都要重新定义一次（shell 变量不跨会话）。

同一款酒常有多个年份/版次（Krug GC 有 165-174 共 10 版、Salon 有 15 个年份、Cristal 有 7 个）。本节定义**三种展示形态的选择标准**和**采集方法**。

### 11.1 三种形态怎么选（先看这个）

```
同一款酒的多个年份/版次
│
├─ 版本数 ≤2，或价格差 <10%
│   └─ 不处理，主价卡 + hk_offers 里带一条就够
│
├─ 版本数 3-8，且每个版本都有独立报价、价差 >30%
│   └─ 【拆卡】每版一张卡（Krug Vintage 2004/2006/2008、DP 2015/2017/2018）
│      理由：每版要独立看渠道、来源、价差结论
│
├─ 版本数 ≥8，且价格跨度 ≥2 倍（含收藏级老版）
│   └─ 【版本条带】一张卡 + versionStrip 横向柱图（Krug GC 10 版、Jacquesson 743 10 版）
│      理由：拆成 12 张卡会淹没列表，条带能一屏看全
│
└─ 版本数 3-10，但多数无价
    └─ 【条带 + 虚线占位】未收录版本用虚线框，不隐藏
```

**判定阈值**（写死在 `versionStrip()` 里）：
- 至少 **3 个有价版本**才渲染条带（`priced.length >= 3`）
- 收藏级判定 = **最低价 × 1.6**（不用中位数——老版会把中位拉高，见 11.6 陷阱 4）

### 11.2 多版本采集（Krug GC 型）

**脚本**：`_batch1/gc_grab.py`（通用版）。`"$SYS" gc_grab.py "款名"` 抓版本号，加 `--years` 抓 4 位年份。

核心思路：**不要逐卡搜**。搜规格关键词一次拿全站清单，再反向匹配。

```bash
cd "_batch1"
"$SYS" gc_grab.py "Krug Grande Cuvee"     # 7 站 × 2 关键词 = 14 请求，约 2 分钟
```

`gc_grab.py` 的关键设计（复用时照抄）：

```python
SITES = ["hkonlinewineshop.com", "twomoreglasses.com", "burgundycave.com",
         "lyndhurstwine.com", "winepleasehk.com", "ginsbergchan.com", "hk.maisonone.com"]

# 多关键词覆盖不同写法
QUERIES = ["Krug Grande Cuvee", "Krug Grande Cuvee Edition", "Krug 16", "Krug 17"]

# 版本号正则：兼容 "173eme" / "173ème" / "173th" / "173 EME"
VER = re.compile(r"\b(1[6-7]\d)\s*(?:[eè]me|[eé]dition|edition|th|EME)?\b", re.I)

# 必须排除的干扰款
if any(k in title.lower() for k in ("clos", "collection", "rose", "vintage")):
    continue

# 同站同版本取最低价
key = (host, edition)
```

**效率对比**：逐卡搜 71×6=426 请求 vs 全站搜 7×4=28 请求，**快 15 倍**。

### 11.3 variants 零抓取生成（优先做这个）

**很多版本数据已经在 `hk_offers` 里了，只是没被"看见"。**

先扫一遍：

```bash
node -e '
const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.__D=D;",c);
c.__D.forEach(x=>{
  const ys=(x.variants?.other_years||[]).filter(e=>e.p>0).length;
  const es=(x.variants?.other_editions||[]).filter(e=>e.p>0).length;
  if(ys+es>=2) console.log(x.id, "年份"+ys, "版次"+es);
});'
```

从 `hk_offers` 提取年份/版次的规则：

```python
# 只从 spec 提取年份，不要从 note（note 里有采集日期 2026-xx-xx 会误判）
m = YR.search(o.get("spec") or "")
y = m.group(0) if m else None
if y == "2026": y = None

# 排除已下架
DEAD = re.compile(r"无货|下架|停售|Sold|sold out|OutOfStock|预售")
```

**历史记录（2026-12-13 当时卡池 71 张）**：那次有 10 张卡靠零抓取补出 variants，省了 2-3 小时。当前卡池已 86 张，此数字仅记方法收益，不代表现状。

### 11.4 整箱采集与标注（三条铁律）

**铁律 1：`p` 只放纯价格，"6 瓶"信息放 `spec`**

```javascript
// ❌ 错：parseFloat("HK$2,268 /6瓶".replace(/[^\d.]/g,"")) → 2268.6
{p:"HK$2,268 /6瓶", spec:"6×750ml 整箱"}

// ✅ 对
{p:"HK$2,268", spec:"6×750ml 整箱", note:"6 支整箱，折 HK$378/瓶"}
```

**铁律 2：整箱 `p` 必须是"总价 ÷ 瓶数"的单瓶口径**

- 巴黎之花 Grand Brut：`6×750ml 整箱 ¥1,949` → `cn.p = 324.8` ✅
- 可以直接与单支价比较，价差结论有效

**铁律 3：`/瓶` 语义要识别**

```javascript
// y18.hk 的 "HK$5,168 /瓶" 是每瓶价，不是整箱总价
const perBottle = /\/\s*瓶|\/\s*bottle/i.test(String(best.p));
const unit = perBottle ? raw : raw / 6;     // 每瓶价不除 6
const tot  = perBottle ? raw * 6 : raw;
```

**采集脚本**：

```bash
cd "_batch1" && "$SYS" pack_grab.py
```

```python
QUERIES = ["6x75cl", "6 bottles", "case of 6", "6 x 750ml"]
PACK = re.compile(r"6\s*[×x]\s*(?:75|750)cl?|6\s*bottles|case\s*of\s*6|整箱|箱装", re.I)
```

**2026-12-13 实测**：6 站共 53 个整箱商品，匹配到 3 张卡有货（堡林爵特酿 ¥2,268 / 哈雪珍藏 ¥1,979 / 凯歌黄牌 ¥1,697）。

### 11.5 版本条带渲染规则

`versionStrip(it)` 在 `cardHTML` 里调用，输出两行：柱图 + 结论。

**关键设计决策**（都是踩坑后改的）：

| 决策 | 原因 |
|---|---|
| **柱高按价格排名（30-86%）**，不按绝对值 | 绝对值会让 ¥1,375 和 ¥1,450 挤成一样高 |
| **只标 3 个价**（最便宜/主价/最新） | 12 个全标会糊成一团（第一版就这样） |
| **收藏级用红棕色 `#b5654a`** | 与现售灰柱区分，避免"这版为什么贵 4 倍" |
| **未收录用虚线框** | 不隐藏，让用户知道"有这版但我们没采到" |
| **柱宽 28px + 横向滚动** | 10 版 × 28 = 280px，卡片约 360px，放得下；版本更多时横向滚动 |

**年份 vs 版次的后缀**：

```javascript
const sufOf = ed => String(ed).length === 3 ? "ème" : "";
// 173 → "173ème"（版次）
// 2015 → "2015"（年份，不加 ème）
```

### 11.6 五个数据陷阱（都踩过）

**陷阱 1：整箱污染单支价区间**

凯歌黄牌加了 2 条整箱后，`offSummary` 算出 **"另有 2 个报价 · HK$284–1,788"**，像同款差 6 倍。

```javascript
// offSummary 必须排除整箱
const valid = arr.filter(o => o.p
  && !/下架|无货/.test((o.stock||"") + (o.p||""))
  && !/整箱|6\s*[×x]\s*(?:75|750)/i.test(o.spec||""));
```

**陷阱 2：`下架` 标记不在 `stock` 里**

乔治拉瓦/珍妮玫瑰的整箱已下架，但 `stock` 字段没写，`下架` 在 `note` 里。

```javascript
// ❌ 只看 stock + p
!/下架/.test((o.stock||"") + (o.p||""))

// ✅ 加上 spec + note
!/下架/.test((o.stock||"") + (o.p||"") + (o.spec||"") + (o.note||""))
```

**陷阱 3：`p` 语义不统一（每瓶 vs 整箱）**

见 11.4 铁律 3。y18.hk 的 `/瓶` 后缀必须识别。

**陷阱 4：收藏级阈值用中位数会被老版带偏**

菲丽宝娜 7 版里 3 个老版（5190/5000/4773）+ 2 个新版（2050），**中位数被拉到 4773**。

`4773 × 1.8 = 8591` → 1998 的 5190 **不算收藏级**，显然错。

```javascript
// ✅ 用最低价
const base = priced[0].p;
const collect = priced.filter(r => r.p > base * 1.6);
```

**陷阱 5：`re.findall(r"(19|20)\d{2}")` 只返回捕获组**

```python
re.findall(r"(19|20)\d{2}", "2015")   # → ['20']  ❌
re.findall(r"(?:19|20)\d{2}", "2015") # → ['2015'] ✅
```

`findall` 有捕获组时只返回组内容。用 `(?:...)` 非捕获组，或改用 `match().group(0)`。

**同源问题**：`data.js` 里 variants 的格式是 `{kind:"year",label:"2018"}`（逗号后**无空格**），正则写 `\{kind:"year", label:` 会匹配失败。

### 11.7 验证清单（每次改完必跑）

```bash
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站"

# 1) JS 语法（两个 script 块）
node -e '
const fs=require("fs");const h=fs.readFileSync("champagne-price-compare.html","utf8");
[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((x,i)=>{
  try{new Function(x[1]);console.log("块"+i+" OK")}catch(e){console.log("块"+i+" 错:",e.message)}});'

# 2) 数据结构校验（必填字段、EDIT_LOG、image 存在）
node _validate.js

# 3) 比价逻辑回归
"$SYS" _batch1/test_price_pick.py

# 4) 页面渲染（DOM 断言，不看截图；需 8899 服务在跑）
"$SYS" _batch1/verify_dom.py

# 5) 文档自检：SOP 数字是否和真实数据一致（改完数据/脚本必跑）
"$SYS" _batch1/check_sop.py
```

**页面验证一律 DOM 断言**：`verify_dom.py` 内置服务探活 + 禁缓存 + 11 条断言，
比截图肉眼可靠（截图会因服务假活/搜索词错/视口裁切误判，见 §12.3）。

**文档自检 `check_sop.py`**：从 `data.js` / `map_collect.json` / 脚本源码 / 日报**现读真值**，
比对 SOP 里的 7 项数字（卡数 / 分组 / 映射 / `OK N items` / 并发 / 日报节数 / DOM 断言数）。
不一致报出**行号 + 修复建议**并 `exit 1`。**负向测试已验证**：故意把顶部卡数改错 → 脚本精确报出错误行号并退出 1。

> **这是根治"文档漂移"的机制**——v2.2 曾 1 小时内漂移 7 处，就是因为靠"记得改"。
> 现在改完代码跑一次 `check_sop.py`，漂移立刻暴露。可接进 git pre-commit。

**预览面板缓存问题**：`present_files` 的 13271 端口返回**文件快照**，改文件后不刷新。验证必须用 `"$SYS" -m http.server 8899` 直读磁盘。

### 11.8 新增条带的完整步骤（复现模板）

```bash
# 1. 扫哪些卡有 ≥3 个有价版本
node -e '...'   # 见 11.3

# 2. 补缺失版本（如果数据不够）
cd _batch1 && "$SYS" gc_grab.py "Krug Grande Cuvee"

# 3. 写入 variants（注意去重：同 label 只留 p>0）
# 手工编辑 data.js 的 variants 数组（同 label 只留 p>0）；无现成批量写入脚本，按 pack_grab.py 的 JSON 结构手工拼

# 4. 校验
node _validate.js && "$SYS" test_price_pick.py && "$SYS" verify_dom.py

# 5. 页面验证（8899 端口）
#    搜该款 → 看条带是否渲染、收藏级是否标对、最新版是否取对有价的

# 6. 提交
git add -A && git commit -m "补 XX 版本 + 条带"
```

---

### 11.9 排障对照表（2026-12-13 实战）

按症状查。每条都是当天真踩过的，不是假设。

#### A 类：页面不显示

| 症状 | 根因 | 修法 |
|---|---|---|
| **整页白屏，截图全白** | 预览服务挂了（curl 返回 `HTTP 000`） | 起本地服务：`"$SYS" -m http.server 8899 --bind 127.0.0.1`，访问 `http://127.0.0.1:8899/...` |
| **改了文件，页面没变化** | `present_files` 的 13271 端口返回**文件快照**，不是实时读盘 | 换 8899 直读磁盘；加 `?v=N` 对 13271 也无效 |
| **卡片区空白，但页头/页脚正常** | 渲染函数抛 `ReferenceError`，`innerHTML` 赋值中断 | 打开 Console 看报错；本次是 `opts` 在 `priceRows()` 里未定义（它是 `cardHTML` 的形参，跨函数拿不到） |
| **搜索有结果但列表为空** | 同上，或 `sorted.length >= 2` 分支进不去 | 先在 Console 跑 `match({id:'xxx'})` 看返回 |

**跨函数传参的正确做法**：

```javascript
// ❌ opts 只在 cardHTML 作用域里
function cardHTML(it, opts){ ... priceRows(it) ... }
function priceRows(it){ ... opts.suppressCn ... }   // ReferenceError

// ✅ 模块级标志
let SUPPRESS_CN_NOTE = false;
function cardHTML(it, opts){ SUPPRESS_CN_NOTE = !!(opts && opts.suppressCn); ... }
function priceRows(it){ ... !SUPPRESS_CN_NOTE ... }
```

#### B 类：数据不对

| 症状 | 根因 | 修法 |
|---|---|---|
| **价格算成 2268.6** | `p` 写成 `"HK$2,268 /6瓶"`，`parseFloat` 把 `/6` 也吃了 | `p` 只放纯数字，瓶数信息放 `spec` |
| **显示"便宜 62%"这种荒谬结论** | 整箱总价直接 ÷6，但 `p` 其实是**每瓶价**（y18.hk 的 `/瓶` 后缀） | 先判 `/\/\s*瓶\|\/bottle/`，是则 `unit = p` 不除 6 |
| **已下架的价被当在售** | `下架` 写在 `note` 里，`stock` 字段是空的 | 过滤要把 `stock + p + spec + note` 全拼起来判 |
| **区间变成 "HK$284–1,788"** | 整箱报价混进单支价区间 | `offSummary` 排除 `spec` 含"整箱/6×750"的 |
| **同一版本出现两条**（172 有 ¥0 和 ¥1,650） | 补数据时只追加没去重 | 写入后跑去重：同 `label` 保留 `p > 0` 的 |
| **收藏级老版没被标红** | 阈值用中位数，老版把中位抬高了 | 改 `p > 最低价 × 1.6` |
| **年份被叫"2004ème"** | tips 里硬编码 `+ "ème"` | `sufOf = ed => String(ed).length === 3 ? "ème" : ""` |
| **"最新"显示成未收录的版本** | `newest = rows[rows.length-1]`，末尾可能是 `p:0` | `newest = rows.filter(r=>r.p>0).slice(-1)[0]` |
| **正则完全匹配不上** | `data.js` 里是 `{kind:"year",label:"2018"}`，**逗号后无空格** | 正则写 `\{kind:"year",\s*label:`，别写 `, label:` |

**`re.findall` 的捕获组陷阱**（最隐蔽的一个）：

```python
re.findall(r"(19|20)\d{2}", "2015")    # → ['20']    ❌ 只返回捕获组
re.findall(r"(?:19|20)\d{2}", "2015")  # → ['2015']  ✅ 非捕获组
```

`findall` 有捕获组时**只返回组内容**；`match().group(0)` 才是完整匹配。同一份代码里两种写法混用最容易出问题。

#### C 类：视觉糊

| 症状 | 根因 | 修法 |
|---|---|---|
| **价格标签糊成一团**（`5,6806202400 580`） | 12 个版本在 400px 宽里全标价格 | 只标 3 个关键价（最便宜/主价/最新），其余 `visibility:hidden` 占位 |
| **柱子顶部的价格被切掉** | 柱高 100% + 上下标签超出容器高度 | 柱高区间改 `30-86%`，留 14% 给标签 |
| **柱子挤得看不出差异** | 柱高按绝对价格映射，¥1,375 和 ¥1,450 差 5% 看不出来 | 改按**价格排名**线性映射（30-86%） |
| **12 个版本放不下一屏** | 柱宽 34px × 12 + gap > 卡片宽 | 柱宽降 28px，或允许横向滚动（`overflow-x:auto`） |

#### D 类：流程/工具

| 症状 | 根因 | 修法 |
|---|---|---|
| **`git show <hash>:<path>` 返回 128** | 该 commit 里文件不存在（被后续 commit 删了，且 hash 不对） | `git log --oneline -- <path>` 先找到真存在的那次 commit |
| **`rm` 后想恢复脚本** | 只在工作区删了，没提交前还能 `git checkout --` | 删之前先 commit，或 `git show HEAD:<path> > <path>` |
| **PowerShell 命令不返回 stdout** | 本机 PowerShell 工具不回传输出 | 结果 `Set-Content` 到临时文件，再 Read |

#### 排障顺序（省时间）

```
1. curl -s -o /dev/null -w "%{http_code}" <url>   → 000 说明服务挂了，不是代码问题
2. node -e '<script语法检查>'                       → 语法错在这里就暴露
3. 页面空白 → 看 Console 第一条红字                  → 90% 是变量未定义
4. 数据不对 → 先 node 直接读 data.js 确认值对不对     → 区分"数据错"还是"渲染错"
5. 渲染错 → 看是哪个函数拼的字符串                    → 加 console.log 打印中间值
```

**经验**：今天 4 次误判都是"以为是代码错，其实是预览缓存"。**先 curl 确认服务，再怀疑代码。**

---

### 11.10 数据回流与刷新触发（补 §11 与 §五/§八 的缺口）

#### variants 会被 `daily.py` 覆盖吗？

**不会。** `apply_prices.py` 只写 `hk.p` / `hk.date` 两个字段（见 §八），`variants` 不在回写链路上。

**但反过来有坑**：`hk.p` 被 daily 更新后，如果 variants 里"主价"那条还写着旧值，条带的金色柱会和卡片主价不一致。

**对齐检查**（每次 daily 回写后跑）：

```bash
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站"
node -e '
const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.__D=D;",c);
c.__D.forEach(x=>{
  const v=x.variants||{};
  const all=[...(v.other_years||[]),...(v.other_editions||[])];
  const main=all.find(e=>/主价/.test(e.label||""));
  if(main && main.p && x.hk.p && Math.abs(main.p-x.hk.p)>1)
    console.log("⚠", x.id, "hk.p="+x.hk.p, "主价variant="+main.p);
});'
```

#### 条带什么时候要重做（触发条件）

| 触发 | 动作 |
|---|---|
| 新版本上市（如 Krug GC 175ème） | 跑 `gc_grab.py` 补新版本 |
| 某版本售罄（`availability: OutOfStock`） | 保留价格但 note 标"已售罄"，或改 `p:0` 转虚线 |
| 主价渠道变低 >10% | 更新 `hk.p` + variants 里"主价"那条的 `p` |
| 新增卡 | 先按 11.1 决策树判断形态，≥3 个有价版本才做条带 |
| **每季度** | 全量重跑一次 `gc_grab.py`（版本迭代快，老版会断货） |

#### 三层数据的分工（别搞混）

| 层 | 文件 | 谁写 | 频率 |
|---|---|---|---|
| 原始采集 | `_batch1/collect_scrapling_<日期>.json` | `scrap_collect.py` | 每天（自动） |
| 主价回写 | `data.js` 的 `hk.p` / `hk.date` | `apply_prices.py`（daily 内置） | 每天（自动） |
| **多版本快照** | `data.js` 的 `variants` | **手工编辑**（无现成脚本） | 按需（季度级） |

**关键认知**：`variants` 是**一次性补全的快照，靠人工维护**，不在自动化链路上。这也意味着它最容易过期——每季度重跑一次。

#### 改完 variants 必做的 3 项检查

1. **主价对齐**：`hk.p` 与 variants 里"主价"那条的 `p` 一致（上面的脚本）
2. **去重**：同 label 只有一条，且 `p > 0`
3. **页面渲染**：8899 端口搜该款，条带柱子数 = 有价版本数，未收录的显示虚线

#### 一个真实教训（2026-12-13）

Krug GC 的 164ème 原记录 `p:1100`，来源 ginsbergchan。补数据时发现该页 `availability: OutOfStock`——**¥1,100 是清库存价，早已售罄**，现售只有 burgundycave `¥6,200`。

> **后续（2026-12-13 链接审计）**：该 164ème 的 burgundycave 商品页实测 404，已从 variants 删除；162ème 同样 404 一并删除。Krug GC 现为 **10 版（165–174ème）**。

**教训**：补版本时不能只看页面有没有数字，必须查 `availability`。售罄的价要标"已售罄"，不能当在售价。

---

### 11.11 提交前自动快检（pre-commit，2026-12-14）

把「文档漂移」和「数据结构错」拦在提交阶段，而不是等下次跑校验才发现。

**一次性启用**（每个克隆者执行一次，repo-local 配置）：

```bash
git config core.hooksPath _batch1/git-hooks
```

钩子文件 `_batch1/git-hooks/pre-commit` 已入库（含可执行位），不需要 husky/lint-staged。

**钩子只跑两条快检（合计约 2 秒）**：

| 检查 | 实测耗时 | 作用 |
|---|---|---|
| `python _batch1/check_sop.py` | 约 1.5s | SOP 文档 10 项数字一致性（卡数/分组/映射/版本数/部署文件/SEO meta…）|
| `node check.js --quick` | 约 0.4s | 数据/结构静态校验（D 可解析、图片存在、script 编译、DOM 与数据条数交叉比对）|

**为什么不把浏览器链放进来**：完整 `node check.js`（Playwright，约 9s）和 `verify_dom.py` 慢且依赖浏览器，
放进每次提交会逼出 `--no-verify` 习惯，反而让钩子形同虚设。这两条仍按 §11.7 手动跑，或留给未来 CI。

**提交被拦时怎么处理**：

```text
✗ 卡数: 实际=84 | SOP=错1处(行[8])
    修复: 全文卡数改为 84
✗ 提交被 pre-commit 拦截。…
```

按输出的「漂移项 + 行号 + 修复建议」改对应文件，重新 `git add` + `git commit` 即可。

**逃生口**：`git commit --no-verify` 会跳过钩子，**且不留下任何记录**——
只在确认改动与校验无关（如改 README、改注释）时用；紧急用过一次后建议立刻手动补跑 §11.7。

**完整校验链仍需手动执行**（钩子不覆盖）：

```bash
node _validate.js && "$SYS" _batch1/test_price_pick.py
"$SYS" _batch1/check_sop.py && "$SYS" _batch1/verify_dom.py
node check.js                       # 含 Playwright 的完整版
```

**两个部署期坑**：

1. **`core.autocrlf=true` 时必须让钩子保持 LF**——CRLF 会让 `#!/bin/sh` 解释器行失效，
   报 `bash: ./pre-commit: /bin/sh^M: bad interpreter`。已加 `.gitattributes`：
   ```
   _batch1/git-hooks/* text eol=lf
   ```
2. **钩子按命令名调 `python` / `node`**，依赖 PATH。找不到时会明确报错并提示装依赖或 `--no-verify`。

## 十二、移动端适配（iPhone 13 Pro Max 428×926）

> 2026-12-13 实测。目标设备：**iPhone 13 Pro Max**（CSS 视口 428×926，dpr 3）。
> 更窄的 iPhone（390×844）同样通过，12 柱条带在 390 下差 2px，有渐变遮罩兜底。

### 12.1 七项适配（改前 → 改后）

| # | 位置 | 改前 | 改后 | 为什么 |
|---|---|---|---|---|
| 1 | 表格列数 | 11 列全渲染，390px 只看到 4 列，其余要横滑且**无提示** | 手机端隐藏 7 列（英文名/国内渠道/国内链接/香港酒商/香港链接/WS均价/查询日期），只留 4 列 | 手机上决策只需「多少钱 + 哪边便宜」 |
| 2 | 表格宽度 | `table{min-width:1120px}` 把百分比列宽全压死 | `min-width:auto` + `table-layout:fixed` + 列宽 40/20/20/20% | 总宽 1120 → **360px**，无横滑 |
| 3 | 版本条带 | 240px 容器，12 柱只见 9 个（171-174 被切） | `margin-left:-72px; width:calc(100% + 72px)` 突破图片列 → **374px** | 12 柱 × 28px = 336px，240px 放不下 |
| 4 | 图片列 | 84px，一屏 1 张卡 | 60px（**`.thumb` 必须同步缩**） | 一屏 2 张卡 |
| 5 | 柱高 | 30-86%，64px 容器里差异只有 4px | 40-100% | 12 个版本里 6 个价格相近，差异太小看不出 |
| 6 | vintage 标签 | `NV（各批次除渣日不同）` 占 2 个标签位 | 手机端截断为 `NV`，括号说明进 `title`（长按可见） | 把「小农·第一梯队」挤到第二行 |
| 7 | 收藏级说明 | `（165ème ¥2,400 / 166ème ¥1,580）` 拆行，版本号被拆两行 | 手机端每版本一行 | 可读性 |

**改动位置**：全部在 `champagne-price-compare.html` 的 `@media (max-width:640px)` 块（约 L233-265）+ `versionStrip()` 的柱高计算（约 L1052）+ `cardHTML()` 的 vintage 标签（约 L1486）。

### 12.2 三个必踩的坑（都实际踩过）

**坑 1：`.thumb{width:84px}` 是固定宽，只改 `.thumbwrap` 会压标题**

```css
/* ❌ 容器 60px 但图还是 84px → 溢出 24px，压住"路"字 */
.thumbwrap{flex:0 0 60px}

/* ✅ 两个都要改 */
.thumbwrap{flex:0 0 60px;width:60px}
.thumb{width:60px;height:86px}   /* 等比 84→60, 120→86 */
```

**坑 2：`table{min-width:1120px}` 会压死所有列宽设置**

全局规则 `table{border-collapse:collapse;min-width:1120px;width:100%}`（约 L351）会强制表格最小 1120px。**加 `table-layout:fixed` 和百分比列宽完全无效**，必须先 `min-width:auto`。

**这个坑排查了 3 轮**：先怀疑 `nth-child` 计数、再怀疑优先级、最后 `grep min-width` 才发现。

```css
@media (max-width:640px){
  .table-wrap table{min-width:auto;table-layout:fixed;width:100%}
}
```

**坑 3：`window.innerWidth` 在渲染时读一次，resize 不重算**

`versionStrip()` 和 `cardHTML()` 里的 `window.innerWidth < 640` 判断只在渲染那一刻生效。**手机端不 resize，所以没问题**；但如果以后要做响应式，必须监听 `resize` 重渲染。

### 12.3 验证方法（每次改手机端样式必跑）—— DOM 断言，不看截图

**2026-12-13 定稿：弃用"截图肉眼看"，改用 `_batch1/verify_dom.py` 直接读 DOM。**

```bash
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站"

"$SYS" _batch1/verify_dom.py        # 428×926（iPhone 13 Pro Max），默认
"$SYS" _batch1/verify_dom.py 390    # 390×844（标准版）
```

一条命令跑完 **11 条断言**，每条打印「期望 vs 实际」，末尾汇总 `N/11 通过`；
有失败项会列出名字并 `exit 1`，可直接进 CI。断言清单：

| # | 断言 | 期望 | 不满足说明 |
|---|---|---|---|
| 1 | 服务就绪 | 8899 返回 200 | 服务挂了直接退出，不在空页面上白测 |
| 2 | 卡片总数 | ≥84 | 渲染函数抛错，`innerHTML` 中断 |
| 3 | 无横向溢出 | `docW == viewW` | 有元素撑破视口 |
| 4 | 筛选 chips 齐全 | 7 个全在 | 新增/删 chip 后没同步 |
| 5 | 瑕疵 chip 可点 | True | chip 事件没绑上 |
| 6 | 瑕疵筛选命中 | 1 张 | 筛选逻辑失效 |
| 7 | 瑕疵块渲染 | True | `defectBlock` 没接进 cardHTML |
| 8 | 版本条带存在 | True | — |
| 9 | 条带 12 柱 | 12 | 柱数被过滤/去重掉 |
| 10 | 手机无表格 DOM | False | 窄屏仍构建表格 → 横滚 |
| 11 | 强制卡片视图 | True | 视图切换状态错 |

#### 为什么弃用截图（2026-12-13 踩坑记录）

**症状**：改完瑕疵块后连测 5 次都"看不到"，反复怀疑渲染逻辑，实际功能一直是好的。

**三个假象叠加**：

| 假象 | 真相 | DOM 断言如何避免 |
|---|---|---|
| 截图全白 / 元素不在 | 8899 服务中途挂了（curl `HTTP 000`），打在空页面上 | 断言 1 先探活，挂了直接退出 |
| 搜索后 0 张卡 | 搜索词打错（"萨索西" vs 正确名"雅克·瑟洛斯"） | 断言 5 用 chip 点击，不依赖搜索词 |
| 瑕疵块"没渲染" | 块在卡片底部，926px 视口裁掉了 | 断言 7 读 `.var-defect` 文本，不管在不在视口内 |

**结论**：截图只能证明"看起来对"，DOM 断言证明"确实存在且内容正确"。
肉眼看漏、视口裁切、服务假活——截图全识别不了。**以后页面验证一律 DOM 断言。**

截图脚本 `shot_mobile.py` / `shot_mobile2.py` / `diag_table.py` 保留，仅用于**人工对比视觉效果**，不再作为验收依据。

### 12.4 已达标但不完美的地方

| 项 | 现状 | 说明 |
|---|---|---|
| body 字号 | 15px | iOS 建议 ≥16px（防输入框聚焦自动放大）。当前无输入框聚焦场景，可接受 |
| 表格价差列 | 20% 宽，长文案（"香港便宜 59.5%"）换 2 行 | 可接受 |
| 梯队标签 | 已截断，但 `[NV] [小农·第一梯队]` 仍占满一行 | 正常，信息完整 |

### 12.5 桌面端未受影响

所有改动都在 `@media (max-width:640px)` 内，或 JS 里用 `window.innerWidth < 640` 判断。
**桌面端（≥641px）走原逻辑**，无需回归测试。

---

## 十三、公网部署（2026-12-13 新增）

> 从「本地双击打开」到「公网可访问」，本地侧工作已全部完成（§13.1），
> 剩下三步需要域名/仓库（§13.2）。

### 13.1 部署前检查（本地 9 项已完成）

| # | 项 | 状态 | 位置 |
|---|---|---|---|
| 1 | SEO meta 全套（description / canonical / favicon） | ✅ | `<head>` |
| 2 | Open Graph 7 项 + Twitter Card 3 项 | ✅ | `<head>` |
| 3 | og:image 1200×630 真实封面（非占位图） | ✅ | `og-cover.png`（60KB）|
| 4 | favicon.svg | ✅ | 根目录（353B）|
| 5 | `robots.txt`（屏蔽 `/_batch1/` 等内部目录） | ✅ | 根目录 |
| 6 | `sitemap.xml`（changefreq=daily） | ✅ | 根目录 |
| 7 | `_headers` 缓存策略 + 安全头 | ✅ | 根目录（CF Pages / Netlify 自动读）|
| 8 | `preload` data.js + history.js | ✅ | `<head>` |
| 9 | 页脚图片版权免责声明 | ✅ | `<footer>` 免责声明块内 |

**og:image 必须是真图**：微信/微博/Twitter 分享时都读它，占位图会显示空白卡片。
现有 `og-cover.png` 是脚本生成的（深色底 + 金色「香槟比价」+ 3 瓶酒卡片化），改文案后需重生成。

### 13.2 三步上线

**第 1 步：换域名**（现在 7 处占位 `champagne-price.pages.dev`）

```bash
python _batch1/set_domain.py https://你的域名.com
```

会自动替换 `champagne-price-compare.html`(5) + `robots.txt`(1) + `sitemap.xml`(1)。

**第 2 步：建仓库并推送**（daily.py 检测到 remote 才会自动部署）

```bash
git remote add origin <你的仓库地址>
git push -u origin main
```

**第 3 步：Cloudflare Pages 连仓库**

| 配置项 | 填什么 |
|---|---|
| Framework preset | None |
| Build command | **留空**（纯静态，无需构建）|
| Build output directory | `/` |
| 环境变量 | 无 |

`_headers` 会被 CF Pages 自动识别（缓存策略 + `X-Content-Type-Options` + `Referrer-Policy`）。

**为什么推荐 CF Pages**：免费 + 全球 CDN + 推 git 自动构建 + 自定义域名免费 HTTPS。
GitHub Pages 不支持自定义 headers（`_headers` 失效），Vercel/Netlify 可用但国内速度不如 CF。

### 13.3 缓存策略（`_headers` 现有配置）

```
/images/*        → max-age=31536000, immutable   # 内容不变，1 年
/data.js /history.js → max-age=3600              # 每日更新，1 小时
/*.html          → max-age=300                   # 5 分钟
/og-cover.png /favicon.svg → max-age=604800      # 7 天
```

**关键**：`data.js` 缓存 1 小时意味着——daily.py 推完代码后，用户最多 1 小时内看到新价。
想更快生效就把 3600 改小，但会增加回源请求。

### 13.4 daily.py 自动部署（第 6 步）

```bash
"$SYS" daily.py              # 采集→diff→回写→历史→日报→自动 push
"$SYS" daily.py --no-push    # 跳过推送（只想本地更新时用）
```

**行为**：
- 有 remote → `git add data.js history.js 日报` → 有变更才 commit → `git push`
- 无 remote → 打印「无 git remote，跳过」，不报错
- push 失败 → 打印错误但不影响采集（采集已成功落盘）

**⚠️ 不加这一步的后果**：公网数据永远是首次部署时的快照，用户看到的价格永远是旧的。
这是「本地文件」和「公网站点」最本质的差别。

### 13.5 CSP 为什么保留 `file:`（与直觉相反）

```html
img-src 'self' data: file:; script-src 'unsafe-inline' 'self' file:
```

公网部署后 `file:` 确实无用，**但删掉会破坏「本地双击打开」场景**（本地 `file://` 协议下图片全部失效）。
`file:` 在 `https://` 下不生效、无安全风险，所以**双场景兼容 = 保留**。这不是疏漏。

### 13.6 部署后必测 3 项

| # | 测什么 | 怎么测 | 期望 |
|---|---|---|---|
| 1 | 手机 4G 打开 | 手机关 WiFi 访问 | 首屏 <1.5s（本地实测 280ms，公网含 RTT）|
| 2 | 微信分享卡片 | 微信里发链接给自己 | 显示 `og-cover.png` 封面 + 标题 + 描述 |
| 3 | 搜索引擎收录 | `site:你的域名` 搜百度/Google | 1-3 天内出现（sitemap 已提交）|

**额外**：`https://你的域名/robots.txt`、`/sitemap.xml`、`/og-cover.png` 都应返回 200。

### 13.7 已知限制（部署后仍存在，不是 bug）

| 项 | 说明 | 处理 |
|---|---|---|
| **7 张卡内地价陈旧**（有价：collection-242 / selosse-initial / delta×5）| 京东/天猫/有赞小程序渠道，采集脚本不覆盖；另有 14 张 p=0 的日期残留（无价不影响）| 标黄 ⚠️ 提示，属准确状态。2026-12-14 已从 9 张降到 7 张（京东 10 + 淘宝 2 + 有赞 1 + 拼多多 2 已刷）|
| **ulysse-collin 无真图** | 6 个源全试过：用户给的 2 个 Catawiki 已失效、langtons 403、Google 找到的 4 站无 og:image | 保留 SVG 占位；人工找到图丢进 `images/` 即可 |
| **WebP 老浏览器回退** | Safari 13 及更早不支持 WebP | 自动回退 PNG，不破图，但等于没优化 |
| **图片版权** | 公开渠道抓的商品图，公网传播性质变化 | 页脚已加免责声明；收到投诉即删 |

### 13.8 本轮踩的坑（避免重复）

**坑 1：`phFor` 依赖同名 `.svg` 会二次失败**
```js
// ❌ 原实现：png 失败 → 找 images/xxx.svg → 32 张 PNG 没对应 SVG → 仍破图
const phFor = it => /\.png$/i.test(it.image) ? it.image.replace(/\.png$/,".svg") : dataURI;
// ✅ 现实现：恒返回 data:URI
const phFor = it => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(...);
```
**教训**：回退链必须保证「最后一环永不失败」，不能假设文件存在。

**坑 2：onerror 要分级，不能直接跳到占位**
```js
if(!img.dataset.fb && /\.webp$/i.test(src)){ img.dataset.fb="1"; img.src = src.replace(/\.webp$/,".png"); }
else if(!img.dataset.fb2 && /\.png$/i.test(src)){ img.dataset.fb2="1"; img.src = phFor(it); }
else img.src = phFor(it);
```
用 `dataset` 标记防同级重复触发；否则 onerror 死循环。

**坑 3：`loading="lazy"` 导致 DOM 断言误判「破图」**
视口外的图 `naturalWidth=0`，但**不是失败**。验证时先 `img.loading='eager'` 再检查。

**坑 4：`stale` 只判断 date > 7 天会误标黄「已确认无货」的卡**
27 张标黄里，一堆 note 明明写着「市面无货」。改为：
```js
const stale = (it.cn.p && !noStock(it.cn.note) && daysSince(it.cn.date) > 7) || ...
```
只对「有价且声称有货」的一侧判陈旧 → 27 张降到 9 张，且 9 张都是真实陈旧的内地价。

**坑 5：图片过采样 17 倍**
原图 1024×1024，卡片只显示 84×120。**先降分辨率（240 宽）再转 WebP**，
比「只转格式」收益大一个量级：7.2M → 0.10M（-99%），首屏图片 481KB → 155KB。

