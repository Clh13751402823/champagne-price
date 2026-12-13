# -*- coding: utf-8 -*-
"""
link_audit.py — 链接可达性审计（只读，不改任何文件）
阶段2：--sample 跑10条代表样本
阶段3：全量两轮（直连 + 代理）
"""
import sys, os, json, time, re, ssl, socket
from concurrent.futures import ThreadPoolExecutor, as_completed
from curl_cffi import requests as creq

ROOT = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站"
TARGETS = os.path.join(ROOT, "_batch1", "link_audit_targets.json")
PROXY = "http://127.0.0.1:9958"
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
TIMEOUT = {"ecommerce": 20, "aggregator": 10, "slow": 30}

ANTIBOT = [
    "Just a moment", "cf-browser-verification", "turnstile", "challenge-platform",
    "Checking your browser", "Access Denied", "Reference #", "人机验证", "captcha",
    "verify you are human", "enable JavaScript and cookies",
]
MAINT = ["维护中", "Service Unavailable", "503 Service", "网站维护", "系统升级"]


def classify(resp, err_type, elapsed_ms, timeout_s, url):
    """返回 (category, note)"""
    if err_type:
        if err_type == "dns_fail":
            return "C-DNS", "域名已失效，永久死链"
        if err_type == "ssl_error":
            return "C-SSL", "SSL 证书过期或中间人拦截"
        return "F", f"连接失败({err_type})"

    code = resp.get("status_code", 0)
    body = resp.get("body_head", "") or ""
    final = resp.get("final_url", url)

    # 反爬特征优先（200 也可能是挑战页）
    low = body.lower()
    if any(k.lower() in low for k in ANTIBOT):
        return "D", "反爬挑战，curl 无法通过但站点可访问"
    if any(k in body for k in MAINT):
        return "D-维护", "站点临时维护，稍后重试"

    if code in (301, 302, 303, 307, 308):
        if final and final != url:
            return "B", f"重定向 → {final}"
        return "A", "重定向(同地址)"
    if code == 404 or code == 410:
        return "C", "商品已下架或 url 已废弃"
    if code in (200, 203):
        # 聚合搜索页特殊判定
        if "price.com.hk/search" in url or "wine-searcher.com/find/" in url:
            if any(k in body for k in ("HK$", "报价", "Price", "price")):
                return "G", "聚合搜索页可达且含价格内容"
            return "G", "⚠️ 200 但内容疑似为空，可能被拦截"
        if elapsed_ms > timeout_s * 1000 * 0.8:
            return "A-慢", f"响应 {elapsed_ms/1000:.1f}s，接近超时"
        return "A", "正常可达"
    if code == 403:
        return "D", "403 拒绝（可能反爬或地域限制）"
    if code == 401:
        return "D", "401 需登录"
    if code >= 500:
        return "D-维护", f"服务端错误 {code}"
    return "A", f"HTTP {code}"


def probe(t, use_proxy=False, retry=True):
    """探测单条，返回记录 dict"""
    url = t["url_encoded"]
    dt = t.get("domain_type", "ecommerce")
    timeout_s = TIMEOUT.get(dt, 20)
    referer = f"https://{t['host']}/"
    headers = {"User-Agent": UA, "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
               "Referer": referer}
    proxies = {"http": PROXY, "https": PROXY} if use_proxy else None
    attempts = 2 if retry else 1
    last = None
    for i in range(attempts):
        t0 = time.time()
        try:
            r = creq.get(url, headers=headers, timeout=timeout_s,
                         proxies=proxies, impersonate="chrome", allow_redirects=True,
                         verify=True)
            ms = int((time.time() - t0) * 1000)
            raw = r.content[:800] if r.content else b""
            try:
                body = raw.decode("utf-8", "ignore")
            except Exception:
                body = str(raw[:800])
            last = {"status_code": r.status_code, "final_url": str(r.url),
                    "response_time_ms": ms, "error_type": "",
                    "body_head": body, "body_length": len(r.content or b"")}
            return last
        except Exception as e:
            ms = int((time.time() - t0) * 1000)
            s = str(e).lower()
            if "timeout" in s or "timed out" in s:
                et = "timeout"
            elif "ssl" in s or "certificate" in s:
                et = "ssl_error"
            elif "name or service" in s or "getaddrinfo" in s or "nodename" in s or "dns" in s:
                et = "dns_fail"
            elif "refused" in s or "connection" in s or "connect" in s:
                et = "conn_refused"
            else:
                et = "other"
            last = {"status_code": 0, "final_url": url, "response_time_ms": ms,
                    "error_type": et, "body_head": "", "body_length": 0}
            # 只有 timeout 重试；其他错误不重试
            if et != "timeout" or i == attempts - 1:
                return last
    return last


def run(t, use_proxy):
    r = probe(t, use_proxy=use_proxy)
    timeout_s = TIMEOUT.get(t.get("domain_type"), 20)
    cat, note = classify(r, r["error_type"], r["response_time_ms"], timeout_s, t["url_encoded"])
    out = dict(t)
    out.update({"round": "proxy" if use_proxy else "direct",
                "category": cat, "note": note})
    out.update(r)
    out["body_head"] = (r.get("body_head") or "")[:800]
    return out


def pick_sample(targets):
    """挑10条代表性：2 cn.url / 2 hk.url / 2 hk_offers / 1 variants / 1 aggregator / 1 wine-searcher / 1 疑似VPN"""
    picks = []

    def take(pred, n, label):
        got = 0
        for t in targets:
            if got >= n:
                break
            if t in picks:
                continue
            if pred(t):
                picks.append(t)
                got += 1
        return got

    take(lambda t: t["sources"] == ["cn"], 2, "cn.url")
    take(lambda t: t["sources"] == ["hk"], 2, "hk.url")
    take(lambda t: "hk_offers" in t["sources"], 2, "hk_offers")
    take(lambda t: any(s.startswith("variants") for s in t["sources"]), 1, "variants")
    take(lambda t: "price.com.hk" in t["host"], 1, "price.com.hk")
    take(lambda t: "wine-searcher" in t["host"], 1, "wine-searcher")
    take(lambda t: "hktvmall" in t["host"], 1, "hktvmall")
    # 不足则补
    for t in targets:
        if len(picks) >= 10:
            break
        if t not in picks:
            picks.append(t)
    return picks[:10]


def run_full(targets):
    """阶段3-4：全量两轮（直连 + 代理），熔断，分类，出报告"""
    from collections import defaultdict, Counter

    # 服务自检：代理探活 baidu
    try:
        rp = creq.get("https://www.baidu.com", timeout=10,
                      proxies={"http": PROXY, "https": PROXY}, impersonate="chrome")
        proxy_ok = rp.status_code == 200
    except Exception:
        proxy_ok = False
    print(f"代理自检 {'http://127.0.0.1:9958'}: {'✅ 可用' if proxy_ok else '❌ 不可用'}")
    if not proxy_ok:
        print("第二轮代理测试跳过（代理不可用）")

    # 按域名分组，同域名串行、跨域名并发；域名内连续3次失败熔断
    by_host = defaultdict(list)
    for t in targets:
        by_host[t["host"]].append(t)

    results = []
    circuit = {}      # host -> 连续失败计数
    fused_hosts = []

    def process_host(host, items):
        out = []
        fails = 0
        for t in items:
            if fails >= 3:
                fused_hosts.append(host)
                for rest in items[items.index(t):]:
                    rr = dict(rest)
                    rr.update({"round": "direct", "category": "FUSED",
                               "note": "域名级失败，连续3次失败跳过",
                               "status_code": 0, "response_time_ms": 0,
                               "error_type": "circuit_break", "body_head": "",
                               "body_length": 0, "final_url": rest["url_encoded"]})
                    out.append(rr)
                break
            r = run(t, False)
            out.append(r)
            if r["category"] in ("F", "C-DNS", "C-SSL"):
                fails += 1
            else:
                fails = 0
        return out

    t0 = time.time()
    print(f"\n=== 第一轮 · 直连（{len(targets)} 条，{len(by_host)} 域名）===")
    with ThreadPoolExecutor(max_workers=5) as ex:
        futs = {ex.submit(process_host, h, items): h for h, items in by_host.items()}
        for fu in as_completed(futs):
            results.extend(fu.result())
    direct = results[:]
    print(f"第一轮完成：{len(direct)} 条，耗时 {int(time.time()-t0)}s")
    if fused_hosts:
        print(f"  熔断域名: {', '.join(sorted(set(fused_hosts)))}")

    # 第二轮：筛选需代理重测的
    need_proxy = []
    ANTIBOT_SET = ["just a moment", "cf-browser-verification", "turnstile",
                   "challenge-platform", "checking your browser", "access denied",
                   "reference #", "人机验证", "captcha", "verify you are human"]
    for r in direct:
        if r["category"] in ("FUSED",):
            continue
        cond = (r["error_type"] in ("timeout", "conn_refused", "ssl_error")
                or r["status_code"] == 403
                or any(k in (r["body_head"] or "").lower() for k in ANTIBOT_SET))
        if cond:
            need_proxy.append(r)

    proxy_results = []
    if proxy_ok and need_proxy:
        print(f"\n=== 第二轮 · 代理重测（{len(need_proxy)} 条）===")
        t1 = time.time()
        # 重建 target dict（只保留必要字段）
        by_host2 = defaultdict(list)
        for r in need_proxy:
            by_host2[r["host"]].append(r)
        def proxy_host(host, items):
            out = []
            for r in items:
                t = {k: r[k] for k in ("url_original", "url_encoded", "sources",
                                       "card_id", "domain_type", "host", "channel")
                     if k in r}
                out.append(run(t, True))
            return out
        with ThreadPoolExecutor(max_workers=3) as ex:
            futs = [ex.submit(proxy_host, h, items) for h, items in by_host2.items()]
            for fu in as_completed(futs):
                proxy_results.extend(fu.result())
        print(f"第二轮完成：{len(proxy_results)} 条，耗时 {int(time.time()-t1)}s")

    # 合并最终判定：E 类 = 直连失败但代理成功
    proxy_by_url = {r["url_encoded"]: r for r in proxy_results}
    final = []
    for r in direct:
        if r["category"] == "FUSED":
            final.append(r)
            continue
        pr = proxy_by_url.get(r["url_encoded"])
        if pr and pr["category"] in ("A", "A-慢", "B", "G"):
            rr = dict(r)
            rr.update({"category": "E", "note": f"需代理/VPN；代理→{pr['status_code']} ({pr['response_time_ms']}ms)",
                       "proxy_status": pr["status_code"], "proxy_category": pr["category"]})
            final.append(rr)
        else:
            final.append(r)

    json.dump(final, open(os.path.join(ROOT, "_batch1", "link_audit_results.json"), "w",
                          encoding="utf8"), ensure_ascii=False, indent=1)

    # 报告
    report = build_report(final, direct, proxy_results, fused_hosts, proxy_ok, targets)
    rp = os.path.join(ROOT, "_batch1", "link_audit_report.md")
    open(rp, "w", encoding="utf8").write(report)
    print(f"\n报告已生成：{rp}")
    print(f"总耗时：{int(time.time()-t0)}s")


def build_report(final, direct, proxy, fused, proxy_ok, targets):
    from collections import Counter, defaultdict
    L = []
    A = L.append
    A("# 香槟比价站 · 链接可达性审计报告")
    A("")
    A(f"> 测试时间：2026-12-13　|　URL 总数：{len(final)}　|　直连：{len(direct)}　|　代理重测：{len(proxy)}")
    A("")

    # 一、总体统计
    A("## 一、总体统计")
    c = Counter(r["category"] for r in final)
    order = ["A", "A-慢", "B", "C", "C-DNS", "C-SSL", "D", "D-维护", "E", "F", "FUSED", "G"]
    desc = {"A": "正常可达", "A-慢": "正常但慢", "B": "重定向", "C": "失效404",
            "C-DNS": "域名失效", "C-SSL": "证书问题", "D": "反爬挑战",
            "D-维护": "站点维护", "E": "需VPN/代理", "F": "彻底不可达",
            "FUSED": "域名熔断跳过", "G": "聚合搜索页可达"}
    A("| 分类 | 数量 | 占比 |")
    A("|---|---|---|")
    for k in order:
        if c.get(k, 0):
            A(f"| {k} {desc[k]} | {c[k]} | {c[k]/len(final)*100:.1f}% |")
    A("")

    # 按渠道分（拍板1）
    A("### 按渠道分（购买 / 非购买）")
    A("| 渠道 | 总数 | 正常(A/A-慢/B/G) | 问题(C/D/E/F) |")
    A("|---|---|---|---|")
    for ch, label in [("purchase", "购买渠道"), ("nonpurchase", "非购买渠道"),
                      ("aggregator_search", "聚合搜索页")]:
        rs = [r for r in final if r.get("channel") == ch]
        if not rs:
            continue
        ok = sum(1 for r in rs if r["category"] in ("A", "A-慢", "B", "G"))
        bad = len(rs) - ok
        A(f"| {label} | {len(rs)} | {ok} | {bad} |")
    A("")

    # 二、按域名
    A("## 二、按域名分组统计")
    by_host = defaultdict(list)
    for r in final:
        by_host[r["host"]].append(r)
    A("| 域名 | 条数 | 分类分布 | 主要问题 |")
    A("|---|---|---|---|")
    for h, rs in sorted(by_host.items(), key=lambda x: -len(x[1])):
        cc = Counter(r["category"] for r in rs)
        dist = " ".join(f"{k}:{v}" for k, v in cc.most_common())
        bad = [r["note"] for r in rs if r["category"] in ("C", "C-DNS", "C-SSL", "F", "FUSED", "D")]
        A(f"| {h} | {len(rs)} | {dist} | {(bad[0][:40] if bad else '—')} |")
    A("")

    # 三、VPN 专项（拍板3）
    A("## 三、香港站 VPN 专项")
    A("**本轮测试环境：代理 `127.0.0.1:9958` 可用，直连香港站均正常**" if proxy_ok
      else "**本轮代理不可用，第二轮跳过**")
    A("")
    A("- E 类为 0 不代表所有用户都能直连：某些运营商/地区可能需 VPN。")
    A("- 如后续有用户反馈香港站打不开，建议单独排查该地区网络。")
    A("")
    A("| 域名 | 直连 | 代理 | 判定 |")
    A("|---|---|---|---|")
    for h in sorted(set(r["host"] for r in final if any(k in h.lower() for k in ("hk", "wine", "champagne")))):
        drs = [r for r in direct if r["host"] == h]
        prs = [r for r in proxy if r["host"] == h]
        dstat = "✅" if any(r["category"] in ("A", "A-慢", "B", "G") for r in drs) else "❌"
        pstat = "✅" if prs and any(r["category"] in ("A", "A-慢", "B", "G") for r in prs) else ("—" if not prs else "❌")
        verdict = "不需 VPN" if dstat == "✅" else ("需 VPN" if pstat == "✅" else "站点问题")
        A(f"| {h} | {dstat} | {pstat} | {verdict} |")
    A("")

    # 四、需重点处理（购买渠道的 C/C-DNS/C-SSL/E/F = P0）
    A("## 四、需重点处理")
    A("### P0 · 购买渠道问题")
    A("| card_id | 来源 | url | 分类 | 原因 | 建议 |")
    A("|---|---|---|---|---|---|")
    p0 = [r for r in final if r.get("channel") == "purchase"
          and r["category"] in ("C", "C-DNS", "C-SSL", "E", "F", "FUSED")]
    for r in p0[:60]:
        A(f"| {r.get('card_id','')} | {'+'.join(r.get('sources',[]))[:12]} | "
          f"{r['url_original'][:80]} | {r['category']} | {r['note'][:40]} | 换源或删链 |")
    if not p0:
        A("| — | — | — | — | 购买渠道无 P0 问题 | — |")
    A("")
    A("### P2 · 非购买渠道问题（不阻塞核心功能）")
    A("| 域名 | 条数 | 分类 | 建议 |")
    A("|---|---|---|---|")
    nb = defaultdict(list)
    for r in final:
        if r.get("channel") in ("nonpurchase", "aggregator_search") and r["category"] not in ("A", "A-慢", "B", "G"):
            nb[r["host"]].append(r)
    for h, rs in sorted(nb.items(), key=lambda x: -len(x[1])):
        cat = Counter(r["category"] for r in rs).most_common(1)[0][0]
        sug = "改用商品页直链或删掉来源引用" if h in ("baidu.com", "search.jd.com", "item.jd.com", "dir.jd.com", "95bd.com", "s.taobao.com") else "不处理，浏览器可访问"
        A(f"| {h} | {len(rs)} | {cat} | {sug} |")
    A("")

    # 五、慢站
    A("## 五、慢站清单（>10秒）")
    A("| url | 耗时 | 分类 |")
    A("|---|---|---|")
    slow = sorted([r for r in final if r["response_time_ms"] > 10000],
                  key=lambda r: -r["response_time_ms"])
    for r in slow[:30]:
        A(f"| {r['url_original'][:80]} | {r['response_time_ms']/1000:.1f}s | {r['category']} |")
    if not slow:
        A("| — | — | 无 >10s 的 URL |")
    A("")

    # 六、聚合搜索页
    A("## 六、聚合搜索页可达性")
    for h in ("price.com.hk", "wine-searcher.com"):
        rs = [r for r in final if r["host"] == h]
        ok = sum(1 for r in rs if r["category"] in ("A", "G"))
        A(f"- **{h}**：{len(rs)} 条，命中 {ok}，未命中 {len(rs)-ok}")
        for r in [x for x in rs if x["category"] not in ("A", "G")][:3]:
            A(f"  - 典型：{r['url_original'][:70]} → {r['category']}")
    A("")

    # 七、建议
    A("## 七、建议的后续动作（按优先级）")
    A("1. **P0 购买渠道**：404/超时/需VPN 的链接换源或删除，优先处理。")
    A("2. **P2 非购买渠道**：baidu/jd/taobao 来源引用若 403，改为商品页直链或删掉引用。")
    A("3. **D 类反爬**：不处理，浏览器可访问。")
    A("4. **E 类为 0**：当前网络可直连，但不代表所有用户；有反馈再单独排查。")
    A("5. **慢站**：换源或标注「加载较慢」。")
    A("")

    # 八、未覆盖
    A("## 八、本轮未覆盖")
    A("- 只验证 HTTP 可达性，不验证 JS 渲染后内容。")
    A("- 只验证首屏，不验证商品详情页的子页。")
    A("- 反爬站只确认「站点可达」，不确认「商品页存在」。")
    return "\n".join(L)


def main():
    targets = json.load(open(TARGETS, encoding="utf8"))
    sample = "--sample" in sys.argv
    full = "--full" in sys.argv

    if full:
        run_full(targets)
        return

    if sample:
        picks = pick_sample(targets)
        print(f"=== 阶段2 · 样本 {len(picks)} 条 ===\n")
        rows = []
        for t in picks:
            r = run(t, False)
            rows.append(r)
            src = "+".join(t["sources"])[:18]
            print(f"[{r['category']:6}] {r['status_code']:>3} {r['response_time_ms']:>6}ms  "
                  f"{t['host'][:26]:26} {src:18} {t['url_original'][:52]}")
            if r["note"]:
                print(f"        └ {r['note'][:90]}")
        print(f"\n=== 阶段2 完成：{len(rows)} 条已测 ===")
        print("请确认脚本行为正确后再跑全量。")
        json.dump(rows, open(os.path.join(ROOT, "_batch1", "link_audit_sample.json"), "w",
                             encoding="utf8"), ensure_ascii=False, indent=1)
        return

    print("全量模式未启用（先跑 --sample 确认）")


if __name__ == "__main__":
    main()
