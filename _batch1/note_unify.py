# -*- coding: utf-8 -*-
# 9 张"真缺口"卡：note 统一改成"内地需代购或香港购买（港价 HK$X）"
import io, re

P = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\data.js"
s = io.open(P, encoding="utf8").read()

# id: 港价（用于 note 里的参考价）
TARGETS = {
    "philipponnat-clos-des-goisses": 2050,
    "dom-perignon-vintage-2018": 1398,
    "louis-roederer-cristal-2014": 1890,
    "louis-roederer-cristal-2013": 1980,
    "bollinger-la-grande-annee": 1330,
    "veuve-clicquot-vintage": 560,
    "veuve-clicquot-vintage-rose": 605,
    "veuve-clicquot-la-grande-dame": 1550,
    "laurent-perrier-grand-siecle": 1440,
}

n = 0
for cid, hk in TARGETS.items():
    note = f"无正规零售渠道 · 内地需代购或香港购买（港价 HK${hk:,} 可参考）"
    m = re.search(r'id:"' + re.escape(cid) + r'", group:', s)
    if not m:
        print(f"✗ {cid} 未找到")
        continue
    i = m.start()
    nxt = s.find('\n{\n id:"', i)
    e = nxt if nxt > 0 else len(s)
    seg = s[i:e]

    # 替换 cn 对象里的 note 值（只动 note，保留其余字段）
    cn_m = re.search(r'(cn:\{p:0[^}]*?note:")([^"]*)(")', seg)
    if not cn_m:
        print(f"✗ {cid} cn.note 格式不符")
        continue
    seg = seg[:cn_m.start(2)] + note + seg[cn_m.end(2):]
    s = s[:i] + seg + s[e:]
    n += 1
    print(f"✓ {cid}: {note}")

# EDIT_LOG
k = s.find("const EDIT_LOG")
end = s.find("];", k)
adds = "".join(',{"id":"' + c + '","edit":"2026-12-13 note 统一为「内地需代购或香港购买」"}' for c in TARGETS)
s = s[:end] + adds + s[end:]

io.open(P, "w", encoding="utf8").write(s)
print(f"\n✓ 共改 {n} 张")
