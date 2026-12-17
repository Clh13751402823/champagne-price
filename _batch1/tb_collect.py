# -*- coding: utf-8 -*-
"""槟客生活馆（淘宝）首页商品采集

店铺：shop475207250.taobao.com（槟客生活馆）
登录态：_archive/_tmp/tb_profile（跑一次 tb_login.py 扫码即可，长期有效）

用法：
  python _batch1/tb_collect.py            # 采集并保存
  python _batch1/tb_collect.py --diff     # 和上次比，只打印涨跌

产出：_batch1/tb_items_<日期>.json
限制：只能拿店铺首页 23 个（全店走 mtop 签名，未破解，见 docs）
"""
import json
import os
import re
import sys
from datetime import date as _date

from patchright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PROF = os.path.join(ROOT, "_archive", "_tmp", "tb_profile")
CHROME = "E:/Chrome/chrome.exe"
SHOP = "https://shop475207250.taobao.com/"

# 周边（酒塞/包袋/杯具/开瓶器等），标记但保留
# 周边：只认明确的酒具/包装物（"礼盒"不算——Rare 2013 礼盒装是真香槟）
MERCH = re.compile(r"酒塞|包袋|镭射包|香槟杯|开瓶器|冰袋|卡牌|周边|酒刀|醒酒器", re.I)


def clean_price(text):
    """'¥ 87 .12 补贴后 4人付款' → 87.12"""
    m = re.search(r"¥\s*([\d\s]*\.?\s*\d+)", text)
    if not m:
        return None
    v = re.sub(r"\s+", "", m.group(1))
    try:
        return float(v)
    except ValueError:
        return None


def clean_title(text):
    """砍掉价格之后的所有噪音（补贴后/付款/淘金币/包邮）"""
    t = text.split("¥")[0]
    t = re.sub(r"\s+", " ", t).strip()
    return t


def main():
    day = _date.today().isoformat()
    out_path = os.path.join(HERE, f"tb_items_{day}.json")

    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=PROF, headless=False, executable_path=CHROME)
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()
        pg.goto(SHOP, timeout=90000, wait_until="domcontentloaded")
        pg.wait_for_timeout(8000)

        links = pg.query_selector_all('a[href*="item.taobao"], a[href*="detail.tmall"]')
        items, seen = [], set()
        for a in links:
            try:
                txt = a.inner_text()
                href = a.get_attribute("href") or ""
                title = clean_title(txt)
                price = clean_price(txt)
                if not title or price is None:
                    continue
                m = re.search(r"id=(\d+)", href)
                if not m or m.group(1) in seen:
                    continue
                seen.add(m.group(1))
                url = ("https:" + href) if href.startswith("//") else href
                items.append({
                    "id": m.group(1), "title": title, "price": price,
                    "url": url.split("&")[0],
                    "merch": bool(MERCH.search(title)),
                    "date": day, "site": "shop475207250.taobao.com",
                })
            except Exception:
                continue
        ctx.close()

    json.dump(items, open(out_path, "w", encoding="utf8"),
              ensure_ascii=False, indent=1)
    n_wine = sum(1 for x in items if not x["merch"])
    print(f"采集 {len(items)} 个（真香槟 {n_wine} / 周边 {len(items)-n_wine}）")
    print(f"→ {os.path.basename(out_path)}")
    for x in items:
        tag = "周边" if x["merch"] else "香槟"
        print(f"  [{tag}] ¥{x['price']:>9,.2f}  {x['title'][:46]}")

    if "--diff" in sys.argv:
        prevs = sorted(f for f in os.listdir(HERE)
                       if re.match(r"tb_items_\d{4}-\d{2}-\d{2}\.json$", f) and f != os.path.basename(out_path))
        if not prevs:
            print("\n无历史基线，跳过对比")
            return
        prev = {x["id"]: x for x in json.load(
            open(os.path.join(HERE, prevs[-1]), encoding="utf8"))}
        cur = {x["id"]: x for x in items}
        print(f"\n=== 对比 {prevs[-1][9:19]} ===")
        for i, x in cur.items():
            if i not in prev:
                print(f"  + 新增  ¥{x['price']:,.0f}  {x['title'][:40]}")
            elif abs(x["price"] - prev[i]["price"]) >= 0.01:
                d = x["price"] - prev[i]["price"]
                pct = d / prev[i]["price"] * 100
                print(f"  {'↓' if d<0 else '↑'} ¥{prev[i]['price']:,.0f}→¥{x['price']:,.0f}"
                      f" ({pct:+.1f}%)  {x['title'][:38]}")
        gone = set(prev) - set(cur)
        for i in gone:
            print(f"  - 下架  ¥{prev[i]['price']:,.0f}  {prev[i]['title'][:40]}")


if __name__ == "__main__":
    main()
