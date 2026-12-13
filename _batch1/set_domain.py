# -*- coding: utf-8 -*-
"""部署前一键换域名：python _batch1/set_domain.py https://your-domain.com"""
import io, sys, os
DOMAIN = (sys.argv[1] if len(sys.argv) > 1 else "").rstrip("/")
if not DOMAIN.startswith("http"):
    print("用法: python set_domain.py https://your-domain.com"); sys.exit(1)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OLD = "https://champagne-price.pages.dev"
total = 0
for f in ("champagne-price-compare.html", "robots.txt", "sitemap.xml"):
    p = os.path.join(ROOT, f)
    if not os.path.exists(p): continue
    s = io.open(p, encoding="utf8").read()
    n = s.count(OLD)
    if n:
        io.open(p, "w", encoding="utf8").write(s.replace(OLD, DOMAIN))
        print(f"  {f}: {n} 处 → {DOMAIN}")
        total += n
print(f"完成，共替换 {total} 处。别忘了同步更新页面 head 里的注释说明。")
