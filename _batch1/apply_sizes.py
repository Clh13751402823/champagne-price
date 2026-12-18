# -*- coding: utf-8 -*-
"""把非 750ml 报价写进卡的 hk_offers（只做明细，不动主价、不参与比价）

用法：
  python _batch1/apply_sizes.py           # dry-run
  python _batch1/apply_sizes.py --write   # 写回 data.js

规则（2026-12-18 Step 1）：
- 只写 hk_offers，带 size 字段；主价永远保持 750ml
- 同 (卡, 站, 容量) 重复执行不会重复插入（_batch1/size_offers_state.json 记录插入文本）
- 认不出的款直接跳过，不猜（宁缺勿错）
"""
import argparse
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")
ITEMS = os.path.join(HERE, "size_items.json")
STATE = os.path.join(HERE, "size_offers_state.json")
DAY = "2026-12-18"

# 标题正则 → 卡 id。只收"同一款酒的不同容量"，不同年份/不同版次一律不收
RULES = [
    ("delta-deutz-brut-classic",      r"deutz.*brut\s*classic"),
    ("lanson-black-label",            r"lanson.*le\s*black\s*label"),
    ("bollinger-special-cuvee",       r"bollinger.*special\s*cuv"),
    ("egly-ouriet-les-premices",      r"egly.*pr[eé]mices"),
    ("larmandier-bernier-latitude",   r"larmandier.*latitude"),
    ("perrier-jouet-grand-brut",      r"perrier.*grand\s*brut"),
    ("veuve-clicquot-yellow-label",   r"veuve.*yellow\s*label"),
]

SITE_NAME = {
    "cellar-door.wine": "Cellar Door Wine",
    "twomoreglasses.com": "Two More Glasses",
    "hkonlinewineshop.com": "HK Online Wine Shop",
    "kingswine.hk": "Kings Wine",
    "jebsenwinesandspirits.com": "Jebsen Wines & Spirits 捷成",
    "thevintageclub.hk": "The Vintage Club",
    "bidvino.com": "Bidvino",
    "msquarewine.com": "msquarewine.com",
    "mywineman.com": "MyWineMan",
    "ginsbergchan.com": "Ginsberg+Chan",
}


def size_label(ml):
    return "375ml" if ml == 375 else ("750ml" if ml == 750 else f"{ml/1000:g}L")


def money(v):
    """data.js 约定：4 位以上要千分位"""
    s = f"{v:,.2f}".rstrip("0").rstrip(".")
    return "HK$" + s


def match_cid(title):
    # 套装/多支装不是"单瓶不同容量"，价格不可当单支用（如 Bollinger Magnum Bundle）
    if re.search(r"bundle|coffret|gift\s*set|\b2\s*(x|bottles?)\b|双支|两支|套装", title, re.I):
        return None
    low = title.lower()
    for cid, pat in RULES:
        if re.search(pat, low):
            return cid
    return None


def card_span(s, cid):
    """卡在 data.js 里的区间 [start, end)"""
    i = s.find('id:"%s"' % cid)
    if i < 0:
        return None
    j = s.find('id:"', i + 5)
    return (i, len(s) if j < 0 else j)


def offers_bounds(s, seg):
    """返回 hk_offers 数组内容的 [open+1, close) 下标；找不到返回 None"""
    k = s.find("hk_offers:[", seg)
    if k < 0:
        return None
    start = s.index("[", k)
    depth, in_str, esc = 0, False, False
    for i in range(start, len(s)):
        ch = s[i]
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == '"':
                in_str = False
            continue
        if ch == '"':
            in_str = True
        elif ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                return (start + 1, i)
    return None


def build_offer(it, cid):
    sz = it["size"]
    return ('{p:"%s", ch:"%s", spec:"%s · NV", size:%d, tax:"按页面运费规则", '
            'stock:"有货", url:"%s", date:"%s", note:"%s 装，非 750ml 标准瓶：只作明细，不参与主价与比价"}'
            % (money(it["price"]), SITE_NAME.get(it["site"], it["site"]), size_label(sz), sz,
               it["url"], DAY, size_label(sz)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--write", action="store_true")
    a = ap.parse_args()

    items = json.load(open(ITEMS, encoding="utf8"))
    state = {}
    if os.path.exists(STATE):
        state = json.load(open(STATE, encoding="utf8"))

    s = io.open(DATA, encoding="utf8", newline="").read()
    plan, skipped = [], []
    for it in items:
        cid = match_cid(it["title"])
        if not cid:
            skipped.append(it["title"])
            continue
        plan.append((cid, it))

    # 同 (卡, 站, 容量) 只留最低价
    best = {}
    for cid, it in plan:
        k = (cid, it["site"], it["size"])
        if k not in best or it["price"] < best[k]["price"]:
            best[k] = it

    print(f"可写 {len(best)} 条（跳过 {len(skipped)} 条认不出的款）")
    for (cid, site, sz), it in sorted(best.items()):
        print(f"  {cid:32} {size_label(sz):6} {money(it['price']):>10}  {SITE_NAME.get(site, site)}")

    if not a.write:
        print("\n[dry-run] 加 --write 执行")
        return

    n_new = n_upd = 0
    for (cid, site, sz), it in sorted(best.items()):
        span = card_span(s, cid)
        if not span:
            print(f"  !! 找不到卡 {cid}")
            continue
        b = offers_bounds(s, span[0])
        if not b:
            print(f"  !! {cid} 没有 hk_offers 数组")
            continue
        new_txt = build_offer(it, cid)
        key = f"{cid}|{site}|{sz}"
        old_txt = state.get(key)
        if old_txt and old_txt in s:
            s = s.replace(old_txt, new_txt, 1)
            n_upd += 1
        else:
            arr = s[b[0]:b[1]]
            core = arr.rstrip()                 # 去掉尾部空白，保留原有排版
            trail = arr[len(core):]
            if core.strip():
                new_arr = core + ",\r\n   " + new_txt + trail
            else:
                new_arr = "\r\n   " + new_txt + "\r\n  "
            s = s[:b[0]] + new_arr + s[b[1]:]
            n_new += 1
        state[key] = new_txt

    io.open(DATA, "w", encoding="utf8", newline="").write(s)
    json.dump(state, open(STATE, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print(f"\n写入完成：新增 {n_new} 条 / 更新 {n_upd} 条")


if __name__ == "__main__":
    main()
