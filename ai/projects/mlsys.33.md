# GPU 硬件与推理成本

如何比较按卡时计费与按 token 计费的成本？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-mlsys.33)

## 查阅顺序

- **硬件结构**　硬件原理 · GPU和其他加速卡
- **多卡同步**　多卡训练 · 数据同步
- **训练记录**　训练开销
- **用量测算**　调用计费

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 硬件原理 · [chapter_computational-performance/hardware.md](https://github.com/d2l-ai/d2l-zh/blob/e6b18ccea71451a55fcd861d7b96fddf2587b09a/chapter_computational-performance/hardware.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/a32418e477.json) · [d2l-ai/d2l-zh](https://github.com/d2l-ai/d2l-zh/tree/e6b18ccea71451a55fcd861d7b96fddf2587b09a) e6b18ccea7 · CC BY-SA 4.0 · MIT-0
- 多卡训练 · [chapter_computational-performance/multiple-gpus.md](https://github.com/d2l-ai/d2l-zh/blob/e6b18ccea71451a55fcd861d7b96fddf2587b09a/chapter_computational-performance/multiple-gpus.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/3589eb1bf8.json) · [d2l-ai/d2l-zh](https://github.com/d2l-ai/d2l-zh/tree/e6b18ccea71451a55fcd861d7b96fddf2587b09a) e6b18ccea7 · CC BY-SA 4.0 · MIT-0
- 训练开销 · [README.md](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/3d96a7fe8d.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- 调用计费
  - [阿里云百炼 · Qwen Plus 价格](https://help.aliyun.com/zh/model-studio/qwen-plus) · Qwen Plus · 输入 ≤ 128k · 普通模式 · 每百万 token
