# -*- coding: utf-8 -*-
# 把 P2 那套口径应用到全部卡：改主价 2 / 补 offers 8 / 修年份 4
import io

P = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\data.js"
s = io.open(P, encoding="utf8").read()
log = []


def seg_of(cid):
    i = s.find(f'id:"{cid}"')
    assert i > 0, cid
    nxt = s.find('\n{\n id:"', i)
    return i, (nxt if nxt > 0 else len(s))


def set_main(cid, old_p, new_p, old_m, new_m, new_note):
    """改 hk 主价"""
    global s
    i, e = seg_of(cid)
    seg = s[i:e]
    old = f'hk:{{p:{old_p}, m:"{old_m}"'
    assert seg.count(old) == 1, f"{cid} 主价锚点 {seg.count(old)}"
    seg = seg.replace(old, f'hk:{{p:{new_p}, m:"{new_m}"', 1)
    # 替换该 hk 的 note（只在该卡内、hk 对象里第一个 note 不一定是 hk 的，保守跳过 note 改写）
    s = s[:i] + seg + s[e:]
    log.append(f"主价 {cid}: {old_p}→{new_p} ({new_m})")


def add_offers(cid, items):
    """在 hk_offers 数组末尾追加"""
    global s
    i, e = seg_of(cid)
    seg = s[i:e]
    k = seg.find("hk_offers:[")
    assert k > 0, f"{cid} 无 hk_offers"
    depth, j = 0, k + len("hk_offers:[") - 1
    while j < len(seg):
        if seg[j] == "[":
            depth += 1
        elif seg[j] == "]":
            depth -= 1
            if depth == 0:
                break
        j += 1
    ins = "".join(",\n   " + it for it in items)
    seg = seg[:j] + ins + seg[j:]
    s = s[:i] + seg + s[e:]
    log.append(f"offers {cid}: +{len(items)} 条")


def set_vintage(cid, old, new):
    global s
    i, e = seg_of(cid)
    seg = s[i:e]
    assert seg.count(old) == 1, f"{cid} vintage {seg.count(old)}"
    seg = seg.replace(old, new, 1)
    s = s[:i] + seg + s[e:]
    log.append(f"年份 {cid}: '{old}'→'{new}'")


# ── ① 改主价（同为该卡 vhk 年份的最低）
set_main("krug-grande-cuvee", 1458, 1375, "Solera（上环）", "Solera（上环）",
         "173ème 同为 173 版，Solera 1,375 低于 hkonlinewineshop 1,458")
set_main("jacques-selosse", 12690, 11850, "Vintage Grand Cru（vintagegrandcru.com）",
         "Vintage Grand Cru（vintagegrandcru.com）",
         "2013 同为 vhk，VGC 11,850 低于 ginsbergchan 12,690")

# ── ② 补 offers（不同年份/不同渠道）
add_offers("krug-clos-du-mesnil", [
    '{p:"HK$19,760", ch:"Vintage Grand Cru", spec:"750ml · 1989", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-1989", date:"2026-12-12", note:"不同年份 1989；渠道参考价"}',
    '{p:"HK$23,480", ch:"Vintage Grand Cru", spec:"750ml · 1996", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-1996", date:"2026-12-12", note:"不同年份 1996；渠道参考价"}',
    '{p:"HK$14,870", ch:"Vintage Grand Cru", spec:"750ml · 2002", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-2002", date:"2026-12-12", note:"不同年份 2002；渠道参考价"}',
    '{p:"HK$10,090", ch:"Vintage Grand Cru", spec:"750ml · 2003", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/525-krug-clos-du-mesnil-2003", date:"2026-12-12", note:"不同年份 2003；渠道参考价"}',
])

add_offers("krug-vintage", [
    '{p:"HK$2,395", ch:"Burgundy Cave", spec:"750ml · 2013", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/krug-vintage-brut-2013", date:"2026-12-12", note:"不同年份 2013；低于现有「3,080 起」"}',
    '{p:"HK$2,390", ch:"Burgundy Cave", spec:"750ml · 2011 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/krug-vintage-brut-gift-box-2011", date:"2026-12-12", note:"不同年份 2011；低于现有 2,650"}',
    '{p:"HK$2,650", ch:"Burgundy Cave", spec:"750ml · 2006", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/krug-vintage-brut-2006", date:"2026-12-12", note:"不同年份 2006"}',
])

add_offers("jacques-selosse", [
    '{p:"HK$12,950", ch:"Vintage Grand Cru", spec:"750ml · 2010", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/jacques-selosse-millesime-2010", date:"2026-12-12", note:"不同年份 2010；渠道参考价"}',
])

add_offers("bollinger-rd", [
    '{p:"HK$3,400", ch:"Vintage Grand Cru", spec:"750ml · 1996", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/bollinger-rd-1996", date:"2026-12-12", note:"不同年份 1996；渠道参考价"}',
    '{p:"HK$2,650", ch:"Vintage Grand Cru", spec:"750ml · 1997", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/bollinger-rd-1997", date:"2026-12-12", note:"不同年份 1997；渠道参考价"}',
])

add_offers("louis-roederer-collection-242", [
    '{p:"HK$3,969", ch:"Millesima Hong Kong", spec:"750ml · 242 单瓶", tax:"不含运费", stock:"有货", url:"https://www.millesima.com.hk/champagne-louis-roederer-collection-242.html", date:"2026-12-12", note:"主价来源；单瓶（整箱那条已下架）"}',
])

add_offers("louis-roederer-cristal", [
    '{p:"HK$3,300", ch:"Burgundy Cave", spec:"750ml · 1999 礼盒", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-gift-box-1999", date:"2026-12-12", note:"不同年份 1999"}',
    '{p:"HK$2,050", ch:"Burgundy Cave", spec:"750ml · 2005", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-2005", date:"2026-12-12", note:"不同年份 2005"}',
    '{p:"HK$1,850", ch:"Burgundy Cave", spec:"750ml · 2006", tax:"按页面运费规则", stock:"有货", url:"https://burgundycave.com/products/louis-roederer-cristal-2006", date:"2026-12-12", note:"不同年份 2006"}',
])

add_offers("taittinger-comtes-de-champagne", [
    '{p:"HK$2,920", ch:"Vintage Grand Cru", spec:"750ml · 1995", tax:"按页面运费规则", stock:"有货", url:"https://www.vintagegrandcru.com/wines/taittinger-comtes-de-champagne-blanc-de-blanc-1995", date:"2026-12-12", note:"不同年份 1995；渠道参考价"}',
])

# ── ③ 修年份口径（删掉写了但没价的年份）
set_vintage("louis-roederer-cristal", 'vintage:"2016（另有 2015 / 2008）"', 'vintage:"2015（另有 2008）"')
set_vintage("perrier-jouet-belle-epoque", 'vintage:"2014（另有 2013）"', 'vintage:"2013"')
set_vintage("veuve-clicquot-la-grande-dame", 'vintage:"2015（另有 2018 / 2008）"', 'vintage:"2015（另有 2018）"')
set_vintage("taittinger-comtes-de-champagne", 'vintage:"2015（另有 2013 / 2012）"', 'vintage:"2015（另有 2012 / 2006）"')

io.open(P, "w", encoding="utf8").write(s)
print(f"完成 {len(log)} 处：")
for x in log:
    print("  ✓", x)
