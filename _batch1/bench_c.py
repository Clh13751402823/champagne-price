# C 类加速实验：4 种策略实测（同一批 millesima 页面）
import time

URLS = [
    "https://www.millesima.com.hk/champagne-krug-clos-d-ambonnay-2006.html",
    "https://www.millesima.com.hk/champagne-krug-clos-du-mesnil-2008.html",
    "https://www.millesima.com.hk/producer-louis-roederer.html?page=2",
]
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36"


def t(fn, label):
    s = time.time()
    try:
        r = fn()
        n = len(r) if isinstance(r, (list, tuple)) else 1
        print(f"  {label}: {n} 页 / {time.time()-s:.0f}s", flush=True)
        return r
    except Exception as e:
        print(f"  {label}: FAIL {str(e)[:90]} / {time.time()-s:.0f}s", flush=True)
        return None


from scrapling.fetchers import StealthyFetcher

print("== 1. baseline：串行 3 页 network_idle ==", flush=True)
def base():
    return [StealthyFetcher.fetch(u, headless=True, network_idle=True, timeout=60000,
                                  wait=1500, useragent=UA, solve_cloudflare=True).status for u in URLS]
t(base, "baseline")

print("\n== 2. disable_resources + 不等 network_idle ==", flush=True)
def nores():
    return [StealthyFetcher.fetch(u, headless=True, timeout=60000, wait=800,
                                  useragent=UA, solve_cloudflare=True,
                                  disable_resources=True, block_ads=True).status for u in URLS]
t(nores, "资源拦截")

print("\n== 3. AsyncStealthySession 并发 3 + 资源拦截 ==", flush=True)
def async3():
    import asyncio
    from scrapling.fetchers import AsyncStealthySession
    async def run():
        async with AsyncStealthySession(headless=True, max_pages=3, solve_cloudflare=True,
                                        disable_resources=True, block_ads=True) as s:
            pages = await asyncio.gather(*(s.fetch(u, timeout=60000) for u in URLS))
            return [p.status for p in pages]
    return asyncio.run(run())
t(async3, "并发3")

print("\n== 4. StealthySession 同域复用 + 资源拦截 ==", flush=True)
def session_reuse():
    from scrapling.fetchers import StealthySession
    with StealthySession(headless=True, solve_cloudflare=True,
                         disable_resources=True, block_ads=True) as s:
        return [s.fetch(u, timeout=60000).status for u in URLS]
t(session_reuse, "同域复用")
