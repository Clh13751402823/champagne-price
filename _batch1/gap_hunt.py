# -*- coding: utf-8 -*-
"""在现有 Shopify / WooCommerce 站的全量商品里，搜 14 张"无香港价"的卡

用法：
  python _batch1/gap_hunt.py            # 全站搜
  python _batch1/gap_hunt.py --only krug-rose

只读：不写 data.js，输出 _batch1/gap_hunt_result.json
"""
import argparse
import html as _html
import json
import os
import re
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, "gap_hunt_result.json")

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

SHOPIFY = [
    "ginsbergchan.com", "twomoreglasses.com", "hkonlinewineshop.com", "kingswine.hk",
    "openbottle.com.hk", "thevintageclub.hk", "jebsenwinesandspirits.com",
    "cellar-door.wine", "mywineman.com",
    "lyndhurstwine.com", "burgundycave.com", "winecenturyhk.com",
    "altayawines.com", "finewineasia.com",
]

# 卡 id → (必含关键词列表, 说明)；关键词全部小写，命中规则：全部关键词都出现在 title 里
TARGETS = {
    "louis-roederer-collection-242": (["roederer", "242"], "Collection 242 NV"),
    "krug-rose": (["krug", "rose"], "Krug Rosé"),
    "bollinger-rd": (["bollinger", "rd"], "R.D. 2008"),
    "lanson-noble-cuvee": (["lanson", "noble"], "Noble Cuvée 2008"),
    "egly-ouriet-les-vignes-de-bisseuil": (["egly", "bisseuil"], "Bisseuil"),
    "egly-ouriet-les-vignes-de-vrigny": (["egly", "vrigny"], "Vrigny"),
    "cedric-bouchard-roses-de-jeanne": (["bouchard"], "Roses de Jeanne / Val Vilaine"),
    "savart-louverture": (["savart"], "L'Ouverture"),
    "pierre-peters-reserve-oger": (["peters"], "Réserve Oger"),
    "ulysse-collin-les-pierrieres": (["collin", "pierr"], "Les Pierrières"),
    "delta-delamotte-blanc-de-blancs": (["delamotte"], "Blanc de Blancs NV"),
    "delta-louis-roederer-vintage-2015": (["roederer", "2015"], "Vintage 2015"),
    "pjf-charles-dufour-13": (["dufour"], "Bulles de Comptoir"),
    "pjf-bruno-paillard-2012": (["paillard"], "Brut Millésimé 2012"),
    # 2026-12-18：香港暂无在售（台账只记在这里，不写进用户可见的 hk.note），进港后这里能第一时间扫到
    "egly-ouriet-brut-rose": (["egly", "rose"], "Brut Rosé Grand Cru"),
    "egly-ouriet-les-bussets": (["egly", "bussets"], "Les Bussets BdB"),
    # 2026-12-18 Selosse：香港暂无在售（台账只记在这里，不写进用户可见的 hk.note）
    "jacques-selosse-vo": (["selosse", "v.o."], "V.O. Version Originale"),
    "jacques-selosse-substance": (["selosse", "substance"], "Substance (Solera)"),
    "jacques-selosse-sous-le-mont": (["selosse", "sous le mont"], "Sous le Mont"),
    "jacques-selosse-les-chantereines": (["selosse", "chantereines"], "Les Chantereines"),
    "jacques-selosse-les-carelles": (["selosse", "carelles"], "Les Carelles（勿取 Leclerc-Briant）"),
    "jacques-selosse-chemin-de-chalons": (["selosse", "chemin"], "Chemin de Chalons"),
    "jacques-selosse-la-cote-faron": (["selosse", "faron"], "La Cote Faron"),
    "jacques-selosse-le-bout-du-clos": (["selosse", "bout"], "Le Bout du Clos"),
    # 2026-12-18 Larmandier-Bernier：Special Club 香港无挂单
    "larmandier-bernier-special-club": (["larmandier", "special club"], "Special Club（Trait d'Union）"),
}


def fetch(url, timeout=20):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf8", "ignore")


def catalog(host):
    """抓一个 Shopify 站的全量商品 → [(title, price, available, url)]"""
    out, page = [], 1
    while page <= 10:
        try:
            raw = fetch(f"https://{host}/products.json?limit=250&page={page}")
            arr = json.loads(raw).get("products", [])
        except Exception as e:
            print(f"  {host} page{page} FAIL {str(e)[:50]}", flush=True)
            break
        if not arr:
            break
        for p in arr:
            v = (p.get("variants") or [{}])[0]
            title = _html.unescape(p.get("title", ""))
            try:
                price = float(v.get("price") or 0)
            except ValueError:
                price = 0.0
            out.append({
                "title": title,
                "price": price,
                "available": bool(v.get("available")),
                "url": f"https://{host}/products/{p.get('handle','')}",
            })
        page += 1
        time.sleep(0.3)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    a = ap.parse_args()

    t0 = time.time()
    print(f"抓 {len(SHOPIFY)} 个 Shopify 站的全量商品…", flush=True)
    cats = {}
    with ThreadPoolExecutor(max_workers=5) as ex:
        futs = {ex.submit(catalog, h): h for h in SHOPIFY}
        for f in futs:
            h = futs[f]
            try:
                cats[h] = f.result()
            except Exception as e:
                print(f"  {h} FAIL {str(e)[:50]}", flush=True)
                cats[h] = []
            print(f"  {h:<32} {len(cats[h]):5} 商品", flush=True)
    total = sum(len(v) for v in cats.values())
    print(f"共 {total} 商品，{time.time()-t0:.0f}s\n", flush=True)

    res = {}
    for cid, (kws, desc) in TARGETS.items():
        if a.only and cid != a.only:
            continue
        hits = []
        for host, items in cats.items():
            for it in items:
                t = it["title"].lower()
                if all(k in t for k in kws):
                    hits.append({"site": host, **it})
        hits.sort(key=lambda x: (not x["available"], x["price"]))
        res[cid] = hits
        flag = "✅" if hits else "✗ "
        print(f"{flag} {cid:<38} {desc:<28} 命中 {len(hits)}")
        for h in hits[:4]:
            print(f"      HK${h['price']:<9.0f} {'有货' if h['available'] else '无货'} {h['site']:<22} {h['title'][:52]}")

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    ok = sum(1 for v in res.values() if v)
    print(f"\n有候选 {ok}/{len(res)} → {OUT}")


if __name__ == "__main__":
    main()
