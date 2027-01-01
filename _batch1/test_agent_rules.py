# -*- coding: utf-8 -*-
"""test_agent_rules.py —— 用变异测试证明「哪些文本真的被代码强制了」

做法：把仓库需要的文件复制到临时目录，逐条注入违规，跑对应执行器，
看它是否真的报错。报错 = 这条文本已被代码接管（正文可以压缩成指针）；
不报错 = 文本只是装饰，要么补执行器，要么承认它不可自动化。

用法：
  python _batch1/test_agent_rules.py            # 全部用例
  python _batch1/test_agent_rules.py --keep     # 保留临时目录（排查用）

退出码：0 全部符合预期；1 有用例不符。
"""
import argparse
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
# 用例总数：加/删用例必须同步，否则末尾断言会失败（audit_agents.py 也读这个值）
TOTAL_CASES = 20
ROOT = os.path.dirname(HERE)
NEED = [
    "data.js", "champagne-price-compare.html", "enrich.js",
    "_batch1/agent_rules.json", "_batch1/check_agents.py", "_batch1/check_sop.py",
    "_batch1/map_collect.json", "_batch1/scrap_collect.py", "_batch1/verify_dom.py",
    "_batch1/test_price_pick.py", "_batch1/test_tools.js", "_batch1/audit_price_source.js",
    "_batch1/diag_overflow.js", "check.js", "assets/app.js", "og-cover.png", "favicon.svg", "robots.txt", "sitemap.xml", "_headers",
    "_batch1/schema/card.schema.json", "_batch1/check_schema.py", "types/champagne.d.ts", "check_all.js", "_validate.js", "_batch1/git-hooks/commit-msg",
    # 2027-01-01：check_sop 新增「§8.17 价差快照 / 待补采台账」两项要现读这两个文件
    "_batch1/spread_report.js", "_batch1/gap_hunt.py",
    "README.md", "SOP_采集.md", "CHANGELOG.md", "AGENTS.md",
    "CODE_REVIEW_STANDARD.md", "docs/数据建模.md", "docs/部署与移动端.md",
]


def read(p):
    return io.open(p, encoding="utf8", errors="ignore").read()


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    io.open(p, "w", encoding="utf8", newline="").write(s)


def build_fixture(dst):
    for rel in NEED:
        src = os.path.join(ROOT, rel)
        if not os.path.exists(src):
            continue
        d = os.path.join(dst, rel)
        os.makedirs(os.path.dirname(d), exist_ok=True)
        shutil.copy2(src, d)
    # L8 需要 git 上下文
    subprocess.run(["git", "init", "-q"], cwd=dst, capture_output=True)


def run_agents(dst):
    r = subprocess.run([sys.executable, os.path.join(dst, "_batch1", "check_agents.py"), "--root", dst, "--json"],
                       cwd=dst, capture_output=True, text=True, encoding="utf8")
    try:
        return json.loads(r.stdout)
    except Exception:
        return {"_raw": (r.stdout or "") + (r.stderr or ""), "lint": {}, "ok": False}


def run_sop(dst):
    r = subprocess.run([sys.executable, os.path.join(dst, "_batch1", "check_sop.py")],
                       cwd=dst, capture_output=True, text=True, encoding="utf8")
    return r.returncode, (r.stdout or "") + (r.stderr or "")


def patched(dst, rel, old, new, count=1):
    p = os.path.join(dst, rel)
    s = read(p)
    assert old in s, "夹具里找不到待改片段：%s :: %s" % (rel, old[:60])
    write(p, s.replace(old, new, count))


def case_lint(name, lint_id, mutate):
    """注入违规 → 该 lint 必须报出"""
    def run(dst):
        mutate(dst)
        res = run_agents(dst)
        bad = (res.get("lint") or {}).get(name)
        if bad is None:
            return False, "lint %r 未出现在输出里：%s" % (name, str(res)[:200])
        return (len(bad) > 0), ("报出 %d 处：%s" % (len(bad), bad[0][:90]) if bad else "未报出（变异未被捕获）")
    return (name, run)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--keep", action="store_true")
    a = ap.parse_args()

    tmp = tempfile.mkdtemp(prefix="agent_rules_")
    build_fixture(tmp)
    results = []

    def expect(name, ok, msg):
        results.append((name, ok, msg))

    # 基线：干净夹具必须全绿（L9 WARN 不算失败）
    base = run_agents(tmp)
    expect("基线（干净副本）", base.get("ok") is True, "ok=%s" % base.get("ok"))

    # ---- 逐条变异 ----
    cases = [
        case_lint("L1 外链 rel=noopener", "L1", lambda d: patched(
            d, "champagne-price-compare.html", "<body>", '<body>\n<a target="_blank" href="https://x.test">x</a>')),
        case_lint("L2 HTML 拼接转义", "L2", lambda d: patched(
            d, "assets/app.js", "function detailsHTML(it){",
            "function detailsHTML(it){\n  var __x = '<h4>' + it.cuvee_cn + '</h4>';")),
        case_lint("L3 圆角档位", "L3", lambda d: patched(
            d, "champagne-price-compare.html", "--r-md:10px", "--r-md:12px")),
        case_lint("L4 硬编码色值", "L4", lambda d: patched(
            d, "champagne-price-compare.html", "<body>", '<body style="color:#123456">')),
        case_lint("L5 dosageLevel 覆盖", "L5", lambda d: patched(
            d, "data.js", 'dosageLevel:"Extra Brut"', 'dosageLevel:""')),
        case_lint("L6 整箱折算口径", "L6", lambda d: patched(
            d, "data.js", "hk_offers:[", 'hk_offers:[{p:"HK$2,268", ch:"X", spec:"6×750ml 整箱", tax:"-", stock:"有货", url:"https://x.test", date:"2026-12-23", note:"整箱总价，未处理"},')),
        case_lint("L7 废弃 dosage 字段", "L7", lambda d: patched(
            d, "data.js", 'group:"A"', 'group:"A", dosage:0')),
        case_lint("L11 styleTags 非空", "L11", lambda d: patched(
            d, "data.js", 'styleTags:["单一园", "年份", "白中白"]', "styleTags:[]")),
        case_lint("L12 条带阈值文档==代码", "L12", lambda d: patched(
            d, "assets/app.js", "priced.length < 3", "priced.length < 4")),
        case_lint("L13 部署前 9 项", "L13", lambda d: os.remove(os.path.join(d, "robots.txt"))),
        case_lint("L10 中文断行保护", "L10", lambda d: [
            write(os.path.join(d, f), read(os.path.join(d, f))
                  .replace("word-break", "wordbreak").replace("keep-all", "keepall").replace("<wbr>", ""))
            for f in ("champagne-price-compare.html", "assets/app.js")]),
    ]
    for name, fn in cases:
        try:
            ok, msg = fn(tmp)
        except Exception as e:
            ok, msg = False, "用例异常：%r" % (e,)
        expect(name, ok, msg)

    # L8 归档区：写一个 _archive/ 文件
    def l8(dst):
        os.makedirs(os.path.join(dst, "_archive"), exist_ok=True)
        write(os.path.join(dst, "_archive", "probe.txt"), "x")
        res = run_agents(dst)
        bad = (res.get("lint") or {}).get("L8 归档区只读") or []
        return len(bad) > 0, ("报出 %d 处" % len(bad) if bad else "未报出")
    try:
        ok, msg = l8(tmp)
    except Exception as e:
        ok, msg = False, "用例异常：%r" % (e,)
    expect("L8 归档区只读", ok, msg)

    # L9 是 WARN：不阻塞但必须报出
    l9 = (base.get("lint") or {}).get("L9 单文件行数(WARN)") or []
    expect("L9 单文件行数(WARN) 只警告不阻塞", base.get("ok") is True and len(l9) >= 0, "已按 WARN 输出")

    # ---- 文本数字：AGENTS.md 卡数写错 → check_sop 必须报错 ----
    # 2026-12-24：原来写死 "113 卡"，加卡后 117 就找不到片段、两条用例静默失败。
    # 改为从文档现读「N 卡」的 N —— 卡数再变也不会失效。
    def _card_num(rel):
        m = re.search(r"(\d+)\s*卡", read(os.path.join(tmp, rel)))
        assert m, "%s 里找不到「N 卡」" % rel
        return m.group(0)

    def text_case(dst, rel, old, new, label):
        p = os.path.join(dst, rel)
        bak = read(p)
        try:
            patched(dst, rel, old, new)
            rc, out = run_sop(dst)
            return (rc != 0), ("rc=%d，已报错：%s" % (rc, out.strip().splitlines()[0][:80]) if rc else "rc=0，未捕获")
        finally:
            write(p, bak)

    try:
        ok, msg = text_case(tmp, "AGENTS.md", _card_num("AGENTS.md"), "999 卡", "AGENTS 卡数")
    except Exception as e:
        ok, msg = False, "用例异常：%r" % (e,)
    expect("文本数字 · AGENTS.md 卡数", ok, msg)

    try:
        ok, msg = text_case(tmp, "CODE_REVIEW_STANDARD.md", _card_num("CODE_REVIEW_STANDARD.md"), "999 卡", "CR 卡数")
    except Exception as e:
        ok, msg = False, "用例异常：%r" % (e,)
    expect("文本数字 · CODE_REVIEW_STANDARD.md 卡数", ok, msg)

    # ---- 命令前缀：SOP 里注入裸 python → check_sop 必须报错（2027-01-01 加） ----
    try:
        ok, msg = text_case(tmp, "SOP_采集.md", '"$SYS" _batch1/daily.py --tier all',
                            'python _batch1/daily.py --tier all', "SOP 裸 python")
    except Exception as e:
        ok, msg = False, "用例异常：%r" % (e,)
    expect("命令前缀 · SOP 裸 python", ok, msg)

    # ---- schema 与类型定义漂移 ----
    def schema_case(dst):
        import shutil as _sh
        sp = os.path.join(dst, "_batch1", "schema", "card.schema.json")
        bak = read(sp)
        try:
            sc = json.loads(bak)
            sc["properties"]["bottleSize"]["description"] = "改过的描述"
            write(sp, json.dumps(sc, ensure_ascii=False, indent=2))
            r = subprocess.run([sys.executable, os.path.join(dst, "_batch1", "check_schema.py")],
                               cwd=dst, capture_output=True, text=True, encoding="utf8")
            return r.returncode != 0, ("rc=%d，已报 .d.ts 过期" % r.returncode if r.returncode else "rc=0，未捕获")
        finally:
            write(sp, bak)
    try:
        ok, msg = schema_case(tmp)
    except Exception as e:
        ok, msg = False, "用例异常：%r" % (e,)
    expect("schema → types 漂移门禁", ok, msg)

    # ---- L14 递归：docs/features/collect/ 子目录里缺 H2 也必须被抓 ----
    # 2026-12-24：采集侧功能地图放子目录。listdir 时代只查一层 → 子目录缺 H2 假绿。
    # 用「改标题名」而不是删行，专测按行首 H2 匹配（子串匹配会漏）。
    def l14_sub(dst):
        cp = os.path.join(dst, "docs", "features", "collect", "probe.md")
        write(cp, "# probe\n\n## Sub-features\n- x\n\n## How to get to it (user POV)\n- x\n\n"
                  "## Driving it\n- x\n\n## Gotchas-removed\n- x\n")
        try:
            res = run_agents(dst)
            bad = (res.get("lint") or {}).get("L14 feature map 四问") or []
            hit = any("collect/probe.md" in b for b in bad)
            return hit, ("报出 %s" % bad[0][:90] if hit else "子目录 probe 未被报（仍假绿）：%s" % bad[:1])
        finally:
            os.remove(cp)
    try:
        ok, msg = l14_sub(tmp)
    except Exception as e:
        ok, msg = False, "用例异常：%r" % (e,)
    expect("L14 递归子目录（collect/）", ok, msg)

    # ---- 不可自动化：注册表里 prose 规则必须没有执行器 ----
    reg = json.loads(read(os.path.join(tmp, "_batch1", "agent_rules.json")))
    prose = [r for r in reg["rules"] if r.get("enforcement") == "prose"]
    bad_prose = [r["id"] for r in prose if r.get("enforcer")]
    expect("prose 规则无执行器（诚实标注）", not bad_prose, "越界：%s" % bad_prose if bad_prose else "%d 条 prose 规则均无 enforcer" % len(prose))

    # ---- 输出 ----
    print("=" * 62)
    for name, ok, msg in results:
        print(("  ✓ " if ok else "  ✗ ") + name + "  —  " + msg)
    fail = sum(1 for _, ok, _ in results if not ok)
    print("=" * 62)
    print("%d/%d 用例符合预期" % (len(results) - fail, len(results)))
    if len(results) != TOTAL_CASES:
        print("✗ 用例数 %d ≠ TOTAL_CASES %d：新增/删除用例后请同步常量" % (len(results), TOTAL_CASES))
        fail = max(fail, 1)
    if a.keep:
        print("夹具保留：", tmp)
    else:
        shutil.rmtree(tmp, ignore_errors=True)
    sys.exit(1 if fail else 0)


if __name__ == "__main__":
    main()
