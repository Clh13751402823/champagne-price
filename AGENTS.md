# AGENTS.md · 香槟比价站项目规则

> **规则已尽量变成代码。** 每条可判定的规则都有执行器（见下表），本文只保留机器判不了的部分：
> 判断力、架构直觉、外部平台操作。改规则前先改 `_batch1/agent_rules.json`，再改正文。

## 项目速览

| 项 | 值 |
|---|---|
| 目录 | `E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站` |
| 技术栈 | 纯静态：单 HTML（内联 CSS/JS，3050 行）+ `data.js`（118 卡）+ `history.js` |
| 线上 | https://merry-elf-8b906b.netlify.app （Netlify 手动拖 zip） |
| 本地预览 | `python -m http.server 8899` → `http://127.0.0.1:8899/champagne-price-compare.html` |
| 每日采集 | `_batch1/daily.py`（约 4–6 分钟 / 约 290 条；区间见 `SOP_采集.md` §五） |

## 规则 → 执行器

| 规则 | 执行器 | 备注 |
|---|---|---|
| 新卡必须进 `EDIT_LOG` | `node _validate.js` → `OK 118 items` | 报「新增 id 未进 EDIT_LOG」 |
| `status` 枚举合法，且非 ok 只允许出现在无主价的卡上 | 同上 → 报「status 枚举」 | 有价即 `ok`，徽章直接读它 |
| 用户可见备注不得夹带内部标记 / 运维指令 | 同上 → 报「含内部标记」 | 扫 `notes` / `cn.note` / `hk.note` / `mo.note` + 明细 `cn_offers[].note` / `hk_offers[].note` / `mo_offers[].note`；拦 `【待补采`、`gap_hunt`、`_batch1/`、`EDIT_LOG`、`hk_offers`、`cn_offers`、`python ` |
| 数据口径（同源/同规格/可下单/真零售） | `node _batch1/audit_price_source.js` | E1/E3 退出码 1 |
| 整箱价必须折算成单瓶口径 | `python _batch1/check_agents.py` → L6 | 整箱 offer 的 note 必须含「折」或「/瓶」 |
| `dosageLevel` 必须 100% 覆盖 | 同上 → L5 | 空串也算缺 |
| 外链必须带 `rel="noopener"` | 同上 → L1 | |
| HTML 拼接的裸数据属性必须过 `esc()` | 同上 → L2 | |
| 圆角只用 4 档 CSS 变量 | 同上 → L3 | 6/10/14/999px |
| 不得新增硬编码色值 | 同上 → L4 | 基线 24 种，只减不增 |
| 不得改动 `_archive/` `*.bak` | 同上 → L8 | |
| 单文件不得超过 2500 行 | 同上 → L9 | WARN 不阻塞（当前 app.js 2201 行） |
| 中文断行保护存在 | 同上 → L10 | `keep-all` 或 `<wbr>` |
| 每张卡必须有 `styleTags` | 同上 → L11 | 空数组也算缺（筛选器会静默失效） |
| 条带阈值文档必须等于代码常量 | 同上 → L12 | ≥3 版 / 收藏级 ×1.6 / 柱高 30-86% |
| 部署前 9 项资产与 meta 齐全 | 同上 → L13 | SEO/OG/Twitter/preload/robots/sitemap/_headers/canonical/免责 |
| 功能地图必须四问齐全 | 同上 → L14 | `docs/features/*.md` 缺 H2 会报；改 UI 先读对应那份 |
| 结构化源码禁止用正则改缩进/逗号/括号 | 同上 → L15 | 只查会写回 data.js 的脚本；改标量值（p:/date:）允许 |
| 「谁更便宜」结论必须带口径声明 | 同上 → L16 | 未含运费 / 不生成 / 仅供横向参考 |
| 占位图卡有主价必须带报价溯源 | 同上 → L17 | 否则污染「有价」基线 |
| 低填充字段（<5%）被前端消费必须有守卫 | 同上 → L18 | 否则渲染出空白 |
| 文档数字与真值一致 | `python _batch1/check_sop.py` → 25/25 | 扫 7 份文档 + 自动化调度对账 + 耗时/条数区间 + 命令前缀 / 核对日期 / §8.17 快照 / 待补采台账 / §八 类型列 |
| 文档规则表必须与注册表一致 | `python _batch1/meditate.py` | M1-M5 五项对账；M3 注释矛盾为人工确认项 |
| 「跑过验证才能说通过」 | `_batch1/git-hooks/commit-msg` | 提交信息必须含 `验证:` 行 |
| 全量回归 | `node check_all.js` → 17 步全过 | 含浏览器段 |

> 以上执行器自身有变异测试：`python _batch1/test_agent_rules.py`。
> 它逐条注入违规，验证「这条规则真的会被抓住」——而不是文档里写着。

## 铁律 1 · 结构化源码禁止字符串正则改（不可自动化，必须读）

改 `data.js`（或任何 JS 对象字面量）时，**禁止**用 `re.sub` / `str.replace` 改缩进、逗号、括号。
必须选：**A. AST**（acorn/esprima + escodegen）、**B. JSON 往返**（`JSON.parse` → 改 → `JSON.stringify(obj,null,1)`）、
**C. 独立映射文件**（另建一个映射表，渲染时合并，完全不碰 `data.js`）。

**出现任一条立刻停，换方案**：你在猜缩进是 1 还是 2 个空格 / 在猜插入点后面有没有逗号 /
在写 `s[:j+1] + ",\n  xxx," + s[j+1:]` / 为修一个语法错改了第 2 次。

> 为什么这条只能靠文字：改完的 `data.js` 看不出是用正则还是 AST 写的，产物无法反推过程。

**失败 2 次就换架构，不要试第 3 次。** 判据：每次修复都在**不同地方**暴露新问题（这次缩进、下次逗号、再下次 holes）= 架构问题，不是 bug。

## 铁律 2 · 没跑验证不许说「全绿」（已由钩子强制）

声称「通过 / 全绿 / 完成」前，本轮必须跑过对应命令并看到期望输出。
`_batch1/git-hooks/commit-msg` 要求提交信息含 `验证: <命令>` 行，且点名一个真跑过的命令。

- ❌ 用 `_validate.js` 的结果冒充 `check.js` 的证据（数据结构合法 ≠ 页面能渲染）
- ❌ 引用「上一轮跑过」的结果、说「应该通过 / 大概率 OK」

## 翻车档案（都是真事，别再犯）

1. **2026-12-14 · dosageLevel 注入改了 4 次**：heredoc 吃 `\` → 正则括号不平衡 → 缩进猜错 → `,,` 多逗号。
   4 轮 6 分钟 + 86 处修复。第 2 次失败就该换 JSON 往返。
2. **2026-12-14 · 谎报「五项全绿」**：只跑 `_validate`（数据）没跑 `check.js`（渲染），
   实际 DOM 卡数 86 ≠ 数据 87、控制台报 `Cannot read properties of undefined`。
   教训：**验证对象必须匹配改动范围。**
3. **同一次 · 修 A 坏 B**：补逗号 → `,,` → 修 `,,` → 数组 holes。典型「每次修复在不同地方暴露新问题」= 架构错，解法是回滚换插入逻辑。

## 附则

- 页面文案禁止出现未含口径的「内地便宜 XX%」结论（`diffHTML` 有价格可信度闸门，但管不了文案）。
- 评分与除渣日期**无可抓源**，不要反复重试（详见 `_batch1/开工前准备指南_dosage评分除渣.md`）。
- `dosage: null` / `dosage: 0` 的区分已随字段废弃，勿再新增 `dosage` 字段（`check_agents.py` L7 会报）。

## 部署

```
1. 打包：`"$SYS" _batch1/pack_site.py` → 生成 `champagne-site.zip`
   （9 个根文件 + `assets/app.js` + 被引用的 59 张图片；缺文件直接 exit 1，未引用图片不进包）
   ⚠ 漏了 assets/app.js 线上会白屏（HTML 只剩骨架，逻辑全在 app.js）
2. https://app.netlify.com/projects/merry-elf-8b906b/manage
3. 拖 zip → "Rename and deploy" → "Publish new version"
4. 验证：curl 首页/robots/sitemap/data.js/图片 全部 200
```

---

*2026-12-23 重构：可判定规则下沉到 `_batch1/check_agents.py`，本文从 167 行压到约 80 行。*
