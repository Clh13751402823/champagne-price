# -*- coding: utf-8 -*-
"""rules.py —— 口径常量的 Python 封装（单一事实源是 rules.json）

为什么要有这个文件（2026-12-15）：
  本轮我三次用"自己顺手写的判断"代替口径，三次都错：
    ① 用 x.img 查图片 → 误判"86 款全无图"（真实字段是 image）
    ② 映射分析只看 variants[0].price、不看 available → 误判"3 个可新增映射"（实际全部无货）
    ③ 用宽松的 catalog 口径统计"120 个香槟" → 采集器实际只认 56 个
  统一到这里，Python 与 Node 读同一份 rules.json，不会再出现两边口径不一致。

用法：
    import rules
    rules.is_single_bottle_750("Louis Roederer Cristal 2009 (1*75cl)")   # True
    rules.price_ok(1900, 1900)                                           # (True, 0.0)
"""
import json
import os
import re

_HERE = os.path.dirname(os.path.abspath(__file__))
_R = None


def load():
    """读 rules.json（缓存）"""
    global _R
    if _R is None:
        with open(os.path.join(_HERE, "rules.json"), encoding="utf8") as f:
            _R = json.load(f)
    return _R


def is_single_bottle_750(title):
    """标题是否为单瓶 750ml（排除大瓶/整箱/未标规格）。
    注意：未标规格返回 False —— 宁可漏采，不可错采（口径红线）。"""
    t = str(title or "")
    pats = load()["singleBottlePatterns"]
    if any(re.search(x, t, re.I) for x in pats["reject"]):
        return False
    return any(re.search(x, t, re.I) for x in pats["accept"])


def price_ok(price, card_hk_price):
    """价格是否在容差内（默认 ≤3%）。返回 (是否通过, 差异百分比)。
    价格为 0/None 时返回 (False, None)。"""
    try:
        p = float(price)
        c = float(card_hk_price)
    except (TypeError, ValueError):
        return False, None
    if p <= 0 or c <= 0:
        return False, None
    pct = abs(p - c) / c * 100
    return pct <= load()["spec"]["priceTolPct"], round(pct, 2)


def date_iso(ordinal):
    """把 history.js 的 dateOrdinal 转成 YYYY-MM-DD。
    基准：距 0001-01-01 的天数 + 1（不是 Excel 的 1899 基准，也不是 Unix 1970）。"""
    from datetime import date, timedelta
    d = load()["dateOrdinal"]
    base = date(2000, 1, 1)
    return (base + timedelta(days=int(ordinal) - int(d["anchorOrdinal"]))).isoformat()


def self_check():
    """锚点自检：基准一旦变了要立刻发现，不能静默算错日期。"""
    d = load()["dateOrdinal"]
    got = date_iso(d["verifyOrdinal"])
    ok = got == d["verifyDate"]
    return ok, f"ord {d['verifyOrdinal']} → {got}（期望 {d['verifyDate']}）"


if __name__ == "__main__":
    print("单瓶750:", is_single_bottle_750("Louis Roederer Cristal 2009 (1*75cl)"))
    print("大瓶:", is_single_bottle_750("Salon 1999 (1*M)"))
    print("未标:", is_single_bottle_750("Krug Grande Cuvee"))
    print("价格:", price_ok(1900, 1900), price_ok(2100, 1900))
    print("锚点:", self_check())
