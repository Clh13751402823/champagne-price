# Batch 2 简报 · 2A 试点（平台预售 D 组）

> 文件：`champagne-price-compare.html`（备份 `champagne-price-compare.batch2.bak.html`，221,119 bytes）
> 自检：`node _validate.js` → **OK 46 items**（D 组 5→7）｜语法：全部 script 通过
> diff：新增 2 条 D 条目 + 德而塔 5 条补 `urlType` + validate 升级 + diffHTML 修 ship/R

---

## 一、2A 新增条目表（2 条，D 组 5→7）

| id | group | platform | 酒款 | 年份/版次 | 价格 | mode | date | url | urlType | sourceType |
|---|---|---|---|---|---|---|---|---|---|---|
| pjf-charles-dufour-13 | D | 品酒坊 PJFWines | 夏尔·杜福 Bulles de Comptoir #13 | NV | ¥799 | full | 2026-12-11 | （微信端） | wechat | channel |
| pjf-bruno-paillard-2012 | D | 品酒坊 PJFWines | 布鲁诺·帕亚尔 Brut Millésimé | 2012 | ¥1,269 | full | 2026-12-11 | （微信端） | wechat | channel |

两条均 `mode:"full"`：`p=payNow`，`serviceFee/prepayment/balance=0`（关系校验通过）。

## 二、⚠️ URL 可核验性说明（重要）

- 品酒坊站点 `pjfwines.com` 实测为 **Admin 后台**（标题"PJF Wine Admin"），**非面向消费者的公开 web 商品页**；商品在微信端/需登录。
- 因此这两条的 `cn.url` 为空，改用 `urlType:"wechat"` + `sourceType:"channel"`，note 明确标注"品酒坊微信端，价格以平台页为准；非公开 web 商品页"。
- **价格 ¥799 / ¥1,269 来自你任务书给定值，我未能独立核验到公开 web 商品页**（WebSearch 仅命中 morenaturalwine/steltwines/xtrawine 等国外站，非品酒坊）。如你有实际商品页链接或截图，提供后我可补 `url` 并改 `sourceType:"product-page"`。
- 若你要求 D 组必须"公开 web 商品页可核验"，这两条应改为**留 E 区**（不建 D 卡）——请拍板。

## 三、未入库清单（第 3 条试点）

| 平台 | 酒款 | 原因 |
|---|---|---|
| 酒云网 Vinehoo | Barons de Rothschild Rosé 2013 | 价格保密 |
| 上酒中心 winex-hk | Thiénot 2010 / Henri Giraud | 需登录 |
| 挖酒网 / 大搜酒 / 寻酿 | — | B2B/配额，无公开零售价（留 E 区说明） |

按你"找不到就只做前两条"处理，**本批只建 2 条**，第 3 条无可公开价条目。

## 四、`_validate.js` 升级 + 输出

新增/加强规则：
- D 组 `platform/mode/payNow/currency` 必填；`mode` ∈ deposit/full/tax-opt
- `full`：`p===payNow` 且 `serviceFee/prepayment/balance===0`
- `deposit`：`p=serviceFee+balance`、`payNow=serviceFee+prepayment`、`prepayment≥0`
- `orderRefundable/prepaymentRefundable` 允许 boolean 或 null；null 必须有 `refundNote`
- `shipCostMin/Max` 为 null 必须有 `shipNote`；都为 number 时 `Min≤Max`
- `cn.date` 必填；`cn.url` 或 `cn.urlType` 至少一个
- 展示字段不得含块注释；id 不重复；group ∈ A/B/C/D

```
$ node _validate.js
OK 46 items
```

顺带修的问题：
- 德而塔 5 条原本 `cn.url` 为空且无 `urlType`，被新校验暴露 → 补 `urlType:"channel"`
- `diffHTML` D 分支 `ship`/`R` 改用 `typeof === "number"` 判断：pjf（shipCost null）不再显示"¥0–¥0"，改显示 `shipNote`"运费以平台页为准"；德而塔（shipCost 17/36）仍显示"顺丰运费约 ¥17–¥36"

## 五、浏览器回归

| 项 | 结果 |
|---|---|
| 页头 | "46款（含平台预售 7款）" 动态正确 |
| D 卡 badge | "预售 · 品酒坊 PJFWines"（platform 一致） |
| D 卡 diff | "预售 · 全款预付 · 品酒坊 PJFWines 全款预付 ¥799；运费以平台页为准；预售 7 天发货；不参与两地价差比较" |
| 搜索 品酒坊 | 命中 2 条（pjf-charles-dufour-13, pjf-bruno-paillard-2012） |
| 搜索 Charles Dufour / Bruno Paillard | 各命中 1 条 |
| 390×844 | 两张 pjf 卡无溢出（docSW=390） |
| 截图 | `shot_batch2a_pjf.png` |

## 六、diff 摘要 + 待你确认

- 新增：2 条 D 条目（品酒坊）
- 修改：德而塔 5 条补 `urlType:"channel"`；`diffHTML` ship/R 修 null 处理；`_validate.js` 升级
- 删除重复项：0
- **待你拍板**：
  1. 品酒坊 URL 为微信端（非公开 web 商品页），是否接受 `urlType:"wechat"` 建卡？还是改留 E 区？
  2. 确认 2A 后，是否继续 2B（D 组扩量 12–18，需更多有公开价的平台）？
- ~~Batch 2C（DP 多版本）/ 2D（Krug 多版本）未开始~~ → 见下方「七、2C/2D 进度」

---

## 七、2C/2D 进度（2A 确认后续做）

### 2C · DP 多版本 ✅ 完成
采集（ginsbergchan + VGC portfolio 6 页）：DP 标准年份单瓶 2009/2010/2011/2014/2016 **VGC 与 ginsbergchan 均无在售**（VGC 主打老年份/整箱，ginsbergchan 仅 P2 1999）。按"数据不够就少做"：
- `other_years` label 规范化为纯年份：**2018 / 2017（主价）/ 2015**（P1 信息移 note）
- P2/P3 从 `other_years` 迁到 `other_editions`（必修2遗留 + 2C 要求）：**P2·2008（HK$3,710 VGC CT96）/ P2·2006 / P2·2000 / P3（各年份）**
- 新增 **Murakami Edition 2015（HK$2,430 VGC）** 到 `other_editions`（村上隆联名版）
- P2 2008 / Murakami 2015 用 VGC portfolio 渠道页 + `urlType:"channel"`（非直达商品页）

### 2D · Krug 多版本 ◑ 采集完成，补齐待续
VGC 采集到 Krug：
- **Krug Collection 1995 HK$8,420**（1 bottle，CT94）→ 可补 Krug GC `other_editions`（Collection 版次）
- **Krug Clos du Mesnil 1989/1996/2002/2003**（HK$19,760/23,480/14,870/10,090）→ 属 `krug-clos-du-mesnil` 独立卡的年份，需并入该卡 variants（非 krug-vintage）
- **Krug Vintage 2011/2013、Rosé 26/27/28ème**：本次 VGC 扫描（page1-6）未明确捕获，需进一步确认 VGC page1-2 或其他渠道

→ **2D 补齐（Collection 1995 入库、Clos du Mesnil 老年份并入、Krug Vintage 2011/2013/Rosé 采集）待下一轮**。

### 2B · D 组扩量 ◑ 缺口
品酒坊为微信端、酒云网/上酒中心价格保密/需登录、挖酒网等 B2B 无公开价 → **有公开价的中国平台预售难再扩**，D 组维持 7 条，缺口列此。

### 未解决清单
1. 2D Krug 补齐（Collection 1995、Clos du Mesnil 老年份、Vintage 2011/2013/Rosé）
2. 数据层 `kind` 字段未逐个显式写入（渲染层 classify 已满足分组）
3. Selosse Initial 有独立卡，是否从 variants 删除待确认
4. 品酒坊 URL 为微信端（非公开 web 商品页），已按你确认用 `urlType:"wechat"` 建卡

---

## 八、第 0 步 · 2C 数据四问题修补（已执行，待验收）

备份：`champagne-price-compare.batch2b.bak.html`（225,508 B，动手前生成）。改动范围：仅 `dom-perignon-vintage` 的 variants/pending_variants + `_validate.js` + drow/row 渲染 + Batch1简报:82。未动其他卡。

### 前后对照（每个数字标来源）

| 项 | 修前 | 修后 | 来源 |
|---|---|---|---|
| DP 卡变体行数（渲染） | 8 | **4**（2018/2017主价/2015/P3） | CDP 实测 verify_step0.js rowCount=4 |
| other_editions 条数 | 5 | **1**（P3，note"P3 版次，未采集"） | node vm 读 variants |
| 跨版本参考最低 | HK$1,270（2015） | **HK$1,270（2015）· 约¥1,081**（未变） | CDP 实测 head 文本 |
| dom-perignon-p2 卡 | cn.p=0 / hk.p=0 | **cn.p=0 / hk.p=0**（未查到有货报价，未变） | node vm 读 |
| pending_variants 条数 | 7 | **9**（+P2·2008、+Murakami，均标"OWC6 口径待确认，暂不入库"） | node vm 读 |
| srcbadge 渲染 | 无 | "渠道页" ×2（2017/2015 的 channel 行） | CDP 实测 badges 数组 |

四问题处置：①P2 只在 pending 出现（卡+变体区不再重复）②dom-perignon-p2 卡与变体区不再矛盾（3,710 移出变体区进 pending）③pending 判据统一（Murakami 与 1,450/1,350 同标"口径待确认暂不入库"）④变体行加 srcbadge（user→待核验/channel→渠道页/platform→平台可核验/official→官方可核验；urlType==="product" 不显示）。

### ⚠️ validate 张力（需你拍板）

加严 urlType/sourceType 规则后，node _validate.js **不再是 OK**，暴露**其他卡 78 条** p>0 变体缺 urlType/sourceType（DP 两卡 0 报错，已合规）。分布（grep -cE 命令输出）：cristal 16 · GC 16 · selosse 16 · philipponnat 10 · salon 8 · cdm 4 · jacquesson 4 · dambonnay 2 = 78。

三选项（不擅自决定）：①第 0 步 validate 暂不 OK（DP 合规，78 条属其他卡，列待确认，后续段全量补）——最符合"别顺手改别的卡"+"不放宽规则" ②本段放行给其他卡 78 条补字段（超"只动 DP"，需放行） ③规则降 warning（放宽，违反"只加严"，不推荐）。**已拍板选项 2（补字段不补数据）并执行完毕**。45 个 p>0 变体按 URL 性质补 urlType/sourceType：商品详情页→product；price.com.hk/product.php→channel+platform；店铺首页/目录/portfolio→channel+channel。DP 2017/2015 的 price.com.hk 已按口径改 sourceType:"platform"（原误标 channel）。`node _validate.js` → **OK 46 items**（命令输出），78 条报错清零。srcbadge CSS 冲突已修（删我多加的 387 行 999px 规则，明细行用 195 行 11px/4px 方角）。45 行映射表见 `_batch1/映射表_45.md`。注：当前 45 行无 sourceType:"user"（均 product/channel/platform），故"4px 方角 11px 徽章"暂无实际行触发——CSS 已由 195 行保证，**该项未验证（无 user 行）**。

### 其他
- Batch1简报.md:82 已加"（已作废：按 Batch 2 任务书归 C 组 Batch 3）"；未动 回执_3拍板12核实.md（历史回执）。

---

# 九、接管轮：kind 显式化 + 2D Krug 补齐（2026-12-11，已验收）

> 备份：`champagne-price-compare.kind.bak.html`（kind 前，226,862 B）、`champagne-price-compare.batch2d.bak.html`（2D 前，228,139 B）
> 自检：`node _validate.js` → **OK 46 items**（新增 kind 护栏）｜CDP 控制台 0 错误｜46 卡/页头计数不变

## 9.1 接管独立复核（不采信转述，全部重测）
- `OK 46 items`；2 个 script 块 vm.Script 0 错误；`.srcbadge` 全文件仅 195 行一条 CSS（11px/4px/muted），999px 药丸规则确已删除。
- 45 个 p>0 变体与 `_batch1/映射表_45.md` 逐行一致（product 30 / channel+channel 8 / channel+platform 7，无 user 行）；15 个 channel 行完整 URL 全部支撑判定。
- CDP 实测（`_batch1/verify_takeover.js`）：DP 卡 4 行、跨版本最低 HK$1,270(2015)·约¥1,081、"平台可核验"×2；两类徽章计算样式均 11px/4px/rgb(152,161,176)；P2 卡无价；控制台 0 错误。

## 9.2 Phase 1 · 99 个 variant 显式 kind（渲染零变化）
- 规则逐字复制渲染层 `classify`（Base 20xx→base；P2/P3/除渣/礼盒/Vinothèque/Late Release/Collection/L.V./Édition→edition；四位年份→year；其余→cuvee）。
- `_batch1/apply_kind.js` 按 id+label+出现序锚定，**applied 99/99，miss/dup/leftover 全 0**；分布 year 54 / edition 24 / cuvee 17 / base 4，覆盖 other_years/other_editions/related/pending_variants 四数组。
- `_validate.js` 新增 kind 护栏：枚举校验 + 与 classify 同构校验（故意写错规则的负向测试可抓出 78 处不一致）。
- 零行为变更证据：相对 kind.bak **恰好 99 行变更、全部仅 kind 插入、行数不变**（`audit_kind_diff.js`）；CDP 备份/现文件 11 个变体块+页头文本逐项比对 **0 差异**（`verify_kind_regression.js`）。

## 9.3 Phase 2a · VGC 5 产品页三关核验（5/5 通过，`verify_vgc_2d.js/.json`）
| 酒款 | URL slug | 价格 HK$ | 库存 | 品相/容量 | 评分 | 三关 |
|---|---|---|---|---|---|---|
| Krug Collection 1995 | wines/809-krug-collection-1995 | 8,420 | 1 | Bottle/Normal | CT94 | ✅ |
| Krug CDM 1989 | wines/525-krug-clos-du-mesnil-1989 | 19,760 | 3 | Bottle/Normal | RP96 | ✅ |
| Krug CDM 1996 | wines/525-krug-clos-du-mesnil-1996 | 23,480 | 3 | Bottle/Normal | RP99 | ✅ |
| Krug CDM 2002 | wines/525-krug-clos-du-mesnil-2002 | 14,870 | 3 | Bottle/Normal | RP98 | ✅ |
| Krug CDM 2003 | wines/525-krug-clos-du-mesnil-2003 | 10,090 | 12 | Bottle/Normal | CT97 | ✅ |

三关 = Bottle 750ml（规格区无 Magnum/Jeroboam）+ Normal condition + 数量>0/ADD TO CART/非 SOLD OUT；页面价与采集值逐一相等。

## 9.4 Phase 2b · 写入（`apply_2d.js`，13 处编辑；逆向还原与备份逐字节相等 `audit_2d_reverse.js`）
- **krug-collection 卡**（拍板归独立卡）：status data_insufficient→ok；vhk=1995/product-page；hk.p=8,420 + VGC 直达产品页/date/spec/三关 note；hk_offers 顶部加 VGC 条目（原 YCS 疑似异常、Acker 1.5L 两条保留）；notes 改写。单年份不建 variants（避免触发"版本数据不足"单条提示）。
- **krug-clos-du-mesnil 卡**：1996/2002/2003 三个 p:0 占位行填价（23,480/14,870/10,090，均 urlType:"product"）；新增 **1989 HK$19,760** 行（other_years 10→11，有价 6/无 5）；notes 同步更正。主价 2008 HK$15,920 不动。
- CDP 验收（`verify_2d_render.js`）：CDM 11 行排序正确、跨版本最低自动更新为 **HK$10,090（2003）·约¥8,592**、6 个有价链接（4 个 VGC）；Collection 卡 HK 列显示 HK$8,420；两卡 390px 零溢出（`shot_2d_cdm.png/shot_2d_collection.png/shot_2d_cdm_390.png`）；控制台 0 错误。

## 9.5 补采无货结论（`collect_2d_krug_all.json`）
- VGC champagne portfolio 全扫 8 页共 23 个 Krug 卡：**无 Krug Vintage 2011/2013、无任何 Rosé（26/27/28ème）** → krug-vintage 维持现状（无 variants、备注保留），符合"查无则不动"。
- 超范围观察（**未改，待你定夺**）：VGC 在售 Krug 2008 HK$3,540（krug-vintage 现主价 HK$3,780）、1990/1998/2003 年份亦有货；Krug Les Créations 2008 双支套装 HK$7,530。是否纳入下一轮请拍板。

## 9.6 拍板事项落地状态
- solera 博客两行（Krug 174/173）：**维持 channel+channel**，未改。
- Selosse Initial 变体行：**保留**，未删。
- Collection 1995：已入 **krug-collection 独立卡**。
- 遗留：2B D 组扩量仍受公开价数据源限制（D=7）；Batch 3（C 组小农 12–15 条、文案对齐、搜索筛选验收）未开始。

---

# 十、四组遗留 A/B/C/D（2026-12-11，已验收）

> 备份：`champagne-price-compare.abcd.bak.html`（229,861 B）｜自检：`node _validate.js` → **OK 46 items**｜2 script vm.Script 编译 0 错误｜CDP 控制台 0 错误
> 拍板口径：① pjf 两条 sourceType 改 user；② 8 条缺图生成同款 initials SVG；③ card-main aria-label 统一「酒庄 酒款」不带后缀。

## 10.1 A · pjf 两卡未核验可见化
- `pjf-charles-dufour-13`、`pjf-bruno-paillard-2012`：`cn.sourceType` channel→**user**，`cn_offers[0]` 同步补 `sourceType:"user"`。
- 主行 `.prow.cn` 在 `sourceType==="user"` 时渲染「未核验」小标（复用 195 行 `.srcbadge`，未新增 CSS）；CDP 实测两卡主行均含「未核验」，offer 区徽章为「待核验」（`verify_abcd.json` → dom.pjf）。
- note 删「非公开 web 商品页」，改为「微信小程序内购买，价格以平台页为准」（两卡）。
- 卡片视图 2109 行 span：删无效 `aria-label`、加 `role="note"`；表格视图同名 span 一并补 `role="note"`；实测两卡 `[role=note]` 存在、aria-label 为 null。

## 10.2 B · `_validate.js` 四项加严（只加严不放宽，负向测试 5/5 通过）
1. **image 文件存在性**：`images/<id>` 必须落盘，否则报错。
2. **新增 id 留档**：以现存 46 id 为 `BASELINE_IDS`，基线外新 id 必须在 `EDIT_LOG` 有记录。
3. **字符串价格千分位**：offer.p 中 ¥/HK$/US$/€ 后 4 位及以上数字必须带逗号。
4. **cn 报价口径**：非 D 组 `cn.p>0 ⇒ cn.date + (cn.url 非空 或 sourceType==="user")`；D 组沿用既有 url/urlType 规则（守卫未误套到 D）。
- 负向测试（`test_validate_negative.js`）：缺图 / 新 id 未留档 / offer 缺千分位 / cn 空 url 非 user 四类均被抓到；user+空 url 在非 D 组正确放行。
- 加严抓出的存量问题已就地修：HK$1,950、HK$1,249 两处 offer 格式化；note 正文 HK$2,270 / HK$1,891 / HK$1,249 同步补逗号（数值不变）。

## 10.3 C · 缺图清理 + 千分位 + EDIT_LOG
- 变更前 CDP 实测 6 条 `.png` 卡 **naturalWidth=0 破图**（phFor 先回退同名 .svg 亦不存在，onerror 只挂一次导致双重回退失败）；2 条 pjf 走 data-URI 兜底正常。
- 按 phFor 同款设计生成 **8 个静态 initials SVG**（深底 #171b24 / 金边 #8a7343 / 首字母 + 「图片待补」），6 条 `.png` 字段改指 `.svg`；变更后复测 8 张 naturalWidth 均 84、currentSrc 为 file:// 本地文件、complete=true（`probe_svg_diag.js`；缩略图见 `shot_abcd_thumb_*.png`）。
- `¥1269`→`¥1,269`；EDIT_LOG 头部补 pjf 两条「2026-12-11 新增」。

## 10.4 D · 卡片语义 aria-label
- 46 张 `.card-main` 统一加 `aria-label="<house_cn> <cuvee_cn>"`；实测 mainCount=46、最长 19 字、超 20 字 0 张；`role="button"`/`tabindex="0"`/`aria-expanded` 全部保持原样；keydown 守卫未动。
- AX 复核：全部 button/[role=button] 名称 ≥80 字符的 0 个（`axLong: []`）。

## 10.5 验收证据（`verify_abcd.json`，数字均来自 CDP 实测）
| 项 | 结果 | 来源 |
|---|---|---|
| `node _validate.js` | **OK 46 items** | 命令输出 |
| script 编译 | 2 块，bad 0 | node vm.Script |
| 卡片数 / 页头 | 46 / 「46款（含平台预售 7款）」 | CDP dom.count / dom.sub |
| 8 条缺图 | naturalWidth 84、broken 全 false | CDP imgState |
| 键盘：卡主区 Enter | aria-expanded=true、prevented=true | kb.mainEnter |
| 键盘：pexp | 行 `.prow.open=true`，卡片状态跟随 | kb.pexpRowOpen |
| 键盘：卡内链接 Enter | prevented=false（守卫未误拦） | kb.linkGuard |
| 搜索 `174` | 命中 1 卡 = krug-grande-cuvee 可见 | se.q174 / krugGCVisible |
| 390 / 720 溢出 | docSW=innerW，cardOF=[] | ov.390 / ov.720 |
| 控制台错误 | 0 | errors |
| 390 首屏截图 | `shot_abcd_390_top.png`；整屏 `shot_abcd_390.png`（24,431 CSS px） | CDP |

## 10.6 存量未决（非本轮引入，基线备份复测一致，未擅改）
- **1080 卡片级溢出 12 张**：`delta-deutz-brut-classic`、`delta-ruinart-r-brut`、`perrier-jouet-grand-brut`、`veuve-clicquot-yellow-label`、`moet-imperial`、`charles-heidsieck-brut-reserve`、`salon-le-mesnil`、`louis-roederer-cristal`、`krug-collection`、`perrier-jouet-belle-epoque`、`cedric-bouchard-roses-de-jeanne`、`jacques-selosse`。基线 `abcd.bak.html` 同清单同 docSW 1065，属存量布局问题；文档级 `documentElement.scrollWidth(1065)≤innerWidth(1080)` 无横向滚动。建议并入润色段/后续布局项处理。
- **搜索 `750ml` 仅命中 3 卡**（dom-perignon-vintage / louis-roederer-cristal / krug-collection），基线备份同为这 3 张；搜索索引未覆盖 spec 容量字段，归 Batch 3 搜索筛选验收项。
- 差异审计（`audit_abcd_diff.js`）：相对备份 **HTML 行数 2938→2938 不变**，19 行就地修改、纯删除 0、纯新增行 0；外部 http 资源引用 0；`.srcbadge` CSS 定义仍仅 1 条；本轮新增资源 = 8 个 SVG。

---

## 十一、UI 润色四段（《润色执行提示词.md》，只做 UI 不改数据）

> 备份：`champagne-price-compare.polish.bak.html`（230,087 B，第 2 段前）、`champagne-price-compare.seg4.bak.html`（230,436 B，第 4 段前）。全程 `node _validate.js` → **OK 46 items**；2 块内联 script vm.Script 编译 bad 0；CDP 控制台 0 错误。未引入外部库/字体/图标，未改色值、未改计数、未动 keydown `closest("a, button, summary")` 守卫，未放宽 validate。

### 11.1 第 1 段 · 最小字号核验 + 对比度实测（取证为主，未改代码）
- 对比度 node 复算（`contrast_calc.js`，bg `#0f1115`）：muted `#98a1b0` **7.25:1**、gold `#d9b46a` **9.62:1**、dim `#828c9e` **5.57:1**、txt `#e9e7e3` **15.30:1**，全部达 WCAG AA，**不改色**。
- 390 视口 200% 截图 DP 变体区（`shot_polish_seg1_variants.png`）：11px 徽章/日期/渠道名中文笔画不粘连，**字号不改**。

### 11.2 第 2 段 · 链接文案表意 + 来源徽章图例
- 变体行裸「查看」→「查看来源」×2（主报价行经核查已是「去购买/查看来源/查看酒商」描述文案，无裸查看，未改）。
- 页脚第一个 details 前插入常显图例 `.fnote`：`来源标识：待核验 = 未独立核验 · 渠道页 = 非直达商品页 · 平台可核验 = 平台聚合报价 · 官方可核验 = 官方页`（非悬停 tooltip，读屏可播报）。
- CDP 复核（`verify_polish_seg2.js`）：`.var-link` 文案集合 = `["查看来源"]`，裸「查看」计数 0；图例可见、文本完整；390 docSW=390、cardOF=[]、rowOF=[]，无折行无横向滚动。截图：`shot_polish_seg2_variants.png`、`shot_polish_seg2_legend.png`。

### 11.3 第 3 段 · 触控目标扩区（纯命中区，视觉零变化）
- `.chip` 加 `position:relative` + `.chip::after{content:"";position:absolute;inset:-6px;border-radius:inherit}`（透明，background `rgba(0,0,0,0)`）；`.var-link` 基础规则 `padding:4px 6px;margin:-4px -6px` 抵消视觉占位。不改字号/边框/背景。
- CDP 复核（`verify_polish_seg3.js` / `probe_vlink.js`）：chip position=relative、`::after` content `""`、inset `-6px`、背景透明、radius 999px；「平台预售」chip 点击 `classList` 正常 toggle；var-link longhand `padding-top:4px / padding-left:6px / margin-top:-4px / margin-left:-6px` 均生效。
- 相邻 chip：`.chips` gap 7px、`.fchips` gap 6px；扩区 6px 与 gap 接近，边缘命中区在间隙处相接，未观察到重叠误触。截图：`shot_polish_seg3_chips.png`、`shot_polish_seg3_variants.png`，视觉与备份一致。

### 11.4 第 4 段 · 价差做成唯一 signature（结论增强，DOM 不上下移）
- **两处前提偏差已拍板**（`interaction.ask`）：① `.srcbadge` 实测当前 **opacity=1**（规则内无 `.75` 档），决定 **保持 1 不动**，避免 11px 徽章对比度受损；② 价差块**仅结论 pill 做视觉增强，DOM 顺序不上下移**，nil 预售/数据不足/批次/整箱提示保留原位，D 组布局不变。
- 落地改动（内容级多重集合审计 `audit_polish_seg4.js`：**修改 2 / 新增 1 / 删除 0**）：
  - 新增 1 条：`.pill.cheap,.pill.near{font-size:15px;padding:3px 8px;border-left:3px solid var(--gold)}`；`.pill.nil` 完全不动。
  - 修改 2 条：`.var-defect .var-ch`、`.var-clean .var-ch` 字号 `.9em → .85em`（实测计算值 12.75px = 基础 15px×0.85）。
- CDP 复核（`verify_polish_seg4.js`，样卡 `krug-grande-cuvee`）：改后 cheap pill **15px**、左条 `3px solid rgb(217,180,106)`；改前 11px、1px solid gold-dim；nil pill 仍 **11px**；srcbadge opacity 仍 **1**。前后对比截图：`shot_polish_seg4_before.png` / `shot_polish_seg4_after.png`。
- 现状 pill 计数：**cheap 13 / near 0 / nil 35**；`.pill.near` 增强规则已就位，本批无 near 实例可测（规则随结论档统一）。
- 三档溢出：390 docSW=390 cardOF=0；720 docSW=705 cardOF=0；1080 docSW=1065 cardOF=**12（与基线存量清单一致，非本轮新增）**；390 整屏截图 `shot_polish_seg4_390_full.png`（24,603 CSS px），控制台 0 错误。

### 11.5 润色段差异与未启动项
- 第 4 段相对 `seg4.bak.html`：HTML 行数 2941→2942；`.srcbadge` CSS 定义仍仅 1 条；无删除行；未改任何 p/url/date/note 业务值。
- 可选段 **2-1 空状态引导 / 2-2 删减配件 / 2-3 价差箭头** 未启动，等指令。
- 存量未决延续 §10.6：1080 十二张卡卡片级溢出、搜索 `750ml` 索引未覆盖容量字段，均非润色段引入，归 Batch 3。

---

# 十二、每日采集参考价回写（2026-12-11，已验收）

> 备份：`champagne-price-compare.refwrite.bak.html`（回写前 230,527 B）。自检 `node _validate.js` → **OK 46 items**；2 块内联 script vm.Script 编译 bad 0；CDP 控制台 0 错误。
> 范围：仅把今日采到、**已收录款、单支 75cl、有直达商品页 url** 的备选渠道参考价追加到 `hk_offers`；**不动主价、不动变体价、不新建卡片**。

## 12.1 写入 6 条备选渠道参考价（`hk_offers`，date 2026-12-11）

| 卡片 id | 版本 | 参考价 | 渠道 | 商品页 slug | 备注 |
|---|---|---|---|---|---|
| salon-le-mesnil | 2013 | HK$8,350 | twomoreglasses.com | salon-2013-1x75cl | 2013 备选渠道；高于主价 HK$7,440，主价不动 |
| krug-grande-cuvee | 173ème | HK$1,580 | twomoreglasses.com | krug-grande-cuvee-173-eme-edition-brut-nv-1x75cl | 173ème 备选渠道；高于主价 HK$1,375，主价不动 |
| krug-grande-cuvee | 174ème | HK$1,568 | twomoreglasses.com | krug-grande-cuvee-174-eme-edition-brut-nv-1x75cl | 174ème 备选渠道 |
| charles-heidsieck-blanc-des-millenaires | 2017 | HK$1,746 | twomoreglasses.com | charles-heidsieck-blanc-des-millenaires-2017-1x75cl | 2017 备选渠道；主价为 2004 HK$1,680，主价不动 |
| dom-perignon-vintage | 2018 | HK$1,398 | twomoreglasses.com | dom-perignon-2018-1x75cl | 2018 备选渠道 |
| jacquesson-cuvee-743 | Cuvée 748 | HK$598 | twomoreglasses.com | champagne-jacquesson-cuvee-748-1x75cl | 748 备选渠道；与主款 743 不同版次 |

## 12.2 审计（`audit_refwrite.js`，对照 refwrite 备份）

- 卡片数 46/46；**主价（cn/hk/mo.p）变动 0**；**变体（variants）改动 0**。
- `hk_offers` **新增 6 / 减少 0**；6 条商品页 slug 全部在档。
- 差异清单：**新增 6 条 offer / 修改 0 / 删除 0**；未改色值、计数、CSS、keydown 守卫，未放宽 validate。

## 12.3 CDP 回归（`regress_refwrite_final.js` / `probe_refwrite2.js`）

- 页头：卡片 46、总数 46、D 组 7。
- 6 条 offer 在展开详情面板 `.offer` 行命中 **6/6**：金额、规格、渠道、税费/库存/查询日期、备注、「查看酒商 ↗」链接齐全。
- 三档溢出（Emulation 实测）：390 docSW=390 cardOF=0；720 docSW=705 cardOF=0；1080 docSW=1065 cardOF=12。
- 1080 溢出卡清单与备份逐卡比对（`overflow_compare.js`）：**仅当前溢出 [] / 仅备份溢出 []**，12 张均为 §10.6 存量，本轮未新增。
- 搜索 `174` → 命中 1 卡 = krug-grande-cuvee；控制台错误 0。

## 12.4 未回写（剔除 / 待核，附理由）

- **DP P2 1999/2001**：标题年份 1999 与 handle `dom-perignon-p2-2001` 冲突，列待核，未入库。
- **无对应收录卡**：Egly GC 2016 / Egly GC NV / Egly 1er Cru Les Vignes de Bisseuil / CH Ambonnay Rouge 2022，不新建卡，记缺口。
- **口径剔除**：CH Brut Réserve 6×75cl（整箱）、Egly GC 2008 Magnum、CH Ambonnay Rouge Magnum 2022（大瓶）、CH BdB NV 37.5cl（小瓶），不按单瓶价入库。
- **已存在（URL/报价重复）**：Selosse Millésimé 2013、Salon 2015、Krug CdM 2009、Selosse Initial VGC 3,970、Egly 2011，不再重复挂。
- **Ulysse Collin Les Pierrières NV VGC HK$3,120**：本轮未抓到商品页 url（仅 portfolio 列表），按纪律 #4 不挂无 url 报价。
- **Bouchard Ursules 2012/2013/2017**：不同单一园（Ursules vs 卡内 Val Vilaine），归 C 组 Batch 3。
- **C 类 3 页**：Krug CdM 2008、Goisses 2015 持平；DP 2017 聚合页未加载完成，不能判下架，主价沿用 12-10，待下次重试复核。
- 限流站 hkonlinewineshop.com / kingswine.hk，未扫站 winepleasehk.com / thevintageclub.hk / hk.maisonone.com，下采集日补齐。

---

# 十三、流程优化（方案《流程优化执行方案_豆包.md》，分段提交）

## 13.1 优化① git 版本管理（基线提交 `ae52d87`）

- 系统原本未装 git，winget 安装 **Git for Windows 2.56.1**；项目根 `git init`，本地提交身份 `doubao / doubao@localhost`（未写全局）。
- 基线提交 414 文件，`git status` 干净；提交前复跑 `node _validate.js` → OK 46。
- `.gitignore` 排除：`node_modules/`、`*edge-cdp-profile/`、`.workbuddy/`、`raw_*.json`/`cat_*.json`/`*.deprecated`、`*.bak*.html`、scratch HTML、`*.zip`、根目录与 `_batch1/` 可复现截图；保留主 HTML、`images/` 产品图、脚本、文档、基线快照 JSON。
- 历史 `.bak.html` 留盘不入库；后续改动由 git 接管，不再新增手工备份。回退：`git checkout -- <file>` 或按 `git log` 回滚到基线提交。

## 13.2 优化② `check.js` 校验一键化（入口 `check.js`）

- 用法：`node check.js`（数据/结构 + 渲染 + 基础交互，需 Edge 9222 调试端口）；`node check.js --quick`（仅数据/结构）。
- 数据/结构段：委托既有 `_validate.js`（不放宽规则）+ D 可解析 + 总数 46 / D 组 7 + 图片文件存在 + 2 块内联 script vm.Script 编译。
- 渲染/交互段（CDP）：DOM 卡片 46 / 页头计数 46·D7；46 张卡片图片加载完成；390/720/1080 文档级无横向滚动（390/720 卡片级 0，1080 存量 12 张仅告警）；搜索 174 命中 1 张 Krug GC；Enter 切换展开；链接焦点内守卫早返回、不劫持展开；控制台 0 错误。
- 结果：完整模式 **20 通过 / 0 失败 / 1 告警**（1080 存量溢出）；`--quick` 6 通过 / 0 失败；失败时退出码 1，告警不影响退出码。
- 判定修正：链接 Enter 的守卫语义是「`closest("a, button, summary")` 早返回、不拦截卡片展开」，**不** preventDefault 原生导航；断言改为「链接 Enter 不切换卡片展开态」。
- 未决：CDP 不可用时渲染段降级为告警跳过（数据段结果仍有效）；1080 卡片级 12 张存量溢出归 Batch 3。

## 13.3 优化③ Playwright 独立 Chromium（替换手动 Edge 9222 CDP）

- 新增 `package.json`（private、commonjs、脚本 `check`/`check:quick`/`validate`），`devDependencies: playwright ^1.66.0`，`package-lock.json` 一并入库；`node_modules/` 与浏览器缓存已 gitignore。
- 新增运行器 `_batch1/pw.js`：`chromium.launch({headless:true})` 启动独立 Chromium，接口对齐旧 `cdp.js`（`openPage/ev/close/errors/sleep/resize`），控制台 error 与 pageerror 汇入 `p.errors`；`shutdown()` 收尾关浏览器。
- `check.js` 渲染段由 cdp.js 切换到 pw.js：视口改用 `page.setViewportSize`，不再依赖手动 `--remote-debugging-port=9222` 的 Edge；断言集不变（卡片 46 / 页头 46·D7 / 46 图加载 / 三档文档级无横向滚动 / 搜索 174 / Enter 展开 / 链接守卫 / 控制台 0 错误）。
- 结果：完整模式 **20 通过 / 0 失败 / 1 告警**，`--quick` 6 通过 / 0 失败，退出码 0；失败仍非 0。
- 度量差异（仅告警项）：Playwright headless 下 1080 卡片级溢出 **9 张**，旧 Edge CDP 测为 12 张；差值为渲染引擎/视口度量差异，非布局改动，文档级横向滚动两引擎均为 0。存量溢出仍归 Batch 3。
- 旧 `_batch1/cdp.js` 保留供历史脚本调用，`check.js` 已不再引用。
- 环境备注：Chromium 二进制首次需 `npx playwright install chromium`（主包 + headless shell + ffmpeg/winldd）；第二次下载 headless shell 曾在 20% 停顿，清 `__dirlock` 后单独补装成功。

## 13.4 优化④ 增量采集 diff 脚本（只读，不回写）

- 新增 `_batch1/diff_snapshot.js`：对比两份同格式快照（数组或 `{items:[...]}`），分类输出 **新增 / 消失 / 价格改动 / 渠道变化 / 链接变化 / 日期变化**（按 cn/hk/mo 地区），落 `diff_<date>.json` + `diff_<date>.md`；**全程只读，不回写 HTML**。
- `_batch1/snapshot_today.js` 迁到 pw.js（去掉 Edge 9222 依赖），顺手修掉 `mo.ch` 误取 `mo.m` 的字段笔误；支持 `node snapshot_today.js <YYYY-MM-DD>` 入参命名快照。
- 新增 `_batch1/baseline_snapshot.json`（新格式 46 条）作为次日对比基线；旧 `baseline.json`（38 条旧格式，字段 `baseline_cny/base_region/vhk/vcn`）保留不动，不参与新 diff。
- 验证：今日快照自对比 → 新增/消失/价格/渠道/链接/日期 **全 0**；另造一份合成改动副本（改 1 条 HK 价 + 渠道、1 条 CN 链接、加 1 条合成款）→ 准确识别 **新增 1 / 价格 1 / 渠道 1 / 链接 1**，验证后临时产物已清理。
- 日常流程：`node snapshot_today.js <日期>` 出快照 → `node diff_snapshot.js baseline_snapshot.json snapshot_<日期>.json --date <日期>` 出增量报告；确认无误后再把当日快照晋升为新基线。

## 13.5 优化⑤ 数据与渲染分离（D / EDIT_LOG 抽到 `data.js`）

- 按方案把 HTML 内 `const D = [...]`（46 条）与 `const EDIT_LOG`（32 条）整体抽到同目录 `data.js`（浏览器全局 `const D / EDIT_LOG`）；HTML 原位改为 `<script src="data.js"></script>`，置于内联 script 之前保证加载顺序。
- 脚本适配：`_validate.js` 改 vm 加载 `data.js`（不再 slice HTML）；`check.js` 1.2 从 data.js 取 D、1.3 额外编译 data.js 语法，并加「HTML 引用 data.js」存在性检查；`make_sources.js` 改为拼接 data.js + 内联脚本，补 document 桩 `querySelectorAll`；`snapshot_today.js` 走浏览器全局 `D`，无需改。
- CSP 适配：原 `script-src 'unsafe-inline'` 会拦截同目录本地脚本；参照 `img-src` 的 `file:` 放行，`script-src` 补 `'self' file:`（仅本地同目录文件，不引入网络源）。
- 验收：`node _validate.js` → **OK 46 items**；`node check.js --quick` 7 通过 / 0 失败；完整 Playwright **21 通过 / 0 失败 / 1 条存量告警**（1080 卡片级 9 张，与优化③后基线一致）；实测浏览器 `typeof D === object`、46 卡渲染、console 0 错误。
- 架构权衡（已拍板两文件）：交付形态由单文件内联变为「单目录两文件」（HTML + data.js）；`<script src>` 为同目录本地文件，非网络外部资源。若以后要分发单文件，可另写 build 脚本把 data.js 内联回 HTML。回滚点：`git checkout 9de0b4f`。
- 备注：`sources.md` 本次未重建（其内容相对当前 46 款存在历史数据漂移，属既有状态）；`node make_sources.js` 已可正常跑通，下次需要时再刷新。

## 13.6 目录清理（提交 `1046411`）

- 盘点后按桶删除冗余，共 **445 个文件 / 约 60.5 MB**：根目录 21 个手工 `.bak*.html` + 旧 `zip` + 联系表 jpg；`_batch1` 内一次性 apply/audit/verify/probe/shot/regress/poc/fix/write/collect 脚本与中间 json/py、raw_/cat_ 采集原始件、53 张历史截图、scratch html/log；根目录旧简报/回执/审阅表/待写入清单/candidates/patch 转储；被同名 `.png` 取代的 35 个旧 `.svg` 占位。
- 保留：活代码与当前数据、当前文档；`_batch1` 仅留 10 个产物（`pw.js`/`cdp.js`/`snapshot_today.js`/`diff_snapshot.js`/`baseline.json`/`baseline_snapshot.json`/`snapshot_2026-12-11.json`/`diff_2026-12-11.json`/`.md`/`映射表_45.md`）；`images/` 留 43 张引用图 + `placeholder.svg`；`验收截图/` 9 张历史验收图仍保留。
- 回归：`node _validate.js` → **OK 46**；`node check.js` 完整 **21 通过 / 0 失败 / 1 条存量告警**（1080 卡片级 9 张，基线一致）。已入 git 的删除可从历史检出；未入库的旧备份/原始采集件删除后不可恢复。
- 跟踪文件由 423 降至 **83**；`node_modules/`、`.workbuddy/` 仍按 ignore 不入库。
