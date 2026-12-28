#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""stale_report.py —— 陈旧主价 / 无主价 / 无历史 清单（只读产出，供人工审核映射）

用法：
  "$SYS" _batch1/stale_report.py            # 写 _batch1/陈旧主价清单_<今天>.md
  "$SYS" _batch1/stale_report.py --days 7   # 自定义陈旧阈值（默认 7 天）

只读 data.js / history.js / map_collect.json，不改任何数据、不动映射。
"""
import argparse
import json
import os
import subprocess
import sys
from datetime import date as _date

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

NODE = r"""
const fs=require('fs'),vm=require('vm');
const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync('data.js','utf8')+';globalThis.__D=D;',c);
let H={};try{const c2={};vm.createContext(c2);
vm.runInContext(fs.readFileSync('history.js','utf8')+';globalThis.__H=H;',c2);H=c2.__H;}catch(e){}
const out=c.__D.map(x=>{const h=x.hk||{};return {id:x.id,
  name:[x.house_cn||x.house_en||'',x.cuvee_cn||x.cuvee_en||'',x.vintage||''].join(' ').trim(),
  p:h.p||0, date:h.date||'', m:h.m||'', url:h.url||'',
  hist:(H[x.id]||[]).length}});
process.stdout.write(JSON.stringify(out));
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=7)
    ap.add_argument("--date", default=_date.today().isoformat())
    a = ap.parse_args()
    today = _date.fromisoformat(a.date)

    raw = subprocess.run(["node", "-e", NODE], cwd=ROOT, capture_output=True,
                         text=True, encoding="utf8", timeout=60)
    if raw.returncode != 0:
        print("读取 data.js 失败：" + raw.stderr.strip()[:200])
        return 1
    cards = json.loads(raw.stdout)
    mp = json.load(open(os.path.join(HERE, "map_collect.json"), encoding="utf8")).get("mapping", {})

    priced = [c for c in cards if c["p"]]
    noprice = [c for c in cards if not c["p"]]
    stale, nohist = [], []
    for c in priced:
        try:
            age = (today - _date.fromisoformat(c["date"])).days
        except ValueError:
            age = 9999
        if age > a.days:
            stale.append((c, age))
        if c["hist"] == 0:
            nohist.append(c)
    stale.sort(key=lambda x: (-x[1], x[0]["id"]))

    L = [f"# 陈旧主价 / 无主价 / 无历史 清单 · {a.date}", "",
         f"> 只读产出，不改 data.js、不改 map_collect.json。映射变更必须人工审核。",
         f"> 阈值：主价日期距今 > {a.days} 天。", "",
         f"- 卡总数 {len(cards)} ｜ 有主价 {len(priced)} ｜ 无主价 {len(noprice)}",
         f"- 有主价但陈旧 **{len(stale)}**（其中**未映射 {len([1 for c, _ in stale if c['id'] not in mp])}**）｜ 有主价无历史曲线 **{len(nohist)}** ｜ 已在映射 {len(mp)} 张",
         "> 注：已映射的卡价格未变时 `apply_prices` 不会刷新 date（date = 最近一次变价日），属正常；真正需补映射的是「已映射=否」的卡。", "",
         f"## 一、陈旧主价（{len(stale)}）", "",
         "| 卡 id | 名称 | 主价 HK$ | 报价日期 | 距今天数 | 主价来源 | 已映射 | 历史点数 |",
         "|---|---|---|---|---|---|---|---|"]
    for c, age in stale:
        L.append(f"| `{c['id']}` | {c['name']} | {c['p']:,.0f} | {c['date']} | {age} | {c['m']} | "
                 f"{'是' if c['id'] in mp else '否'} | {c['hist']} |")
    L += ["", f"## 二、无主价（{len(noprice)}）", "", "| 卡 id | 名称 | 历史点数 |", "|---|---|---|"]
    for c in noprice:
        L.append(f"| `{c['id']}` | {c['name']} | {c['hist']} |")
    L += ["", f"## 三、有主价但无历史曲线（{len(nohist)}）", "",
          "| 卡 id | 名称 | 主价 HK$ | 报价日期 | 已映射 |", "|---|---|---|---|---|"]
    for c in nohist:
        L.append(f"| `{c['id']}` | {c['name']} | {c['p']:,.0f} | {c['date']} | "
                 f"{'是' if c['id'] in mp else '否'} |")
    L += ["", "> 处理建议：第一、三节中「已映射=否」的卡，先确认一手零售单瓶 750ml 来源再进 `map_collect.json`（人工审核）；"
          "第二节的卡需先找到可采源再补价。"]

    out = os.path.join(HERE, f"陈旧主价清单_{a.date}.md")
    open(out, "w", encoding="utf8").write("\n".join(L) + "\n")
    print(f"已写 {os.path.basename(out)}：陈旧 {len(stale)} / 无主价 {len(noprice)} / 无历史 {len(nohist)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
