# -*- coding: utf-8 -*-
"""核对已有内地价：淘宝当前价 vs 记录价

只读，不改 data.js。输出 _batch1/tb_verify_result.json + 控制台对照表。

口径：淘宝价是**零售挂牌价**（可能含券后），记录价来自京东/有赞/亿点免税等不同渠道，
差异 ≤10% 视为一致；>10% 标「偏高/偏低」，>25% 标「可疑」，供人工判断。
"""
import json
import os
import re
import subprocess
import sys
import urllib.parse

import tb_search as T
from patchright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, "tb_verify_result.json")


def load_priced():
    js = ('const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
          'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
          'process.stdout.write(JSON.stringify(c.D.filter(x=>x.cn&&x.cn.p>0).map(x=>({'
          'id:x.id,g:x.group,hc:x.house_cn,he:x.house_en,cc:x.cuvee_cn,ce:x.cuvee_en||"",'
          'v:x.vintage,p:x.cn.p,ch:x.cn.ch||"",d:x.cn.date||"",hk:x.hk&&x.hk.p||0}))))')
    r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf8")
    return json.loads(r.stdout)


def main():
    targets = load_priced()
    targets.sort(key=lambda c: -c["p"])
    print("待核对 %d 张\n" % len(targets), flush=True)

    res = []
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=T.PROF, headless=False, executable_path=T.CHROME)
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()
        for i, c in enumerate(targets, 1):
            q = T.query_of(c)
            row = {"id": c["id"], "rec": c["p"], "ch": c["ch"], "date": c["d"],
                   "q": q, "cands": []}
            try:
                pg.goto("https://s.taobao.com/search?q=" + urllib.parse.quote(q),
                        timeout=90000, wait_until="domcontentloaded")
                pg.wait_for_timeout(6500)
                for _ in range(2):
                    pg.evaluate("window.scrollBy(0,800)")
                    pg.wait_for_timeout(700)
                items = T.cards_of(pg)
                scored = []
                for it in items:
                    sc, why = T.score(c, it["t"], it["p"])
                    if sc > 0:
                        it["score"] = sc
                        it["why"] = why
                        scored.append(it)
                scored.sort(key=lambda x: (-x["score"], x["p"] or 9e9))
                row["cands"] = scored[:4]
                best = scored[0] if scored else None
                if best and best["p"]:
                    diff = (best["p"] - c["p"]) / c["p"] * 100
                    row["diff"] = round(diff, 1)
                    tag = ("一致" if abs(diff) <= 10 else
                           ("偏高 %.0f%%" % diff if diff > 0 else "偏低 %.0f%%" % diff))
                    if abs(diff) > 25:
                        tag = "⚠ " + tag
                else:
                    row["diff"] = None
                    tag = "无候选"
                print("[%d/%d] %-34s 记录 ¥%-9s 淘宝 ¥%-8s %s"
                      % (i, len(targets), c["id"], c["p"],
                         best["p"] if best else "-", tag), flush=True)
                for k, it in enumerate(scored[:3]):
                    print("        %d) ¥%-8s %s" % (k + 1, it["p"], it["t"][:72]), flush=True)
            except Exception as e:
                row["diff"] = None
                print("[%d/%d] %-34s FAIL %s" % (i, len(targets), c["id"], str(e)[:50]), flush=True)
            res.append(row)
            pg.wait_for_timeout(400)
        ctx.close()

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    ok = sum(1 for r in res if r["diff"] is not None)
    big = sum(1 for r in res if r["diff"] is not None and abs(r["diff"]) > 25)
    print("\n有对比 %d/%d，其中偏差 >25%% 的 %d 张 → %s" % (ok, len(res), big, OUT))


if __name__ == "__main__":
    sys.exit(main())
