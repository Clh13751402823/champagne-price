# 用 Shopify search/suggest.json 精确搜目标款（products.json 只有前250个，目标款在后面）
import json, asyncio, re, urllib.parse, time

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36"

# (卡id, 站, 搜索词)
Q = [
    ("taittinger-brut-reserve", "lyndhurstwine.com", "Taittinger Brut Reserve"),
    ("veuve-clicquot-la-grande-dame", "lyndhurstwine.com", "Veuve Clicquot La Grande Dame"),
    ("charles-heidsieck-blanc-des-millenaires", "lyndhurstwine.com", "Charles Heidsieck Blanc des Millenaires"),
    ("egly-ouriet-les-premices", "lyndhurstwine.com", "Egly Ouriet Premices"),
    ("roger-coulon-heri-hodie", "lyndhurstwine.com", "Roger Coulon Heri Hodie"),
    ("perrier-jouet-grand-brut", "hkonlinewineshop.com", "Perrier Jouet Grand Brut"),
    ("veuve-clicquot-yellow-label", "hkonlinewineshop.com", "Veuve Clicquot Yellow Label"),
    ("moet-imperial", "hkonlinewineshop.com", "Moet Imperial"),
    ("charles-heidsieck-brut-reserve", "hkonlinewineshop.com", "Charles Heidsieck Brut Reserve"),
    ("laurent-perrier-grand-siecle", "twomoreglasses.com", "Laurent Perrier Grand Siecle"),
    ("savart-louverture", "burgundycave.com", "Savart Ouverture"),
    ("bollinger-rd", "rngwine.com", "Bollinger RD"),
    ("lanson-noble-cuvee", "rngwine.com", "Lanson Noble Cuvee"),
]


async def run():
    from scrapling.fetchers import AsyncStealthySession
    async with AsyncStealthySession(headless=True, max_pages=6, solve_cloudflare=True,
                                    disable_resources=True, block_ads=True, useragent=UA) as s:
        async def one(cid, host, q):
            url = ("https://" + host + "/search/suggest.json?q=" + urllib.parse.quote(q) +
                   "&resources[type]=product&resources[limit]=6")
            try:
                r = await s.fetch(url, timeout=90000)
                if r.status != 200:
                    return cid, host, q, None, f"HTTP {r.status}"
                d = json.loads(r.body if isinstance(r.body, str) else r.body.decode("utf8", "ignore"))
                ps = (((d.get("resources") or {}).get("results") or {}).get("products")) or []
                return cid, host, q, ps, f"{len(ps)} 命中"
            except Exception as e:
                return cid, host, q, None, str(e)[:60]
        return await asyncio.gather(*(one(*x) for x in Q))


out = []
for cid, host, q, ps, info in asyncio.run(run()):
    print(f"\n● {cid}  [{host}] {info}")
    if not ps:
        out.append({"cid": cid, "host": host, "hit": None})
        continue
    for p in ps[:4]:
        flag = "有货" if p.get("available") else "无货"
        print(f"    HK${str(p.get('price')):>9} {flag}  {p.get('title','')[:52]}")
        print(f"        https://{host.replace('www.','')}{p.get('url','')}")
    avail = [p for p in ps if p.get("available") and p.get("price")]
    best = min(avail, key=lambda p: float(p["price"])) if avail else None
    out.append({"cid": cid, "host": host, "hit": best,
                "url": ("https://" + host.replace("www.", "") + best["url"]) if best else ""})

json.dump(out, open("_p0_suggest.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(f"\n\n有货命中 {sum(1 for o in out if o.get('hit'))} / {len(out)}")
