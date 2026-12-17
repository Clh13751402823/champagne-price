# -*- coding: utf-8 -*-
"""price.com.hk 按关键词搜索 —— 给 14 张无香港价的卡找候选商品页

用法：
  python _batch1/pc_search_gaps.py            # 搜全部
  python _batch1/pc_search_gaps.py --only krug-rose
  python _batch1/pc_search_gaps.py --limit 3  # 只搜前 3 个

只读：不写 data.js，输出 _batch1/pc_gap_candidates.json 供人工核对。
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.parse

from patchright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")
PROFILE = os.path.join(ROOT, "_archive", "_tmp", "pc_profile")
OUT = os.path.join(HERE, "pc_gap_candidates.json")
CHROME = "E:/Chrome/chrome.exe"

# 14 张无香港价的卡 → 搜索关键词（人工定，避免搜太宽）
QUERIES = [
    ("louis-roederer-collection-242", "Roederer 242"),
    ("krug-rose", "Krug Rose"),
    ("bollinger-rd", "Bollinger RD 2008"),
    ("lanson-noble-cuvee", "Lanson Noble 2008"),
    ("egly-ouriet-les-vignes-de-bisseuil", "Egly Ouriet Bisseuil"),
    ("egly-ouriet-les-vignes-de-vrigny", "Egly Ouriet Vrigny"),
    ("cedric-bouchard-roses-de-jeanne", "Roses de Jeanne Val Vilaine"),
    ("savart-louverture", "Savart Ouverture"),
    ("pierre-peters-reserve-oger", "Pierre Peters Oger"),
    ("ulysse-collin-les-pierrieres", "Ulysse Collin Pierrieres"),
    ("delta-delamotte-blanc-de-blancs", "Delamotte Blanc de Blancs"),
    ("delta-louis-roederer-vintage-2015", "Roederer Vintage 2015"),
    ("pjf-charles-dufour-13", "Charles Dufour Bulles de Comptoir"),
    ("pjf-bruno-paillard-2012", "Bruno Paillard 2012"),
]


def search(page, kw):
    """返回 [{p, title, price}] —— 搜索结果里的候选商品"""
    url = "https://www.price.com.hk/search.php?g=&q=" + urllib.parse.quote(kw)
    page.goto(url, timeout=90000, wait_until="domcontentloaded")
    page.wait_for_timeout(7000)
    body = page.inner_text("body")
    if "安全验证" in body[:300]:
        page.wait_for_timeout(15000)
        body = page.inner_text("body")
        if "安全验证" in body[:300]:
            return None, "blocked"

    # 取所有商品链接，按出现顺序去重
    items = page.evaluate("""() => {
      const out = [], seen = new Set();
      for (const a of document.querySelectorAll('a[href*="product.php?p="]')) {
        const m = (a.getAttribute('href')||'').match(/product\\.php\\?p=(\\d+)/);
        if (!m || seen.has(m[1])) continue;
        const t = (a.innerText||'').replace(/\\s+/g,' ').trim();
        if (!t || t.length < 6) continue;
        seen.add(m[1]);
        out.push({p: m[1], title: t.slice(0, 90)});
      }
      return out;
    }""")

    # 顺手取页面正文里的 HK$ 价格（粗匹配，仅供人工判断量级）
    prices = re.findall(r"HK\$\s*([\d,]{3,})", body)
    prices = [int(x.replace(",", "")) for x in prices if 100 <= int(x.replace(",", "")) < 200000]
    return items[:8], (min(prices) if prices else None)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()

    targets = [x for x in QUERIES if not a.only or x[0] == a.only]
    if a.limit:
        targets = targets[:a.limit]
    if not os.path.exists(CHROME):
        print(f"找不到 Chrome：{CHROME}"); sys.exit(1)

    res = {}
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=PROFILE, headless=False, executable_path=CHROME)
        page = ctx.pages[0] if ctx.pages else ctx.new_page()
        for i, (cid, kw) in enumerate(targets, 1):
            t = time.time()
            try:
                items, low = search(page, kw)
                if items is None:
                    print(f"[{i}/{len(targets)}] {cid:<38} BLOCKED")
                    res[cid] = {"kw": kw, "items": [], "low": None, "status": "blocked"}
                    continue
                print(f"[{i}/{len(targets)}] {cid:<38} 候选{len(items):2} 最低{low} {time.time()-t:.0f}s")
                for it in items[:4]:
                    print(f"      p={it['p']:<8} {it['title'][:62]}")
                res[cid] = {"kw": kw, "items": items, "low": low, "status": "ok"}
            except Exception as e:
                print(f"[{i}/{len(targets)}] {cid:<38} FAIL {str(e)[:60]}")
                res[cid] = {"kw": kw, "items": [], "low": None, "status": "fail"}
            time.sleep(2)
        ctx.close()

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    ok = sum(1 for v in res.values() if v["status"] == "ok" and v["items"])
    print(f"\n有候选 {ok}/{len(targets)} → {OUT}")


if __name__ == "__main__":
    main()
