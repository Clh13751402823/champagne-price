# 自动化执行记录 · 香槟比价站周日全量采集（all 档）

## 2026-12-13（首次执行）
- 命令：`python daily.py --tier all`，耗时 158s，命中 137 条，缺口 5（全部为 price.com.hk Turnstile，已知限制）。
- 产出齐全：`collect_scrapling_2026-12-13_all.json`、`diff_2026-12-13.md`、根目录 `每日采集_2026-12-13.md`、`history.js`（10 张卡，今日 9 点已写入）。
- data.js：价格无变化，未改动。
- 涨 1 / 跌 0 / 新增 1（millesima dom-perignon-p2 4,166）/ 消失 0 / 持平 113。
- **假阳性**：rngwine bollinger-rd 500→2350（+370%）不是真涨价。基线 12-12 是 category 页 regex 抓到的 `$500`（口径错），今日命中商品页 2,350。属口径修正，后续可考虑把该条基线剔除。
- **B 类质量问题**：78 条里 22 条重复（页 5/6 与页 4 重叠），唯一款仅 56。建议给 collect_b 加按 title 去重。
- B 类与主价同款同年份仅 4 款可比：DP1999 B 2,110 低 12%；DP P2 2008 B 3,710 低 11%；Salon 2015 持平；Cristal 2005 持平。无同款明显高于主价。
