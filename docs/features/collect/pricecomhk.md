# 采集 · price.com.hk 两条链（fetch_pricecomhk / pc_spread → pc_apply）

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改 price.com.hk 相关时只读这一份。
> 脚本：`fetch_pricecomhk.py`(176) / `pc_spread.py`(273) / `pc_apply.py`(163)；产物：`pricecomhk.json` / `pc_spread_result.json`（**运行产物，gitignore，不入库**）。

## Sub-features
- **链 1 · 主价补采**（`fetch_pricecomhk.py`）：
  - 目标：`data.js` 里 `hk.url` 是 `product.php?p=` 的卡（当前 6 张），`load_targets` 用花括号配平定位
  - `grab(page, url)`：优先匹配顶部「HK$ 1,270 - 1,450」区间取低价
  - `--write`：**仅当聚合最低价 < 当前 `hk.p`** 才写 `p` + `date`（只降不升）
  - 浏览器：patchright + 本机 Chrome `E:/Chrome/chrome.exe`，`headless=False` + persistent context（`_archive/_tmp/pc_profile`）过 Cloudflare Turnstile
- **链 2 · 多商家报价扩站**（`pc_spread.py` → `pc_spread_result.json` → `pc_apply.py`）：
  - `spread_targets.json`（56 张目标卡）→ 搜索页找候选（`query_of` / `match_card` / `build_neg` 同酒庄别款负词 / `BAD_TITLE` 排礼盒限量）
  - 商品页 `EXTRACT` 拿 `.quotation-item` 全部商家报价（商家/价格/更新日期/库存）+ 年份/容量 meta
  - 年份/容量/标题三重核对后才收；`wait_ready` 轮询 Turnstile
  - `pc_apply.py`：只追加 `hk_offers`，不动 `hk.p`；180 天内（`CUTOFF`）；每卡最多 6 家（最低 3 + 最高 3）；渠道名加后缀「（price.com.hk）」；`spec` 继承卡年份（`750ml · 2015` / `750ml · NV`）
- **降频**：`daily.py` 默认 `--pricecomhk-days 7`（读 `pricecomhk.json` 最近日期，<7 天跳过）；`0` = 每次跑；`--no-pricecomhk` 彻底跳过

## How to get to it (user POV)
1. 卡片明细里渠道名带「（price.com.hk）」的 offer = `pc_apply` 写的
2. 跨店价差条多了一家、或「同款 N 家」从 2 变 3 = `pc_apply` 加了报价
3. 某张 price.com.hk 卡主价变低 = `fetch_pricecomhk --write` 写的
4. 日报 `[3.5/5] price.com.hk 补采：…` 会打印「跳过（距上次 N 天）」或结果

## Driving it
```bash
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站"
"$SYS" _batch1/fetch_pricecomhk.py             # dry-run（需 GUI，约 1 分钟/5 个 URL）
"$SYS" _batch1/fetch_pricecomhk.py --write --limit 3
"$SYS" _batch1/pc_spread.py --limit 5          # 抽样验证
"$SYS" _batch1/pc_spread.py                    # 全量约 15 分钟
"$SYS" _batch1/pc_spread.py --only krug-rose
"$SYS" _batch1/pc_apply.py --dry               # 先看要加哪些
"$SYS" _batch1/pc_apply.py                     # 写入（备份 data.before_pc.js）
"$SYS" _batch1/daily.py --pricecomhk-days 0    # 强制本次跑链 1
```

## Gotchas
- **`headless=False` 是硬约束**：bundled chromium 无头过不了 Turnstile；必须 persistent context（首访 34s，后续 13s/页）
- **`C_SKIP` 里 price.com.hk 的说明仍是「站点级不可采」**，那是针对 C_DOMAINS 通用支（走 scrap_collect 会被 Turnstile 拦）；两条专门链不受影响
- **`pricecomhk.json` 是运行产物、gitignore 的**：删掉它 → `daily.py` 的降频逻辑读不到日期，`_last=""` 会当「从未成功」每次重跑
- **链 1 只降不升**（`r["low"] >= cur` 跳过）：这是 2026-12-23 实测定的规则，价格涨了不会回写主价
- **链 2 只加报价、不动主价**：主价归 `apply_prices` / `fetch_pricecomhk`；两条链职责别混
- **`pc_apply` 每卡 6 家上限**（最低 3 + 最高 3），不是全量灌入 —— 否则明细太长且价差条会被极端值拉崩
- **`spec` 必须带年份/NV**：否则 `shopSpread` 分不到同组，价差条不显示
- **`pc_spread` 搜索页错款率靠 `match_card` 三重门**（house 词 / 3 位编号 / 玫瑰·白中白互斥），但全量命中只有 **4/56** —— 这是已知现状（流量匿名/无货/年份不符），不是 bug
- **`pc_apply` 写入时用字符串拼 `hk_offers`**，改完必须跑 `node _validate.js`（它查逗号/语法）
- 全量扫一次 15 分钟，不要挂进 daily；按需跑
