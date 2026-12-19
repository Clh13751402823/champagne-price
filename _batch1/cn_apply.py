# -*- coding: utf-8 -*-
"""把 cn_hunt 抓到的亿点免税价写进 data.js

规则（2026-12-19）：
- 卡上已有 `cn.presale` 的**不动主价**（那是"预售已下架"的历史状态，改 p 会让 isPresale 误判），
  只追加 cn_offers 留档
- 其余卡写 cn.p / ch / url / date / spec / note（_validate 要求 p>0 时 date+url 必填）
- 卡名不含白中白时，商品名带「白中白 / Blanc de Blancs」的跳过（Ruinart R Brut 会混进 BdB）
- 口径写清楚：亿点免税是**跨境保税价**，不是内地专柜零售价

用法：python _batch1/cn_apply.py --dry / python _batch1/cn_apply.py
"""
import argparse
import json
import os
import re
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")
RES = os.path.join(HERE, "cn_hunt_result.json")
BAK = os.path.join(ROOT, "data.before_cn.js")
TODAY = "2026-12-19"
CH = "亿点免税 billiondf（跨境保税）"


def esc(s):
    return str(s).replace("\\", "\\\\").replace('"', '\\"')


def load_cards():
    import subprocess
    js = ('const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
          'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
          'const o={};c.D.forEach(x=>{o[x.id]={p:x.cn&&x.cn.p||0,pre:!!(x.cn&&x.cn.presale),'
          'cuvee:(x.cuvee_cn||"")+" "+(x.cuvee_en||""),offers:(x.cn_offers||[]).map(y=>[y.ch,String(y.p)])}});'
          'process.stdout.write(JSON.stringify(o));')
    r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    return json.loads(r.stdout)


def span(text, start):
    """从 `cn:{` 的 `{` 起做括号匹配，返回 (obj_start, obj_end)；处理字符串与嵌套"""
    k = start
    depth, q, es = 0, False, False
    while k < len(text):
        ch = text[k]
        if q:
            if es:
                es = False
            elif ch == "\\":
                es = True
            elif ch == '"':
                q = False
        else:
            if ch == '"':
                q = True
            elif ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0:
                    return (start, k + 1)
        k += 1
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    a = ap.parse_args()

    res = json.load(open(RES, encoding="utf8"))
    cards = load_cards()
    text = open(DATA, encoding="utf8", newline="").read()
    orig = text

    wrote, kept = [], []
    for cid, hits in res.items():
        info = cards.get(cid)
        if not info or not hits:
            continue
        ctl = info["cuvee"].lower()
        pick = None
        for h in hits:
            tl = h["text"].lower()
            if "白中白" not in ctl and "blanc de blancs" not in ctl:
                if "白中白" in tl or "blanc de blancs" in tl:
                    continue
            pick = h
            break
        if not pick:
            continue

        price = round(pick["price"])
        url = "https://www.billiondf.com" + pick["url"]
        note = ("%s 亿点免税（跨境保税）¥%s；商品名「%s」；"
                "跨境保税价，非内地专柜/商超零售价" % (TODAY, price, pick["text"][:60]))

        i = text.find('id:"%s"' % cid)
        j = text.find("cn:{", i)
        if i < 0 or j < 0 or j - i > 3000:
            continue
        sp = span(text, j + 3)
        if not sp:
            continue
        s, e = sp
        obj = text[s:e]

        if info["pre"]:
            # 有 presale：只追加 cn_offers，不动主价
            k = text.find("cn_offers:[", i)
            if k < 0:
                continue
            kb = k + len("cn_offers:[")
            end = text.find("]", kb)
            body = text[kb:end].rstrip()
            sep = ",\r\n  " if body.strip() else "\r\n  "
            entry = ('{p:"¥%s", ch:"%s", spec:"750ml", tax:"跨境保税，运费按平台规则", '
                     'stock:"有货", url:"%s", date:"%s", note:"%s"}'
                     % (price, CH, url, TODAY, esc(note)))
            text = text[:kb] + body + sep + entry + "\r\n " + text[end:]
            kept.append((cid, price, "cn_offers"))
            continue

        pre_block = ""
        m = re.search(r",\s*presale:\s*\{", obj)
        if m:
            ps = span(obj, m.end() - 1)
            if ps:
                pre_block = obj[ps[0]:ps[1]]
        new = ('{p:%d, ch:"%s", url:"%s", urlType:"product", date:"%s", spec:"750ml", note:"%s"%s}'
               % (price, CH, url, TODAY, esc(note), (", presale:" + pre_block) if pre_block else ""))
        text = text[:s] + new + text[e:]
        wrote.append((cid, price, pick["text"][:34]))

    print("写主价 %d 张，仅写明细 %d 张" % (len(wrote), len(kept)))
    for cid, p, t in wrote:
        print("  ¥%-9s %-34s %s" % (p, cid, t))
    for cid, p, w in kept:
        print("  ¥%-9s %-34s (有 presale，只进明细)" % (p, cid))
    if a.dry:
        print("\n--dry：未写入")
        return
    if not (wrote or kept):
        print("无改动")
        return
    shutil.copy(DATA, BAK)
    open(DATA, "w", encoding="utf8", newline="").write(text)
    print("\n已写入，备份 → data.before_cn.js（%d → %d）" % (len(orig), len(text)))


if __name__ == "__main__":
    main()
