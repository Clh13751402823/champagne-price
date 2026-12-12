# 探测 VGC portfolio 卡片结构：找出 title/price/url 选择器
from scrapling.fetchers import StealthyFetcher
import re

URL = "https://www.vintagegrandcru.com/portfolio?region=champagne&page=1"
r = StealthyFetcher.fetch(URL, headless=True, network_idle=True, timeout=90000, wait=2500)
print("status", r.status)

# 找含 Krug 或 Dom Perignon 的元素，看它的 class 层级
hits = r.find_by_text("Krug", first_match=False)
print("Krug 文本命中:", len(hits))
if hits:
    el = hits[0]
    # 往上找 3 层祖先，打印 tag/class/部分文本
    p = el
    for i in range(4):
        if not p: break
        cs = " ".join((p.attrib.get("class") or "").split())
        txt = " ".join((p.text or "").split())[:100]
        print(f"  L{i} <{p.tag}> class='{cs}' attribs={list(p.attrib.keys())[:6]} txt='{txt}'")
        p = p.parent

# 统计常见的卡片容器 class
html = r.body.decode("utf8", "ignore") if isinstance(r.body, bytes) else r.body
classes = re.findall(r'class="([^"]+)"', html)
from collections import Counter
c = Counter()
for cl in classes:
    for token in cl.split():
        if any(k in token.lower() for k in ("product", "card", "item", "wine", "grid")):
            c[token] += 1
print("候选卡片 class (top 15):", c.most_common(15))
