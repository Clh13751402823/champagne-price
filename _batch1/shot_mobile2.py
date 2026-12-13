# -*- coding: utf-8 -*-
"""补截：Krug 卡片 + 条带局部放大 + 其他组件。"""
from patchright.sync_api import sync_playwright
import os

OUT = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\_mobile"
URL = "http://127.0.0.1:8899/champagne-price-compare.html"
IPHONE = dict(viewport={"width": 428, "height": 926}, device_scale_factor=3,
              is_mobile=True, has_touch=True,
              user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(**IPHONE)

    # 1) Krug 卡片整张
    pg.goto(URL + "#q=Krug%20Grande", wait_until="networkidle")
    pg.wait_for_timeout(1800)
    pg.evaluate("window.scrollTo(0,0)")
    pg.wait_for_timeout(400)
    # 定位含"库克 陈年香槟"的卡片
    found = pg.evaluate("""() => {
      const cards = [...document.querySelectorAll('.card')];
      const t = cards.find(c => (c.querySelector('.name-cn')||{}).textContent?.includes('库克 陈年'));
      if (!t) return false;
      t.scrollIntoView({block:'start'});
      window.scrollBy(0,-20);
      return true;
    }""")
    print("Krug 卡片找到:", found)
    pg.wait_for_timeout(600)
    pg.screenshot(path=os.path.join(OUT, "05_krug_card.png"))
    print("✓ 05 Krug 卡片")

    # 2) 条带局部放大（clip 到 .vstrip 区域）
    box = pg.evaluate("""() => {
      const v = document.querySelector('.vstrip');
      if (!v) return null;
      const r = v.getBoundingClientRect();
      return {x: r.x, y: r.y, w: r.width, h: r.height};
    }""")
    if box:
        print(f"条带位置: x={box['x']:.0f} y={box['y']:.0f} w={box['w']:.0f} h={box['h']:.0f}")
        pg.screenshot(path=os.path.join(OUT, "06_strip_zoom.png"),
                      clip={"x": max(0, box["x"] - 4), "y": max(0, box["y"] - 30),
                            "width": box["w"] + 8, "height": box["h"] + 110})
        print("✓ 06 条带放大")
    else:
        print("✗ 未找到 .vstrip")

    # 3) 条带内每个柱子的宽度（判断是否挤压）
    cols = pg.evaluate("""() => {
      const cs = [...document.querySelectorAll('.vstrip-col')];
      if (!cs.length) return null;
      const w = cs.map(c => Math.round(c.getBoundingClientRect().width));
      const bar = [...document.querySelectorAll('.vstrip-bar')].map(c => Math.round(c.getBoundingClientRect().height));
      const price = [...document.querySelectorAll('.vstrip-p')].map(e => (e.textContent||'').trim());
      return {n: cs.length, widths: w, heights: bar, prices: price.filter(Boolean)};
    }""")
    if cols:
        print(f"\n=== 条带结构 ===")
        print(f"柱子数: {cols['n']}")
        print(f"每柱宽: {cols['widths']}")
        print(f"柱高(px): {cols['heights']}")
        print(f"可见价格标签: {cols['prices']}")

    # 4) 表格视图在手机上的表现
    pg.goto(URL, wait_until="networkidle")
    pg.wait_for_timeout(1200)
    clicked = pg.evaluate("""() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('表格'));
      if (btn) { btn.click(); return true; }
      return false;
    }""")
    if clicked:
        pg.wait_for_timeout(800)
        pg.screenshot(path=os.path.join(OUT, "07_table_view.png"))
        print("\n✓ 07 表格视图")
    else:
        print("\n✗ 未找到表格切换按钮")

    b.close()
print("完成")
