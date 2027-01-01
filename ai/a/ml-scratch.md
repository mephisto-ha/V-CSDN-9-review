# 机器学习算法实现

- 课号：python.17、ml.21、mathai.16
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-python.17
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

只用 numpy 手写反向传播，用数值梯度验证推导是否正确，再用交叉验证公平地比较模型。

## 一、怎么运行

```bash
pip install numpy pytest
python train.py
python -m pytest -q
```

验证情况：6 项测试通过，手写梯度与数值梯度一致。

## 二、项目架构

```
data.py ──> 训练集 ──> Scaler.fit（只看训练集）──> model.fit
       └──> 测试集 ──> Scaler.transform ────────> model.predict ──> metrics
```

三个模型都有 `fit` 和 `predict`，所以 `train.py` 可以用同一段代码比较它们。这正是 scikit-learn 的设计。

在交错月牙数据上的实际结果：

| 模型 | 交叉验证准确率 | 测试集准确率 |
| --- | --- | --- |
| 总是猜多数类 |  | 0.525 |
| 逻辑回归 | 0.873 ± 0.041 | 0.892 |
| 两层神经网络 | 0.975 ± 0.017 | 0.958 |

逻辑回归只能画一条直线，所以上限就在那里。换成神经网络才能弯过去。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `data.py` | 生成数据、划分、标准化 |
| `models.py` | 三个模型，接口统一 |
| `metrics.py` | 混淆矩阵、查准查全、交叉验证 |
| `train.py` | 完整的实验流程 |
| `test_ml.py` | 梯度检验和手算指标 |

## 四、为什么这样分

- 先跑最笨的基准。复杂模型赢不了它，就说明哪里不对

- `loss_and_grad` 单独写成函数，才能用数值梯度检查推导

- 选模型只看交叉验证，测试集最后才用一次，否则等于提前看了答案

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| 损失变成 nan | 学习率太大或数值溢出 | 先把学习率缩小十倍，再看有没有对很大的数取指数 |
| 损失不下降 | 梯度写错、学习率太小或数据没有标准化 | 先做梯度检验，再让模型记住十个样本 |
| shapes not aligned | 矩阵形状对不上 | 把每一步的形状写成注释逐行核对 |
| 训练很好、测试很差 | 过拟合或数据泄漏 | 标准化是不是用了全部数据 |
| 准确率 95% 却没有用 | 类别不平衡 | 看查全率，和“总是猜多数类”比较 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 给 MLP 加一层隐藏层，先写梯度检验再改代码

2. 加入早停：验证集损失连续十轮不降就停

3. 用 PyTorch 重写，对比代码量，确认结果接近

## 七、交给 AI 的提示词

```
我来推导两层网络对 W1 的梯度，写在下面。请逐步检查，只指出第一处错误和原因，不要直接给完整推导。
```

## data.py

生成数据、划分、标准化

````
"""数据：生成、划分、标准化。只用 numpy。"""
import numpy as np

 
def two_moons(n: int, noise: float, seed: int) -> tuple[np.ndarray, np.ndarray]:
    """两个交错的月牙，直线分不开，用来说明为什么需要非线性模型。"""
    rng = np.random.default_rng(seed)
    t = rng.uniform(0, np.pi, n)
    y = rng.integers(0, 2, n)
    x = np.where(y[:, None] == 0, np.c_[np.cos(t), np.sin(t)], np.c_[1 - np.cos(t), 0.5 - np.sin(t)])
    return x + rng.normal(0, noise, x.shape), y

 
def split(x, y, ratio: float, seed: int):
    """打乱后划分成训练集和测试集。"""
    idx = np.random.default_rng(seed).permutation(len(x))
    k = int(len(x) * ratio)
    return x[idx[:k]], y[idx[:k]], x[idx[k:]], y[idx[k:]]

 
class Scaler:
    """标准化：减均值、除以标准差。

    均值和标准差只能从训练集算。用全部数据来算，测试集的信息就泄漏进了训练，成绩会虚高。
    """

    def fit(self, x):
        self.mean, self.std = x.mean(axis=0), x.std(axis=0) + 1e-12
        return self

    def transform(self, x):
        return (x - self.mean) / self.std
````

## models.py

三个模型，接口统一

````
"""三个模型：线性回归、逻辑回归、两层神经网络。接口统一为 fit 和 predict。"""
import numpy as np

 
class LinearRegression:
    """最小二乘的解析解，加一点 L2 正则。"""

    def __init__(self, l2: float = 0.0):
        self.l2 = l2

    def fit(self, x, y):
        a = np.c_[x, np.ones(len(x))]                      # 末尾补一列 1，偏置就能和权重一起求
        reg = self.l2 * np.eye(a.shape[1])
        reg[-1, -1] = 0                                    # 偏置不参与正则
        self.w = np.linalg.solve(a.T @ a + reg, a.T @ y)   # 解方程比先求逆更快也更稳定
        return self

    def predict(self, x):
        return np.c_[x, np.ones(len(x))] @ self.w

 
def sigmoid(z):
    return 0.5 * (1 + np.tanh(z / 2))                      # 等价于 1/(1+e^-z)，但 z 很大时不会溢出

 
class LogisticRegression:
    """逻辑回归，用梯度下降训练。"""

    def __init__(self, lr=0.5, epochs=500, l2=0.0):
        self.lr, self.epochs, self.l2 = lr, epochs, l2

    def loss_and_grad(self, w, x, y):
        """返回交叉熵损失和梯度。单独写出来，才能做梯度检验。"""
        z = x @ w[:-1] + w[-1]
        loss = np.mean(np.logaddexp(0, z) - y * z) + 0.5 * self.l2 * w[:-1] @ w[:-1]
        err = sigmoid(z) - y                               # 交叉熵配 sigmoid，求导后正好是“预测减真实”
        return loss, np.r_[x.T @ err / len(x) + self.l2 * w[:-1], err.mean()]

    def fit(self, x, y):
        self.w = np.zeros(x.shape[1] + 1)
        self.history = []
        for _ in range(self.epochs):
            loss, g = self.loss_and_grad(self.w, x, y)
            self.w -= self.lr * g
            self.history.append(loss)
        return self

    def predict(self, x):
        return (x @ self.w[:-1] + self.w[-1] > 0).astype(int)

 
class MLP:
    """输入层、一个隐藏层、输出层。反向传播全部手写。"""

    def __init__(self, hidden=16, lr=0.05, epochs=300, batch=32, l2=1e-4, seed=0):
        self.hidden, self.lr, self.epochs, self.batch, self.l2 = hidden, lr, epochs, batch, l2
        self.rng = np.random.default_rng(seed)

    def init(self, d):
        """He 初始化：配合 ReLU 使用。全部初始化为 0 的话，所有神经元会学成一模一样。"""
        h = self.hidden
        self.p = {"W1": self.rng.normal(0, np.sqrt(2 / d), (d, h)), "b1": np.zeros(h),
                  "W2": self.rng.normal(0, np.sqrt(2 / h), h), "b2": np.zeros(1)}

    def loss_and_grad(self, x, y):
        p, n = self.p, len(x)
        # 前向：逐层算出结果，并记住中间值
        z1 = x @ p["W1"] + p["b1"]                         # (n, h)
        a1 = np.maximum(z1, 0)                             # ReLU
        z2 = a1 @ p["W2"] + p["b2"]                        # (n,)
        loss = np.mean(np.logaddexp(0, z2) - y * z2) + 0.5 * self.l2 * ((p["W1"] ** 2).sum() + (p["W2"] ** 2).sum())
        # 反向：从输出往回，用链式法则一层层求导。每个梯度的形状必须和参数一样
        d2 = (sigmoid(z2) - y) / n                         # (n,)
        d1 = np.outer(d2, p["W2"]) * (z1 > 0)              # (n, h)，ReLU 在负半轴的导数是 0
        return loss, {"W2": a1.T @ d2 + self.l2 * p["W2"], "b2": np.array([d2.sum()]),
                      "W1": x.T @ d1 + self.l2 * p["W1"], "b1": d1.sum(axis=0)}

    def fit(self, x, y):
        self.init(x.shape[1])
        v = {k: np.zeros_like(a) for k, a in self.p.items()}
        self.history = []
        for _ in range(self.epochs):
            order, total = self.rng.permutation(len(x)), 0.0   # 每轮重新打乱
            for i in range(0, len(x), self.batch):
                b = order[i:i + self.batch]
                loss, g = self.loss_and_grad(x[b], y[b])
                total += loss * len(b)
                for k in self.p:                           # 带动量的小批量梯度下降
                    v[k] = 0.9 * v[k] - self.lr * g[k]
                    self.p[k] += v[k]
            self.history.append(total / len(x))
        return self

    def predict(self, x):
        return (np.maximum(x @ self.p["W1"] + self.p["b1"], 0) @ self.p["W2"] + self.p["b2"] > 0).astype(int)
````

## metrics.py

混淆矩阵、查准查全、交叉验证

````
"""评价指标。"""
import numpy as np

 
def confusion(y, pred) -> dict[str, int]:
    """混淆矩阵。TP 真正例，FP 误报，FN 漏报，TN 真负例。"""
    y, pred = np.asarray(y), np.asarray(pred)
    return {"TP": int(((y == 1) & (pred == 1)).sum()), "FP": int(((y == 0) & (pred == 1)).sum()),
            "FN": int(((y == 1) & (pred == 0)).sum()), "TN": int(((y == 0) & (pred == 0)).sum())}

 
def scores(y, pred) -> dict[str, float]:
    c = confusion(y, pred)
    p = c["TP"] / max(c["TP"] + c["FP"], 1)                # 查准率：判为正的里面有多少是对的
    r = c["TP"] / max(c["TP"] + c["FN"], 1)                # 查全率：真正的正例里找出了多少
    return {"accuracy": (c["TP"] + c["TN"]) / len(y), "precision": p, "recall": r, "f1": 2 * p * r / max(p + r, 1e-12)}

 
def cross_validate(make, x, y, k: int = 5, seed: int = 0) -> tuple[float, float]:
    """k 折交叉验证，返回准确率的平均值和标准差。差距小于标准差时，不要急着说谁更好。"""
    folds = np.array_split(np.random.default_rng(seed).permutation(len(x)), k)
    acc = []
    for i in range(k):
        train = np.concatenate([f for j, f in enumerate(folds) if j != i])
        acc.append(np.mean(make().fit(x[train], y[train]).predict(x[folds[i]]) == y[folds[i]]))
    return float(np.mean(acc)), float(np.std(acc))
````

## train.py

完整的实验流程

````
"""完整实验：同一份数据，先跑最简单的基准，再看复杂模型是否真的更好。运行：python train.py"""
import numpy as np

import metrics
from data import Scaler, split, two_moons
from models import MLP, LogisticRegression

 
def main():
    x, y = two_moons(600, noise=0.2, seed=1)
    xa, ya, xb, yb = split(x, y, 0.8, seed=2)
    s = Scaler().fit(xa)                                   # 只用训练集
    xa, xb = s.transform(xa), s.transform(xb)
    print(f"总是猜多数类：{max(np.mean(yb), 1 - np.mean(yb)):.3f}")
    for name, make in {"逻辑回归": LogisticRegression, "神经网络": MLP}.items():
        mean, std = metrics.cross_validate(make, xa, ya)   # 选模型只看交叉验证
        test = metrics.scores(yb, make().fit(xa, ya).predict(xb))   # 测试集只在最后用一次
        print(f"{name}：交叉验证 {mean:.3f} ± {std:.3f}，测试集 " + "  ".join(f"{k} {v:.3f}" for k, v in test.items()))

 
if __name__ == "__main__":
    main()
````

## test_ml.py

梯度检验和手算指标

````
import numpy as np
import pytest

import metrics
from data import Scaler, split, two_moons
from models import MLP, LinearRegression, LogisticRegression

rng = np.random.default_rng(0)

 
def numeric(f, w, eps=1e-6):
    """数值梯度：把每个参数往两边各挪一点，看损失变化多少。慢但可靠，用来检验手写的梯度。"""
    g = np.zeros_like(w)
    for i in np.ndindex(w.shape):
        old = w[i]
        w[i] = old + eps
        up = f()
        w[i] = old - eps
        g[i] = (up - f()) / (2 * eps)
        w[i] = old
    return g

 
def test_linear_recovers_truth():
    x = rng.normal(size=(200, 3))
    m = LinearRegression().fit(x, x @ [2, -1, 0.5] + 4)
    assert np.allclose(m.w, [2, -1, 0.5, 4])

 
def test_logistic_gradient():
    m, x, y, w = LogisticRegression(l2=0.1), rng.normal(size=(20, 3)), rng.integers(0, 2, 20), rng.normal(size=4)
    assert np.allclose(m.loss_and_grad(w, x, y)[1], numeric(lambda: m.loss_and_grad(w, x, y)[0], w), atol=1e-6)

 
def test_mlp_gradient():
    m, x, y = MLP(hidden=5), rng.normal(size=(12, 3)), rng.integers(0, 2, 12)
    m.init(3)
    g = m.loss_and_grad(x, y)[1]
    for k, p in m.p.items():
        assert np.allclose(g[k], numeric(lambda: m.loss_and_grad(x, y)[0], p), atol=1e-6), k

 
def test_mlp_can_memorize_a_few_samples():
    """连十个样本都记不住，说明代码有错，不是模型不够大。这是排查训练问题的第一步。"""
    x, y = rng.normal(size=(10, 2)), rng.integers(0, 2, 10)
    assert (MLP(hidden=32, epochs=800, l2=0).fit(x, y).predict(x) == y).all()

 
def test_mlp_beats_linear_on_moons():
    xa, ya, xb, yb = split(*two_moons(600, 0.2, 1), 0.8, 2)
    s = Scaler().fit(xa)
    acc = [metrics.scores(yb, m.fit(s.transform(xa), ya).predict(s.transform(xb)))["accuracy"] for m in (LogisticRegression(), MLP())]
    assert acc[1] > 0.93 and acc[1] > acc[0] + 0.05

 
def test_metrics_by_hand():
    y, p = [1, 1, 1, 0, 0, 0, 0, 0], [1, 1, 0, 1, 0, 0, 0, 0]
    assert metrics.confusion(y, p) == {"TP": 2, "FP": 1, "FN": 1, "TN": 4}
    s = metrics.scores(y, p)
    assert s["accuracy"] == 0.75 and s["precision"] == pytest.approx(2 / 3) and s["f1"] == pytest.approx(2 / 3)
````
