# -*- coding: utf-8 -*-
# 审计 50 卡：主价是否真是 offers 里的最低？年份口径是否一致？
import json, re, subprocess

DATA = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\data.js"
js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
      "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
      "console.log(JSON.stringify(c.__D));")
cards = json.loads(subprocess.run(["node", "-e", js, DATA], capture_output=True, text=True).stdout)


def num(v):
    m = re.search(r"[\d,]+(?:\.\d+)?", str(v or ""))
    return float(m.group(0).replace(",", "")) if m else None


def valid_offers(arr):
    """排除无货/下架/已停售"""
    out = []
    for o in arr or []:
        txt = (o.get("stock") or "") + (o.get("p") or "")   # 只看 stock/p，不看 note（note 提到"下架"不代表本条无货）
        if re.search(r"无货|下架|停售|Sold|sold out|out of stock", txt):
            continue
        v = num(o.get("p"))
        if v and v > 0:
            out.append((v, o))
    return out


wrong_main, no_offers, yr_mismatch = [], [], []
for c in cards:
    cid = c["id"]
    hk = c.get("hk") or {}
    main = num(hk.get("p"))
    offs = valid_offers(c.get("hk_offers"))
    if not offs:
        if main:
            no_offers.append((cid, main, hk.get("m")))
        continue
    lo, lo_off = min(offs, key=lambda x: x[0])
    if main and main > lo + 0.01:
        wrong_main.append((cid, main, hk.get("m"), lo, lo_off.get("ch"), lo_off.get("spec")))

    # 年份口径：vintage 说"另有 X"但 offers 里没有该年份
    vint = str(c.get("vintage") or "")
    extra_yrs = re.findall(r"(19|20)\d{2}", vint)
    all_yrs = set(re.findall(r"(?:19|20)\d{2}", vint))
    off_yrs = set()
    for _, o in offs:
        off_yrs |= set(re.findall(r"(?:19|20)\d{2}", str(o.get("spec") or "") + str(o.get("note") or "")))
    missing = all_yrs - off_yrs - set([str(c.get("vhk") or "")])
    if len(all_yrs) > 1 and missing:
        yr_mismatch.append((cid, vint, sorted(all_yrs), sorted(off_yrs), sorted(missing)))

print(f"总卡 {len(cards)}\n")
print(f"=== ① 主价不是最低（{len(wrong_main)}）===")
for cid, main, m, lo, ch, spec in sorted(wrong_main, key=lambda x: -(x[1] - x[3])):
    diff = main - lo
    pct = diff / lo * 100
    print(f"  {cid:<34} 主 {main:>9.0f}({m[:16]:<16}) → 最低 {lo:>9.0f}({ch[:16]:<16}) 高 {diff:>7.0f} / {pct:>5.1f}%  [{spec[:14]}]")

print(f"\n=== ② 有主价但无 offers（{len(no_offers)}）===")
for cid, main, m in no_offers:
    print(f"  {cid:<34} {main:>9.0f}  {m}")

print(f"\n=== ③ 年份写了但 offers 里没有（{len(yr_mismatch)}）===")
for cid, vint, all_y, off_y, miss in yr_mismatch:
    print(f"  {cid:<34} vintage='{vint[:32]}'  写了{sorted(all_y)} 实际offer{sorted(off_y)} 缺{sorted(miss)}")
