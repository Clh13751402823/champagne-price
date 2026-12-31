#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
daily.py —— 一条命令跑完每日采集 + diff 对比 + 生成日报
用法：
  SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
  "$SYS" daily.py                    # 默认 ac 档（A+C 并行，约 70 秒）
  "$SYS" daily.py --tier all         # 全量 A+B+C
  "$SYS" daily.py --date 2026-12-13  # 指定日期（默认今天）
产出：
  _batch1/collect_scrapling_<日期>_<tier>.json   采集原始数据（次日基线）
  _batch1/diff_<日期>.md                         纯涨跌清单
  每日采集_<日期>.md                              日报（项目根目录，七节结构）
基线：自动找 _batch1/ 下最近一次同档采集 JSON（排除当天）。
"""
import argparse, glob, json, os, re, subprocess, sys, time
from datetime import date as _date

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

import scrap_collect as sc
from diff_collect import load, diff, parse_price, norm_title


def find_prev(day, tier):
    """找最近一次同档基线（排除当天），返回 (path, date_str) 或 (None, None)"""
    pat = os.path.join(HERE, f"collect_scrapling_*_{tier}.json")
    cands = []
    for p in glob.glob(pat):
        m = re.search(r"collect_scrapling_(\d{4}-\d{2}-\d{2})_", os.path.basename(p))
        if m and m.group(1) < day:  # 只取早于当天的（排除当天重跑 + 未来日期）
            cands.append((m.group(1), p))
    if not cands:
        return None, None
    cands.sort()
    return cands[-1][1], cands[-1][0]


def run_collect(tier, day, max_urls, force_c):
    """执行采集，返回 (products, gaps, seconds)"""
    from concurrent.futures import ThreadPoolExecutor
    t0 = time.time()
    if tier in ("all", "ac"):
        with ThreadPoolExecutor(max_workers=3) as ex:
            fa = ex.submit(sc.collect_a, day)
            fc = ex.submit(sc.collect_c, day, max_urls, force_c, tier == "all" or force_c)
            fb = ex.submit(sc.collect_b, day) if tier == "all" else None
            a, ga = fa.result(); c, gc = fc.result()
            b, gb = fb.result() if fb else ([], [])
        return a + b + c, ga + gb + gc, time.time() - t0
    if tier == "A":
        p, g = sc.collect_a(day)
    elif tier == "B":
        p, g = sc.collect_b(day)
    else:
        p, g = sc.collect_c(day, max_urls, force_c, tier == "all" or force_c)
    return p, g, time.time() - t0


def write_diff_md(path, day, prev_day, rows, today_n, prev_n):
    """涨跌清单 md"""
    up, down, new, gone, flat, tiny = rows
    L = [f"# 变动对比 · {day} vs {prev_day}", "",
         f"> 今日 {today_n} 条 vs 基线 {prev_n} 条 ｜ 涨 {len(up)} / 跌 {len(down)} / 新增 {len(new)} / 消失 {len(gone)} / 持平 {len(flat)} / 微调 {len(tiny)}", ""]
    L += [f"## 一、涨（{len(up)}）", ""]
    if up:
        L += ["| 渠道 | 酒款 | 旧价 → 新价 | 幅度 | url |", "|---|---|---|---|---|"]
        for p, pp, tp, pct in sorted(up, key=lambda x: -(x[3] or 0)):
            L.append(f"| {p.get('site')} | {p.get('title','')[:40]} | {pp} → {tp} | {pct:+}% | {p.get('url','')} |")
    else:
        L.append("无")
    L += ["", f"## 二、跌（{len(down)}）", ""]
    if down:
        L += ["| 渠道 | 酒款 | 旧价 → 新价 | 幅度 | url |", "|---|---|---|---|---|"]
        for p, pp, tp, pct in sorted(down, key=lambda x: (x[3] or 0)):
            L.append(f"| {p.get('site')} | {p.get('title','')[:40]} | {pp} → {tp} | {pct:+}% | {p.get('url','')} |")
    else:
        L.append("无")
    L += ["", f"## 三、新增在售（{len(new)}）", ""]
    if new:
        L += ["| 渠道 | 酒款 | 今日价 | url |", "|---|---|---|---|"]
        for p, tp in new:
            L.append(f"| {p.get('site')} | {p.get('title','')[:40]} | {tp} | {p.get('url','')} |")
    else:
        L.append("无")
    L += ["", f"## 四、消失 / 疑似下架（{len(gone)}）", "",
          "> 基线有、今日无。**需人工复核**：可能是下架，也可能是采集失败（见缺口）。", ""]
    if gone:
        L += ["| 渠道 | 酒款 | 基线 url |", "|---|---|---|"]
        for p in gone:
            L.append(f"| {p.get('site')} | {p.get('title','')[:40]} | {p.get('url','')} |")
    else:
        L.append("无")
    L += ["", f"## 五、微调（{len(tiny)}，<0.5% 不报涨跌）", ""]
    if tiny:
        _st = {}
        for p, pp, tp, pct in tiny:
            _k = p.get("site", "")
            _st.setdefault(_k, []).append((pp, tp, pct))
        L.append("> 价格源按汇率/含税重算导致的微小变化，**非市场变动**，不逐条列出。")
        L += ["", "| 渠道 | 条数 | 幅度区间 |", "|---|---|---|"]
        for _k, _v in sorted(_st.items(), key=lambda x: -len(x[1])):
            _pcts = [x[2] for x in _v if x[2] is not None]
            _rng = f"{min(_pcts):+.1f}% ~ {max(_pcts):+.1f}%" if _pcts else "—"
            L.append(f"| {_k} | {len(_v)} | {_rng} |")
    else:
        L.append("无")
    with open(path, "w", encoding="utf8") as f:
        f.write("\n".join(L) + "\n")


def load_cards_meta():
    """从 data.js 读卡元信息（用 node 解析，避免 js 语法）"""
    import subprocess
    js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
          "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
          "console.log(JSON.stringify(c.__D.map(x=>({id:x.id,h:x.house_en||'',c:x.cuvee_en||''}))));")
    try:
        out = subprocess.run(["node", "-e", js, os.path.join(ROOT, "data.js")],
                             capture_output=True, text=True, timeout=60).stdout
        return json.loads(out)
    except Exception:
        return []


def detect_new_items(products):
    """找"有货 + 已知酒庄 + 未收录"的款。等货自动补卡的入口。"""
    cards = load_cards_meta()
    if not cards:
        return []
    houses = {c["h"] for c in cards if c["h"]}
    STOP = {"grande", "vintage", "collection", "blanc", "brut", "rose", "cuvee", "extra", "premier"}
    out = []
    for p in products:
        if not p.get("available"):
            continue
        t = (p.get("title") or "").lower()
        hh = next((h for h in houses if h.lower() in t), None)
        if not hh:                      # 非关注酒庄，不报
            continue
        matched = False
        for c in cards:
            if c["h"] != hh:
                continue
            words = [w for w in re.split(r"[\-\s]+", c["id"].lower())
                     if len(w) >= 4 and w not in STOP]
            if words and sum(1 for w in words if w in t) >= max(1, len(words) - 1):
                matched = True
                break
        if not matched:
            out.append({"house": hh, "title": p.get("title", ""), "price": p.get("price"),
                        "site": p.get("site", ""), "url": p.get("url", "")})
    # 同款去重（保留最低价那条）
    best = {}
    for o in out:
        k = _new_key(o)
        if k not in best or (o["price"] and best[k]["price"] and
                             _num(o["price"]) < _num(best[k]["price"])):
            best[k] = o
    return list(best.values())


# ── 第七节候选的「连续在列」计数 + 自动归档（2026-12-31） ────────────────
# 起因：12-23 起第七节每天都是同一批 17 条，第八节也被这 17 条占满，
# 真正新出现的 1-2 条被淹掉。规则：连续 NEW_ITEM_DAYS 次采集都在列、
# 且没人建卡 → 写进 new_item_ignore.json（款名 + 原因 + 起始日），
# 日报只展开「新出现」的，其余折叠成一行。删掉 json 里对应条目即可恢复。
NEW_ITEM_SEEN = os.path.join(HERE, "new_item_seen.json")
NEW_ITEM_IGNORE = os.path.join(HERE, "new_item_ignore.json")
NEW_ITEM_DAYS = 3
# 第四节：同站消失 ≥N 条就归为「疑似采集失败/限流」，不再逐条列（见 write_daily_md）
GONE_SITE_MIN = 3


def _new_key(o):
    """同款去重键：标题压空白后取前 40 字（与 detect_new_items 的去重口径一致）"""
    return re.sub(r"\s+", " ", (o.get("title") or "").lower())[:40]


def _load_json(path, default):
    try:
        with open(path, encoding="utf8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def _dump_json(path, obj):
    with open(path, "w", encoding="utf8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)


def update_new_item_state(day, prev_day, new_items, write=True):
    """更新候选的连续在列计数，返回 (fresh, archived)。

    fresh    = 新出现（days < NEW_ITEM_DAYS 且不在忽略表）→ 第七节展开列出
    archived = 已归档（连续 ≥3 次在列，或已在忽略表）→ 第七节只计数
    同日重跑不重复计数；中间断了一天（基线不是上一次快照）则从头数。
    """
    st = _load_json(NEW_ITEM_SEEN, {})
    seen = st.get("items", {}) if isinstance(st, dict) else {}
    ig = _load_json(NEW_ITEM_IGNORE, {})
    if not isinstance(ig, dict):
        ig = {}
    ign = ig.setdefault("items", {})
    fresh, archived, today = [], [], set()
    for o in new_items:
        k = _new_key(o)
        today.add(k)
        old = seen.get(k) or {}
        if old.get("last") == day:                       # 同日重跑：沿用，不累加
            days, first = old.get("days", 1), old.get("first", day)
        elif old.get("arch") and k not in ign:           # 人工从忽略表删掉 → 恢复候选，重新计数
            days, first = 1, day
        elif old and prev_day and old.get("last") == prev_day:
            days, first = old.get("days", 1) + 1, old.get("first", day)
        else:
            days, first = 1, day
        seen[k] = {"house": o.get("house", ""), "title": (o.get("title") or "")[:60],
                   "site": o.get("site", ""), "first": first, "last": day, "days": days,
                   "arch": k in ign}
        if k in ign or days >= NEW_ITEM_DAYS:
            if k not in ign:
                ign[k] = {"house": o.get("house", ""), "title": (o.get("title") or "")[:60],
                          "since": first,
                          "reason": f"连续 {days} 次采集在列未建卡（{first} 起），自动归档"}
            archived.append(o)
        else:
            fresh.append(o)
    seen = {k: v for k, v in seen.items() if k in today}   # 不在列的重新计数
    if write:
        _dump_json(NEW_ITEM_SEEN, {"_doc": "第七节候选的连续在列计数；daily.py 自动维护，不用手改",
                                   "items": seen})
        if ign:
            _dump_json(NEW_ITEM_IGNORE, {
                "_doc": "第七节「未收录但有货」的归档表：连续 3 次在列且未建卡自动写入。"
                        "删掉某条即恢复为待加卡候选；也可手工加条目（键=标题前 40 字小写）。",
                "items": ign})
    return fresh, archived


def _num(v):
    m = re.search(r"[\d,]+(?:\.\d+)?", str(v))
    return float(m.group(0).replace(",", "")) if m else 1e9


def write_daily_md(path, day, tier, tier_label, products, gaps, secs, prev_day, rows):
    """日报（七节，对齐 每日采集_2026-12-11.md 结构）"""
    up, down, new, gone, flat, tiny = rows if rows else ([], [], [], [], [], [])
    by_site = {}
    for p in products:
        by_site[p["site"]] = by_site.get(p["site"], 0) + 1
    methods = {}
    for p in products:
        m = (re.search(r"\((json-ld|inline-json|regex)\)", p.get("note", "")) or [None, "products.json"])[1]
        methods[m] = methods.get(m, 0) + 1
    L = [f"# 每日采集报告 · {day}", "",
         f"> 档位：`--tier {tier}`（{tier_label}）｜ 耗时 {secs:.0f} 秒 ｜ 命中 {len(products)} 条 ｜ 缺口 {len([g for g in gaps if not g.get('kind')])}",
         f"> 基线：{prev_day or '无（首次采集，仅出当日快照）'}", "",
         "## 一、采集概览", "",
         "| 站点 | 条数 |", "|---|---|"]
    for s, n in sorted(by_site.items(), key=lambda x: -x[1]):
        L.append(f"| {s} | {n} |")
    L += ["", f"价格提取方法分布：{json.dumps(methods, ensure_ascii=False)}",
          "", "## 二、变动清单", ""]
    if prev_day:
        if up or down:
            L += ["| 渠道 | 酒款 | 旧价 → 新价 | 幅度 | url |", "|---|---|---|---|---|"]
            for p, pp, tp, pct in sorted(up, key=lambda x: -(x[3] or 0)):
                L.append(f"| {p.get('site')} | {p.get('title','')[:38]} | {pp} → {tp} | **{pct:+}%** | {p.get('url','')} |")
            for p, pp, tp, pct in sorted(down, key=lambda x: (x[3] or 0)):
                L.append(f"| {p.get('site')} | {p.get('title','')[:38]} | {pp} → {tp} | {pct:+}% | {p.get('url','')} |")
            L += ["", f"**确认变动：涨 {len(up)} / 跌 {len(down)}。** 完整清单见 `_batch1/diff_{day}.md`"]
        else:
            L.append(f"**本轮无涨跌**（涨 0 / 跌 0，持平/无法判 {len(flat)}）。")
        if tiny:
            _st = {}
            for _p, _pp, _tp, _pct in tiny:
                _st[_p.get("site", "")] = _st.get(_p.get("site", ""), 0) + 1
            L.append("")
            L.append(f"> 另有 **{len(tiny)} 条 <0.5% 微调**（"
                     + "、".join(f"{k} {v} 条" for k, v in sorted(_st.items(), key=lambda x: -x[1]))
                     + "），属价格源重算，不计入涨跌。")
    else:
        L.append("首次采集无基线，仅出当日快照。")
    L += ["", f"## 三、新增在售（{len(new)}）", ""]
    if new:
        L += ["| 渠道 | 酒款 | 今日价 | url |", "|---|---|---|---|"]
        for p, tp in new[:40]:
            L.append(f"| {p.get('site')} | {p.get('title','')[:38]} | {tp} | {p.get('url','')} |")
        if len(new) > 40:
            L.append(f"| … | 其余 {len(new)-40} 条见 diff 文件 | | |")
    else:
        L.append("无")
    # 2026-12-24：缺口分「真失败」和「已知跳过」。原来 price.com.hk 等 C_SKIP 站点
    # 每天都以"缺口"身份出现 9 条，把真正的采集失败淹没了。
    _real = [g for g in gaps if not g.get("kind")]
    _skip = [g for g in gaps if g.get("kind")]
    # 2026-12-31：第四节按站聚合。gone 里同一站 ≥3 条，基本是整站采集失败/限流
    # （12-25 hkonline 12 条、12-31 kingswine 5 条），逐条列会让人以为大批下架。
    _gsite = {}
    for p in gone:
        _gsite.setdefault(p.get("site", ""), []).append(p)
    _susp = {s: v for s, v in _gsite.items() if len(v) >= GONE_SITE_MIN}
    _scat = [p for s, v in _gsite.items() if s not in _susp for p in v]
    _gap_ch = {g.get("channel") for g in _real}
    L += ["", f"## 四、下架 / 无货（{len(gone)}）", "",
          "> 基线有今日无，**需人工复核**（可能下架，也可能采集失败，对照第五节缺口）。", ""]
    if _susp:
        L += ["**⚠ 疑似采集失败 / 限流（同站 ≥%d 条，先别当市场判断）**" % GONE_SITE_MIN, "",
              "| 渠道 | 条数 | 该站在第五节 |", "|---|---|---|"]
        for s, v in sorted(_susp.items(), key=lambda x: -len(x[1])):
            L.append(f"| {s} | {len(v)} | {'已报缺口' if s in _gap_ch else '无缺口 → 看是否限流'} |")
        L.append("")
    if _scat:
        L += [f"**零散消失（{len(_scat)} 条，逐条核实）**", "", "| 渠道 | 酒款 |", "|---|---|"]
        for p in _scat[:30]:
            L.append(f"| {p.get('site')} | {p.get('title','')[:40]} |")
        if len(_scat) > 30:
            L.append(f"| … | 其余 {len(_scat)-30} 条 |")
    elif not _susp:
        L.append("无")
    L += ["", f"## 五、未采集 / 缺口（{len(_real)}）", ""]
    if _real:
        L += ["| 渠道 | 原因 |", "|---|---|"]
        for g in _real:
            L.append(f"| {g.get('channel')} | {g.get('reason','')[:80]} |")
    else:
        L.append("无缺口")
    if _skip:
        _by = {}
        for g in _skip:
            _by.setdefault(g["channel"], []).append(g.get("kind"))
        L += ["", f"> **已跳过 {len(_skip)} 条**（不计入缺口）："
              + "、".join(f"{k}×{len(v)}" for k, v in sorted(_by.items()))
              + "。站点级限制见 SOP §八 开头的「C 类已知缺口」表，慢站见 `--tier all`。"]
    L += ["", "## 六、原始数据留档（`_batch1/`）", "",
          f"| 文件 | 内容 |", "|---|---|",
          f"| `collect_scrapling_{day}_{tier}.json` | 今日 {len(products)} 条原始数据（次日基线） |",
          f"| `diff_{day}.md` | 涨跌对比完整清单 |",
          "", ]
    # 第七节：未收录但有货（等货自动补卡的入口）
    try:
        _new_all = detect_new_items(products)
    except Exception:
        _new_all = []
    try:
        _new, _arch = update_new_item_state(day, prev_day, _new_all)
    except Exception:                      # 状态文件写失败不能拖垮日报
        _new, _arch = _new_all, []
    L += [f"## 七、未收录但有货（新 {len(_new)} · 已归档 {len(_arch)}）", "",
          "> 已知酒庄的新款/新批次，有货但 data.js 还没有对应卡。要加卡按 `改酒款提示词_给自己.md` 走。",
          ""]
    if _new:
        L += ["| 酒庄 | 采集价 | 渠道 | 商品 |", "|---|---|---|---|"]
        for o in _new[:20]:
            L.append(f"| {o['house']} | {o['price']} | {o['site']} | [{o['title'][:42]}]({o['url']}) |")
        if len(_new) > 20:
            L.append(f"| … | | | 另有 {len(_new)-20} 条 |")
    else:
        L.append("今日无新出现（所有有货的款都已在 data.js 或归档表里）")
    if _arch:
        _ah = {}
        for o in _arch:
            _ah[o["house"]] = _ah.get(o["house"], 0) + 1
        L += ["", f"> **已归档 {len(_arch)} 条**（连续 ≥{NEW_ITEM_DAYS} 次采集在列未建卡，不再逐条列出）："
                  + "、".join(f"{k}×{v}" for k, v in sorted(_ah.items(), key=lambda x: -x[1]))
                  + "。明细见 `_batch1/new_item_ignore.json`，删掉条目即恢复为候选。"]
    # 第八节：数据驱动的待办（2026-12-28 起自动列真实条目，不再写死模板）
    _regex_items = [p for p in products if "(regex)" in (p.get("note") or "")]
    todo = []
    if gone:
        _t = f"**下架/疑似下架 {len(gone)} 条**（第四节）："
        if _susp:
            _t += ("先看站点级波动 —— "
                   + "、".join(f"{s} {len(v)} 条" for s, v in sorted(_susp.items(), key=lambda x: -len(x[1])))
                   + ("（该站第五节已报缺口）" if _gap_ch & set(_susp) else "（对照第五节缺口判断是否限流）")
                   + "；")
        if _scat:
            _t += (f"零散 {len(_scat)} 条逐条核实 —— "
                   + "、".join(f"{p.get('site')} {p.get('title','')[:24]}" for p in _scat[:4])
                   + (" 等" if len(_scat) > 4 else ""))
        todo.append(_t.rstrip("；"))
    else:
        todo.append("下架/疑似下架：今日无")
    if _regex_items:
        todo.append(f"**regex 兜底价 {len(_regex_items)} 条**：下单前复核 —— "
                    + "、".join(f"{p.get('site')} {p.get('title','')[:20]} {p.get('price')}" for p in _regex_items[:6])
                    + (" 等" if len(_regex_items) > 6 else ""))
    else:
        todo.append("regex 兜底价：今日无")
    if _new:
        todo.append(f"**待加卡候选 {len(_new)} 条**（第七节·新出现）：有货且有一手商品页的按 `改酒款提示词_给自己.md` 加卡 —— "
                    + "、".join(f"{o['house']} {o['title'][:26]}（{o['site']}）" for o in _new[:6])
                    + (" 等" if len(_new) > 6 else ""))
    else:
        todo.append("待加卡候选：今日无新出现"
                    + (f"（{len(_arch)} 条连续在列已归档，见 `_batch1/new_item_ignore.json`）" if _arch else ""))
    if _real:
        todo.append(f"**真缺口 {len(_real)} 条**（第五节）："
                    + "；".join(f"{g.get('channel')}：{str(g.get('reason',''))[:40]}" for g in _real[:6])
                    + (" 等" if len(_real) > 6 else ""))
    else:
        todo.append("真缺口：今日无")
    L += ["", "## 八、待人工复核（自动列出）", ""]
    for i, t in enumerate(todo, 1):
        L.append(f"{i}. {t}")
    if _skip:
        L += ["", f"> 另有 {len(_skip)} 条属站点级限制已跳过，不算缺口（见第五节）。"]
    with open(path, "w", encoding="utf8") as f:
        f.write("\n".join(L) + "\n")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tier", default="ac", choices=["ac", "all", "A", "B", "C"])
    ap.add_argument("--date", default=_date.today().isoformat())
    ap.add_argument("--max-urls", type=int, default=40)
    ap.add_argument("--force-c", action="store_true")
    ap.add_argument("--no-push", action="store_true", help="跳过自动 git push（默认有 remote 时推送）")
    ap.add_argument("--pricecomhk-days", type=int, default=7,
                    help="price.com.hk 补采最小间隔天数（默认 7；0 = 每次跑）")
    ap.add_argument("--no-pricecomhk", action="store_true",
                    help="跳过 price.com.hk 补采（默认开：patchright + 本机 Chrome + headless=False + "
                         "persistent context，需 GUI，约 1 分钟/5 个 URL；见 SOP §8.10）")
    args = ap.parse_args()
    day = args.date
    label = {"ac": "A+C 并行·每日主价快档", "all": "A+B+C 全量", "A": "A 类 Shopify",
             "B": "B 类 VGC", "C": "C 类商品页"}[args.tier]

    print(f"=== 每日采集 {day} · tier={args.tier}（{label}）===", flush=True)
    products, gaps, secs = run_collect(args.tier, day, args.max_urls, args.force_c)

    out = os.path.join(HERE, f"collect_scrapling_{day}_{args.tier}.json")
    with open(out, "w", encoding="utf8") as f:
        json.dump({"date": day, "source": f"scrapling_{args.tier}", "count": len(products),
                   "gaps": gaps, "products": products,
                   "disclaimer": "公开一手零售价快照；整箱/老年份标待核；价格与库存以平台页为准"},
                  f, ensure_ascii=False, indent=2)
    _rg = len([g for g in gaps if not g.get("kind")])
    _sg = len(gaps) - _rg
    print(f"\n[1/5] 采集完成：{len(products)} 条 / 缺口 {_rg} / 已跳过 {_sg} / {secs:.0f}s → {os.path.basename(out)}", flush=True)

    # diff
    prev_path, prev_day = find_prev(day, args.tier)
    rows = None
    if prev_path:
        today_l, prev_l = load(out), load(prev_path)
        rows = diff(today_l, prev_l)
        dmd = os.path.join(HERE, f"diff_{day}.md")
        write_diff_md(dmd, day, prev_day, rows, len(today_l), len(prev_l))
        up, down, new, gone, flat, tiny = rows
        print(f"[2/5] diff vs {prev_day}：涨{len(up)} 跌{len(down)} 新增{len(new)} 消失{len(gone)} 微调{len(tiny)} → diff_{day}.md", flush=True)
    else:
        print(f"[2/5] 无 {args.tier} 档历史基线，跳过对比（下次即可对比）", flush=True)

    # 回写 data.js（HTML 数据源）——按 map_collect.json 只写口径一致的卡
    import subprocess
    r = subprocess.run([sys.executable, os.path.join(HERE, "apply_prices.py"),
                        "--date", day, "--tier", args.tier, "--write"],
                       capture_output=True, text=True, timeout=120)
    tail = [x for x in r.stdout.strip().split("\n") if x.strip()][-1:] or ["无输出"]
    print(f"[3/5] data.js 回写：{tail[0]}", flush=True)
    if r.returncode != 0:
        print(f"      ⚠ 回写失败：{r.stderr.strip()[:160]}", flush=True)

    # [3.5/5] price.com.hk 补采（可选）：patchright 过 Turnstile，见 SOP §8.10
    # 放在 apply_prices 之后 —— 它只改"主价来源是 price.com.hk"的 5 个卡，幂等
    if not args.no_pricecomhk:
        # 2026-12-24：连续两天 6/6 全部价格未变（fetch_pricecomhk 只写更低价），
        # 却占 70s/334s（21%）。改为「距上次成功 < N 天则跳过」，默认 7 天。
        _last, _gap = "", 999
        try:
            with open(os.path.join(HERE, "pricecomhk.json"), encoding="utf8") as _f:
                _last = max((x.get("date", "") for x in json.load(_f)), default="")
        except Exception:
            pass
        if _last:
            try:
                _gap = (_date.fromisoformat(day) - _date.fromisoformat(_last)).days
            except ValueError:
                _gap = 999
        if args.pricecomhk_days > 0 and _gap < args.pricecomhk_days:
            print(f"[3.5/5] price.com.hk 补采：距上次 {_gap} 天（阈值 {args.pricecomhk_days}），跳过"
                  f"（--pricecomhk-days 0 可强制）", flush=True)
        else:
            r3 = subprocess.run([sys.executable, os.path.join(HERE, "fetch_pricecomhk.py"), "--write"],
                                capture_output=True, text=True, timeout=900)
            tail3 = [x for x in r3.stdout.strip().split("\n") if x.strip()][-1:] or ["无输出"]
            print(f"[3.5/5] price.com.hk 补采：{tail3[0]}", flush=True)
            if r3.returncode != 0:
                print(f"      ⚠ 补采失败（不影响主流程）：{r3.stderr.strip()[:160]}", flush=True)

    # 价格历史（append + 重建 history.js 供页面 sparkline）
    r2 = subprocess.run([sys.executable, os.path.join(HERE, "history_store.py"),
                         "--record", "--date", day, "--tier", args.tier],
                        capture_output=True, text=True, timeout=120)
    t2 = [x for x in r2.stdout.strip().split("\n") if x.strip()][-1:] or ["无输出"]
    print(f"[4/5] 价格历史：{t2[0]}", flush=True)

    # 日报
    dpath = os.path.join(ROOT, f"每日采集_{day}.md")
    write_daily_md(dpath, day, args.tier, label, products, gaps, secs, prev_day, rows)
    print(f"[5/5] 日报 → {os.path.basename(dpath)}", flush=True)

    # [6/6] 自动部署（有 git remote 才推；失败不阻塞采集）
    if getattr(args, "no_push", False):
        print("[6/6] 部署：已用 --no-push 跳过", flush=True)
    else:
        print("[6/6] 部署：git 推送…", flush=True)
        try:
            st6 = git_deploy(day, args.tier, dpath)
            print("      " + st6["msg"], flush=True)
        except Exception as e:
            print(f"      部署步骤异常（不影响采集）：{str(e)[:100]}", flush=True)

    print(f"\n完成。总耗时 {secs:.0f}s", flush=True)


def git_deploy(day, tier, dpath, root=None):
    """[6/6] 自动部署：add → （真跑 _validate）commit → push。

    返回 {"status": ok|skip|fail, "msg": str}。2026-12-24 从 main 抽出来，
    为了能对真实 git 仓库做回归（见 test_daily_deploy.py）。
    """
    root = root or ROOT
    has_remote = subprocess.run(["git", "remote"], cwd=root,
                                capture_output=True, text=True, timeout=10).stdout.strip()
    if not has_remote:
        return {"status": "skip", "msg": "无 git remote，跳过（配置后 daily.py 会自动推送）"}

    files = ["data.js", "history.js", os.path.basename(dpath)]
    # 2026-12-16: 采集/历史产物也入库（原先只 add data.js/history.js/日报，
    # 漏了这三个 → 每天要手动补）。不存在的跳过：git add 遇失配 pathspec 会整体失败。
    for extra in ["_batch1/price_history.json",
                  f"_batch1/_shopify_{day}.json",
                  f"_batch1/diff_{day}.md"]:
        if os.path.exists(os.path.join(root, extra)):
            files.append(extra)
    # 2026-12-24：日报 `每日采集_*.md` 自 12-14 起在 .gitignore 里，git add 它
    # 会让整条命令返回 1（虽然其余文件仍被暂存）。先剔掉被忽略/不存在的文件，
    # 别让 add 的返回码变噪音；也不该 -f 硬塞被忽略的日报。
    keep = []
    for f in files:
        if not os.path.exists(os.path.join(root, f)):
            continue
        ig = subprocess.run(["git", "check-ignore", "-q", "--", f], cwd=root, timeout=10)
        if ig.returncode != 0:
            keep.append(f)
    ga = subprocess.run(["git", "add", "--"] + keep, cwd=root,
                        capture_output=True, text=True, timeout=30)
    if ga.returncode != 0:
        return {"status": "fail", "msg": "暂存失败：" + (ga.stderr or "").strip()[:120]}

    st = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=root, timeout=30)
    if st.returncode == 0:
        return {"status": "skip", "msg": "无变更，跳过提交"}

    # 2026-12-24 修：commit-msg 钩子（_batch1/git-hooks）要求提交信息含「验证: <命令>」。
    # 原信息只有标题 → 钩子拦截 rc=1，但代码不看返回码照样 push，打印「推送成功」而
    # 实际什么都没提交（12-23 装上钩子起就断了）。钩子要求「本轮真跑过」，所以这里
    # 真跑一次 _validate.js 再把它的输出写进提交信息，不写没跑过的命令。
    vr = subprocess.run(["node", "_validate.js"], cwd=root,
                        capture_output=True, text=True, timeout=120)
    vline = (vr.stdout or "").strip().splitlines()
    vline = vline[-1].strip() if vline else "(无输出)"
    if vr.returncode != 0:
        return {"status": "fail", "msg": "⚠ _validate 未通过，不提交：" + vline[:120]}
    msg = f"daily update {day} ({tier})\n\n验证: node _validate.js → {vline}\n"
    cm = subprocess.run(["git", "commit", "-m", msg], cwd=root,
                        capture_output=True, text=True, encoding="utf8", timeout=60)
    if cm.returncode != 0:
        return {"status": "fail", "msg": "提交失败：" + (cm.stderr or cm.stdout or "").strip()[:160]}
    pr = subprocess.run(["git", "push"], cwd=root,
                        capture_output=True, text=True, encoding="utf8", timeout=180)
    if pr.returncode != 0:
        return {"status": "fail", "msg": "推送失败：" + (pr.stderr or "").strip()[:120]}
    return {"status": "ok", "msg": "推送成功"}


if __name__ == "__main__":
    main()
