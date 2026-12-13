# -*- coding: utf-8 -*-
"""多站共现分析：从采集 JSON 里找出「多个站同时在卖」的款。
用途：每月跑一次，判断哪些新款值得加进卡池（而不是硬塞进现有卡）。
"""
import io, json, re, subprocess, sys

ROOT = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站"

# 读 71 卡
js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
      "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.__D=D;',c);"
      "console.log(JSON.stringify(c.__D));")
cards = json.loads(subprocess.run(["node", "-e", js, ROOT + r"\data.js"], capture_output=True, text=True).stdout)
KNOWN = {(c.get("house_en") or "").lower() for c in cards if c.get("house_en")}
KNOWN_IDS = {c["id"] for c in cards}

# 归一化：去规格后缀/年份/NV，压成「品牌 + 款名」
NOISE = re.compile(
    r"\(?\d+\s*[x×]\s*\d+\s*cl\)?|\b750\s*ml\b|\bnv\b|\b(19|20)\d{2}\b|"
    r"[-–—]\s*$|\bbrut\b|\bextra\b|\bblanc de blancs?\b|\bchampagne\b",
    re.I,
)


def norm(title):
    t = NOISE.sub(" ", title)
    t = re.sub(r"[^\w\s\u4e00-\u9fff]", " ", t)
    t = re.sub(r"\s+", " ", t).strip().lower()
    return t


def key_of(title):
    """取前 3 个有效词作为聚合键"""
    words = [w for w in norm(title).split() if len(w) >= 3]
    return " ".join(words[:3])


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else ROOT + r"\_batch1\collect_scrapling_2026-12-13_A.json"
    d = json.load(io.open(path, encoding="utf8"))
    ps = d.get("products") or []

    groups = {}
    for p in ps:
        k = key_of(p.get("title") or "")
        if not k:
            continue
        groups.setdefault(k, []).append(p)

    multi = {k: v for k, v in groups.items() if len({x["site"] for x in v}) >= 2}
    print(f"采集 {len(ps)} 条 → 归一化 {len(groups)} 款 → 多站共现 {len(multi)} 款\n")

    rows = []
    for k, items in multi.items():
        sites = sorted({x["site"] for x in items})
        prices = [float(x["price"]) for x in items]
        sample = items[0]
        # 是否已在 71 卡里
        tl = (sample.get("title") or "").lower()
        in_cards = any(h in tl for h in KNOWN if h and len(h) >= 4)
        rows.append({
            "key": k, "sites": sites, "n": len(sites),
            "lo": min(prices), "hi": max(prices),
            "title": sample.get("title"), "in_cards": in_cards,
        })

    rows.sort(key=lambda r: (-r["n"], r["lo"]))
    print(f"{'站数':<4}{'价区间':<18}{'已在卡池':<8}款名")
    for r in rows:
        tag = "✓已有" if r["in_cards"] else "★候选"
        rng = f"HK${r['lo']:,.0f}" + (f"-{r['hi']:,.0f}" if r["hi"] > r["lo"] else "")
        print(f"{r['n']:<4}{rng:<18}{tag:<8}{r['title'][:56]}")
        print(f"    {' / '.join(s.replace('.com', '').replace('.hk', '') for s in r['sites'])}")

    cand = [r for r in rows if not r["in_cards"] and r["n"] >= 3]
    print(f"\n=== 值得评估加卡（3+ 站共现 且 不在 71 卡）：{len(cand)} 款 ===")
    for r in cand:
        print(f"  {r['title'][:60]}  HK${r['lo']:,.0f}-{r['hi']:,.0f}  {r['n']} 站")

    json.dump(rows, io.open(ROOT + r"\_batch1\discover.json", "w", encoding="utf8"),
              ensure_ascii=False, indent=1)


main()
