#!/usr/bin/env node
/* _d13_fix.js —— 给 24 条聚合/搜索页链接补 sourceType:"channel"
 *
 * 背景（2026-12-15）：
 *   UI 已有完整徽标体系（user→待核验 / channel→渠道页 / platform→平台可核验 / official→官方可核验），
 *   但全站 256 条 offer 里 sourceType 只有 2 条有值 → 徽标几乎从不显示。
 *   24 条聚合页链接（search.jd.com / dir.jd.com / s.taobao.com / smzdm）应标「渠道页」。
 *
 * 用法：node _batch1/_d13_fix.js [--write]   不加参数为 dry-run
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const FILE = path.join(ROOT, "data.js");
const WRITE = process.argv.includes("--write");

const AGG = String.raw`https?://(?:search\.jd\.com|dir\.jd\.com|s\.taobao\.com|pinpai\.smzdm\.com|m\.smzdm\.com)`;
const pat = new RegExp(String.raw`\{[^{}]*?url:"` + AGG + String.raw`[^{}]*?\}`, "g");

let s = fs.readFileSync(FILE, "utf8");
const hits = s.match(pat) || [];
console.log(`匹配 offer 对象：${hits.length} 条`);
console.log(`其中已有 sourceType：${hits.filter(h => /sourceType/.test(h)).length} 条`);

if (!hits.length) { console.log("没有匹配，退出"); process.exit(1); }

let n = 0;
s = s.replace(pat, m => {
  if (/sourceType/.test(m)) return m;         // 已有字段，不动
  n++;
  return "{sourceType:\"channel\"," + m.slice(1);   // 在 { 后插入
});

console.log(`将插入 sourceType:"channel"：${n} 条`);
if (WRITE) {
  fs.writeFileSync(FILE, s, "utf8");
  console.log(`✓ 已写入 ${path.basename(FILE)}`);
} else {
  console.log("（dry-run，未写入；加 --write 才真正改）");
}
