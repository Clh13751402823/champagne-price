# 排序与视图

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改这个功能区时只读这一份。

## Sub-features
- 排序（`#sort`）：默认分组 / 香港价升/降 / 内地价升/降 / 澳门价 / 评分降 / 组内跨店价差降
- 视图切换（`#viewseg`）：卡片视图 `#cardview` / 表格视图 `#tableview`
- 表格：11 列，≤640px 只保留 4 列（省横滑）
- 价差模式（`f=gap`）下排序被**强制锁定**（`#sort.disabled`，`#sortNote` 常显原因）

## How to get to it (user POV)
1. 排序下拉在工具条右侧 `#sort`
2. 卡片/表格切换在 `#viewseg`（分段控件，两段）
3. 表格视图下点列头无排序（排序统一走 `#sort`）

## Driving it
```bash
node _batch1/test_sortfilter.js   # 含「排序含按评分选项」「组内严格降序，无分沉底」
node check.js                     # 23 项，含视图切换与表格列数
```
```js
sortList("rating")     // 返回排序后数组
state.sort             // 当前模式
```

## Gotchas
- **排序只在组内生效**（A/B1/B2/C 分区不变），所以组头必须标本组最高价差，否则用户会问"为什么 64% 排在 44% 后面"
- 价差模式锁排序是**故意**的（避免"按价差看"却被价格序打断），别当 bug 修
- 表格在窄屏仍会构建 DOM（只是隐藏列），`test_sortfilter` 有"手机无表格 DOM"断言防回归
- `restoreState` 的 sort 白名单曾漏掉 `gap`，刷新后排序丢失——改排序选项时同步白名单
