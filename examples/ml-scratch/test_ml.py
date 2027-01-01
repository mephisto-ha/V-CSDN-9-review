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
