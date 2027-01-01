# 代码审查标准与流程 · 香槟比价站

> 配套 `AGENTS.md`（铁律 + 翻车档案）。本文只补**审查**维度：谁审、什么算阻断、机器先过什么。
> 可机器判定的条目已下沉为执行器，正文只保留判定理由与人工清单。

## 一、审查范围

| 文件 | 规模 | 级别 | 说明 |
|---|---|---|---|
| `champagne-price-compare.html` | 3050 行 | **必审（最重）** | 单文件内联 CSS+JS，改一处影响全局 |
| `data.js` | 118 卡 | **必审（数据）** | 口径错直接误导用户 |
| `enrich.js` | 评分/专业字段 | 必审 | 无源即编造 |
| `history.js` | 自动生成 | 只审「是否被手改」 | 头部有 `勿手改` |
| `_batch1/*.py` `*.js` | 30+ 脚本 | 必审（逻辑） | 错了污染数据 |
| `README.md` / `SOP_采集.md` / `docs/数据建模.md` / `docs/部署与移动端.md` / `CHANGELOG.md` / `AGENTS.md` / 本文 | 7 份 | 必审（数字） | `check_sop.py` 全扫，漂移被 pre-commit 拦 |
| `_archive/` `*.bak` | — | **免审** | 归档区，禁止改动（`check_agents.py` L8 强制） |

**改动 3 个以上文件，或涉及 `data.js` 数据值 → 走完整流程。**

## 二、分级标准

### 🔴 阻断（不改不许提交）

| # | 问题 | 自动发现方式 |
|---|---|---|
| R1 | 结构化源码用正则改（`re.sub` 改 `data.js`） | **不可自动化**：产物看不出过程，只能靠 `AGENTS.md` 铁律 1 与 diff 人工看 |
| R2 | 声称全绿但没跑对应命令 | `_batch1/git-hooks/commit-msg`（提交信息必须含 `验证:` 行） |
| R3 | 数据口径错（见下方口径三查） | `node _batch1/audit_price_source.js` + 人工看 note |
| R4 | 历史序列混源（跨站价/估算值入 `history.js`） | `node _batch1/test_tools.js`（`rules.json` 为单一事实源） |
| R5 | 无货价当主价 | 同 R3（E3，退出码 1） |
| R6 | `innerHTML` 未过 `esc()` / `safeUrl()` | `python _batch1/check_agents.py` → L2 |
| R7 | 外链缺 `rel="noopener noreferrer"` | 同上 → L1 |
| R8 | 验证命令有失败 | `node check_all.js` 退出码 |
| R9 | 改动 `_archive/` / `*.bak` | 同上 → L8 |

#### 口径三查（R3 展开，人工判断，无词表可固化）

改任何价格数字前，必须同时满足：

```
① 同源：主价与分项价来自同一渠道，或明确标注不同源
② 同规格：750ml 单瓶；整箱/双支/大瓶必须在 spec 写明
③ 可下单：note 不能含"无货/已下架/搜索无结果/已买不到"
④ 真零售：主价不能来自第三方聚合/比价页（wine-searcher / smzdm / vivino 等，本身不卖货）
```

反例（真实发生）：`charles-heidsieck-brut-reserve` 主价 425 却写「京东全站搜索无结果」→ 违反③，已改 538；
5 张 `delta-*` 的 `cn_offers.p` 是「首付款 ¥326」→ 违反①②，审计脚本曾误判差 100%；
`louis-roederer-collection-242` 主价 460 来自 wine-searcher 聚合页 → 违反③④，算出 638% 假价差，已降级为 0。

**E1/E3/E2 三级判定**（`audit_price_source.js`，已进 `check_all.js`）：

| 级别 | 信号 | 处置 |
|---|---|---|
| E1 | url 是第三方聚合页且 `p>0` | 退出码 1（阻塞） |
| E3 | note 含「最后报价」或「售罄」 | 退出码 1（阻塞） |
| E2 | note 自述非直达/规格存疑/搜索无结果，仍作主价 | 打印提醒，`--strict` 判红 |

> 「已下架」**故意不进 E3**：多条讲的是别的 SKU（如「六支装已下架，单瓶有货」），只能留 WARN。
> `search.jd` / `s.taobao` 是零售商自家搜索页（可下单，只是非深链），不算聚合，勿误报。

**note 写法约定**：用 `｜历史：` 分隔，筛查只匹配前半段。
前半段 = 当前主价的可信度依据（必须过 ①②③④）；后半段 = 已作废旧价/别的 SKU（不会被误报）。

### 🟡 建议（应该改，可分批）

| # | 问题 | 判据 / 执行器 |
|---|---|---|
| Y1 | 对比度余量 < 0.3 | `node check.js --audit` |
| Y2 | 单文件 > 2500 行仍不拆 | `check_agents.py` L9（当前 3050 行，**已越线，WARN 不阻塞**） |
| Y3 | 诊断脚本一次性（不固化） | 人工：`_batch1/` 有无对应 `diag_*.js` |
| Y4 | 文案同义不同词 | 人工：四种状态措辞已统一三档 |
| Y5 | 硬编码色值新增 | `check_agents.py` L4（基线 24 种，只减不增） |
| Y6 | 圆角/gap 新增档位 | `check_agents.py` L3（圆角 4 档 6/10/14/999） |

### 💭 可选

命名、注释密度、代码格式 —— **有 linter 就不提，没有也不阻断**。

## 三、按改动类型的审查清单

### A. 改 `data.js`
```
[ ] node _validate.js            → OK 118 items
[ ] node check.js                → 22 项通过 / 0 失败
[ ] python _batch1/check_agents.py → 10/11 通过（L9 WARN 可接受）
[ ] 口径三查（同源/同规格/可下单/真零售）
[ ] 新卡是否进 EDIT_LOG（_validate 已强制）
[ ] 主价与 cn_offers 最低价差 >20% → 跑 audit_price_gap.js
[ ] git diff 只看数据值，没有格式漂移
```

### B. 改 `champagne-price-compare.html`
```
[ ] node check.js                → 22 项通过 / 0 失败
[ ] node check.js --audit        → 对比度无失败节点
[ ] node _batch1/diag_overflow.js → 四档溢出 0
[ ] node _batch1/perf_audit.js   → CLS 连测 3 次（见坑 #3）
[ ] python _batch1/verify_dom.py → 11/11
[ ] python _batch1/check_agents.py → L1/L2/L3/L4/L10 全绿
```

### C. 改 `_batch1/*.py` / `*.js`
```
[ ] 脚本只读断言：跑完 data.js/enrich.js/history.js 的 md5 不变
[ ] 有破坏性操作（写 data.js）→ 先 dry-run 再 --write
[ ] 幂等性：同一天跑两次结果一致
[ ] 失败要打印可操作原因，不能静默 continue
```

### D. 改文档 / SOP
```
[ ] python _batch1/check_sop.py  → 25/25
[ ] 文档里的数字必须来自本轮实测，不能引用历史
[ ] 改了数字 → 版本变更表补一行
```

## 四、自动化门槛（机器先过，人再看）

```bash
node check_all.js                       # 17 步：Agent规则/SOP/规则自审/数据/schema/审计快照/主价/单测/富字段/评分×2/四档/交互/陈旧度/工具/自动提交回归/日报降噪
python _batch1/check_agents.py          # 11 条规则 lint（L9 为 WARN）
python _batch1/test_agent_rules.py      # 变异测试：证明上面的 lint 真能抓住违规
python _batch1/verify_dom.py            # 11/11（需 8899 服务）
node _batch1/perf_audit.js              # CLS 连测 3 次取多数
node _batch1/audit_price_gap.js         # 价差 >20% 分类（改数据时）
node _batch1/diag_overflow.js           # 元素级溢出（改 CSS 时）
```

**pre-commit 自动跑**：`check_sop.py` + `check.js --quick` + `test_tools.js --quick`。
**commit-msg 自动跑**：`验证:` 行门禁。

## 五、流程

### 5.1 单次改动（小步）
```
1. 基线快照   node _batch1/baseline.js --save
2. 改（一个逻辑单元）
3. 跑验证     对应类型清单
4. 对比基线   node _batch1/baseline.js --compare   ← 有"变差"就回滚
5. 提交       git commit -m "fix(S7): 改了什么 / 原因 / 验收"
6. 出回执     改了什么 / 验证结果 / 副作用 / 是否达标
```

### 5.2 两次失败 → 换架构
```
第 1 次失败：定位根因，改
第 2 次失败：停手，判断是不是架构问题
判据（任一命中即是）：每次修复在不同地方暴露新问题 / 需要猜缩进逗号括号 / 修了 A 坏了 B
→ 回滚，换方案（AST / JSON 往返 / 独立映射文件）
```

### 5.3 提交信息要求
```
fix(S7): 圆角 12 种收敛到 4 档(6/10/14/999)
原因: 12 档圆角, 组件不成体系
验证: node check_all.js 11/11 全过
```
禁止：`update`、`fix bug`、`优化`、`调整`。

### 5.4 定期审查（每 10 次提交）
```
[ ] node _batch1/diag_history.js       → 历史点数是否在长
[ ] node _batch1/baseline.js --compare → 有没有悄悄变差
[ ] node check.js --audit              → 对比度全量复查
[ ] 单文件行数是否破 2500（当前 3050，已越线）
[ ] _batch1/ 是否有新的一次性脚本未固化
```

## 六、本项目已知的 10 个坑

| # | 坑 | 正确做法 | 状态 |
|---|---|---|---|
| 1 | heredoc 吃反斜杠（`\\d` 变 `d`） | 脚本写成文件再跑 | 人工 |
| 2 | `parseFloat` 从「首付款 ¥326」提出 326 | 走 `rules.json` 口径 + 标记词 | 已进 `test_price_pick.py` |
| 3 | CLS 测量不稳定（0.642 vs 0.001） | 连测 3 次取多数 | 人工 |
| 4 | 只查一个断点 | 逐档 390/720/1080/1280 | 已进 `diag_overflow.js` |
| 5 | 数据层空 → 渲染层不显示（`sourceType` 空） | 改渲染前先查填充率 | 人工 |
| 6 | 报告数字过时 | 动手前先复现，不符先报 | `check_sop.py` 部分兜底 |
| 7 | 占位文件污染基线 | 不造占位，让脚本容忍缺失 | 人工 |
| 8 | `min-height` 治不了 `top` 位移 | CLS 看元素位置不看自身高度 | 人工 |
| 9 | 中文任意字符可断行 | `word-break:keep-all` + 只在 `<wbr>` 断 | 已进 `check_agents.py` L10 |
| 10 | 日期序数基准猜错（1899/1970 都错） | 距 0001-01-01 天数+1，锚点 739962=2026-12-12 | 已进 `rules.json` + `test_tools.js` |

## 七、审查记录模板

```markdown
## 审查记录 · YYYY-MM-DD · commit xxxxxxx

### 改了什么
（文件 + 逻辑单元 + 编号如 S7/A13/D2）

### 验证结果
| 命令 | 输出 | 判定 |
|---|---|---|
| node check_all.js | 16 步全过 | ✅ |
| python _batch1/check_agents.py | 10/11（L9 WARN） | ✅ |
| verify_dom | 11/11 | ✅ |

### 口径检查
- [ ] 同源  - [ ] 同规格 750ml  - [ ] 可下单  - [ ] 真零售

### 副作用 / 未达标项 / 建议进下一轮
```

## 八、一句话总结

> **机器先过门，人再按类型查清单。两次失败换架构，没跑验证不许说全绿。**
> **口径三查（同源/同规格/可下单/真零售）比任何审美标准都重要。**

---

*2026-12-23 重构：R5/R6/R7/R9/Y5/Y6/坑2/坑4/坑10 下沉为执行器，本文 281 → 约 200 行，数字全部与真值对齐。*
