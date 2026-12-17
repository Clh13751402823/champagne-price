#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
apply_prices.py —— 按 map_collect.json 把采集价回写到 data.js（HTML 数据源）

用法：
  "$SYS" apply_prices.py --date 2026-12-12            # dry-run，只报差异
  "$SYS" apply_prices.py --date 2026-12-12 --write    # 实际写入

只改 hk 对象里的 p（价格）和 date（日期），note/url/其他字段一律不动。
匹配：map 里 by=title → 按 (site, title) 在当天采集 JSON 里精确找。
口径不符的卡不在 map 里，永不回写（见 map_collect.json 的 excluded）。
"""
import argparse, io, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")
MAP = os.path.join(HERE, "map_collect.json")


GIFT = re.compile(r"gift\s*box|greenbox|禮盒|礼盒", re.I)

def num(v):
    m = re.search(r"[\d,]+(?:\.\d+)?", str(v))
    return float(m.group(0).replace(",", "")) if m else None


def offers_min(s, cid, hk_end):
    """从 hk 对象结束后找 hk_offers，返回最低价（2026-12-17 新增，供主价为 0 时补价）"""
    seg = s[hk_end:hk_end + 4000]
    m = re.search(r'hk_offers:\[(.*?)\]', seg, re.S)
    if not m:
        return None
    prices = [num(x) for x in re.findall(r'\bp:"([^"]+)"', m.group(1))]
    prices = [p for p in prices if p]
    return min(prices) if prices else None


def hk_span(s, cid):
    """返回该卡 hk 对象的 [start, end) 区间"""
    i = s.find(f'id:"{cid}"')
    if i < 0:
        return None
    h = s.find("hk:{", i)
    if h < 0:
        return None
    depth, j = 0, h + 3
    while j < len(s):
        if s[j] == "{":
            depth += 1
        elif s[j] == "}":
            depth -= 1
            if depth == 0:
                return h, j + 1
        j += 1
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", default="")
    ap.add_argument("--tier", default="ac")
    ap.add_argument("--write", action="store_true")
    a = ap.parse_args()

    mp = json.load(open(MAP, encoding="utf8"))
    mapping = mp["mapping"]
    if not a.date:
        cands = sorted(f for f in os.listdir(HERE)
                       if re.match(r"collect_scrapling_(\d{4}-\d{2}-\d{2})_" + a.tier + r"\.json$", f))
        if not cands:
            print("找不到采集 JSON"); sys.exit(1)
        a.date = re.search(r"(\d{4}-\d{2}-\d{2})", cands[-1]).group(1)
    cj = os.path.join(HERE, f"collect_scrapling_{a.date}_{a.tier}.json")
    prods = json.load(open(cj, encoding="utf8"))["products"]
    print(f"采集：{os.path.basename(cj)}（{len(prods)} 条）｜映射 {len(mapping)} 张卡")

    s = io.open(DATA, encoding="utf8").read()
    todo, skip = [], []
    meta = {}                  # cid → {site, url, gift}，礼盒当主价时同步渠道/链接/规格
    for cid, spec in mapping.items():
        hits = [p for p in prods if p.get("site") == spec.get("site") and p.get("title") == spec.get("key")]
        if not hits:
            skip.append((cid, "当天未采到该条目"))
            continue
        p = hits[0]
        newp = num(p.get("price"))
        if not newp:
            skip.append((cid, f"价格无法解析：{p.get('price')}"))
            continue
        span = hk_span(s, cid)
        if not span:
            skip.append((cid, "data.js 里找不到该卡或 hk 对象"))
            continue
        obj = s[span[0]:span[1]]
        m = re.search(r"\bp:([^,]+)", obj)
        oldp = num(m.group(1)) if m else None
        # 2026-12-17：采集价高于 offers 最低时，取 offers 最低（不把高价写成主价）
        # 无条件比较 —— 原写成"oldp 为 0 才检查"，结果 B 修好 3650 后 oldp≠0 就漏判了
        om = offers_min(s, cid, span[1])
        if om and newp > om:
            newp = om
        if oldp is not None and abs(oldp - newp) < 0.01:
            skip.append((cid, f"价格未变（{newp:g}）"))
            continue
        meta[cid] = {"site": p.get("site", ""), "url": p.get("url", ""),
                     "gift": bool(GIFT.search(p.get("title", "")))}
        todo.append((cid, span, oldp, newp, p.get("site")))

    if not todo:
        print("\n无需写入（全部未变/未采到）")
        for cid, why in skip:
            print(f"  - {cid}: {why}")
        return

    print(f"\n{'卡':<34}{'旧价':>12}{'新价':>12}  来源")
    for cid, _, oldp, newp, site in todo:
        pct = f"({(newp-oldp)/oldp*100:+.1f}%)" if oldp else ""
        print(f"{cid:<34}{oldp if oldp else '-':>12}{newp:>12g}  {pct} {site}")

    if not a.write:
        print(f"\n[dry-run] {len(todo)} 处待更新，加 --write 执行")
        for cid, why in skip:
            print(f"  跳过 {cid}: {why}")
        return

    # 从后往前替换，避免位移
    for cid, (hs, he), oldp, newp, site in sorted(todo, key=lambda x: -x[1][0]):
        obj = s[hs:he]
        o2 = re.sub(r"\bp:[^,]+", f"p:{int(newp) if newp == int(newp) else newp}", obj, count=1)
        mm = meta.get(cid, {})
        if mm.get("gift"):     # B 规则：礼盒当主价，渠道/链接/规格/备注一起换，否则数据自相矛盾
            if mm.get("site"):
                o2 = re.sub(r'\bm:"[^"]*"', 'm:"' + mm["site"] + '"', o2, count=1)
            if mm.get("url"):
                o2 = re.sub(r'\burl:"[^"]*"', 'url:"' + mm["url"] + '"', o2, count=1)
            if not re.search(r'spec:"[^"]*礼盒', o2):
                o2 = re.sub(r'(spec:"[^"]*)(")', r'\1（礼盒）\2', o2, count=1)
            if "礼盒当主价" not in o2:
                o2 = re.sub(r'(note:"[^"]*)(")', r'\1；2026-12-16 起改用礼盒装主价\2', o2, count=1)
        if re.search(r'\bdate:"[^"]*"', o2):
            o2 = re.sub(r'\bdate:"[^"]*"', f'date:"{a.date}"', o2, count=1)
        else:
            o2 = o2[:-1] + f', date:"{a.date}"}}'
        s = s[:hs] + o2 + s[he:]
    # 原子写：先写临时文件再 os.replace，防止写一半崩溃留下半截 data.js
    tmp = DATA + ".tmp"
    with io.open(tmp, "w", encoding="utf8") as _f:
        _f.write(s)
    os.replace(tmp, DATA)
    print(f"\n已写入 {len(todo)} 处 → data.js")
    for cid, why in skip:
        print(f"  跳过 {cid}: {why}")


if __name__ == "__main__":
    main()
