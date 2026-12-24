# C 组品牌块与梯队

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改这个功能区时只读这一份。

## Sub-features
- 三梯队分区（`tsub`）：第一/第二/第三梯队，各带 `TIER_DESC` 一句话
- 区内品牌块聚合 `houseBlocks`：同一 `house_en` 归一块，块内按 `lineTier` 排（入门→一级园→特级园→单一地块→年份→旗舰）
- 多产品线酒庄 → 品牌头 `brandHeadHTML`（梯队 · 短标签 — basis）+ 独立 grid
- 单款酒庄 → **平铺、不渲染品牌头**（`total<=1` 走 `single` 分支）
- 块内"同酒庄其他产品线"跳转 `siblingsHTML`（`data-target`，卡片无原生 id 锚点）
- 卡内 badge：`小农·第一梯队`（`title` 带完整 basis）

## How to get to it (user POV)
1. 筛选 C 组 → 看到三个梯队分区标题
2. 第一梯队下：Selosse / Egly / Larmandier 各有品牌头 + 一屏卡；Agrapart 等单款酒庄在区尾平铺
3. 梯队 chip（`t1/t2/t3`）是 C 的子筛选，选中后组头标"当前：第 N 梯队"

## Driving it
```bash
node check.js        # 22 项含 C 组渲染
python _batch1/check_agents.py   # L11 styleTags、L12 条带阈值
```
```js
houseBlocks(D.filter(x=>x.group==="C"), "default")  // 返回块数组（含 total/top/tiers）
tierMetaOf({house_en:"Agrapart"})                   // 取 HOUSE_TIER 元数据
```

## Gotchas
- **梯队是酒庄属性，不是卡片属性**：同一酒庄的卡分到两个梯队会渲染成两个品牌块（2026-12-18 的教训）。卡上 `tier` 只是兜底，权威值在 `enrich.js` 的 `HOUSE_TIER`
- 单款酒庄**不渲染品牌头**——别再给 `brandHeadHTML` 加 `total===1` 分支（调用方已分流，加了是死代码）
- 第一梯队 29 张里 28 张来自 3 家（Selosse 11 / Egly 10 / Larmandier 7），这是数据分布不是布局 bug
- 品牌头里的 basis 是**可核对事实**（产量/认证/评分），不写营销话术
