# 找失效 url 的正确商品页：rngwine(Bollinger R.D.) / vynluna(Georges Laval) / y18(Ulysse Collin)
import re
from scrapling.fetchers import StealthyFetcher

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36"

TARGETS = [
    ("rngwine.com", "https://www.rngwine.com/", r"bollinger|rd\b|r\.d", "Bollinger R.D."),
    ("vynluna.com", "https://www.vynluna.com/", r"laval|chenes|chênes", "Georges Laval Les Chênes"),
    ("y18.hk", "https://www.y18.hk/", r"collin|pierrieres|pierrières", "Ulysse Collin Les Pierrières"),
]


def get(url, wait=1000):
    return StealthyFetcher.fetch(url, headless=True, timeout=60000, wait=wait, useragent=UA,
                                 solve_cloudflare=True, disable_resources=True, block_ads=True)


for host, home, pat, want in TARGETS:
    print(f"\n{'='*70}\n{host} → 找「{want}」", flush=True)
    try:
        r = get(home)
        print(f"首页 status={r.status}", flush=True)
        if r.status != 200:
            print("  首页都打不开，站点可能已挂/改域名", flush=True)
            continue
        # 收集首页所有链接
        links = set()
        for a in r.css("a[href]"):
            h = a.attrib.get("href", "")
            if h and not h.startswith(("javascript:", "#", "mailto:")):
                links.add(h if h.startswith("http") else home.rstrip("/") + "/" + h.lstrip("/"))
        hits = sorted({l for l in links if re.search(pat, l, re.I)})
        print(f"  首页链接 {len(links)} 个，命中关键词 {len(hits)} 个：", flush=True)
        for h in hits[:8]:
            print(f"    {h}", flush=True)
        if not hits:
            # 首页没有，试站内搜索
            base = home.rstrip("/")
            q = want.split()[0]
            for s in (f"{base}/search?q={q}", f"{base}/?s={q}", f"{base}/products?keyword={q}"):
                try:
                    r2 = get(s, wait=800)
                    if r2.status == 200:
                        l2 = {a.attrib.get("href", "") for a in r2.css("a[href]")}
                        h2 = sorted({(x if x.startswith("http") else base + "/" + x.lstrip("/"))
                                     for x in l2 if x and re.search(pat, x, re.I)})
                        print(f"  搜索页 {s} status={r2.status} 命中 {len(h2)}：", flush=True)
                        for h in h2[:8]:
                            print(f"    {h}", flush=True)
                        if h2:
                            break
                except Exception:
                    pass
    except Exception as e:
        print(f"FAIL {str(e)[:100]}", flush=True)
