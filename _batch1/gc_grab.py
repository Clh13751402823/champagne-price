# 多版本采集（泛化版）：抓任意款的所有年份/版次
# 用法：
#   python gc_grab.py "Krug Grande Cuvee"           # 默认按版本号 161-175
#   python gc_grab.py "Krug Vintage" --years        # 按 4 位年份
import asyncio, json, re, sys, urllib.parse

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
SITES = ["hkonlinewineshop.com", "twomoreglasses.com", "burgundycave.com",
         "lyndhurstwine.com", "winepleasehk.com", "ginsbergchan.com", "hk.maisonone.com"]

QUERY = sys.argv[1] if len(sys.argv) > 1 else "Krug Grande Cuvee"
BY_YEAR = "--years" in sys.argv

VER = re.compile(r"\b(1[6-7]\d)\s*(?:[eè]me|[eé]dition|edition|th|EME)?\b", re.I) if not BY_YEAR \
      else re.compile(r"\b(?:19|20)\d{2}\b")

EXCLUDE = ("clos", "collection", "rose", "vintage") if not BY_YEAR else ("clos", "collection", "rose")
QUERIES = [QUERY, QUERY + " Edition"] if not BY_YEAR else [QUERY, QUERY + " Brut"]


async def main():
    from scrapling.fetchers import AsyncStealthySession
    hits = {}
    async with AsyncStealthySession(headless=True, max_pages=6, solve_cloudflare=True,
                                    disable_resources=True, block_ads=True, useragent=UA) as s:
        for host in SITES:
            for q in QUERIES:
                url = ("https://" + host + "/search/suggest.json?q=" + urllib.parse.quote(q) +
                       "&resources[type]=product&resources[limit]=20")
                try:
                    r = await s.fetch(url, timeout=60000)
                    if r.status != 200:
                        continue
                    d = json.loads(r.body if isinstance(r.body, str) else r.body.decode("utf8", "ignore"))
                    ps = (((d.get("resources") or {}).get("results") or {}).get("products")) or []
                except Exception:
                    continue
                for p in ps:
                    ti = p.get("title", "")
                    tl = ti.lower()
                    if not all(w in tl for w in QUERY.lower().split()[:2]):
                        continue
                    if any(k in tl for k in EXCLUDE):
                        continue
                    m = VER.search(ti)
                    if not m:
                        continue
                    # 统一从匹配串里抽数字，避免 group(1) 在无捕获组时报错
                    num = re.search(r"\d{3,4}", m.group(0))
                    if not num:
                        continue
                    ed = int(num.group(0))
                    if not BY_YEAR and not (161 <= ed <= 175):
                        continue
                    if not p.get("available") or not p.get("price"):
                        continue
                    key = (host, ed)
                    price = float(p["price"])
                    if key in hits and hits[key]["p"] <= price:
                        continue
                    hits[key] = {"host": host, "ed": ed, "p": price,
                                 "title": ti[:60], "url": "https://" + host + p.get("url", "")}
            print(f"{host:<24} 命中 {len([k for k in hits if k[0] == host])} 个版本")

    by_ed = {}
    for h in hits.values():
        by_ed.setdefault(h["ed"], []).append(h)

    print(f"\n=== {QUERY} 按版本汇总 ===")
    for ed in sorted(by_ed, reverse=True):
        lst = sorted(by_ed[ed], key=lambda x: x["p"])
        best = lst[0]
        print(f"\n  {ed}  HK${best['p']:>8,.0f}  ({len(lst)} 渠道)")
        for x in lst:
            print(f"      {x['host']:<24} HK${x['p']:>8,.0f}  {x['title'][:44]}")

    json.dump({str(k[1]) + "|" + k[0]: v for k, v in hits.items()},
              open("_ver_hits.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print(f"\n共 {len(hits)} 条，覆盖 {len(by_ed)} 个版本")


asyncio.run(main())
