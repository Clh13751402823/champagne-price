const fs = require("fs");
const P = "每日采集SOP_Scrapling版.md";
let h = fs.readFileSync(P, "utf8");
const NL = "\r\n";
let n = 0;
const rep = (a, b, tag) => {
  if (!h.includes(a)) { console.log("✗ " + tag); return; }
  h = h.replace(a, b); console.log("✓ " + tag); n++;
};

/* 1. venv 警告 → 统一原则 */
rep(
  "| ⚠️ 别用 venv | `envs\\default\\Scripts\\python.exe` 那个 venv **缺依赖**（import 报 `playwright_blocker`/`curl_cffi` 缺失），别用它 |",
  "| ⚠️ 无 venv | 本项目**统一用系统 Python**，没有 venv。若某天出现 venv（如 `envs\\default\\Scripts\\python.exe`），**一律不要用**——历史经验是缺依赖（`playwright_blocker`/`curl_cffi` 缺失） |",
  "§一 venv 警告"
);

/* 2. rngwine 慢站 → 16s */
rep(
  "| rngwine.com | **直达商品页**（慢站 50-265s，仅 `--tier all` 跑；原分类页会误采菜单价区间） | product |",
  "| rngwine.com | **直达商品页**（2026-12-13 实测 16s，已不算慢；原分类页会误采菜单价区间，必须直达商品页） | product |",
  "§三 rngwine 耗时"
);

/* 3. --tier A 命令注释 */
rep(
  '"$SYS" scrap_collect.py --tier A       # A 类 4 站 Shopify，约 50-75 秒',
  '"$SYS" scrap_collect.py --tier A       # A 类 9 站 Shopify，约 130 秒 / 93 条',
  "§八 A 类命令注释"
);

/* 4. §八 实测表格整体替换 */
const oldTable = `| A 类 | 4 站全 200（含旧方案限流的 hkonlinewineshop/kingswine），命中 **17 条**（KW 已修勃艮第误命中） | 50-75 秒 | 0 |
| B 类 | VGC 6 页全采，命中 **78 条**（老年份/OWC 全标待核） | **93 秒**（并发3；串行 3.5 分钟） | 0 |
| C 类 | **全部 24 个 url，命中 41 条**（Shopify 支 35 + 通用支 6） | **1 分 44 秒** | 6（\`C_SKIP\` 跳过）+ rngwine 2 + hkairportshop 1 |
| **\`--tier ac\`** ★ | **58 条**（A17+C41，跳过 B） | **70 秒** | 9 |
| \`--tier all\` | **136 条**（A17+B78+C41） | **2 分 42 秒**（三档并行；串行 5-6 分钟） | 9 |`;
const newTable = `| A 类 | **9 站**全 200（含 2026-12-13 新增的 openbottle/thevintageclub/jebsen/cellar-door/mywineman），命中 **93 条** | **134 秒** | 0 |
| B 类 | VGC 6 页全采，命中 **81 条**（老年份/OWC 全标待核；page 4-6 各 70-76s，比 page 1-3 慢一倍） | 约 5.5 分钟（并发3） | 0 |
| C 类 | Shopify 支 33 条 + 通用支 6 条 + rngwine 1 条 = **40 条** | 约 1 分 45 秒 | 5（\`C_SKIP\` 跳过）+ hkairportshop |
| **\`--tier ac\`** ★ | **132 条**（A93+C40，跳过 B） | **118 秒** | 6 |
| \`--tier all\` | **214 条**（A93+B81+C40） | **133 秒**（三档并行） | 5 |

> **2026-12-13 实测校准**（SOP 全流程跑通测试）：以上为真实数据，替换了旧的 4 站口径（17 条 / 136 条）。**A 类站数变化时务必同步更新本表**，否则日报和文档对不上。`;
rep(oldTable, newTable, "§八 实测表格");

/* 5. 日报七节 → 八节（两处） */
rep(
  "`每日采集_<日期>.md`（日报七节）",
  "`每日采集_<日期>.md`（日报八节）",
  "§五 日报节数"
);
rep(
  "| `每日采集_<日期>.md` | 日报七节（概览/变动/新增/下架/缺口/留档/待复核） |",
  "| `每日采集_<日期>.md` | 日报**八节**（概览/变动/新增/下架/缺口/留档/**未收录但有货**/待复核） |",
  "§八 日报节数"
);

/* 6. 在 §八 apply_prices 后补 --tier A 回写限制 */
rep(
  "`daily.py` 已内置这一步（第 3 步），每天自动跑，无需手动。",
  `\`daily.py\` 已内置这一步（第 3 步），每天自动跑，无需手动。

> **⚠️ 单独跑 \`--tier A\` 时回写能力只有 4/10**（2026-12-13 实测）：10 张映射卡里 6 张的数据源在 C/B/D 档（millesima=C、京东=D 组不采、cuvees=C），A 档根本采不到。想看完整回写效果必须跑 \`ac\` 或 \`all\`。**这不是 bug，是映射表的跨档依赖。**`,
  "§八 补 --tier A 回写限制"
);

/* 7. 在 §八 末尾补 diff 误判三种情况 */
rep(
  "---\n\n## 九、配套文档",
  `### ⚠️ diff 误判的三种情况（2026-12-13 实测，看日报前必读）

\`diff_collect.py\` 的"涨/跌/新增/消失"**不总是市场变化**，以下三种情况会误判：

| 情况 | 表现 | 真相 | 怎么识别 |
|---|---|---|---|
| **① 采集范围变更** | 一次"新增 80+ 条" | 新接入了采集站，不是新上架 | 看日报第一节「站点条数」是否出现新站 |
| **② 过滤规则变更** | 一次"消失 10 条" | 改了 \`NOT_CHAMPAGNE\`（如加 \`6\\s*x\` 过滤整箱），旧条目被滤掉 | 检查消失条目是否都含"6x75cl / Gift Box / Magnum" |
| **③ 基线数据错误** | 单条幅度 >200%（如 \`500 → 2350\`，+370%） | 昨天的基线是错采的（菜单价区间），今天修正 | 幅度 >200% 一律人工核对 url |

**实例（2026-12-13）**：
- 新增 83 条 = A 类从 4 站扩到 9 站
- 消失 10 条 = 新增了 \`6\\s*x\` / \`gift\\s*(set|box)\` 过滤，整箱/礼盒装被滤掉
- 涨 1 条（bollinger-rd 500→2350）= 基线错采修正

**建议**：改采集范围或过滤规则的那天，日报的 diff 只作参考，不作为市场判断依据。

---

## 九、配套文档`,
  "§八 补 diff 误判三种情况"
);

fs.writeFileSync(P, h);
console.log(`\n共替换 ${n} 处，当前 ${h.split("\n").length} 行`);
