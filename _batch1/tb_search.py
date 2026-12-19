# -*- coding: utf-8 -*-
"""淘宝按酒款搜索补内地价（A + B2 缺价的热门款）

登录态：_archive/_tmp/tb_profile（tb_login.py 扫一次码，长期有效）
工具：patchright + 真实 Chrome + headless=False（淘宝搜索页对 headless 不友好）

淘宝标题很脏，必须严格过滤，否则会收进一堆错价：
  「唐培里侬2018年份香槟王 Damien Hirst联名限量版 ¥2,333」← 联名版
  「KRUG 173/172/170 年份酒礼盒 ¥1,575」← 多款打包
  「Krug Vintage 2000 库克年份香槟 2008-09」← 标题两个年份
规则：house 命中 + 必含"香槟" + 排除限量/联名/礼盒/合集/套装 + 年份必须唯一且一致 + 价格量级校验

用法：python _batch1/tb_search.py --limit 5 / python _batch1/tb_search.py
只读：输出 _batch1/tb_search_result.json
"""
import argparse
import json
import os
import re
import subprocess
import sys
import urllib.parse

from patchright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PROF = os.path.join(ROOT, "_archive", "_tmp", "tb_profile")
CHROME = "E:/Chrome/chrome.exe"
OUT = os.path.join(HERE, "tb_search_result.json")

# 口径单一事实源：_batch1/rules.json 的 taobao 段（2026-12-20 起收口到这里，
# 禁止在脚本里硬编码 FX / 量级区间 / 款式词 / 规格词；改口径跑 --check）
sys.path.insert(0, HERE)
import rules as _rules                        # noqa: E402
_TB = _rules.load()["taobao"]
FX = float(_TB["fx"])                 # HKD → CNY 近似，仅用于量级校验
PRICE_LO, PRICE_HI = _TB["price_ratio"]

# 不是同一款：联名/限量/礼盒/合集/套装/多支
BAD = re.compile("|".join(_TB["bad"]), re.I)
# 规格不符：卡都是 750ml 单瓶，大瓶/半瓶/迷你都不能直接比
BIG = re.compile("|".join(_TB["big"]), re.I)
MERCH = re.compile("|".join(_TB["merch"]), re.I)

# 中文/英文别名（淘宝标题中英混写严重）
ALIAS = {
    "Dom Pérignon": ["唐培里侬", "dom perignon", "dom pelignon", "香槟王"],
    "Louis Roederer": ["路易王妃", "roederer", "水晶"],
    "Veuve Clicquot": ["凯歌", "veuve"],
    "Moët & Chandon": ["酩悦", "moet"],
    "Bollinger": ["堡林爵", "bollinger", "玻璃利"],
    "Krug": ["库克", "krug"],
    "Salon": ["沙龙", "salon"],
    "Philipponnat": ["菲丽宝娜", "philipponnat"],
    "Deutz": ["德茨", "蒂姿", "deutz"],
    "Lanson": ["朗颂", "lanson"],
    "Delamotte": ["德拉梦", "delamotte"],
    "Ruinart": ["瑞纳特", "ruinart"],
    "Taittinger": ["泰亭哲", "taittinger"],
    "Perrier-Jouët": ["巴黎之花", "perrier"],
    "Laurent-Perrier": ["罗兰百悦", "laurent"],
    "Charles Heidsieck": ["哈雪", "heidsieck"],
    "Jacques Selosse": ["瑟洛斯", "selosse"],
    "Egly-Ouriet": ["欧格丽", "egly"],
}


def load_targets():
    """缺内地价的 A + B2，按热度（有香港价优先、价格高优先）"""
    js = ('const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
          'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
          'process.stdout.write(JSON.stringify(c.D.filter(x=>(x.group==="A"||x.group==="B2")'
          '&&!(x.cn&&x.cn.p>0)&&!(x.cn&&x.cn.presale)).map(x=>({id:x.id,g:x.group,'
          'hc:x.house_cn,he:x.house_en,cc:x.cuvee_cn,ce:x.cuvee_en,v:x.vintage,hk:x.hk&&x.hk.p||0}))))')
    r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    return json.loads(r.stdout)


# 款式硬区分：卡是这几类时，标题必须含对应词，否则直接丢弃（不是扣分）。
# Rosé / Ice / Blanc de Blancs 和对应的 Brut 是完全不同的酒 ——
# 不加这条：krug-rose 命中 Grande Cuvée、moet-ice 命中普通 Imperial、pj-bdb 命中 Grand Brut。
STYLE_REQ = {k: tuple(v) for k, v in _TB["style_req"].items()}

STOP_W = {"brut", "nv", "grand", "cru", "blanc", "noirs", "extra", "zero", "dosage",
          "vintage", "millesime", "reserve", "premier", "cuvee", "edition", "champagne"}


def must_of(card):
    """cuvee 的辨识词。取最长的那个（Reserve 太通用，Perpetuelle 才有辨识度）；
    全是缩写时（PN AYC 21）退化为 2-4 字母缩写。
    不加这道：Bollinger PN AYC21 会命中「堡林爵特酿 SPECIAL CUVÉE ¥580」，
    Philipponnat Reserve Perpetuelle 会命中「皇家 reserve brut 桃红 ¥556」。"""
    ce = card.get("ce") or ""
    toks = [t.lower() for t in re.split(r"[^A-Za-z0-9À-ÿ']+", ce) if t]
    long = [t for t in toks if len(t) >= 5 and not t.isdigit() and t not in STOP_W]
    if long:
        return max(long, key=len)
    short = [t for t in toks if 2 <= len(t) <= 4 and t.isalpha() and t not in ("nv", "de", "la")]
    return short[0] if short else ""


def years_of(t):
    return set(re.findall(r"\b(19|20)\d{2}\b", t))


def score(card, title, price):
    """淘宝标题以中文为主，英文 cuvee 词几乎不出现 → 硬校验必然 0 命中。
    改成打分：分数只用于排序 + 初筛，最终由人工确认（见 tb_confirm）。
    返回 (score, reasons)；score<=0 直接丢弃。"""
    tl = title.lower()
    if MERCH.search(title) or "香槟" not in title:
        return 0, []
    if BIG.search(title):
        return 0, []
    names = ALIAS.get(card["he"], [])
    if not any(n in tl for n in names):
        return 0, []
    sc, why = 10, ["house"]
    if BAD.search(title):
        sc -= 15
        why.append("-限量/礼盒")
    ctext = (card.get("cc") or "") + (card.get("ce") or "").lower()
    for key, words in STYLE_REQ.items():
        if key in ctext and not any(w in tl for w in words):
            return 0, []
    ROSE = tuple(_TB["rose"])
    if not any(k in ctext for k in ROSE) and any(k in tl for k in ROSE):
        sc -= 20
        why.append("-桃红")
    # 年份：卡有年份要求出现且唯一；卡 NV 时出现年份扣分
    cy = re.search(r"\b(19|20)\d{2}\b", card.get("v") or "")
    ys = years_of(title)
    if cy:
        if cy.group(0) in ys:
            sc += 8
            why.append("+年份")
            if len(ys) > 1:
                sc -= 6
                why.append("-多年份")
        else:
            sc -= 12
            why.append("-年份不符")
    elif ys:
        sc -= 10
        why.append("-卡NV但标年份")
    # cuvee 辨识词（中英都试）
    mu = must_of(card)
    if mu and mu in tl:
        sc += 6
        why.append("+cuvee")
    elif mu:
        sc -= 4
    # 量级
    hk = card.get("hk") or 0
    if hk and price:
        r = price / (hk * FX)
        if r < PRICE_LO or r > PRICE_HI:
            sc -= 12
            why.append("-量级异常")
        else:
            sc += 3
    return sc, why


def cards_of(page):
    return json.loads(page.evaluate(r"""
    (()=>{
      const out=[];
      document.querySelectorAll('a[href*="item.taobao"],a[href*="detail.tmall"],a[href*="item.htm"]').forEach(a=>{
        const t=a.innerText.replace(/\s+/g,' ').trim();
        if(t.length<12) return;
        const m=t.match(/¥\s*([\d.]+)/);
        out.push({t:t.slice(0,110), p:m?parseFloat(m[1]):0, h:a.getAttribute('href')||''});
      });
      return JSON.stringify(out);
    })()
    """))


def query_of(card):
    n = ALIAS.get(card["he"], [card["hc"]])[0]
    y = re.search(r"\b(19|20)\d{2}\b", card.get("v") or "")
    q = n + " 香槟" + (" " + y.group(0) if y else "")
    return q


def check_rules():
    """自检淘宝口径：必需键都在且非空。改 rules.json 后跑一下，确认没写坏/没删键。"""
    keys = ("fx", "price_ratio", "big", "merch", "bad", "style_req", "rose")
    miss = [k for k in keys if not _TB.get(k)]
    if miss:
        print("✗ rules.json['taobao'] 缺口径键：" + ", ".join(miss))
        return 1
    print("✓ 淘宝口径自检通过（来源 _batch1/rules.json → taobao）")
    print(f"  fx={FX}  量级 {PRICE_LO}~{PRICE_HI}")
    print(f"  款式硬规则 {len(_TB['style_req'])} 类：{list(_TB['style_req'])}")
    print(f"  规格词 {len(_TB['big'])} · 联名/礼盒词 {len(_TB['bad'])} · 周边词 {len(_TB['merch'])}")
    return 0


def main():
    if "--check" in sys.argv:
        sys.exit(check_rules())
    ap = argparse.ArgumentParser()
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()
    targets = load_targets()
    # A 组（大厂标准款）最常见、最容易在淘宝找到；B2 按港价从低到高（越贵越稀有）
    targets.sort(key=lambda c: (0 if c["g"] == "A" else 1, c["hk"]))
    if a.limit:
        targets = targets[:a.limit]
    print("目标 %d 张（A+B2 缺价）" % len(targets), flush=True)
    if not os.path.exists(CHROME):
        print("找不到 Chrome:", CHROME)
        sys.exit(1)

    res = {}
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=PROF, headless=False, executable_path=CHROME)
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()
        for i, c in enumerate(targets, 1):
            q = query_of(c)
            try:
                pg.goto("https://s.taobao.com/search?q=" + urllib.parse.quote(q),
                        timeout=90000, wait_until="domcontentloaded")
                pg.wait_for_timeout(6500)
                for _ in range(2):
                    pg.evaluate("window.scrollBy(0,800)")
                    pg.wait_for_timeout(700)
                items = cards_of(pg)
                scored = []
                for it in items:
                    sc, why = score(c, it["t"], it["p"])
                    if sc > 0:
                        it["score"] = sc
                        it["why"] = why
                        scored.append(it)
                scored.sort(key=lambda x: (-x["score"], x["p"] or 9e9))
                hits = scored[:5]
                res[c["id"]] = hits
                flag = "✅" if hits else "✗ "
                print("%s[%d/%d] %-32s %-18s 命中 %d" % (flag, i, len(targets), c["id"], q[:18], len(hits)), flush=True)
                for h in hits[:2]:
                    print("      ¥%-9s %s" % (h["p"], h["t"][:56]), flush=True)
            except Exception as e:
                print("  [%d/%d] %-32s FAIL %s" % (i, len(targets), c["id"], str(e)[:50]), flush=True)
                res[c["id"]] = []
            pg.wait_for_timeout(500)
        ctx.close()

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    ok = sum(1 for v in res.values() if v)
    print("\n命中 %d/%d → %s" % (ok, len(res), OUT))


if __name__ == "__main__":
    main()
