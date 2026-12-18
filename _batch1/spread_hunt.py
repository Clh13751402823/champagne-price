# -*- coding: utf-8 -*-
"""给"只有 1 条香港报价"的卡补第二家 —— 让 shopSpread（跨店价差）成立

背景（2026-12-19）：跨店价差只能算 41/107 张，根因是 56 张卡的 750ml 单瓶在售报价 <2 条。
/products.json 全站 429（IP 限流），改用 /search/suggest.json 找候选 + /products/<handle>.js 复核变体。

用法：
  python _batch1/spread_hunt.py --limit 6      # 先小批验证
  python _batch1/spread_hunt.py                # 全量 56 张
  python _batch1/spread_hunt.py --only krug-rose

只读：不写 data.js，输出 _batch1/spread_hunt_result.json
"""
import argparse
import html as _html
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(HERE, "spread_targets.json")
OUT = os.path.join(HERE, "spread_hunt_result.json")

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

SHOPIFY = [
    "ginsbergchan.com", "twomoreglasses.com", "hkonlinewineshop.com", "kingswine.hk",
    "openbottle.com.hk", "thevintageclub.hk", "jebsenwinesandspirits.com",
    "cellar-door.wine", "mywineman.com", "lyndhurstwine.com", "burgundycave.com",
    "winecenturyhk.com", "altayawines.com", "finewineasia.com",
]

# house_en → 搜索关键词（suggest 的 q 用；太长会搜不到）
HOUSE_KW = {
    "Dom Pérignon": "dom perignon", "Louis Roederer": "roederer",
    "Veuve Clicquot": "veuve clicquot", "Moët & Chandon": "moet",
    "Bollinger": "bollinger", "Krug": "krug", "Salon": "salon",
    "Philipponnat": "philipponnat", "Deutz": "deutz", "Lanson": "lanson",
    "Delamotte": "delamotte", "Ruinart": "ruinart", "Bruno Paillard": "paillard",
    "Jacques Selosse": "selosse", "Egly-Ouriet": "egly", "Larmandier-Bernier": "larmandier",
    "Pierre Péters": "peters", "Charles Dufour": "dufour", "Roger Coulon": "coulon",
    "Jacquesson": "jacquesson", "Taittinger": "taittinger", "Perrier-Jouët": "perrier",
    "Laurent-Perrier": "laurent", "Charles Heidsieck": "heidsieck",
}

# 通用词不进搜索（否则召回一堆别的款）
STOP = {"brut", "nv", "grand", "cru", "blanc", "de", "noirs", "extra", "zero",
        "dosage", "the", "and", "of", "vintage", "millesime", "millesimé",
        "reserve", "réserve", "premier", "1er", "cuvee", "cuvée", "edition", "edition"}


def fetch(url, timeout=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf8", "ignore")


def suggest(host, q):
    """suggest.json → [(handle, title, price, url)]；这是唯一没被 429 的端点"""
    u = (f"https://{host}/search/suggest.json?q={urllib.parse.quote(q)}"
         f"&resources[type]=product&resources[limit]=10")
    try:
        js = json.loads(fetch(u))
    except Exception:
        return []
    prods = (((js.get("resources") or {}).get("results") or {}).get("products") or [])
    out = []
    for p in prods:
        url = p.get("url") or ""
        m = re.search(r"/products/([^/?#]+)", url)
        if not m:
            continue
        out.append({
            "handle": m.group(1),
            "title": _html.unescape(p.get("title", "")),
            "price": p.get("price"),
            "available": p.get("available"),
        })
    return out


def variants(host, handle):
    """已废弃（2026-12-19）：/products/<handle>.js 与商品页 HTML 现在都是 429，
    只有 /search/suggest.json 还放行。规格改从 suggest 返回的 title 判（见 spec_guess）。"""
    return []


def spec_guess(title):
    """从商品标题猜规格 → (kind, pack, ml)。suggest 不返回 spec，标题是唯一线索。

    2026-12-19 修：原来只判「有没有 ×N」，把 `1x37.5cl`（375ml 半瓶）也当成 750ml 单瓶，
    Deutz/Ruinart 因此混进两条半瓶报价。现在一律换算成 ml 再判。
    """
    t = title.lower()
    m = re.search(r"(\d+)\s*[x×]\s*(\d+(?:\.\d+)?)\s*(cl|ml|l)\b", t)
    if m:
        n, vol, unit = int(m.group(1)), float(m.group(2)), m.group(3)
        ml = vol * 10 if unit == "cl" else (vol if unit == "ml" else vol * 1000)
        if n > 1:
            return ("整箱", n, ml)
        return (("单瓶" if ml == 750 else "%dml" % ml), n, ml)
    m2 = re.search(r"(\d+(?:\.\d+)?)\s*(cl|ml|l)\b", t)
    if m2:
        vol, unit = float(m2.group(1)), m2.group(2)
        ml = vol * 10 if unit == "cl" else (vol if unit == "ml" else vol * 1000)
        return (("单瓶" if ml == 750 else "%dml" % ml), 1, ml)
    if re.search(r"half\s*bottle", t):
        return ("375ml", 1, 375)
    if re.search(r"magnum", t):
        return ("1500ml", 1, 1500)
    if re.search(r"case|box|coffret|lot\s*of", t):
        return ("整箱", 0, 0)
    return ("未标", 1, 0)


# 特殊版：同名但不是同一款（Basquiat 联名、礼盒、限量版），价差没有可比性
SPECIAL = re.compile(r"basquiat|limited|edition\s*limit|coffret|gift|greenbox|artist|collab", re.I)


BIG = re.compile(r"magnum|1\.5\s*l|1500\s*ml|3\s*l\b|3000|jeroboam|mathusalem|6\s*l\b", re.I)
CASE = re.compile(r"case|box|coffret|\d+\s*[x×]\s*\d|lot\s*of|\d+\s*bottle", re.I)
ML750 = re.compile(r"75\s*cl|750\s*ml|70\s*cl", re.I)


def is_750_single(vt, title):
    t = f"{vt} {title}"
    if BIG.search(t) or CASE.search(t):
        return False
    return bool(ML750.search(t)) or vt.strip() in ("", "Default Title", "N/V")


def kw_of(t):
    """卡 → (house 词, 搜索串, 必须命中的 cuvee 词, 年份 match)
    2026-12-19：搜索串带上年份 —— suggest 只返回 top10，只搜 "dom perignon" 根本拿不到 2015 那款。"""
    house = HOUSE_KW.get(t["house"], t["house"].lower())
    ce = t.get("cuvee_en") or ""
    # 年份兜底：部分卡的年份只在 id 里（moet-grand-vintage-2012 的 cuvee_en 只有 "Grand Vintage"），
    # 不兜底会把 2015 版当成 2012 版收进来
    year = (re.search(r"\b(19|20)\d{2}\b", ce)
            or re.search(r"\b(19|20)\d{2}\b", t.get("id") or ""))
    ce2 = re.sub(r"[·|]", " ", re.sub(r"\b(19|20)\d{2}\b", " ", ce))
    words = [w for w in re.split(r"[^A-Za-z0-9À-ÿ']+", ce2) if len(w) > 2]
    hw = set(house.split())
    feat = [w for w in words if w.lower() not in hw]
    must = [w.lower() for w in feat if w.lower() not in STOP][:2]
    # 搜索串：有年份就 house+年份（suggest 只给 top10，只搜酒庄名拿不到特定年份）；
    # 否则 house+首个特征词（保留 Brut/Classic 这类词当搜索词，虽然它们不当 must）
    if year:
        q = " ".join([house, year.group(0)])
    elif feat:
        q = " ".join([house, feat[0]])
    else:
        q = house
    return house, q, must, year


# 款式差异：一边有一边没有，就不是同一款（Ruinart Rosé 混进 R de Ruinart Brut 就是这么来的）
STYLE = ["rose", "rosé", "demi-sec", "ice impérial", "ice imperial", "blanc de blancs", "blanc de noirs"]


def style_ok(t, title):
    ct = (t.get("cuvee_en") or "").lower()
    tl = title.lower()
    for k in STYLE:
        if (k in tl) != (k in ct):
            return False
    return True


def year_ok(t, title, year):
    tl = title.lower()
    if year:
        return year.group(0) in tl
    ct = (t.get("cuvee_en") or "").lower()
    # 卡名带 Vintage/Millésimé：候选必须是年份款 —— 标题要么写 vintage，要么带年份且不是 NV。
    # 否则 "Veuve Clicquot Brut (Released in 1990s) NV" 这种晚除渣 NV 会被当成 Vintage 款。
    if re.search(r"vintage|mill[eé]sime|millesime", ct):
        if re.search(r"vintage|mill[eé]sime|millesime", tl):
            return True
        ty = re.search(r"\b(19|20)\d{2}\b", tl)
        return bool(ty) and not re.search(r"\bnv\b|non[- ]vintage", tl)
    # 卡是 NV：标题标了年份又没写 NV 的，是年份版，不能当同款
    ty = re.search(r"\b(19|20)\d{2}\b", tl)
    if ty and not re.search(r"\bnv\b|non[- ]vintage", tl):
        return False
    return True


# 负向词：同酒庄**其他款**的专名。用来挡误配 ——
# 2026-12-19 实测 Roederer Vintage 2015 会命中 Cristal 2015、Moët Grand Vintage 会命中 Imperial Brut、
# Veuve Vintage 会命中 Yellow Label。只靠 house + 年份过滤挡不住，必须知道"同门还有哪些款"。
NEG_STOP = STOP | {"brut", "rose", "blanc", "blancs", "noirs", "noir", "vintage",
                   "millesime", "millesimé", "reserve", "réserve", "champagne", "extra"}
CARDS_IDX = os.path.join(HERE, "cards_index.json")


def _ensure_index():
    """每次跑都从 data.js 重生成卡索引（派生数据，入库会过期）"""
    import subprocess
    js = ('const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
          'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
          'process.stdout.write(JSON.stringify(c.D.map(x=>({id:x.id,house:x.house_en,'
          'cuvee_en:x.cuvee_en||""}))));')
    r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    if r.returncode != 0:
        raise SystemExit("生成 cards_index.json 失败：" + (r.stderr or "")[:200])
    open(CARDS_IDX, "w", encoding="utf8").write(r.stdout)


def build_neg(targets):
    """house → 该酒庄其他款的专名词集合。

    2026-12-19 修：同系列不同年份（Cristal 2005/2006/2009…）去年份后词都一样，
    互相进 neg 会把整条产品线全部误杀。所以「本款 cuvee 里也有的词」不算负向词。
    """
    _ensure_index()
    idx = json.load(open(CARDS_IDX, encoding="utf8"))
    by_house = {}
    for c in idx:
        by_house.setdefault(c["house"], []).append(c)
    neg = {}
    for t in targets:
        me = t["id"]
        mine = {w.lower() for w in re.split(r"[^A-Za-z0-9À-ÿ']+", t.get("cuvee_en") or "") if len(w) > 2}
        words = set()
        for o in by_house.get(t["house"], []):
            if o["id"] == me:
                continue
            for w in re.split(r"[^A-Za-z0-9À-ÿ']+", o["cuvee_en"] or ""):
                wl = w.lower()
                if len(wl) > 3 and wl not in NEG_STOP and not wl.isdigit() and wl not in mine:
                    words.add(wl)
        neg[t["id"]] = words
    return neg


def pick(t, cands, neg=()):
    """从一堆 suggest 候选里挑出「同款 + 750ml 单瓶 + 非特殊版 + 年份/款式一致」的报价"""
    house, q, must, year = kw_of(t)
    out = []
    for c in cands:
        title = c.get("title") or ""
        tl = title.lower()
        if house not in tl:
            continue
        if must and not all(m in tl for m in must):
            continue
        if neg and any(n in tl for n in neg):
            continue
        if not year_ok(t, title, year):
            continue
        if not style_ok(t, title):
            continue
        if SPECIAL.search(title):
            continue
        kind, pack, ml = spec_guess(title)
        if kind != "单瓶":
            continue
        try:
            price = float(c.get("price") or 0)
        except (TypeError, ValueError):
            price = 0.0
        if price <= 0:
            continue
        u = c.get("url") or ""
        out.append({
            "site": None, "title": title, "price": price,
            "spec_guess": kind, "pack": pack,
            "url": re.sub(r"\?.*$", "", u) if u.startswith("/") else u,
            "available": c.get("available"),
        })
    return out


def hunt_one(t, host, cache, neg):
    """先查酒庄词（召回广），没命中再用「酒庄+年份/特征词」补一次"""
    house, q, must, year = kw_of(t)
    hits = pick(t, cache.get((host, house), []), neg)
    if not hits and q != house:
        hits = pick(t, suggest(host, q), neg)
    for h in hits:
        h["site"] = host
        if h["url"].startswith("/"):
            h["url"] = f"https://{host}{h['url']}"
    return hits


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()

    targets = json.load(open(SRC, encoding="utf8"))
    if a.only:
        targets = [t for t in targets if t["id"] == a.only]
    if a.limit:
        targets = targets[:a.limit]
    print(f"目标 {len(targets)} 张 × {len(SHOPIFY)} 站\n", flush=True)

    t0 = time.time()
    # 先按「酒庄」预取（19 个酒庄 × 14 站 = 266 次，比逐卡 784 次省 3 倍），
    # 再在内存里逐卡筛；单卡 0 命中时才补一次「酒庄+特征词」查询
    houses = sorted({t["house"] for t in targets})
    print(f"预取 {len(houses)} 个酒庄 × {len(SHOPIFY)} 站 …", flush=True)
    cache = {}
    with ThreadPoolExecutor(max_workers=5) as ex:
        futs = {}
        for h in houses:
            for host in SHOPIFY:
                futs[ex.submit(suggest, host, HOUSE_KW.get(h, h.lower()))] = (host, h)
        for f in futs:
            k = futs[f]
            try:
                cache[k] = f.result()
            except Exception:
                cache[k] = []
    got = sum(1 for v in cache.values() if v)
    print(f"  有效返回 {got}/{len(cache)}，{time.time()-t0:.0f}s\n", flush=True)

    neg = build_neg(targets)
    res = {}
    for i, t in enumerate(targets, 1):
        house, q, must, year = kw_of(t)
        hits = []
        with ThreadPoolExecutor(max_workers=4) as ex:
            futs = {ex.submit(hunt_one, t, h, cache, neg[t["id"]]): h for h in SHOPIFY}
            for f in futs:
                try:
                    hits += f.result()
                except Exception:
                    pass
        # 同站同价去重
        seen, uniq = set(), []
        for h in sorted(hits, key=lambda x: x["price"]):
            k = (h["site"], round(h["price"]))
            if k in seen:
                continue
            seen.add(k)
            uniq.append(h)
        res[t["id"]] = uniq
        flag = "✅" if uniq else "✗ "
        print(f"{flag}[{i}/{len(targets)}] {t['id']:<40} q={q:<24} 命中 {len(uniq)}", flush=True)
        for h in uniq[:3]:
            print(f"      HK${h['price']:<9.0f} {h['spec_guess']:<4} {h['site']:<22} {h['title'][:46]}", flush=True)
        time.sleep(0.15)

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    ok = sum(1 for v in res.values() if v)
    print(f"\n有候选 {ok}/{len(res)}，{time.time()-t0:.0f}s → {OUT}")


if __name__ == "__main__":
    main()
