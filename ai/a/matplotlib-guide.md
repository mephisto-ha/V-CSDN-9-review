# Matplotlib 科研图表规范

- 课号：python.19、research.4
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-python.19
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、一个结构记住全部

（图：在 JupyterLab 里真实运行：左边文件，中间代码，图直接显示在下面）

```python
fig, ax = plt.subplots(figsize=(7.2, 4.3))   # fig 是整张纸，ax 是纸上的一个坐标系
ax.plot(x, y, label="方法甲")                 # 所有内容都画在 ax 上
ax.set(xlabel="训练样本数", ylabel="错误率", xscale="log")
ax.legend()
fig.savefig("result.pdf")                     # 论文用矢量格式，放大不糊
```

网上很多教程用 `plt.plot`，那是给随手看一眼用的。要画两张子图、要精细控制时，一定用 `fig, ax`。

## 二、选哪种图

| 想说明 | 用 | 不要用 |
| --- | --- | --- |
| 随某个量变化的趋势 | 折线图 | 柱状图 |
| 几类之间比大小 | 柱状图，从 0 开始 | 饼图 |
| 两个量的关系 | 散点图 | 折线图 |
| 一组数的分布 | 箱线图、小提琴图、直接画点 | 只画平均值 |
| 两个因素交叉 | 热力图 | 三维柱状图 |

## 三、图表中的不确定性

```python
def band(ax, x, ys, label, color):
    """ys 的形状是（重复次数, 点数）"""
    ys = np.asarray(ys, float)
    m, se = ys.mean(0), ys.std(0, ddof=1) / np.sqrt(len(ys))
    ax.plot(x, m, label=label, color=color)
    ax.fill_between(x, m - se, m + se, color=color, alpha=.18, lw=0)
```

图注里必须写清：阴影是什么（标准差、标准误差还是置信区间），重复了几次。标准差说明数据有多散，标准误差说明平均值有多准，两者差好几倍。

（图：用上面这个函数画出的真实结果）

## 四、本站统一样式

```python
plt.rcParams.update({
    "font.family": ["Noto Sans CJK SC", "sans-serif"],   # 不设中文字体会显示成方块
    "axes.unicode_minus": False,                         # 否则负号会变成方块
    "axes.spines.top": False, "axes.spines.right": False,
    "axes.grid": True, "grid.alpha": .25, "legend.frameon": False,
})
COLORS = ["#0072B2", "#D55E00", "#009E73", "#CC79A7", "#E69F00"]   # 色盲也能分清
```

写进一个文件，所有图都导入它，论文里的图自然就统一了。

## 五、对数坐标

数据跨越好几个数量级时用。双对数坐标上的直线代表幂律，斜率就是指数。

（图：对数坐标下，尖峰和两侧的细节都看得清）

用了对数坐标，一定要在坐标轴上标明。

## 六、审稿人最讨厌的七种画法

1. 字太小，缩到双栏后看不清。画图时字号就要和正文接近

2. 柱状图纵轴不从 0 开始，差距被夸大

3. 红绿两条线，约 8% 的男性分不清

4. 没有误差范围，或没说明是什么

5. 彩虹色的热力图，用 viridis 代替

6. 图例挡住数据，直接把名字写在线旁边更好

7. 截图当图用，放大全是马赛克

## 七、画完检查

- ☐ 遮住正文，只看图和图注，能不能看懂结论

- ☐ 打印成黑白，还分得清吗

- ☐ 每个坐标轴都有名称和单位

- ☐ 一条命令能从原始数据重新生成

```
这是我的图和画图代码。请扮演挑剔的审稿人：
1. 只看图，说出你读到的结论，我来判断是否和我想的一样
2. 指出可能误导读者的地方
3. 给出最小的代码修改，不要换图的类型，除非说明理由
```

## 来源

- matplotlib　https://github.com/matplotlib/matplotlib　matplotlib License（BSD 风格）　用于：接口用法
- The Turing Way　https://github.com/the-turing-way/the-turing-way　CC BY 4.0　用于：可重复的图表
