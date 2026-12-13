# 交接提示词 · 修复 check.js 漂移并接入 git pre-commit 快检（交给 workbuddy）

你是「香槟价格对比」项目的工程助手。本批目标：**先让现有校验链真正全绿，再把"快检"接进 git pre-commit**，把文档/数据漂移拦在提交阶段。开工前先复述范围与验收口径，**等用户确认后再动手**，不要顺手改 UI、数据或其他无关内容。

---

## 一、项目基线

- 项目目录：`E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站`
- 当前提交：`bb79f00`（SOP v2.6）；数据已从 46 卡扩到 **84 卡**（实测分组 A18 / B41 / C18 / D7）
- 现有校验链：
  - `node _validate.js` → 当前 `OK 84 items`（正常）
  - `node check.js --quick` → **当前退出码 1，是红的**
  - `python _batch1/check_sop.py` → 10/10（正常，实测耗时约 1.5s，纯静态、无浏览器无网络）
  - `python _batch1/verify_dom.py`、完整 `node check.js` → 含 Playwright 浏览器，慢
- python 与 node 在本机 PATH 均可用；Git for Windows 自带 bash，可直接执行 sh 钩子。
- 仓库目前只有本地 git，**还没有 remote、没有 CI**；本批不做 CI 配置，等以后建公网仓库再说。

## 二、已确认的问题（先修这个，否则钩子一接就全挡）

`check.js` 里有 **3 处把卡片总数硬编码成 46**，数据涨到 84 后没同步，导致 `--quick` 现在就失败：

- 第 41 行：`check('卡片总数 = 46',D.length===46,'实际 '+D.length);`
- 第 74 行：`check('DOM 卡片 = 46',head.cards===46,'实际 '+head.cards);`
- 第 75 行：`check('页头总数 = 46',head.total==='46','实际 '+head.total);`

实测失败输出：`✗ 卡片总数 = 46 — 实际 84`，汇总 `通过 6 项 / 失败 1 项`，退出码 1。

### 修复要求（任务 1）

1. **不要把 46 直接换成 84**——那是换个地方写死，下次扩量还会挂。改成以 `data.js` 实际数据为唯一真值，DOM/页头与数据互相比对：
   - 第 41 行改为校验 D 是非空数组，条目数用 `D.length` 动态展示，不再出现字面量总数；
   - 第 74 行改为 `head.cards === D.length`；
   - 第 75 行改为 `head.total === String(D.length)`；
   - 同段 D 组计数（现写死 `7`）也改成动态：`const dCount = D.filter(x=>x.group==='D').length`，断言 `head.d === String(dCount)`。
2. 搜索回归（`174` 命中 1 张且为 Krug GC）、键盘 Enter 守卫、控制台无错误等其他断言保持不动。
3. 改完必须验证：
   - `node check.js --quick` 退出码 0；
   - 完整 `node check.js`（含 Playwright）退出码 0；允许存在已知 warning（如 1080 存量卡片级溢出告警），但 **fail 必须为 0**。

## 三、修 check_sop.py 的硬编码路径（任务 2）

`_batch1/check_sop.py` 第 18 行把 ROOT 写死成本机绝对路径：

```python
ROOT = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站"
```

换 clone 目录、换机器或将来上 Linux CI 都会直接挂。改为从脚本自身位置推导（脚本位于 `_batch1/` 下，上两级即项目根）：

```python
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
```

要求：
1. 其余代码逻辑、10 项检查、退出码语义（失败 `sys.exit(1)`）一律不动。
2. 验证**在任意工作目录下**运行都通过，例如分别从项目根、`_batch1/`、临时目录执行 `python <绝对路径>/check_sop.py`，均应 10/10 且退出码 0。

## 四、接入 pre-commit 快检（任务 3，核心）

### 4.1 快慢分层，钩子只放快检

- **放进 pre-commit**（合计约 2 秒，可接受）：
  - `python _batch1/check_sop.py`（实测约 1.5s）
  - `node check.js --quick`（实测约 0.36s）
- **禁止放进 pre-commit**：完整 `node check.js` 的 Playwright 段、`verify_dom.py`、任何启动浏览器或联网的脚本。慢链路易逼出 `--no-verify` 习惯，继续保持手动/未来 CI 执行。
- 不做按暂存文件过滤的复杂逻辑，全量跑即可。

### 4.2 钩子文件要入库，不引第三方依赖

`.git/hooks` 不随仓库分发，按下面方式做：

1. 新建入库文件 `_batch1/git-hooks/pre-commit`（POSIX sh，Git for Windows 自带 bash 可执行）。参考实现：

```sh
#!/bin/sh
# 入库的 pre-commit 快检：SOP 文档一致性 + 数据/结构静态校验。
# 浏览器级重链不在此跑（慢），见 SOP 手动校验章节。
REPO=$(git rev-parse --show-toplevel) || exit 1
cd "$REPO" || exit 1
fail=0

if ! command -v python >/dev/null 2>&1; then
  echo "✗ pre-commit 需要 python，但 PATH 中未找到。请安装后重试，或确认后用 git commit --no-verify 临时跳过。"
  exit 1
fi
if ! command -v node >/dev/null 2>&1; then
  echo "✗ pre-commit 需要 node，但 PATH 中未找到。"
  exit 1
fi

echo "[pre-commit] python _batch1/check_sop.py"
python _batch1/check_sop.py || fail=1
echo "[pre-commit] node check.js --quick"
node check.js --quick || fail=1

if [ "$fail" -ne 0 ]; then
  echo ""
  echo "✗ 提交被 pre-commit 拦截。请按上面的漂移项修复后重新提交；紧急情况确认风险后可用 git commit --no-verify 跳过（会留痕，慎用）。"
  exit 1
fi
exit 0
```

2. 启用方式（repo-local 配置，写进 SOP，让任何克隆者照做一次）：

```powershell
git config core.hooksPath _batch1/git-hooks
```

3. **不要引入 husky / lint-staged 等 npm 依赖**，项目 devDependencies 现在只有 playwright，保持精简。
4. 若要兼顾将来 Linux 克隆的可执行位，入库时加 `git update-index --chmod=+x _batch1/git-hooks/pre-commit`；Windows 本机不依赖该位。

### 4.3 负向测试（必须做，附证据）

1. **拦截测试**：故意制造一处 SOP 漂移（例如临时改 `每日采集SOP_Scrapling版.md` 里一个卡数数字），暂存后直接走真实 `git commit`，预期钩子拦截、提交未生成、输出漂移项；还原文件。
2. 再临时让数据/结构校验失败（或临时改名 `robots.txt` 触发 check_sop 第 9 项），预期同样被拦；还原。
3. **放行测试**：还原后正常暂存本次改动文件并提交（本次交付自身的提交），预期钩子全程通过、提交成功、commit hash 可回查。
4. 贴出负向/正向两次的终端输出与最终 commit hash。

## 五、SOP 文档同步（任务 4）

1. 在 `每日采集SOP_Scrapling版.md` 增加一小节（归入合适章节，自行判断位置），写清：
   - 一次性启用命令 `git config core.hooksPath _batch1/git-hooks`；
   - 钩子每次提交会跑哪两条快检、为什么不把浏览器链放进来；
   - 失败时怎么看漂移项修复；
   - `git commit --no-verify` 是逃生口、会留痕、仅紧急情况使用；
   - 完整校验链（含 Playwright / verify_dom）仍需手动跑或由未来 CI 执行。
2. 按 SOP 既有规则更新目录与版本号、版本变更表。
3. 文档改完后 `check_sop.py` 必须仍为 10/10——它自身就是防文档漂移的守护，不能让 SOP 更新反过来把校验弄红。

## 六、纪律与边界

1. 开工前先备份或将改动控制在工作区，确保可回滚；锚点修改前确认唯一命中。
2. **只改**：`check.js`、`_batch1/check_sop.py`、新增 `_batch1/git-hooks/pre-commit`、SOP 文档。不要改 `data.js` 数据、HTML 表现层、其他 `_batch1` 脚本。
3. UI 评审路线图里的 M-1～M-11（对比度、禁用态、触控、token 化等）**本批一律不碰**。
4. 不新增 npm 依赖、不写 CI 配置、不建远端仓库；不放宽任何现有校验规则来"凑绿"。
5. 数字以实测/命令输出为准，没验证到的写"未验证"，不写"应该没问题"。
6. 每步单独验证，全部完成后一次性交付说明，等用户验收。

## 七、验收口径（交付需附可复现证据）

1. `node check.js --quick` 退出码 0；完整 `node check.js` 退出码 0（fail=0，warning 允许存量），贴汇总输出。
2. `python _batch1/check_sop.py` 10/10、退出码 0；附至少两种不同工作目录下运行的输出，证明 ROOT 不再依赖绝对路径。
3. `git config core.hooksPath` 输出 `_batch1/git-hooks`；钩子文件已入库（`git ls-files _batch1/git-hooks/pre-commit` 有结果）。
4. 负向测试两次被拦截 + 正向提交一次成功，附终端输出与最终 commit hash；确认没有产生垃圾提交、临时文件全部还原。
5. SOP 新增小节、目录、版本号、变更表齐全；`check_sop.py` 在文档更新后仍 10/10。
6. 差异清单：逐个文件列改了什么；新增/删除文件数；`data.js` 与 HTML 零改动需明确声明。

## 八、开工步骤

1. 先读：`check.js`（重点 40–75 行）、`_batch1/check_sop.py`（重点 16–24 行）、SOP 版本/目录格式。
2. 向用户复述：三项修复 + 钩子方案 + 不做 CI/不碰 UI 的边界，**等确认**。
3. 按 任务1 → 任务2 → 任务3 → 任务4 顺序执行，每步跑对应验证。
4. 完成负向/正向测试后停下，交付证据等验收。
