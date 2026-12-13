# -*- coding: utf-8 -*-
"""扩采集：扫 11 个 Shopify 站的瑕疵款（imperfect label / low fill / damaged 等）。
按香槟行业标准分类：标签/液面/胶囊/包装/瓶身/其他。
"""
import io, json, re
from curl_cffi import requests

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

SITES = [
    "twomoreglasses.com", "hkonlinewineshop.com", "kingswine.hk",
    "openbottle.com.hk", "thevintageclub.hk", "jebsenwinesandspirits.com",
    "cellar-door.wine", "mywineman.com", "lyndhurstwine.com", "burgundycave.com",
    "ginsbergchan.com",
]

# 命中任一即视为瑕疵款
HIT = re.compile(
    r"imperfect|blemish|defect|low\s*fill|ullage|damaged|soiled|stained|torn|"
    r"scuffed|cosmetic|label\s*issue|no\s*box|without\s*box|open\s*box|"
    r"capsule|瑕疵|品相",
    re.I,
)

# 分类（顺序即优先级）
CLASSIFY = [
    ("标签瑕疵", r"imperfect\s*label|label\s*issue|damaged\s*label|stained\s*label|label\s*defect"),
    ("液面偏低", r"low\s*fill|ullage|under\s*fill|low\s*level"),
    ("胶囊/封口", r"capsule|closure\s*issue"),
    ("包装破损", r"no\s*box|without\s*box|open\s*box|damaged\s*box|owc\s*damaged"),
    ("瓶身污损", r"soiled|stained|torn|scuffed|scratched|cosmetic"),
    ("其他瑕疵", r"defect|blemish|imperfect"),
]


def classify(title):
    tl = title.lower()
    for name, pat in CLASSIFY:
        if re.search(pat, tl, re.I):
            return name
    return "其他瑕疵"


def price_of(p):
    try:
        return float(p["variants"][0]["price"])
    except Exception:
        return 0.0


out, fails = [], []
for host in SITES:
    url = f"https://{host}/products.json?limit=250"
    try:
        r = requests.get(url, impersonate="chrome", timeout=25, headers={"User-Agent": UA})
        if r.status_code != 200:
            fails.append((host, f"HTTP {r.status_code}"))
            print(f"  ✗ {host:<26} HTTP {r.status_code}")
            continue
        ps = r.json().get("products") or []
        hits = []
        for p in ps:
            ti = p.get("title") or ""
            if not HIT.search(ti):
                continue
            if not any(v.get("available") for v in (p.get("variants") or [])):
                continue
            hits.append({
                "site": host, "title": ti, "price": price_of(p),
                "cat": classify(ti),
                "url": f"https://{host}/products/{p.get('handle','')}",
                "available": True,
            })
        print(f"  ✓ {host:<26} {len(ps):>3} 商品 → 瑕疵 {len(hits)}")
        out.extend(hits)
    except Exception as e:
        fails.append((host, type(e).__name__))
        print(f"  ✗ {host:<26} {type(e).__name__}")

# 去重（同站同标题）
seen, uniq = set(), []
for x in out:
    k = (x["site"], x["title"].lower()[:60])
    if k in seen:
        continue
    seen.add(k)
    uniq.append(x)

print(f"\n=== 瑕疵款 {len(uniq)} 条（失败 {len(fails)} 站）===")
cats = {}
for x in uniq:
    cats.setdefault(x["cat"], []).append(x)
for c, arr in sorted(cats.items(), key=lambda kv: -len(kv[1])):
    print(f"\n【{c}】{len(arr)} 条")
    for x in sorted(arr, key=lambda y: -y["price"]):
        print(f"  HK${x['price']:>8,.0f}  {x['site']:<24}{x['title'][:58]}")

if fails:
    print(f"\n失败站点：{fails}")

json.dump(uniq, io.open(r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\_batch1\_defect_hits.json", "w", encoding="utf8"),
          ensure_ascii=False, indent=1)
print(f"\n已存 _defect_hits.json")
