/* Task 1: enrich.js 骨架 + id 有效性
   TDD RED 阶段：此测试在 enrich.js 存在前必须失败 */
const fs = require("fs");
const vm = require("vm");
const assert = require("assert");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);

// RED: enrich.js 还不存在 → 此处抛 ENOENT
vm.runInContext(fs.readFileSync("enrich.js", "utf8") + ";globalThis.__E=ENRICH;", ctx);

const ids = new Set(ctx.__D.map(x => x.id));
const keys = Object.keys(ctx.__E);

assert(keys.length > 0, "ENRICH 为空");

keys.forEach(k => {
  assert(ids.has(k), `ENRICH 里的 id "${k}" 在 data.js 中不存在`);
});

console.log(`OK: ENRICH ${keys.length} 条，全部 id 有效`);
