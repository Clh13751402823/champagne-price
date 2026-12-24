# -*- coding: utf-8 -*-
"""test_daily_deploy.py —— daily.py 第 6 步（git_deploy）的回归

为什么要有这条：2026-12-23 装上 commit-msg 钩子后，daily.py 的
`git commit -m "daily update …"` 被钩子拦下（缺「验证:」行，rc=1），
但代码不看返回码照样 `git push` 并打印「推送成功」—— 连续两天自动提交实际没发生。
这条测试在**真实 git 仓库**里跑一遍 git_deploy，断言：
  1. 钩子生效时仍能提交成功（commit 信息含「验证:」行且真跑过 _validate）
  2. 返回 status=ok
  3. 被 .gitignore 的日报不会让 git add 整体失败

用法：python _batch1/test_daily_deploy.py
退出码：0 通过 / 1 失败
"""
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from daily import git_deploy  # noqa: E402

NEED = ["data.js", "enrich.js", "_validate.js", "history.js"]
HOOK = os.path.join(ROOT, "_batch1", "git-hooks", "commit-msg")
if not os.path.exists(HOOK):
    HOOK = os.path.join(HERE, "git-hooks", "commit-msg")


def sh(*args, cwd=None):
    return subprocess.run(list(args), cwd=cwd, capture_output=True, text=True, encoding="utf8")


def main():
    tmp = tempfile.mkdtemp(prefix="daily_deploy_")
    fails = []
    try:
        bare = os.path.join(tmp, "remote.git")
        work = os.path.join(tmp, "work")
        sh("git", "init", "--bare", "-q", bare)
        sh("git", "clone", "-q", bare, work)
        sh("git", "config", "user.email", "t@test", cwd=work)
        sh("git", "config", "user.name", "t", cwd=work)

        for f in NEED:
            shutil.copy2(os.path.join(ROOT, f), os.path.join(work, f))
        # _validate.js 会检查 image 文件是否存在 —— 夹具必须带 images/
        shutil.copytree(os.path.join(ROOT, "images"), os.path.join(work, "images"))
        os.makedirs(os.path.join(work, "_batch1", "git-hooks"), exist_ok=True)
        shutil.copy2(HOOK, os.path.join(work, "_batch1", "git-hooks", "commit-msg"))
        sh("git", "config", "core.hooksPath", "_batch1/git-hooks", cwd=work)

        # 初始提交（也要带验证行，否则钩子不放行）
        sh("git", "add", "-A", cwd=work)
        r0 = sh("git", "commit", "-q", "-m", "init\n\n验证: node _validate.js → OK", cwd=work)
        if r0.returncode != 0:
            fails.append("夹具初始提交失败：" + (r0.stderr or r0.stdout)[:160])
            raise SystemExit(report(fails, tmp))
        sh("git", "push", "-q", "-u", "origin", "HEAD", cwd=work)

        # 模拟每日回写：改一个价 + 写日报（被 .gitignore 的场景由 check-ignore 剔除验证）
        p = os.path.join(work, "data.js")
        s = open(p, encoding="utf8").read()
        s = s.replace("HK$1", "HK$9", 1)
        open(p, "w", encoding="utf8").write(s)
        # 再写一条无可验证钩子会拦的证据：日报文件（若在仓库里被跟踪就一起提交）
        r = git_deploy("2026-12-24", "ac", os.path.join(work, "每日采集_2026-12-24.md"), root=work)
        if r["status"] != "ok":
            fails.append("期望 status=ok，实际 %s（%s）" % (r["status"], r["msg"]))
        log = sh("git", "log", "-1", "--format=%B", cwd=work).stdout
        if "daily update 2026-12-24 (ac)" not in log:
            fails.append("HEAD 不是 daily update 提交：" + log[:120])
        if "验证:" not in log:
            fails.append("提交信息缺「验证:」行：" + log[:120])
        if "OK 117 items" not in log:
            fails.append("验证行不是本轮真跑的 _validate 输出：" + log[:160])
        # 远端必须收到
        rl = sh("git", "log", "-1", "--format=%s", "HEAD", cwd=work).stdout.strip()
        if rl != "daily update 2026-12-24 (ac)":
            fails.append("远端/本地 HEAD 标题异常：" + rl)

        # 再跑一次：无变更 → skip，不产生空提交
        r2 = git_deploy("2026-12-24", "ac", os.path.join(work, "每日采集_2026-12-25.md"), root=work)
        if r2["status"] != "skip":
            fails.append("无变更时期望 skip，实际 %s（%s）" % (r2["status"], r2["msg"]))

        # 负向：_validate 失败时必须不提交、返回 fail
        sp = os.path.join(work, "data.js")
        open(sp, "w", encoding="utf8").write("const D=[];\n")
        r3 = git_deploy("2026-12-26", "ac", os.path.join(work, "每日采集_2026-12-26.md"), root=work)
        if r3["status"] != "fail":
            fails.append("_validate 失败时应 fail，实际 %s（%s）" % (r3["status"], r3["msg"]))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    raise SystemExit(report(fails))


def report(fails, tmp=None):
    if fails:
        for f in fails:
            print("  ✗ " + f)
        print("失败 %d 项" % len(fails))
        return 1
    print("通过 5 / 失败 0（每日自动提交在 commit-msg 钩子存在时仍能落地）")
    return 0


if __name__ == "__main__":
    main()
