# 采集 · 每日一条命令（daily.py）

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改每日流程 / 调步骤顺序时只读这一份。
> 入口脚本：`_batch1/daily.py`（405 行）。产物：`collect_scrapling_<日期>_<tier>.json` / `diff_<日期>.md` / `每日采集_<日期>.md` / `history.js` / data.js 回写。

## Sub-features
- **6 步一条龙**（`main`）：
  1. 采集：`run_collect`（`ac` 档 = A+C 并行，3 线程；`all` = +B 类；单档 A/B/C 也可）
  2. diff：`find_prev` 找同 tier 最近基线 → `diff()` 6 元组 → `write_diff_md`
  3. 回写：子进程 `apply_prices.py --write`（只写 map 里 56 张口径一致的卡）
  3.5. price.com.hk 补采：子进程 `fetch_pricecomhk.py --write`，默认 7 天降频（`--pricecomhk-days`）
  4. 价格历史：子进程 `history_store.py --record --build-js` → `history.js`
  5. 日报：`write_daily_md` 八节（概览/变动/新增/下架/缺口/留档/未收录但有货/待复核）
  6. 部署：有 git remote 才 add + commit + push（`--no-push` 跳过）
- **缺口分两类**（日报第五节）：真失败（无 `kind`）逐条列；`skip`/`slow` 只汇总一行「已跳过 N 条」
- **未收录但有货**（第七节 `detect_new_items`）：已知酒庄 + 未匹配到现有卡（id 词命中 ≥ 词数-1）+ 有货
- **别名校验**：标题去重取最低价（第七节）
- **日报是八节结构**，`check_sop.py` 读最新日报数节数对账

## How to get to it (user POV)
1. 自动化每天 08:00 跑 `daily.py`（ac 档），产出日报 `每日采集_<日期>.md`
2. 人工只看日报**第八节「待人工复核」**：消失/疑似下架、regex 兜底价、第七节新款、C 类缺口
3. 日报头部 `档位/耗时/命中/缺口/基线` 一行看全
4. 想补 B 类渠道参考价：`daily.py --tier all`（隔天/周末）

## Driving it
```bash
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站/_batch1"
"$SYS" daily.py                       # 默认 ac 档（约 2 分钟）
"$SYS" daily.py --tier all            # A+B+C 全量
"$SYS" daily.py --date 2026-12-13     # 指定日期
"$SYS" daily.py --no-push             # 不自动提交推送
"$SYS" daily.py --no-pricecomhk       # 跳过 price.com.hk 链
"$SYS" daily.py --pricecomhk-days 0   # 强制本次跑链 1
"$SYS" daily.py --max-urls 40 --force-c
```
```bash
# 跑完看什么
head -6 每日采集_2026-12-24.md
python _batch1/check_sop.py       # 日报节数/数字对账
node _validate.js                 # 回写后数据合法性
```

## Gotchas
- **只有第 3 步（apply_prices）和第 3.5 步（fetch_pricecomhk）会改 `data.js`**；第 4 步只改 `history.js`；1/2/5 步只写报告/JSON
- **`--tier ac` 的采集 JSON 不含 B 类**：基线也只找 `ac` 的；不要拿 `ac` 去和 `all` 比
- **第 3.5 步是幂等的「只降不升」**：连续两天 6/6 未变是常态，所以加了 7 天降频（占过 21% 的 334s）
- **第 6 步可能被 commit-msg 钩子拦**：`git commit -m "daily update <day> (<tier>)"` 没有「验证:」行 —— 本机 `core.hooksPath=_batch1/git-hooks` 时 `subprocess.run(commit)` 静默失败（returncode 非 0 没检查），只打印「推送失败」。2026-12-24 实测；
- **日报里「另有 N 条 <0.5% 微调」** 是 `tiny` 桶；别把它当涨跌 —— 见 `diff-report.md`
- **`rows` 是 6 元组**：`write_daily_md` 里 `rows if rows else ([], [], [], [], [], [])` 也是 6 个空列表，别改回 5 个
- **首次跑 / 换 tier 时无基线**：`find_prev` 返回 None → 跳过 diff，只出当日快照（第 1 次无对比是正常的）
- **`--date` 用未来日期会让 `find_prev` 找不到基线？不会** —— 它只排除 `>= day`；但用历史日期重跑会覆盖当天 JSON
- **第 3 步 `apply_prices` 失败不阻塞**：只打印 `⚠ 回写失败`，采集/日报照常 —— 所以「日报出了」不等于「回写成功」，要看那一行
- **`_shopify_<日期>.json` 是 `daily_auto.py`（最小采集，手动兜底；2026-12-28 起不再定时）的产物**，与 daily.py 的 `collect_scrapling_*` 是两套；`history_store.record` 两个都读（合并后去重）
- `detect_new_items` 的匹配是启发式（id 分词命中），会漏（改名的款）也会多报（同酒庄不同款）—— 只作「待看」不做自动加卡
