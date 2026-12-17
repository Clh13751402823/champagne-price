# -*- coding: utf-8 -*-
"""淘宝扫码登录（一次性）：打开登录页，等用户扫码，登录成功自动存 profile 并测一次搜索"""
import os
import sys
import time

from patchright.sync_api import sync_playwright

PROF = os.path.abspath("_archive/_tmp/tb_profile")
CHROME = "E:/Chrome/chrome.exe"


def main():
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=PROF, headless=False, executable_path=CHROME)
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()
        pg.goto("https://login.taobao.com/member/login.jhtml",
                timeout=60000, wait_until="domcontentloaded")
        print("登录页已打开，请扫码", flush=True)

        ok = False
        for i in range(72):                      # 6 分钟
            time.sleep(5)
            try:
                ck = {c["name"]: c["value"] for c in ctx.cookies()}
                # 真登录标志：cookie17 = "UN<用户ID>"（cookie2 是匿名 cookie，不能用）
                uid = ck.get("cookie17", "")
                if uid.startswith("UN") and len(uid) > 6:
                    ok = True
                    print(f"登录成功（{i*5}s，uid={uid[:12]}）", flush=True)
                    break
            except Exception:
                pass

        if not ok:
            print("超时未检测到登录", flush=True)
            ctx.close()
            return 1

        # 测一次搜索：看能不能拿到商品
        pg.goto("https://s.taobao.com/search?q=%E6%A7%9F%E5%AE%A2%E7%94%9F%E6%B4%BB%E9%A6%86",
                timeout=90000, wait_until="domcontentloaded")
        pg.wait_for_timeout(8000)
        links = pg.query_selector_all('a[href*="item.taobao"], a[href*="detail.tmall"]')
        body = pg.inner_text("body")
        print(f"搜索页 title: {pg.title()[:50]}", flush=True)
        print(f"商品链接数: {len(links)}", flush=True)
        print(f"价格符个数: {body.count('¥')}", flush=True)
        for a in links[:5]:
            try:
                print("  -", a.inner_text().replace("\n", " ")[:70], flush=True)
            except Exception:
                pass
        ctx.close()
        return 0


if __name__ == "__main__":
    sys.exit(main())
