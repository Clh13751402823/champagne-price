# 跨店价差与缺陷标记

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改这个功能区时只读这一份。

## Sub-features
- 跨店价差 `shopSpread(it)`：同款 + 同规格（750ml 单瓶）+ **同批次**（`specBatchKey`）内的最低/最高价
- 价差行 `spreadLine`：`同款 4 家 · 2008 版 HK$1,968–3,000 最高贵 52%`，≥20% 金边
- 缺陷块 `defectBlock(it)`：数据瑕疵提示（口径不符/单点依赖等）
- 离群剔除：> 组内中位 2.5 倍的报价不计入
- 整箱/大瓶不进单瓶比价（`packCount` / `isMultiPack`）

## How to get to it (user POV)
1. 卡片价格行下方出现"同款 N 家 …"条，≥20% 时金边金字
2. 主筛选 chip「跨店价差 ≥20%」可只看这类卡
3. 排序选「组内：跨店价差大→小」

## Driving it
```bash
node _batch1/test_price_pick.py   # 比价逻辑单测（含整箱/每瓶口径）
node check.js                     # 22 项含价差条渲染
```
```js
shopSpread(it)   // {pct, lo, hi, chans} 或 null
specBatchKey(o)  // 同批次判定键
```

## Gotchas
- **同批次是硬条件**：`750ml · 2020` 与 `750ml · NV` 混在一起会算出 30% 假价差
- 整箱价直接 ÷6 是错的——先判 `/瓶` 后缀（y18.hk 的"HK$5,168 /瓶"是每瓶价）
- 价差只在组内生效，组头必须标本组上限
- 单点依赖（只有 1 家渠道）算不出价差，返回 null，不是 0%
