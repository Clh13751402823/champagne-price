/* Task7: 评分字段 TDD 断言（Ruling: 评分体系扩到 6 家）
   规则：
   1. ratings = { wa, ws, js, ag, bh, dec } 六家 100 分制，缺哪家就不写哪家（不填 0）
   2. 六家全查不到时，必须显式 ratingNote 说明原因，禁止留空糊过去
   3. 分数必须 80–100 的数字（防 0 / 字符串 / 20 分制混入）
   4. 有分数就必须有 ratingSrc 说明出处 */
const assert = require("assert");
const fs = require("fs"), vm = require("vm");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data.js", "utf8") + ";globalThis.__D=D;", ctx);
vm.runInContext(fs.readFileSync("enrich.js", "utf8") + ";globalThis.__E=ENRICH;", ctx);

const { collect, main } = JSON.parse(fs.readFileSync("_batch1/ratings_target.json", "utf8"));
const TARGETS = [...collect, ...main];
const KEYS = ["wa", "ws", "js", "ag", "bh", "dec"];

let withScore = 0, withNote = 0;
const missing = [];

TARGETS.forEach(id => {
  const e = ctx.__E[id];
  assert(e, `${id} 在 enrich.js 中不存在`);
  const r = e.ratings || {};
  const nums = KEYS.filter(k => r[k] !== undefined && r[k] !== null);

  if (nums.length === 0) {
    assert(e.ratingNote && e.ratingNote.length >= 4, `${id} 无任何评分，必须写 ratingNote（禁止留空）`);
    withNote++; missing.push(id); return;
  }
  nums.forEach(k => {
    const v = r[k];
    assert(typeof v === "number", `${id}.${k} 必须是数字，实际 ${typeof v}`);
    assert(v >= 80 && v <= 100, `${id}.${k}=${v} 超出 80–100`);
  });
  assert(e.ratingSrc && e.ratingSrc.length >= 2, `${id} 有评分但缺 ratingSrc`);
  withScore++;
});

assert.strictEqual(withScore + withNote, TARGETS.length, `覆盖 ${withScore + withNote}/${TARGETS.length}`);
assert(withScore >= Math.floor(TARGETS.length * 0.8),
  `有分覆盖率 ${withScore}/${TARGETS.length} 低于 80%，说明查得不够`);

console.log(`OK: 评分 ${TARGETS.length}/${TARGETS.length}（有分 ${withScore} + 显式无分 ${withNote}）+ 区间/来源校验`);
if (missing.length) console.log("  无分款（已写 ratingNote）:", missing.join(", "));
