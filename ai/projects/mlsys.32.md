# vLLM 推理服务与性能评测

调用方感知的延迟如何从服务端和压测端分别观察？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-mlsys.32)

## 查阅顺序

- **启动服务**　启动服务 · OpenAI-Compatible Server
- **指标接口**　服务指标
- **计算公式**　指标计算 · L137 — <code>def calculate_metrics(</code>
- **分块预填充**　性能优化 · Chunked Prefill

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 启动服务 · [docs/source/getting_started/quickstart.md](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/docs/source/getting_started/quickstart.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/2d5728be4e.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 离线示例 · [examples/offline_inference/basic/basic.py](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/examples/offline_inference/basic/basic.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/74e5e6420c.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 性能优化 · [docs/source/performance/optimization.md](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/docs/source/performance/optimization.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/b4420f5fa8.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 服务指标 · [docs/source/serving/metrics.md](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/docs/source/serving/metrics.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/363765805e.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 指标计算 · [benchmarks/benchmark_serving.py](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/benchmarks/benchmark_serving.py#L137) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/0b40943b14.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
