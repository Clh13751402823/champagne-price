# -*- coding: utf-8 -*-
"""非 750ml 香槟专项采集（只读，产出清单供人工核对映射）

用法：
  python _batch1/size_collect.py            # 全站扫
  python _batch1/size_collect.py --only bidvino.com

产出 _batch1/size_items.json：[{site,title,price,size,url,available}]
整箱（6/12 瓶、OWC）仍排除 —— 口径不同，不能与单瓶并列。
"""
import argparse
import html as _html
import json
import os
import re
import sys
import time

from curl_cffi import requests as cr

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scrap_collect as sc          # 复用 KW / NOT_CHAMPAGNE / CASE_RE / parse_size

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "size_items.json")
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

SHOPS = [s for s, _ in sc.SHOPIFY] + ["winecenturyhk.com"]
WOO = list(sc.C_WOO)


def get_json(url, tries=3):
    for i in range(tries):
        try:
            r = cr.get(url, impersonate="chrome", timeout=45,
                       headers={"User-Agent": UA})
            if r.status_code == 429:
                time.sleep(12 * (i + 1))
                continue
            if r.status_code != 200:
                return None, f"HTTP {r.status_code}"
            return r.json(), None
        except Exception as e:
            time.sleep(3)
            if i == tries - 1:
                return None, str(e)[:60]
    return None, "429"


def keep(title, price, url, site):
    """只留"香槟 + 非 750ml + 非整箱 + 有价"的条目"""
    if not sc.KW.search(title) or sc.NOT_CHAMPAGNE.search(title):
        return None
    if sc.CASE_RE.search(title):          # 整箱仍排除
        return None
    sz = sc.parse_size(title)
    if sz == 750:
        return None
    try:
        p = float(price)
    except (TypeError, ValueError):
        return None
    if p <= 0:
        return None
    return {"site": site, "title": _html.unescape(title), "price": p,
            "size": sz, "url": url, "available": True}


def scan_shopify(host):
    out, page = [], 1
    while page <= 10:
        data, err = get_json(f"https://{host}/products.json?limit=250&page={page}")
        if data is None:
            if err != "429":
                print(f"  {host} p{page} {err}", flush=True)
            break
        arr = data.get("products", [])
        if not arr:
            break
        for p in arr:
            v = [x for x in (p.get("variants") or []) if x.get("available")]
            if not v:
                continue
            it = keep(p.get("title", ""), v[0].get("price"),
                      f"https://{host}/products/{p.get('handle','')}", host)
            if it:
                out.append(it)
        page += 1
        time.sleep(0.6)
    return out


def scan_woo(host):
    out, page = [], 1
    while page <= 8:
        data, err = get_json(f"https://{host}/wp-json/wc/store/products?per_page=100&page={page}")
        if data is None:
            if err != "429":
                print(f"  {host} p{page} {err}", flush=True)
            break
        if not isinstance(data, list) or not data:
            break
        for p in data:
            if not p.get("is_in_stock"):
                continue
            pr = (p.get("prices") or {}).get("price")
            minor = (p.get("prices") or {}).get("currency_minor_unit", 2)
            try:
                price = int(pr) / (10 ** int(minor))
            except (TypeError, ValueError):
                continue
            it = keep(p.get("name", ""), price, p.get("permalink", ""), host)
            if it:
                out.append(it)
        page += 1
        time.sleep(0.6)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    a = ap.parse_args()

    items, failed = [], []
    t0 = time.time()
    for h in SHOPS:
        if a.only and h != a.only:
            continue
        got = scan_shopify(h)
        print(f"  {h:28} 非750ml {len(got)}", flush=True)
        if not got:
            failed.append(h)
        items += got
        time.sleep(1.2)
    for h in WOO:
        if a.only and h != a.only:
            continue
        got = scan_woo(h)
        print(f"  {h:28} 非750ml {len(got)}", flush=True)
        items += got
        time.sleep(1.2)

    # 同站同标题去重
    seen, uniq = set(), []
    for it in items:
        k = (it["site"], it["title"])
        if k in seen:
            continue
        seen.add(k)
        uniq.append(it)

    json.dump(uniq, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    by = {}
    for it in uniq:
        by[it["size"]] = by.get(it["size"], 0) + 1
    print(f"\n合计 {len(uniq)} 条 / {time.time()-t0:.0f}s | 容量分布 {by} → {OUT}")
    if failed:
        print("空结果站（可能 429，稍后重跑）:", ", ".join(failed))


if __name__ == "__main__":
    main()
