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
import io, os, re, sys, json, glob, subprocess, ast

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
# 2026-12-26：加 `总 N` 变体 —— §8.17 写「（总 107 不变）」而卡数是 117，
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
        for _m in re.finditer(r"(?:check_all|全量|快速验证)[^。\n|]{0,30}?(\d+)\s*项", _line):
            hits += 1
            if _m.group(1) != str(ca_n):
                errs.append(f"{_ln} 行「{_m.group(1)} 项」")
    return errs, hits


_ca_src = io.open(os.path.join(ROOT, "check_all.js"), encoding="utf8").read()
_ca_n = len(re.findall(r"^\s{2}\[", _ca_src, re.M))
_ca_errs, _ca_hits = _ca_nums(sop, _ca_n)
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
    return errs


_st_self = selftest()
results.append(("校验器自检", not _st_self))
print(f"{'✓' if not _st_self else '✗'} 校验器自检: 6 项负向断言"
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
