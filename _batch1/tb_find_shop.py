# -*- coding: utf-8 -*-
"""找槟客生活馆的淘宝店铺 ID：搜店铺 → 提取 shop{id}.taobao.com"""
import os
import re
import sys

from patchright.sync_api import sync_playwright

PROF = os.path.abspath("_archive/_tmp/tb_profile")
CHROME = "E:/Chrome/chrome.exe"


def main():
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=PROF, headless=False, executable_path=CHROME)
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()

        # 走"店铺搜索"，比商品搜索准
        pg.goto("https://shopsearch.taobao.com/search?q=%E6%A7%9F%E5%AE%A2%E7%94%9F%E6%B4%BB%E9%A6%86",
                timeout=90000, wait_until="domcontentloaded")
        pg.wait_for_timeout(7000)
        print(f"title: {pg.title()[:60]}", flush=True)

        html = pg.content()
        shops = sorted(set(re.findall(r"shop(\d{5,})\.taobao\.com", html)))
        print(f"shopId 候选: {shops[:8]}", flush=True)

        # 店铺名 + 链接
        cards = pg.query_selector_all('a[href*="shop"][href*="taobao"]')
        print(f"店铺链接数: {len(cards)}", flush=True)
        for a in cards[:8]:
            try:
                href = a.get_attribute("href") or ""
                name = a.inner_text().strip().replace("\n", " ")[:40]
                if name and "shop" in href:
                    print(f"  {name}  →  {href[:70]}", flush=True)
            except Exception:
                pass

        ctx.close()
        return 0


if __name__ == "__main__":
    sys.exit(main())
