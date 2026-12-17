# -*- coding: utf-8 -*-
"""23 个淘宝商品 × 86 卡 匹配：看有多少款在卡里、价差多少（只读，不改任何数据）"""
import json
import os
import re
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
TMP = os.path.join(os.path.dirname(HERE), "_archive", "_tmp")
CARDS = os.path.join(TMP, "cards.json")
TB = os.path.join(HERE, f"tb_items_2026-12-17.json")
FX = 0.85          # 1 HKD ≈ 0.85 CNY（近似，只用于判断量级）


def norm(s):
    """去重音 + 小写 + 去标点"""
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = re.sub(r"[^\w\s]", " ", s.lower())
    return re.sub(r"\s+", " ", s).strip()


def brand_of(cu):
    """从卡名取品牌词：取前 2 个词（英文）"""
    w = [x for x in norm(cu).split() if x.isascii() or x in "àâäéèêëîïôöùûüç"]
    return " ".join(w[:2]) if w else ""


def main():
    cards = json.load(open(CARDS, encoding="utf8"))
    items = json.load(open(TB, encoding="utf8"))

    # 品牌词 → 卡列表
    idx = {}
    for c in cards:
        b = brand_of(c["h_en"] + " " + c["c_en"])
        if b and len(b) > 3:
            idx.setdefault(b, []).append(c)

    matched, unmatched = [], []
    for it in items:
        if it.get("merch"):
            continue
        t = norm(it["title"])
        hit = None
        for b, lst in idx.items():
            if b in t:
                # 同品牌多卡时，挑年份也对的
                same = [c for c in lst if c["v"] and c["v"] in it["title"]]
                hit = same[0] if same else lst[0]
                break
        if hit:
            hk = hit["hk"]
            cny = it["price"]
            hkd_eq = cny / FX if FX else 0
            pct = (hkd_eq - hk) / hk * 100 if hk else 0
            matched.append({
                "tb": it["title"][:44], "card": hit["id"], "card_cn": hit["h_cn"]+" "+hit["c_cn"],
                "hk": hk, "cny": cny, "hkd_eq": round(hkd_eq), "pct": round(pct, 1),
                "v": it["url"],
            })
        else:
            unmatched.append(it["title"][:50])

    print(f"匹配上 {len(matched)} / 淘宝香槟 {sum(1 for x in items if not x['merch'])}\n")
    print(f"{'卡 id':<34}{'港币':>9}{'淘宝¥':>9}{'折港币':>9}{'差%':>8}")
    for m in sorted(matched, key=lambda x: -abs(x["pct"])):
        print(f"{m['card']:<34}{m['hk']:>9,.0f}{m['cny']:>9,.0f}{m['hkd_eq']:>9,.0f}{m['pct']:>+8.1f}")
    if unmatched:
        print(f"\n86 卡里没有的款（{len(unmatched)} 个）：")
        for u in unmatched:
            print(f"  · {u}")


if __name__ == "__main__":
    main()
