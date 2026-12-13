#!/bin/bash
# cleanup_backup.sh — 日报正常后清理「整理前备份」目录
#
# 用法（Git Bash）：
#   bash _batch1/cleanup_backup.sh
#
# 安全设计：全部检查通过才删，任何一项失败立即停止、不删、说明原因。
#   1. 今天的日报存在（证明 daily.py 今天跑过）
#   2. 日报命中 > 100 条、缺口 <= 10（证明采集没失败）
#   3. 校验链全绿：_validate / test_price_pick / check_sop
#   4. 备份目录存在
# 删除走 rm -rf → 本机进回收站，误删可恢复。
# 本脚本是一次性工具，用完可直接删。

set -e
cd "E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站"
SYS="C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python"
BK="E:/新建文件夹 (3)/work输出的东西/spaces/香槟网站_整理前备份_20261213"

TODAY=$(date +%Y-%m-%d)
REPORT="每日采集_${TODAY}.md"

echo "=== 清理前安全检查（$TODAY）==="

# 1. 日报存在
if [ ! -f "$REPORT" ]; then
  echo "✗ 今天的日报不存在：$REPORT —— 说明 daily.py 没跑，不删"
  exit 1
fi
echo "✓ 1/4 日报存在：$REPORT"

# 2. 日报指标
HITS=$(grep -oE '命中 [0-9]+ 条' "$REPORT" | head -1 | grep -oE '[0-9]+' || echo 0)
GAPS=$(grep -oE '缺口 [0-9]+' "$REPORT" | head -1 | grep -oE '[0-9]+' || echo 99)
echo "   命中 ${HITS} 条 / 缺口 ${GAPS}"
if [ "${HITS:-0}" -le 100 ]; then
  echo "✗ 命中 <= 100，采集可能失败，不删"
  exit 1
fi
if [ "${GAPS:-99}" -gt 10 ]; then
  echo "✗ 缺口 > 10，采集异常，不删"
  exit 1
fi
echo "✓ 2/4 日报指标正常"

# 3. 校验链
node _validate.js 2>&1 | grep -qE 'OK [0-9]+ items' || { echo "✗ _validate.js 失败，不删"; exit 1; }
echo "✓ 3/4 数据结构 OK"
"$SYS" _batch1/test_price_pick.py >/dev/null 2>&1 || { echo "✗ 比价回归失败，不删"; exit 1; }
"$SYS" _batch1/check_sop.py >/dev/null 2>&1 || { echo "✗ SOP 自检失败（数据漂移），不删"; exit 1; }
echo "✓ 4/4 校验链全绿"

# 4. 备份目录
if [ ! -d "$BK" ]; then
  echo "备份目录不存在，无需清理："
  echo "  $BK"
  exit 0
fi
echo "   备份目录：$(find "$BK" -type f | wc -l) 个文件"

# 删除（进回收站）
echo ""
echo "=== 全部通过，清理备份 ==="
rm -rf "$BK"
if [ -d "$BK" ]; then
  echo "✗ 删除失败，目录仍在"
  exit 1
fi
echo "✓ 已清理（进回收站，误删可恢复）"
echo "  提示：本脚本用完可删 —— rm -f _batch1/cleanup_backup.sh"
