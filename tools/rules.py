#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""rules.py —— 口径单一事实源的 Python 薄封装

与 rules.js 一一对应。两者必须对同一批用例给出**完全一致**的结论，
由 test_rules.js 断言。

优先读 rules.json；没有则回退 rules.template.json。

用法：
    import rules as R
    R.is_single_unit("某酒 750ml")   # True
    R.price_ok(102, 100)             # (True, 2.0)
    R.has_risk("首付款 ¥326")         # False
    R.has_risk("整箱折算")            # True
"""
import datetime
import json
import os
import re

_DIR = os.path.dirname(os.path.abspath(__file__))
_A = os.path.join(_DIR, "rules.json")
_B = os.path.join(_DIR, "rules.template.json")
# RULES_FILE 显式覆盖（复用别的口径文件时用，如 RULES_FILE=../_batch1/rules.json）
FILE = os.path.abspath(os.environ["RULES_FILE"]) if os.environ.get("RULES_FILE") else (_A if os.path.exists(_A) else _B)

_cache = None


def load():
    global _cache
    if _cache is not None:
        return _cache
    with open(FILE, encoding="utf8") as f:
        raw = json.load(f)
    p = raw.get("patterns") or {}
    _cache = {
        "raw": raw,
        "file": os.path.basename(FILE),
        "accept": [re.compile(x, re.I) for x in p.get("accept", [])],
        "reject": [re.compile(x, re.I) for x in p.get("reject", [])],
        "risk": [re.compile(x, re.I) for x in p.get("risk", [])],
    }
    return _cache


def is_single_unit(title):
    """规格判断：accept 至少命中一个，且 reject 一个都没命中"""
    t = "" if title is None else str(title)
    c = load()
    if any(r.search(t) for r in c["reject"]):
        return False
    return any(r.search(t) for r in c["accept"])


def price_ok(price, ref):
    """价差是否在容差内 → (是否通过, 实际价差百分比)"""
    try:
        a, b = float(price), float(ref)
    except (TypeError, ValueError):
        return (False, None)
    if b <= 0:
        return (False, None)
    pct = abs(a - b) / b * 100
    return (pct <= load()["raw"]["tolerance"]["pricePct"], round(pct, 2))


def has_risk(text):
    """是否含风险词（这些卡不该给'谁更便宜'的结论）"""
    t = "" if text is None else str(text)
    return any(r.search(t) for r in load()["risk"])


# ---- 序数 ↔ 日期（锚点校验在 self_check）----
_EPOCH = datetime.date(1, 1, 1)


def iso_to_date_ordinal(iso):
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})$", str(iso or ""))
    if not m:
        return None
    d = datetime.date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
    return (d - _EPOCH).days + 1


def date_ordinal_to_iso(n):
    if n is None:
        return None
    try:
        n = int(n)
    except (TypeError, ValueError):
        return None
    return (_EPOCH + datetime.timedelta(days=n - 1)).isoformat()


def self_check():
    """自检：正则可编译 + 锚点对得上 + 必填段存在"""
    c = load()
    errs = []
    raw = c["raw"]
    if not raw.get("unit") or not isinstance(raw["unit"].get("size"), (int, float)):
        errs.append("unit.size 缺失或非数字")
    if not isinstance((raw.get("tolerance") or {}).get("pricePct"), (int, float)):
        errs.append("tolerance.pricePct 缺失")
    do = raw.get("dateOrdinal") or {}
    if do.get("anchorOrdinal") and do.get("anchorDate"):
        got = iso_to_date_ordinal(do["anchorDate"])
        if got != do["anchorOrdinal"]:
            errs.append(f"dateOrdinal 锚点不符：{do['anchorDate']} → {got}，期望 {do['anchorOrdinal']}")
    if do.get("verifyOrdinal") and do.get("verifyDate"):
        got = iso_to_date_ordinal(do["verifyDate"])
        if got != do["verifyOrdinal"]:
            errs.append(f"dateOrdinal 校验点不符：{do['verifyDate']} → {got}，期望 {do['verifyOrdinal']}")
    return {"ok": len(errs) == 0, "errors": errs, "file": c["file"]}


if __name__ == "__main__":
    import sys

    # 供 test_rules.js 调用：从命令行读用例，输出结论 JSON
    if "--cases" in sys.argv:
        cases = json.loads(sys.argv[sys.argv.index("--cases") + 1])
        out = {
            "file": os.path.basename(FILE),
            "single": {t: is_single_unit(t) for t in cases.get("single", [])},
            "price": [list(price_ok(a, b)) for a, b in cases.get("price", [])],
            "risk": {t: has_risk(t) for t in cases.get("risk", [])},
            "ord": {d: iso_to_date_ordinal(d) for d in cases.get("ord", [])},
        }
        print(json.dumps(out, ensure_ascii=False))
        sys.exit(0)

    r = self_check()
    print(f"rules 文件：{r['file']}")
    print(("✓ 自检通过" if r["ok"] else "✗ " + "; ".join(r["errors"])))
    # 快速演示
    for t in ["某酒 750ml", "某酒 1.5L magnum", "某酒 3L", "某酒 半瓶"]:
        print(f"  is_single_unit({t!r}) = {is_single_unit(t)}")
    print(f"  price_ok(102,100) = {price_ok(102, 100)}")
    print(f"  price_ok(110,100) = {price_ok(110, 100)}")
    print(f"  has_risk('整箱折算') = {has_risk('整箱折算')}")
    print(f"  iso_to_date_ordinal('2026-12-12') = {iso_to_date_ordinal('2026-12-12')}")
