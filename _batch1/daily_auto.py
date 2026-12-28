#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""daily_auto.py —— 每日最小采集（只跑 curl_cffi 直连的 Shopify 站）

背景（2026-12-15）：
  scrapling 顶层 import playwright_blocker，该包在 PyPI 已下架 → 整个 scrapling 不可用。
  daily.py 的 A/B/C 档大面积走 stealth，会逐站超时且最终无产出；
  但历史曲线只需要"每天多一个点"，Shopify 的 products.json 用 curl_cffi 直连即可（实测 2 秒/站）。

用法：
  SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
  "$SYS" _batch1/daily_auto.py                  # 默认今天
  "$SYS" _batch1/daily_auto.py --date 2026-12-15

产出：
  _batch1/_shopify_<日期>.json   （采集原始数据，供次日比对）
  history.js                     （重建，页面读）

退出码：0 成功（含"今天没有新数据"），1 采集完全失败。

2026-12-28 合并：定时任务已删除（调度只留 08:00 的 daily.py —— ac 档已含同一批 5 站
Shopify 直连 + history_store --record）。本脚本改为**手动兜底**：daily.py 采集异常时
单独补 `_shopify_<日期>.json` 与历史点。
"""
import argparse
import json
import os
import sys
from datetime import date as _date

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

import scrap_collect as sc          # noqa: E402
import history_store as hs          # noqa: E402


def report_missing(day):
    """映射卡未记录今日点的原因分类：无货 / 未命中（只读诊断，不改口径、不写库）"""
    mp = json.load(open(os.path.join(HERE, "map_collect.json"), encoding="utf8")).get("mapping", {})
    prods = []
    for fn in (f"collect_scrapling_{day}_ac.json", f"_shopify_{day}.json"):
        fp = os.path.join(HERE, fn)
        if os.path.exists(fp):
            try:
                obj = json.load(open(fp, encoding="utf8"))
                prods += obj.get("products", obj) if isinstance(obj, dict) else obj
            except Exception:
                pass
    h = hs.load()
    oos, miss, odd = [], [], []
    for cid, spec in mp.items():
        if any(x["d"] == day for x in h.get(cid, [])):
            continue
        hit = next((p for p in prods
                    if p.get("site") == spec.get("site") and p.get("title") == spec.get("key")), None)
        if hit is None:
            miss.append((cid, spec.get("site")))
        elif hit.get("available") is False or not hs.num(hit.get("price")):
            oos.append((cid, hit.get("site")))
        else:
            odd.append((cid, hit.get("site"), hit.get("price")))
    print(f"      缺口 {len(oos)+len(miss)+len(odd)} 张：无货 {len(oos)} / 未命中 {len(miss)} / 有货未记录 {len(odd)}")
    if oos:
        print("        无货: " + "、".join(f"{c}({s})" for c, s in oos[:12])
              + (" 等" if len(oos) > 12 else ""))
    if miss:
        print("        未命中: " + "、".join(f"{c}({s})" for c, s in miss[:12])
              + (" 等" if len(miss) > 12 else ""))
    if odd:
        print("        有货未记录(异常，需查): " + "、".join(f"{c}@{p}" for c, s, p in odd))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", default=_date.today().isoformat())
    a = ap.parse_args()
    day = a.date

    out, gaps = sc.collect_c_shopify(day)
    print(f"[1/3] 采集 {len(out)} 条（{day}）")
    for g in gaps:
        print(f"      gap: {g.get('channel')} — {str(g.get('reason'))[:70]}")
    if not out:
        print("      采集为空，终止（无数据可记录）")
        return 1

    p = os.path.join(HERE, f"_shopify_{day}.json")
    json.dump(out, open(p, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print(f"[2/3] 已存 {os.path.basename(p)}")

    n = hs.record(day)
    print(f"[3/3] 记录 {n} 张卡")
    hs.build_js()

    h = hs.load()
    ids = [k for k in h if any(x["d"] == day for x in h[k])]
    print(f"      今日有点的卡 {len(ids)} 张 | 全库覆盖 {len(h)} 张 / 总点 {sum(len(v) for v in h.values())}")
    report_missing(day)
    return 0


if __name__ == "__main__":
    sys.exit(main())
