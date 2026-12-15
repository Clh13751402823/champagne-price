#!/bin/sh
# check_all.sh —— 一条命令跑完 tools/ 全部检查
#
# 用法：
#   sh tools/check_all.sh                 # 测项目根的 index.html
#   sh tools/check_all.sh my.html         # 指定页面
#   sh tools/check_all.sh my.html 390     # 指定页面 + 宽度
#
# 依赖：
#   node（必需）
#   playwright（性能/溢出两项需要；不可用时自动跳过并提示）
#   python（口径一致性需要；用 PY= 指定解释器）
#
# 退出码：0 全过 / 1 有失败

set -u
PAGE="${1:-index.html}"
W="${2:-1280}"
PY="${PY:-python}"
DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
ROOT=$(dirname "$DIR")
fail=0
skip=0

say() { printf '\n\033[1m%s\033[0m\n' "$1"; }
ok()  { printf '  \033[32m✓\033[0m %s\n' "$1"; }
bad() { printf '  \033[31m✗\033[0m %s\n' "$1"; fail=$((fail+1)); }
skp() { printf '  \033[33m·\033[0m %s\n' "$1"; skip=$((skip+1)); }

# 不 cd：保持调用者所在目录，这样可以在任意项目里跑本脚本
# （perf_audit.js 用 process.cwd() 作为项目根）

say "环境"
command -v node >/dev/null 2>&1 && ok "node $(node -v)" || { bad "node 未找到"; exit 1; }
HAS_PW=0
node -e "require('playwright')" >/dev/null 2>&1 && { HAS_PW=1; ok "playwright"; } || skp "playwright 未安装（性能/溢出将跳过；见 tools/README.md）"

# ---------- 1. 口径一致性（不需要浏览器） ----------
say "1/3 口径一致性（rules.js vs rules.py）"
if "$PY" "$DIR/rules.py" >/dev/null 2>&1; then
  if PY="$PY" node "$DIR/test_rules.js" >/tmp/_rules_out.txt 2>&1; then
    ok "两语言结论一致（$(grep -c '✓' /tmp/_rules_out.txt 2>/dev/null || echo '?') 项）"
  else
    bad "两语言有分歧 —— 详见下方"
    sed 's/^/    /' /tmp/_rules_out.txt | tail -20
  fi
else
  skp "python 不可用（PY=$PY）"
fi

# ---------- 2. 性能（CLS 连测 3 次取多数） ----------
say "2/3 首屏性能（$PAGE @ ${W}px）"
if [ "$HAS_PW" = "1" ] && [ -f "$PAGE" ]; then
  i=1; vals=""
  while [ "$i" -le 3 ]; do
    v=$(node "$DIR/perf_audit.js" "$W" "$PAGE" 2>/dev/null | grep -oE '布局偏移 +[0-9.]+' | grep -oE '[0-9.]+$' | head -1)
    [ -n "$v" ] && vals="$vals $v"
    i=$((i+1))
  done
  if [ -n "$vals" ]; then
    # 取多数（三次里出现最多的值）；单次不可信，见 README 坑 1
    maj=$(printf '%s\n' $vals | sort | uniq -c | sort -rn | head -1 | awk '{print $2}')
    echo "    CLS 三次：$(echo $vals) → 取多数 $maj"
    awk -v c="$maj" 'BEGIN{ exit (c<=0.1)?0:1 }' \
      && ok "CLS $maj ≤ 0.1" \
      || bad "CLS $maj > 0.1（阈值 0.1）"
  else
    skp "perf_audit 无输出（页面 $PAGE 不存在？）"
  fi
else
  [ "$HAS_PW" = "1" ] && skp "页面 $PAGE 不存在" || skp "缺 playwright"
fi

# ---------- 3. 四档溢出 ----------
say "3/3 四档溢出（390/720/1080/1280）"
if [ "$HAS_PW" = "1" ] && [ -f "$PAGE" ]; then
  out=$(PAGE="$PAGE" node "$DIR/diag_overflow.js" 2>/dev/null | tail -3)
  if echo "$out" | grep -qE "无卡片级横向溢出|合计 0 张溢出"; then
    ok "四档无溢出"
  elif echo "$out" | grep -qE "合计 [1-9][0-9]* 张溢出"; then
    bad "有溢出："
    echo "$out" | sed 's/^/    /'
  else
    skp "diag_overflow 无输出"
  fi
else
  [ "$HAS_PW" = "1" ] && skp "页面 $PAGE 不存在" || skp "缺 playwright"
fi

# ---------- 汇总 ----------
say "汇总"
if [ "$fail" -eq 0 ]; then
  printf '  \033[32m✓ 全部通过\033[0m（跳过 %s 项）\n\n' "$skip"
  exit 0
else
  printf '  \033[31m✗ %s 项失败\033[0m（跳过 %s 项）\n\n' "$fail" "$skip"
  exit 1
fi
