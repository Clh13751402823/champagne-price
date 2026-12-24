# 状态持久化

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改这个功能区时只读这一份。

## Sub-features
- URL hash（`applyHash` / `writeHash`）：`?f=`（筛选）、`?sort=`、`?q=`（搜索）、`?view=`
- localStorage：收藏（`getFav/isFav/toggleFav`）、上次筛选条件（`saveState/restoreState`）
- sessionStorage：移动端面板折叠（`champFilterFold`）
- `writeHashSoon`：防抖写 hash，避免高频 replaceState

## How to get to it (user POV)
1. 复制地址栏 URL → 别人打开看到同样筛选结果
2. 收藏（卡片右上 ☆）刷新后还在
3. 关掉页面再开，筛选条件恢复

## Driving it
```bash
node _batch1/test_sortfilter.js   # 含刷新后状态恢复
```
```js
location.hash        // 当前状态编码
saveState(); restoreState();   // 手动存取
```

## Gotchas
- **URL hash 优先于 localStorage**：分享链接必须能复现对方看到的筛选，不能被本地状态覆盖
- `restoreState` 的 sort 白名单必须与 `#sort` 的 option value 一一对应（曾漏 `gap`，刷新丢排序）
- 隐私模式/清缓存后 localStorage 失效，收藏会丢——UI 不能因此报错
- `writeHashSoon` 用 `replaceState` 不是 `pushState`，否则后退键会被筛选操作塞满
