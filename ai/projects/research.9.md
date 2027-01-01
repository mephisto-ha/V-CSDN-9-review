# 模型选择中的验证偏差与实验复现

调参用过的样本还能用来估计泛化误差吗？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-research.9)

## 查阅顺序

- **内层选参**　嵌套交叉验证 · L81 — <code>clf = GridSearchCV(estimator=svm, param_grid=p_grid, cv=outer_cv)</code>
- **外层评分**　嵌套交叉验证 · L87 — <code>nested_score = cross_val_score(clf, X=X_iris, y=y_iris, cv=outer_cv)</code>
- **模型选择策略**　网格搜索 · L91 — <code>def refit_strategy(cv_results):</code>
- **测试要求**　复现要求 · Tests

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 嵌套交叉验证 · [examples/model_selection/plot_nested_cross_validation_iris.py](https://github.com/scikit-learn/scikit-learn/blob/8721245511de2f225ff5f9aa5f5fadce663cd4a3/examples/model_selection/plot_nested_cross_validation_iris.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/5b50f0803b.json) · [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn/tree/8721245511de2f225ff5f9aa5f5fadce663cd4a3) 8721245511 · BSD-3-Clause
- 网格搜索 · [examples/model_selection/plot_grid_search_digits.py](https://github.com/scikit-learn/scikit-learn/blob/8721245511de2f225ff5f9aa5f5fadce663cd4a3/examples/model_selection/plot_grid_search_digits.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/46e45870b3.json) · [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn/tree/8721245511de2f225ff5f9aa5f5fadce663cd4a3) 8721245511 · BSD-3-Clause
- 复现要求 · [docs/review_criteria.md](https://github.com/openjournals/joss/blob/be1cc8a96c3737923cfb6e8928193828a570a801/docs/review_criteria.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/626c442fc7.json) · [openjournals/joss](https://github.com/openjournals/joss/tree/be1cc8a96c3737923cfb6e8928193828a570a801) be1cc8a96c · MIT
