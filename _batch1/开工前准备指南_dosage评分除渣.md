# 开工前准备指南 · dosage / 评分 / 除渣

> 写于 2026-12-14 14:40 · 给"下一个动手的我"看
> **状态：只做了可行性调研，data.js 一个字没改**

---

## 一、先看结论（省你 2 小时白工）

| 字段 | 可抓率 | 结论 |
|---|---|---|
| **dosage（补糖 g/L）** | **精确值 ~25%**；**等级（Brut/Extra Brut/Nature）34%** | ⚠️ 只能做"等级"层，精确 g/L 大面积空 |
| **评分（RP/WS/AG/BH）** | **0%** | ❌ 无可抓源，**必须放弃自动抓取** |
| **除渣日期** | **0%** | ❌ 无可抓源，**必须放弃自动抓取** |

**一句话**：三样里只有 dosage 能半自动，评分和除渣**抓不到**。
**如果硬做，结果是 86 款里评分 0 条、除渣 0 条、dosage 20 条 —— 字段大面积空白，比不填更显不专业。**

---

## 二、实测证据（别重跑）

### dosage 抓取测试

| 页面 | `dosage` | `\d+g/L` |
|---|---|---|
| lyndhurst · Egly Premices | 0 | **1（`minimal 1g/L dosage`）** |
| lyndhurst · Egly Crayères | 0 | 0 |
| thevintageclub · Bisseuil | 0 | 0 |
| ginsbergchan · Crayères | 0 | 0 |

**命中率 1/4 = 25%**。唯一命中的是在**商品描述正文**里，格式 `minimal 1g/L dosage`。

### 除渣测试（4 个页面）

`disgorge` / `degorgement` / `disgorged in 20xx` **全部 0 命中**。

### 评分源测试

| 源 | 结果 |
|---|---|
| Wine-Searcher | **403 反爬** |
| Vivino API | 连接失败（本地代理不通） |
| CellarTracker | **405** |
| Vinous | 200，但评分靠 JS 渲染，HTML 里无数字 |
| Decanter | 200，同上 |
| 酒商商品页 | 抓到"94"全是 **ID/时间戳/SVG path 噪音**，非评分 |

### dosage 等级推导（只看酒名 + styleTags）

```
Dosage Zéro / Nature :  2
Extra Brut          : 11
Brut                : 16
推不出               : 57   ← Krug Clos du Mesnil、Dom Pérignon、Salon 全在这
覆盖率              : 34%
```

**推不出的原因**：这些款的酒名里本来就没有 Brut/Extra Brut 字样（Krug、DP、Salon 的官方名不含）。

---

## 三、三条路线（选一条再动手）

### 路线 A：硬抓精确值 ❌ 不推荐

- dosage：25% 覆盖
- 评分：0
- 除渣：0
- **代价**：写 3 个抓取器、跑 86×N 个请求、结果 75% 是空
- **风险**：空白字段比不填更伤专业感

### 路线 B：分层做（推荐）✅

| 层 | 内容 | 覆盖率 | 来源 |
|---|---|---|---|
| **L1 等级**（必做） | `dosageLevel: "Brut" \| "Extra Brut" \| "Dosage Zéro" \| "Demi-Sec" \| ""` | 34% 自动 + 人工补到 80%+ | 酒名 + styleTags 推导 |
| **L2 精确值**（可选） | `dosage: 1`（g/L） | 25% | lyndhurst 等站描述正则 |
| **L3 评分**（放弃） | — | 0% | — |
| **L4 除渣**（放弃） | — | 0% | — |

**替代方案**：评分和除渣不做，改做 **`aging`（适饮期）+ `village`（村庄）** —— 这两个能从酒名/酒庄公开信息推，覆盖率能到 70%+，爱好者同样关心。

### 路线 C：纯人工 ❌ 不可行

86 款 × 3 字段 = 258 个手工值，不现实。

---

## 四、推荐：路线 B（分 3 阶段）

### 阶段 1 · dosage 等级（1 小时，零抓取）

**目标**：86 款都有 `dosageLevel`

**步骤**：
1. 写推导函数，从 `cuvee_en + cuvee_cn + special + styleTags` 匹配
2. 先跑自动，得到 29 款
3. 剩下 57 款按"酒庄默认风格"人工补：
   - Krug 全线 → **Brut**（Krug 只用 Brut）
   - Dom Pérignon 全线 → **Brut**
   - Salon → **Brut**（Salon 只用 Brut）
   - Egly-Ouriet → **Extra Brut**（Egly 全线低补糖）
   - Selosse → **Extra Brut / Dosage Zéro**（视批次）
   - Jacques Lassaigne → **Dosage Zéro**（天然派）
   - Larmandier-Bernier Latitude → **Extra Brut**
4. 补完目标 **≥80%**，剩下标 `""` 并在 note 说明

**验收**：`dosageLevel` 有值 ≥ 69 款（80%）

### 阶段 2 · 精确 g/L（30 分钟，可选）

**目标**：有 description 的页面抓 `\d+g/L`

**步骤**：
1. 复用 `_batch1` 的 curl_cffi 会话
2. 对 86 款逐个访问其 `hk.url` 的**商品页**（不是聚合页）
3. 正则：`(\d+(?:[.,]\d+)?)\s*g\s*/\s*l` + 上下文含 `dosage`
4. **只写入 `dosage` 字段，不覆盖 `dosageLevel`**

**验收**：命中 ≥ 20 款；每条写入 `dosageSrc`（url + 抓取时间）

### 阶段 3 · 替代字段（1.5 小时，可选）

不做评分/除渣，改做：
- `village`：从酒名推（Clos du Mesnil → Le Mesnil-sur-Oger；Clos d'Ambonnay → Ambonnay）
- `aging`：适饮期，从酒庄公开信息人工填

---

## 五、字段 Schema（改 data.js 前先确认）

```js
// 每张卡新增 3 个可选字段，全部允许空
dosageLevel: "",   // "Brut" | "Extra Brut" | "Dosage Zéro" | "Demi-Sec" | ""
dosage: null,      // 数字，单位 g/L；null = 未知（不要写 0，0 是 Dosage Zéro 的意思）
dosageSrc: "",     // 来源 url + 抓取日期，如 "https://lyndhurstwine.com/... · 2026-12-14"
```

**为什么 `dosage` 用 null 不用 0**：
- `0` 在香槟里是**有意义的**（Dosage Zéro = 0g/L）
- 用 `null` 表示"没查到"，用 `0` 表示"确实是零补糖"
- **混淆这两个是专业硬伤**

**渲染规则**：
- `dosageLevel` 有值 → 卡片显示 pill（如 `Extra Brut`）
- `dosage` 是数字 → 显示 `1 g/L`
- 两者都空 → **不显示**（不要显示"—"或"未知"，那是噪音）

---

## 六、风险与坑（必读）

| # | 坑 | 后果 | 防法 |
|---|---|---|---|
| 1 | **`dosage: 0` 被误当"未知"** | Dosage Zéro 款被当成没数据 | 用 `null` 区分；渲染时 `0` 也要显示 |
| 2 | **酒名推导把 Demi-Sec 误判成 Brut** | 风格标错 | 先匹配 `demi/sec/半干`，再匹配 `brut`（顺序不能反） |
| 3 | **整箱折算价混进 dosage 抓取** | 抓到的 g/L 可能是别的 SKU | 只抓 `spec` 含 "750ml 单支" 的页面 |
| 4 | **NV 款多批次，dosage 可能不同** | 同款两个值打架 | NV 款写 `dosage` 时在 note 加"当前批次" |
| 5 | **Wine-Searcher 403 硬试会被封 IP** | 影响 daily.py 采集 | **不要重试 WS**，403 就放弃 |
| 6 | **加了字段但没改渲染** | 数据有、页面不显示 | 改完 data.js 立刻改 `diffHTML` / 卡片渲染 |
| 7 | **`_validate.js` 可能不认新字段** | 校验报错 | 先跑 `node _validate.js` 确认不拦；拦了就改校验脚本 |

---

## 七、验收标准（做完自检）

```
[ ] dosageLevel 有值 ≥ 69 款（80%）
[ ] dosage 数字 ≥ 20 款，且每条有 dosageSrc
[ ] dosage === 0 的款能正确显示"0 g/L"而非空
[ ] 卡片渲染：有值显示 pill，无值不显示（不出现"—"或"未知"）
[ ] node _validate.js → OK 86 items
[ ] node check.js → 22 项通过 / 0 失败
[ ] check_sop.py → 10/10
[ ] 截图抽检 3 款（1 个 Extra Brut / 1 个 Dosage Zéro / 1 个空）
[ ] EDIT_LOG 加记录
[ ] SOP 加"dosage 字段"说明章节
```

---

## 八、时间估算（别低估）

| 阶段 | 估时 | 备注 |
|---|---|---|
| 阶段 1 dosage 等级 | 60 min | 含人工补 57 款（查酒庄官网） |
| 阶段 2 精确 g/L | 40 min | 含抓取 + 去重 + 核对 |
| 阶段 3 替代字段 | 90 min | village 推导 + aging 人工 |
| 渲染 + 校验 + 提交 | 40 min | |
| **合计** | **~4 小时** | 不含部署 |

**如果只做阶段 1（dosage 等级）**：约 1.5 小时，收益最高。

---

## 九、我建议你现在决定的三件事

1. **只做 dosage 等级？还是三样都试？**
   → 建议**只做等级**（阶段 1），2 小时内交付，且不产生空白字段

2. **评分/除渣放弃，还是改做 village/aging？**
   → 建议**改做 village**（能从酒名推，零抓取）

3. **`dosage: 0` 的语义按 `null` 还是 `0`？**
   → 必须按本文档：`null`=未知，`0`=零补糖

---

## 十、参考：本次调研用到的脚本

```bash
# 复用现有 curl_cffi 会话（_batch1 里已有）
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站/_batch1"
"C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"

# dosage 正则（只取正文，先剥 script/svg/style）
body = re.sub(r'<script[\s\S]*?</script>|<svg[\s\S]*?</svg>|<style[\s\S]*?</style>','',html)
body = re.sub(r'<[^>]+>',' ',body)
re.findall(r'dosage[^.]{0,40}?(\d+(?:[.,]\d+)?)\s*g', body, re.I)
```

---

**结论重申**：评分和除渣**抓不到**，别浪费时间。dosage 只做"等级"层，能交付 80% 覆盖且不留空白。
