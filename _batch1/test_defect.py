# -*- coding: utf-8 -*-
"""测试"瑕疵款"筛选 chip。"""
from patchright.sync_api import sync_playwright
import os

OUT = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\_mobile"
URL = "http://127.0.0.1:8899/champagne-price-compare.html"
import time
URL = URL + "?v=" + str(int(time.time()))   # 强制绕开浏览器缓存
IPHONE = dict(viewport={"width": 428, "height": 926}, device_scale_factor=3,
              is_mobile=True, has_touch=True)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(**IPHONE)
    pg.goto(URL, wait_until="networkidle")
    pg.wait_for_timeout(1200)

    # 点"瑕疵款" chip
    clicked = pg.evaluate("""() => {
      const c = [...document.querySelectorAll('.chip')].find(x => x.textContent.trim() === '瑕疵款');
      if (!c) return false;
      c.click();
      return true;
    }""")
    print("找到「瑕疵款」chip:", clicked)
    pg.wait_for_timeout(900)

    info = pg.evaluate("""() => {
      const cards = [...document.querySelectorAll('.card')];
      const cnt = document.querySelector('#cnt');
      const names = cards.map(c => (c.querySelector('.name-cn')||{}).textContent || '').filter(Boolean);
      return {cardCount: cards.length, names: names.slice(0,5), cntText: (cnt||{}).textContent};
    }""")
    print(f"卡片数: {info['cardCount']}")
    print(f"计数文案: {info['cntText']}")
    print(f"卡片名: {info['names']}")

    # 展开瑕疵折叠块再截图
    pg.evaluate("() => { const d = document.querySelector('.var-defect'); if (d) d.open = true; }")
    pg.wait_for_timeout(500)
    pg.screenshot(path=os.path.join(OUT, "08_defect_filter.png"))
    print("✓ 08 瑕疵款筛选截图（已展开瑕疵块）")

    # 再点回"全部"
    pg.evaluate("""() => {
      const c = [...document.querySelectorAll('.chip')].find(x => x.textContent.trim() === '全部');
      if (c) c.click();
    }""")
    pg.wait_for_timeout(600)
    info2 = pg.evaluate("() => document.querySelectorAll('.card').length")
    print(f"点回全部后卡片数: {info2}")

    b.close()
