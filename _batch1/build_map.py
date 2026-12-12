# 生成「采集条目 ↔ data.js 卡」对照表，按站点+酒款词打分
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, "data.js")

STOP = set("""blanc de noirs blancs brut extra grand cru premier nv vintage
millesime millesimé champagne the and avec gift box 1x75cl 75cl edition eme
with without bottle pack magnum rose rosé""".split())


def cards():
    js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
          "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
          "console.log(JSON.stringify(c.__D));")
    return json.loads(subprocess.run(["node", "-e", js, DATA], capture_output=True, text=True).stdout)


def tok(s):
    return {x for x in re.split(r"[^a-z0-9]+", (s or "").lower()) if len(x) >= 3 and x not in STOP}


def host(u):
    return re.sub(r"^https?://(www\.)?", "", (u or "")).split("/")[0].lower()


def main():
    day = sys.argv[1] if len(sys.argv) > 1 else "2026-12-12"
    cj = os.path.join(HERE, f"collect_scrapling_{day}_ac.json")
    prods = json.load(open(cj, encoding="utf8"))["products"]
    cs = cards()

    # 每张卡的站点集合 + 身份词
    for c in cs:
        c["_sites"] = set()
        for k in ("hk", "cn", "mo"):
            o = c.get(k) or {}
            if o.get("url"):
                c["_sites"].add(host(o["url"]))
        for o in (c.get("hk_offers") or []) + (c.get("cn_offers") or []):
            if o and o.get("url"):
                c["_sites"].add(host(o["url"]))
        c["_tok"] = tok(f'{c.get("house_en","")} {c.get("cuvee_en","")} {c.get("id","")} {c.get("vintage","")}')

    rows = []
    for p in prods:
        title_l = p.get("title", "").lower()
        pt = tok(title_l)
        site = p.get("site", "")
        yrs = set(re.findall(r"\b(19|20)\d{2}\b", title_l))
        years = set(re.findall(r"\b(?:19|20)\d{2}\b", title_l))
        scored = []
        # 0 号规则：C 类通用支的 title 就是 data.js 的卡 id → 精确命中，直接定
        exact = [c for c in cs if c["id"] == p.get("title", "").strip()]
        if exact:
            rows.append({"site": site, "title": p.get("title", ""), "price": p.get("price"),
                         "url": p.get("url", ""), "cands": [(99, 9, exact[0]["id"], "exact-id")]})
            continue
        for c in cs:
            # 硬约束1：house 必须出现在标题里（house_en 的每个词都要命中，或 id 主词命中）
            house_words = tok(c.get("house_en", "")) or set(re.split(r"[-_]", c["id"].split("-")[0]))
            if house_words and not all(w in title_l for w in house_words):
                continue
            # 硬约束2：标题有年份 → 卡的 vintage/vhk 必须一致（NV 卡不匹配有年份的标题）
            cv = f'{c.get("vintage","")}{c.get("vhk","")}'
            if years and not any(y in cv for y in years):
                continue
            if not years and c.get("vintage") not in ("", "NV") and c.get("vhk"):
                continue  # 标题无年份但卡是具体年份 → 不匹配
            n = len(pt & c["_tok"])
            same_site = site in c["_sites"]
            scored.append((n + (2 if same_site else 0), n, c["id"], c.get("cuvee_en", "")[:34]))
        scored.sort(reverse=True)
        rows.append({"site": site, "title": p.get("title", ""), "price": p.get("price"),
                     "url": p.get("url", ""), "cands": scored[:3]})

    matched = [r for r in rows if r["cands"]]
    none = [r for r in rows if not r["cands"]]
    print(f"采集 {len(prods)} 条 ｜ 有候选 {len(matched)} ｜ 无候选 {len(none)}\n")
    for r in matched:
        tag = "★" if r["cands"][0][0] >= 5 else ("○" if r["cands"][0][0] >= 3 else "?")
        c0 = r["cands"][0]
        alts = "; ".join(f'{x[2]}({x[1]})' for x in r["cands"][1:]) or "-"
        print(f'{tag} {r["site"][:20]:<20} {str(r["price"]):>12}  → {c0[2]:<32} [{c0[1]}词]  alt: {alts[:60]}')
        print(f'    {r["title"][:70]}')
    print(f"\n--- 无候选 {len(none)} 条（data.js 未收录该款）---")
    for r in none[:12]:
        print(f'  {r["site"][:18]:<18} {str(r["price"]):>12}  {r["title"][:50]}')

    json.dump(rows, open(os.path.join(HERE, f"map_candidates_{day}.json"), "w", encoding="utf8"),
              ensure_ascii=False, indent=1)
    print(f"\n候选已存 map_candidates_{day}.json")


if __name__ == "__main__":
    main()
