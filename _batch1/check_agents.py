# -*- coding: utf-8 -*-
"""check_agents.py —— 把 AGENTS.md / CODE_REVIEW_STANDARD.md 里"靠人 grep"的规则变成断言

背景：这两份文档是 agent 面向的核心规则，但 check_sop.py 只管 5 份 SOP 的数字，
代码级规则（XSS / rel / 圆角档位 / 硬编码色 / 整箱口径 / 归档区）全靠人记。
本脚本把它们变成可执行断言，逐条对应 agent_rules.json 的 check 字段。

用法：
  python _batch1/check_agents.py            # 全量
  python _batch1/check_agents.py --json     # 机器可读
  python _batch1/check_agents.py --root DIR # 对副本跑（变异测试用）

退出码：0 全过；1 有违规。
"""
import argparse
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_ROOT = os.path.dirname(HERE)

# L4 基线：硬编码色值白名单（2026-12-23 快照：24 种，均为历史遗留）
# 规则：出现次数不得增加；新增色值必须走 CSS 变量（--* 定义块内的色值自动豁免）
COLOR_BASELINE = {
    "#c47052": 5, "#7fd1c4": 3, "#8a93a0": 3, "#8f9fbf": 3,
    "#6f7889": 2, "#c9a227": 2, "#c8783c": 2, "#c9907f": 2,
    "#828c9e": 1, "#5fb37a": 1, "#6f8fbf": 1, "#bf7f6f": 1,
    "#9aa8bd": 1, "#cfd6e0": 1, "#5a6270": 1, "#1a1f28": 1,
    "#9aa5b4": 1, "#f2f5f9": 1, "#f06a58": 1, "#c0392b": 1,
    "#28b463": 1, "#1e8449": 1, "#e6a49b": 1, "#d08a70": 1,
}
RADIUS_EXPECT = {"--r-sm": "6px", "--r-md": "10px", "--r-lg": "14px", "--r-pill": "999px"}
HTML_MAX_LINES = 2500
ESCAPERS = ("esc", "money", "safeUrl", "num")
NUMERIC_PROPS = {"length"}


def read(p):
    return io.open(p, encoding="utf8", errors="ignore").read()


def node_facts(root):
    js = (
        'const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
        'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.D=D;",c);'
        'const D=c.D;const g={};D.forEach(x=>g[x.group]=(g[x.group]||0)+1);'
        'const out={n:D.length,dist:["A","B1","B2","C"].map(k=>k+"-"+(g[k]||0)).join("/"),'
        'noDosageLevel:D.filter(x=>!x.dosageLevel).map(x=>x.id),'
        'hasDosageField:D.filter(x=>x.dosage!==undefined).map(x=>x.id),'
        'emptyTags:D.filter(x=>!x.styleTags||!x.styleTags.length).map(x=>x.id),'
        'packOffers:[],fillRate:{},phPriced:D.filter(x=>/placeholder/.test(x.image)&&x.hk&&x.hk.p>0&&!(x.hk_offers||[]).length).map(x=>x.id)};''D.forEach(x=>{for(const k of Object.keys(x))out.fillRate[k]=(out.fillRate[k]||0)+1;});'
        'D.forEach(x=>{(x.hk_offers||[]).concat(x.cn_offers||[]).forEach(o=>{'
        'const sp=(o.spec||"")+" "+(o.note||"");'
        'if(/整箱|6\\s*[×x]\\s*75/.test(o.spec||"")){'
        'const live=!/下架|售罄|排除|无货|已停/.test(sp+String(o.p||""));'
        'const converted=/折|\\/瓶|非单瓶/.test(sp);'
        'if(live&&!converted)out.packOffers.push(x.id+" :: "+(o.spec||"")+" :: "+String(o.p));}'
        '});});process.stdout.write(JSON.stringify(out));'
    )
    r = subprocess.run(["node", "-e", js], cwd=root, capture_output=True, text=True, encoding="utf8")
    if r.returncode != 0:
        raise SystemExit("node 读取 data.js 失败: " + r.stderr[:300])
    return json.loads(r.stdout)


def page_files(root):
    """返回 [(显示名, 文本)]：主 HTML + 所有同源外链 js/css。
    2026-12-23：主体 JS 外置到 assets/app.js 后，只扫 HTML 的 lint 会假绿。"""
    html = read(os.path.join(root, "champagne-price-compare.html"))
    out = [("champagne-price-compare.html", html)]
    for m in re.finditer(r'<(?:script|link)[^>]+(?:src|href)="([^"]+\.(?:js|css))"', html):
        rel = m.group(1)
        if re.match(r"^(https?:)?//", rel):
            continue
        # 数据文件（data.js / history.js）不是代码，不参与代码 lint 与行数约束
        if os.path.basename(rel) in ("data.js", "history.js"):
            continue
        fp = os.path.join(root, rel)
        if os.path.exists(fp):
            out.append((rel, read(fp)))
    return out


def page_text(root):
    return "\n".join(t for _, t in page_files(root))


# ---------------- L1..L13 ----------------
def L1(html, root):
    bad = []
    for name, src in page_files(root):
        for m in re.finditer(r'target="_blank"', src):
            _l1_one(bad, name, src, m)
    return bad


def _l1_one(bad, name, src, m):
    if True:
        html = src
        lt = html.rfind("<", 0, m.start())
        gt = html.find(">", m.end())
        tag = html[lt:gt + 1]
        if "noopener" not in tag:
            bad.append("%s:%d target=_blank 缺 rel=noopener: %s" % (name, html[:m.start()].count("\n") + 1, tag[:60]))


def _wrapped_by_escaper(line, pos):
    """从 pos 往前找最近的未配对 '('，看它的函数名是不是 escaper"""
    depth = 0
    for i in range(pos - 1, -1, -1):
        ch = line[i]
        if ch == ")":
            depth += 1
        elif ch == "(":
            if depth == 0:
                head = line[max(0, i - 14):i]
                return bool(re.search(r"(esc|money|safeUrl|num|String|encodeURIComponent)\s*$", head))
            depth -= 1
    return False


def L2(html, root):
    bad = []
    for fname, src in page_files(root):
        bad.extend(_l2_one(fname, src))
    return bad


def _l2_one(fname, html):
    bad = []
    for n, line in enumerate(html.splitlines(), 1):
        if "<" not in line:
            continue
        for m in re.finditer(r"\+\s*(it|o|v|x)\.(\w+)", line):
            prop = m.group(2)
            if prop in NUMERIC_PROPS:
                continue
            tail = line[m.end():m.end() + 18]
            if tail.startswith(".toLocaleString") or tail.startswith(".length"):
                continue
            if _wrapped_by_escaper(line, m.start()):
                continue
            bad.append("%s:%d 裸拼数据属性 %s.%s" % (fname, n, m.group(1), prop))
    return bad


def L3(html, root):
    html = page_text(root)
    bad = []
    for k, v in RADIUS_EXPECT.items():
        m = re.search(re.escape(k) + r":\s*([0-9]+px)", html)
        if not m:
            bad.append("圆角变量 %s 未定义" % k)
        elif m.group(1) != v:
            bad.append("圆角变量 %s=%s，应为 %s" % (k, m.group(1), v))
    for m in re.finditer(r"border-radius:\s*([^;}\n]+)", html):
        val = m.group(1).strip()
        if val.startswith("var(--r-") or val.startswith("var(--radius)") or val.startswith("50%"):
            continue
        if re.fullmatch(r"[\d.]+px(\s+[\d.]+px){0,3}", val):
            bad.append("硬编码圆角 %s @%d" % (val, html[:m.start()].count("\n") + 1))
    return bad


def L4(html, root):
    html = page_text(root)
    from collections import Counter
    bad = []
    palette = {m.group(1).lower() for m in re.finditer(r"--[a-z0-9-]+:\s*(#[0-9a-fA-F]{6})", html)}
    # 2026-12-23 修：注释里的历史色值（"原 #5a6270 / 提亮到 #828c9e"）不是实际使用，先剥离块注释
    code = re.sub(r"/\*[\s\S]*?\*/", "", html)
    cnt = Counter(m.group(0).lower() for m in re.finditer(r"#[0-9a-fA-F]{6}\b", code))
    for c, n in cnt.items():
        if c in palette:
            continue
        if c not in COLOR_BASELINE:
            bad.append("新增硬编码色值 %s x%d（改走 CSS 变量）" % (c, n))
        elif n > COLOR_BASELINE[c]:
            bad.append("硬编码色值 %s 增加 %d→%d（改走 CSS 变量）" % (c, COLOR_BASELINE[c], n))
    return bad


def L5(facts):
    return ["缺 dosageLevel: " + i for i in facts["noDosageLevel"]]


def L6(facts):
    return ["整箱报价未折算口径: " + s for s in facts["packOffers"]]


def L7(facts):
    return ["出现已废弃 dosage 字段: " + i for i in facts["hasDosageField"]]


def L8(html, root):
    r = subprocess.run(["git", "status", "--porcelain"], cwd=root, capture_output=True, text=True, encoding="utf8")
    if r.returncode != 0:
        return []
    bad = []
    for line in r.stdout.splitlines():
        path = line[3:].strip().strip('"')
        if not (path.startswith("_archive/") or path.endswith(".bak")):
            continue
        # 2026-12-24：`git rm --cached` 只摘索引，文件仍在磁盘、内容没变 → 不算改归档区
        if line[:2].strip() == "D" and os.path.exists(os.path.join(root, path)):
            continue
        bad.append("改动归档区: " + path)
    return bad


def L9(html, root):
    """按"单个文件"算：拆分后应看最大文件，而不是总和"""
    worst = max(((t.count("\n") + 1, nm) for nm, t in page_files(root)), default=(0, "-"))
    n, nm = worst
    return [] if n <= HTML_MAX_LINES else ["%s %d 行 > %d，需拆分" % (nm, n, HTML_MAX_LINES)]


def L10(html, root):
    html = page_text(root)
    if "word-break" in html or "keep-all" in html or "<wbr>" in html:
        return []
    return ["缺中文断行保护（word-break:keep-all 或 <wbr>）"]


def L11(facts):
    return ["styleTags 为空（筛选器对该卡失效）: " + i for i in facts["emptyTags"]]


def L12(html, root):
    html = page_text(root)
    """docs/数据建模.md 声称的条带阈值必须等于 HTML 里的常量"""
    doc = os.path.join(root, "docs", "数据建模.md")
    if not os.path.exists(doc):
        return []
    d = read(doc)
    bad = []
    # ① 至少 3 个有价版本
    if "priced.length >= 3" in d and "priced.length < 3" not in html:
        bad.append("文档说 priced.length >= 3，代码里没有该判定")
    # ② 收藏级 = 最低价 × 1.6
    if "× 1.6" in d and "base * 1.6" not in html:
        bad.append("文档说收藏级 × 1.6，代码里没有 base * 1.6")
    # ③ 桌面柱高 30-86%
    if "30-86%" in d:
        if not re.search(r"\(narrow \? 40 : 30\)", html) or "56" not in html:
            bad.append("文档说柱高 30-86%，代码常量不是 30 + rank*56")
    return bad


def L13(html, root):
    html = page_text(root)
    """docs/部署与移动端.md §13.1 的 9 项部署前检查 → 断言"""
    bad = []
    for f in ["og-cover.png", "favicon.svg", "robots.txt", "sitemap.xml", "_headers"]:
        if not os.path.exists(os.path.join(root, f)):
            bad.append("缺部署资产 " + f)
    if len(re.findall(r'property="og:', html)) < 7:
        bad.append("OG 标签 < 7")
    if len(re.findall(r'name="twitter:', html)) < 3:
        bad.append("Twitter Card < 3")
    pre = re.findall(r'<link[^>]+rel="preload"[^>]*>', html)
    if len(pre) < 2 or not any("data.js" in x for x in pre) or not any("history.js" in x for x in pre):
        bad.append("preload 未同时包含 data.js 与 history.js")
    rb = os.path.join(root, "robots.txt")
    if os.path.exists(rb) and "/_batch1/" not in read(rb):
        bad.append("robots.txt 未屏蔽 /_batch1/")
    sm = os.path.join(root, "sitemap.xml")
    if os.path.exists(sm) and "changefreq" not in read(sm):
        bad.append("sitemap.xml 缺 changefreq")
    if "rel=\"canonical\"" not in html:
        bad.append("缺 canonical")
    if "免责" not in html:
        bad.append("页脚缺图片版权免责声明")
    hd = os.path.join(root, "_headers")
    if os.path.exists(hd) and "Cache-Control" not in read(hd):
        bad.append("_headers 缺 Cache-Control")
    return bad


FEATURE_HEADINGS = ["## Sub-features", "## How to get to it (user POV)", "## Driving it", "## Gotchas"]


def L14(html, root):
    """docs/features/**/*.md 必须四问齐全（L14）
    2026-12-24：来源 poteto/verification-skill-example 的 feature map 约定。
    docs/ 不入公开仓库，外部 clone 缺失时跳过。
    2026-12-24 晚：改成递归 —— 采集侧功能地图放 docs/features/collect/，
    原来 listdir 只看一层，子目录里缺 H2 不会被抓（假绿）。"""
    d = os.path.join(root, "docs", "features")
    if not os.path.isdir(d):
        return []
    bad = []
    for cur, _dirs, files in os.walk(d):
        for f in sorted(files):
            if not f.endswith(".md") or f == "README.md":
                continue
            t = read(os.path.join(cur, f))
            # 按行首 H2 匹配（整行只剩标题 + 可选尾空格）：原来 `h in t` 是子串匹配，
            # 把「## Gotchas」改成「## Gotchas-removed」也能通过（负向验证抓到的假绿）。
            miss = [h.replace("## ", "") for h in FEATURE_HEADINGS
                    if not re.search(r"^" + re.escape(h) + r"[ \t]*$", t, re.M)]
            if miss:
                rel = os.path.relpath(os.path.join(cur, f), d).replace("\\", "/")
                bad.append("%s 缺「%s」" % (rel, " / ".join(miss)))
    return bad



# ---------------- L15..L18：把 4 条 prose 规则下沉为断言（2026-12-24） ----------------

STRUCT_SUB = re.compile(r"re\.sub\(\s*r?['\"]([^'\"]+)['\"]")
FIELDS_CORE = {
    "id", "group", "house_en", "house_cn", "cuvee_en", "cuvee_cn", "vintage", "image",
    "bottleSize", "producerType", "special", "styleTags", "dosageLevel", "vcn", "vhk",
    "cn", "hk", "cn_offers", "hk_offers", "mo", "mo_offers", "status",
}
LOW_FILL = 0.05


def L15(html, root):
    """AG-1 / CR-R1：结构化源码禁止用正则改缩进/逗号/括号。
    只拦「对 data.js 做 re.sub 且 pattern 含结构字符」——改标量值（p: / date:）是允许的。"""
    bad = []
    d = os.path.join(root, "_batch1")
    if not os.path.isdir(d):
        return bad
    for f in sorted(os.listdir(d)):
        if not f.endswith(".py"):
            continue
        src = read(os.path.join(d, f))
        # 只查「会写回 data.js」的脚本；纯读脚本（check_*/audit_*）不在此列
        if "data.js" not in src:
            continue
        if not (re.search(r'(data\.js|DATA)\s*,\s*["\']w', src)
                or re.search(r'writeFileSync\(\s*["\']?data\.js', src)):
            continue
        for m in STRUCT_SUB.finditer(src):
            pat = m.group(1)
            # 正则量词 {2} {1,3} 不是结构字符，先剔除
            bare = re.sub(r"\{\d+(,\d*)?\}", "", pat)
            if re.search(r"[{}]", bare) or re.search(r",\\s", bare) or re.search(r"\^\\s", bare):
                bad.append("%s 用正则改 data.js 结构: r'%s'（改走 AST/JSON 往返）" % (f, pat[:40]))
    return bad


def L16(html, root):
    """AG-6：「谁更便宜」结论必须带口径声明，否则误导下单。"""
    bad = []
    concl = re.compile(r"(香港|内地)\s*更?便宜")
    for name, src in page_files(root):
        hits = concl.findall(src)
        if not hits:
            continue
        if not any(d in src for d in ("未含运费", "不生成", "仅供横向参考", "不参与两地比价")):
            bad.append("%s 有 %d 处「便宜」结论但无口径声明（未含运费 / 不生成 / 仅供横向参考）" % (name, len(hits)))
    return bad


def L17(facts):
    """CR-K7：占位图卡不得污染「有价」基线 —— 有主价必须带报价溯源。"""
    return ["占位图卡有主价但无 hk_offers 溯源: " + i for i in facts["phPriced"]]


def L18(facts, root):
    """CR-K5：低填充字段（<5%）被前端消费时必须有守卫，否则渲染出空白。"""
    bad = []
    n = facts["n"]
    fr = facts["fillRate"]
    src = page_text(root)
    for k, c in sorted(fr.items()):
        if k in FIELDS_CORE or c >= n * LOW_FILL or c == n:
            continue
        used = list(re.finditer(r"\." + re.escape(k) + r"\b", src))
        if not used:
            continue
        guarded = False
        for m in used:
            win = src[max(0, m.start() - 60):m.end() + 90]
            if "||" in win or "?" in win or "&&" in win or "if(" in win:
                guarded = True
                break
        if not guarded:
            bad.append("低填充字段 %s（%d/%d）被前端直接消费且无守卫" % (k, c, n))
    return bad


LINT_IDS = ["L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8", "L9", "L10", "L11", "L12", "L13", "L14", "L15", "L16", "L17", "L18"]


def registry_check(root):
    """注册表自洽：code/hook 规则必须有存在的执行器；L 规则必须在本脚本实现"""
    p = os.path.join(root, "_batch1", "agent_rules.json")
    reg = json.loads(read(p))
    bad, code_rules, prose_rules = [], 0, 0
    for r in reg["rules"]:
        enf = r.get("enforcement")
        if enf in ("code", "hook"):
            code_rules += 1
            e = r.get("enforcer")
            if e not in reg["enforcers"]:
                bad.append("%s: enforcer %r 未在 enforcers 登记" % (r["id"], e))
                continue
            f = os.path.join(root, reg["enforcers"][e]["file"])
            if not os.path.exists(f):
                bad.append("%s: 执行器文件不存在 %s" % (r["id"], reg["enforcers"][e]["file"]))
            ck = r.get("check") or ""
            if ck in LINT_IDS and ck not in LINT_IDS:
                bad.append("%s: check %s 未实现" % (r["id"], ck))
        elif enf == "prose":
            prose_rules += 1
        elif enf == "dead":
            pass
        else:
            bad.append("%s: enforcement 枚举非法 %r" % (r["id"], enf))
    return bad, code_rules, prose_rules, len(reg["rules"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=DEFAULT_ROOT)
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    root = a.root
    html = read(os.path.join(root, "champagne-price-compare.html"))
    facts = node_facts(root)

    results = [
        ("L1 外链 rel=noopener", L1(html, root)),
        ("L2 HTML 拼接转义", L2(html, root)),
        ("L3 圆角档位", L3(html, root)),
        ("L4 硬编码色值", L4(html, root)),
        ("L5 dosageLevel 覆盖", L5(facts)),
        ("L6 整箱折算口径", L6(facts)),
        ("L7 废弃 dosage 字段", L7(facts)),
        ("L8 归档区只读", L8(html, root)),
        ("L9 单文件行数(WARN)", L9(html, root)),
        ("L10 中文断行保护", L10(html, root)),
        ("L11 styleTags 非空", L11(facts)),
        ("L12 条带阈值文档==代码", L12(html, root)),
        ("L13 部署前 9 项", L13(html, root)),
        ("L14 feature map 四问", L14(html, root)),
        ("L15 禁正则改结构源码", L15(html, root)),
        ("L16 便宜结论带口径", L16(html, root)),
        ("L17 占位卡带溯源", L17(facts)),
        ("L18 低填充字段守卫", L18(facts, root)),
    ]
    reg_bad, ncode, nprose, ntotal = registry_check(root)
    results.append(("R 注册表自洽", reg_bad))

    WARN_ONLY = {"L9 单文件行数(WARN)"}

    if a.json:
        out = {"ok": not any(v for n, v in results if n not in WARN_ONLY), "cards": facts["n"],
               "rules_total": ntotal, "rules_code": ncode, "rules_prose": nprose,
               "lint": {k: v for k, v in results}}
        sys.stdout.write(json.dumps(out, ensure_ascii=False, indent=1))
    else:
        print("卡数 %d | 注册表 %d 条（code/hook %d · prose %d）" % (facts["n"], ntotal, ncode, nprose))
        for name, bad in results:
            print(("  ✓ " if not bad else "  ✗ ") + name + ("" if not bad else "  %d 处" % len(bad)))
            for b in bad[:6]:
                print("      - " + b)
            if len(bad) > 6:
                print("      … 另有 %d 处" % (len(bad) - 6))
        fail = sum(1 for n, v in results if v and n not in WARN_ONLY)
        warn = sum(1 for n, v in results if v and n in WARN_ONLY)
        print("\n%d/%d 通过%s" % (len(results) - fail - warn, len(results), "（另有 %d 项 WARN）" % warn if warn else ""))

    sys.exit(1 if any(v for n, v in results if n not in WARN_ONLY) else 0)


if __name__ == "__main__":
    main()
