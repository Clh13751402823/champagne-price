# -*- coding: utf-8 -*-
"""全站香港链接体检（link_audit）

用法：
  python _batch1/link_audit.py                # 全量（约 1.5-3 分钟）
  python _batch1/link_audit.py --only millesima.com.hk
  python _batch1/link_audit.py --workers 6

判定（关键：区分"页面没了"和"被反爬挡住"——处理方式完全不同）：
  200/301→200        ok
  404 / 410           dead      页面没了 → 换搜索页或删
  403 / 401 / 429     blocked   反爬（Cloudflare/Akamai），链接本身可能仍有效，保留 + 标注
  5xx                 server    站点故障，稍后复查
  超时 / DNS          net       域名挂了或网络不通
重定向到**另一个域名**（如 hkwinestore.com → live-in.online）单列 redirect，需要人工看。

产出 _batch1/link_audit_<date>.json，并在终端按域名汇总。
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor

from curl_cffi import requests as cr

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
DAY = time.strftime("%Y-%m-%d")

JS = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
      "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
      "console.log(JSON.stringify(c.__D.map(x=>({id:x.id,"
      "hk:{p:(x.hk||{}).p,url:(x.hk||{}).url,ch:(x.hk||{}).m},"
      "offers:(x.hk_offers||[]).map(o=>({p:o.p,ch:o.ch,url:o.url,size:o.size}))}))));")


def load_targets():
    """从 data.js 取所有香港侧 URL（主价 + 明细），去重"""
    raw = subprocess.run(["node", "-e", JS, DATA], capture_output=True, text=True, timeout=60).stdout
    items = json.loads(raw)
    seen, out = set(), []
    for it in items:
        if it["hk"].get("url"):
            u = it["hk"]["url"]
            if u not in seen:
                seen.add(u)
                out.append({"cid": it["id"], "kind": "主价", "ch": it["hk"].get("ch") or "",
                            "p": it["hk"].get("p"), "url": u})
        for o in it["offers"]:
            u = o.get("url") or ""
            if not u.startswith("http") or u in seen:
                continue
            seen.add(u)
            out.append({"cid": it["id"], "kind": "明细", "ch": o.get("ch") or "",
                        "p": o.get("p"), "url": u, "size": o.get("size")})
    return out


def host_of(u):
    m = re.match(r"^https?://(?:www\.)?([^/]+)", u or "")
    return (m.group(1).lower() if m else "")


def check(t):
    u = t["url"]
    t0 = time.time()
    try:
        r = cr.get(u, impersonate="chrome", timeout=20, allow_redirects=True,
                   headers={"User-Agent": UA})
        st, final = r.status_code, str(r.url)
        el = time.time() - t0
        h0, h1 = host_of(u), host_of(final)
        if st in (200, 203, 204):
            verdict = "redirect" if (h1 and h0 and h1 != h0) else "ok"
        elif st in (404, 410):
            verdict = "dead"
        elif st in (401, 403, 429, 503) and "cloudflare" in r.text[:4000].lower():
            verdict = "blocked"
        elif st in (401, 403, 429):
            verdict = "blocked"
        elif 500 <= st < 600:
            verdict = "server"
        else:
            verdict = "other"
        return {**t, "status": st, "final": final, "verdict": verdict, "secs": round(el, 1)}
    except Exception as e:
        msg = str(e)
        low = msg.lower()
        if "timeout" in low or "timed out" in low:
            v = "timeout"
        elif "could not resolve" in low or "name or service" in low or "dns" in low:
            v = "dns"
        else:
            v = "net"
        return {**t, "status": None, "final": "", "verdict": v,
                "err": msg[:90], "secs": round(time.time() - t0, 1)}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--workers", type=int, default=8)
    a = ap.parse_args()

    targets = load_targets()
    if a.only:
        targets = [t for t in targets if host_of(t["url"]) == a.only]
    print(f"待检 {len(targets)} 个 URL / {len({host_of(t['url']) for t in targets})} 个域名\n", flush=True)

    t0 = time.time()
    res = []
    with ThreadPoolExecutor(max_workers=a.workers) as ex:
        for i, r in enumerate(ex.map(check, targets), 1):
            res.append(r)
            if i % 40 == 0:
                print(f"  … {i}/{len(targets)} ({time.time()-t0:.0f}s)", flush=True)

    out = os.path.join(HERE, f"link_audit_{DAY}.json")
    json.dump(res, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=1)

    by_v = Counter(r["verdict"] for r in res)
    print(f"\n耗时 {time.time()-t0:.0f}s | {dict(by_v)}")

    bad = [r for r in res if r["verdict"] in ("dead", "dns", "net", "timeout", "server")]
    blocked = [r for r in res if r["verdict"] == "blocked"]
    redirect = [r for r in res if r["verdict"] == "redirect"]

    print(f"\n=== 真死链 {len(bad)} 条 ===")
    for r in sorted(bad, key=lambda x: (x["verdict"], host_of(x["url"]))):
        print(f"  [{r['verdict']:7}] {r['cid']:34} {r['kind']} {str(r['status'] or '-'):>4} {r['url'][:88]}")

    print(f"\n=== 被反爬挡（链接可能仍有效）{len(blocked)} 条 ===")
    for h, n in Counter(host_of(r["url"]) for r in blocked).most_common():
        print(f"  {h:26} {n}")

    if redirect:
        print(f"\n=== 跨域跳转 {len(redirect)} 条 ===")
        for r in redirect:
            print(f"  {host_of(r['url'])} → {host_of(r['final'])}  ({r['cid']})")

    print(f"\n按域名汇总：")
    agg = defaultdict(Counter)
    for r in res:
        agg[host_of(r["url"])][r["verdict"]] += 1
    for h, c in sorted(agg.items(), key=lambda x: -(x[1]["dead"] + x[1]["dns"] + x[1]["net"] + x[1]["timeout"])):
        flag = "⚠" if (c["dead"] + c["dns"] + c["net"] + c["timeout"]) else " "
        print(f"  {flag} {h:26} " + " ".join(f"{k}:{v}" for k, v in c.most_common()))

    print(f"\n明细 → {out}")


if __name__ == "__main__":
    DAY = DAY if "DAY" in globals() else time.strftime("%Y-%m-%d")
    main()
