#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
diff_collect.py —— 香槟采集变动对比（今日 vs 上次）
用法（系统 Python）：
  SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
  "$SYS" diff_collect.py --today collect_scrapling_2026-12-12_A.json --prev collect_scrapling_2026-12-11_A.json
  "$SYS" diff_collect.py --today X.json                      # 无基线时只出当日快照
输出：stdout 打印变动清单（涨/跌/新增/消失），可选 --json 存文件。
匹配键：site + 归一化 title（去空格/ID/年份外的噪声），同站同款视为一条。
价格解析：'HK$ 4,640' / '5050.00' / 'HK$1,280.00' → float（去币种符号/逗号）。
纪律：只报能对上同 key 的变动；对上但一天内同价记「持平」；不复核口径。
"""
import argparse, json, re, os
from datetime import date as _date


def parse_price(v):
    """'HK$ 4,640' / '5050.00' / '¥1,280' → float or None"""
    if v is None:
        return None
    s = str(v)
    m = re.search(r"([0-9][0-9,]*\.?[0-9]*)", s)
    if not m:
        return None
    try:
        return float(m.group(1).replace(",", ""))
    except ValueError:
        return None


def norm_title(t):
    """归一化标题做匹配键：小写、去产品ID前缀、压空格、去标点"""
    t = (t or "").lower()
    t = re.sub(r"^\d+\s+", "", t)          # 去 VGC 产品 ID 前缀
    t = re.sub(r"[^a-z0-9\u4e00-\u9fff]+", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def key_of(p):
    return (p.get("site", ""), norm_title(p.get("title", "")))


def load(path):
    with open(path, encoding="utf8") as f:
        d = json.load(f)
    # 兼容单 tier 结构和 {"products":[...]} 顶层
    return d.get("products", d if isinstance(d, list) else [])


# 2026-12-24：变动噪声阈值。实测 openbottle.com.hk 连续两天把 17/18 条商品
# 齐步下调 0.2%~0.4%（Shopify 返回的 price 字段本身变了）——是站点按汇率重算
# 零售价，不是市场行为。低于此阈值的变动归入 tiny 桶，不报涨跌、不列明细。
NOISE_PCT = 0.5


def diff(today, prev, noise_pct=NOISE_PCT):
    tmap = {key_of(p): p for p in today}
    pmap = {key_of(p): p for p in prev}
    up, down, new, gone, flat, tiny = [], [], [], [], [], []
    for k, p in tmap.items():
        tp = parse_price(p.get("price"))
        if k not in pmap:
            new.append((p, tp)); continue
        pp = parse_price(pmap[k].get("price"))
        if tp is None or pp is None:
            flat.append((p, tp, pp, "价格无法解析，不判涨跌")); continue
        if abs(tp - pp) < 0.01:
            flat.append((p, tp, pp, "持平")); continue
        pct = round((tp - pp) / pp * 100, 1) if pp else None
        row = (p, pp, tp, pct)
        if pct is not None and abs(pct) < noise_pct:
            tiny.append(row)          # 价格源重算，非市场变动
            continue
        (up if tp > pp else down).append(row)
    for k, p in pmap.items():
        if k not in tmap:
            gone.append(p)
    return up, down, new, gone, flat, tiny


def fmt(p, pp, tp, pct):
    sign = "+" if pct is None or pct >= 0 else ""
    pct_s = f"{sign}{pct}%" if pct is not None else "?"
    return f"{p.get('site','')} | {p.get('title','')[:44]} | {pp} → {tp} ({pct_s}) | {p.get('url','')}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--today", required=True)
    ap.add_argument("--prev", default=None)
    ap.add_argument("--json", default=None, help="可选的 JSON 输出路径")
    ap.add_argument("--ignore-site-change", action="store_true",
                    help="基线里没有的站点，其条目不计入'新增'（采集范围变更时用，2026-12-13 加）")
    args = ap.parse_args()

    today = load(args.today)
    print(f"今日 {args.today}: {len(today)} 条")
    if not args.prev:
        print("无 --prev 基线，仅出当日快照（不做变动判断）")
        return

    prev = load(args.prev)
    print(f"基线 {args.prev}: {len(prev)} 条\n")
    up, down, new, gone, flat, tiny = diff(today, prev)

    # 采集范围变更保护：新接入的站点，其条目不算"新增在售"（否则 4 站→9 站会误报 83 条新增）
    if args.ignore_site_change:
        prev_sites = {p.get("site") for p in prev if p.get("site")}
        today_sites = {p.get("site") for p in today if p.get("site")}
        added = today_sites - prev_sites
        if added:
            before = len(new)
            new = [x for x in new if x[0].get("site") not in added]
            print(f"[范围变更] 新接入站点 {len(added)} 个：{', '.join(sorted(added))}")
            print(f"[范围变更] 这些站点的 {before - len(new)} 条不计入'新增'（避免误判为新上架）\n")
        else:
            print("[范围变更] 今日站点与基线一致，无需过滤\n")

    print(f"== 涨 ({len(up)}) ==")
    for p, pp, tp, pct in sorted(up, key=lambda x: -(x[3] or 0)):
        print("  " + fmt(p, pp, tp, pct))
    print(f"\n== 跌 ({len(down)}) ==")
    for p, pp, tp, pct in sorted(down, key=lambda x: (x[3] or 0)):
        print("  " + fmt(p, pp, tp, pct))
    if tiny:
        _st = {}
        for _p, _pp, _tp, _pct in tiny:
            _k = _p.get("site", "")
            _st[_k] = _st.get(_k, 0) + 1
        print(f"\n== 微调 <{NOISE_PCT}%（{len(tiny)} 条，价格源重算，不报涨跌）==")
        for _k, _n in sorted(_st.items(), key=lambda x: -x[1]):
            print(f"  {_k}: {_n} 条")
    print(f"\n== 新增在售 ({len(new)}) ==")
    for p, tp in new:
        print(f"  {p.get('site','')} | {p.get('title','')[:44]} | {tp} | {p.get('url','')}")
    print(f"\n== 消失/下架 ({len(gone)}) ==")
    for p in gone:
        print(f"  {p.get('site','')} | {p.get('title','')[:44]} | 基线有今日无（需人工复核是否下架）")
    print(f"\n== 持平/无法判 ({len(flat)}) ==")
    for p, tp, pp, why in flat[:20]:
        print(f"  {p.get('site','')} | {p.get('title','')[:40]} | {why}")
    if len(flat) > 20:
        print(f"  …（其余 {len(flat)-20} 条略）")

    summary = {"date": _date.today().isoformat(), "today_count": len(today), "prev_count": len(prev),
               "up": len(up), "down": len(down), "new": len(new), "gone": len(gone), "flat": len(flat)}
    print("\n汇总:", json.dumps(summary, ensure_ascii=False))
    if args.json:
        with open(args.json, "w", encoding="utf8") as f:
            json.dump({"summary": summary,
                       "up": [{"site": p.get("site"), "title": p.get("title"), "prev": pp, "now": tp, "pct": pct, "url": p.get("url")} for p, pp, tp, pct in up],
                       "down": [{"site": p.get("site"), "title": p.get("title"), "prev": pp, "now": tp, "pct": pct, "url": p.get("url")} for p, pp, tp, pct in down],
                       "new": [{"site": p.get("site"), "title": p.get("title"), "price": tp, "url": p.get("url")} for p, tp in new],
                       "gone": [{"site": p.get("site"), "title": p.get("title"), "url": p.get("url")} for p in gone]},
                      f, ensure_ascii=False, indent=2)
        print("→ " + args.json)


if __name__ == "__main__":
    main()
