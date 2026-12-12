# 探测 VGC 一张产品卡片的字段结构
from scrapling.fetchers import StealthyFetcher

URL = "https://www.vintagegrandcru.com/portfolio?region=champagne&page=1"
r = StealthyFetcher.fetch(URL, headless=True, network_idle=True, timeout=90000, wait=2500)
print("status", r.status)

for sel in [".tabular-card", ".product-row", ".product-tile"]:
    cards = r.css(sel)
    print(f"\n{sel}: {len(cards)} 张")
    if not cards: continue
    card = cards[0]
    txt = " ".join((card.text or "").split())[:180]
    print("  首卡文本:", txt)
    # 卡片内所有链接
    links = card.css("a")
    for a in links[:3]:
        href = a.attrib.get("href", "")
        atxt = " ".join((a.text or "").split())[:40]
        print("    a href:", href[:80], "|", atxt)
    # 找价格元素
    for pesel in [".product-price", "[class*=price]", "span"]:
        pe = card.css(pesel)
        if pe:
            print(f"    {pesel} x{len(pe)}:", [" ".join((x.text or "").split())[:30] for x in pe[:4]])
            break
