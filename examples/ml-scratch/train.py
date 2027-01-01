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
