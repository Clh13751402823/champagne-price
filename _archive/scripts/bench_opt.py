# 优化候选实测：B 类静态Fetcher / B类并发 / 关solve_cloudflare / session复用
import time, asyncio

VGC = [f"https://www.vintagegrandcru.com/portfolio?region=champagne&page={p}" for p in range(1, 7)]
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36"


def t(fn, label):
    s = time.time()
    try:
        r = fn()
        print(f"  {label}: {r} / {time.time()-s:.0f}s", flush=True)
        return r
    except Exception as e:
        print(f"  {label}: FAIL {str(e)[:70]} / {time.time()-s:.0f}s", flush=True)
        return None


from scrapling.fetchers import Fetcher, StealthyFetcher

print("== 1. VGC 用静态 Fetcher（能否拿到卡片）==", flush=True)
def static_vgc():
    r = Fetcher.get(VGC[0], impersonate="chrome", timeout=30000)
    cards = r.css(".product-row, .tabular-card")
    return f"status={r.status} 卡片={len(cards)}"
t(static_vgc, "静态Fetcher")

print("\n== 2. B类 6 页并发3（fast模式）==", flush=True)
def b_concurrent(n=3):
    from scrapling.fetchers import AsyncStealthySession
    async def run():
        async with AsyncStealthySession(headless=True, max_pages=n, solve_cloudflare=True,
                                        disable_resources=True, block_ads=True, useragent=UA) as s:
            pages = await asyncio.gather(*(s.fetch(u, timeout=90000) for u in VGC))
            return [len(p.css(".product-row, .tabular-card")) for p in pages]
    return asyncio.run(run())
t(lambda: b_concurrent(3), "并发3")

print("\n== 3. 关 solve_cloudflare（VGC 无挑战，省检测开销）==", flush=True)
def no_cf():
    s = time.time()
    r = StealthyFetcher.fetch(VGC[1], headless=True, timeout=90000, wait=800, useragent=UA,
                              disable_resources=True, block_ads=True, solve_cloudflare=False)
    return f"status={r.status} 卡片={len(r.css('.product-row, .tabular-card'))} 单页{time.time()-s:.0f}s"
t(no_cf, "无solver")

print("\n== 4. StealthySession 复用（6 页一个浏览器）==", flush=True)
def session_reuse():
    from scrapling.fetchers import StealthySession
    with StealthySession(headless=True, solve_cloudflare=False,
                         disable_resources=True, block_ads=True, useragent=UA) as s:
        return [len(s.fetch(u, timeout=90000).css(".product-row, .tabular-card")) for u in VGC]
t(session_reuse, "session复用6页")
