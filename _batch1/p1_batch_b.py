# B 组批量：脚本抓百度商品卡片 + 严格标题过滤
import asyncio, re, urllib.parse, html as H, json

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

# (卡id, 搜索词, 必须含, 必须排除)
T = [
    ("krug-clos-dambonnay", "库克安博奈园香槟", r"安博奈|ambonnay", r"梅斯尼尔|mesnil|桃红|rose"),
    ("philipponnat-clos-des-goisses", "菲丽宝娜高士园香槟", r"高士|goisses", r"特酿|royale"),
    ("salon-le-mesnil", "沙龙梅斯尼尔白中白香槟", r"沙龙|salon", r"delamotte"),
    ("krug-clos-du-mesnil", "库克梅斯尼尔园白中白", r"梅斯尼尔|mesnil", r"安博奈|ambonnay"),
    ("krug-collection", "库克窖藏系列香槟", r"窖藏|collection", r"grande\s*cuv[eé]e|大特酿"),
    ("bollinger-la-grande-annee", "堡林爵伟大年份香槟", r"伟大年份|grande\s*ann", r"特酿|special"),
    ("dom-perignon-p2", "唐培里侬P2香槟", r"\bp2\b|pl[eé]nitude\s*2|二度", r"\bp3\b"),
    ("veuve-clicquot-vintage", "凯歌年份香槟2015", r"年份|vintage", r"桃红|rose|贵妇|grande\s*dame|黄牌|yellow"),
    ("veuve-clicquot-vintage-rose", "凯歌年份桃红香槟", r"桃红.*年份|年份.*桃红|vintage\s*ros", r"贵妇|grande\s*dame"),
    ("veuve-clicquot-la-grande-dame-rose", "凯歌贵妇桃红香槟", r"贵妇.*桃红|grande\s*dame.*ros", r"$^"),
    ("veuve-clicquot-la-grande-dame", "凯歌贵妇年份香槟", r"贵妇|grande\s*dame", r"桃红|rose"),
    ("laurent-perrier-grand-siecle", "罗兰百悦盛世香槟", r"盛世|grand\s*si[eè]cle", r"$^"),
    ("charles-heidsieck-blanc-des-millenaires", "哈雪千年白中白香槟", r"千年|mill[eé]naire", r"珍藏|brut\s*reserve"),
    ("lanson-noble-cuvee", "朗颂贵族特酿香槟", r"贵族|noble", r"黑标|black"),
]


def parse(html):
    out = []
    blocks = re.findall(r'<(?:span|div) class="[^"]*summary-text[^"]*">(.*?)</(?:span|div)>', html, re.S)
    if not blocks:
        blocks = [m.group(1) for m in
                  re.finditer(r'>([^<>]{8,200}?)<em>\s*[¥￥]\s*[\d,]+(?:\.\d+)?\s*</em>', html)]
    for raw in blocks:
        txt = H.unescape(re.sub(r"<[^>]+>", "", raw)).strip()
        pm = re.search(r"[¥￥]\s*([\d,]+(?:\.\d+)?)", txt)
        if not pm:
            continue
        price = float(pm.group(1).replace(",", ""))
        title = txt[:pm.start()].strip()
        sm = re.search(r"商品详情\s*([^\s,，。]{2,24})", txt[pm.end():])
        plat = next((p for p in ("淘宝", "天猫", "京东", "有赞", "拼多多") if p in txt), "")
        out.append({"title": title, "price": price, "shop": sm.group(1) if sm else "",
                    "plat": plat, "url": "https://www.baidu.com/s?wd=" + urllib.parse.quote("")})
    return out


async def main():
    from scrapling.fetchers import AsyncStealthySession
    results = []
    async with AsyncStealthySession(headless=True, max_pages=1, solve_cloudflare=False,
                                    disable_resources=True, block_ads=True, useragent=UA) as s:
        for cid, kw, need, ban in T:
            url = "https://www.baidu.com/s?wd=" + urllib.parse.quote(kw) + "%20%E4%BB%B7%E6%A0%BC"
            try:
                r = await s.fetch(url, timeout=60000)
                body = r.body if isinstance(r.body, str) else r.body.decode("utf8", "ignore")
                cards = parse(body)
            except Exception as e:
                cards = []
                print(f"  ! {cid} 异常 {str(e)[:50]}")
            ok = [c for c in cards
                  if re.search(need, c["title"], re.I) and not re.search(ban, c["title"], re.I)]
            ok.sort(key=lambda x: x["price"])
            results.append({"cid": cid, "kw": kw, "n": len(cards), "ok": ok})
            print(f"\n● {cid}  解析{len(cards)}张 → 匹配{len(ok)}张")
            for c in ok[:3]:
                print(f"    ¥{c['price']:>9.0f}  {c['plat'] or '?'} {c['shop'][:16]:<16} {c['title'][:40]}")
            if not ok and cards:
                print(f"    (仅不匹配，样例: {cards[0]['title'][:40]} ¥{cards[0]['price']:.0f})")
            await asyncio.sleep(1.5)   # 别太猛
    json.dump(results, open("_p1_batch.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
    hit = [r for r in results if r["ok"]]
    print(f"\n\n=== 汇总：{len(hit)}/{len(results)} 张有可采纳价 ===")
    for r in hit:
        b = r["ok"][0]
        print(f"  {r['cid']:<42} ¥{b['price']:>8.0f}  {b['plat']} {b['shop'][:14]}")


asyncio.run(main())
