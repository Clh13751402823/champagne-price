#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
scrap_collect.py —— 香槟比价站每日采集（Scrapling 版）
用法（用系统 Python，非 venv）：
  SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
  "$SYS" scrap_collect.py --tier A          # A 类 Shopify（4 站）
  "$SYS" scrap_collect.py --tier B          # B 类 VGC portfolio（6 页）
  "$SYS" scrap_collect.py --tier C          # C 类商品页（从 data.js 读 url，--max-urls 限量）
  "$SYS" scrap_collect.py --tier ac         # A+C 并行（每日主价快档，约 1 分钟，跳过 B 渠道参考价）
  "$SYS" scrap_collect.py --tier all        # A+B+C，出一份 JSON
  "$SYS" scrap_collect.py --tier C --max-urls 6 --date 2026-12-12
输出：collect_scrapling_<日期>_<tier>.json（默认写本脚本同目录）
纪律：只采公开一手零售价；Sold/无货标注；整箱/礼盒口径写 note；不编造 url；日期用实际查询日。
"""
import argparse, html, json, os, re, sys, time
from datetime import date as _date

HERE = os.path.dirname(os.path.abspath(__file__))
TODAY = _date.today().isoformat()

# 核心酒款关键词（命中酒名/URL slug 才算；过滤非香槟）
KW = re.compile(
    r"dom[ -]?perignon|krug|salon|selosse|cristal|goisses|egly|"
    r"jacquesson|bollinger|heidsieck|grande dame|comtes de champagne|grand si[eè]cle|"
    r"noble cuv[eé]e|larmandier|c[ée]dric\s+bouchard|ursules|collin|clicquot|mo[eë]t|"
    r"perrier[ -]?jou[eë]t|roederer|taittinger|laurent-perrier|lanson|philipponnat|veuve|"
    # 2026-12-13 补：新站（cellar-door/jebsen 等）里出现但原白名单漏掉的品牌；
    # 末尾 champagne 兜底（标题几乎都含），NOT_CHAMPAGNE 负责排除波尔多/勃艮第误命中
    r"deutz|ruinart|delamotte|savart|pierre peters|coulon|laval|champagne",
    re.I,
)
# 明确非香槟的产区/形态（防 Comtes Lafon 勃艮第等误命中）
NOT_CHAMPAGNE = re.compile(
    # 2026-12-13：加 champagne 兜底后要防"香槟杯/礼盒"混进来（实测 Lucaris Muse Champagne 295mL 是杯具）
    # 2026-12-18：把"整箱/大瓶"从本正则里拆出去 ——
    #   整箱（6/12 瓶、OWC）由 CASE_RE 排除，口径确实不同；
    #   单瓶大规格（magnum/1.5L/3L/375ml）改为放行，由 parse_size 标容量后入库。
    r"gift\s*(set|box)|cabinet|glass|flute|opener|tumbler|"
    r"\b295\s*ml|piece\b|cup\b|mug\b|"
    r"meursault|montrachet|bvillaine|gevrey|chambolle|nuits|pommard|"
    r"barolo|brunello|rioja|bordeaux|pauillac|margaux|sauternes|cognac",
    re.I,
)

# 整箱（6/12 瓶、原木箱 OWC）：仍是不同规格，不入库 —— 否则"整箱总价"会被当成单瓶价
CASE_RE = re.compile(
    r"\b(6|12)\s*(x|bottles?|\*)\b|(6|12)\s*(支|瓶)|整箱|原箱|\bowc\b", re.I)

# 单瓶容量（ml）。默认 750；magnum/jeroboam 等行话也要认
_SIZE_WORDS = [
    (15000, r"15\s*l\b|nabuchodonosor|nebuchadnezzar"),
    (18000, r"18\s*l\b|salmanazar\s*\(18"),
    (12000, r"12\s*l\b|balthazar"),
    (9000,  r"9\s*l\b|salmanazar"),
    (6000,  r"6\s*l\b|mathusalem|methuselah|600\s*cl"),
    (3000,  r"3\s*l\b|jeroboam|300\s*cl|3000\s*ml"),
    (1500,  r"1[.,]5\s*l\b|magnum|150\s*cl|1500\s*ml"),
    (375,   r"375\s*ml|37[.,]5\s*cl|half\s*bottle|demi[- ]bouteille"),
]
_SIZE_RE = [(ml, re.compile(p, re.I)) for ml, p in _SIZE_WORDS]


def parse_size(title):
    """从标题解析单瓶容量（ml），默认 750。
    必须先过 CASE_RE，否则 "6 x 75cl" 会被误判成 750 单瓶。"""
    for ml, rx in _SIZE_RE:
        if rx.search(title):
            return ml
    return 750

# A 类：Shopify products.json（实测静态 Fetcher 被 403，统一用 StealthyFetcher）
SHOPIFY = [
    ("ginsbergchan.com", "https://ginsbergchan.com/products.json?limit=250"),
    ("twomoreglasses.com", "https://twomoreglasses.com/products.json?limit=250"),
    ("hkonlinewineshop.com", "https://hkonlinewineshop.com/products.json?limit=250"),
    ("kingswine.hk", "https://kingswine.hk/products.json?limit=250"),
    # 2026-12-13 新探测（实测 250 商品/站，香槟 9-37 个）
    ("openbottle.com.hk", "https://openbottle.com.hk/products.json?limit=250"),
    ("thevintageclub.hk", "https://thevintageclub.hk/products.json?limit=250"),
    ("jebsenwinesandspirits.com", "https://jebsenwinesandspirits.com/products.json?limit=250"),
    ("cellar-door.wine", "https://cellar-door.wine/products.json?limit=250"),
    ("mywineman.com", "https://mywineman.com/products.json?limit=250"),
    # 2026-12-18 新探测（965 商品；有 Roederer Collection 242 礼盒 HK$780，其余 13 站均无）
    ("bidvino.com", "https://bidvino.com/products.json?limit=250"),
]
# B 类：VGC portfolio 6 页
VGC_PAGES = [f"https://www.vintagegrandcru.com/portfolio?region=champagne&page={p}" for p in range(1, 7)]

# C 类：商品页白名单（从 data.js 动态读 url，只采这些域名；京东/微信/A/B 类排除）
C_DOMAINS = [
    "price.com.hk", "millesima.com.hk", "burgundycave.com", "lyndhurstwine.com",
    "eastpowerhk.com", "rngwine.com", "kerrywines.com", "y18.hk",
    "vynluna.com", "watsonswine.com", "hkairportshop.com", "95bd.com", "solera.com.hk",
    "cuvees.com",
    # 2026-12-18：12 张卡以它为唯一主价来源，但商品数 >250，A 类 products.json 首屏抓不到
    "hkonlinewineshop.com",
]
# Shopify 系 C 类站：products.json 一次拿全（实测 lyndhurstwine 250 产品/4.1s，远快于逐页）
C_SHOPIFY = ["lyndhurstwine.com", "burgundycave.com", "winecenturyhk.com",
             "altayawines.com", "finewineasia.com"]

# 已知站点级不可采（每日默认跳过，省掉 5+ 分钟无效重试；--force-c 可强制）
C_SKIP = {
    # 2026-12-23 更新：scrap_collect 的 C_DOMAINS 路径仍无法直采（Turnstile managed 挑战），
    # 但 price.com.hk 已由专门工具链处理，无需再走本路径：
    #   主价卡补采 → fetch_pricecomhk.py（patchright + 本机 Chrome，headless=False）
    #   商家报价扩展 → pc_spread.py → pc_spread_result.json → pc_apply.py
    "price.com.hk": "站点级不可采（C_DOMAINS 路径）；主价卡与商家报价分别由 fetch_pricecomhk.py / pc_spread.py 用本机 Chrome+patchright 处理",
    "watsonswine.com": "HTTP 410 页面已删除",
    "vynluna.com": "HTTP 404 url 失效，需在 data.js 更新",
    "y18.hk": "HTTP 404 url 失效",
    "kerrywines.com": "HTTP 403 反爬（Magento 站）",
}

# 慢站：并发池里 60s 必超时（实测 rngwine 商品页单独抓 200 但并发超时），单独串行 + 120s
C_SLOW = {"rngwine.com"}

DATA_JS = os.path.join(HERE, "..", "data.js")
# 货币价格正则（兜底：从页面文本抓）
MONEY = re.compile(r"(?:HK\$|US\$|¥|\$|HKD)\s*[\d,]+(?:\.\d{1,2})?", re.I)


# 标题校验用停用词（这些词几乎所有香槟都有，不能作为匹配依据）
STOPWORDS = set("""blanc de noirs blancs brut extra grand cru premier nv vintage
millesime millesimé champagne the and avec gift box 1x75cl 75cl""".split())


def verify_title(item_id, body):
    """校验抓到的页面确实是对应酒款（防 url 失效后跳到别的商品抓到错价）。
    id 形如 krug-clos-du-mesnil → 关键词 {krug, clos, du, mesnil}，要求 ≥2 个命中且不含排除词。
    返回 (ok, reason)。"""
    tokens = [t for t in re.split(r"[-_]", item_id.lower()) if len(t) >= 3 and t not in STOPWORDS]
    if not tokens:
        return True, "id 无有效关键词，跳过校验"
    # 2026-12-18：去掉撇号再比，避免 "L'Ouverture" 匹配不上 id 里的 "louverture"
    low = re.sub(r"['’‘`]", "", body.lower())
    hit = sum(1 for t in tokens if t in low)
    need = min(2, len(tokens))
    if hit >= need:
        return True, f"标题校验 {hit}/{len(tokens)}"
    return False, f"标题校验失败（{hit}/{len(tokens)} 关键词命中，疑似 url 失效跳到别的商品）"


def _fmt_price(amount):
    """统一价格展示口径：HK$X,XXX（整数不带小数；有小数时保留最多 2 位）。
    2026-12-24：原实现固定 :,.2f，但 data.js 现有 266 条港币 offer 里 264 条是
    HK$X,XXX 整数格式、仅 2 条带 .00 —— 统一成带小数会造成大面积不一致。
    同日把 Shopify / Woo 支也接上（原来直接写原始字符串 "1248.00"）。"""
    try:
        v = float(str(amount).replace(",", "").replace("HK$", "").strip())
    except (TypeError, ValueError):
        return str(amount)
    if abs(v - round(v)) < 0.005:
        return f"HK${int(round(v)):,}"
    return f"HK${v:,.2f}".rstrip("0").rstrip(".")


def extract_title(body, fallback):
    """从商品页取可读标题，失败回退到卡 id。
    2026-12-24：C 类通用支与慢站原来直接把卡 id 当 title，diff 报告里显示的是
    数据库主键（`millesima.com.hk | krug-clos-dambonnay`），用户看不懂。
    取「最长候选」而不是「第一个命中」—— 实测 millesima 的 og:title 被站点
    截断成 "Krug : Clos d"，而 <title> 是完整的。"""
    pats = [
        r'<meta[^>]+property=["\']og:title["\'][^>]+content=["\']([^"\']+)',
        r'<title[^>]*>([^<]+)</title>',
        r'<h1[^>]*>([^<]{3,160})</h1>',
    ]
    cands = []
    for pt in pats:
        for m in re.finditer(pt, body, re.I | re.S):
            t = html.unescape(re.sub(r"<[^>]+>", " ", m.group(1)))
            t = re.sub(r"\s+", " ", t).strip()
            if len(t) >= 3:
                cands.append(t)
    if not cands:
        return fallback
    best = max(cands, key=len)
    # 去站点后缀（切完仍够长才用）：「Krug Clos du Mesnil 2008 - Millesima」
    head = re.split(r"\s+[|\u2013\u2014]\s+|\s+-\s+", best)[0].strip()
    return (head if len(head) >= 8 else best)[:80]


def _ld_prices(body):
    """① JSON-LD 结构化数据价格（extruct 全量解析）。

    2026-12-16 从手写正则换成 extruct。原正则
        re.search(r'"@type":"Product"(.*?)(?:</script>|"@type")', ...)
    是非贪婪的，会在第一个**嵌套** "@type"（brand / offer / rating 内）就截断——
    实测 Millesima Collection 242 页只抓到 181 字符、片段内无 price，**完全抓空**；
    而 Millesima 早已改用 @type:ProductGroup + hasVariant（变体结构），"Product" 匹配不到。
    extruct 全量解析同一页拿到 5462 HKD（走 ProductGroup → hasVariant[0] → offers）。

    返回 [(amount, currency), ...]，amount>=100 的优先排前面（<100 多为运费/推荐位）。
    extruct 未安装时返回空，自然落到 ②③ 兜底。"""
    from price_parser import Price
    try:
        from extruct import extract
        blocks = extract(body, base_url="https://", syntaxes=["json-ld"]).get("json-ld") or []
    except Exception:
        return []

    out = []

    def _pick(node):
        """从一个 Product/变体节点里取 (amount, currency)。

        ProductGroup 自身无 offers，价格在其 hasVariant[].offers；
        兼容 priceSpecification.price（Google Merchant 常见写法）。"""
        o = node.get("offers")
        if isinstance(o, list):
            o = o[0] if o else None
        if not isinstance(o, dict):
            return None
        cand = o.get("price")
        if cand is None and isinstance(o.get("priceSpecification"), dict):
            cand = o["priceSpecification"].get("price")
        if cand is None:
            return None
        p = Price.fromstring(str(cand))
        if p and p.amount is not None:
            return (float(p.amount), p.currency)
        return None

    def walk(node, depth=0):
        if depth > 8 or not isinstance(node, dict):
            return
        t = node.get("@type")
        types = set(t if isinstance(t, list) else [t])
        for v in (node.get("hasVariant") or []):   # ProductGroup → 变体
            walk(v, depth + 1)
        if types & {"Product", "ProductGroup"}:
            r = _pick(node)
            if r:
                out.append(r)
        for k in ("@graph", "itemListElement"):   # 常见 JSON-LD 容器
            for x in (node.get(k) or []):
                walk(x, depth + 1)

    for b in blocks:
        walk(b)
    return sorted(out, key=lambda x: 0 if x[0] >= 100 else 1)


def extract_price(body):
    """C 类商品页价格提取，按可靠性三级：
    ① JSON-LD 结构化数据（extruct；支持 Product 与 ProductGroup+hasVariant）
    ② 通用 "price":N 内嵌数据（price-parser 解析）
    ③ 高频货币正则兜底（price-parser 解析命中串，过滤 <100 与价格区间文案）
    返回 (price_str, method) 或 (None, None)。"""
    from collections import Counter
    from price_parser import Price

    # ① JSON-LD 结构化数据
    ld = _ld_prices(body)
    if ld:
        return _fmt_price(ld[0][0]), "json-ld"

    # ② 通用内嵌 price 字段
    m = re.search(r'"price"\s*:\s*"?([0-9]+(?:\.[0-9]{1,2})?)', body)
    if m:
        p = Price.fromstring(m.group(1))
        if p and p.amount is not None and p.amount >= 100:
            return _fmt_price(p.amount), "inline-json"

    # ③ 高频货币正则兜底
    def pv(h):
        p = Price.fromstring(h)
        return float(p.amount) if p and p.amount is not None else 0
    # 排除价格区间导航文案（实测 rngwine "$500以下" 来自菜单「95分精選·$500以下」）
    hits = []
    for m in MONEY.finditer(body):
        v = m.group(0)
        if pv(v) < 100:
            continue
        tail = body[m.end():m.end() + 10].lower()
        if "以下" in tail or "under" in tail or "起" in tail:
            continue
        hits.append(v)
    if hits:
        # 2026-12-24：兜底分支原来直接返回原始串（"HK$15,920.00"），与 json-ld
        # 分支的 _fmt_price 输出不一致。三条分支统一格式化。
        return _fmt_price(Counter(hits).most_common(1)[0][0]), "regex"
    return None, None

# 特定站点的价格口径提示（2026-12-12 人工点开 url 确认）
SITE_NOTE = {
    "solera.com.hk": "blog 文章报价；实测为 Krug GC 174ème 礼盒价（文中 173 售 1375 / 174 售 1460 / 174 带礼盒 1550）",
    "eastpowerhk.com": "页面 title 仅公司名，具体年份需人工确认",
}

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36"


def stealth(url, timeout=90000, wait=2500, solve=True, fast=False):
    """统一隐身抓取。fast=True 用于 C 类商品页：拦图片/CSS/广告 + 不等 network_idle
    （实测 millesima 单页 150s→32s，快 4.7 倍；DOM 结构不受影响）"""
    from scrapling.fetchers import StealthyFetcher
    # 注意：Scrapling 参数名是 useragent（非 user_agent），传错会被静默忽略
    kw = dict(headless=True, timeout=timeout, wait=wait, useragent=UA)
    if fast:
        kw.update(disable_resources=True, block_ads=True)
    else:
        kw["network_idle"] = True
    if solve:
        kw["solve_cloudflare"] = True
    return StealthyFetcher.fetch(url, **kw)


def json_body(resp):
    b = resp.body
    if isinstance(b, bytes):
        b = b.decode("utf8", "ignore")
    return json.loads(b)


def collect_a(day):
    """A 类 Shopify：products.json → 命中香槟款（available 过滤 + KW）"""
    out, gaps = [], []
    for site, url in SHOPIFY:
        t = time.time()
        try:
            data = json_body(stealth(url))
            products = data.get("products", [])
            hits = []
            for p in products:
                title = p.get("title", "")
                if not KW.search(title) or NOT_CHAMPAGNE.search(title) or CASE_RE.search(title):
                    continue        # 2026-12-18：整箱仍排除；单瓶大规格放行，容量见 size 字段
                variants = p.get("variants") or []
                avail = [v for v in variants if v.get("available")]
                if not avail:
                    continue  # Sold 不入库
                handle = p.get("handle", "")
                hits.append({
                    "site": site, "title": title,
                    "price": _fmt_price(avail[0].get("price")),
                    "size": parse_size(title),
                    "url": f"https://{site}/products/{handle}",
                    "available": True, "sourceType": "product",
                    "date": day,
                    "note": "products.json 一手零售；整箱/大瓶见标题，按单瓶入库前复核口径",
                })
            out.extend(hits)
            print(f"  [A] {site}: {len(products)} 产品 → 命中 {len(hits)} ({time.time()-t:.0f}s)", flush=True)
        except Exception as e:
            gaps.append({"channel": site, "tier": "A", "reason": str(e)[:120]})
            print(f"  [A] {site}: FAIL {str(e)[:80]}", flush=True)
        time.sleep(2)  # 防限流
    return out, gaps


def _parse_vgc(cards, day):
    """VGC 卡片解析（纯 CPU，供并发 worker 调用）"""
    hits, seen = [], set()
    for c in cards:
        links = c.css('a[href^="/wines/"]')
        if not links:
            continue
        href = links[0].attrib.get("href", "")
        if href in seen:
            continue
        seen.add(href)
        slug = href.split("/wines/")[-1]
        if not KW.search(slug):
            continue
        pe = c.css("[class*=price]")
        price_txt = " ".join((pe[0].text or "").split()) if pe else ""
        if not price_txt:
            continue
        note = "VGC 目录页非直达商品页；老年份/OWC 口径待核，不按一手单瓶入库"
        if re.search(r"owc|magnum|198\d|199\d", slug, re.I):
            note += "；疑似整箱/老年份，标待核"
        clean_slug = re.sub(r"^\d+-", "", slug)
        hits.append({
            "site": "vintagegrandcru.com", "title": clean_slug.replace("-", " "),
            "price": price_txt, "url": "https://www.vintagegrandcru.com" + href,
            "available": True, "sourceType": "channel", "date": day, "note": note,
        })
    return hits


def collect_b(day, concurrency=6):
    """B 类 VGC 6 页。
    2026-12-13：并发 3→6。实测 page 4-6 单页 70-76s（page 1-3 只要 30-37s），
    3 并发要分 2 批跑约 330s；6 并发一批跑完约 80s。6 页内容不重复（page 5-6 是 Salon 老年份），不能砍。"""
    """B 类 VGC：并发 3 抓 6 页（实测串行 3.5 分钟 → 93 秒，卡片数与串行一致）"""
    import asyncio
    from scrapling.fetchers import AsyncStealthySession

    async def worker(session, url, page_no):
        t0 = time.time()
        try:
            r = await session.fetch(url, timeout=90000)
            cards = r.css(".product-row, .tabular-card")
            return page_no, _parse_vgc(cards, day), len(cards), time.time() - t0, None
        except Exception as e:
            return page_no, [], 0, time.time() - t0, str(e)[:110]

    async def run():
        async with AsyncStealthySession(headless=True, max_pages=concurrency, solve_cloudflare=True,
                                        disable_resources=True, block_ads=True, useragent=UA) as s:
            return await asyncio.gather(*(worker(s, u, i) for i, u in enumerate(VGC_PAGES, 1)))

    out, gaps = [], []
    for page_no, hits, ncards, secs, err in asyncio.run(run()):
        if err:
            gaps.append({"channel": f"VGC page {page_no}", "tier": "B", "reason": err})
            print(f"  [B] page {page_no}: FAIL {err[:60]} ({secs:.0f}s)", flush=True)
        else:
            out.extend(hits)
            print(f"  [B] page {page_no}: {ncards} 卡 → 命中 {len(hits)} ({secs:.0f}s)", flush=True)
    return out, gaps


def load_c_urls(max_urls):
    """从 data.js 提取 C 类商品页 url（白名单域名，去重，限量）"""
    import subprocess
    # data.js 是 `const D=[...]`，用 node vm 抽出纯 JSON
    js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
          "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
          "console.log(JSON.stringify(c.__D.map(x=>({id:x.id,cn:(x.cn||{}).url,hk:(x.hk||{}).url,mo:(x.mo||{}).url}))));")
    raw = subprocess.run(["node", "-e", js, DATA_JS], capture_output=True, text=True, timeout=30).stdout
    items = json.loads(raw)
    urls, seen = [], set()
    for it in items:
        for k in ("hk", "cn", "mo"):  # 优先 HK（一手零售主力）
            u = it.get(k) or ""
            if not u or u in seen:
                continue
            host = ""
            try:
                host = re.sub(r"^www\.", "", re.sub(r"^https?://", "", u).split("/")[0])
            except Exception:
                continue
            if any(host == d or host.endswith("." + d) for d in C_DOMAINS):
                if host in C_SHOPIFY or host in C_WOO:
                    break   # 2026-12-18 修：Shopify/Woo 站已由 products.json / REST 支采集，
                            # 不该占通用支名额（原来 24 个名额里 14 个被 lyndhurst/burgundy 白占，
                            # millesima 的 URL 被 [:max_urls] 截掉，映射回写报“当天未采到该条目”）
                seen.add(u)
                urls.append({"id": it["id"], "url": u, "host": host, "slot": k})
                break  # 每条卡只取一个 C 类 url（优先 HK）
    return urls[:max_urls]


def fetch_json(url, timeout=30):
    """Shopify products.json 是公开 JSON API，不需要浏览器。
       2026-12-15：scrapling 0.5.4 的 playwright_blocker 依赖在本机装不上（包名已不可用），
       scrapling 整个不可 import；curl_cffi（已装）带 chrome 指纹直连实测 HTTP 200。
       策略：curl_cffi 优先，失败再回落到 stealth（环境恢复后自动用上）。"""
    try:
        from curl_cffi import requests as _r
        r = _r.get(url, impersonate="chrome", timeout=timeout)
        if r.status_code == 200:
            return r.status_code, json.loads(r.content.decode("utf-8", "ignore")), "curl_cffi"
        err = f"HTTP {r.status_code}"
    except Exception as e:
        err = str(e)[:100]
    try:
        r = stealth(url, timeout=60000, wait=800, fast=True)
        if r.status == 200:
            return r.status, json_body(r), "stealth"
        return r.status, None, f"stealth HTTP {r.status}"
    except Exception as e2:
        return 0, None, f"curl_cffi({err}) + stealth({str(e2)[:60]})"


def collect_c_shopify(day):
    """C 类里的 Shopify 站：products.json 翻页拿全（单页上限 250）
       2026-12-14：原来只拉第 1 页。实测 burgundycave 全站 120 个香槟，第 2 页有 50 个被漏掉，
       导致商品池偏小、可映射卡偏少。改为逐页拉直到返回数 < limit（最多 MAX_PAGE 页）。"""
    out, gaps = [], []
    MAX_PAGE = 5
    for host in C_SHOPIFY:
        t = time.time()
        prods, page, err = [], 1, None
        while page <= MAX_PAGE:
            url = f"https://{host}/products.json?limit=250&page={page}"
            try:
                code, body, via = fetch_json(url)
                if code != 200 or not body:
                    err = f"products.json p{page} {code} via {via}"
                    break
                batch = body.get("products", [])
                prods.extend(batch)
                if len(batch) < 250:
                    break
                page += 1
            except Exception as e:
                err = str(e)[:120]
                break
        if not prods:
            gaps.append({"channel": host, "tier": "C", "url": f"https://{host}/products.json", "reason": err or "no products"})
            print(f"  [C-S] {host}: FAIL {str(err)[:60]}", flush=True)
            continue
        hits = 0
        for p in prods:
            title = p.get("title", "")
            if not KW.search(title) or NOT_CHAMPAGNE.search(title) or CASE_RE.search(title):
                continue        # 2026-12-18：整箱排除，单瓶大规格放行
            avail = [v for v in (p.get("variants") or []) if v.get("available")]
            if not avail:
                continue
            out.append({"site": host, "title": title, "price": _fmt_price(avail[0].get("price")),
                        "size": parse_size(title),
                        "url": f"https://{host}/products/{p.get('handle','')}",
                        "available": True, "sourceType": "product", "date": day,
                        "note": "C类Shopify站 products.json 一手零售；整箱/大瓶见标题"})
            hits += 1
        print(f"  [C-S] {host}: {len(prods)} 产品/{page} 页 → 命中 {hits} ({time.time()-t:.0f}s)", flush=True)
        if err:
            gaps.append({"channel": host, "tier": "C", "url": f"https://{host}/products.json", "reason": err})
    return out, gaps

C_WOO = ["msquarewine.com", "winebuff.com.hk"]
# 礼盒装：放行并标注（2026-12-16 用户要求）。整箱 6/12 瓶仍排除（规格不同，不能当单瓶价）
GIFT_RE = re.compile(r"gift\s*(set|box)|greenbox|禮盒|礼盒", re.I)
# CASE_RE 定义在文件顶部（第 47 行），此处不再重复定义，否则会把宽版本覆盖回窄版本

def collect_c_woo(day):
    """C 类里的 WooCommerce 站：/wp-json/wc/store/products 分页拿全（JSON，含 name/prices/permalink/stock）
       2026-12-16 新增：msquarewine.com（香港香槟 106 款）。
       实测它多数低价是断货前标价（Charles Heidsieck / Bollinger LGA / DP 2017 全售罄），
       所以只采 is_in_stock=True 的，避免把售罄价当有效价。"""
    out, gaps = [], []
    MAX_PAGE = 5
    for host in C_WOO:
        t = time.time()
        prods, page, err = [], 1, None
        while page <= MAX_PAGE:
            url = f"https://{host}/wp-json/wc/store/products?per_page=100&page={page}"
            try:
                code, body, via = fetch_json(url)
                if code != 200 or not isinstance(body, list):
                    err = f"wc/store p{page} {code} via {via}"
                    break
                prods.extend(body)
                if len(body) < 100:
                    break
                page += 1
            except Exception as e:
                err = str(e)[:120]
                break
        if not prods:
            gaps.append({"channel": host, "tier": "C", "url": f"https://{host}/wp-json/wc/store/products", "reason": err or "no products"})
            print(f"  [C-W] {host}: FAIL {str(err)[:60]}", flush=True)
            continue
        hits = 0
        seen = set()
        for p in prods:
            title = p.get("name", "")
            if not KW.search(title):
                continue
            if CASE_RE.search(title):               # 整箱 6/12 瓶仍排除
                continue
            is_gift = bool(GIFT_RE.search(title))
            if not is_gift and NOT_CHAMPAGNE.search(title):
                continue
            if not p.get("is_in_stock", False):      # 售罄不采
                continue
            if title in seen:                        # 2026-12-17：同款多规格去重（winebuff 的 Ulysse Collin / Pajon Selosse 各 2 条）
                continue
            seen.add(title)
            pr = (p.get("prices") or {}).get("price")
            if not pr:
                continue
            # 2026-12-17：currency_minor_unit 各站不同（msquare=2 → /100，winebuff=0 → /1）
            minor = (p.get("prices") or {}).get("currency_minor_unit", 2)
            try:
                price_val = int(pr) / (10 ** int(minor))
            except (TypeError, ValueError):
                continue
            out.append({"site": host, "title": html.unescape(title), "price": _fmt_price(price_val),
                        "size": parse_size(html.unescape(title)),
                        "url": p.get("permalink", ""),
                        "available": True, "sourceType": "product", "date": day,
                        "isGift": is_gift,
                        "note": ("C类WooCommerce站 REST 一手零售；礼盒装（非单瓶，不参与主价）" if is_gift
                                 else "C类WooCommerce站 REST 一手零售（仅采有货）；容量见 size 字段（非 750ml 不入主价）")})
            hits += 1
        print(f"  [C-W] {host}: {len(prods)} 产品/{page} 页 → 有货命中 {hits} ({time.time()-t:.0f}s)", flush=True)
        if err:
            gaps.append({"channel": host, "tier": "C", "url": f"https://{host}/wp-json/wc/store/products", "reason": err})
    return out, gaps

def collect_c_generic(day, urls, concurrency=4):
    """C 类非 Shopify 站：逐页 fast 模式 + 并发（AsyncStealthySession）"""
    import asyncio
    from scrapling.fetchers import AsyncStealthySession
    if not urls:
        return [], []

    async def worker(session, item):
        try:
            r = await session.fetch(item["url"], timeout=60000)
            if r.status != 200:
                return None, {"channel": item["host"], "tier": "C", "url": item["url"],
                              "reason": f"HTTP {r.status}（价不作数）"}
            body = r.body.decode("utf8", "ignore") if isinstance(r.body, bytes) else r.body
            ok, why = verify_title(item["id"], body)   # 防 url 失效跳到别的商品
            if not ok:
                return None, {"channel": item["host"], "tier": "C", "url": item["url"], "reason": why}
            price, method = extract_price(body)
            if not price:
                return None, {"channel": item["host"], "tier": "C", "url": item["url"],
                              "reason": "页面无可靠价格"}
            extra = ("；" + SITE_NOTE[item["host"]]) if item["host"] in SITE_NOTE else ""
            return ({"site": item["host"], "title": extract_title(body, item["id"]), "price": price,
                     "size": 750,   # 该支 URL 来自卡的主价链接，口径固定 750ml 单瓶
                     "url": item["url"], "available": True, "sourceType": "product", "date": day,
                     "note": f"C类商品页价格({method})；{why}；多为HKD，下单前复核币种/口径{extra}"}, None)
        except Exception as e:
            return None, {"channel": item["host"], "tier": "C", "url": item["url"], "reason": str(e)[:110]}

    async def run():
        async with AsyncStealthySession(headless=True, max_pages=concurrency, solve_cloudflare=True,
                                        disable_resources=True, block_ads=True, useragent=UA) as s:
            return await asyncio.gather(*(worker(s, it) for it in urls))

    out, gaps = [], []
    for rec, gap in asyncio.run(run()):
        if rec:
            out.append(rec); print(f"  [C] {rec['site']}: {rec['price']} ✓", flush=True)
        if gap:
            gaps.append(gap); print(f"  [C] {gap['channel']}: ✗ {gap['reason'][:50]}", flush=True)
    return out, gaps


def collect_c(day, max_urls, force=False, include_slow=False):
    """C 类总入口：Shopify 支（products.json 秒采）+ WooCommerce 支（REST JSON）+ 通用支（并发逐页）+ 慢站串行（仅 all 档）"""
    out, gaps = collect_c_shopify(day)
    o3, g3 = collect_c_woo(day)
    all_urls = [u for u in load_c_urls(max_urls) if u["host"] not in C_SHOPIFY]
    skipped = [u for u in all_urls if u["host"] in C_SKIP and not force]
    live = [u for u in all_urls if u["host"] not in C_SKIP or force]
    # 2026-12-24：跳过的仍记入 gaps（留档可追溯），但打 kind 标记 ——
    # daily.py 据此分成「真缺口」和「已跳过」，避免 price.com.hk 每天占 9 条假缺口
    for u in skipped:
        gaps.append({"channel": u["host"], "tier": "C", "url": u["url"], "kind": "skip",
                     "reason": "默认跳过（站点级限制）：" + C_SKIP[u["host"]]})
    # 慢站：实测 rngwine 两页要 317s（占全流程 88%），每日快档不跑，仅 all 档串行补
    slow = [u for u in live if u["host"] in C_SLOW] if include_slow else []
    if not include_slow:
        for u in [x for x in live if x["host"] in C_SLOW]:
            gaps.append({"channel": u["host"], "tier": "C", "url": u["url"], "kind": "slow",
                         "reason": "慢站（单页 50-265s），每日快档跳过；用 --tier all 或 --force-c 补采"})
    fast = [u for u in live if u["host"] not in C_SLOW]
    print(f"  [C] 并发支 {len(fast)} 页（跳过 {len(skipped)} 个不可采）｜慢站串行 {len(slow)} 页", flush=True)
    o2, g2 = collect_c_generic(day, fast)
    for u in slow:
        t0 = time.time()
        try:
            r = stealth(u["url"], timeout=120000, wait=1000, fast=True)
            if r.status != 200:
                gaps.append({"channel": u["host"], "tier": "C", "url": u["url"], "reason": f"HTTP {r.status}"})
                continue
            body = r.body.decode("utf8", "ignore") if isinstance(r.body, bytes) else r.body
            ok, why = verify_title(u["id"], body)
            if not ok:
                gaps.append({"channel": u["host"], "tier": "C", "url": u["url"], "reason": why})
                continue
            price, method = extract_price(body)
            if not price:
                gaps.append({"channel": u["host"], "tier": "C", "url": u["url"], "reason": "页面无可靠价格"})
                continue
            extra = ("；" + SITE_NOTE[u["host"]]) if u["host"] in SITE_NOTE else ""
            o2.append({"site": u["host"], "title": extract_title(body, u["id"]), "price": price, "url": u["url"],
                       "available": True, "sourceType": "product", "date": day,
                       "note": f"C类商品页价格({method})；{why}；慢站串行；下单前复核币种/口径{extra}"})
            print(f"  [C慢] {u['host']}: {price} ({time.time()-t0:.0f}s)", flush=True)
        except Exception as e:
            gaps.append({"channel": u["host"], "tier": "C", "url": u["url"], "reason": str(e)[:110]})
            print(f"  [C慢] {u['host']}: FAIL {str(e)[:60]}", flush=True)
    return out + o2 + o3, gaps + g2 + g3


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tier", default="A", choices=["A", "B", "C", "all", "ac"],
                    help="采集类别：ac=A+C 并行（每日主价快档，跳过 B 类渠道参考价）")
    ap.add_argument("--date", default=TODAY, help="查询日期 YYYY-MM-DD（默认今天）")
    ap.add_argument("--out", default=None, help="输出 JSON 路径")
    ap.add_argument("--max-urls", type=int, default=12, help="C 类最多采几个商品页（默认12）")
    ap.add_argument("--force-c", action="store_true", help="C 类强制采已知不可采域名（price.com.hk 等，会慢很多）")
    args = ap.parse_args()
    day = args.date

    print(f"香槟采集 Scrapling 版 · {day} · tier={args.tier}", flush=True)
    from scrapling.fetchers import Fetcher, StealthyFetcher  # 环境自检
    print("  scrapling import OK", flush=True)

    products, gaps = [], []
    if args.tier in ("all", "ac"):
        # 并行（不同域名无冲突，总时长 = max 而非 sum）；ac 档跳过 B 类渠道参考价
        from concurrent.futures import ThreadPoolExecutor
        t0 = time.time()
        with ThreadPoolExecutor(max_workers=3) as ex:
            fa = ex.submit(collect_a, day)
            fc = ex.submit(collect_c, day, args.max_urls, args.force_c, args.tier == "all")
            fb = ex.submit(collect_b, day) if args.tier == "all" else None
            a, ga = fa.result(); c, gc = fc.result()
            b, gb = fb.result() if fb else ([], [])
        products += a + b + c; gaps += ga + gb + gc
        tag = f"A{len(a)}+B{len(b)}+C{len(c)}" if args.tier == "all" else f"A{len(a)}+C{len(c)}（跳过B）"
        print(f"  [并行] {tag} 条，总耗时 {time.time()-t0:.0f}s", flush=True)
    else:
        if args.tier == "A":
            a, g = collect_a(day); products += a; gaps += g
        elif args.tier == "B":
            b, g = collect_b(day); products += b; gaps += g
        else:
            c, g = collect_c(day, args.max_urls, args.force_c, args.tier == "all"); products += c; gaps += g

    out = args.out or os.path.join(HERE, f"collect_scrapling_{day}_{args.tier}.json")
    payload = {
        "date": day, "source": f"scrapling_{args.tier}",
        "count": len(products), "gaps": gaps, "products": products,
        "disclaimer": "公开一手零售价快照；整箱/老年份标待核；价格与库存以平台页为准",
    }
    with open(out, "w", encoding="utf8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"\n完成：{len(products)} 条 → {out}（缺口 {len(gaps)}）", flush=True)


if __name__ == "__main__":
    main()
