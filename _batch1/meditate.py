# -*- coding: utf-8 -*-
"""meditate.py —— 审计「文档说的规则」与「代码做的规则」是否一致

灵感来自 poteto/brainmaxxing 的 /meditate：定期检查 skill 与原则是否已经分叉。
本项目的手工版就是 2026-12-24 那次：注释写「品牌块优先」、代码却是「梯队分区」。

四条检查：
  M1  注册表 ↔ AGENTS.md 双向对账（哪条规则只在代码里、文档没写）
  M2  lint 实现 ↔ 注册表对账（实现了没登记 / 登记了没实现）
  M3  注释 ↔ 代码矛盾（WARN，需人工确认；注释描述的是"以前怎样"也会命中）
  M4  陈旧度（注册表多久没重审）

用法：
  python _batch1/meditate.py            # 打印
  python _batch1/meditate.py --json
  python _batch1/meditate.py --strict   # M3 也算失败（默认 WARN）

退出码：0 通过 / 1 有不一致（M3 在非 --strict 下不阻塞）
"""
import argparse
import datetime
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
REG = os.path.join(HERE, "agent_rules.json")
AGENTS = os.path.join(ROOT, "AGENTS.md")
APP = os.path.join(ROOT, "assets", "app.js")
STALE_DAYS = 30


def read(p):
    return io.open(p, encoding="utf8", errors="ignore").read()


def lint_ids():
    """从 check_agents.py 现读 LINT_IDS（不靠人记）"""
    src = read(os.path.join(HERE, "check_agents.py"))
    m = re.search(r"LINT_IDS\s*=\s*\[([^\]]+)\]", src)
    if not m:
        return []
    return re.findall(r'"(L\d+)"', m.group(1))


def M1(reg, agents_md):
    """注册表里的 L 号 vs AGENTS.md 表里写到的 L 号"""
    in_reg = set()
    for r in reg["rules"]:
        ck = str(r.get("check") or "")
        for x in re.findall(r"\b(L\d+)\b", ck):
            in_reg.add(x)
    in_doc = set(re.findall(r"→\s*(L\d+)", agents_md)) | set(re.findall(r"L(\d+)\b", agents_md))
    in_doc = {"L" + x if not x.startswith("L") else x for x in in_doc}
    missing = sorted(in_reg - in_doc, key=lambda s: int(s[1:]))
    extra = sorted(in_doc - in_reg, key=lambda s: int(s[1:]))
    bad = []
    if missing:
        bad.append("注册表有、AGENTS.md 没写: " + "、".join(missing))
    if extra:
        bad.append("AGENTS.md 写了、注册表没登记: " + "、".join(extra))
    return bad, len(in_reg), len(in_doc)


def M2(reg, ids):
    """实现了的 lint vs 注册表引用的 lint"""
    used = set()
    for r in reg["rules"]:
        for x in re.findall(r"\b(L\d+)\b", str(r.get("check") or "")):
            used.add(x)
    impl = set(ids)
    unregistered = sorted(impl - used, key=lambda s: int(s[1:]))
    unimplemented = sorted(used - impl, key=lambda s: int(s[1:]))
    bad = []
    if unregistered:
        bad.append("lint 已实现但规则未登记: " + "、".join(unregistered))
    if unimplemented:
        bad.append("规则引用了不存在的 lint: " + "、".join(unimplemented))
    return bad, len(impl), len(used)


def M3():
    """注释说「改成 X」但后续代码里找不到 X 的关键词 —— 只报可疑，不判死"""
    if not os.path.exists(APP):
        return [], 0
    lines = read(APP).splitlines()
    susp = []
    pat = re.compile(r"/\*\s*(20\d\d-\d\d-\d\d)[：:]\s*(?:改成|改为|新增|删除|收敛)([^*]{6,40})")
    for i, ln in enumerate(lines):
        for m in pat.finditer(ln):
            frag = m.group(2)
            # 取中英文关键词（>=2 字）做存在性检查
            kws = re.findall(r"[A-Za-z_]{3,}|[\u4e00-\u9fff]{2,}", frag)
            kws = [k for k in kws if k not in ("改成", "改为", "新增", "删除", "收敛", "统一", "原来", "此前")]
            if not kws:
                continue
            window = "\n".join(lines[i:min(i + 120, len(lines))])
            hit = sum(1 for k in kws if k in window)
            if hit == 0:
                susp.append("L%d 注释「%s」→ 后续 120 行找不到 %s" % (i + 1, frag.strip()[:34], "/".join(kws[:3])))
    return susp, len(lines)


def M4(reg):
    u = reg.get("updated_at") or ""
    bad, days = [], None
    try:
        d = datetime.date.fromisoformat(u)
        days = (datetime.date.today() - d).days
        if days > STALE_DAYS:
            bad.append("agent_rules.json 已 %d 天未重审（updated_at=%s，阈值 %d 天）" % (days, u, STALE_DAYS))
    except Exception:
        bad.append("agent_rules.json 缺 updated_at 或格式非 YYYY-MM-DD")
    return bad, days



def M5(reg):
    """规则 check 字段里写死的数字（N 张 / N 步）必须等于真值"""
    js = ('const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
          'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
          'process.stdout.write(String(c.D.length));')
    r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    cards = r.stdout.strip()
    steps = len(re.findall(r"^\s{2}\[", read(os.path.join(ROOT, "check_all.js")), re.M))
    bad = []
    for x in reg["rules"]:
        ck = str(x.get("check") or "")
        for n in re.findall(r"(\d+)\s*张", ck):
            if n != cards:
                bad.append("%s: check 写「%s 张」，真值 %s" % (x["id"], n, cards))
        for n in re.findall(r"(\d+)\s*步", ck):
            if n != str(steps):
                bad.append("%s: check 写「%s 步」，真值 %s" % (x["id"], n, steps))
    return bad

# ---------------- M6：prose 路由表（reflect 的核心判断） ----------------
# 来源 poteto/brainmaxxing 的 reflect：把教训路由到 lint / skill / 笔记 / 待办。
# 判断顺序 = 先问「能不能变成断言」，不能才退回文本。

ROUTE_RULES = [
    # (去处, 依据关键词, 说明)
    ("external", r"部署|上传|zip|Netlify|拖 |人工", "外部手工操作 → 归部署手册，agent 不执行"),
    ("measure", r"CLS|连测|测量|不稳定|取多数", "环境不稳，一次测量不可信 → 留 prose（必须实测多次）"),
    ("toolquirk", r"heredoc|反斜杠|shell|重试|无源|抓不到", "工具/数据源怪癖 → 留 prose（下次遇到还会踩）"),
    ("lint", r"正则|结构化源码|文案|措辞|结论|占位|填充率|千分位|不得出现|必须含", "可写成断言 → 下沉为 lint"),
    ("feature", r"筛选|排序|渲染|条带|价差|明细|品牌块|状态", "某功能区的坑 → 归 docs/features/ 的 Gotchas"),
]


def M6(reg):
    """给每条 prose 规则一条去处建议。返回 (路由列表, 仍留 prose 的条数)。"""
    routes = []
    for x in reg["rules"]:
        if x["enforcement"] != "prose":
            continue
        claim = x.get("claim") or ""
        if x.get("routed_to"):
            routes.append({"id": x["id"], "dest": "done", "why": "已归位 " + x["routed_to"], "claim": claim})
            continue
        dest, why = "prose", "判断力/过程，无可判定信号"
        for d, pat, note in ROUTE_RULES:
            m = re.search(pat, claim)
            if m:
                dest, why = d, "%s（命中「%s」）" % (note, m.group(0))
                # 注册表里已写明「为什么不能自动化」的，尊重原判断，不再重复建议
                if dest == "lint" and x.get("why_prose"):
                    dest, why = "evaluated", "已评估：%s" % x["why_prose"]
                break
        routes.append({"id": x["id"], "dest": dest, "why": why, "claim": claim})
    return routes


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--strict", action="store_true", help="M3 也算失败")
    a = ap.parse_args()

    reg = json.loads(read(REG))
    agents_md = read(AGENTS) if os.path.exists(AGENTS) else ""
    ids = lint_ids()

    m1, n_reg, n_doc = M1(reg, agents_md)
    m2, n_impl, n_used = M2(reg, ids)
    m3, n_lines = M3()
    m4, days = M4(reg)
    m5 = M5(reg)
    m6 = M6(reg)

    blocking = bool(m1 or m2 or m4 or m5)
    warn = bool(m3)

    if a.json:
        sys.stdout.write(json.dumps({
            "ok": not blocking and (not warn or not a.strict),
            "M1": m1, "M2": m2, "M3": m3, "M4": m4, "M5": m5,
            "M6": [{"id": r["id"], "dest": r["dest"], "why": r["why"]} for r in m6],
            "stats": {"rules": len(reg["rules"]), "lints": len(ids),
                      "lint_in_registry": n_reg, "lint_in_doc": n_doc,
                      "app_lines": n_lines, "stale_days": days},
        }, ensure_ascii=False, indent=1))
        sys.exit(1 if (blocking or (warn and a.strict)) else 0)

    print("规则 %d 条 | lint %d 个 | 注册表引用 %d 个 | AGENTS.md 提到 %d 个"
          % (len(reg["rules"]), len(ids), n_reg, n_doc))
    print()
    for name, bad in [("M1 注册表 ↔ AGENTS.md", m1), ("M2 lint ↔ 注册表", m2), ("M4 陈旧度", m4), ("M5 规则内数字", m5)]:
        print(("  ✓ " if not bad else "  ✗ ") + name + ("" if not bad else "  %d 处" % len(bad)))
        for b in bad:
            print("      - " + b)
    print(("  ✓ " if not m3 else "  ⚠ ") + "M3 注释 ↔ 代码（%d 行扫描，%d 处可疑，需人工确认）" % (n_lines, len(m3)))
    for b in m3[:8]:
        print("      - " + b)
    if len(m3) > 8:
        print("      … 另有 %d 处" % (len(m3) - 8))
    print()
    cnt = {}
    for r in m6:
        cnt[r["dest"]] = cnt.get(r["dest"], 0) + 1
    print("M6 prose 路由（%d 条）：%s" % (len(m6), " · ".join("%s×%d" % (k, v) for k, v in sorted(cnt.items(), key=lambda kv: -kv[1]))))
    for r in m6:
        if r["dest"] != "prose":
            print("      %-8s → %-9s %s" % (r["id"], r["dest"], r["why"][:56]))
    print()
    print("结论：%s" % ("有不一致，需修" if blocking else ("一致（M3 有可疑项，人工看一眼）" if warn else "一致")))
    sys.exit(1 if (blocking or (warn and a.strict)) else 0)


if __name__ == "__main__":
    main()
