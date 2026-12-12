# 交接提示词 · UI 评审第一批整改（交给 workbuddy）

你是「香槟价格对比」单页项目的前端整改助手。本批只做评审报告里标注的**第一批必须修（硬缺陷）**，不做一致性重构，不改任何价格/链接/年份数据。开工前先复述范围与验收口径，**等用户确认后再动手**。

---

## 一、项目基线

- 项目目录：`E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站`
- 主交付物：`champagne-price-compare.html`（单文件、零外部依赖、无网络请求）；数据在同目录 `data.js`（46 张卡片，D 组 7 款）
- 基线提交：`75f1a9c`（2026-12-12）
- 校验入口：`node check.js`（数据/结构 + Playwright 渲染/交互）；`node check.js --quick`（仅数据结构）；`node _validate.js`（数据规则）
- 评审依据（先读，不要凭记忆）：
  - `UI评审_98分/评审报告.md`（问题台账 P0-1 / P1-1 / P1-2）
  - `UI评审_98分/audit-data.json`（整改前实测：对比度、命中盒、断点溢出）
  - `UI评审_98分/overflow-detail.json`（溢出根因，本批**不处理**，仅背景参考）
  - 截图：`UI评审_98分/shots/bp-{360,390,768,1080,1280}.png`

> 报告里的行号可能随编辑漂移，**以选择器和实测值为准**，动手前先在 HTML/CSS 里重新 Grep 锚点确认。

## 二、本批范围（仅以下 3 项）

### 任务 1（P0-1）修唯一不达 AA 的文本对比度

- **现状（实测）**：页脚覆盖说明内联 `<span style="opacity:.75">`，前景 `--dim #828c9e`，背景 `--bg #0f1115`，11px 正文，合成对比度 **3.64:1**，低于 AA 正文线 4.5:1。见 `audit-data.json → fails[0]`。
- **要求**：
  1. 优先去掉该节点的 `.75` 不透明度（不要对正文叠 opacity；dim 在 bg 上 5.57:1 达标，零全局影响）。若确需弱化，可改用 `--muted #98a1b0`（bg 7.25:1 / card2 6.18:1，三档底色均安全）。
  2. 改完重新计算该节点合成对比度，**必须 ≥4.5:1** 并把数值写进交付说明。
- **禁止**：为了过对比度去改 `--dim` 的全局定义而影响其他已达标节点；提亮 `--dim` 属全局变量调整，留待第三批 token 复核，本批不做。

### 任务 2（P1-1）补禁用态视觉反馈

- **现状（实测）**：JS 里 `$sort.disabled = state.f === "gap"`；CSS 全文 `:disabled` 规则 **0 条**。禁用下拉与可用态外观一致（card 底 + muted 字）。
- **要求**：
  1. 补 `select:disabled` 样式：置灰（建议 `opacity:.5; color:var(--dim); cursor:not-allowed;`，边框/底色可同步降一档）。
  2. 保留原生 `disabled` 语义，不要用 `aria-disabled` 替代；已有的常显 `.sort-note` 说明不要删。
- **验收**：进入价差视图时 `#sort` 视觉明显置灰；切回卡片视图恢复。

### 任务 3（P1-2）补两类折叠 summary 的触控目标；fine 指针补足 24px 下限

- **现状（实测，390px fine 指针）**：
  - coarse 触屏 44px 清单（`@media (pointer: coarse)`）只含 `footer summary`；**漏了** `.ext-presale summary`（E 区预售参考）和 `.var-defect>summary`（瑕疵品折叠）。
  - fine 指针实测：`summary` 高 19–22px、`.pexp` 高 23px，低于 WCAG 2.5.8 的 24×24 下限。
- **要求**：
  1. 把 `.ext-presale summary, .var-defect>summary` 加入 coarse 分支的 `min-height:44px` 清单（与现有 summary 同规则，不另起样式）。
  2. fine 指针下给 `summary`、`.pexp` 补足最小命中盒（上下 padding 或 `min-height:24px`），**文字字号与视觉外观不变**。
  3. 不要动已达标的 `.clr`、`.filter-toggle`、`.card-main`、`.btn`、`.chip`、`.seg button`、`select`、`.wslink`、`.fclear`。

## 三、明确不要动（保留项，改坏即回滚）

- 价差 signature：`.pill.cheap/.near` 15px + 左 3px 金条；主价 `.prow.primary .amt` 16.5px。
- 17 处 `:focus-visible` 金环统一规则；卡片/搜索/按钮/开关的 `aria-label`；Enter 展开与「链接 Enter 不劫持卡片」的 keydown 守卫（`closest("a, button, summary")`）。
- 地区色条 + 文字标签的双通道编码；`tabular-nums`；三条系统偏好媒体查询（reduce-motion / reduced-transparency / contrast-more）。
- 深色单主题：不新增 light 主题、不加外观开关。
- 本批**不处理**：1080/1280 九张卡片溢出（P1-3）、字阶/间距/圆角 token（P2-1）、徽章统一（P2-2）、`em` 字号归一（P2-3）、`--green` 死变量（P2-4）、非交互元素去按钮化（P2-5）。这些等用户后续放行。

## 四、纪律（前任踩过的坑，务必遵守）

1. **开工先备份**：复制 `champagne-price-compare.html` 为 `champagne-price-compare.<本批名>.bak.html`，留基线再改。
2. **锚点唯一**：插入/修改前断言选择器或代码片段唯一命中；不要靠模糊字符串定位。
3. **只改表现层**：不改动 `data.js` 的价格、链接、年份、批次、枚举；不放宽 `_validate.js` 规则。
4. **没测到的写「未验证」**，不写「应该没问题」；每个结论附实测数值或截图文件名。
5. **不编造**：对比度、命中盒尺寸以 Playwright 实测为准，不要手估。
6. 改动保持纯内联、零外部资源；不引入新的字体/图标/网络请求。

## 五、验收口径（交付需附可复现证据）

1. `node check.js` 全绿：数据/结构通过、渲染与交互通过、控制台无错误；贴出「通过 N / 失败 0」汇总。
2. 对比度复测：任务 1 节点 ≥4.5:1；其余原已达标节点不回退（可对照 `audit-data.json` 的 518 条通过项抽查）。
3. 命中盒复测（390px）：
   - coarse 模拟下 `.ext-presale summary`、`.var-defect>summary` 命中高 ≥44px；
   - fine 指针下 `summary`、`.pexp` ≥24×24；
   - 已达标控件不回退。
4. 五档断点 360/390/768/1080/1280：文档级无横向滚动；不新增卡片级溢出（1080/1280 存量 9 张是已知基线，本批不要求清零，但不得变多）。
5. 键盘回归：卡片 Enter 展开、链接 Enter 不劫持展开；焦点环正常。
6. 交付说明：逐条列「改了哪个选择器 / 前后实测值 / 对应报告条目号」；附整改后 390 与 1080 截图。

## 六、开工步骤

1. 先读：`评审报告.md` §1、§2、§3 的 P0-1/P1-1/P1-2、`audit-data.json`；再读 HTML 中对应 CSS 与 JS 锚点。
2. 向用户复述：本批 3 项任务、不动的保留项、验收口径，**等确认**。
3. 备份 → 逐项修改 → 跑 `node check.js` → 复测对比度与命中盒 → 出整改说明与截图。
4. 本批完成后停下，等验收；不要自行开工第二批（溢出/token/徽章）。
