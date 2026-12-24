# 采集 · scrap_collect.py（A/B/C 三档）

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改采集器时只读这一份，不要读 728 行源码。
> 入口脚本：`_batch1/scrap_collect.py`（728 行）。产出 `_batch1/collect_scrapling_<日期>_<tier>.json`。

## Sub-features
- **A 类 · Shopify products.json**（`collect_a`）：10 站，每站一次 `products.json?limit=250`，`available` 过滤 + 关键词过滤
- **B 类 · VGC portfolio**（`collect_b`）：`vintagegrandcru.com` 6 页，`AsyncStealthySession` 并发 6 抓（约 80s）
- **C 类 · 三重来源**（`collect_c`）：
  - `collect_c_shopify`：5 个 Shopify 系 C 站，翻页拿全（最多 5 页 × 250）
  - `collect_c_woo`：2 个 WooCommerce 站（`/wp-json/wc/store/products`），只采 `is_in_stock`
  - `collect_c_generic`：白名单 15 个域名里剩下的，从 `data.js` 读 url，并发 4 逐页 fast 模式
- **过滤三件套**：`KW`（必须命中香槟词）、`NOT_CHAMPAGNE`（排除酒杯/产区误命中）、`CASE_RE`（整箱 6/12 瓶排除，单瓶大规格放行）
- **价格提取三级**（`extract_price`）：① JSON-LD（extruct，支持 ProductGroup+hasVariant）→ ② 内嵌 `"price":N` → ③ 货币正则兜底（过滤 <100 与「以下/起」区间文案）
- **价格展示口径**（`_fmt_price`）：整数优先 `HK$X,XXX`，非整数最多 2 位
- **防串页**（`verify_title`）：卡 id 关键词 ≥2 个命中页面正文，否则判 gap
- **可读标题**（`extract_title`）：og:title / `<title>` / `<h1>` **取最长候选**，去站点后缀
- **缺口分类**：`gaps[].kind` = `skip`（C_SKIP 站）/ `slow`（C_SLOW 快档跳过）/ 无 kind = 真失败
- 慢站（`rngwine.com`）仅在 `--tier all` 或 `--force-c` 时串行采

## How to get to it (user POV)
1. 日报第一节「采集概览」里每个站点的条数，就是本脚本 `products[].site` 的计数
2. 日报第五节「未采集/缺口」的每一行 = 本脚本 `gaps` 里 `kind` 为空的那条
3. 日报里「另有 N 条已跳过」= `kind` 为 `skip`/`slow` 的条目，不算缺口
4. 想知道某条价格从哪来：`products[].note` 写了 `C类商品页价格(json-ld)` / `products.json 一手零售` 等

## Driving it
```bash
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站/_batch1"
"$SYS" scrap_collect.py --tier ac        # 每日快档：A+C 并行（跳过 B）
"$SYS" scrap_collect.py --tier all       # A+B+C 全量（含慢站串行）
"$SYS" scrap_collect.py --tier C --max-urls 6 --date 2026-12-24
"$SYS" scrap_collect.py --tier C --force-c   # 强制采 C_SKIP 里的站（很慢）
```
```python
from scrap_collect import extract_price, verify_title, parse_size, _fmt_price
extract_price('<script type="application/ld+json">{"@type":"Product","offers":{"price":15920}}</script>')
# ('HK$15,920', 'json-ld')
parse_size("Krug Clos du Mesnil 2008 Magnum")   # 1500
```
```bash
# 回归：价格提取 6 例 + verify_title 4 例 = 10 条
"$SYS" _batch1/test_price_pick.py
```

## Gotchas
- **`C_SHOPIFY` / `C_WOO` 站在 `load_c_urls` 里会被跳过名额**：它们已走专门支，不该再占通用支的 `--max-urls`（原来 24 个名额 14 个被白占，millesima 被截掉）
- **`KW` 末尾有 `champagne` 兜底**，所以必须有 `NOT_CHAMPAGNE`（否则 Lucaris 香槟杯 295mL 会入库）；`CASE_RE` 和 `NOT_CHAMPAGNE` 分工不同：整箱归 `CASE_RE`，杯具/产区归 `NOT_CHAMPAGNE`
- **`CASE_RE` 宽版曾被重复定义覆盖回窄版**（2026-12-16），现在只在文件顶部定义一次；`GIFT_RE` 只放行礼盒并标 `isGift`，不参与主价
- **`currency_minor_unit` 各 Woo 站不同**（msquare=2 → /100，winebuff=0 → /1），不能写死
- **Woo 站必须只采 `is_in_stock`**：msquare 多数低价是断货前标价（售罄价不是有效价）
- **`rngwine` 是慢站**（单页 50-265s），每日快档跳过并记 `kind:"slow"`；SOP 说「已不算慢」指直达商品页单抓，并发池里仍超时
- **Scrapling 参数名是 `useragent` 不是 `user_agent`**，传错被静默忽略
- **`--tier ac` 的 JSON 名下没有 B 类**：`diff` 基线也按同 tier 找，不要拿 `ac` 去比 `all`
- `verify_title` 对 `id` 无有效关键词（全是被停用词/短词）时直接放行 —— 不是漏检，是没得比
