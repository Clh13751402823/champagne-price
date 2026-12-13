# -*- coding: utf-8 -*-
import io

p = r"E:\新建文件夹 (3)\work输出的东西\spaces\香槟网站\data.js"
s = io.open(p, encoding="utf8").read()

old = 'defect:"品相瑕疵"'
new = 'defect:"标签瑕疵"'
n = s.count(old)
s = s.replace(old, new)
io.open(p, "w", encoding="utf8").write(s)
print(f"替换 {n} 处：品相瑕疵 → 标签瑕疵")
