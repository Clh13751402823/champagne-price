# -*- coding: utf-8 -*-
"""内地价补采：亿点免税（billiondf.com，跨境保税比价站）

为什么是它（2026-12-19 实测）：
  京东 search.jd.com → "京东-欢迎登录"（强制登录）
  酒仙网 / 酒窝网 → 搜索页只渲染头部，商品列表要滚动 + 异步，且价格空
  亿点免税 → `/search?q=香槟` 直接给 20 个商品卡片，格式「名称 ¥现价 原价」，可抓

口径（重要）：亿点免税是**跨境保税价**，不等于内地专柜/商超零售价，
note 里必须写明，页面 `sourceType` 也标 platform。

用法：
  python _batch1/cn_hunt.py --limit 3
  python _batch1/cn_hunt.py
只读：输出 _batch1/cn_hunt_result.json
"""
import argparse
import json
import os
import re
import sys
import urllib.parse

from patchright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CHROME = "E:/Chrome/chrome.exe"
OUT = os.path.join(HERE, "cn_hunt_result.json")
PROFILE = os.path.join(ROOT, "_archive", "_tmp", "bdf_profile")

# 20 张热门款：A 组缺价的 10 张 + B2 最常见 prestige 10 张
TARGETS = [
    # id, house_cn, house_en, 年份, 款式词（必须命中之一）, 说明
    ("dom-perignon-vintage-2018", "唐培里侬", "dom perignon", "2018", [], "Vintage 2018", "唐培里侬2018"),
    ("louis-roederer-collection-242", "路易王妃", "roederer", "", ["242"], "Collection 242", "路易王妃242"),
    ("delta-deutz-brut-classic", "蒂姿", "deutz", "", [], "Brut Classic", "Deutz"),
    ("delta-ruinart-r-brut", "瑞纳特", "ruinart", "", [], "R de Ruinart", "Ruinart"),
    ("philipponnat-royale-reserve-rose", "菲丽宝娜", "philipponnat", "", ["桃红", "粉红", "rose"], "Royale Rosé", "菲丽宝娜"),
    ("bollinger-pn-ayc21", "堡林爵", "bollinger", "", ["pn", "ayc"], "PN AYC21", "堡林爵PN"),
    ("bollinger-lga-rose-2014", "堡林爵", "bollinger", "2014", ["桃红", "粉红", "rose"], "LGA Rosé 2014", "堡林爵桃红2014"),
    ("louis-roederer-bdb-2016", "路易王妃", "roederer", "2016", ["白中白"], "Brut BdB 2016", "路易王妃白中白"),
    ("moet-ice-imperial", "酩悦", "moet", "", ["冰", "ice"], "Ice Impérial", "酩悦Ice"),
    ("moet-grand-vintage-2012", "酩悦", "moet", "2012", [], "Grand Vintage 2012", "酩悦年份2012"),

    ("louis-roederer-cristal-2014", "路易王妃", "cristal", "2014", ["水晶", "cristal"], "Cristal 2014", "路易王妃水晶2014"),
    ("louis-roederer-cristal-2013", "路易王妃", "cristal", "2013", ["水晶", "cristal"], "Cristal 2013", "路易王妃水晶2013"),
    ("louis-roederer-cristal-2012", "路易王妃", "cristal", "2012", ["水晶", "cristal"], "Cristal 2012", "路易王妃水晶2012"),
    ("krug-vintage", "库克", "krug", "2008", [], "Krug Vintage 2008", "库克年份2008"),
    ("krug-vintage-2004", "库克", "krug", "2004", [], "Krug Vintage 2004", "库克年份2004"),
    ("krug-vintage-2006", "库克", "krug", "2006", [], "Krug Vintage 2006", "库克年份2006"),
    ("dom-perignon-p2", "唐培里侬", "dom perignon", "2008", ["p2", "二度"], "P2 2008", "唐培里侬P2"),
    ("dom-perignon-p2-2003", "唐培里侬", "dom perignon", "2003", ["p2", "二度"], "P2 2003", "唐培里侬P2 2003"),
    ("veuve-clicquot-la-grande-dame", "凯歌", "veuve", "", ["贵妇", "grande dame"], "La Grande Dame", "凯歌贵妇"),
    ("laurent-perrier-grand-siecle", "罗兰百悦", "laurent", "", ["盛世", "siecle"], "Grand Siècle", "罗兰百悦盛世"),
]

# 非酒类干扰（"深香槟色眼影""香槟色发圈"）
NOT_WINE = re.compile(r"眼影|发圈|香水|护肤|口红|面霜|彩妆|指甲|手机壳|香槟色|禮盒裝?$", re.I)


def cards(page):
    """搜索结果卡片 → [{url, text, price}]"""
    return json.loads(page.evaluate(r"""
    (()=>{
      const out=[];
      document.querySelectorAll('a[href*="/product/"]').forEach(a=>{
        const t=a.innerText.replace(/\s+/g,' ').trim();
        if(!/¥/.test(t) || t.length<10) return;
        const m=t.match(/¥\s*([\d,]+(?:\.\d+)?)/);
        out.push({url:a.getAttribute('href'), text:t, price:m?parseFloat(m[1].replace(/,/g,'')):0});
      });
      return JSON.stringify(out);
    })()
    """))


def match(t, house_cn, house_en, year, kw):
    if NOT_WINE.search(t):
        return False
    if "香槟" not in t:
        return False
    tl = t.lower()
    if house_cn not in t and house_en not in tl:
        return False
    if year and year not in t:
        return False
    if not year:
        # 卡是 NV：商品名标了年份又没写 NV 的，不是同款
        y = re.search(r"\b(19|20)\d{2}\b", t)
        if y and not re.search(r"\bNV\b|无年份", t, re.I):
            return False
    if kw and not any(k in tl for k in kw):
        return False
    # 款式双向校验：卡没要桃红/粉红时，商品名带 rose 的一律排除
    # （实测 Deutz Brut Classic 会把「德茨粉红香槟 ¥453」一起收进来）
    ROSE = ["桃红", "粉红", "rose", "rosé"]
    if not any(k in kw for k in ROSE) and any(k in tl for k in ROSE):
        return False
    # 限量 / 联名 / 礼盒：同名但不是同一款，价差没有可比性
    # （实测 DP 2018 只搜到「Damien Hirst 限量版 ¥1482」，普通版平台没有）
    if re.search(r"限量|limited|联名|hirst|礼盒|禮盒|套装|套裝|双支|雙支", t, re.I):
        return False
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()
    targets = TARGETS[:a.limit] if a.limit else TARGETS
    print("目标 %d 张" % len(targets), flush=True)
    if not os.path.exists(CHROME):
        print("找不到 Chrome:", CHROME)
        sys.exit(1)

    res = {}
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=PROFILE, headless=True, executable_path=CHROME)
        page = ctx.pages[0] if ctx.pages else ctx.new_page()

        for i, (cid, cn, en, year, kw, desc, q) in enumerate(targets, 1):
            try:
                page.goto("https://www.billiondf.com/search?q=" + urllib.parse.quote(q),
                          timeout=60000, wait_until="domcontentloaded")
                page.wait_for_timeout(4000)
                for _ in range(4):
                    page.evaluate("window.scrollBy(0,900)")
                    page.wait_for_timeout(700)
                cands = cards(page)
                hits = [c for c in cands if match(c["text"], cn, en, year, kw)]
                # 没命中就用 house_en 再搜一次（部分商品名是英文）
                if not hits and en != cn:
                    page.goto("https://www.billiondf.com/search?q=" + urllib.parse.quote(en),
                              timeout=60000, wait_until="domcontentloaded")
                    page.wait_for_timeout(4000)
                    for _ in range(4):
                        page.evaluate("window.scrollBy(0,900)")
                        page.wait_for_timeout(700)
                    hits = [c for c in cards(page) if match(c["text"], cn, en, year, kw)]
                hits.sort(key=lambda c: c["price"] or 9e9)
                res[cid] = hits
                flag = "✅" if hits else "✗ "
                print("%s[%d/%d] %-34s %-12s 命中 %d" % (flag, i, len(targets), cid, desc, len(hits)), flush=True)
                for h in hits[:2]:
                    print("      ¥%-9s %s" % (h["price"], h["text"][:52]), flush=True)
            except Exception as e:
                print("  [%d/%d] %-34s FAIL %s" % (i, len(targets), cid, str(e)[:60]), flush=True)
                res[cid] = []
            page.wait_for_timeout(400)
        ctx.close()

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    ok = sum(1 for v in res.values() if v)
    print("\n命中 %d/%d → %s" % (ok, len(res), OUT))


if __name__ == "__main__":
    main()
