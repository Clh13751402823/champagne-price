# -*- coding: utf-8 -*-
"""ASTRA: 生成 38 张香槟瓶轮廓占位图（SVG 200x400）。
瓶身填充色按 styleTags 区分；仅本地 SVG，无外部资源。
"""
import os, re, html as _h

BASE = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(BASE, "champagne-price-compare.html")
OUT = os.path.join(BASE, "images")
os.makedirs(OUT, exist_ok=True)

COLORS = {
    "白中白": "#f0e6c8",
    "桃红": "#e8c4c8",
    "黑中白": "#d4b896",
}
DEFAULT = "#e8dcc8"

TPL = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400" width="200" height="400" role="img" aria-label="{aria}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="#1b2029"/><stop offset="1" stop-color="#10141a"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8f8a7a" stop-opacity=".35"/>
      <stop offset=".5" stop-color="{fill}" stop-opacity=".95"/>
      <stop offset="1" stop-color="#8f8a7a" stop-opacity=".35"/>
    </linearGradient>
  </defs>
  <rect width="200" height="400" fill="url(#bg)"/>
  <rect x="8" y="8" width="184" height="384" fill="none" stroke="#8a7343" stroke-opacity=".45"/>
  <path d="M92 44h16v58c0 12 26 20 26 40v206c0 9-7 16-16 16H82c-9 0-16-7-16-16V142c0-20 26-28 26-40z" fill="url(#glass)" stroke="#d9b46a" stroke-opacity=".5"/>
  <rect x="92" y="30" width="16" height="18" rx="3" fill="#5a4a2d"/>
  <rect x="68" y="192" width="64" height="96" rx="3" fill="#12161d" stroke="#8a7343" stroke-opacity=".7"/>
  <text x="100" y="224" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" font-weight="700" letter-spacing="1" fill="#d9b46a">{house}</text>
  <text x="100" y="244" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#cfc7b8">{cuvee}</text>
  <text x="100" y="272" text-anchor="middle" font-family="system-ui,sans-serif" font-size="7" fill="#98a1b0">{tag}</text>
  <text x="192" y="384" text-anchor="end" font-family="system-ui,sans-serif" font-size="7" fill="#6f7889">示意图 · 图片待补</text>
</svg>
'''

source = open(HTML, encoding="utf-8").read()
items = []
for block in source.split("\n id:\"")[1:]:
    iid = re.match(r'([a-z0-9-]+)', block)
    if not iid:
        continue
    img = re.search(r'image:"images/([a-z0-9-]+)\.svg"', block)
    filename = img.group(1) if img else iid.group(1)
    house = re.search(r'house_en:"([^"]+)"', block)
    cuvee = re.search(r'cuvee_en:"([^"]+)"', block)
    tags = re.search(r'styleTags:\[([^\]]*)\]', block)
    if not (house and cuvee and tags):
        continue
    tag_list = re.findall(r'"([^"]+)"', tags.group(1))
    fill = next((COLORS[t] for t in tag_list if t in COLORS), DEFAULT)
    label = tag_list[0] if tag_list else "香槟"
    items.append((filename, house.group(1), cuvee.group(1), fill, label))

def short(s, n):
    s = _h.escape(s.upper())
    return s if len(s) <= n else s[:n-1] + "…"

for iid, house, cuvee, fill, label in items:
    svg = TPL.format(
        aria=_h.escape(house + " " + cuvee + " 示意图 图片待补"),
        fill=fill,
        house=short(house, 18),
        cuvee=short(cuvee, 20),
        tag=_h.escape(label),
    )
    with open(os.path.join(OUT, iid + ".svg"), "w", encoding="utf-8") as f:
        f.write(svg)

with open(os.path.join(OUT, "placeholder.svg"), "w", encoding="utf-8") as f:
    f.write(TPL.format(aria="香槟 示意图 图片待补", fill=DEFAULT,
                       house="CHAMPAGNE", cuvee="PLACEHOLDER", tag="示意图"))

print("generated", len(items) + 1, "svg files")
