#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""pack_site.py —— 部署打包 + 自检（替代手动挑文件拖 zip）

用法：
  "$SYS" _batch1/pack_site.py            # 生成 champagne-site.zip
  "$SYS" _batch1/pack_site.py --list     # 只列清单不写包

做什么：
  1. 校验 9 个根文件 + assets/app.js + 所有被引用的图片都在（缺一个直接 exit 1）
  2. 只打包 data.js / html / app.js 真正引用到的图片（未引用的旧 PNG 不进包，省体积）
  3. 写根目录 champagne-site.zip 并打印条目数与体积
"""
import os
import re
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

ROOT_FILES = [
    "champagne-price-compare.html", "data.js", "history.js", "enrich.js",
    "favicon.svg", "og-cover.png", "robots.txt", "sitemap.xml", "_headers",
]
ASSETS = ["assets/app.js"]


def referenced_images():
    refs = set()
    for rel in ("data.js", "champagne-price-compare.html", "assets/app.js"):
        txt = open(os.path.join(ROOT, rel), encoding="utf-8").read()
        refs.update(re.findall(r"images/[A-Za-z0-9._\-]+\.(?:webp|png|jpg|jpeg|svg)", txt))
    return sorted(refs)


def main():
    only_list = "--list" in sys.argv
    missing = [f for f in ROOT_FILES + ASSETS if not os.path.exists(os.path.join(ROOT, f))]
    imgs = referenced_images()
    miss_img = [p for p in imgs if not os.path.exists(os.path.join(ROOT, p))]
    if missing or miss_img:
        print("打包中止：缺少文件")
        for f in missing:
            print("  缺根文件/资源:", f)
        for f in miss_img:
            print("  缺被引用图片:", f)
        return 1

    on_disk = sorted("images/" + f for f in os.listdir(os.path.join(ROOT, "images")))
    unused = [p for p in on_disk if p not in set(imgs)]
    unused_mb = sum(os.path.getsize(os.path.join(ROOT, p)) for p in unused) / 1e6
    files = ROOT_FILES + ASSETS + imgs
    total_mb = sum(os.path.getsize(os.path.join(ROOT, f)) for f in files) / 1e6
    print(f"清单：{len(ROOT_FILES)} 根文件 + {len(ASSETS)} 资源 + {len(imgs)} 被引用图片"
          f"（未引用 {len(unused)} 张 / {unused_mb:.2f} MB 不进包）| 原始 {total_mb:.2f} MB")
    if only_list:
        for f in files:
            print("  " + f)
        return 0

    out = os.path.join(ROOT, "champagne-site.zip")
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for f in files:
            z.write(os.path.join(ROOT, f), f)
    print(f"已生成 {os.path.basename(out)}：{len(files)} 个条目 / {os.path.getsize(out) / 1e6:.2f} MB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
