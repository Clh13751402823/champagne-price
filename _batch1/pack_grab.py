# 整箱采集：搜各站 "6x75cl/6 bottles" 拿整箱清单，再匹配 71 张卡
import asyncio, json, re, urllib.parse, subprocess

DATA = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\data.js"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
SITES = ["hkonlinewineshop.com", "twomoreglasses.com", "burgundycave.com",
         "lyndhurstwine.com", "winepleasehk.com", "ginsbergchan.com"]
QUERIES = ["6x75cl", "6 bottles", "case of 6", "6 x 750ml"]

js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
      "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
      "console.log(JSON.stringify(c.__D));")
cards = json.loads(subprocess.run(["node", "-e", js, DATA], capture_output=True, text=True).stdout)

PACK = re.compile(r"6\s*[×x]\s*(?:75|750)cl?|6\s*bottles|case\s*of\s*6|整箱|箱装", re.I)


async def main():
    from scrapling.fetchers import AsyncStealthySession
    all_prods = {}   # host -> [product]
    async with AsyncStealthySession(headless=True, max_pages=6, solve_cloudflare=True,
                                    disable_resources=True, block_ads=True, useragent=UA) as s:
        for host in SITES:
            seen = {}
            for q in QUERIES:
                url = ("https://" + host + "/search/suggest.json?q=" + urllib.parse.quote(q) +
                       "&resources[type]=product&resources[limit]=10")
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
                    if not PACK.search(ti):
                        continue
                    if not p.get("available") or not p.get("price"):
                        continue
                    seen[p.get("url")] = {
                        "title": ti, "p": float(p["price"]), "host": host,
                        "url": "https://" + host + p.get("url", ""),
                    }
            all_prods[host] = list(seen.values())
            print(f"{host:<24} 整箱商品 {len(all_prods[host])} 个")

    # 匹配到我们的卡：标题含 house_en（或中文品牌）且款名关键词命中
    print("\n=== 匹配结果 ===")
    hits = []
    for c in cards:
        he = (c.get("house_en") or "").lower()
        ce = (c.get("cuvee_en") or "").lower()
        if not he:
            continue
        key = re.sub(r"\s+\d{4}$", "", ce).strip()   # 去掉尾部年份
        words = [w for w in re.split(r"[\s/]+", key) if len(w) >= 3][:3]
        for host, prods in all_prods.items():
            for pr in prods:
                tl = pr["title"].lower()
                if he not in tl:
                    continue
                if words and not any(w in tl for w in words):
                    continue
                hits.append({
                    "id": c["id"], "card": c["house_cn"] + " " + c["cuvee_cn"],
                    "price": pr["p"], "host": host, "title": pr["title"][:56], "url": pr["url"],
                    "unit": round(pr["p"] / 6, 1),
                })

    hits.sort(key=lambda x: x["id"])
    for h in hits:
        print(f"  {h['card'][:22]:<24} 箱价 HK${h['price']:>9,.0f}  折 HK${h['unit']:>8,.1f}/瓶  {h['host']:<22} {h['title'][:40]}")

    json.dump(hits, open("_pack_hits.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print(f"\n共 {len(hits)} 条命中，写入 _pack_hits.json")


asyncio.run(main())
