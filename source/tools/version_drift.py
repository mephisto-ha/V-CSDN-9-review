"""同一段调用在两个库版本里分别运行，记录异常、返回类型和数值。

对应论文：CodeSync（ICML 2025）讨论的问题，库升级后旧写法还可靠吗。
这是 V-CSDN 自己设计的小试验，不是论文代码，也不使用论文数据。

用法（两个隔离环境各跑一次，再合并）：
  python -m venv old && old/bin/pip install numpy==1.26.4 pandas==2.1.4
  python -m venv new && new/bin/pip install numpy pandas
  old/bin/python version_drift.py > old.json
  new/bin/python version_drift.py > new.json
"""
import json, platform, sys, warnings
import numpy as np, pandas as pd

CASES = [
    ("np.trapz", "梯形积分", "np.trapz([1, 2, 3])", ""),
    ("np.product", "连乘", "np.product([2, 3, 4])", ""),
    ("np.float_", "类型别名", "np.float_(1.5)", ""),
    ("float32 加 Python 小数", "单精度数加 3.1", "np.float32(3) + 3.1", ""),
    ("uint8 加 200", "图像像素加亮", "np.uint8(100) + 200", ""),
    ("np.array(copy=False)", "避免复制", "np.array([1, 2], copy=False)", ""),
    ("链式赋值", "改掉表里第一个值", "df['price'].tolist()", "df = pd.DataFrame({'price': [10, 20]})\ndf['price'][0] = 99"),
    ("取列后修改", "改副本会不会影响原表", "df['price'].tolist()", "df = pd.DataFrame({'price': [10, 20]})\ns = df['price']\ns.iloc[0] = 99"),
    ("字符串列类型", "判断是不是文本列", "str(pd.Series(['a', 'b']).dtype)", ""),
    ("DataFrame.applymap", "逐格处理", "pd.DataFrame({'a': [1, 2]}).applymap(lambda x: x * 2)['a'].tolist()", ""),
    ("按月重采样 'M'", "按月汇总", "pd.Series([1, 2], index=pd.to_datetime(['2026-01-05', '2026-02-05'])).resample('M').sum().tolist()", ""),
]
rows = []
for key, goal, expr, setup in CASES:
    env = {"np": np, "pd": pd}
    with warnings.catch_warnings(record=True) as w:
        warnings.simplefilter("always")
        try:
            exec(setup, env); v = eval(expr, env)
            r = {"ok": True, "type": type(v).__module__.split(".")[0] + "." + type(v).__name__, "value": repr(v)[:160]}
        except Exception as e:
            r = {"ok": False, "type": type(e).__name__, "value": str(e).split("\n")[0][:220]}
    r["warn"] = sorted({x.category.__name__ for x in w})
    rows.append({"key": key, "goal": goal, "code": (setup + "\n" if setup else "") + expr, **r})
json.dump({"python": platform.python_version(), "numpy": np.__version__, "pandas": pd.__version__, "rows": rows}, sys.stdout, ensure_ascii=False, indent=1)
