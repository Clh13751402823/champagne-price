# 采集侧功能地图（collect）

> 前端功能地图在 `docs/features/`；这里是**采集侧**（`_batch1/*.py`，约 2100 行 / 7 个脚本）。
> 四问固定结构，改某个采集环节前**只读对应的那一份**，不要读 728 行 `scrap_collect.py`。

## 四问

| H2 | 回答什么 |
|---|---|
| `Sub-features` | 这个环节有哪些能力（列点） |
| `How to get to it (user POV)` | 你在日报/页面/文件里的哪里看到它的结果 |
| `Driving it` | 用哪条命令驱动（可直接复制） |
| `Gotchas` | 哪里会骗人（踩过的坑、反直觉行为） |

## 文件清单

| 文件 | 环节 | 主要代码 |
|---|---|---|
| `scrap-collect.md` | A/B/C 三档采集、价格三级提取、防串页 | `scrap_collect.py`（728 行） |
| `diff-report.md` | 涨跌对比、0.5% 降噪、缺口分类 | `diff_collect.py`（161 行） |
| `apply-prices.md` | 按映射表回写 `data.js`（只写更低价） | `apply_prices.py`（219 行）、`map_collect.json` |
| `pricecomhk.md` | price.com.hk 主价补采 + 多商家报价扩站 | `fetch_pricecomhk.py`、`pc_spread.py`、`pc_apply.py` |
| `daily-run.md` | 每日 6 步一条龙、日报八节 | `daily.py`（405 行） |

## 依赖图（谁调谁）

```
daily.py
 ├─ scrap_collect.py  ──► collect_scrapling_<日期>_<tier>.json
 ├─ diff_collect.py   ──► diff_<日期>.md
 ├─ apply_prices.py   ──► data.js（hk.p / hk.date）
 ├─ fetch_pricecomhk.py ──► data.js（只降不升，7 天降频）
 └─ history_store.py  ──► history.js（history_store 也读 daily_auto 的 _shopify_<日期>.json）
pc_spread.py  ──► pc_spread_result.json ──► pc_apply.py ──► data.js（hk_offers 追加）
daily_auto.py ──► _shopify_<日期>.json ──► history.js（最小采集，每天 09:00）
```

## 改一处要动的几处（耦合点）

| 改什么 | 必须同步 |
|---|---|
| 价格展示格式（`_fmt_price`） | `scrap_collect.py` 四处分支（json-ld / inline-json / regex / Shopify / Woo）+ `test_price_pick.py` 期望值 + `apply_prices.py` 的 `num()` 正则 |
| 缺口分类（`gaps[].kind`） | `scrap_collect.py`（写入）→ `daily.py`（两处 `_real` / `_skip`）→ 日报第五节 + 头部统计行 |
| `diff()` 返回值（6 元组） | `diff_collect.py` → `daily.py` 三处解包（`write_diff_md` / `write_daily_md` / `main` 打印） |
| 映射表 | `map_collect.json` → `apply_prices.py` / `history_store.py` 都读它 → 映射条数写进 `check_sop.py` 对账 |
| 站点名单 | `scrap_collect.py` 的 `SHOPIFY` / `C_SHOPIFY` / `C_WOO` / `C_SKIP` → `check_sop.py` 站数对账 → SOP 渠道清单 |

## 与校验链的关系

- `python _batch1/test_price_pick.py` → 10 条（价格三级提取 + verify_title）
- `node _validate.js` → 回写后数据合法性（`OK 117 items`）
- `node _batch1/audit_price_source.js` → 主价来源口径
- `python _batch1/check_sop.py` → 映射条数 / 站数 / B 类并发 / 日报节数 对账
- `python _batch1/check_agents.py` → L14 查四问是否齐全（**递归**，含本目录）

采集侧功能地图不替代测试：它告诉你**改这里要跑哪条命令、要同步哪几处**。
