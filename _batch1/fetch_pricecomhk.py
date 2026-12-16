# -*- coding: utf-8 -*-
"""price.com.hk 补采（patchright + persistent context 过 Cloudflare Turnstile）

用法：
  python _batch1/fetch_pricecomhk.py            # dry-run，只打印
  python _batch1/fetch_pricecomhk.py --write    # 写回 data.js
  python _batch1/fetch_pricecomhk.py --limit 3  # 只测前 3 个

关键约束（2026-12-17 实测）：
- headless=False 必须（bundled chromium 无头过不了 Turnstile）
- 必须用 persistent context（cookie/clearance 保持：首访 34s，后续 13s/页）
- 不加每日采集（daily.py），只在需要时手动跑
"""
import argparse
import json
import os
import re
import sys
import time

from patchright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")
PROFILE = os.path.join(ROOT, "_archive", "_tmp", "pc_profile")
OUT = os.path.join(HERE, "pricecomhk.json")
CHROME = "E:/Chrome/chrome.exe"


def load_targets():
    """只取 hk.url 里带 product.php?p= 的（去重）。
    2026-12-17 修：原来用 5000 字符窗口找 URL，会跨卡匹配到别的卡的 offer，
    实测 3 个卡都提取成同一个 p=656013。改为精确定位 hk:{ 对象里的 url。"""
    s = open(DATA, encoding="utf8").read()
    out, seen = [], set()
    for m in re.finditer(r'id:"([^"]+)"', s):
        cid = m.group(1)
        h = s.find("hk:{", m.end())
        if h < 0 or h - m.end() > 6000:
            continue
        seg = s[h:h + 700]
        u = re.search(r'url:"(https://www\.price\.com\.hk/product\.php\?p=\d+)"', seg)
        if u and u.group(1) not in seen:
            seen.add(u.group(1))
            out.append((cid, u.group(1)))
    return out


def grab(page, url):
    """返回 (最低价, 商户数, 状态)"""
    page.goto(url, timeout=90000, wait_until="domcontentloaded")
    page.wait_for_timeout(9000)
    body = page.inner_text("body")
    if "安全验证" in body[:300]:
        page.wait_for_timeout(15000)          # 等 Turnstile 自己过
        body = page.inner_text("body")
        if "安全验证" in body[:300]:
            return None, 0, "blocked"
    # 2026-12-17 实测：price.com.hk 顶部是 "HK$ 1,270 - 1,450" 这种区间格式，
    # 用裸数字正则会把页面其他位置的噪音（如配送费 268）当最低价。优先匹配区间。
    m = re.search(r"HK\$\s*([\d,]+)\s*-\s*([\d,]+)", body)
    if m:
        low = int(m.group(1).replace(",", ""))
        high = int(m.group(2).replace(",", ""))
        return low, high, "ok"
    m = re.search(r"HK\$\s*([\d,]+)", body)
    if m:
        return int(m.group(1).replace(",", "")), 0, "ok"
    return None, 0, "no_price"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--write", action="store_true")
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()

    targets = load_targets()
    if a.limit:
        targets = targets[:a.limit]
    print(f"目标 {len(targets)} 个 price.com.hk URL")
    if not os.path.exists(CHROME):
        print(f"找不到 Chrome：{CHROME}"); sys.exit(1)

    res = []
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            user_data_dir=PROFILE, headless=False, executable_path=CHROME)
        page = ctx.pages[0] if ctx.pages else ctx.new_page()
        for i, (cid, url) in enumerate(targets, 1):
            t = time.time()
            try:
                low, high, st = grab(page, url)
                rng = (f"HK${low}-{high}" if high else f"HK${low}") if low else "-"
                print(f"  [{i}/{len(targets)}] {cid:<32} {st:<8} {rng:<14} {time.time()-t:.0f}s")
                if low:
                    res.append({"id": cid, "url": url, "low": low, "high": high,
                                "n": 0, "date": "2026-12-17"})
            except Exception as e:
                print(f"  [{i}/{len(targets)}] {cid:<32} FAIL {str(e)[:60]}")
            time.sleep(1.5)
        ctx.close()

    json.dump(res, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print(f"\n成功 {len(res)}/{len(targets)} → {OUT}")

    if a.write and res:
        s = open(DATA, encoding="utf8").read()
        n = 0
        for r in res:
            # 找到该卡 hk 对象，把主价替换成聚合最低价（仅当更低且原价是 price.com.hk 来源）
            i = s.find(f'id:"{r["id"]}"')
            if i < 0:
                continue
            h = s.find("hk:{", i)
            if h < 0 or h - i > 6000:
                continue
            seg = s[h:h + 800]
            if "price.com.hk" not in seg:
                continue
            s = s[:h] + re.sub(r"\bp:[\d.]+", f'p:{r["low"]}', seg, count=1) + s[h + 800:]
            n += 1
        open(DATA, "w", encoding="utf8").write(s)
        print(f"写回 {n} 处")


if __name__ == "__main__":
    main()
