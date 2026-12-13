# -*- coding: utf-8 -*-
"""
DOM 断言验证（替代截图肉眼看）—— 香槟比价页面试。

用法：
    python verify_dom.py            # 默认 428×926（iPhone 13 Pro Max）
    python verify_dom.py 390        # 指定宽度

设计原则（2026-12-13 踩坑后定稿）：
  1. 先探活服务，挂了直接明确报错，不在空页面上白测
  2. 全部读 DOM 文本/属性，不靠截图 —— 视口裁切/肉眼看漏都不会误判
  3. 每条断言 PASS/FAIL + 期望 vs 实际，失败一眼定位
  4. 禁用 HTTP 缓存 + URL 时间戳，避免拿到旧 data.js
"""
import sys, time, urllib.request
from patchright.sync_api import sync_playwright

WIDTH = int(sys.argv[1]) if len(sys.argv) > 1 else 428
HEIGHT = 926 if WIDTH == 428 else 844
BASE = "http://127.0.0.1:8899/champagne-price-compare.html"

# ---------- 0. 服务探活（避免前几次"打在空页面"的坑）----------
alive = False
for _ in range(15):
    try:
        urllib.request.urlopen(BASE, timeout=1)
        alive = True
        break
    except Exception:
        time.sleep(0.3)
if not alive:
    print("✗ 服务未就绪：8899 端口连不上")
    print("  修复：python -m http.server 8899 --bind 127.0.0.1（后台跑）")
    sys.exit(1)
print(f"✓ 服务就绪 8899 | 视口 {WIDTH}×{HEIGHT}")

URL = BASE + "?v=" + str(int(time.time()))
IPHONE = dict(viewport={"width": WIDTH, "height": HEIGHT},
              device_scale_factor=3, is_mobile=True, has_touch=True)

results = []
def check(name, ok, want, got):
    results.append((name, ok))
    flag = "✓" if ok else "✗"
    print(f"{flag} {name}: 期望 {want} | 实际 {got}")

with sync_playwright() as p:
    b = p.chromium.launch(args=["--disable-http-cache"])
    pg = b.new_page(**IPHONE)
    pg.goto(URL, wait_until="load")
    pg.wait_for_timeout(1200)

    # ---------- 1. 基础渲染 ----------
    base = pg.evaluate("""() => ({
      cards: document.querySelectorAll('.card').length,
      docW: document.documentElement.scrollWidth,
      viewW: window.innerWidth,
      cnt: (document.querySelector('#cnt')||{}).textContent || ''
    })""")
    check("卡片总数", base["cards"] >= 84, ">=84", base["cards"])
    check("无横向溢出", base["docW"] == base["viewW"],
          f"doc==view({base['viewW']})", f"doc={base['docW']}")

    # ---------- 2. 筛选 chips ----------
    chips = pg.evaluate("""() => [...document.querySelectorAll('.chip')]
      .map(c => c.textContent.trim())""")
    need = ["全部", "平台预售", "大厂标准", "大厂顶级", "小农香槟", "瑕疵款", "价差最大"]
    missing = [c for c in need if c not in chips]
    check("筛选chips齐全", not missing, "7个全在", f"缺{missing}" if missing else "齐全")

    # ---------- 3. 瑕疵款筛选 + 瑕疵块 ----------
    defect = pg.evaluate("""() => {
      const c = [...document.querySelectorAll('.chip')].find(x => x.textContent.trim() === '瑕疵款');
      if (!c) return {found:false};
      c.click();
      return {found:true};
    }""")
    pg.wait_for_timeout(700)
    dinfo = pg.evaluate("""() => {
      const cards = [...document.querySelectorAll('.card')];
      const d = document.querySelector('.var-defect');
      return {n: cards.length, hasBlock: !!d,
              detail: d ? d.textContent.trim().slice(0,80) : null};
    }""")
    check("瑕疵chip可点", defect.get("found", False), "True", defect.get("found"))
    check("瑕疵筛选命中", dinfo["n"] == 1, "1张", f"{dinfo['n']}张")
    check("瑕疵块渲染", dinfo["hasBlock"], "True", dinfo["hasBlock"])
    if dinfo["detail"]:
        print(f"     瑕疵块内容: {dinfo['detail']}")
    # 切回全部
    pg.evaluate("""() => { const c=[...document.querySelectorAll('.chip')]
      .find(x=>x.textContent.trim()==='全部'); if(c)c.click(); }""")
    pg.wait_for_timeout(500)

    # ---------- 4. Krug 版本条带 ----------
    strip = pg.evaluate("""() => {
      const v = document.querySelector('.vstrip');
      if (!v) return {has:false};
      const cols = v.querySelectorAll('.vstrip-col');
      return {has:true, n: cols.length,
              w: Math.round(v.getBoundingClientRect().width)};
    }""")
    check("版本条带存在", strip.get("has", False), "True", strip.get("has"))
    if strip.get("has"):
        check("条带柱数≥3", strip["n"] >= 3, ">=3（版本数会随数据变）", strip["n"])

    # ---------- 5. 窄屏视图策略（手机强制卡片，不出表格）----------
    # 2026-12-13 定稿：手机端隐藏表格切换按钮，避免 980px 强制横滚。
    # 所以这里验证的是"没有表格 + 强制卡片"，不是去测表格列数。
    view = pg.evaluate("""() => {
      const tb = document.querySelector('.table-wrap table');
      const tbtn = document.querySelector('#viewseg button[data-view="table"]');
      return {
        tableExists: !!tb,
        tableBtnHidden: tbtn ? getComputedStyle(tbtn).display === 'none' || tbtn.offsetParent === null : null,
        cardViewOn: (document.querySelector('#viewseg button[data-view="card"]')||{}).classList?.contains('on')
      };
    }""")
    check("手机无表格DOM", not view["tableExists"], "False", view["tableExists"])
    check("表格按钮隐藏", view["tableBtnHidden"] is not False, "隐藏/无",
          view["tableBtnHidden"])
    check("强制卡片视图", view["cardViewOn"], "True", view["cardViewOn"])

    b.close()

# ---------- 汇总 ----------
ok_n = sum(1 for _, ok in results if ok)
fail = [n for n, ok in results if not ok]
print(f"\n{'='*46}")
print(f"结果: {ok_n}/{len(results)} 通过")
if fail:
    print("失败项: " + " / ".join(fail))
    sys.exit(1)
print("全部通过 ✓")
