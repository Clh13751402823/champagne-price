# UI Design Review · 香槟价格对比单页

> **评审人**：像素君（UI Designer）｜**依据**：apple-design-skill（8 原则 + 五镜头）+ WCAG AA
> **评审对象**：`champagne-price-compare.html`（深色主题 · 三地香槟比价工具 · 46 条数据）
> **日期**：2026-12-12 ｜ **性质**：只出评审建议，不含代码改动

---

## Summary

一个目的明确、信息密度高的三地香槟比价工具。深色 + 金色的视觉选择贴合品类语义（非无来由的模板配色），变体区的渐进披露（折叠）是对的处理。**整体评级：Good**——无 Critical 级无障碍失败，但**设计系统层面缺乏 token 化**（字号/间距/圆角为散落魔法数字），导致视觉一致性靠巧合而非系统；价差这一核心价值的视觉权重被大量同层级次要信息稀释。

**Thesis**：三地同款并排 + 价差一眼可比。当前基本成立，但 signature 不够突出。

---

## 一、Design Token 未系统化（P0 · High）

**What**：颜色只有 5 个基础变量（`--gold`/`--muted`/`--line`/`--bg`/`--gold-dim`），字号、间距、圆角全为散落魔法数字——字号 `11px`/`11.5px`/`0.9em`/`0.94em`/`0.76em` 并存；间距 `5px 9px`/`4px 8px`/`9px 0 2px`；圆角 `4px`/`8px`/`999px`。

**Why**：`SKILL.md › Lens 3 Craft`："Few typefaces, a clear scale... Alignment, grouping, and indentation that shows hierarchy." 没有系统化 token，视觉一致性靠巧合而非系统，后续每次调整都是全局搜替换。

**Fix**：建立 token 层，收敛魔法数字：
```css
:root{
  /* 字阶：收敛到 6 级，消除 11/11.5/12 并存 */
  --fs-2xs:11px; --fs-xs:12px; --fs-sm:13px; --fs-base:14px; --fs-md:16px; --fs-lg:18px;
  /* 间距：4px 基数 */
  --sp-1:4px; --sp-2:8px; --sp-3:12px; --sp-4:16px; --sp-6:24px;
  /* 圆角：三级 + 药丸 */
  --r-sm:4px; --r-md:8px; --r-lg:12px; --r-pill:999px;
}
```
替换映射需逐个盘点现有魔法数字 → 对应 token（建议出替换映射清单，抽查）。

---

## 二、字阶与视觉层级（P0 · High）

**What**：一张卡内并存 `11px`(srcbadge) / `11.5px`(chip) / `12px` / `0.9em`(var-ch) / `0.94em` / 价格 / 价差，层级差未拉开，视觉权重靠位置而非字号字重区分。价差这一核心价值与渠道名、日期、来源徽章视觉权重接近。

**Why**：`SKILL.md › Lens 3 Craft`："Is the boldness spent in one place? One signature element, everything around it quiet." 当前 boldness 分散。

**Fix**：
- 价差结论升为卡片内唯一 signature：`--fs-lg`(18px) + 加粗 + 左侧 3px 实色边条，位置固定报价区顶部
- 价格 `--fs-base`~`--fs-md`
- 渠道/日期/来源徽章统一压到 `--fs-2xs`(11px) 一档 + opacity 统一 0.65
- **把相对值 `0.9em`/`0.94em`/`0.76em` 换成绝对 token**（相对值会随父级漂移，层级不可控）

---

## 三、徽章系统不统一（P1 · Medium）

**What**：站内四种徽章四种长相——`主价`（金色描边药丸）、`srcbadge`（11px 方角 muted）、`瑕疵`（defect-badge）、`预售`（pill nil/cheap）。圆角、字号、边框、配色各异。

**Why**：`SKILL.md › Lens 2 Familiarity`："Do patterns match the platform and stay consistent?" 四种徽章是同一类信息（状态标注），应共享一套组件规范。

**Fix**：统一 badge 规范——`--r-pill` 圆角、`--fs-2xs` 字号、统一 padding 与边框宽度，**仅靠颜色语义区分**（主价=gold / 待核验=muted / 瑕疵=warn / 预售=info）。

---

## 四、状态系统缺一半（P1 · Medium）

**What**：有 `:focus-visible`（好），但 **hover / active / disabled 态不统一**：卡片 hover 有 transform 上浮，chip / var-link / 徽章 hover 反馈强弱不一；`disabled`（价差视图下 `#sort`）只有属性、缺统一禁用视觉。

**Why**：`SKILL.md › Lens 4` + UI Designer 状态系统：interactive state（hover/active/focus/disabled）应有统一 token。

**Fix**：定义统一 state token（hover 提亮幅度、active 按压缩放、disabled 透明度 `--opacity-disabled`），所有可交互元素复用。

---

## 五、可访问性（P1 · WCAG AA 两个待核验点）

- **触控目标**：`.chip` padding `5px 9px` + 11.5px 字，实际高度约 22px，低于 apple-design 44px 标准。建议透明 hit-area 扩到 ≥44px（视觉不变）。
- **次要文字对比度**：`--muted #98a1b0` on `--bg #0f1115` 约 8:1（达标），但 `opacity:.65~.75` 的 srcbadge/var-ch 实际渲染合成色对比度会打折，**需实测是否仍 ≥4.5:1**。

**Why**：`SKILL.md › Lens 1`："Contrast... 4.5:1 for normal text" + "Controls: mobile default 44 by 44 pt"。

---

## 六、Dark Mode 定位（P2 · 建议）

当前为纯深色单主题。作为专业比价工具，深色合理（长时间盯盘、数据密度高）。**不建议为双主题而双主题**，但建议颜色全部收敛到 token 后，将来加浅色只需改 token 层，成本极低。属"为将来留门"。

---

## What works（保留项）

- **深色 + 金色语义配色**：贴合酒类/奢品品类，非无来由模板（apple-design Craft：配色有 product-rooted reason）
- **变体区渐进披露**（折叠）：信息密度高的工具正确处理
- **三地并排比价结构**：thesis 清晰
- **`tabular-nums` 价格对齐**：数据对齐专业
- **来源徽章的可核验性表达**：方向正确（待核验/渠道页/平台可核验/官方可核验）
- **`:focus-visible` 存在**：键盘可访问性有基础

---

## 优先级矩阵

| 优先级 | 项 | 收益 | 成本 |
|---|---|---|---|
| P0 | Design Token 系统化（字阶/间距/圆角） | 高（后续调整成本骤降） | 中（一次性替换映射） |
| P0 | 价差 signature 化 + 次要信息降档 | 高（强化 thesis） | 低 |
| P1 | 徽章系统统一 | 中（消除视觉碎片） | 低 |
| P1 | 触控目标 ≥44px | 中（无障碍硬指标） | 低 |
| P2 | 状态系统统一 | 中 | 低 |
| P2 | 次要文字对比度实测 | 中（无障碍确认） | 低 |

---

## 未验证项声明

- `opacity:.65~.75` 次要文字的**实际渲染对比度**未实测（标未验证，需取合成色算）
- **触控命中区实际尺寸**未实测（标未验证）
- 字号渲染在 390 视口的中文笔画是否粘连未实测（srcbadge 11px 贴 apple-design 11pt 下限）
- 色值对比度为按 hex 粗算，未用对比度计算器逐个复算

---

**像素君 · UI Designer**｜依据 apple-design-skill 原则 + WCAG AA｜本评审只出建议，不含代码改动
