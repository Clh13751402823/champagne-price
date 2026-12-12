# -*- coding: utf-8 -*-
# P0：把 9 张旧价卡刷新到今天（含 4 张真实涨跌），并记价格历史
import io, json, re, os

ROOT = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站"
DATA = os.path.join(ROOT, "data.js")
DAY = "2026-12-13"

# (卡id, 新价, 渠道名, 商品页url, note)
UPD = [
    ("taittinger-brut-reserve", 325, "Lyndhurst Wine",
     "https://lyndhurstwine.com/products/taittinger-brut-reserve", "2026-12-13 复核，价格未变"),
    ("veuve-clicquot-la-grande-dame", 1550, "Lyndhurst Wine",
     "https://lyndhurstwine.com/products/veuve-clicquot-la-grande-dame-2015", "2026-12-13 复核 2015 年份，价格未变"),
    ("egly-ouriet-les-premices", 530, "Lyndhurst Wine",
     "https://lyndhurstwine.com/products/egly-ouriet-les-premices-brut", "2026-12-13 复核，价格未变"),
    ("roger-coulon-heri-hodie", 450, "Lyndhurst Wine",
     "https://lyndhurstwine.com/products/roger-coulon-heri-hodie-1er-cru-extra-brut", "2026-12-13 复核，价格未变"),
    ("perrier-jouet-grand-brut", 318, "HK Online Wine Shop",
     "https://hkonlinewineshop.com/products/perrier-jouet-grand-brut-nv-1x75cl", "2026-12-13 复核 280→318（+13.6%）"),
    ("veuve-clicquot-yellow-label", 284, "HK Online Wine Shop",
     "https://hkonlinewineshop.com/products/veuve-clicquot-yellow-label-nv-1x75cl", "2026-12-13 复核 285→284（-0.4%）"),
    ("moet-imperial", 295, "HK Online Wine Shop",
     "https://hkonlinewineshop.com/products/moet-chandon-imperial-brut-nv-1x75cl", "2026-12-13 复核 268→295（+10.1%）"),
    ("charles-heidsieck-brut-reserve", 348, "HK Online Wine Shop",
     "https://hkonlinewineshop.com/products/charles-heidsieck-brut-reserve-nv-1x75cl", "2026-12-13 复核 314→348（+10.8%）"),
    ("laurent-perrier-grand-siecle", 1440, "twomoreglasses.com",
     "https://twomoreglasses.com/products/laurent-perrier-grand-siecle-n25-nv-1x75cl", "2026-12-13 复核 N25，价格未变"),
]

s = io.open(DATA, encoding="utf8").read()
log = []

for cid, newp, ch, url, note in UPD:
    i = s.find(f'id:"{cid}"')
    assert i > 0, cid
    nxt = s.find('\n{\n id:"', i)
    e = nxt if nxt > 0 else len(s)
    seg = s[i:e]

    # 找 hk 对象
    k = seg.find("hk:{")
    assert k > 0, f"{cid} 无 hk"
    depth, j = 0, k + 3
    while j < len(seg):
        if seg[j] == "{":
            depth += 1
        elif seg[j] == "}":
            depth -= 1
            if depth == 0:
                break
        j += 1
    hk = seg[k:j + 1]

    oldp = re.search(r"p:([\d.]+)", hk)
    oldp = oldp.group(1) if oldp else "?"

    new_hk = ('hk:{p:' + str(newp) + ', m:"' + ch + '", url:"' + url + '", date:"' + DAY +
              '", spec:"750ml", note:"' + note + '"}')
    seg = seg[:k] + new_hk + seg[j + 1:]
    s = s[:i] + seg + s[e:]
    log.append((cid, oldp, newp))

# EDIT_LOG：在数组的 "];" 之前插入，不动任何引号
k2 = s.find("const EDIT_LOG")
assert k2 > 0
end = s.find("];", k2)
assert end > k2, "找不到 EDIT_LOG 数组结尾"
adds = "".join(
    ',{"id":"' + cid + '","edit":"2026-12-13 P0 复核旧价 ' + str(op) + '→' + str(np) + '"}' for cid, op, np in log
)
s = s[:end] + adds + s[end:]

io.open(DATA, "w", encoding="utf8").write(s)

print(f"✓ 更新 {len(log)} 张卡：")
for cid, op, np in log:
    chg = "" if str(op) == str(np) else f"  ({float(np)-float(op):+.0f})"
    print(f"   {cid:<38} {op:>7} → {np:<7}{chg}")

# 价格历史：08:00 采集时 history_store 会自动记录今天，这里不重复
