# 香槟比价站 每日采集 · 自动化执行记录

## 运行方式
- 工作目录 `E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\_batch1`
- 命令：`"C:/Users/123/.workbuddy/binaries/python/versions/3.13.12/python" daily.py`
- 默认 ac 档，约 96s，58 条。基线由脚本自动选取（前一日同档 JSON），不要手传 --prev。

## 执行历史
- 2026-12-13 11:48 成功（重跑，覆盖了当日早前产出）。58 条 / 96s / 缺口 6（price.com.hk Turnstile ×5、rngwine 慢站）。vs 12-12 基线：涨0 跌0 新增1（millesima dom-perignon-p2 4166）消失1（cuvees georges-laval-les-chenes，需人工复核）。产出三件齐全。

- 2026-12-14 12:36 成功。132 条 / 136s / 缺口 6（price.com.hk Turnstile ×5、rngwine 慢站）。vs 12-13 基线（同为 132 条）：涨4 跌0 新增1（thevintageclub egly-ouriet les-vignes-de-bisseuil-nv 700）消失1（burgundycave dom-perignon-x-lady-gaga gift-box，需人工复核）。涨的 4 条全在 openbottle，均为 +1 HKD（496→497 等），疑似站点整体调价/取整，非行情波动。三件产出齐全。注意：实际条数 132 而非任务说明里的 58（12-13 基线 JSON 也是 132，比对口径一致）。

## 常驻注意
- 缺口 6 属已知站点级限制，不算失败。
- 消失项一律提示人工复核（可能是下架也可能是采集失败）。
- 脚本第 3/4 步会回写 data.js / history.js，属正常副作用。
