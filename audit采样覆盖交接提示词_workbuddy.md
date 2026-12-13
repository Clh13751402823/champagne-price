# 交接提示词 · audit 采样覆盖收尾批：交接词归位 + 去掉 900 采样上限（交给 workbuddy）

你是「香槟价格对比」项目的工程助手。本批两件事：把上一批交接词归位 `docs/`；把 audit 对比度采样从 `slice(0,900)` 截断改成全量覆盖，并订正一处过时注释。**只动 audit 脚本与其产物、文档；不改页面、不改判定阈值；M-1～M-10 的 UI 整改仍全部待放行。** 开工前先复述范围与验收口径，等用户确认后再动手。

---

## 一、项目基线

- 项目目录：`E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站`
- 当前 HEAD：`ee7ab39`（M-11 核对批已验收）
- 数据现状：**84 卡**（A18 / B41 / C18 / D7）
- 校验入口：`node check.js --quick`、`node check.js`（四档溢出 + 渲染交互）、`node check.js --audit`（对比度 / 命中盒 / 五档文档级溢出）、`python _batch1/check_sop.py`
- audit 脚本：`audit/audit_a11y.js`，产物 `audit/audit-latest.json`；Playwright 封装 `_batch1/pw.js`
- 历史实测：`UI评审_98分/audit-data.json`（12-12，519 节点）、`overflow-2026-12-14.json`（84 卡四档复测）
- 既有约定：交接词入库 `docs/`；每段单独提交、单独回归，等验收再进下一段。

## 二、本批范围（仅两项任务）

### 任务 A · 上一批交接词归位入库

- 现状：根目录 `M11核对交接提示词_workbuddy.md` 未跟踪。
- 动作：`git mv` 到 `docs/M11核对交接提示词_workbuddy.md`，内容逐字保留、行数不变；根目录不再残留。

### 任务 B · audit 全量采样覆盖 + 注释订正 + 文档同步

**1. 去掉 900 节点采样上限**
- 现状：`audit/audit_a11y.js` 采集节点后 `nodes.slice(0,900)` 截断；实测可采样文本节点 **4483** 个，前 900 只覆盖约 20%，页脚 `#coverageNote`（索引约 4477/4478）等尾部节点从未被检查。
- 改动：移除截断，对过滤后的节点**全量采样**；保留既有逻辑不变：直接文本子节点过滤、背景逐层 alpha 合成、前景叠 effective opacity 累乘、large 档位判定（≥18px 或 ≥14px+700）、AA 阈值（正文 4.5 / 大字 3.0）。
- **判定阈值与合成公式一行都不许改**；本批只修覆盖范围。若全量后单次渲染耗时明显上升，可在交付说明里记录耗时，但不因此回退截断。

**2. 订正 `.var-link` 选择器的过时注释**
- 现状：补登记时注释写「当前渲染实例 0，visible=0」；实测展开所有 `details` / `.card-main` 后 `.var-link` **count=54 / visible=54**，min **60×27px**（fine 24px 下限达标；coarse 44px 待真机复核）。
- 把注释改成与实测一致的表述，选择器与判定逻辑不动。

**3. 重跑 audit 并做前后 fails 对照**
- 执行 `node check.js --audit`，记录：全量采样节点数、对比度 pass/fail、每条 fail 的 `tag / cls / text / color / opacity / fontSize / bg / contrast`、五档文档级溢出、targets 可见数与最小命中盒。
- 与当前 `audit-latest.json` 基线逐条 diff：当前 fail 为 2 条 `#b5654a` 棕字 on `#171b24`，**4.04:1**（`.vstrip-col.collect .vstrip-e` 10px；内联「▮ 收藏级老版」12px）。
- 预期：页脚 `#coverageNote` 进入采样，当前 `effOpacity=1`、`#828c9e` on `#0f1115`、11px、**5.57:1 达标**，不应进 fails。
- 若全量后冒出**新的 fail 节点**：逐条登记进路线图 M-1 证据清单（选择器 / 文本 / 字号 / 前景 / 底色 / 对比度），标注「未修复，待 M-1 批统一处理」；**本批不改色、不去透明、不动样式**。

**4. 路线图 / 未决事项同步（只改 `UI评审_98分/` 下文档）**
- **M-11 残留缺口 1（采样上限）**：标记已闭环（全量采样，附本次采样节点数）；索引位置以本次实测为准（旧记录 4477，复测若为 4478 一并订正）。
- 保留其余未闭环残留：CSS token 静态盘点脚本未固化（M-5 依赖）；`.var-link` coarse 44px 待真机复核。
- **M-1 证据**：按新 fails 清单更新；旧 12-12 快照结论保留为历史记录，不覆盖。
- `audit-latest.json` 重生成后，在交付说明里写清 diff 是「采样数变化 + fails 增减」，口径（合成公式 / 阈值）未变。
- 旧 `audit-data.json`、`overflow-detail.json`、`overflow-2026-12-14.json` 保留不动。

## 三、纪律与边界

1. 不改 `data.js`、`champagne-price-compare.html`；不改 `_validate.js`、`verify_dom.py`、`check_sop.py`、`check.js`；不改 audit 阈值与合成公式。
2. 不执行 M-1～M-10 任何 UI 修复；不引新 npm/pip 依赖；不写 CI；不建远端仓库。
3. `audit-latest.json` 是可再生产物：不得手工编造其中数字；重跑后的刷新差异如实说明。
4. 任务 A、任务 B 分两个提交；不夹带无关文件。
5. 若全量采样后出现大量 fail 或 audit 脚本异常，不要自行放宽阈值或回退截断，在交付说明里标红报告。

## 四、验收口径（交付附可复现证据）

1. `node check.js --quick` 7/7 退出码 0；`python _batch1/check_sop.py` 10/10 退出码 0；`node check.js`（不带 `--audit`）失败 0、退出码 0、告警 2 条（1080 / 1280 存量溢出）。
2. `node check.js --audit` 跑通并写出 `audit-latest.json`；采样节点数与本次实测一致（基线 4483，以实跑为准）；附 fails 前后对照清单；退出码 1 仅由已登记/新登记的对比度失败导致。
3. `audit_a11y.js` 的 diff 仅包含：移除采样截断行、订正 `.var-link` 注释；阈值、合成公式、其余选择器不变。
4. `data.js`、HTML、`_validate.js`、`verify_dom.py`、`check_sop.py`、`check.js` 与 HEAD 逐字节一致（`git hash-object` 比对）；三份历史实测 json 未被覆盖。
5. `git status` 干净（本批交接词按约定留待下批归位，如实列出）；列出两个提交 hash 与逐文件差异；新 fail 证据逐条附实测值。

## 五、开工步骤

1. 先读：`audit/audit_a11y.js` 全文、`audit/audit-latest.json` 当前 fails/targets、路线图 M-1 / M-11 与 §5 未决事项。
2. 向用户复述：任务 A 归位；任务 B 只做采样覆盖、注释订正、文档同步，不碰页面与阈值的边界；等确认。
3. 按 A → B 顺序执行；每步跑对应验证；最后出交付说明、采样数、fails 前后对照与提交 hash，等验收。
