# -*- coding: utf-8 -*-
# 给无内地价的卡写说明 note（区分"业务事实"和"数据缺口"），只写 cn.note 为空的
import io, re, subprocess, json

ROOT = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站"
DATA = ROOT + r"\data.js"

js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
      "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
      "console.log(JSON.stringify(c.__D));")
cards = json.loads(subprocess.run(["node", "-e", js, DATA], capture_output=True, text=True).stdout)

s = io.open(DATA, encoding="utf8").read()
n = 0

for c in cards:
    if c["cn"]["p"]:
        continue
    if (c["cn"].get("note") or "").strip():
        continue
    v = str(c.get("vhk") or "")
    vnum = int(re.search(r"\d{4}", v).group(0)) if re.search(r"\d{4}", v) else 0
    hk = c["hk"]["p"] or 0

    if vnum and vnum <= 2012:
        note = f"内地无一手零售（{vnum} 年份，仅拍卖/收藏市场流通）"
    elif c["group"] == "C":
        note = "独立酒农（Grower Champagne），内地无稳定进口渠道"
    elif hk >= 6000:
        note = f"内地一手零售本次未查到（香港 HK${hk:,}）"
    else:
        note = "内地一手零售本次未查到（京东/天猫无该年份在售）"

    cid = c["id"]
    m = re.search(r'id:"' + re.escape(cid) + r'", group:', s)
    if not m:
        print(f"✗ {cid} 未找到")
        continue
    i = m.start()
    nxt = s.find('\n{\n id:"', i)
    e = nxt if nxt > 0 else len(s)
    seg = s[i:e]

    # cn 对象：cn:{p:0, ch:"-", url:"", date:"", spec:"-", note:"..."}
    cn_m = re.search(r'cn:\{p:0[^}]*\}', seg)
    if not cn_m:
        print(f"✗ {cid} cn 对象格式不符")
        continue
    old = cn_m.group(0)
    new = old.rstrip("}") + f', note:"{note}"}}' if "note:" not in old else old
    if new == old:
        continue
    seg = seg[:cn_m.start()] + new + seg[cn_m.end():]
    s = s[:i] + seg + s[e:]
    n += 1

io.open(DATA, "w", encoding="utf8").write(s)
print(f"✓ 写入 {n} 条说明")
