# RAGFlow 论文切分与知识库检索

采购要求里的权限和引用，在源码里由哪几行负责？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-aiapp.16)

## 查阅顺序

- **采购要求**　采购与实现
- **过滤条件**　检索逻辑 · L55 — <code>def get_filters(self, req):</code>
- **相似度阈值**　检索逻辑 · L327 — <code>def floor_sim(score):</code>
- **补引用**　引用定位 · L196 — <code>thr = 0.63</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 采购与实现
- 系统设计 · [README_zh.md](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/README_zh.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/c009b225c4.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 论文切分 · [rag/app/paper.py](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/rag/app/paper.py#L136) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/d9e7c988f1.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 引用定位 · [rag/nlp/search.py](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/rag/nlp/search.py#L147) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/32c71de5c7.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 检索逻辑 · [rag/nlp/search.py](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/rag/nlp/search.py#L293) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/32c71de5c7.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 通用切分 · [rag/app/naive.py](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/rag/app/naive.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/1eb87304b4.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 采购记录
  - [对外经济贸易大学 · 应用经济学教研大模型知识库](https://www.ccgp.gov.cn/cggg/zygg/cjgg/202601/t20260120_26097049.htm) · 成交公告 · 2026.01 · 访问受限
  - [江苏省税务局 · 智能知识库优化服务](https://www.ccgp.gov.cn/cggg/zygg/cjgg/202510/t20251020_25533946.htm) · 成交公告 · 2025.10 · 访问受限
