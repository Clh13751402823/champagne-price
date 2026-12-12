// lint_xss.js — 静态检测：进 innerHTML 的字符串拼接里，动态字段未包 esc() 的风险点
// 粗检（正则，非 AST），跑完需人工确认；白名单 = 已知返回安全 HTML 的 helper
const fs=require("fs");
const src=fs.readFileSync(__dirname+"/../champagne-price-compare.html","utf8");
// 已知安全 helper（返回已转义/安全 HTML，不需再 esc）
const SAFE=/^(esc|html|priceText|dateTxt|srcbadge|packNote|batchHint|packHint|money|drow|row|cardHTML|variantHTML|diffHTML|defectBadge|initials|host|SRC_TXT|MODE_CN)$/;
// 布尔/数值/已计算变量（不是用户数据，无需 esc）
const BOOLNUM=/^(hasP|isMain|hkCheap|abs|absCNY|absTxt|g|abs|page|n|out|i|idx|len|count|errors|t|s|v|c|k|id|key|total|hits|added|removed)$/;
const risks=new Set();
// 匹配字符串拼接里的动态插值：+ expr +  或 `${expr}`（模板串走 esc 已在 html helper）
for(const m of src.matchAll(/\+\s*([A-Za-z_$][\w$.]*)\s*(?:\+|;|\)|`|$)/g)){
  const e=m[1];
  if(SAFE.test(e)||BOOLNUM.test(e))continue;
  if(/^esc\(/.test(e))continue;
  // 只要不是纯数字/布尔/已知安全 helper，就列为需确认
  risks.add(e);
}
const list=[...risks].sort();
console.log("未包 esc 的动态插值标识符（需人工确认是否为用户数据）：");
console.log(list.length?list.join("\n"):"（无）");
console.log("\n总计:",list.length,"个标识符（含误报，白名单可继续收窄）");
