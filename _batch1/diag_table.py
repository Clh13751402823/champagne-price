# -*- coding: utf-8 -*-
"""诊断：表格每列的 computed display + 宽度。"""
from patchright.sync_api import sync_playwright

URL = "http://127.0.0.1:8899/champagne-price-compare.html"
IPHONE = dict(viewport={"width": 390, "height": 844}, device_scale_factor=3,
              is_mobile=True, has_touch=True)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(**IPHONE)
    pg.goto(URL, wait_until="networkidle")
    pg.wait_for_timeout(1000)
    # 切到表格视图
    pg.evaluate("""() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('表格'));
      if (btn) btn.click();
    }""")
    pg.wait_for_timeout(800)

    info = pg.evaluate("""() => {
      const ths = [...document.querySelectorAll('.table-wrap thead th')];
      const firstRow = document.querySelector('.table-wrap tbody tr');
      const tds = firstRow ? [...firstRow.querySelectorAll('td')] : [];
      return {
        thCount: ths.length,
        tdCount: tds.length,
        th: ths.map((e,i) => ({
          i: i+1,
          txt: (e.textContent||'').trim().slice(0,10),
          display: getComputedStyle(e).display,
          w: Math.round(e.getBoundingClientRect().width)
        })),
        td: tds.map((e,i) => ({
          i: i+1,
          txt: (e.textContent||'').trim().slice(0,12),
          display: getComputedStyle(e).display,
          w: Math.round(e.getBoundingClientRect().width)
        }))
      };
    }""")
    print(f"th 数量: {info['thCount']} | td 数量: {info['tdCount']}")
    print("\n=== th ===")
    for x in info["th"]:
        print(f"  {x['i']:>2}. {x['txt']:<12} display={x['display']:<12} w={x['w']}")
    print("\n=== td（第一行）===")
    for x in info["td"]:
        print(f"  {x['i']:>2}. {x['txt']:<14} display={x['display']:<12} w={x['w']}")
    b.close()
