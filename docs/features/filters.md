# 筛选与搜索

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改这个功能区时只读这一份。

## Sub-features
- 快捷 chips：A 大厂标准 / B1 单一园 / B2 年份顶级 / C 小农香槟（含三个梯队子 chip）/ 平台预售 / 跨店价差 ≥20%
- 风格与预算面板（`#facets`）：风格标签、补糖档、瓶型、产区分组、村庄、级别
- 关键词搜索（`#q`）：匹配 `house_cn/en`、`cuvee_cn/en`、`styleTags`
- 仅看可对比（`#onlyCmp`）：只保留内地+香港都有价的卡
- 移动端 ≤719px 默认收起面板（`#filterToggle`），sessionStorage 记忆

## How to get to it (user POV)
1. 页面顶部一排 chip（`#chips`）——最常用入口
2. 点「筛选 ▾」展开 `#filterPanel`，里面是 `#facets`
3. 搜索框在 `#filterPanel` 顶部，输入即筛（防抖）
4. 已选条件显示在 chip 高亮态 + 右上角「清空」（`#clr`）

## Driving it
```bash
# 11 条 DOM 断言（含 chips 齐全、瑕疵 chip 可点/命中）
python _batch1/verify_dom.py
# 村庄/级别/评分/年份筛选的正确性（10 条）
node _batch1/test_sortfilter.js
```
```js
// 单点调试：在页面 console 里
facetOn("t1")            // 某梯队是否激活
setFacet("producer","RM") // 直接设置
match({id:"xxx"})         // 单卡是否命中当前条件
```

## Gotchas
- **新增/删除 chip 必须同步 `verify_dom.py`**（断言写死 7 个全在），否则测试红但页面没错
- 梯队 chip 是 C 的**子筛选**，默认收起；直接点 `t1` 不会自动带上 C 组，需同时置 C
- `#onlyCmp` 与风格/预算互斥：前者只保留双边可比价，后者按属性筛，叠加会得到空集
- 移动端折叠状态存 sessionStorage（关标签页即失效），不是 localStorage
