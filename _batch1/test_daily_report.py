# -*- coding: utf-8 -*-
"""test_daily_report.py —— 日报第四/七节「降噪」规则的回归（2026-12-31）

为什么要有这条：
  - 第七节「未收录但有货」12-23 起每天都是同一批 17 条，第八节也被占满，
    真正新出现的 1-2 条被淹掉 → 连续 3 次在列自动归档，只展开新出现的。
  - 第四节「下架」把整站消失（12-25 hkonline 12 条、12-31 kingswine 5 条）
    和单款下架混在一起 → 同站 ≥3 条归为「疑似采集失败/限流」。

断言：
  1. 候选第 1/2 次在列 → fresh；第 3 次 → 归档（写进 ignore）
  2. 同日重跑不重复计数
  3. 人工从 ignore 删掉 → 恢复 fresh，重新数 3 次
  4. 渲染：归档条不进第七节表格/第八节，只出现在折叠行
  5. 渲染：同站 ≥3 条进「疑似」表、零散 2 条进零散表
  6. 负向：同站 2 条不得判成疑似（阈值 3）

用法：python _batch1/test_daily_report.py
退出码：0 通过 / 1 失败
"""
import json
import os
import shutil
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import daily  # noqa: E402

FAILS = []


def ok(cond, msg):
    if not cond:
        FAILS.append(msg)


def render(gone, fake_new=None):
    """用最小数据渲染一份日报，返回正文"""
    real_detect = daily.detect_new_items
    if fake_new is not None:
        daily.detect_new_items = lambda _p: fake_new
    try:
        rows = ([], [], [], gone, [], []) if gone is not None else None
        daily.write_daily_md("_tmp_test_report.md", "2026-12-31", "ac", "测试", [], [], 1.0,
                             "2026-12-30", rows)
        with open("_tmp_test_report.md", encoding="utf8") as f:
            return f.read()
    finally:
        daily.detect_new_items = real_detect
        if os.path.exists("_tmp_test_report.md"):
            os.remove("_tmp_test_report.md")


def main():
    tmp = tempfile.mkdtemp(prefix="daily_report_")
    daily.NEW_ITEM_SEEN = os.path.join(tmp, "seen.json")
    daily.NEW_ITEM_IGNORE = os.path.join(tmp, "ignore.json")
    cand = [{"house": "Delamotte", "title": "Delamotte Brut NV (6x75cl)", "price": "HK$1,698",
             "site": "twomoreglasses.com", "url": "https://x/1"}]
    try:
        # 1) 连续 3 次在列 → 归档
        f1, a1 = daily.update_new_item_state("2026-12-29", None, cand)
        ok(len(f1) == 1 and len(a1) == 0, "第 1 次应 fresh，实际 fresh=%d arch=%d" % (len(f1), len(a1)))
        f2, a2 = daily.update_new_item_state("2026-12-30", "2026-12-29", cand)
        ok(len(f2) == 1 and len(a2) == 0, "第 2 次应 fresh，实际 fresh=%d arch=%d" % (len(f2), len(a2)))
        f3, a3 = daily.update_new_item_state("2026-12-31", "2026-12-30", cand)
        ok(len(f3) == 0 and len(a3) == 1, "第 3 次应归档，实际 fresh=%d arch=%d" % (len(f3), len(a3)))
        ig = json.load(open(daily.NEW_ITEM_IGNORE, encoding="utf8"))["items"]
        ok(len(ig) == 1 and "Delamotte" in json.dumps(ig, ensure_ascii=False),
           "归档应写入 ignore 表：" + json.dumps(ig, ensure_ascii=False)[:80])

        # 2) 同日重跑不累加（days 仍是 3，不变成 4）
        daily.update_new_item_state("2026-12-31", "2026-12-30", cand)
        st = json.load(open(daily.NEW_ITEM_SEEN, encoding="utf8"))["items"]
        days = [v["days"] for v in st.values()]
        ok(days == [3], "同日重跑 days 应保持 3，实际 %s" % days)

        # 3) 人工删掉 ignore 条目 → 恢复 fresh
        daily._dump_json(daily.NEW_ITEM_IGNORE, {"items": {}})
        f4, a4 = daily.update_new_item_state("2027-01-01", "2026-12-31", cand)
        ok(len(f4) == 1 and len(a4) == 0,
           "删掉 ignore 后应恢复 fresh，实际 fresh=%d arch=%d" % (len(f4), len(a4)))
        # 恢复后重新数满 3 次再归档
        daily.update_new_item_state("2027-01-02", "2027-01-01", cand)
        f6, a6 = daily.update_new_item_state("2027-01-03", "2027-01-02", cand)
        ok(len(f6) == 0 and len(a6) == 1, "恢复后第 3 次应再次归档，实际 fresh=%d arch=%d" % (len(f6), len(a6)))

        # 4) 渲染：归档条不进第七节表格、不进第八节
        t = render(gone=None, fake_new=cand)
        ok("## 七、未收录但有货（新 0 · 已归档 1）" in t, "第七节标题未按新口径计数")
        ok("已归档 1 条" in t and "Delamotte×1" in t, "第七节缺折叠行")
        ok("| Delamotte | HK$1,698" not in t, "已归档条仍被逐条列在第七节表格里")
        todo = t.split("## 八、")[-1]
        ok("Delamotte Brut NV" not in todo, "已归档条仍出现在第八节待复核")
        # 新出现的候选必须展开
        daily._dump_json(daily.NEW_ITEM_IGNORE, {"items": {}})
        daily._dump_json(daily.NEW_ITEM_SEEN, {"items": {}})
        cand2 = cand + [{"house": "Philipponnat", "title": "Philipponnat Nouveau Cru", "price": "HK$1",
                         "site": "a.com", "url": "https://x/2"}]
        daily.update_new_item_state("2027-01-04", None, cand2)
        t2 = render(gone=None, fake_new=cand2)
        ok("## 七、未收录但有货（新 2 · 已归档 0）" in t2, "新候选应展开计数")
        ok("| Philipponnat | HK$1" in t2, "新候选未展开成表格行")
        ok("待加卡候选 2 条" in t2.split("## 八、")[-1], "第八节未列出新候选")

        # 5) 第四节：同站 ≥3 条 → 疑似；零散 2 条 → 零散表
        gone = [{"site": "kingswine.hk", "title": "Krug %d" % i} for i in range(3)] + \
               [{"site": "burgundycave.com", "title": "Cristal 2005"},
                {"site": "burgundycave.com", "title": "Laval Garennes"}]
        t3 = render(gone=gone, fake_new=[])
        s4 = t3.split("## 四、")[-1].split("## 五、")[0]
        ok("疑似采集失败 / 限流" in s4 and "| kingswine.hk | 3 |" in s4, "同站 3 条应归入疑似表")
        ok("| kingswine.hk | Krug 0 |" not in s4, "疑似站点的单条仍出现在零散表")
        ok("零散消失（2 条" in s4 and "Cristal 2005" in s4, "零散条目未列出")
        ok("burgundycave.com | 2 |" not in s4, "同站 2 条不应被归为疑似（阈值 3）")
        # 6) 负向：整站消失时第八节只给站点、不再逐条念标题
        todo3 = t3.split("## 八、")[-1]
        ok("先看站点级波动" in todo3 and "kingswine.hk 3 条" in todo3, "第八节未按站点聚合下架")
        ok("Krug 0" not in todo3, "第八节仍逐条列整站消失的酒款")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    if FAILS:
        for f in FAILS:
            print("  ✗ " + f)
        print("失败 %d 项" % len(FAILS))
        return 1
    print("通过 6 / 失败 0（第七节归档 + 第四节按站聚合）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
