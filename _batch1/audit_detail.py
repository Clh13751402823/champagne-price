# -*- coding: utf-8 -*-
# 对审计报出的 15 张卡，列出采集里的全部报价（含年份），供逐条判断
import json, re, subprocess, glob, os

BASE = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\_batch1"
DATA = os.path.join(os.path.dirname(BASE), "data.js")
js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
      "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
      "console.log(JSON.stringify(c.__D));")
cards = json.loads(subprocess.run(["node", "-e", js, DATA], capture_output=True, text=True).stdout)

# 收集所有采集数据
prods = []
for f in glob.glob(os.path.join(BASE, "collect_scrapling_*_ac.json")) + \
         glob.glob(os.path.join(BASE, "collect_scrapling_*_all.json")) + \
         glob.glob(os.path.join(BASE, "collect_scrapling_*_A.json")) + \
         glob.glob(os.path.join(BASE, "collect_scrapling_*_B.json")):
    try:
        prods += json.load(open(f, encoding="utf8"))["products"]
    except Exception:
        pass
# 去重
seen, P = set(), []
for p in prods:
    k = (p.get("site"), p.get("title"), str(p.get("price")))
    if k not in seen:
        seen.add(k)
        P.append(p)
print(f"采集池 {len(P)} 条（去重后）\n")

TARGETS = ["jacquesson-cuvee-743", "louis-roederer-collection-242", "louis-roederer-cristal", "perrier-jouet-belle-epoque", "veuve-clicquot-la-grande-dame", "taittinger-comtes-de-champagne"]

STOP = {"blanc", "brut", "extra", "premier", "grand", "grande", "vintage", "rose", "cuvee",
        "collection", "champagne", "millesime", "millesimé"}


def toks(s):
    return {x for x in re.split(r"[^a-z0-9]+", (s or "").lower()) if len(x) >= 4 and x not in STOP}


for cid in TARGETS:
    c = next((x for x in cards if x["id"] == cid), None)
    if not c:
        continue
    ct = toks(cid.replace("-", " "))
    hk = c.get("hk") or {}
    print(f"\n{'='*70}\n{cid}  主价 {hk.get('p')} ({hk.get('m')})  vhk={c.get('vhk')}  vintage='{c.get('vintage')}'")
    print(f"  现有 offers: {[(o.get('p'), (o.get('spec') or '')[:16]) for o in (c.get('hk_offers') or [])]}")
    hits = []
    for p in P:
        t = (p.get("title") or "")
        if not p.get("available"):
            continue
        tt = toks(t)
        if len(ct & tt) >= max(1, len(ct) - 1):
            hits.append(p)
    if not hits:
        print("  采集里无匹配")
        continue
    for p in hits[:10]:
        yr = (re.search(r"(?:19|20)\d{2}", p.get("title") or "") or [""])[0]
        print(f"    {str(p.get('price')):>12}  {yr or '  NV':<5} {p.get('site','')[:20]:<20} {p.get('title','')[:44]}")
