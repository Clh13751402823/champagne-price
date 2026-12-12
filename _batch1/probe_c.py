# 探测 C 类代表站的价格文本形态（通用货币正则能否命中）
from scrapling.fetchers import StealthyFetcher
import re

URLS = [
    "https://www.price.com.hk/product.php?p=689900",
    "https://www.millesima.com.hk/champagne-krug-clos-du-mesnil-2008.html",
    "https://burgundycave.com/products/frederic-savart-louverture-blanc-de-blancs-extra-brut",
]
MONEY = re.compile(r"(?:HK\$|US\$|¥|\$|HKD\s*)[\s]*[\d,]+(?:\.\d{1,2})?")

for u in URLS:
    try:
        r = StealthyFetcher.fetch(u, headless=True, network_idle=True, timeout=60000, wait=2000, solve_cloudflare=True)
        body = r.body.decode("utf8", "ignore") if isinstance(r.body, bytes) else r.body
        hits = MONEY.findall(body)[:5]
        print(f"\n{u[:60]} → status {r.status} len {len(body)}")
        print("  货币命中:", hits)
        # 也试 DOM 文本
        txt = " ".join((r.text or "").split())[:150]
        print("  文本开头:", txt[:120])
    except Exception as e:
        print(f"\n{u[:60]} → FAIL {str(e)[:80]}")
