/* 2026-12-14 专业字段增强：独立于 data.js，避免改源码结构（见 AGENTS.md 铁律 1）
   字段：dosageRange 补糖区间 / dosage 精确gL / village 村庄 / cru 级别
        / aging 适饮期 / production 产量 / baseVintage NV基年
   规则：空值用 "" 或 null；dosage:0 表示确实是零补糖（≠ 未知） */
const ENRICH = {
  /* Task 2 起逐步填充 */
  "krug-grande-cuvee": { dosageRange: "6–7", dosage: 6.5, village: "", cru: "", baseVintage: 2017 },
};
