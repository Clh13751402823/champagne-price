# -*- coding: utf-8 -*-
# P1：写入百度商品频道搜到的 2 张可购买内地价（淘宝第三方，标 channel 未核验）
import io, re

P = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\data.js"
s = io.open(P, encoding="utf8").read()
DAY = "2026-12-13"
done = []


def set_cn(cid, price, ch, url, note):
    global s
    i = s.find(f'id:"{cid}"')
    assert i > 0, cid
    nxt = s.find('\n{\n id:"', i)
    e = nxt if nxt > 0 else len(s)
    seg = s[i:e]

    k = seg.find("cn:{")
    assert k > 0, f"{cid} 无 cn"
    depth, j = 0, k + 3
    while j < len(seg):
        if seg[j] == "{":
            depth += 1
        elif seg[j] == "}":
            depth -= 1
            if depth == 0:
                break
        j += 1

    new_cn = ('cn:{p:' + str(price) + ', ch:"' + ch + '", url:"' + url + '", date:"' + DAY +
              '", spec:"750ml", sourceType:"channel", note:"' + note + '"}')
    seg = seg[:k] + new_cn + seg[j + 1:]
    s = s[:i] + seg + s[e:]
    done.append(cid)


set_cn("krug-rose", 1684, "淘宝 RWC 稀世珍酿酒业",
       "https://www.baidu.com/s?wd=%E5%BA%93%E5%85%8B%E6%A1%83%E7%BA%A2%E9%A6%99%E6%A7%9F%20%E4%BB%B7%E6%A0%BC",
       "百度商品频道搜得淘宝「库克桃红香槟礼盒版 Krug Rose」¥1,684；另有 ¥1,874/¥2,980/¥3,736 三家。第三方酒商非一手零售，未核验库存与真伪")

set_cn("taittinger-comtes-de-champagne", 1580, "淘宝 铭润酒业",
       "https://www.baidu.com/s?wd=%E6%B3%B0%E4%BA%AD%E5%93%B2%E4%BC%AF%E7%88%B5%E7%99%BD%E4%B8%AD%E7%99%BD%20%E4%BB%B7%E6%A0%BC",
       "百度商品频道搜得淘宝「泰亭哲酒庄伯爵珍藏香槟 白中白」¥1,580；另有 ¥2,424/¥3,480/¥3,600/¥3,739。第三方酒商非一手零售，年份未标")

# EDIT_LOG
k2 = s.find("const EDIT_LOG")
end = s.find("];", k2)
adds = "".join(',{"id":"' + c + '","edit":"2026-12-13 P1 补内地价（百度商品频道，淘宝第三方未核验）"}' for c in done)
s = s[:end] + adds + s[end:]

io.open(P, "w", encoding="utf8").write(s)
print("✓ 写入:", done)
