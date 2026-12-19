# -*- coding: utf-8 -*-
"""把 price.com.hk 抓到的商家报价写进 data.js 的 hk_offers

规则（2026-12-19）：
- 只追加 hk_offers，不动 hk.p 主价
- 只收 180 天内的商家报价（price.com.hk 上很多"查詢"挂着 2023/2025 的老价）
- 每卡最多 6 家：按价格排序取最低 3 + 最高 3 —— 价差上下界都在，明细也不至于太长
- 渠道名加 "（price.com.hk）" 后缀，便于溯源，也避免和直营站同名冲突
- spec 继承卡上批次：有年份写 `750ml · 2015`，NV 写 `750ml · NV`（否则 shopSpread 分不到同组）

用法：
  python _batch1/pc_apply.py --dry
  python _batch1/pc_apply.py
"""
import argparse
import datetime
import json
import os
import re
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")
RES = os.path.join(HERE, "pc_spread_result.json")
BAK = os.path.join(ROOT, "data.before_pc.js")

CUTOFF = (datetime.date.today() - datetime.timedelta(days=180)).isoformat()
MAX_PER_CARD = 6


def load_cards():
    import subprocess
    js = ('const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
          'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
          'const o={};c.D.forEach(x=>{o[x.id]={spec:x.hk&&x.hk.spec||"",p:x.hk&&x.hk.p||0,'
          'offers:(x.hk_offers||[]).map(y=>[y.ch,String(y.p)])}});'
          'process.stdout.write(JSON.stringify(o));')
    r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    return json.loads(r.stdout)


def batch_spec(card_spec, year):
    if year and re.match(r"^(19|20)\d{2}$", str(year)):
        return "750ml · " + str(year)
    return "750ml · NV"


def esc(s):
    return str(s).replace("\\", "\\\\").replace('"', '\\"')


def find_block(text, cid):
    i = text.find('id:"%s"' % cid)
    if i < 0:
        return None
    j = text.find("hk_offers:[", i)
    if j < 0 or j - i > 20000:
        return None
    k = j + len("hk_offers:[")
    depth, q, es = 1, False, False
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
            elif ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
                if depth == 0:
                    return (j + len("hk_offers:["), k)
        k += 1
    return None


def pick_rows(rows):
    """日期过滤 + 取最低 3 / 最高 3"""
    rows = [r for r in rows if r.get("price", 0) > 0 and (r.get("date") or "") >= CUTOFF]
    if not rows:
        return []
    rows.sort(key=lambda r: r["price"])
    if len(rows) <= MAX_PER_CARD:
        return rows
    low, high = rows[:3], rows[-3:]
    out, seen = [], set()
    for r in low + high:
        k = (r["shop"], r["price"])
        if k in seen:
            continue
        seen.add(k)
        out.append(r)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    a = ap.parse_args()

    res = json.load(open(RES, encoding="utf8"))
    cards = load_cards()
    text = open(DATA, encoding="utf8", newline="").read()
    orig = text

    added, skipped = [], 0
    for cid, v in res.items():
        rows = pick_rows(v.get("rows") or [])
        if len(rows) < 2:
            continue
        info = cards.get(cid)
        blk = find_block(text, cid) if info else None
        if not blk:
            continue
        s, e = blk
        have = {(c, str(p)) for c, p in info["offers"]}
        havech = {c.replace("（price.com.hk）", "").strip() for c, _ in have}
        spec = batch_spec(info["spec"], v.get("year"))
        url = "https://www.price.com.hk/product.php?p=" + (v.get("hit") or {}).get("p", "")
        ins = []
        for r in rows:
            ch = r["shop"].strip()
            p = "HK$" + format(r["price"], ",.0f")
            if ch in havech or (ch + "（price.com.hk）", p) in have:
                skipped += 1
                continue
            ins.append(
                '{p:"%s", ch:"%s", spec:"%s", tax:"按页面规则", stock:"%s", url:"%s", date:"%s", '
                'note:"price.com.hk 平台报价；商家自更新 %s；价格来自平台聚合列表"}'
                % (p, esc(ch) + "（price.com.hk）", spec, esc(r.get("stock") or "查詢"),
                   url, r.get("date") or "", r.get("date") or "")
            )
            havech.add(ch)
            added.append((cid, ch, p, spec, r.get("date")))
        if not ins:
            continue
        body = text[s:e].rstrip()
        sep = ",\r\n  " if body.strip() else "\r\n  "
        text = text[:s] + body + sep + ",\r\n  ".join(ins) + "\r\n " + text[e:]

    print("新增 %d 条，跳过 %d 条" % (len(added), skipped))
    for cid, ch, p, spec, d in added:
        print("  + %-38s %-24s %-11s %-14s %s" % (cid, ch[:24], p, spec, d))
    if a.dry:
        print("\n--dry：未写入")
        return
    if not added:
        print("无改动")
        return
    shutil.copy(DATA, BAK)
    open(DATA, "w", encoding="utf8", newline="").write(text)
    print("\n已写入，备份 → data.before_pc.js（%d → %d 字节）" % (len(orig), len(text)))


if __name__ == "__main__":
    main()
