# -*- coding: utf-8 -*-
"""Millesima HK 搜索 + 750ml 变体价提取（给剩余无香港价的卡找报价）

用法：
  python _batch1/ms_gap.py                 # 跑全部目标
  python _batch1/ms_gap.py --only krug-rose

只读：不写 data.js，输出 _batch1/ms_gap_result.json 供人工核对。
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.parse

from curl_cffi import requests as cr

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "ms_gap_result.json")
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
BASE = "https://www.millesima.com.hk"

# 卡 id → (搜索词, 标题必须命中[小写], 说明, 优先命中[有则优先, 如版次/年份])
TARGETS = {
    "louis-roederer-collection-242": ("Roederer 242", ["collection 242"], "Collection 242 NV", ["242"]),
    "krug-rose": ("Krug Rose", ["krug", "ros"], "Krug Rosé 29ème", ["29"]),
    "lanson-noble-cuvee": ("Lanson Noble 2008", ["lanson", "noble"], "Noble Cuvée 2008", ["2008"]),
    "egly-ouriet-les-vignes-de-vrigny": ("Egly Ouriet Vrigny", ["egly", "vrigny"], "Vrigny", []),
    "cedric-bouchard-roses-de-jeanne": ("Bouchard Val Vilaine", ["val vilaine"], "Val Vilaine", ["2018"]),
    "savart-louverture": ("Savart Ouverture", ["savart", "ouverture"], "L'Ouverture", []),
    "pierre-peters-reserve-oger": ("Pierre Peters Oger", ["peters", "oger"], "Réserve Oger", []),
    "ulysse-collin-les-pierrieres": ("Ulysse Collin Pierrieres", ["collin", "pierr"], "Les Pierrières", []),
    "delta-louis-roederer-vintage-2015": ("Roederer Vintage 2015", ["roederer", "vintage"], "Vintage 2015", ["2015"]),
    "pjf-charles-dufour-13": ("Charles Dufour", ["dufour"], "Bulles de Comptoir #13", []),
    "pjf-bruno-paillard-2012": ("Bruno Paillard 2012", ["paillard"], "Brut Millésimé 2012", ["2012"]),
}


def get(url, timeout=40):
    return cr.get(url, impersonate="chrome", timeout=timeout,
                  headers={"User-Agent": UA}).text


def search_links(term, limit=8):
    """搜索页 → 同站商品详情页链接（去重、去分类页）"""
    h = get(BASE + "/search?searchTerm=" + urllib.parse.quote(term))
    links = re.findall(r'href="(/(?:champagne|vin|spirit)[^"]*?-\d{4}\.html)"', h)
    out, seen = [], set()
    for l in links:
        if l in seen:
            continue
        seen.add(l)
        out.append(l)
        if len(out) >= limit:
            break
    return out


def _rsc_buffer(h):
    """Next.js RSC 负载（self.__next_f.push 里的字符串）拼成完整文本。
    Millesima 商品页的 JSON-LD 不一定以 <script type=ld+json> 输出（部分页 0 个），
    但 RSC 里一定有 ProductGroup + hasVariant。"""
    chunks = re.findall(r'self\.__next_f\.push\(\[\s*1\s*,\s*"((?:[^"\\]|\\.)*)"\s*\]\)', h)
    buf = ""
    for c in chunks:
        try:
            buf += json.loads('"' + c + '"')
        except Exception:
            pass
    return buf


def _variants(buf):
    """从 RSC 文本里截出 "hasVariant":[...] 并解析成 list"""
    i = buf.find('"hasVariant":[')
    if i < 0:
        return []
    start = buf.index("[", i)
    depth, in_str, esc = 0, False, False
    for j in range(start, len(buf)):
        ch = buf[j]
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == '"':
                in_str = False
            continue
        if ch == '"':
            in_str = True
        elif ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                try:
                    return json.loads(buf[start:j + 1])
                except Exception:
                    return []
    return []


def page_info(path):
    """商品页 → (标题, 750ml 变体 {price, avail, url}, 全部变体)"""
    h = get(BASE + path)
    t = re.search(r"<title>(.*?)</title>", h, re.S)
    title = t.group(1).strip() if t else ""

    raw = _variants(_rsc_buffer(h))
    if not raw:                       # 兜底：少数页仍有 ld+json
        for ld in re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', h):
            if '"hasVariant"' in ld:
                try:
                    raw = json.loads(ld).get("hasVariant") or []
                except Exception:
                    raw = []
                break

    variants = []
    for v in raw:
        o = v.get("offers") or {}
        av = str(o.get("availability") or "")
        variants.append({
            "size": v.get("size", ""),
            "price": o.get("price"),
            "avail": "有货" if "InStock" in av and "OutOfStock" not in av else
                     ("无货" if "OutOfStock" in av else (av.rsplit("/", 1)[-1] or "?")),
            "url": o.get("url", ""),
        })

    btl = None
    for v in variants:
        if str(v["size"]).upper().replace(" ", "") in ("75CL", "75CL."):
            btl = v
            break
    return title, btl, variants


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    a = ap.parse_args()

    res = {}
    for cid, (term, kws, desc, prefer) in TARGETS.items():
        if a.only and cid != a.only:
            continue
        t0 = time.time()
        try:
            links = search_links(term)
        except Exception as e:
            print(f"✗ {cid:<38} 搜索失败 {str(e)[:50]}")
            res[cid] = {"error": str(e)[:80]}
            continue

        cands = []
        scanned = []
        for l in links[:7]:
            try:
                title, btl, variants = page_info(l)
            except Exception as e:
                scanned.append({"url": l, "err": str(e)[:40]})
                continue
            ok = all(k in title.lower() for k in kws)
            scanned.append({"url": l, "title": title[:80], "match": ok,
                            "bottle": btl, "variants": variants})
            if ok and btl:
                # 优先关键词命中排在前面；同分按价格升序
                pref_hit = any(p.lower() in title.lower() for p in prefer) if prefer else True
                cands.append((0 if pref_hit else 1, btl["price"] or 9e9,
                              {"url": BASE + l, "title": title, **btl}))
            time.sleep(1)

        cands.sort(key=lambda x: (x[0], x[1]))
        picked = cands[0][2] if cands else None

        res[cid] = {"term": term, "desc": desc, "picked": picked, "scanned": scanned}
        if picked:
            print(f"✅ {cid:<38} {desc:<26} HK${picked['price']:<9} {picked['avail']:<6} {picked['title'][:46]}")
        else:
            why = "无 750ml 档" if any(s.get("match") and not s.get("bottle") for s in scanned) else "无匹配商品"
            print(f"✗  {cid:<38} {desc:<26} {why}  (扫 {len(scanned)} 页, {time.time()-t0:.0f}s)")

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    ok = sum(1 for v in res.values() if v.get("picked"))
    print(f"\n有 750ml 报价 {ok}/{len(res)} → {OUT}")


if __name__ == "__main__":
    main()
