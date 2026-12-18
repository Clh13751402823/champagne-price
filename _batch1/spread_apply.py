# -*- coding: utf-8 -*-
"""把 spread_hunt 抓到的第二家报价写进 data.js 的 hk_offers

口径（2026-12-19）：
- 只追加 hk_offers，**不动 hk.p 主价**（主价是人工挑的最低可下单价，自动改容易错）
- spec 继承卡上已有批次：有年份写 `750ml · 2015`，NV 卡写 `750ml · NV`，
  否则 `shopSpread` 的 specBatchKey 会把新报价分到「未标」组，和现有报价合不到一起
- 同站同价已存在的跳过（可重复跑）
- 备份 data.before_spread.js，跑完必须过 _validate

用法：
  python _batch1/spread_apply.py --dry     # 只打印将写入什么
  python _batch1/spread_apply.py           # 真写
"""
import argparse
import json
import os
import re
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")
RES = os.path.join(HERE, "spread_hunt_result.json")
BAK = os.path.join(ROOT, "data.before_spread.js")
TODAY = "2026-12-19"

SITE = {
    "ginsbergchan.com": "Ginsberg+Chan",
    "twomoreglasses.com": "Two More Glasses",
    "hkonlinewineshop.com": "HK Online Wine Shop",
    "kingswine.hk": "King's Wine Cellar",
    "openbottle.com.hk": "Open Bottle",
    "thevintageclub.hk": "The Vintage Club",
    "jebsenwinesandspirits.com": "Jebsen Wines & Spirits",
    "cellar-door.wine": "Cellar Door",
    "mywineman.com": "MyWineMan",
    "lyndhurstwine.com": "Lyndhurst Wine",
    "burgundycave.com": "Burgundy Cave",
    "winecenturyhk.com": "Wine Century HK",
    "altayawines.com": "Altaya Wines",
    "finewineasia.com": "Fine Wine Asia",
}


def load_cards(src=None):
    """从 data.js 里取每张卡的 hk.spec / 已有 hk_offers 的 (渠道, 价格) 集合"""
    import subprocess
    js = (
        'const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
        'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
        'const o={};c.D.forEach(x=>{o[x.id]={spec:x.hk&&x.hk.spec||"",'
        'offers:(x.hk_offers||[]).map(y=>[y.ch,String(y.p)])}});'
        'process.stdout.write(JSON.stringify(o));'
    )
    out = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    return json.loads(out.stdout)


def batch_spec(card_spec, title):
    """新报价的 spec 继承卡上批次，避免 specBatchKey 分到不同组"""
    y = re.search(r"\b(19|20)\d{2}\b", title)
    if y:
        return "750ml · " + y.group(0)
    if re.search(r"\bNV\b|non[- ]vintage", card_spec, re.I):
        return "750ml · NV"
    cy = re.search(r"\b(19|20)\d{2}\b", card_spec)
    if cy:
        return "750ml · " + cy.group(0)
    return "750ml · NV"          # 无年份信息的静态款按 NV（香槟绝大多数是 NV）


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def find_block(text, cid):
    """定位某张卡的 hk_offers 数组区间 → (start, end) 为 `[` 后到 `]` 前"""
    i = text.find('id:"%s"' % cid)
    if i < 0:
        return None
    j = text.find("hk_offers:[", i)
    if j < 0 or j - i > 20000:
        return None
    k = j + len("hk_offers:[")
    depth, q, esc_ = 1, False, False
    while k < len(text):
        ch = text[k]
        if q:
            if esc_:
                esc_ = False
            elif ch == "\\":
                esc_ = True
            elif ch == '"':
                q = False
        else:
            if ch == '"':
                q = True
            elif ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
                if depth == 0:
                    return (j + len("hk_offers:["), k)
        k += 1
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    a = ap.parse_args()

    res = json.load(open(RES, encoding="utf8"))
    cards = load_cards()
    # newline="" 保留原始 CRLF：默认 universal newline 会把 \r\n 读成 \n，写回时整个文件变 LF，
    # 和项目里 CRLF 的写法混排（之前 enrich.js 就因为这个吃过锚点匹配不到的亏）
    text = open(DATA, encoding="utf8", newline="").read()
    orig = text

    added, skipped = [], 0
    for cid, hits in res.items():
        if not hits:
            continue
        info = cards.get(cid)
        if not info:
            continue
        blk = find_block(text, cid)
        if not blk:
            print("  !! 未定位 hk_offers:", cid)
            continue
        s, e = blk
        have = {(c, str(p)) for c, p in info["offers"]}
        havech = {c for c, _ in have}
        ins = []
        for h in hits[:2]:                     # 每卡最多补 2 家，避免噪音
            ch = SITE.get(h["site"], h["site"])
            p = "HK$" + format(h["price"], ",.0f")
            if (ch, p) in have:
                skipped += 1
                continue
            if ch in havech:                   # 同渠道已有报价，不重复堆
                skipped += 1
                continue
            spec = batch_spec(info["spec"], h["title"])
            ins.append(
                '{p:"%s", ch:"%s", spec:"%s", tax:"按页面规则", stock:"有货", '
                'url:"%s", date:"%s", note:"spread_hunt 补采；商品名「%s」，规格由标题判定"}'
                % (p, esc(ch), spec, esc(h["url"]), TODAY, esc(h["title"]))
            )
            havech.add(ch)
            added.append((cid, ch, p, spec))
        if not ins:
            continue
        body = text[s:e].rstrip()
        sep = ",\r\n  " if body.strip() else "\r\n  "
        text = text[:s] + body + sep + ",\r\n  ".join(ins) + "\r\n " + text[e:]

    print("新增 %d 条，跳过 %d 条" % (len(added), skipped))
    for cid, ch, p, spec in added:
        print("  +", cid, "|", ch, "|", p, "|", spec)
    if a.dry:
        print("\n--dry：未写入")
        return
    if not added:
        print("无改动")
        return
    shutil.copy(DATA, BAK)
    open(DATA, "w", encoding="utf8", newline="").write(text)
    print("\n已写入，备份 → data.before_spread.js（原 %d 字节 → 现 %d）" % (len(orig), len(text)))




if __name__ == "__main__":
    main()
