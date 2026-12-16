# 单测 C 类价格提取三级策略（JSON-LD > inline-json > 高频正则兜底）
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scrap_collect import extract_price, verify_title

cases = [
    # ① JSON-LD Product：推荐位 5000 干扰，JSON-LD 里 price 15920
    ('<script type="application/ld+json">{"@type":"Product","offers":{"price":15920,"priceCurrency":"HKD"}}</script>'
     ' HK$5,000 HK$15,920.00 HK$15,920.00', "HK$15,920.00", "json-ld"),
    # ② 无 JSON-LD，有 inline "price":2273.5
    ('<div data-x=\'{"price":2273.5,"cur":"HKD"}\'></div> $0 $0 HK$2,273.50', "HK$2,273.50", "inline-json"),
    # ③ 都没有，正则兜底取高频（推荐位 5000 x1，真价 15920 x4，运费 50 x3）
    ("HK$5,000 HK$15,920.00 HK$15,920.00 HK$15,920.00 HK$15,920.00 HK$50 HK$50 HK$50",
     "HK$15,920.00", "regex"),
    # ④ 全无价格
    ("no price here 1234", None, None),
    # ⑤ JSON-LD 价格异常（<100）应降级到兜底
    ('<script type="application/ld+json">{"@type":"Product","price":0}</script> HK$3,280.00 HK$3,280.00',
     "HK$3,280.00", "regex"),
    # ⑥ ProductGroup + hasVariant（Millesima 242 变体结构）：价在 hasVariant[].offers
    ('<script type="application/ld+json">{"@context":"https://schema.org","@type":"ProductGroup","name":"Collection 242","hasVariant":[{"@type":"Product","name":"Collection 242 - Mathus","offers":{"@type":"Offer","price":5462,"priceCurrency":"HKD"}}]}</script>',
     "HK$5,462.00", "json-ld"),
]

ok = 0
for body, exp_price, exp_method in cases:
    got_p, got_m = extract_price(body)
    passed = (got_p == exp_price and got_m == exp_method)
    ok += passed
    print(("PASS" if passed else "FAIL"), f"got={got_p}({got_m}) expect={exp_price}({exp_method})")

# verify_title：防 url 失效抓到别的商品
tcases = [
    ("krug-clos-du-mesnil", "Krug Clos du Mesnil Blanc de Blancs 2008", True),
    ("krug-clos-du-mesnil", "Dom Perignon Vintage 2015 Magnum", False),
    ("philipponnat-clos-des-goisses", "Philipponnat Clos des Goisses Extra Brut 2015", True),
    ("dom-perignon-vintage", "Louis Roederer Cristal 2015", False),
]
t_ok = 0
print()
for item_id, page, exp in tcases:
    got, why = verify_title(item_id, page)
    passed = (got == exp)
    t_ok += passed
    print(("PASS" if passed else "FAIL"), f"verify_title({item_id}) → {got} | {why}")

total = ok + t_ok
n = len(cases) + len(tcases)
print(f"\n{total}/{n} 通过")
sys.exit(0 if total == n else 1)
