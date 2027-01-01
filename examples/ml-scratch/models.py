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
