# 采集 · 价格回写 data.js（apply_prices.py）

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改回写规则 / 映射表时只读这一份。
> 入口脚本：`_batch1/apply_prices.py`（219 行）+ 映射表 `_batch1/map_collect.json`。

## Sub-features
- **映射表**：`map_collect.json` 的 `mapping`（56 张卡）按 `(site, title)` 精确匹配当天采集 JSON 的 `products`；`excluded` 列了 4 条「口径不符永不回写」的说明
- **只改两处**：`hk` 对象里的 `p` 和 `date`；`note`/`url`/`m`/`spec` 一律不动（礼盒当主价时例外，见下）
- **规格闸门**：只认 `size == 750` 的采集条目（大瓶/半瓶不写主价）
- **跨渠道不抬价**：映射源价高于当前主价，且当前主价渠道不是同一家 → 跳过（不把页面价往高了写）
- **0 价补价**：`hk.p` 原本为 0/缺失时，用 `hk_offers` 里 **750ml 有货** 的最低价兜底（`offers_min` 跳过售罄/整箱/大瓶）
- **礼盒当主价**：采到的标题命中 `GIFT` 正则时，`m` / `url` / `spec`（加「（礼盒）」）/ `note` 一起换
- **dry-run 默认**：不加 `--write` 只打印差异；`--write` 时从后往前替换 + 临时文件 `os.replace` 原子写
- **定位方式**：`hk_span` 花括号配平找 `hk:{...}` 对象

## How to get to it (user POV)
1. 页面卡片主价变了 → 就是这里写的 `hk.p`；`date` 变了 → 卡片「新鲜度」标从黄变白
2. 日报 `[3/5] data.js 回写：已写入 N 处` 这一行 = 本次 `todo` 的长度
3. 某卡明明采到了却没变 → 看 dry-run 的「跳过 <cid>: <原因>」列表

## Driving it
```bash
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站/_batch1"
"$SYS" apply_prices.py --date 2026-12-24 --tier ac            # dry-run，只报差异
"$SYS" apply_prices.py --date 2026-12-24 --tier ac --write    # 实际写入
```
```bash
# 写完必须跑：数据规则 + 主价来源
node _validate.js && node _batch1/audit_price_source.js
```

## Gotchas
- **跨渠道不抬价（2026-12-18）**：`jacques-selosse-initial` 主价来自 East Power 3,650，映射源 winebuff 4,980 —— 直接写会把页面价从 3,650 抬到 4,980（买贵的那个）。只有当映射站点就是当前主价渠道（`hk.m` 含站点前缀）或新价更低时才写
- **0 价兜底只在 `oldp` 为 0/None 时做**：曾无条件用 offers 最低压主价，导致 krug-vintage 3,780 被 2011 礼盒的 2,390 压掉、selosse 12,690 被 8,500 压掉 —— offers 里混着别的年份/版次，不能当价格上限
- **`offers_min` 会跳过售罄/整箱/非 750ml**（2026-12-18 修）—— 原来把 savart-louverture 售罄的 490 当上限把 620 压回去
- **同日重跑是幂等的**：`abs(oldp - newp) < 0.01` 判「价格未变」跳过
- **改 `data.js` 是正则改标量值（`p:` / `date:`）**，这是 L15 允许的（只禁改缩进/逗号/括号）；不要顺手把 `note` 也正则改了
- **加卡后忘记加映射** → 该卡永远不自动回写，dry-run 里显示「当天未采到该条目」或根本不在映射里（56 张卡 = 映射数）
- **映射必须口径完全一致**（年份/版本/瓶型），宁可不更新也不写错；`excluded` 的 4 条就是反例
- 写入后 `data.js` 行数/格式不变 —— 如果 diff 显示整文件重写，是行尾问题，不是本脚本
