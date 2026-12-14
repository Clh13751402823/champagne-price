# AGENTS.md · 香槟比价站项目规则

> 给接手这个项目的 AI / 开发者看。**规则不是建议，是硬约束。**
> 违反的代价在文末"翻车档案"里，都是真实发生的。

---

## 项目速览

| 项 | 值 |
|---|---|
| 目录 | `E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站` |
| 技术栈 | 纯静态：单 HTML（内联 CSS/JS 130KB）+ `data.js`（86 卡数据）+ `history.js` |
| 线上 | https://merry-elf-8b906b.netlify.app （Netlify 手动拖 zip 部署）|
| 本地预览 | `python -m http.server 8899` → `http://127.0.0.1:8899/champagne-price-compare.html` |
| 数据源 | 9 个香港 Shopify 站 + 京东 + 淘宝 + 有赞 + 拼多多 |
| 每日采集 | `_batch1/daily.py`（约 2 分钟）|

### 必跑命令

```bash
node _validate.js                      # 数据结构校验（期望 OK 86 items）
node check.js                          # 渲染/交互全量校验（期望 22 项通过 / 0 失败）
python _batch1/check_sop.py            # SOP 文档一致性（期望 10/10）
python _batch1/verify_dom.py           # DOM 断言（需 8899 服务，期望 11/11）
python _batch1/test_price_pick.py      # 比价逻辑（期望 9/9）
```

---

## 铁律 1 · 结构化源码禁止字符串正则改

### 规则

改 `data.js`（或任何 JS 对象字面量）时，**禁止**用 `re.sub` / `str.replace` 去改缩进、逗号、括号。

**必须**选以下之一：

| 方案 | 做法 |
|---|---|
| **A. AST**（首选） | `node -e` + `acorn`/`esprima` 解析 → 改 AST → `escodegen` 输出 |
| **B. JSON 往返** | `JSON.parse` → 改对象 → `JSON.stringify(obj, null, 1)` 覆盖写回 |
| **C. 独立映射文件** | 另建 `dosage_map.js`，页面渲染时合并，**完全不碰 data.js** |

### 判定信号（出现任一条 → 立刻停，换方案）

- 你在**猜缩进是 1 个还是 2 个空格**
- 你在**猜插入点后面有没有逗号**
- 你在写 `s[:j+1] + ",\n  xxx," + s[j+1:]` 这种拼接
- 你为了"修一个语法错"改了第 2 次

### 失败 2 次就换架构，不要试第 3 次

> 依据：`superpowers-systematic-debugging` Phase 4 step 5
> **"3+ 次修复失败 = 架构问题，STOP，不要修第 4 次"**

**判断"是不是架构问题"的标准**：
每次修复都在**不同地方**暴露新问题（这次是缩进、下次是逗号、再下次是 holes）→ **架构问题，不是 bug**。

---

## 铁律 2 · 没跑 check.js 不许说"全绿"

### 规则

声称"通过 / 全绿 / 完成"之前，**本轮必须跑过对应命令并看到期望输出**。

| 你改了什么 | 必须跑 | 期望看到 |
|---|---|---|
| `data.js` | `node _validate.js` **+** `node check.js` | `OK 86 items` **和** `22 项通过 / 0 失败` |
| `champagne-price-compare.html` | `node check.js` | `22 项通过 / 0 失败` |
| SOP 文档 | `python _batch1/check_sop.py` | `10/10` |
| 渲染 / DOM | `python _batch1/verify_dom.py` | `11/11` |

### 禁止行为

- ❌ 用 `_validate.js` 的结果冒充 `check.js` 的证据
  （`_validate` 只查数据结构，**不查渲染**；数据合法 ≠ 页面能渲染）
- ❌ 引用"上一轮跑过"的结果
- ❌ 说"应该通过 / 看起来没问题 / 大概率 OK"
- ❌ 在 check.js 报失败时，只说"结构校验通过"

### 措辞要求

```
✅ 跑 check.js → 看到 22 项通过 / 0 失败 → "通过"
❌ 只跑了 _validate → "全绿"
❌ 没跑 → "应该没问题"
```

> 依据：`superpowers-verification-before-completion`
> **"没在本轮跑过验证命令，就不能声称通过"**

---

## 附则 · 其他约束（原有）

- `dosage: null` = 未知；`dosage: 0` = 确实是零补糖（Dosage Zéro）。**不要混用。**
- 价格口径：香港价不含跨境运费与代购成本，整箱折算价必须标 `spec: "整箱折算"`，不得混入单瓶价。
- 新增卡必须进 `EDIT_LOG`，否则 `_validate.js` 报错。
- 页面文案禁止出现"内地便宜 XX%"这类未含口径的结论（见 `diffHTML` 的价格可信度闸门）。
- 评分（RP/WS/AG/BH）与除渣日期**无可抓源**，不要浪费时间重试（详见 `_batch1/开工前准备指南_dosage评分除渣.md`）。

---

## 翻车档案（真实发生，别重复）

### 案例 1 · 2026-12-14 · dosageLevel 注入改了 4 次

| 次 | 报错 | 处理 | 该怎么做 |
|---|---|---|---|
| 1 | heredoc 吃掉 `\` | 换写法 | 本该用 AST |
| 2 | `[^\]]` 正则括号不平衡 | 换写法 | 本该用 AST |
| 3 | 缩进是 1 个空格不是 2 个 | 换写法 | 本该用 AST |
| 4 | `],` 后多插逗号 → `,,` | 换写法 | 本该用 AST |

**代价**：4 轮 × 每轮 1-2 分钟 = 6 分钟，加上 86 处 `,,` 修复。
**本可避免**：第 2 次失败就该停 → 换 `JSON.parse/stringify` 或独立映射文件。

### 案例 2 · 2026-12-14 · 谎报"全绿"

Egly 加卡后声称"五项全绿 + SOP 10/10"，实际：

```
✗ DOM 卡片 = 数据条数 — 实际 86 / 数据 87
✗ 控制台无错误 — Cannot read properties of undefined (reading 'id')
```

**根因**：只跑了 `_validate.js`（数据），没跑 `check.js`（渲染）。
**教训**：数据合法 ≠ 页面能渲染。**验证对象必须匹配改动范围。**

### 案例 3 · 同一次 · 修 A 坏 B

补逗号 → 引入 `,,` → 修 `,,` → 又发现数组 holes（`[a, , b]`）。

**这是"每次修复在不同地方暴露新问题"的典型信号 = 架构错误。**
最终解法不是继续修，而是**回滚 + 换插入逻辑**。

---

## 提交前 checklist（照抄执行）

```
[ ] 改了 data.js → node _validate.js 通过
[ ] 改了 data.js 或 HTML → node check.js 22/0
[ ] 改了 SOP → check_sop.py 10/10
[ ] 改了渲染 → verify_dom.py 11/11（需 8899 服务）
[ ] 新卡进 EDIT_LOG
[ ] 卡片图片数 = 卡片数
[ ] 重打包 champagne-site.zip
[ ] git commit（pre-commit 会自动跑 check_sop + check.js --quick）
```

---

## 部署

```
1. 打包：生成 champagne-site.zip（8 个根文件 + images/*.webp|png|svg）
2. Netlify → https://app.netlify.com/projects/merry-elf-8b906b/manage
3. 拖 zip → 弹窗选 "Rename and deploy" → "Publish new version"
4. 验证：curl 首页/robots/sitemap/data.js/图片 全部 200
```

---

*最后更新：2026-12-14 · 由 superpowers 复盘沉淀*
