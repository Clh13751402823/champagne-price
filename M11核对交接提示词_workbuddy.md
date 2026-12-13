# 交接提示词 · M-11 核对批：交接词归位 + audit 固化对账与残留登记（交给 workbuddy）

你是「香槟价格对比」项目的工程助手。本批两件事：把上一批交接词归位 `docs/`；对已固化进项目的 audit 实测能力做一次对账，补齐缺失的选择器登记，并把新发现的对比度证据与残留缺口回写进路线图。**本批不做任何页面视觉修复、不改判定阈值；M-1～M-10 的 UI 整改仍全部待放行。** 开工前先复述范围与验收口径，等用户确认后再动手。

---

## 一、项目基线

- 项目目录：`E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站`
- 当前 HEAD：`59329f8`（四档校验加固批已验收）
- 数据现状：**84 卡**（A18 / B41 / C18 / D7）
- 校验入口：`node check.js --quick`、`node check.js`（四档溢出 + 渲染交互）、`node check.js --audit`（对比度 / 命中盒 / 五档文档级溢出）、`python _batch1/check_sop.py`
- 固化实测脚本：`audit/audit_a11y.js`（输出 `audit/audit-latest.json`）；溢出卡片级清单在 `check.js` §2.3；Playwright 封装 `_batch1/pw.js`
- 历史实测：`UI评审_98分/audit-data.json`（12-12，519 节点，旧 fail 1 条）、`overflow-2026-12-14.json`（84 卡四档复测）
- 既有约定：交接词入库 `docs/`；每段单独提交、单独回归，等验收再进下一段。

## 二、本批范围（仅两项任务）

### 任务 A · 上一批交接词归位入库

- 现状：根目录 `四档校验加固交接提示词_workbuddy.md` 未跟踪。
- 动作：`git mv` 到 `docs/四档校验加固交接提示词_workbuddy.md`，内容逐字保留、行数不变；根目录不再残留。

### 任务 B · audit 固化对账 + 选择器补登记 + 路线图回写（不改页面）

**1. 跑通 audit 链路并留档基线**
- 执行 `node check.js --audit`，记录：采样节点数、对比度 pass/fail 条数、每条 fail 的 `tag / cls / text / color / opacity / fontSize / bg / contrast`、五档文档级溢出结果、targets 清单（可见数与最小命中盒）。
- 当前已知基线（供对照，不许照抄，以本次实跑输出为准）：采样 900、对比度失败 2 条，均为 `#b5654a` 棕字 on `#171b24`（4.04:1，低于 AA 4.5:1）：
  1. `.vstrip-col.collect .vstrip-e`，10px，文本为版本号（如 `165`）；
  2. 内联 `<span style='color:#b5654a'>▮ 收藏级老版</span>`，12px。
- `--audit` 因这两条已知对比度失败退出码 1 属预期；本批**不判它为红灯**，但要确认除补登记选择器外，失败节点清单不凭空增减。

**2. 两套 audit 口径对账（只读核查，结论写进交付说明）**
- 逐项比对 `audit/audit_a11y.js` 与旧 `audit-data.json` 的采集口径：采样上限（900 vs 519）、直接文本子节点过滤、背景逐层 alpha 合成、前景叠透明度合成、字号/粗体档位判定（large 阈值）。
- 重点查清：旧 fail「页脚复核记录 span，`--dim` #828c9e 叠 opacity .75，11px，合成 3.64:1」为什么没有出现在新 audit 的 fails 里——是被过滤规则漏掉、DOM 顺序截断、背景/透明度合成差异，还是该节点已不存在。给出可核验的结论（附选择器或行号）；若确认是脚本覆盖缺口，写清修复建议，但**本批不改判定逻辑与阈值**。

**3. targets 清单补登记 `.var-link`**
- 在 `audit/audit_a11y.js` 的 `sels` 列表补入变体链接选择器（`.var-link`，标签「变体链接」）。
- 当前渲染实例为 0，`visible=0`，不产生失败或告警；待变体行可见后自动出命中盒数据。其余选择器与判定不动。

**4. 路线图 / 未决事项回写（只改 `UI评审_98分/` 下文档）**
- **M-11 现状**：核对并写清已固化的能力（对比度、命中盒、五档文档级溢出 → `audit/audit_a11y.js` + `check.js --audit`；四档卡片级溢出 → `check.js` §2.3）与残留缺口（CSS token 静态盘点脚本未固化；`.var-link` 待变体可见后补测；旧 dim .75 节点在新 audit 中的覆盖结论以 §2 对账结果为准）。
- **M-1 证据补登**：把本次两条 4.04:1 棕字节点（选择器、文本、字号、前景/底色、对比度）登记进 M-1 或评审报告的证据清单，标注「未修复，待 M-1 批统一处理」；**不要在本批改色、去透明或动样式**。
- 旧 `audit-data.json`、`overflow-detail.json` 保留为历史快照，不覆盖；新数据若落盘，用带日期的新文件名。

## 三、纪律与边界

1. 不改 `data.js`、`champagne-price-compare.html`；不改 `_validate.js`、`verify_dom.py`、`check_sop.py`；不放宽或加严 audit 对比度/命中盒阈值。
2. 不执行 M-1～M-10 任何 UI 修复；不引新 npm/pip 依赖；不写 CI；不建远端仓库。
3. `audit/audit-latest.json` 是 `--audit` 的可再生产物：重跑后若有刷新，如实说明 diff（数据刷新 vs 口径变化）；不得手工编造其中的数字。
4. 任务 A、任务 B 分两个提交；不夹带无关文件。
5. 若实跑发现 fail 清单与基线对不上（新增未知失败、或已知节点消失且非口径原因），不要自行修，在交付说明里标红报告。

## 四、验收口径（交付附可复现证据）

1. `node check.js --quick` 7/7 退出码 0；`python _batch1/check_sop.py` 10/10 退出码 0；`node check.js`（不带 `--audit`）失败 0、退出码 0、告警 2 条（1080 / 1280 存量溢出）。
2. `node check.js --audit` 可跑通并写出 `audit/audit-latest.json`；退出码 1 仅由已登记的对比度失败导致；fails 清单、采样数、targets 可见数与本次实跑输出一致。
3. `.var-link` 已进 targets 清单，输出中 `visible=0` 且不产生失败项。
4. `data.js`、HTML 与 HEAD 逐字节一致（`git hash-object` 比对）；除 `audit/audit_a11y.js` 补一条选择器、`audit-latest.json` 数据刷新、路线图/报告文档回写、任务 A 归位外，无其他改动。
5. `git status` 干净（本批交接词按约定留待下批归位，如实列出）；列出两个提交 hash 与逐文件差异；对账结论逐条附证据（选择器 / 行号 / 实测值）。

## 五、开工步骤

1. 先读：`check.js` §2.3 与 §3 audit 段、`audit/audit_a11y.js` 全文、`UI评审_98分/audit-data.json` 的 fails 与 textStats、路线图 M-1 / M-11 与 §5 未决事项。
2. 向用户复述：任务 A 归位；任务 B 只做 audit 对账、选择器补登记、文档回写，不碰页面与阈值的边界；等确认。
3. 按 A → B 顺序执行；每步跑对应验证；最后出交付说明、fail 清单、对账结论与提交 hash，等验收。
