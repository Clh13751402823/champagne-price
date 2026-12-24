# 功能地图（feature map）

> 来源：poteto/verification-skill-example 的「wiki 对人类好，agent 每个 token 都要付费」。
> 一个功能区一份文件，四问固定结构。改 UI 时**只读对应的那一份**，不要读 2200 行 `app.js`。

## 四问（每份文件必须有这四个 H2，L14 会查）

| H2 | 回答什么 |
|---|---|
| `Sub-features` | 这个功能区有哪些能力（列点，不解释实现） |
| `How to get to it (user POV)` | 用户从哪点进去（真实交互路径，不是代码路径） |
| `Driving it` | 用哪条命令/哪个函数驱动（可直接复制运行） |
| `Gotchas` | 哪里会骗人（踩过的坑、反直觉行为、别当 bug 修的东西） |

## 文件清单

| 文件 | 功能区 | 主要代码 |
|---|---|---|
| `filters.md` | 筛选与搜索 | `matchesFacets` / `setFacet` / `#chips` / `#facets` |
| `sort-view.md` | 排序与视图 | `sortList` / `#sort` / `#viewseg` / `tableHTML` |
| `card-detail.md` | 卡片与价格明细 | `cardHTML` / `detailsHTML` / `freshHTML` |
| `c-group.md` | C 组品牌块与梯队 | `houseBlocks` / `brandHeadHTML` / `HOUSE_TIER` |
| `version-strip.md` | 版本条带 | `versionStrip` |
| `spread-defect.md` | 跨店价差与缺陷 | `shopSpread` / `defectBlock` |
| `state.md` | 状态持久化 | `applyHash` / `saveState` / `getFav` |

## 全量回归的扫描顺序（改完 CSS/公共函数时）

```
1. filters.md      ← 一切入口，先确认能筛
2. sort-view.md    ← 排序/视图切换是否仍工作
3. card-detail.md  ← 卡片主价与明细
4. c-group.md      ← C 组三梯队 + 品牌块（结构最复杂）
5. version-strip.md
6. spread-defect.md
7. state.md        ← 刷新后状态是否还在（最后测，因为它依赖前面都正常）
```

## 什么时候拆文件

某一节开始需要自己的前置条件（例如"必须先展开某面板"）时，拆出去。
不要按代码文件拆，按**用户可见的行为**拆。

## 与校验链的关系

- `python _batch1/verify_dom.py` → 11 条 DOM 断言（跨功能区）
- `node check.js` → 23 项（渲染/交互/断点）
- `node _batch1/test_sortfilter.js` → 10 条（排序/筛选正确性）
- `python _batch1/check_agents.py` → L14 查四问是否齐全

feature map 不替代测试，它告诉 agent **该跑哪条测试、该看哪个断言**。
