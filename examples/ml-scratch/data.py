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
