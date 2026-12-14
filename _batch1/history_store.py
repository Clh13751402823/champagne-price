#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
history_store.py —— 价格历史（比价站核心资产）

存储：_batch1/price_history.json
  {"krug-grande-cuvee":[{"d":"2026-12-01","p":1375},{"d":"2026-12-12","p":1458}]}

用法：
  "$SYS" history_store.py --record --date 2026-12-12   # 从当天采集+映射追加记录
  "$SYS" history_store.py --build-js                    # 生成根目录 history.js（页面读）

规则：同一天同一卡只保留一条（后写覆盖）；按日期升序；最多保留 730 天。
"""
import argparse, glob, io, json, os, re, sys
from datetime import date as _date

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
HIST = os.path.join(HERE, "price_history.json")
MAP = os.path.join(HERE, "map_collect.json")
HJS = os.path.join(ROOT, "history.js")


def load():
    if os.path.exists(HIST):
        try:
            return json.load(open(HIST, encoding="utf8"))
        except Exception:
            pass
    return {}


def save(h):
    for k in h:
        h[k].sort(key=lambda x: x["d"])
        if len(h[k]) > 730:
            h[k] = h[k][-730:]
    json.dump(h, open(HIST, "w", encoding="utf8"), ensure_ascii=False, indent=1)


def num(v):
    m = re.search(r"[\d,]+(?:\.\d+)?", str(v))
    return round(float(m.group(0).replace(",", "")), 2) if m else None


def record(day, tier="ac"):
    """按 map_collect.json 从当天采集 JSON 追加记录"""
    mp = json.load(open(MAP, encoding="utf8"))["mapping"]
    cj = os.path.join(HERE, f"collect_scrapling_{day}_{tier}.json")
    if os.path.exists(cj):
        prods = json.load(open(cj, encoding="utf8"))["products"]
    else:
        # 2026-12-15：scrapling 不可用时完整 ac 档跑不起来，但 Shopify 直连仍有数据，
        # 不能因为缺 ac 就整批跳过，也不能造占位文件污染 diff 基线
        prods = []
        print(f"  · 无 {os.path.basename(cj)}，仅用 _shopify_{day}.json")
    # Shopify 直连结果单独落盘，一并读入
    sf = os.path.join(HERE, f"_shopify_{day}.json")
    if os.path.exists(sf):
        try:
            prods = prods + json.load(open(sf, encoding="utf8"))
            print(f"  + 并入 _shopify_{day}.json")
        except Exception as e:
            print(f"  ! _shopify_{day}.json 读取失败：{e}")
    h = load()
    n = 0
    for cid, spec in mp.items():
        hit = next((p for p in prods
                    if p.get("site") == spec.get("site") and p.get("title") == spec.get("key")), None)
        if not hit:
            continue
        p = num(hit.get("price"))
        if not p:
            continue
        arr = h.setdefault(cid, [])
        arr = [x for x in arr if x["d"] != day]
        arr.append({"d": day, "p": p})
        h[cid] = arr
        n += 1
    save(h)
    print(f"记录 {n} 张卡 @ {day}（累计 {sum(len(v) for v in h.values())} 个数据点）")
    return n


def backfill():
    """从所有历史采集 JSON 回填（只补 map 里已确认的卡）"""
    mp = json.load(open(MAP, encoding="utf8"))["mapping"]
    h = load()
    files = sorted(glob.glob(os.path.join(HERE, "collect_scrapling_*_ac.json")) +
                   glob.glob(os.path.join(HERE, "collect_scrapling_*_all.json")))
    seen = set()
    n = 0
    for f in files:
        m = re.search(r"collect_scrapling_(\d{4}-\d{2}-\d{2})_", os.path.basename(f))
        if not m:
            continue
        day = m.group(1)
        try:
            prods = json.load(open(f, encoding="utf8"))["products"]
        except Exception:
            continue
        for cid, spec in mp.items():
            if (cid, day) in seen:
                continue
            hit = next((p for p in prods
                        if p.get("site") == spec.get("site") and p.get("title") == spec.get("key")), None)
            if not hit:
                continue
            p = num(hit.get("price"))
            if not p:
                continue
            arr = [x for x in h.get(cid, []) if x["d"] != day]
            arr.append({"d": day, "p": p})
            h[cid] = arr
            seen.add((cid, day))
            n += 1
    # 用 data.js 当前价补一个最新点（若历史里没有今天）
    save(h)
    print(f"回填 {n} 个数据点，覆盖 {len(h)} 张卡")
    return h


def build_js():
    """生成根目录 history.js：const H = {id:[[ts,price],...], ...}"""
    h = load()
    out = {}
    for cid, arr in h.items():
        pts = []
        for x in arr:
            try:
                y, m, d = [int(z) for z in x["d"].split("-")]
                pts.append([int(_date(y, m, d).toordinal()), x["p"]])
            except Exception:
                continue
        if len(pts) >= 1:
            out[cid] = pts
    js = ("/* history.js — 价格历史（由 _batch1/history_store.py --build-js 生成，勿手改）\n"
          " * 格式：{卡id: [[dateOrdinal, 价格HKD], ...]} 按日期升序\n */\n"
          "const H = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
    io.open(HJS, "w", encoding="utf8").write(js)
    print(f"history.js 已生成：{len(out)} 张卡，{os.path.getsize(HJS)} 字节")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--record", action="store_true")
    ap.add_argument("--backfill", action="store_true")
    ap.add_argument("--build-js", action="store_true")
    ap.add_argument("--date", default=_date.today().isoformat())
    ap.add_argument("--tier", default="ac")
    a = ap.parse_args()
    if a.backfill:
        backfill()
    if a.record:
        record(a.date, a.tier)
    if a.build_js or a.backfill or a.record:
        build_js()
