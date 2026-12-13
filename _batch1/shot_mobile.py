# -*- coding: utf-8 -*-
"""iPhone 视口截图：390x844 @3x，模拟 iPhone 13 Pro Max 428x926。"""
from patchright.sync_api import sync_playwright
import os

OUT = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\_mobile"
os.makedirs(OUT, exist_ok=True)
URL = "http://127.0.0.1:8899/champagne-price-compare.html"

IPHONE = dict(viewport={"width": 428, "height": 926}, device_scale_factor=3,
              is_mobile=True, has_touch=True,
              user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(**IPHONE)

    # 1) 首屏
    pg.goto(URL, wait_until="networkidle")
    pg.wait_for_timeout(1500)
    pg.screenshot(path=os.path.join(OUT, "01_first_screen.png"))
    print("✓ 01 首屏")

    # 2) 滚到第一张卡（A 组）
    pg.evaluate("window.scrollTo(0, 700)")
    pg.wait_for_timeout(600)
    pg.screenshot(path=os.path.join(OUT, "02_card_A.png"))
    print("✓ 02 A 组卡片")

    # 3) 滚到 C 组小农
    pg.evaluate("""() => {
      const el = [...document.querySelectorAll('.group-head h2')].find(h => h.textContent.includes('C'));
      if (el) el.scrollIntoView({block:'start'});
    }""")
    pg.wait_for_timeout(800)
    pg.screenshot(path=os.path.join(OUT, "03_group_C.png"))
    print("✓ 03 C 组")

    # 4) 搜 Krug 看条带
    pg.goto(URL + "#q=Krug%20Grande", wait_until="networkidle")
    pg.wait_for_timeout(1500)
    pg.screenshot(path=os.path.join(OUT, "04_krug_strip.png"))
    print("✓ 04 Krug 条带")

    # 5) 横向溢出检测
    info = pg.evaluate("""() => {
      const d = document.documentElement;
      const over = d.scrollWidth > d.clientWidth;
      const bad = [...document.querySelectorAll('*')].filter(e => e.scrollWidth > e.clientWidth + 4 && e.clientWidth > 0)
        .slice(0, 8).map(e => ({tag: e.tagName, cls: (e.className||'').toString().slice(0,30), sw: e.scrollWidth, cw: e.clientWidth}));
      return {docScrollW: d.scrollWidth, docClientW: d.clientWidth, hasHScroll: over, overflow: bad};
    }""")
    print("\n=== 横向溢出检测 ===")
    print(f"文档宽 {info['docScrollW']} / 视口宽 {info['docClientW']} → 横向滚动: {info['hasHScroll']}")
    for x in info["overflow"]:
        print(f"  {x['tag']}.{x['cls']}  scrollW={x['sw']} > clientW={x['cw']}")

    # 6) 字号与点击区域
    sizes = pg.evaluate("""() => {
      const pick = (sel) => { const e = document.querySelector(sel); if(!e) return null;
        const s = getComputedStyle(e); return {fs: s.fontSize, lh: s.lineHeight}; };
      const btn = [...document.querySelectorAll('button, a')].filter(e => {
        const r = e.getBoundingClientRect(); return r.height > 0 && r.height < 30;
      }).slice(0, 6).map(e => ({t: (e.textContent||'').trim().slice(0,12), h: Math.round(e.getBoundingClientRect().height)}));
      return {body: pick('body'), h3: pick('.name-cn'), price: pick('.prow .v'), smallBtn: btn};
    }""")
    print("\n=== 字号 ===")
    print(f"body: {sizes['body']}")
    print(f"卡片标题: {sizes['h3']}")
    print(f"价格: {sizes['price']}")
    print(f"\n=== 点击区高度 < 30px 的按钮（iOS 建议 ≥44px）===")
    for x in sizes["smallBtn"]:
        print(f"  「{x['t']}」 {x['h']}px")

    b.close()
print("\n截图目录:", OUT)
