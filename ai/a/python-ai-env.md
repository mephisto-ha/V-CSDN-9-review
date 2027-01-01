# 装好人工智能的学习环境：Python、Jupyter、PyTorch

- 课号：mathai.1、dl.1、llm.1
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-mathai.1
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、要装什么

| 东西 | 干什么用 |
| --- | --- |
| Python 3.10 以上 | 写代码 |
| 虚拟环境 | 每个项目一个独立的房间，互不影响 |
| JupyterLab | 写一段跑一段，图直接显示在下面 |
| NumPy、pandas、matplotlib | 算数、处理表格、画图 |
| PyTorch | 训练神经网络 |

## 二、安装

```bash
python -m venv ai                      # 建一个叫 ai 的环境
source ai/bin/activate                 # Windows 用 ai\Scripts\activate
python -m pip install -U pip
pip install jupyterlab numpy pandas matplotlib scikit-learn
pip install torch                      # 显卡版本去官网页面选好系统再复制命令
jupyter lab                            # 浏览器会自动打开
```

国内下载慢，可以在 `pip install` 后面加 `-i https://pypi.tuna.tsinghua.edu.cn/simple`。

（图：装好以后的样子：左边是文件，中间写代码，结果直接显示）

## 三、确认能用

```python
import torch
x = torch.rand(2, 3)
print(x @ x.T)                              # 能算矩阵乘法
print("显卡：", torch.cuda.is_available())   # 苹果电脑看 torch.backends.mps.is_available()
```

第二行是 False 也没关系，本站的[数学基础](https://mephisto-ha.github.io/V-CSDN-9-review/#learn-mathai)和大部分[深度学习课](https://mephisto-ha.github.io/V-CSDN-9-review/#learn-dl)用处理器就能跑。

## 四、没有显卡怎么办

- 学原理：用小数据，处理器够用。本站 20 多个[科研小项目](https://mephisto-ha.github.io/V-CSDN-9-review/#lab)全部是处理器跑的

- 要训练：Google Colab、Kaggle Notebooks 有免费额度，学校的计算平台通常也能申请

- 微调大模型：按小时租显卡，用完**马上关机**，忘了关是最常见的浪费

## 五、常见报错

| 报错 | 原因 | 怎么办 |
| --- | --- | --- |
| No module named torch | 没有激活环境，或 Jupyter 用了别的环境 | 在激活后的终端里启动 Jupyter |
| CUDA out of memory | 显存不够 | 减小 batch size，或用更小的模型 |
| Torch not compiled with CUDA | 装成了处理器版本 | 卸载后按官网命令重装 |
| 中文显示成方块 | 图里没有中文字体 | 见科研画图第四节 |

## 来源

- 动手学深度学习　https://github.com/d2l-ai/d2l-zh　Apache-2.0　用于：课程代码所需环境
- PyTorch 官方安装页　https://pytorch.org/get-started/locally/　见官网　用于：安装命令生成器
