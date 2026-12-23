# -*- coding: utf-8 -*-
"""audit_agents.py —— Agent 上下文审计的自动数据层

背景：docs/agent-context-audit.md 里的数字（规则数 / lint 数 / 覆盖率 / 每份文档 token）
原先是手算的，改一次文件就过期 —— 这正是本审计给 CHAMPAGNE_DIAGNOSIS_AND_SPEC.md
判死刑的理由（过期但看起来权威）。本脚本让那些数字永远现算。

设计：报告里用标记块隔离
    <!-- AUTO:BEGIN 由 _batch1/audit_agents.py 生成，勿手改 -->
    ...
    <!-- AUTO:END -->
手写分析留在块外，永不被覆盖。

用法：
  python _batch1/audit_agents.py            # 打印自动块
  python _batch1/audit_agents.py --write    # 写回 docs/agent-context-audit.md
  python _batch1/audit_agents.py --check    # 报告是否与当前数据一致（不一致 exit 1）
  python _batch1/audit_agents.py --json

退出码：0 一致 / 1 不一致（--check）或出错。
"""
import argparse
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
REPORT = os.path.join(ROOT, "docs", "agent-context-audit.md")
BEGIN = "<!-- AUTO:BEGIN 由 _batch1/audit_agents.py 生成，勿手改 -->"
END = "<!-- AUTO:END -->"

# 参与审计的文档（顺序 = 报告展示顺序）
DOCS = [
    "AGENTS.md", "CODE_REVIEW_STANDARD.md", "README.md",
    "SOP_采集.md", "docs/数据建模.md", "docs/部署与移动端.md", "sources.md",
    "CHANGELOG.md",
]
CODE = ["champagne-price-compare.html", "assets/app.js", "data.js", "enrich.js"]


def est_tokens(s):
    """粗略 token 估算：CJK 0.95 / ASCII 词 1.25 / 其余 0.06"""
    cjk = len(re.findall(r"[\u4e00-\u9fff]", s))
    aw = len(re.findall(r"[A-Za-z0-9_\.\-/]+", s))
    return int(cjk * 0.95 + aw * 1.25 + (len(s) - cjk) * 0.06)


def read(p):
    return io.open(p, encoding="utf8", errors="ignore").read()


def run_json(cmd):
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    try:
        return json.loads(r.stdout)
    except Exception:
        return {"_error": (r.stdout or "") + (r.stderr or "")}


def collect_docs():
    rows = []
    for f in DOCS:
        p = os.path.join(ROOT, f)
        if not os.path.exists(p):
            continue
        s = read(p)
        rows.append({"file": f, "lines": len(s.splitlines()), "bytes": len(s.encode("utf8")),
                     "tokens": est_tokens(s)})
    return rows


def collect_code():
    rows = []
    for f in CODE:
        p = os.path.join(ROOT, f)
        if os.path.exists(p):
            s = read(p)
            rows.append({"file": f, "lines": len(s.splitlines()), "tokens": est_tokens(s)})
    ca = read(os.path.join(ROOT, "check_all.js"))
    steps = len(re.findall(r"^\s{2}\[", ca, re.M))
    return rows, steps


def collect_rules():
    reg = json.loads(read(os.path.join(ROOT, "_batch1", "agent_rules.json")))
    from collections import Counter
    c = Counter(r.get("enforcement") for r in reg["rules"])
    return len(reg["rules"]), dict(c), len(reg.get("enforcers", {}))


def collect_metrics():
    """业务指标：双边比价率 / 无价卡 / 单点依赖"""
    js = (
        'const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
        'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
        'const D=c.D;const g={};D.forEach(x=>g[x.group]=(g[x.group]||0)+1);'
        'const both=D.filter(x=>x.cn.p>0&&x.hk.p>0).length;'
        'const none=D.filter(x=>!(x.cn.p>0)&&!(x.hk.p>0)).length;'
        'const thin=D.filter(x=>{if(!(x.hk.p>0))return false;'
        'const ch=new Set((x.hk_offers||[]).filter(o=>/^HK\\$/.test(o.p)&&!/已下架|售罄/.test(o.stock||""))'
        '.map(o=>o.ch.replace(/（price\\.com\\.hk）/,"")));'
        'ch.add(String(x.hk.m||"").replace(/（price\\.com\\.hk）/,""));return ch.size<=1;}).length;'
        'const noTags=D.filter(x=>!x.styleTags||!x.styleTags.length).length;'
        'process.stdout.write(JSON.stringify({n:D.length,g:g,both:both,none:none,thin:thin,noTags:noTags}));'
    )
    r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    try:
        return json.loads(r.stdout)
    except Exception:
        return {"n": 0, "g": {}, "both": 0, "none": 0, "thin": 0, "noTags": 0, "_error": r.stderr[:200]}


def collect_checks():
    lint = run_json([sys.executable, os.path.join(HERE, "check_agents.py"), "--json"])
    schema = run_json([sys.executable, os.path.join(HERE, "check_schema.py"), "--json"])
    t = read(os.path.join(HERE, "test_agent_rules.py"))
    mm = re.search(r"^TOTAL_CASES\s*=\s*(\d+)", t, re.M)
    cases = int(mm.group(1)) if mm else 0
    return lint, schema, cases


def render(docs, code, steps, nrules, rdist, nenforcers, m, lint, schema, cases):
    L = []
    tot_doc = sum(d["tokens"] for d in docs)
    L.append("### A. 文档体量（现算，非手写）")
    L.append("")
    L.append("| 文档 | 行数 | KB | ~tokens | 占比 |")
    L.append("|---|---:|---:|---:|---:|")
    for d in sorted(docs, key=lambda x: -x["tokens"]):
        L.append("| `%s` | %d | %.1f | %d | %.1f%% |" % (
            d["file"], d["lines"], d["bytes"] / 1024.0, d["tokens"],
            100.0 * d["tokens"] / max(tot_doc, 1)))
    L.append("| **合计** | **%d** | — | **%d** | 100%% |" % (sum(d["lines"] for d in docs), tot_doc))
    L.append("")

    L.append("### B. 代码体量")
    L.append("")
    L.append("| 文件 | 行数 | ~tokens |")
    L.append("|---|---:|---:|")
    for c in code:
        L.append("| `%s` | %d | %d |" % (c["file"], c["lines"], c["tokens"]))
    L.append("")
    L.append("`check_all.js` 当前 **%d 步**。" % steps)
    L.append("")

    L.append("### C. 规则注册表")
    L.append("")
    L.append("共 **%d** 条规则，执行器 **%d** 个：" % (nrules, nenforcers))
    L.append("")
    L.append("| 类型 | 条数 | 含义 |")
    L.append("|---|---:|---|")
    label = {"code": "已写成 lint，正文可压成指针", "hook": "提交时强制", "prose": "判断力，必须留全文", "dead": "对象已不存在，可删"}
    for k in ["code", "hook", "prose", "dead"]:
        if rdist.get(k):
            L.append("| `%s` | %d | %s |" % (k, rdist[k], label.get(k, "")))
    L.append("")

    L.append("### D. 执行器现状（现跑）")
    L.append("")
    lint_items = (lint.get("lint") or {}) if isinstance(lint, dict) else {}
    ok = sum(1 for v in lint_items.values() if not v)
    warn = [k for k, v in lint_items.items() if v and "WARN" in k]
    bad = [k for k, v in lint_items.items() if v and "WARN" not in k]
    L.append("| 项 | 结果 |")
    L.append("|---|---|")
    L.append("| `check_agents.py` | %d/%d 通过%s |" % (
        ok, len(lint_items), "（WARN: %s）" % "、".join(warn) if warn else ""))
    L.append("| 结构 schema | %s |" % ("✓ 通过" if schema.get("ok") else "✗ %s" % str(schema.get("errors", []))[:80]))
    L.append("| 卡片数 | %d |" % schema.get("cards", 0))
    L.append("| 变异用例 | %d 个 |" % cases)
    if bad:
        L.append("| **阻塞项** | %s |" % "、".join(bad))
    L.append("")

    L.append("### E. 业务指标")
    L.append("")
    g = m.get("g", {})
    L.append("| 指标 | 值 | 说明 |")
    L.append("|---|---:|---|")
    L.append("| 卡片总数 | %d | %s |" % (m["n"], " / ".join("%s-%d" % (k, g.get(k, 0)) for k in ["A", "B1", "B2", "C"])))
    L.append("| 双边可比价 | %d | %.1f%%（内地价 + 香港价都有） |" % (m["both"], 100.0 * m["both"] / max(m["n"], 1)))
    L.append("| 完全无价 | %d | 两边都没有主价 |" % m["none"])
    L.append("| 单点依赖 | %d | 有港价但只有 1 家渠道 |" % m["thin"])
    L.append("| 空标签卡 | %d | styleTags 为空 |" % m["noTags"])
    L.append("")
    return "\n".join(L)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--write", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()

    docs = collect_docs()
    code, steps = collect_code()
    nrules, rdist, nenforcers = collect_rules()
    m = collect_metrics()
    lint, schema, cases = collect_checks()
    block = render(docs, code, steps, nrules, rdist, nenforcers, m, lint, schema, cases)

    if a.json:
        sys.stdout.write(json.dumps({
            "docs": docs, "code": code, "check_all_steps": steps,
            "rules": {"total": nrules, "dist": rdist, "enforcers": nenforcers},
            "metrics": m, "lint_ok": sum(1 for v in (lint.get("lint") or {}).values() if not v),
            "lint_total": len(lint.get("lint") or {}), "schema_ok": schema.get("ok"),
            "cases": cases}, ensure_ascii=False, indent=1))
        sys.exit(0)

    if a.write:
        s = read(REPORT) if os.path.exists(REPORT) else "# Agent 上下文审计\n\n"
        new = BEGIN + "\n\n" + block + "\n" + END
        if BEGIN in s and END in s:
            s = re.sub(re.escape(BEGIN) + r"[\s\S]*?" + re.escape(END), new, s, count=1)
        else:
            s = s.rstrip() + "\n\n---\n\n## 附：自动数据快照\n\n" + new + "\n"
        os.makedirs(os.path.dirname(REPORT), exist_ok=True)
        io.open(REPORT, "w", encoding="utf8", newline="").write(s)
        print("已写入 " + os.path.relpath(REPORT, ROOT))
        sys.exit(0)

    if a.check:
        if not os.path.exists(REPORT):
            # 外部 clone 没有 docs/（内部文档不入公开仓库），不算失败
            print("· 审计报告不存在，跳过对账（跑 --write 生成）")
            sys.exit(0)
        s = read(REPORT)
        m2 = re.search(re.escape(BEGIN) + r"([\s\S]*?)" + re.escape(END), s)
        if not m2:
            print("✗ 报告缺少 AUTO 标记块，跑 --write 初始化")
            sys.exit(1)
        same = m2.group(1).strip() == block.strip()
        print(("✓ " if same else "✗ ") + "审计快照与当前数据一致" + ("" if same else "（跑 --write 更新）"))
        sys.exit(0 if same else 1)

    print(block)


if __name__ == "__main__":
    main()
