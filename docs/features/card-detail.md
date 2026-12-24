# 卡片与价格明细

> 四问固定：有什么 / 用户怎么到 / 怎么驱动 / 哪里会骗人。改这个功能区时只读这一份。

## Sub-features
- 卡片主体 `cardHTML(it)`：酒标、名称、主价（港/内地/澳门）、价格行 `priceRows`
- 陈旧度 `freshHTML`：`hk.date` 距今天数 >7 天标黄
- 购买提示 `buyWarnHTML`：无货/售罄/预售等警示
- 走势 `spark`：历史价折线（来自 `history.js`）
- 规格行 `sizesLine`：同款其他容量（1.5L / 3L / 半瓶）
- 展开明细 `detailsHTML`：内地/香港/澳门 offer 明细 + WS 均价 + 同酒庄其他产品线
- 明细是**懒加载**（点卡片才 `fillDetails`），避免 117 张卡一次性渲染

## How to get to it (user POV)
1. 卡片默认折叠，点卡片任意处展开（`toggleCard`）
2. 展开后：内地渠道 offer → 香港酒商 offer → 澳门 → WS → 同酒庄其他产品线
3. 窄屏展开时自动滚动到卡片顶部（`ensureCardOnNarrow`）

## Driving it
```bash
node check.js                    # 23 项：含卡片总数、价格行、无横向溢出
node _batch1/test_freshness.js   # 5 条：陈旧度标记的期望集
```
```js
cardHTML(D[0], {})
detailsHTML(D[0])   // 返回明细 HTML 字符串
```

## Gotchas
- **主价 0 不显示为 "HK$0"**，显示"暂无报价"；`p=0` 与 `p` 缺失要区分
- 陈旧度只看 `hk.date`/`cn.date`，**不看 note 里的日期**（note 是滚动日志，含历史日期）
- 明细里的 offer 价格是字符串（`"HK$1,234"`），4 位以上必须带千分位（`_validate.js` 强制）
- 整箱 offer 不能进单瓶价区间（`offSummary` 要过滤 `spec` 含"整箱/6×750"）
