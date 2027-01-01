# -*- coding: utf-8 -*-
"""
check_sop.py — SOP 文档一致性自检（根治"文档漂移"）

原理：从实际文件读真值（data.js / map_collect.json / 脚本源码 / 日报），
      比对 SOP 正文里写的数字。不一致就报出来并给出修复建议。

用法：
    python check_sop.py            # 检查全部
    失败 exit 1，可接进 git pre-commit / CI

设计（2026-12-13）：
  - 真值永不在脚本里写死，全部现读 → 数据变了自动能发现
  - SOP 里的历史标注（如"旧数据已作废"）不计入漂移
"""
import io, os, re, sys, json, glob, subprocess, ast, datetime as dt

# 2026-12-14: 从脚本自身位置推导（本文件在 _batch1/ 下，上两级即项目根），
# 不再写死本机绝对路径 —— 换 clone 目录 / 换机器 / Linux CI 都能直接用。
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 2026-12-19 v2.19：SOP 已拆成 5 份，全部纳入自检；
# 原 `每日采集SOP_Scrapling版.md` 只剩指针桩，不再作为真值来源。
SOP_FILES = (
    "README.md",
    "SOP_采集.md",
    "docs/数据建模.md",
    "docs/部署与移动端.md",
    "CHANGELOG.md",
    # 2026-12-23：agent 面向的两份核心规则也纳入数字对账（此前完全不设防）
    "AGENTS.md",
    "CODE_REVIEW_STANDARD.md",
)
# 文档按内部约定不入公开仓库：全部缺失（外部 clone）时只跑数据真值；
# 部分缺失（本地误删）视为漂移并报错，避免静默漏检。
DOCS = []
MISSING_DOCS = []
for _rel in SOP_FILES:
    _path = os.path.join(ROOT, _rel)
    if os.path.exists(_path):
        DOCS.append((_rel, io.open(_path, encoding="utf8", newline="").read().replace("\r\n", "\n")))
    else:
        MISSING_DOCS.append(_rel)
if MISSING_DOCS:
    print("⚠ 以下 SOP 文档未找到: " + ", ".join(MISSING_DOCS))
MAP = os.path.join(ROOT, "_batch1", "map_collect.json")
COLLECT = os.path.join(ROOT, "_batch1", "scrap_collect.py")
VERIFY = os.path.join(ROOT, "_batch1", "verify_dom.py")

sop = "\n".join(text for _, text in DOCS)   # 全局存在性检查用；行级检查遍历 DOCS 以便报出文件名
results = []


def check(name, truth, sop_re, hint):
    """存在性检查：真值至少出现一次"""
    ok = bool(re.search(sop_re, sop))
    results.append((name, ok))
    print(f"{'✓' if ok else '✗'} {name}: 实际={truth} | SOP={'一致' if ok else '不一致 ←'}")
    if not ok:
        print(f"    修复: {hint}")


FIX = "--fix" in sys.argv
FIXES = []   # [(相对路径, 行号, 新行内容)]


def check_all(name, truth, capture_re, hint,
              skip_kw=("作废", "旧数据", "原记录", "历史版本", "历史记录", "历史数据", "历史轨迹"),
              skip_files=("CHANGELOG.md",)):
    """全量检查：SOP 里所有该类数字都必须等于真值（排除标注历史的行）。
    负向测试证明：只查'真值存在'不够，改坏一处仍会通过。

    2026-12-26：skip_kw 原为「历史」，会把「历史只能靠时间累积」这类正常句子
    整行跳过 —— 实测漏掉 map_collect 27 条映射的真漂移。改为只匹配
    「历史版本/记录/数据/轨迹」这类明确的历史标注。
    CHANGELOG.md 是版本史，条目记的是当时的值，不该按当前真值对账（skip_files）。"""
    found, bad = 0, []
    for rel, text_all in DOCS:
        if rel in skip_files:
            continue
        for ln, line in enumerate(text_all.splitlines(), 1):
            orig_line = line
            if any(k in line for k in skip_kw):
                continue
            for mm in re.finditer(capture_re, line):
                found += 1
                val = next((g for g in mm.groups() if g is not None), None)
                if val != truth:
                    bad.append((val, rel, ln))
                    if FIX:
                        seg = mm.group(0)
                        nums = list(re.finditer(r"\d+", seg))
                        if nums:
                            last = nums[-1]
                            seg2 = seg[:last.start()] + str(truth) + seg[last.end():]
                            line = line.replace(seg, seg2, 1)
            if FIX and line != orig_line:
                FIXES.append((rel, ln, line))
    ok = found > 0 and not bad
    results.append((name, ok))
    detail = f"{found}处全对" if ok else f"错{len(bad)}处(行{[f'{x[1]}:{x[2]}' for x in bad][:5]})"
    print(f"{'✓' if ok else '✗'} {name}: 实际={truth} | SOP={detail}")
    if not ok:
        print(f"    修复: {hint}")


def node_eval(code):
    r = subprocess.run(["node", "-e", code], cwd=ROOT,
                       capture_output=True, text=True, encoding="utf8")
    return r.stdout.strip() if r.returncode == 0 else None


# 真值 1：卡数 + 分组（从 data.js 现读，绝不写死）
raw = node_eval(
    'const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
    'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.__D=D;",c);'
    'const g={};c.__D.forEach(x=>g[x.group]=(g[x.group]||0)+1);'
    'process.stdout.write(c.__D.length+"|"+["A","B1","B2","C"].map(k=>k+"-"+(g[k]||0)).join("/"));'
)
n, dist = raw.split("|") if raw and "|" in raw else ("?", "?")
# 2026-12-26：加 `总 N` 变体 —— §8.16 写「（总 107 不变）」而卡数是 117，
# 原正则 `(\d+)\s*卡` 抓不到（实测只多抓这一处，零误报）。
RE_CARD_N = r"(\d+)\s*卡|总\s*(\d+)"
check_all("卡数", n, RE_CARD_N, f"全文卡数改为 {n}")
check("分组分布", dist, re.escape(dist), f"全文分组改为 {dist}")

# 真值 2：映射条数
m = json.load(io.open(MAP, encoding="utf8"))
nmap = str(len(m.get("mapping", {})))
# 2026-12-26：加 `N 条**已确认口径` 分支（§五 L184 那种写法绕过了旧正则）；
# 中间允许 ** 强调标记，所以用 [*\s]{0,4} 而不是 \s*。
RE_MAP_N = r"映射[^。\n|]{0,20}?(\d+)\s*条|(\d+)\s*条映射|(\d+)\s*条[*\s]{0,4}已确认口径"
check_all("映射条数", nmap,
          RE_MAP_N,
          f"SOP 映射数改为 {nmap}")

# 真值 3：校验期望
check_all("_validate 期望", n, r"OK\s+(\d+)\s+items",
          f"把旧 `OK NN items` 改为 `OK {n} items`")

# 真值 4：B 类并发（读源码）
src = io.open(COLLECT, encoding="utf8").read()
mc = re.search(r"def collect_b\([^)]*concurrency\s*=\s*(\d+)", src)
conc = mc.group(1) if mc else "?"
check("B 类并发", conc, rf"并发{re.escape(conc)}|max_pages={re.escape(conc)}",
      f"B 类并发改为 {conc}（连同耗时描述）")

# 真值 5：日报节数（读最新日报）
reports = sorted(glob.glob(os.path.join(ROOT, "每日采集_*.md")), reverse=True)
sections = "?"
if reports:
    rtxt = io.open(reports[0], encoding="utf8").read()
    secs = re.findall(r"^## ([一二三四五六七八九十]+)、", rtxt, re.M)
    sections = "一二三四五六七八九十"[len(secs) - 1] if secs else "?"
check("日报节数", sections + "节", rf"{sections}节", f"日报节数改为 {sections}节")

# 真值 6：DOM 断言数（读 verify_dom.py 的 check 调用数）
vsrc = io.open(VERIFY, encoding="utf8").read()
ncheck = len(re.findall(r"^\s*check\(", vsrc, re.M))
if ncheck:
    check("DOM 断言数", str(ncheck), rf"{ncheck} 条断言",
          f"SOP 断言数改为 {ncheck}")

# 真值 7：Krug GC 版本数（读 data.js 的 other_editions，删版本后 SOP 要同步）
raw_gc = node_eval(
    'const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);'
    'vm.runInContext(fs.readFileSync("data.js","utf8")+";globalThis.__D=D;",c);'
    'const x=c.__D.find(i=>i.id==="krug-grande-cuvee");'
    'const es=(x.variants&&x.variants.other_editions)||[];'
    'const ns=es.map(e=>parseInt(String(e.label).match(/\\d{3}/)[0])).filter(n=>n>0);'
    'process.stdout.write(ns.length+"|"+(ns.length?Math.min(...ns)+"-"+Math.max(...ns):"?"));'
)
if raw_gc and "|" in raw_gc:
    gcn, gcrng = raw_gc.split("|")
    # 全量检查：SOP 里所有「GC(xxx–yyyème)」的区间必须等于实际值。
    # 用 check 会漏报——161–174 里含 "165–174" 子串？不，但 161–174 本身
    # 能被 \d+\s*[–—-]\s*\d+ 匹配到，所以必须逐个校验捕获组的值。
    lo, hi = gcrng.split("-")
    spans = re.findall(r"GC\((\d{3})\s*[–—-]\s*(\d{3})ème", sop)
    ok = bool(spans) and all(a == lo and b == hi for a, b in spans)
    results.append(("Krug GC 版本数", ok))
    print(f"{'✓' if ok else '✗'} Krug GC 版本数: 实际={gcn} 版（{gcrng}ème） | "
          f"SOP={[f'{a}-{b}' for a,b in spans]}")
    if not ok:
        print(f"    修复: SOP 里 Krug GC 版本范围改为 {gcrng}ème，共 {gcn} 版")

# 真值 8：部署文件完整性（§13 依赖；缺一个就部署不完整）
DEPLOY_FILES = ["og-cover.png", "favicon.svg", "robots.txt", "sitemap.xml", "_headers",
                # 2026-12-23：主体 JS 外置，缺这个文件线上白屏
                "assets/app.js"]
missing = [f for f in DEPLOY_FILES if not os.path.exists(os.path.join(ROOT, f))]
ok_dep = not missing
results.append(("部署文件", ok_dep))
print(f"{'✓' if ok_dep else '✗'} 部署文件: {len(DEPLOY_FILES)-len(missing)}/{len(DEPLOY_FILES)} 存在"
      + ("" if ok_dep else f" | 缺 {missing}"))
if not ok_dep:
    print("    修复: 补齐缺失文件（见 SOP §13.1 部署前检查）")

# 真值 9：HTML 里 SEO 关键 meta 是否齐全（§13.1 的 1/2/8 项）
html_txt = io.open(os.path.join(ROOT, "champagne-price-compare.html"), encoding="utf8").read()
SEO_KEYS = ['name="description"', 'property="og:image"', 'rel="canonical"',
            'rel="icon"', 'rel="preload" href="data.js"']
missing_seo = [k for k in SEO_KEYS if k not in html_txt]
ok_seo = not missing_seo
results.append(("SEO meta", ok_seo))
print(f"{'✓' if ok_seo else '✗'} SEO meta: {len(SEO_KEYS)-len(missing_seo)}/{len(SEO_KEYS)} 齐全"
      + ("" if ok_seo else f" | 缺 {missing_seo}"))
if not ok_seo:
    print("    修复: 补 <head> 里的 SEO meta（见 SOP §13.1）")

# 真值 10：SOP 引用的文件必须真实存在（2026-12-15）
#   文档腐烂最常见的形态不是"数字写错"，而是**描述了一个不存在的东西**：
#   SOP 里写「跑 xxx.py」，而 xxx.py 早已改名/删除 → 照文档操作会跑空。
#   只查"路径存在"，不查内容；历史/别项目/占位符/方法调用一律排除，避免误报。
REF_SKIP_KW = ("作废", "旧数据", "历史", "原记录", "已清理", "替代旧的", "旧方案", "旧版",
               "拍立得", "存档", "已删除", "已改名", "仅存档")
REF_DIRS = ("", "_batch1", "tools", "images", "docs", "assets", "_archive", "_archive/_tmp")


def _ref_exists(t):
    if os.path.exists(os.path.join(ROOT, t)):
        return True
    base = os.path.basename(t)
    return any(os.path.exists(os.path.join(ROOT, d, base)) for d in REF_DIRS)


missing_refs = {}
ref_total = 0
for _rel, _text_all in DOCS:
    for _ln, _line in enumerate(_text_all.splitlines(), 1):
        if any(k in _line for k in REF_SKIP_KW):
            continue
        if re.search(r"<[^>]{1,14}>", _line):  # 模板行（collect_scrapling_<日期>_ac.json）
            continue
        _l = re.sub(r"https?://\S+", "", _line)
        _l = re.sub(r"[\w.-]+\.(?:com|hk|org|net|io)/\S*", "", _l)   # 无 scheme 的域名路径
        for _m in re.finditer(r"[\w\-./]*[\w\-]\.(?:py|js|mjs|sh|json|md|html|css|svg|xml|txt)\b", _l):
            _t = _m.group(0)
            if _t.startswith("/") or "xxx" in _t:
                continue
            if _l[_m.end():_m.end() + 1] == "(":   # page.css(...) 是方法调用不是文件
                continue
            if len(os.path.basename(_t).split(".")[0]) <= 1:   # X.json 这类占位
                continue
            # `.json` 常是远程接口（Shopify 的 products.json），只有带目录前缀才算本地文件；
            # 代码/文档类扩展名无前缀也查（如 jd_login.py）
            _ext = _t.rsplit(".", 1)[-1].lower()
            _hasdir = "/" in _t
            if _ext in ("json", "png", "webp") and not _hasdir:
                continue
            ref_total += 1
            if not _ref_exists(_t):
                missing_refs.setdefault(_t, []).append(f"{_rel}:{_ln}")

ok_ref = not missing_refs
results.append(("文档引用", ok_ref))
print(f"{'✓' if ok_ref else '✗'} 文档引用: 扫描 {ref_total} 处 | "
      + ("全部存在" if ok_ref else f"失效 {sum(len(v) for v in missing_refs.values())} 处"))
if not ok_ref:
    print(f"    修复: 改 SOP 里的路径，或把该行标为历史（含「已清理/旧版」等字样）")
    for _t, _ls in list(missing_refs.items())[:6]:
        print(f"      {_t} ← {_ls[:5]}")

# ── 真值 11：§ 章节引用必须指向真实章节（2026-12-19 P2） ──────────────
# 拆成多文件后交叉引用跨文件（§8.x 在采集篇、§11.x 在数据建模篇），
# 曾出现 §14.1 指向不存在的第十四章 —— 数字自检抓不到，只有引用断言能抓。
CN_DIGIT = {"〇": 0, "一": 1, "二": 2, "三": 3, "四": 4, "五": 5,
            "六": 6, "七": 7, "八": 8, "九": 9}


def cn_num(s):
    if s == "十":
        return 10
    if s.startswith("十"):
        return 10 + CN_DIGIT.get(s[1:], 0)
    if "十" in s:
        a, b = s.split("十", 1)
        return CN_DIGIT.get(a, 0) * 10 + (CN_DIGIT.get(b, 0) if b else 0)
    return CN_DIGIT.get(s, -1)


chap_nums, sec_nums = set(), set()
for _rel, _text_all in DOCS:
    for _line in _text_all.splitlines():
        _m = re.match(r"## ([〇一二三四五六七八九十]+)、", _line)
        if _m:
            chap_nums.add(cn_num(_m.group(1)))
        _m = re.match(r"### (\d+\.\d+)\s", _line)
        if _m:
            sec_nums.add(_m.group(1))

bad_refs = []
CH_SKIP = ("作废", "旧数据", "历史", "原记录")
for _rel, _text_all in DOCS:
    for _ln, _line in enumerate(_text_all.splitlines(), 1):
        if any(k in _line for k in CH_SKIP):
            continue
        for _m in re.finditer(r"§(\d+(?:\.\d+)?|[〇一二三四五六七八九十]+)", _line):
            _v = _m.group(1)
            if _v[0].isdigit():
                _ok = (int(_v.split(".")[0]) in chap_nums) if "." not in _v else (_v in sec_nums)
            else:
                _ok = cn_num(_v) in chap_nums
            if not _ok:
                bad_refs.append((_v, _rel, _ln))
results.append(("章节引用", not bad_refs))
print(f"{'✓' if not bad_refs else '✗'} 章节引用: 章{len(chap_nums)}/节{len(sec_nums)} | "
      + ("全部有效" if not bad_refs else f"失效 {len(bad_refs)} 处 "
         f"{[f'{v}@{r}:{l}' for v, r, l in bad_refs][:5]}"))
if bad_refs:
    print("    修复: 改成真实章节号，或把该行标为历史（含「历史/旧版」等字样）")

# ── 真值 12：命令块 / 反引号里的脚本必须真实存在（2026-12-19 P2） ──────
# 与「文档引用」的区别：那条整行遇到"历史/旧版"就跳过，可能漏掉失效脚本；
# 这条只跳过命中处附近的删除标记，且专门盯用户会复制执行的脚本名。
SCRIPT_SKIP = ("xxx",)
bad_scripts, script_total = [], 0
SCRIPT_RE = re.compile(r"[\w\-./]*[\w\-]\.(?:py|js)\b")
for _rel, _text_all in DOCS:
    in_bash = False
    for _ln, _line in enumerate(_text_all.splitlines(), 1):
        if _line.startswith("```"):
            if in_bash:
                in_bash = False
            else:
                in_bash = _line.strip().lower() in ("```bash", "```sh", "```shell", "```console")
            continue
        # 整行历史标注豁免（沿用「文档引用」的 REF_SKIP_KW：
        # "拍立得项目的 jd_login.py"、"已清理的 fast_collect.js" 都不是本项目脚本）
        if any(k in _line for k in REF_SKIP_KW):
            continue
        # 代码块整行 + 正文里反引号包裹的命令，都是用户会照抄的内容
        _texts = [_line] if in_bash else re.findall(r"`([^`]+)`", _line)
        for _text in _texts:
            _text = re.sub(r"#.*$", "", _text)
            if any(k in _text for k in SCRIPT_SKIP):
                continue
            for _m in SCRIPT_RE.finditer(_text):
                _t = _m.group(0)
                if _t.startswith("/") or "xxx" in _t:
                    continue
                _ext = _t.rsplit(".", 1)[-1].lower()
                if _ext in ("json", "png", "webp"):
                    continue
                script_total += 1
                if not _ref_exists(_t):
                    bad_scripts.append((_t, _rel, _ln))
results.append(("脚本引用", not bad_scripts))
print(f"{'✓' if not bad_scripts else '✗'} 脚本引用: 扫描 {script_total} 处 | "
      + ("全部存在" if not bad_scripts else f"失效 {len(bad_scripts)} 处 "
         f"{[f'{t}@{r}:{l}' for t, r, l in bad_scripts][:5]}"))
if bad_scripts:
    print("    修复: 改脚本名，或在该行标「已删除/已改名/历史」")

# ── 真值 13：check_all 项数对账（2026-12-20，现读 check_all.js STEPS） ──
# 与卡数对账同理：SOP 里凡出现「check_all N 项 / 全量 N 项」必须等于真实步数，
# 真值从 check_all.js 现读（STEPS 数组元素 = 缩进 2 空格 + "[" 的行），不靠人记。
def _ca_nums(text, ca_n):
    errs, hits = [], 0
    for _ln, _line in enumerate(text.splitlines(), 1):
        if any(k in _line for k in ("作废", "旧数据", "历史", "原记录")):
            continue
        # 2026-12-31：加「步」—— CODE_REVIEW_STANDARD / AGENTS.md 写的是「check_all.js → 16 步」，
        # 只认「项」的话 16→17 的漂移一直没被发现
        for _m in re.finditer(r"(?:check_all|全量|快速验证)[^。\n|]{0,30}?(\d+)\s*(?:项|步)", _line):
            hits += 1
            if _m.group(1) != str(ca_n):
                errs.append(f"{_ln} 行「{_m.group(1)} 项」")
    return errs, hits


_ca_src = io.open(os.path.join(ROOT, "check_all.js"), encoding="utf8").read()
_ca_n = len(re.findall(r"^\s{2}\[", _ca_src, re.M))
# CHANGELOG 是版本史（记的是当时的步数），不参与「当前步数」对账
_ca_errs, _ca_hits = _ca_nums(
    "\n".join(t for r, t in DOCS if r != "CHANGELOG.md"), _ca_n)
# 负向自检：写错项数必须报错、写对不报 —— 证明这项校验不会退化成"永远通过"
_ca_neg = bool(_ca_nums(f"跑 check_all {_ca_n + 7} 项\n", _ca_n)[0]) \
    and not _ca_nums(f"跑 check_all {_ca_n} 项\n", _ca_n)[0]
if _ca_hits == 0:
    results.append(("check_all 项数", True))
    print(f"· check_all 项数: 实际={_ca_n}，文档未写「N 项」→ 跳过对账（负向自检{'✓' if _ca_neg else '✗'}）")
else:
    _ok_ca = not _ca_errs and _ca_neg
    results.append(("check_all 项数", _ok_ca))
    print(f"{'✓' if _ok_ca else '✗'} check_all 项数: 实际={_ca_n} | SOP={f'{_ca_hits}处全对' if _ok_ca else f'错{len(_ca_errs)}处'}")
    if not _ok_ca:
        print(f"    修复: 文档里的 check_all 项数改为 {_ca_n}")

# ── 真值 14：回滚清单路径校验（2026-12-20） ────────────────────────────
# §十「排障与回滚」区块里：cp 的源文件必须存在；_backup*.html 备份快照必须存在。
# 目录整理后路径漂移是常态（红酒站 v1.22 白改 20 分钟的教训），照抄命令前先确认文件在。
def _rb_paths(text):
    errs = []
    _rb = re.search(r"## 十、排障与回滚(.*?)(?:\n## |\Z)", text, re.S)
    if not _rb:
        return errs
    _block = _rb.group(1)
    for _m in re.finditer(r"\bcp\s+([\w./\\\-]+(?:\.[A-Za-z0-9]+)?)\s+\S+", _block):
        _src = _m.group(1).strip("./")
        if _src and not _ref_exists(_src):
            errs.append(f"cp 源不存在：{_src}")
    for _m in re.finditer(r"_backup[\w\-]*\.html", _block):
        if not _ref_exists(_m.group(0)):
            errs.append(f"回滚备份不存在：{_m.group(0)}")
    return errs


_rb_errs = _rb_paths(sop)
# 负向自检：幽灵 cp 源、幽灵 _backup*.html 都必须报错
_rb_neg = bool(_rb_paths("## 十、排障与回滚\n\n```bash\ncp _ghost_zz.bak data.js\n```\n")) \
    and bool(_rb_paths("## 十、排障与回滚\n\n`_backup_gone.html`\n\n## 十一、x\n"))
_ok_rb = not _rb_errs and _rb_neg
results.append(("回滚清单路径", _ok_rb))
print(f"{'✓' if _ok_rb else '✗'} 回滚清单路径: {len(_rb_errs)} 处失效" + ("" if _ok_rb else f"（负向自检{'✓' if _rb_neg else '✗'}）"))
if _rb_errs:
    for _e in _rb_errs[:5]:
        print(f"    修复: {_e} —— 改成真实路径，或标「已删除/已改名」")

# ── 真值 15：站数对账（2026-12-20，现读 scrap_collect.py） ─────────────────
# 红酒站启发：站数从代码现读，不靠人记。这里从 scrap_collect.py 的站列表现读。
# 首次接入即抓到真实漂移：SHOPIFY 已 10 站（12-18 加了 bidvino.com），
# 文档还写 9 站（SOP:241/251）。历史演进行（「从 4 站扩到 9 站」）跳过，不算漂移。
def _ast_tuple_first(src, name):
    """`NAME = [(a, b), ...]` 里所有元组首元素（站名）。"""
    try:
        tree = ast.parse(src)
    except SyntaxError:
        return None
    for node in ast.walk(tree):
        if isinstance(node, ast.Assign):
            for t in node.targets:
                if isinstance(t, ast.Name) and t.id == name and isinstance(node.value, ast.List):
                    out = []
                    for el in node.value.elts:
                        if isinstance(el, ast.Tuple) and el.elts \
                                and isinstance(el.elts[0], ast.Constant) and isinstance(el.elts[0].value, str):
                            out.append(el.elts[0].value)
                    return out
    return None


def _ast_str_list(src, name):
    """`NAME = [\"a\", \"b\"]` 里的字符串列表。"""
    try:
        tree = ast.parse(src)
    except SyntaxError:
        return None
    for node in ast.walk(tree):
        if isinstance(node, ast.Assign):
            for t in node.targets:
                if isinstance(t, ast.Name) and t.id == name and isinstance(node.value, ast.List):
                    out = []
                    for el in node.value.elts:
                        if isinstance(el, ast.Constant) and isinstance(el.value, str):
                            out.append(el.value)
                    return out
    return None


_A_SRC = io.open(COLLECT, encoding="utf8").read()
_a_sites = _ast_tuple_first(_A_SRC, "SHOPIFY")
_cs_sites = _ast_str_list(_A_SRC, "C_SHOPIFY")
_cw_sites = _ast_str_list(_A_SRC, "C_WOO")
a_n = str(len(set(_a_sites))) if _a_sites is not None else "?"
cs_n = str(len(_cs_sites)) if _cs_sites is not None else "?"
cw_n = str(len(_cw_sites)) if _cw_sites is not None else "?"


def _station_nums(text, a_n, cs_n, cw_n,
                  skip_kw=("作废", "旧数据", "历史", "原记录", "扩到")):
    """扫描文档里的「A 类 N 站」「Shopify 支 N 站」「Woo 支 N 站」，必须等于真值。"""
    errs, hits = [], 0
    for _ln, _line in enumerate(text.splitlines(), 1):
        if any(k in _line for k in skip_kw):
            continue
        for _m in re.finditer(r"A\s*类[^。\n]{0,8}?(\d+)\s*站", _line):
            hits += 1
            if _m.group(1) != a_n:
                errs.append(f"{_ln} 行「A 类 {_m.group(1)} 站」")
        for _m in re.finditer(r"Shopify 支\s*(\d+)\s*站", _line):
            hits += 1
            if _m.group(1) != cs_n:
                errs.append(f"{_ln} 行「Shopify 支 {_m.group(1)} 站」")
        for _m in re.finditer(r"Woo 支\s*(\d+)\s*站", _line):
            hits += 1
            if _m.group(1) != cw_n:
                errs.append(f"{_ln} 行「Woo 支 {_m.group(1)} 站」")
    return errs, hits


# CHANGELOG 是纯版本史，历史条目必含旧站数（4 站/9 站），不参与"当前状态"对账。
_cur_text = "\n".join(t for r, t in DOCS if r != "CHANGELOG.md")
_st_errs, _st_hits = _station_nums(_cur_text, a_n, cs_n, cw_n)
# 负向自检：写错站数必报错、写对不报 —— 证明这项校验不会退化成"永远通过"
_st_neg = bool(_station_nums("A 类 99 站\nShopify 支 88 站\n", a_n, cs_n, cw_n)[0]) \
    and not _station_nums(f"A 类 {a_n} 站\nShopify 支 {cs_n} 站\nWoo 支 {cw_n} 站\n",
                          a_n, cs_n, cw_n)[0]
if _st_hits == 0:
    results.append(("站数对账", True))
    print(f"· 站数对账: A={a_n}/C-SHOPIFY={cs_n}/C-WOO={cw_n}，文档未写「N 站」→ 跳过（负向自检{'✓' if _st_neg else '✗'}）")
else:
    _ok_st = not _st_errs and _st_neg
    results.append(("站数对账", _ok_st))
    print(f"{'✓' if _ok_st else '✗'} 站数对账: A={a_n} | C-SHOPIFY={cs_n} | C-WOO={cw_n} | "
          f"SOP={f'{_st_hits}处全对' if _ok_st else f'错{len(_st_errs)}处'}")
    if _st_errs:
        print(f"    修复: 文档站数改为 A={a_n}/C-SHOPIFY={cs_n}/C-WOO={cw_n}")
        for _e in _st_errs[:6]:
            print(f"      {_e}")

# ── 真值 17：自动化调度对账（2026-12-26） ────────────────────────────────
# 起因：§五 写「已配置两个自动化」，实际 3 个 ACTIVE —— 09:00 的 daily_auto.py
# 从未被 §五 记录，于是每天两次重复采同一批 5 站而无人察觉。
# 配置存在项目之外（WorkBuddy 自动化），原来 17 项检查全都看不到，这条补「指令层」。
# 真值来源：_batch1/schedule_snapshot.json（配置的人工镜像，带 synced_at 防腐化）。
SCHED = os.path.join(ROOT, "_batch1", "schedule_snapshot.json")


def _sec5(text):
    """切 §五「每日流程」正文（## 五、… 到下一个 ## 六、）"""
    mm = re.search(r"^##\s*五、.*?(?=^##\s*六、)", text, re.S | re.M)
    return mm.group(0) if mm else ""


def _at_label(t):
    """rrule → 「每天 09:00」这种报错可读标签"""
    r = t.get("rrule", "")
    hh, mi = re.search(r"BYHOUR=(\d+)", r), re.search(r"BYMINUTE=(\d+)", r)
    if not hh:
        return "?"
    clock = "%02d:%02d" % (int(hh.group(1)), int(mi.group(1)) if mi else 0)
    pre = "每天 " if "FREQ=DAILY" in r else ("每周 " if "FREQ=WEEKLY" in r else "")
    return pre + clock


def _sched_errs(sec5, sched):
    """三条断言：①§五 声称的个数 == ACTIVE 数 ②无任务被 §五 漏记 ③快照未过期"""
    errs = []
    act = [t for t in sched.get("tasks", []) if t.get("status") == "ACTIVE"]
    for mm in re.finditer(r"已配置\s*([一二三四五六七八九十两\d]+)\s*个自动化", sec5):
        raw = mm.group(1).replace("两", "二")
        claimed = int(raw) if raw.isdigit() else cn_num(raw)
        if claimed != len(act):
            errs.append(f"§五 称已配置 {claimed} 个自动化，快照 ACTIVE 实为 {len(act)} 个")
    for t in act:
        sc = t.get("script") or ""
        if sc and not re.search(re.escape(sc), sec5):
            errs.append(f"§五 漏记 {sc}（「{t.get('name', '')}」{_at_label(t)} 在跑）")
    try:
        from datetime import date as _date
        age = (_date.today() - _date.fromisoformat(str(sched.get("synced_at", "")))).days
        lim = int(sched.get("_staleness_days", 45))
        if age > lim:
            errs.append(f"快照已 {age} 天未同步（限 {lim} 天），配置可能已变，"
                        f"需重新 list 后更新 schedule_snapshot.json")
    except (ValueError, TypeError) as e:
        errs.append(f"快照 synced_at 缺失或不可解析（{e}）")
    return errs, act


_sop_text = next((t for r, t in DOCS if r == "SOP_采集.md"), "")
_sec5_text = _sec5(_sop_text)
try:
    _sched = json.load(io.open(SCHED, encoding="utf8"))
    _sched_load = None
except (OSError, ValueError) as e:
    _sched, _sched_load = None, f"读不到 schedule_snapshot.json（{e}）"

if _sched is None:
    results.append(("调度对账", False))
    print(f"✗ 调度对账: {_sched_load}")
    print("    修复: 建 _batch1/schedule_snapshot.json（用 automation list/view 读实际配置后写）")
elif not _sec5_text:
    results.append(("调度对账", True))
    print("· 调度对账: 未找到 §五 每日流程 → 跳过对账")
else:
    _sc_errs, _sc_act = _sched_errs(_sec5_text, _sched)
    _ok_sc = not _sc_errs
    results.append(("调度对账", _ok_sc))
    _sc_list = " / ".join(f"{t.get('script')}@{_at_label(t)}" for t in _sc_act)
    print(f"{'✓' if _ok_sc else '✗'} 调度对账: ACTIVE {len(_sc_act)} 个（{_sc_list}）| "
          + ("§五 全部覆盖" if _ok_sc else f"错 {len(_sc_errs)} 处"))
    if _sc_errs:
        for _e in _sc_errs:
            print(f"      {_e}")
        print("    修复: 改 §五 每日流程补记；若该自动化本就该停，停掉后同步快照")

# ── 真值 18：全流程耗时/条数区间对账（2026-12-31） ───────────────────────
# 起因：ac 档在 README/SOP/AGENTS 三处各写一个数（118 秒 / 132 条），停了 18 天没人发现。
# 改法：文档只允许写**区间**，真值从最近日报头部现读（ac 取近 7 次、all 取近 3 次），
# 文档里的数字必须落在实测区间内（端点各放宽 ±25% 余量）；写单个旧值必然落在区间外被抓住。
# 只看带档位锚点的行（ac 档 / --tier ac / all 档 / --tier all / 每周全量 / 默认档的 daily.py），
# 条数只取行内第一个「约 N 条」—— 免得把「A 约 210 + C 约 80」的拆分误当总数。
PERF_RECENT = {"ac": 7, "all": 3}
PERF_TOL = 0.25


def _perf_truth(reports_):
    """日报头部 → 每档最近 N 次的 (耗时秒, 命中条数) 区间。
    只取「最新日报往前 14 天」内的，否则会把 12-13 那种 A 类只有 4 站时的 all 档
    （132 秒 / 214 条）算进区间，区间被拉宽成什么都能过。"""
    buckets = {"ac": [], "all": []}
    try:
        from datetime import date as _d, timedelta as _td
        _newest = max(_d.fromisoformat(re.search(r"(\d{4}-\d{2}-\d{2})", os.path.basename(f)).group(1))
                      for f in reports_)
        _cut = _newest - _td(days=14)
    except (ValueError, AttributeError):
        _cut = None
    for _f in reports_:
        _day = re.search(r"(\d{4}-\d{2}-\d{2})", os.path.basename(_f))
        if _cut and _day:
            from datetime import date as _d2
            if _d2.fromisoformat(_day.group(1)) < _cut:
                continue
        _head = "\n".join(io.open(_f, encoding="utf8").read().splitlines()[:5])
        _m = re.search(r"档位：`--tier (\w+)`.*?耗时 (\d+) 秒.*?命中 (\d+) 条", _head)
        if _m and _m.group(1) in buckets:
            buckets[_m.group(1)].append((int(_m.group(2)), int(_m.group(3))))
    out = {}
    for _k, _v in buckets.items():
        # reports 是「新 → 旧」排序，取前 N 份 = 最近 N 次
        _v = _v[:PERF_RECENT[_k]]
        if _v:
            out[_k] = (min(s for s, _ in _v), max(s for s, _ in _v),
                       min(c for _, c in _v), max(c for _, c in _v), len(_v))
    return out


_PERF = _perf_truth(reports)


def _perf_in(v, lo, hi, tol=PERF_TOL):
    return lo * (1 - tol) <= v <= hi * (1 + tol)


def _perf_errs(docs, perf, skip_files=("CHANGELOG.md",)):
    """扫描文档里的 ac/all 全流程耗时/条数，返回 (errs, hits)。docs = [(文件名, 全文)]。"""
    errs, hits = [], 0
    for _rel, _text_all in docs:
        if _rel in skip_files:
            continue
        for _ln, _line in enumerate(_text_all.splitlines(), 1):
            if any(k in _line for k in ("作废", "旧数据", "历史", "原记录")):
                continue
            # 行内讲的是**子环节**耗时（B 类并发、单站、daily_auto），不是全流程 → 不参与对账
            if any(k in _line for k in ("并发", "daily_auto", "每站", "ThreadPoolExecutor")):
                continue
            _is_all = bool(re.search(r"all\s*档|--tier\s+all|每周全量", _line))
            _is_ac = bool(re.search(r"ac\s*档|--tier\s+ac|每日采集（ac", _line)) or (
                "daily.py" in _line and not _is_all
                and "check_all" not in _line and "管线" not in _line)
            if not (_is_ac or _is_all):
                continue
            _tiers = [perf[t] for t in ("ac", "all") if perf.get(t)
                      and ((t == "ac" and _is_ac) or (t == "all" and _is_all))]
            # (取值, 量纲, 原文片段)；秒 与 条数 各算一种量纲，分钟换算成秒
            _vals = []
            for _a, _b in re.findall(r"(\d+)\s*[–—~-]\s*(\d+)\s*分钟", _line):
                _vals += [(int(_a) * 60, "秒", f"{_a}–{_b} 分钟"),
                          (int(_b) * 60, "秒", f"{_a}–{_b} 分钟")]
            for _a in re.findall(r"约\s*\*{0,2}\s*(\d+)\s*分钟", _line):
                _vals.append((int(_a) * 60, "秒", f"约 {_a} 分钟"))
            for _a in re.findall(r"(\d+)\s*秒", _line):
                _vals.append((int(_a), "秒", f"{_a} 秒"))
            _cm = re.search(r"约\s*\*{0,2}\s*(\d+)\s*条", _line)
            # 「命中约 N 条」是某一档的分档条数（A 类约 210 条），不是全流程总数 → 不算
            if _cm and not ("命中" in _line and _line.index("命中") < _cm.start()):
                _vals.append((int(_cm.group(1)), "条", f"约 {_cm.group(1)} 条"))
            for _v, _unit, _raw in _vals:
                hits += 1
                if _unit == "秒":
                    _ok = any(_perf_in(_v, t[0], t[1]) for t in _tiers)
                else:
                    _ok = any(_perf_in(_v, t[2], t[3]) for t in _tiers)
                if not _ok:
                    errs.append(f"{_rel}:{_ln} 「{_raw}」不在区间内")
    return errs, hits


_PERF_ERR, _PERF_HITS = _perf_errs(DOCS, _PERF)


def _perf_good():
    """拿真值造一句「应该通过」的样本（下限向下取整、上限向上取整到分钟）。"""
    lo, hi, lc, _hc = _PERF["ac"][:4]
    return "ac 档约 **%d–%d 分钟 / 约 %d 条**\n" % (int(lo // 60), -(-hi // 60), lc)


# 负向自检：写回单个旧值（118 秒 / 132 条）必报错；写实测区间不报 —— 证明不会退化成「永远通过」
_PERF_NEG = bool(_perf_errs([("t.md", "ac 档约 **118 秒 / 132 条**\n")], _PERF)[0]) \
    and not _perf_errs([("t.md", _perf_good())], _PERF)[0]
if not _PERF:
    results.append(("耗时/条数区间", False))
    print("✗ 耗时/条数区间: 没有可用的 ac/all 日报，无法取真值")
elif _PERF_HITS == 0:
    results.append(("耗时/条数区间", True))
    print(f"· 耗时/条数区间: 文档未写 ac/all 耗时 → 跳过（负向自检{'✓' if _PERF_NEG else '✗'}）")
else:
    _ok_perf = not _PERF_ERR and _PERF_NEG
    results.append(("耗时/条数区间", _ok_perf))
    _ptxt = " | ".join(f"{k} {v[0]}–{v[1]}秒/{v[2]}–{v[3]}条(n={v[4]})" for k, v in _PERF.items())
    print(f"{'✓' if _ok_perf else '✗'} 耗时/条数区间: {_ptxt} | "
          f"SOP={f'{_PERF_HITS}处全对' if _ok_perf else f'错{len(_PERF_ERR)}处'}")
    if _PERF_ERR:
        for _e in _PERF_ERR[:8]:
            print(f"      {_e}")
        print("    修复: 写成区间（如「约 4–6 分钟 / 约 290 条」），不要写单个旧值")

# ── 真值 19：§八 小节索引对账（2026-12-31） ──────────────────────────────
# 起因：§八 21 个小节混用三种编号（8.9–8.22 / 13.x–13.z / 干脆不编号），960 行没目录，
# 新读者看不出「哪节是每天跑的」。统一成 8.1–8.21 + 开头一张索引表（每节带【每日】等标签）。
# 索引表本身也会腐烂，所以两边对账，四条断言：
#   ① 每个 `### 8.N` 标题带且只带一个合法标签
#   ② 小节号必须 8.1…8.N 连续、无重号（加小节忘了改号会被抓）
#   ③ 索引表每个号都在正文存在（表里写了、正文没建）
#   ④ 正文每节在索引表出现恰好一次（建了节、忘进表）
SEC8_TAGS = ("【每日】", "【每周】", "【按需】", "【只读】")


def _sec8_errs(text):
    """返回 (errs, 正文小节数, 索引表行数)。text = SOP_采集.md 全文。"""
    _m = re.search(r"^## 八、.*$", text, re.M)
    _e = re.search(r"^## 九、.*$", text, re.M)
    if not _m or not _e or _e.start() < _m.start():
        return (["未找到 §八（## 八、…## 九、）"], 0, 0)
    body = text[_m.end():_e.start()]
    _cut = body.find("\n### ")
    idx_part = "" if _cut < 0 else body[:_cut]      # 索引表在第一个 ### 之前
    heads = re.findall(r"^### (\d+\.\d+)(.*)$", body, re.M)
    rows = re.findall(r"^\|\s*(\d+\.\d+)\s*\|", idx_part, re.M)
    errs = []
    nums = [h[0] for h in heads]
    for num, tail in heads:
        _tags = [t for t in SEC8_TAGS if t in tail]
        if len(_tags) != 1:
            errs.append(f"§8.{num} 标题缺标签或多标签（找到 {_tags}）")
    want = ["8.%d" % i for i in range(1, len(nums) + 1)]
    if nums != want:
        errs.append(f"小节号不连续或有重号: 实为 {nums}")
    for num in rows:
        if num not in nums:
            errs.append(f"索引表有 {num}，正文没有该小节")
    for num in nums:
        if rows.count(num) != 1:
            errs.append(f"正文 {num} 在索引表出现 {rows.count(num)} 次（应为 1）")
    return (errs, len(nums), len(rows))


def _sec8_good():
    """造一份「应该通过」的最小样本，供结果段与负向自检共用。"""
    return ("## 八、采集脚本\n\n| 小节 | 干什么 |\n|---|---|\n| 8.1 | a |\n| 8.2 | b |\n\n"
            "### 8.1 【每日】a\n\nx\n\n### 8.2 【按需】b\n\ny\n\n## 九、配套文档\n")


def _sec8_neg():
    """负向自检：建了节没进表 / 表多一行 / 标题没标签 / 重号 —— 四种都必须被抓。"""
    _g = _sec8_good()
    return (not _sec8_errs(_g)[0]
            and bool(_sec8_errs(_g.replace("| 8.2 | b |\n", ""))[0])
            and bool(_sec8_errs(_g.replace("| 8.2 | b |", "| 8.2 | b |\n| 8.3 | c |"))[0])
            and bool(_sec8_errs(_g.replace("### 8.2 【按需】b", "### 8.2 b"))[0])
            and bool(_sec8_errs(_g.replace("### 8.2 【按需】b", "### 8.1 【按需】b"))[0]))


_SOP_TEXT = dict(DOCS).get("SOP_采集.md")
if _SOP_TEXT is None:
    print("· §八 索引: 未找到 SOP_采集.md → 跳过")
else:
    _s8_err, _s8_nh, _s8_nr = _sec8_errs(_SOP_TEXT)
    _s8_neg = _sec8_neg()
    _ok_s8 = (not _s8_err) and _s8_neg
    results.append(("§八 索引", _ok_s8))
    print(f"{'✓' if _ok_s8 else '✗'} §八 索引: 正文 {_s8_nh} 节 / 索引表 {_s8_nr} 行 | "
          + ("编号连续、标签齐全、两边一致" if _ok_s8 else f"错 {len(_s8_err)} 处"
             + ("" if _s8_neg else " | 负向自检退化")))
    for _e in _s8_err[:8]:
        print(f"      {_e}")
    if _s8_err:
        print("    修复: 同步 §八 开头的索引表与 `### 8.N` 标题（编号 8.1 起连续 + 每节一个【】标签）")

# ── 真值 20–24：命令前缀 / 核对日期 / §8.17 快照 / 台账条数 / §八 类型列（2027-01-01）
# 起因（SOP 评分 82 → 120 改造）：
#   ① 14 处 `python _batch1/xxx.py` 与 §一 约定的 `"$SYS"` 前缀混用 —— 本机 python 不在 PATH 直接挂
#   ② §8.17 的「41/107、中位 30%」是一次性快照，没人复算、早过期了 → 接 spread_report.js 现算
#   ③ 头部没有「最后核对」日期 → 加字段并校验
#   ④ gap_hunt.TARGETS 写 11 张、实际 25 张 → 对账
#   ⑤ §八 索引表第 4 列改成「类型」后没人管 → 断言 🔁 每日链路 恰好是 8.1 / 8.2 / 8.8
SOP_FAMILY = ("SOP_采集.md", "README.md", "docs/数据建模.md", "docs/部署与移动端.md")


def _sec(text, start, end):
    """切出 [start, end) 之间的片段；找不到就返回空串。"""
    a = re.search(start, text, re.M)
    b = re.search(end, text, re.M)
    return "" if (not a or not b or b.start() <= a.start()) else text[a.start():b.start()]


def _bare_py_errs(docs):
    """SOP 家族里出现行首 `python _batch1/...` → 必须统一成 "$SYS"。"""
    errs = []
    for rel, text in docs:
        if rel not in SOP_FAMILY:
            continue
        for ln, line in enumerate(text.splitlines(), 1):
            if re.match(r"^\s*python\s+_batch1/", line):
                errs.append(f"{rel}:{ln} 裸 python 命令（应写 \"$SYS\"）")
    return errs


def _lastchk_errs(text, today=None):
    """头部「最后核对：YYYY-MM-DD」必须存在、合法、不是未来日期。
    比最新日报旧只提示不判错 —— 日报天天新增，否则每天都会误报。"""
    head = "\n".join(text.splitlines()[:12])
    m = re.search(r"最后核对：\**(\d{4}-\d{2}-\d{2})\**", head)
    if not m:
        return (["头部缺「最后核对：YYYY-MM-DD」"], "", "")
    raw = m.group(1)
    try:
        d = dt.date(*map(int, raw.split("-")))
    except ValueError:
        return ([f"「最后核对」不是合法日期: {raw}"], raw, "")
    reps = sorted(glob.glob(os.path.join(ROOT, "每日采集_*.md")))
    latest = os.path.basename(reps[-1])[len("每日采集_"):-3] if reps else ""
    errs = []
    if d > (today or dt.date.today()):
        errs.append(f"「最后核对」{raw} 是未来日期")
    return (errs, raw, latest)


def _spread_truth():
    """现算 §8.17 的六个数字（data.js + app.js 的 shopSpread 口径）。"""
    p = os.path.join(ROOT, "_batch1", "spread_report.js")
    if not os.path.exists(p):
        return None
    r = subprocess.run(["node", p, "--machine"], cwd=ROOT,
                       capture_output=True, text=True, encoding="utf8")
    line = (r.stdout or "").strip().splitlines()[-1] if (r.stdout or "").strip() else ""
    return line if r.returncode == 0 and line.count("|") == 6 else None


def _spread_errs(text, line):
    """§8.17 正文里的数字必须等于 spread_report.js 现算值（`98|42|18|19|56|44|A-..`）。"""
    try:
        t, sp, med, ge, ns, so, dist = line.split("|")
    except ValueError:
        return ["spread_report.js 输出格式变了（期望 7 段）"]
    want = (f"{sp} 张可算", f"中位 {med}%", f"{ge} 张 ≥20%", f"{sp}/{t}", dist,
            f"剩下 {ns} 张里 {so} 张只有 1 条香港报价")
    return [f"§8.17 缺/错「{w}」" for w in want if w not in text]


def _targets_len():
    """gap_hunt.py 里 TARGETS 的条数（AST 读，不执行脚本）。"""
    p = os.path.join(ROOT, "_batch1", "gap_hunt.py")
    try:
        tree = ast.parse(io.open(p, encoding="utf8").read())
    except Exception:
        return None
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(getattr(x, "id", "") == "TARGETS" for x in node.targets):
            return len(node.value.keys) if isinstance(node.value, ast.Dict) else len(node.value.elts)
    return None


def _targets_errs(text, n):
    vals = re.findall(r"当前台账\s*\**(\d+)\s*张", text)
    if not vals:
        return ["SOP 未写「当前台账 N 张」"]
    return [f"当前台账写 {v} 张，实际 TARGETS = {n}" for v in vals if int(v) != n]


SEC8_KINDS = ("🔁 每日链路", "📖 口径", "🛠 工具")
SEC8_DAILY = ("8.1", "8.2", "8.8")


def _sec8_kind_errs(text):
    """§八 索引表最后一列「类型」：标签合法 + 🔁 每日链路 恰好是 8.1/8.2/8.8。返回 (errs, 行数, 每日)"""
    _m = re.search(r"^## 八、.*$", text, re.M)
    _e = re.search(r"^## 九、.*$", text, re.M)
    if not _m or not _e or _e.start() < _m.start():
        return (["未找到 §八（## 八、…## 九、）"], 0, ())
    body = text[_m.end():_e.start()]
    _cut = body.find("\n### ")
    idx = "" if _cut < 0 else body[:_cut]
    errs, daily, n = [], [], 0
    for line in re.findall(r"^\|.*$", idx, re.M):
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if not cells or not re.match(r"^\d+\.\d+$", cells[0]):
            continue                      # 表头 / 分隔行
        n += 1
        kind = cells[-1] if len(cells) >= 2 else ""
        if not kind.startswith(SEC8_KINDS):
            errs.append(f"索引表 {cells[0]} 的「类型」列不合法: {kind!r}")
        elif kind.startswith("🔁"):
            daily.append(cells[0])
    if tuple(daily) != SEC8_DAILY:
        errs.append(f"标 🔁 每日链路 的应为 {SEC8_DAILY}，实为 {tuple(daily)}")
    return (errs, n, tuple(daily))


_SOP_TXT = dict(DOCS).get("SOP_采集.md")

# ① 命令前缀
_bp_err = _bare_py_errs(DOCS)
_ok_bp = not _bp_err
results.append(("命令前缀", _ok_bp))
print(f"{'✓' if _ok_bp else '✗'} 命令前缀: 裸 `python _batch1/` 0 处 | "
      + ("SOP 家族统一 \"$SYS\"" if _ok_bp else f"错 {len(_bp_err)} 处"))
for _e in _bp_err[:6]:
    print(f"      {_e}")
if _bp_err:
    print("    修复: 命令块里统一写成 \"$SYS\" _batch1/xxx.py（与 §一 同一个变量）")

# ② 头部最后核对日期
if _SOP_TXT is None:
    print("· 最后核对日期: 未找到 SOP_采集.md → 跳过")
else:
    _lc_err, _lc_d, _lc_latest = _lastchk_errs(_SOP_TXT)
    _ok_lc = not _lc_err
    results.append(("最后核对日期", _ok_lc))
    _stale = f"（比最新日报 {_lc_latest} 旧，仅提示）" if (_lc_d and _lc_latest and _lc_d < _lc_latest) else ""
    print(f"{'✓' if _ok_lc else '✗'} 最后核对日期: {_lc_d or '—'}{_stale} | "
          + ("合法且非未来" if _ok_lc else f"错 {len(_lc_err)} 处"))
    for _e in _lc_err[:4]:
        print(f"      {_e}")
    if _lc_err:
        print("    修复: 头部写 `> **最后核对：YYYY-MM-DD**（数据日 …）`")

# ③ §8.17 快照数字 ↔ spread_report.js
if _SOP_TXT is None:
    print("· §8.17 价差快照: 未找到 SOP_采集.md → 跳过")
else:
    _spr_line = _spread_truth()
    if _spr_line is None:
        _ok_spr = False
        print("✗ §8.17 价差快照: spread_report.js 跑不起来（node 报错或输出不是 7 段）")
        results.append(("§8.17 价差快照", False))
    else:
        _s817 = _sec(_SOP_TXT, r"^### 8\.17 ", r"^### 8\.18 ")
        _spr_err = _spread_errs(_s817, _spr_line)
        _ok_spr = not _spr_err
        results.append(("§8.17 价差快照", _ok_spr))
        print(f"{'✓' if _ok_spr else '✗'} §8.17 价差快照: 现算 {_spr_line} | "
              + ("6 个数字全对" if _ok_spr else f"错 {len(_spr_err)} 处"))
        for _e in _spr_err[:6]:
            print(f"      {_e}")
        if _spr_err:
            print("    修复: 重跑 `node _batch1/spread_report.js` 按输出改 §8.17 的数字")

# ④ gap_hunt 台账条数
_tg_n = _targets_len()
if _tg_n is None or _SOP_TXT is None:
    print("· 待补采台账: gap_hunt.py 无 TARGETS 或未找到 SOP → 跳过")
else:
    _tg_err = _targets_errs(_SOP_TXT, _tg_n)
    _ok_tg = not _tg_err
    results.append(("待补采台账", _ok_tg))
    print(f"{'✓' if _ok_tg else '✗'} 待补采台账: TARGETS {_tg_n} 条 | "
          + ("SOP 一致" if _ok_tg else f"错 {len(_tg_err)} 处"))
    for _e in _tg_err[:4]:
        print(f"      {_e}")
    if _tg_err:
        print("    修复: 改 §8.15 的「当前台账 N 张」，或删掉 TARGETS 里过期的条目")

# ⑤ §八 索引表「类型」列
if _SOP_TXT is None:
    print("· §八 类型列: 未找到 SOP_采集.md → 跳过")
else:
    _sk_err, _sk_n, _sk_daily = _sec8_kind_errs(_SOP_TXT)
    _ok_sk = not _sk_err
    results.append(("§八 类型列", _ok_sk))
    print(f"{'✓' if _ok_sk else '✗'} §八 类型列: {_sk_n} 行 / 每日链路 {list(_sk_daily)} | "
          + ("标签合法、🔁 恰好 8.1/8.2/8.8" if _ok_sk else f"错 {len(_sk_err)} 处"))
    for _e in _sk_err[:6]:
        print(f"      {_e}")
    if _sk_err:
        print("    修复: 索引表最后一列只能是 🔁 每日链路 / 📖 口径 / 🛠 工具，且只有 8.1/8.2/8.8 标 🔁")

# ── 真值 16：校验器运行前自检（2026-12-20） ──────────────────────────────
# 红酒站启发：check_sop 每次运行前先证明「自己还能抓到错」，否则可能静默 0 错误。
# 用负向输入验证核心校验未退化；失败则结果不可信，直接退出而非报「通过」。
def selftest():
    errs = []
    # 站数对账：坏数必抓、好数不误报
    if not (bool(_station_nums("A 类 99 站\n", a_n, cs_n, cw_n)[0])
            and not _station_nums(f"A 类 {a_n} 站\n", a_n, cs_n, cw_n)[0]):
        errs.append("站数对账退化")
    # check_all 项数对账：坏必抓、好不误报
    if not (bool(_ca_nums(f"跑 check_all {_ca_n + 7} 项\n", _ca_n)[0])
            and not _ca_nums(f"跑 check_all {_ca_n} 项\n", _ca_n)[0]):
        errs.append("check_all 项数对账退化")
    # 回滚清单路径：幽灵 cp 源 / 幽灵 _backup*.html 必抓
    if not (bool(_rb_paths("## 十、排障与回滚\n```bash\ncp _ghost_zz.bak data.js\n```\n"))
            and bool(_rb_paths("## 十、排障与回滚\n`_backup_gone.html`\n\n## 十一、x\n"))):
        errs.append("回滚路径校验退化")
    # 卡数对账：坏数必抓（真值 n 从 data.js 现读）
    # 2026-12-26：连同「总 N」变体一起测 —— §8.17 的「总 107」就是靠它才被抓到
    def _num_neg():
        for _s in ("卡数 999 卡", "分组（总 999 不变）"):
            _hit = False
            for _m in re.finditer(RE_CARD_N, _s):
                _v = next((g for g in _m.groups() if g is not None), None)
                if _v != n:
                    _hit = True
            if not _hit:
                return False
        return True
    if not _num_neg():
        errs.append("卡数对账退化")

    # 映射条数对账：三种写法都要能抓到坏值（2026-12-26 加）
    # 旧正则漏了「N 条**已确认口径」，skip_kw 的「历史」又误伤了「有 N 条映射」
    def _map_neg():
        _bad = str(int(nmap) + 7)
        for _s in (f"固化映射（**{_bad} 条**，x",
                   f"里 **{_bad} 条**已确认口径的卡",
                   f"有 {_bad} 条映射，每天"):
            _hit = False
            for _m in re.finditer(RE_MAP_N, _s):
                _v = next((g for g in _m.groups() if g is not None), None)
                if _v == _bad:
                    _hit = True
            if not _hit:
                return False
        return True
    if not _map_neg():
        errs.append("映射条数对账退化")

    # 调度对账：漏记必抓、个数不符必抓、覆盖齐全不误报（2026-12-26 加）
    def _sched_neg():
        _fake = {"synced_at": "2999-01-01", "_staleness_days": 45,
                 "tasks": [{"name": "x", "rrule": "FREQ=DAILY;BYHOUR=9;BYMINUTE=0",
                            "status": "ACTIVE", "script": "ghost_zz.py"}]}
        # _sched_errs 返回 (errs, act)，断言只看 errs —— 否则元组非空会假通过
        _bad = _sched_errs("## 五、每日流程\n已配置一个自动化，跑 `daily.py`\n## 六、x\n", _fake)[0]
        _good = _sched_errs("## 五、每日流程\n已配置一个自动化，跑 `ghost_zz.py`\n## 六、x\n", _fake)[0]
        _cnt = _sched_errs("## 五、每日流程\n已配置三个自动化，跑 `ghost_zz.py`\n## 六、x\n", _fake)[0]
        return bool(_bad) and not _good and bool(_cnt)
    if not _sched_neg():
        errs.append("调度对账退化")

    # 耗时/条数区间：单个旧值必抓、区间不误报（2026-12-31 加）
    def _perf_neg():
        if not _PERF:
            return True
        _bad = _perf_errs([("t.md", "ac 档约 **118 秒 / 132 条**\n")], _PERF)[0]
        _good = _perf_errs([("t.md", _perf_good())], _PERF)[0]
        # 没锚点的行（如 B 类 81 条）不该被误抓
        _skip = _perf_errs([("t.md", "B 类 VGC 命中 81 条，约 51 秒\n")], _PERF)[0]
        return bool(_bad) and not _good and not _skip
    if not _perf_neg():
        errs.append("耗时/条数区间对账退化")

    # §八 索引：建了节没进表 / 表多一行 / 没标签 / 重号 必抓（2026-12-31 加）
    if not _sec8_neg():
        errs.append("§八 索引对账退化")

    # 命令前缀：行首裸 python 必抓、行内 `python _batch1/...`（表格里的引用）不误报（2027-01-01 加）
    if not (bool(_bare_py_errs([("SOP_采集.md", '```bash\npython _batch1/daily.py\n```\n')]))
            and not _bare_py_errs([("SOP_采集.md", '```bash\n"$SYS" _batch1/daily.py\n```\n')])
            and not _bare_py_errs([("README.md", "| x | `python _batch1/check_sop.py` → 25/25 |\n")])):
        errs.append("命令前缀对账退化")

    # 最后核对日期：缺失 / 未来 / 非法日期必抓，正常不误报（2027-01-01 加）
    _T = dt.date(2027, 1, 1)
    if not (not _lastchk_errs("> **最后核对：2027-01-01**\n", _T)[0]
            and bool(_lastchk_errs("# 标题\n没有日期\n", _T)[0])
            and bool(_lastchk_errs("> 最后核对：2999-01-01\n", _T)[0])
            and bool(_lastchk_errs("> 最后核对：2027-13-40\n", _T)[0])):
        errs.append("最后核对日期对账退化")

    # §8.17 快照：改坏一个数必抓、原样不误报（2027-01-01 加）
    if _spr_line:
        _t, _sp, _med, _ge, _ns, _so, _dist = _spr_line.split("|")
        _spr_good = (f"{_sp} 张可算，中位 {_med}%，{_ge} 张 ≥20%；已知覆盖 {_sp}/{_t}（{_dist}）；"
                     f"剩下 {_ns} 张里 {_so} 张只有 1 条香港报价")
        if not (not _spread_errs(_spr_good, _spr_line)
                and bool(_spread_errs(_spr_good.replace(f"{_sp} 张可算", f"{int(_sp) - 1} 张可算"), _spr_line))):
            errs.append("§8.17 快照对账退化")

    # 台账条数：写错必抓（2027-01-01 加）
    if _tg_n is not None:
        if not (not _targets_errs(f"当前台账 **{_tg_n} 张**", _tg_n)
                and bool(_targets_errs(f"当前台账 **{_tg_n + 9} 张**", _tg_n))):
            errs.append("待补采台账对账退化")

    # §八 类型列：8.8 标成 📖 / 类型写自由文本 必抓（2027-01-01 加）
    _k_good = ("## 八、x\n\n| 小节 | 干什么 | 何时 | 类型 |\n|---|---|---|---|\n"
               "| 8.1 | a | 每天 | 🔁 每日链路 |\n| 8.2 | b | 每天 | 🔁 每日链路 |\n"
               "| 8.8 | c | 每天 | 🔁 每日链路 |\n\n### 8.1 【每日】a\n\nx\n\n## 九、y\n")
    if not (not _sec8_kind_errs(_k_good)[0]
            and bool(_sec8_kind_errs(_k_good.replace("| 8.8 | c | 每天 | 🔁 每日链路 |",
                                                    "| 8.8 | c | 每天 | 📖 口径 |"))[0])
            and bool(_sec8_kind_errs(_k_good.replace("| 8.2 | b | 每天 | 🔁 每日链路 |",
                                                    "| 8.2 | b | 每天 | 每日 |"))[0])):
        errs.append("§八 类型列对账退化")
    return errs


_st_self = selftest()
results.append(("校验器自检", not _st_self))
print(f"{'✓' if not _st_self else '✗'} 校验器自检: 13 项负向断言"
      + ("" if not _st_self else f" | 退化: {', '.join(_st_self)}"))
if _st_self:
    print("    ✗ check_sop 自身已失效 —— 下面的结果不可信，先修本文件再跑。")
    print("\n自检失败，停止：校验器逻辑可能已被改坏，不能给出「通过」结论。")
    sys.exit(1)

if MISSING_DOCS and len(MISSING_DOCS) < len(SOP_FILES):
    results.append(("SOP 文档齐全", False))
    print("✗ SOP 文档齐全: 缺 " + ", ".join(MISSING_DOCS))

ok_n = sum(1 for _, ok in results if ok)
print("\n" + "=" * 52)
print(f"SOP 一致性: {ok_n}/{len(results)} 通过")
bad = [name for name, ok in results if not ok]
if bad:
    print("漂移项: " + " / ".join(bad))
    if FIXES:
        by_file = {}
        for rel, ln, newline in FIXES:
            by_file.setdefault(rel, {})[ln] = newline
        for rel, changes in by_file.items():
            lines_all = dict(DOCS)[rel].splitlines()
            for ln, newline in changes.items():
                lines_all[ln - 1] = newline
            io.open(os.path.join(ROOT, rel), "w", encoding="utf8", newline="").write(
                "\n".join(lines_all).replace("\n", "\r\n") + "\r\n")
        print(f"\n已自动修复 {len(FIXES)} 行（{[f'{r}:{l}' for r, l, _ in FIXES][:6]}），请再跑一次确认")
    else:
        print("\n改完代码后请同步 SOP 对应章节 + 版本变更表。")
    sys.exit(1)
print("文档与数据一致 ✓")
