# -*- coding: utf-8 -*-
"""price.com.hk 扩站：把「同款多商家报价」灌进 hk_offers，让 shopSpread 覆盖更多卡

为什么用 price.com.hk（2026-12-19 实测）：
  一个商品页直接给出 **13 家商家的报价列表**（商家名 + 价格 + 更新日期 + 库存），
  还有「年份 / 容量」元数据。这正好是跨店价差要的东西 —— 一次抓取 = 13 条报价，
  而 Shopify 站一次只能给 1 家。

工具：patchright + persistent context + 真实 Chrome（headless=False 才过 Turnstile）。
  Turnstile 会先给 ~118 字的验证页，必须轮询等真实内容，不能固定 sleep。

用法：
  python _batch1/pc_spread.py --limit 5        # 小批验证
  python _batch1/pc_spread.py                  # 全量（约 15 分钟）
  python _batch1/pc_spread.py --only krug-rose

只读：不写 data.js，输出 _batch1/pc_spread_result.json
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.parse

from patchright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PROFILE = os.path.join(ROOT, "_archive", "_tmp", "pc_profile")
CHROME = "E:/Chrome/chrome.exe"
SRC = os.path.join(HERE, "spread_targets.json")
OUT = os.path.join(HERE, "pc_spread_result.json")

HOUSE_KW = {
    "Dom Pérignon": "dom perignon", "Louis Roederer": "louis roederer",
    "Veuve Clicquot": "veuve clicquot", "Moët & Chandon": "moet",
    "Bollinger": "bollinger", "Krug": "krug", "Salon": "salon",
    "Philipponnat": "philipponnat", "Deutz": "deutz", "Lanson": "lanson",
    "Delamotte": "delamotte", "Ruinart": "ruinart", "Bruno Paillard": "bruno paillard",
    "Jacques Selosse": "selosse", "Egly-Ouriet": "egly ouriet",
    "Larmandier-Bernier": "larmandier", "Pierre Péters": "pierre peters",
    "Charles Dufour": "charles dufour", "Roger Coulon": "roger coulon",
    "Jacquesson": "jacquesson", "Taittinger": "taittinger", "Perrier-Jouët": "perrier jouet",
    "Laurent-Perrier": "laurent perrier", "Charles Heidsieck": "charles heidsieck",
}
STOP = {"brut", "nv", "grand", "cru", "blanc", "de", "noirs", "extra", "zero",
        "dosage", "the", "and", "of", "vintage", "millesime", "millesimé",
        "reserve", "réserve", "premier", "1er", "cuvee", "cuvée"}
# 同名但不是同一款：限量版 / 联名 / 礼盒
BAD_TITLE = re.compile(r"limited|聯名|村上隆|basquiat|gift|禮盒|礼盒|coffret|套裝|\bGB\b", re.I)

# 提取：商品页 meta + 全部商家报价
EXTRACT = r"""
(()=>{
  const rows=[...document.querySelectorAll('.quotation-item')].map(n=>{
    const a=n.querySelector('.merchant-details a');
    const t=n.innerText;
    const m=t.match(/HK\$\s*\n?\s*([\d,]+)/);
    const d=t.match(/(20\d{2}-\d{2}-\d{2})\s*更新/);
    const s=t.match(/庫存[:：]\s*(\S+)/);
    return {shop:a?a.innerText.trim():'', price:m?+m[1].replace(/,/g,'') : 0,
            date:d?d[1]:'', stock:s?s[1]:''};
  }).filter(x=>x.price>0 && x.shop);
  const body=document.body.innerText;
  const g=(re)=>{const m=body.match(re); return m?m[1]:'';};
  return JSON.stringify({
    title:(document.querySelector('h1')||{}).innerText||'',
    year:g(/年份[:：]\s*\n?\s*(\d{4}|NV)/),
    vol:g(/容量[:：]\s*\n?\s*([\d.]+\s*ml|\d\s*L)/i),
    nQuote:g(/共\s*(\d+)\s*個報價/),
    rows
  });
})()
"""

# 搜索页：商品卡片（p id + 卡片文本，含年份/容量/价格区间）
SEARCH = r"""
(()=>{
  const out=[], seen=new Set();
  document.querySelectorAll('a[href*="product.php?p="]').forEach(a=>{
    const m=(a.getAttribute('href')||'').match(/p=(\d+)/); if(!m||seen.has(m[1]))return;
    seen.add(m[1]);
    const card=a.closest('div[class*="product"],li,article')||a.parentElement;
    out.push({p:m[1], text:(card?card.innerText:a.innerText).replace(/\s+/g,' ').trim().slice(0,120)});
  });
  return JSON.stringify(out.slice(0,10));
})()
"""


def wait_ready(page, limit_s=70):
    """Turnstile：轮询等真实内容（>2000 字且不含验证页文案）"""
    t0 = time.time()
    body = ""
    while time.time() - t0 < limit_s:
        page.wait_for_timeout(3500)
        try:
            body = page.inner_text("body")
        except Exception:
            continue
        if len(body) > 1800 and "正在进行安全验证" not in body[:400]:
            return body
    return body


def query_of(t):
    house = HOUSE_KW.get(t["house"], t["house"].lower())
    ce = t.get("cuvee_en") or ""
    y = re.search(r"\b(19|20)\d{2}\b", ce) or re.search(r"\b(19|20)\d{2}\b", t.get("id") or "")
    ce2 = re.sub(r"[·|]", " ", re.sub(r"\b(19|20)\d{2}\b", " ", ce))
    words = [w for w in re.split(r"[^A-Za-z0-9À-ÿ']+", ce2)
             if len(w) > 2 and w.lower() not in STOP and w.lower() not in set(house.split())]
    parts = [house] + ([y.group(0)] if y else []) + words[:2]
    return " ".join(parts), y


def cuvee_tokens(t):
    """cuvee 特征词 + 纯数字编号（242 / 743 这种）。
    2026-12-19：不加这道，price.com.hk 的搜索结果会大量错款 ——
    Collection 242 命中 Brut Premier、Clos d'Ambonnay 命中 Grande Cuvée 169ème、
    PN AYC21 命中 Special Cuvée、Lanson Noble 命中 Black Label。"""
    ce = (t.get("cuvee_en") or "")
    # 必须排除纯数字：4 位年份 "2000" 长度 >3 会混进 words，然后拿它自己匹配标题，
    # 导致 "Dom Perignon Vintage 2000" 被当成 P2 2000（实测漏过）
    words = [w.lower() for w in re.split(r"[^A-Za-z0-9À-ÿ']+", re.sub(r"[·|]", " ", ce))
             if len(w) > 3 and not w.isdigit() and w.lower() not in STOP]
    nums = [n for n in re.findall(r"\b(\d{3})\b", ce)]      # 242 / 743（3 位编号，不是年份）
    return words, nums


def build_neg(targets):
    """同酒庄其他款的专名（挡 Veuve Vintage 命中 Yellow Label 这类）"""
    idxp = os.path.join(HERE, "cards_index.json")
    if not os.path.exists(idxp):
        import subprocess
        js = ('const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
              'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
              'process.stdout.write(JSON.stringify(c.D.map(x=>({id:x.id,house:x.house_en,'
              'cuvee_en:x.cuvee_en||""}))));')
        r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
        open(idxp, "w", encoding="utf8").write(r.stdout)
    idx = json.load(open(idxp, encoding="utf8"))
    by_house = {}
    for c in idx:
        by_house.setdefault(c["house"], []).append(c)
    neg = {}
    for t in targets:
        mine = {w.lower() for w in re.split(r"[^A-Za-z0-9À-ÿ']+", t.get("cuvee_en") or "") if len(w) > 2}
        words = set()
        for o in by_house.get(t["house"], []):
            if o["id"] == t["id"]:
                continue
            for w in re.split(r"[^A-Za-z0-9À-ÿ']+", o["cuvee_en"] or ""):
                wl = w.lower()
                if len(wl) > 3 and wl not in STOP and not wl.isdigit() and wl not in mine:
                    words.add(wl)
        neg[t["id"]] = words
    return neg


def match_card(t, text, year, neg):
    """搜索结果卡片是否就是这张卡"""
    tl = text.lower()
    house = HOUSE_KW.get(t["house"], t["house"].lower())
    if house not in tl:
        return False
    if year and year.group(0) not in tl:
        return False
    words, nums = cuvee_tokens(t)
    for n in nums:
        if n not in text:                       # 3 位编号必须原样出现（242 / 743 / AYC 21 的 21 不在此列）
            return False
    if words and not any(w in tl for w in words):
        return False
    if neg and any(n in tl for n in neg):
        return False
    ct = (t.get("cuvee_en") or "").lower()
    for k in ("rose", "rosé", "blanc de blancs", "blanc de noirs"):
        if (k in tl) != (k in ct):
            return False
    if BAD_TITLE.search(text):
        return False
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()

    targets = json.load(open(SRC, encoding="utf8"))
    if a.only:
        targets = [t for t in targets if t["id"] == a.only]
    if a.limit:
        targets = targets[:a.limit]
    NEG = build_neg(targets)
    print("目标 %d 张" % len(targets), flush=True)
    if not os.path.exists(CHROME):
        print("找不到 Chrome:", CHROME)
        sys.exit(1)

    res = {}
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=PROFILE, headless=False, executable_path=CHROME)
        page = ctx.pages[0] if ctx.pages else ctx.new_page()

        for i, t in enumerate(targets, 1):
            q, year = query_of(t)
            t0 = time.time()
            try:
                page.goto("https://www.price.com.hk/search.php?g=A&q=" + urllib.parse.quote(q),
                          timeout=90000, wait_until="domcontentloaded")
                body = wait_ready(page, 45)
                if "正在进行安全验证" in body[:400]:
                    print("  [%d/%d] %-36s 搜索被拦" % (i, len(targets), t["id"]), flush=True)
                    res[t["id"]] = {"query": q, "hit": None, "rows": []}
                    continue
                cands = json.loads(page.evaluate(SEARCH))
                cands = [c for c in cands if match_card(t, c["text"], year, NEG[t["id"]])]
                if not cands:
                    print("  [%d/%d] %-36s 搜索无匹配（%d 候选）%3.0fs"
                          % (i, len(targets), t["id"], 0, time.time() - t0), flush=True)
                    res[t["id"]] = {"query": q, "hit": None, "rows": []}
                    continue

                # 逐个候选抓商品页，第一个「年份+容量都对」的就用
                hit, rows = None, []
                for c in cands[:2]:
                    page.goto("https://www.price.com.hk/product.php?p=" + c["p"],
                              timeout=90000, wait_until="domcontentloaded")
                    wait_ready(page, 60)
                    d = json.loads(page.evaluate(EXTRACT))
                    my = re.search(r"\b(19|20)\d{2}\b", d.get("year") or "")
                    ok_year = (year.group(0) in (d.get("year") or "")) if year else (
                        (d.get("year") or "") in ("", "NV"))
                    ok_vol = "750" in (d.get("vol") or "750")
                    ok_title = match_card(t, d.get("title") or "", year, NEG[t["id"]])
                    if not (ok_year and ok_vol and ok_title) or not d.get("rows"):
                        continue
                    hit, rows = c, d["rows"]
                    break

                if not hit:
                    print("  [%d/%d] %-36s 商品页年份/容量不符 %3.0fs"
                          % (i, len(targets), t["id"], time.time() - t0), flush=True)
                    res[t["id"]] = {"query": q, "hit": None, "rows": []}
                    continue

                prices = [r["price"] for r in rows]
                print("  [%d/%d] %-36s p=%-7s %2d 家 HK$%d-%d  %3.0fs"
                      % (i, len(targets), t["id"], hit["p"], len(rows),
                         min(prices), max(prices), time.time() - t0), flush=True)
                res[t["id"]] = {"query": q, "hit": hit, "year": d.get("year"),
                                "vol": d.get("vol"), "ptitle": d.get("title"), "rows": rows}
            except Exception as e:
                print("  [%d/%d] %-36s FAIL %s" % (i, len(targets), t["id"], str(e)[:60]), flush=True)
                res[t["id"]] = {"query": q, "hit": None, "rows": []}
            time.sleep(1.0)

        ctx.close()

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    ok = sum(1 for v in res.values() if v["rows"])
    multi = sum(1 for v in res.values() if len(v["rows"]) >= 2)
    print("\n命中 %d/%d（≥2 家 %d）→ %s" % (ok, len(res), multi, OUT))


if __name__ == "__main__":
    main()
