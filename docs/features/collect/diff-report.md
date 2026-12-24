# 采集 · diff 涨跌对比（diff_collect.py）

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改对比逻辑/降噪阈值时只读这一份。
> 入口脚本：`_batch1/diff_collect.py`（161 行）。被 `daily.py` 调用，也可单跑。

## Sub-features
- **匹配键** `key_of(p)`：`(site, norm_title(title))` —— 同站同款才算一条；`norm_title` 去 VGC 数字前缀、压空格、去标点
- **价格解析** `parse_price`：`"HK$ 4,640"` / `"5050.00"` / `"¥1,280"` → float
- **六个桶**：`up` 涨 / `down` 跌 / `new` 新增在售 / `gone` 消失 / `flat` 持平或无法解析 / `tiny` 微调
- **降噪阈值** `NOISE_PCT = 0.5`：`|涨跌%| < 0.5` 归 `tiny`，不报涨跌、不列明细，只按渠道汇总条数
- **范围变更保护**：`--ignore-site-change` 把「基线里没有的站点」的条目从 `new` 里剔掉
- **基线查找**（在 `daily.py` 的 `find_prev`）：同 tier、日期早于当天、取最近一份
- 输出：stdout 清单 + `--json` 结构化；日报里由 `daily.write_diff_md` 生成 `_batch1/diff_<日期>.md`

## How to get to it (user POV)
1. 日报第二节「变动清单」= `up` + `down` 里涨幅最大的在前
2. 日报第二节末尾「另有 N 条 X% 微调」= `tiny` 桶（价格源重算，不计入涨跌）
3. 日报第三节「新增在售」= `new`；第四节「下架/无货」= `gone`
4. 单独看完整清单：`_batch1/diff_<日期>.md`

## Driving it
```bash
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站/_batch1"
"$SYS" diff_collect.py --today collect_scrapling_2026-12-24_ac.json --prev collect_scrapling_2026-12-23_ac.json
"$SYS" diff_collect.py --today collect_scrapling_2026-12-24_ac.json --json /tmp/diff.json
"$SYS" diff_collect.py --today X.json --prev Y.json --ignore-site-change
```
```python
from diff_collect import diff, parse_price, norm_title, NOISE_PCT
up, down, new, gone, flat, tiny = diff(today_list, prev_list)   # 6 元组，解包别漏 tiny
```

## Gotchas
- **`diff()` 返回 6 元组不是 5 个**（2026-12-24 加 `tiny`）：`daily.py` 有三处解包（`write_diff_md` / `write_daily_md` / `main` 的打印），改返回值时三处都要跟
- **0.5% 阈值是实测出来的**：openbottle.com.hk 连续两天 17/18 条齐步下调 0.2%~0.4%（Shopify `price` 字段本身在变，按汇率重算）—— 不是市场行为。加阈值前 12-24 是「跌 18」，加完是「跌 1」
- **`tiny` 只在 `abs(pct) < noise_pct` 时成立**，`pct` 为 None（旧价 0）不算 tiny，会算 `up`
- **`new` / `gone` 多为误报**：整箱/礼盒标题变了、Shopify 改名、某站当天采集失败都会造成「新增 + 消失」成对出现；先看日报第五节缺口再下结论
- **`--ignore-site-change` 只按站点集合判**，不管同一站内商品铺货变化
- **`flat` 里「价格无法解析」是单独一类**（`why` 字段写明），不要当成持平
- 基线取同 tier：`ac` 档永远不和 `all` 档比（条目数差 60+ 条）
