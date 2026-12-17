# -*- coding: utf-8 -*-
"""香槟比价 · 推送（移植自红酒捡漏 push.py，适配香槟站数据结构）

数据源：history.js（{卡id: [[dateOrdinal, 价格HKD], ...]}）+ data.js（卡名）
推送内容：跌价 / 新增卡，不是红酒站的"捡漏/清仓"（香槟站没有品相字段）

用法：
  python _batch1/push_deals.py            # 有配置就推；没配置输出预览（dry）
  python _batch1/push_deals.py --reset    # 清空已推记录，下次全量重推
  python _batch1/push_deals.py --days 1   # 只看最近 1 天（默认 1）

配置：push_config.json（项目根）
  {
    "channel": "telegram",                        // telegram | wecom | dry
    "telegram": {"bot_token": "...", "chat_id": "..."},
    "wecom":    {"webhook": "https://qyapi.weixin.qq.com/..."},
    "drop_min_pct": 3,     // 跌价门槛 %
    "max_items": 8         // 每段最多几瓶
  }
"""
import json
import os
import re
import sys
import urllib.request
from datetime import datetime

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
HIST = os.path.join(ROOT, "history.js")
DATA = os.path.join(ROOT, "data.js")
CFG = os.path.join(ROOT, "push_config.json")
STATE = os.path.join(ROOT, "push_state.json")
PREVIEW = os.path.join(HERE, "_push_preview.txt")

DEFAULT_CFG = {
    "channel": "dry",
    "telegram": {"bot_token": "", "chat_id": ""},
    "wecom": {"webhook": ""},
    "drop_min_pct": 3,
    "max_items": 8,
}


def load_cfg():
    if not os.path.exists(CFG):
        json.dump(DEFAULT_CFG, open(CFG, "w", encoding="utf8"),
                  ensure_ascii=False, indent=2)
        print(f"已生成配置模板：{CFG}（当前 dry-run，不会真发）")
        return DEFAULT_CFG
    cfg = json.load(open(CFG, encoding="utf8"))
    for k, v in DEFAULT_CFG.items():
        cfg.setdefault(k, v)
    return cfg


def load_state():
    if os.path.exists(STATE):
        return json.load(open(STATE, encoding="utf8"))
    return {"pushed": [], "last_run": ""}


def parse_history():
    """history.js → {卡id: [[ord, price], ...]}"""
    s = open(HIST, encoding="utf8").read()
    m = re.search(r"const H\s*=\s*(\{.*\})\s*;", s, re.S)
    if not m:
        raise SystemExit("history.js 里没找到 const H = {...}")
    return json.loads(m.group(1))


def parse_names():
    """data.js → {卡id: (cuvee_cn, vintage)}"""
    s = open(DATA, encoding="utf8").read()
    out = {}
    for blk in re.finditer(r'id:"([^"]+)"', s):
        cid = blk.group(1)
        seg = s[blk.end():blk.end() + 900]
        cu = re.search(r'cuvee_cn:"([^"]*)"', seg)
        vt = re.search(r'vintage:"([^"]*)"', seg)
        out[cid] = (cu.group(1) if cu else cid, vt.group(1) if vt else "")
    return out


def collect(hist, names, cfg, pushed, days=1):
    """挑跌价 / 新增卡"""
    drops, news = [], []
    for cid, pts in hist.items():
        if not pts or cid in pushed:
            continue
        cur = pts[-1]
        name = names.get(cid, (cid, ""))
        # cuvee_cn 常常已含年份（如"年份香槟 2018"），再拼 vintage 会重复
        label = name[0]
        if name[1] and name[1] not in name[0]:
            label = f"{name[0]} {name[1]}"
        label = label.strip() or cid
        if len(pts) == 1:
            news.append({"id": cid, "t": label, "p": cur[1], "u": url_of(cid)})
            continue
        prev = pts[-2]
        if prev[1] <= 0:
            continue
        pct = (cur[1] - prev[1]) / prev[1] * 100
        if pct <= -cfg["drop_min_pct"]:
            drops.append({"id": cid, "t": label, "p": cur[1], "o": prev[1],
                          "pct": round(pct, 1), "u": url_of(cid)})
    drops.sort(key=lambda x: x["pct"])
    return {"drop": drops, "new": news}


def url_of(cid):
    s = open(DATA, encoding="utf8").read()
    i = s.find(f'id:"{cid}"')
    if i < 0:
        return ""
    seg = s[i:i + 3000]
    m = re.search(r'hk:\{[^}]*url:"([^"]+)"', seg)
    return m.group(1) if m else ""


def build_text(items, now, cfg):
    n1, n2 = len(items["drop"]), len(items["new"])
    lines = [f"香槟比价 · {now}", ""]
    if not n1 and not n2:
        return "香槟比价 · 今天没有新的跌价或新增。"
    if n1:
        more = f"（显示前 {cfg['max_items']}）" if n1 > cfg["max_items"] else ""
        lines.append(f"【跌价 {n1} 张】跌幅 ≥{cfg['drop_min_pct']}%{more}")
        for i, x in enumerate(items["drop"][:cfg["max_items"]], 1):
            lines.append(f"{i}. {x['t'][:40]}")
            lines.append(f"   HK${x['p']:,.0f}（原 HK${x['o']:,.0f}，{x['pct']:+.1f}%）")
            if x["u"]:
                lines.append(f"   {x['u']}")
        lines.append("")
    if n2:
        more2 = f"（显示前 {cfg['max_items']}）" if n2 > cfg["max_items"] else ""
        lines.append(f"【新增 {n2} 张】刚有报价{more2}")
        for i, x in enumerate(items["new"][:cfg["max_items"]], 1):
            lines.append(f"{i}. {x['t'][:40]}")
            lines.append(f"   HK${x['p']:,.0f}")
            if x["u"]:
                lines.append(f"   {x['u']}")
        lines.append("")
    lines.append("数据来源：香港酒商公开商品页（港币标价）")
    return "\n".join(lines)


def send_telegram(cfg, text):
    c = cfg["telegram"]
    if not c.get("bot_token") or not c.get("chat_id"):
        raise RuntimeError("telegram 未配置 bot_token / chat_id")
    url = f"https://api.telegram.org/bot{c['bot_token']}/sendMessage"
    body = json.dumps({"chat_id": c["chat_id"], "text": text,
                       "disable_web_page_preview": True}).encode()
    req = urllib.request.Request(url, data=body,
                                 headers={"Content-Type": "application/json"})
    r = json.loads(urllib.request.urlopen(req, timeout=30).read())
    if not r.get("ok"):
        raise RuntimeError(f"telegram: {r}")
    return "telegram ok"


def send_wecom(cfg, text):
    hook = cfg["wecom"].get("webhook")
    if not hook:
        raise RuntimeError("wecom 未配置 webhook")
    # 企业微信 text 消息上限 2048 字节，超了截断（保留尾部来源说明）
    b = text.encode("utf8")
    if len(b) > 2000:
        text = b[:1900].decode("utf8", "ignore") + "\n…（超长已截断）"
    body = json.dumps({"msgtype": "text", "text": {"content": text}}).encode()
    req = urllib.request.Request(hook, data=body,
                                 headers={"Content-Type": "application/json"})
    r = json.loads(urllib.request.urlopen(req, timeout=30).read())
    if r.get("errcode") != 0:
        raise RuntimeError(f"wecom: {r}")
    return "wecom ok"


def main():
    cfg = load_cfg()
    state = load_state()
    if "--reset" in sys.argv:
        state = {"pushed": [], "last_run": ""}
        print("已清空推送记录")

    days = 1
    if "--days" in sys.argv:
        days = int(sys.argv[sys.argv.index("--days") + 1])

    hist = parse_history()
    names = parse_names()
    pushed = set(state["pushed"])
    items = collect(hist, names, cfg, pushed, days)

    now = datetime.now().strftime("%Y-%m-%d %H:%M")
    text = build_text(items, now, cfg)
    print(f"\n跌价 {len(items['drop'])} · 新增 {len(items['new'])}\n")
    print(text)
    open(PREVIEW, "w", encoding="utf8").write(text)

    ch = cfg["channel"]
    total = len(items["drop"]) + len(items["new"])
    if ch == "dry" or not total:
        print(f"\n[未发送] channel={ch}" + ("" if total else "（无新内容）"))
    else:
        fn = {"telegram": send_telegram, "wecom": send_wecom}.get(ch)
        if not fn:
            raise SystemExit(f"未知 channel：{ch}（支持 telegram / wecom / dry）")
        print(f"\n[发送] {fn(cfg, text)}")

    ids = [x["id"] for x in items["drop"] + items["new"]]
    state["pushed"] = (state["pushed"] + ids)[-5000:]
    state["last_run"] = now
    json.dump(state, open(STATE, "w", encoding="utf8"), ensure_ascii=False, indent=1)
    print(f"记录 {len(ids)} 条，累计已推 {len(state['pushed'])} 条")


if __name__ == "__main__":
    main()
