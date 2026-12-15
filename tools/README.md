# tools/ · 通用工具（含香槟项目特别说明）

> ## ⚠️ 香槟项目里有两套 rules，别混用
>
> | 位置 | 用途 | 谁在读 |
> |---|---|---|
> | **`_batch1/rules.json`** | **香槟真实口径**（750ml / 价差 3% / available）| `_batch1/rules.js` `_batch1/rules.py` → 被 `test_tools.js` `audit_price_gap.js` `diag_history.js` 引用 |
> | `tools/rules.template.json` | **模板**（通用值，仅供新项目参考）| `tools/rules.js` `tools/rules.py` → 只被 `tools/test_rules.js` 用 |
>
> **两套各自通过测试，但口径不同。**
> 改香槟口径 → 只改 `_batch1/rules.json`，**不要动 `tools/rules.template.json`**。
> **想让 tools/ 读香槟口径 —— 不行，结构不兼容**：
> `_batch1/rules.json` 是 `{"spec":{"priceTolPct":3}}`，tools 版期望 `{"tolerance":{"pricePct":3}}`。
> 实测 `RULES_FILE=_batch1/rules.json node tools/test_rules.js` → `Cannot read properties of undefined (reading 'pricePct')`。
> `RULES_FILE` 只适用于**同结构**的口径文件。
>
> **为什么没合并**：`_batch1/rules.js` 导出的是 `isSingleBottle750` / `priceOk` / `dateIso` / `selfCheck`，
> 而 `tools/rules.js` 导出 `isSingleUnit` / `priceOk` / `hasRisk` / `isoToDateOrdinal` / `selfCheck` ——
> **接口不同**。直接替换会打断 `test_tools.js`（它断言 `_batch1` 那对）、`audit_price_gap.js`、`diag_history.js`。
> 保留两套比强行合并安全。

---

> 来源：`E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\_batch1\`
> 搬运日：2026-12-15
> 只搬了**不依赖业务数据**的 3 个；业务专用的（采集/回写/SOP 校验）没搬，见文末。

---

## 0. `check_all.sh` · 一条命令跑完（先看这个）

```bash
# 在项目目录里跑，测该项目根的 index.html
cd /path/to/your/project
sh /path/to/tools/check_all.sh

# 指定页面 / 宽度
sh tools/check_all.sh my.html 1280
```

**跑三件事**：

| 步骤 | 检查 | 失败意味着 |
|---|---|---|
| 1/3 | `rules.js` 与 `rules.py` 结论一致 | 两语言口径有分歧 |
| 2/3 | CLS（**连测 3 次取多数**）| 首屏会跳 |
| 3/3 | 四档溢出 390/720/1080/1280 | 有元素超出边界 |

**实测输出**（香槟站，真实数据）：

```
环境
  ✓ node v22.23.4
  ✓ playwright

1/3 口径一致性（rules.js vs rules.py）
  ✓ 两语言结论一致（7 项）

2/3 首屏性能（champagne-price-compare.html @ 1280px）
    CLS 三次：0.641 0.641 0.641 → 取多数 0.641
  ✗ CLS 0.641 > 0.1（阈值 0.1）

3/3 四档溢出（390/720/1080/1280）
  ✓ 四档无溢出

汇总
  ✗ 1 项失败（跳过 0 项）
```

> 那次 CLS 失败是**真实结果**（该站确实 0.641），不是脚本 bug。

**设计要点**：
- **不 `cd`** —— 保持调用者所在目录，所以能在任意项目里跑（`perf_audit.js` 用 `process.cwd()` 当项目根）
- **playwright 缺失自动跳过**性能/溢出两项，不中断
- **退出码 0/1** 可直接接 CI

---

## 装依赖（只需一次）

这 3 个工具都依赖 `playwright`。两种方式选一种：

```bash
# 方式 A：在当前 workspace 装（首次约 2-3 分钟，Chromium 会复用已缓存）
npm init -y && npm i playwright

# 方式 B：复用香槟项目已有的（零安装，但依赖那个目录在）
export NODE_PATH="E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站/node_modules"
```

验证：`node -e "require('playwright');console.log('OK')"`

---

## 1. `perf_audit.js` · 首屏性能体检

**测什么**：FCP / LCP / CLS / DCL / LOAD + 资源数 + 传输体积 + 最慢资源 TOP5
**原理**：内置静态服务器（因为 `file://` 下 Chrome **不记 resource timing**，实测会得到 0 个资源）+ PerformanceObserver

```bash
# 用法：node tools/perf_audit.js [宽度] [页面名]
node tools/perf_audit.js 1280 index.html
node tools/perf_audit.js 390 index.html      # 移动端

# 或指定目录
ROOT_DIR=/path/to/project PAGE=index.html node tools/perf_audit.js 1280
```

**输出示例**：

```
首屏性能 @ 1280px（本地 http，无网络延迟）

  FCP  首次内容绘制     156 ms   ✓ 好   （Google: 好 ≤1.8s）
  LCP  最大内容绘制     156 ms   ✓ 好   （Google: 好 ≤2.5s）
  CLS  布局偏移       0.641      ✗ 差   （Google: 好 ≤0.1）
  DCL  DOM 就绪         327 ms
  LOAD 全部加载         332 ms

  资源 14 个 / 其中图片 11 张 / 传输 314 KB
  最慢资源 TOP5：
       13ms      7KB  lanson-black-label.webp
```

### ⚠️ 测 CLS 必须连测 3 次

同一版本实测出现过 **3 次 0.642、1 次 0.001**（那次 FCP 慢了 148ms，时序错位让 render 恰好在偏移统计前完成）。

**单次结果不可信，取多数。**

---

## 2. `diag_overflow.js` · 元素级溢出定位

**测什么**：四个断点（390/720/1080/1280）下哪个元素超出右边界、超了多少 px、它的文本是什么

```bash
# 用法：node tools/diag_overflow.js [单个宽度]
node tools/diag_overflow.js              # 跑四档
node tools/diag_overflow.js 1280         # 只跑 1280

# 页面不在项目根时，PAGE 传相对路径
PAGE=tools/_selftest.html node tools/diag_overflow.js 1280
```

**实测输出**（`tools/_selftest.html`，故意放了个 1400px 的 div）：

```
【1280px】溢出 1 张
  undefined  超 170px（clientWidth 1262）
     ↳ div.wide  w=1416  超出右边界 169px  "这个 div 故意 1400px 宽"

❌ 合计 1 张溢出
```

**为什么要有它**：`document.body.scrollWidth > clientWidth` 只能告诉你"溢出了"，不能告诉你是谁。这个会打印：

```
1280px  溢出 8 处
  .card > .prices > .prow.primary > .amt   超出 12px   "HK$8,420"
  ...
```

---

## 3. `pw.js` · Playwright 薄封装（27 行）

**干什么**：`openPage(url, {waitMs})` → `{page, ev, close, errors, resize}`

**关键点**：`errors` 数组**同时抓 `console.error` 和 `pageerror`（未捕获异常）**。

> 这条价值极高：`check.js --quick` 只查语法，抓不到运行时错误。
> 实测一次 `const` 暂时性死区（TDZ）导致 `SRC_TXT is not defined`，页面卡片数变 0，
> 但语法检查完全通过 —— 只有 `pw.js` 的 `errors` 抓到了。

**用法**：

```js
const { openPage, shutdown } = require("./pw.js");
const { page, ev, errors, close } = await openPage("http://127.0.0.1:8899/index.html");
const n = await ev(() => document.querySelectorAll(".card").length);
if (errors.length) console.log("运行时错误：", errors);
await close(); await shutdown();
```

---

## 4. `rules` 口径框架 · 双语言单一事实源（新项目起手用）

**解决的问题**：多个脚本各写各的判断，分歧没人发现。香槟项目因此出过三次事故。

### 文件

| 文件 | 作用 |
|---|---|
| `rules.template.json` | 口径模板（规格 / 容差 / 硬条件 / 正则 / 禁止来源 / 日期基准）|
| `rules.js` | Node 薄封装：`isSingleUnit` `priceOk` `hasRisk` `isoToDateOrdinal` `selfCheck` |
| `rules.py` | Python 薄封装，函数一一对应（snake_case）|
| `test_rules.js` | **断言两语言对同一批用例结论完全一致** |

### 起手方式

```bash
# 1. 复制模板为实际口径文件（改内容，不改结构）
cp tools/rules.template.json tools/rules.json

# 2. 改 rules.json 里的业务值（单位/容差/正则/禁止来源）
#    rules.js / rules.py 会自动优先读 rules.json，没有则回退模板

# 3. 跑一致性测试
PY=python node tools/test_rules.js
```

### 接口速查

```js
const R = require("./rules.js");

R.isSingleUnit("某酒 750ml")      // true   accept 命中且 reject 未命中
R.isSingleUnit("某酒 1.5L")       // false  reject 命中
R.priceOk(102, 100)               // [true, 2]    价差 2% ≤ 容差 3%
R.priceOk(110, 100)               // [false, 10]
R.hasRisk("整箱折算")              // true   不该给"谁更便宜"的结论
R.hasRisk("首付款 ¥326")           // false  正常预售，不算风险
R.isoToDateOrdinal("2026-12-12")  // 739962
R.selfCheck()                     // {ok, errors, file}
```

### 它抓到的第一个真 bug（保留作警示）

首版 `rules.js` 写的是 `const EPOCH = Date.UTC(1, 0, 1)` —— **JS 会把 year<100 当成 19xx**，算出 46002 天，
而 Python 算出 739962，**差 694000 天**。`test_rules.js` 一跑就暴露了。

正确写法：

```js
const EPOCH = (() => { const d = new Date(0); d.setUTCFullYear(1, 0, 1); d.setUTCHours(0,0,0,0); return d.getTime(); })();
```

> **这就是"单一事实源 + 双语言断言"的价值：分歧不会靠人眼发现，脚本一跑就现形。**

---

## 没搬的（以及为什么）

| 工具 | 为什么没搬 |
|---|---|
| `baseline.js` | 用 `vm` 解析 `data.js` 的对象结构，**绑死香槟的 D 数组 schema** |
| `check_all.js` | 编排的是香槟的 9 个步骤，搬来没有对应项 |
| `check.js` | 断言全是香槟的（86 卡 / 分组 A18B41C20D7 / 映射 27 条）|
| `audit_price_gap.js` | 识别"首付款/疑似异常/大瓶"等**香槟特有标记词** |
| `daily.py` / `scrap_collect.py` / `apply_prices.py` | 采集与回写，绑死 9 个香港 Shopify 站 |
| `check_sop.py` / `verify_dom.py` | 校验香槟 SOP 与 11 条 DOM 断言 |
| `rules.json` + `rules.py` / `rules.js` | **已抽象成模板搬过来**（见第 4 节）；香槟原版绑死 750ml / 价差 3% |

**要借鉴 `rules.json` 的思路**：把"什么算同款"这类判断收敛成**单一 JSON**，Python 和 Node 各写薄封装读同一份，再用 `test_tools` 断言两语言结论一致。香槟项目靠这个堵住了三次口径事故。

---

## 一句话

**这三个工具的共同点：不关心你的数据是什么，只关心"页面渲染得对不对、快不快、有没有溢出"。**
