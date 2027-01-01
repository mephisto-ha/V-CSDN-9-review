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
