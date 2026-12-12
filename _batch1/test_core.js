// test_core.js — 核心纯函数单测（vm 加载 HTML 的 FX..esc 段，assert 驱动，无框架）
const fs=require("fs"),vm=require("vm"),assert=require("assert");
const h=fs.readFileSync(__dirname+"/../champagne-price-compare.html","utf8");
// 加载范围：const FX ... 到 esc 定义之后（含 cleanText/hkCNY/gapPct/vintageMismatch/esc）
const fxAt=h.indexOf("const FX");
const escAt=h.indexOf("const esc");
const escEnd=h.indexOf("\n", h.indexOf(";", h.indexOf("}[c]));", escAt)));  // esc 定义的收尾
const end=h.indexOf("\nconst safeUrl", escAt)>0 ? h.indexOf("\nconst safeUrl", escAt) : escEnd;
const code=h.slice(fxAt, end);
const dataCode=fs.readFileSync(__dirname+"/../data.js","utf8");
const ctx={console};vm.createContext(ctx);
vm.runInContext(dataCode,ctx);   // 先加载 D（数据已分离到 data.js）
vm.runInContext(code+"\n;globalThis.__X={esc,cleanText,gapPct,hkCNY,vintageMismatch,FX};",ctx);
const {esc,gapPct,hkCNY,vintageMismatch,FX}=ctx.__X;
let pass=0,fail=0;
const t=(name,fn)=>{try{fn();console.log("  ✅ "+name);pass++;}catch(e){console.log("  ❌ "+name+" — "+e.message);fail++;}};

console.log("esc（XSS 转义）:");
t("尖括号转义",()=>assert.strictEqual(esc("<script>x</script>"),"&lt;script&gt;x&lt;/script&gt;"));
t("& 引号转义",()=>assert.strictEqual(esc('a&b"c'),"a&amp;b&quot;c"));
t("null/undefined → 空串",()=>{assert.strictEqual(esc(null),"");assert.strictEqual(esc(undefined),"");});
t("块注释清除（cleanText）",()=>assert.ok(!esc("a/* x */b").includes("/*")));

console.log("gapPct（价差百分比）:");
const mk=(cn,hk)=>({cn:{p:cn},hk:{p:hk}});
t("平价（cn=hkCNY）→ 0",()=>assert.strictEqual(gapPct(mk(100*FX,100)),0));
t("内地贵 10% → +10",()=>assert.strictEqual(Math.round(gapPct(mk(110*FX,100))*10)/10,10));
t("内地便宜 → 负值",()=>assert.ok(gapPct(mk(90*FX,100))<0));
t("缺一侧 → null",()=>assert.strictEqual(gapPct(mk(0,100)),null));

console.log("hkCNY（港币折算）:");
t("hk.p×FX",()=>assert.strictEqual(hkCNY({hk:{p:100}}),100*FX));
t("hk.p=0 → 0",()=>assert.strictEqual(hkCNY({hk:{p:0}}),0));

console.log("vintageMismatch（年份矛盾）:");
t("两侧同年 → null",()=>assert.strictEqual(vintageMismatch({vcn:"2017",vhk:"2017"}),null));
t("国内未锁 → 提示含酒款年份",()=>assert.ok(/国内报价未锁定年份（酒款 2017）/.test(vintageMismatch({vcn:"",vhk:"2017"}))));
t("两侧均未锁 → null",()=>assert.strictEqual(vintageMismatch({vcn:"",vhk:""}),null));

console.log(`\n通过 ${pass} / 失败 ${fail}`);
process.exit(fail?1:0);
