// 给 45 张无内地价的卡分类：是"业务事实"还是"数据缺口"
const fs = require("fs"), vm = require("vm");
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);
const D = ctx.__D;

const cats = {
  "老年份·拍卖级（内地无一手零售，事实）": [],
  "小农·无稳定进口（事实）": [],
  "高端·内地可能有一手零售（待查）": [],
  "普通款·内地应该有（缺口）": [],
};

for (const c of D) {
  if (c.cn.p) continue;
  const v = parseInt(c.vhk || "0", 10);
  const hk = c.hk.p || 0;
  if (v && v <= 2012) cats["老年份·拍卖级（内地无一手零售，事实）"].push(c);
  else if (c.group === "C") cats["小农·无稳定进口（事实）"].push(c);
  else if (hk >= 6000) cats["高端·内地可能有一手零售（待查）"].push(c);
  else cats["普通款·内地应该有（缺口）"].push(c);
}

let total = 0;
for (const [k, arr] of Object.entries(cats)) {
  console.log(`\n【${k}】${arr.length} 张`);
  total += arr.length;
  for (const c of arr) {
    console.log(`  ${c.id.padEnd(38)} vhk:${String(c.vhk || "-").padEnd(6)}港:${String(c.hk.p || "-").padEnd(7)}${c.house_cn} ${c.cuvee_cn}`);
  }
}
console.log(`\n合计 ${total} 张`);
console.log(`\n建议：前两类（${cats["老年份·拍卖级（内地无一手零售，事实）"].length + cats["小农·无稳定进口（事实）"].length} 张）标注"内地无一手零售"即可，不是缺口；`);
console.log(`后两类（${cats["高端·内地可能有一手零售（待查）"].length + cats["普通款·内地应该有（缺口）"].length} 张）才值得去查。`);
