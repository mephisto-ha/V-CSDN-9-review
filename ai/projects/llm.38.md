# MiniMind 预训练与微调

预训练、SFT 与 LoRA 各自更新哪些参数？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-llm.38)

## 查阅顺序

- **训练数据**　分词与数据集 · Ⅲ SFT数据
- **预训练**　预训练 · L24 — <code>def train_epoch(epoch, loader, iters, start_step=0, wandb=None):</code>
- **SFT**　监督微调 · L24 — <code>def train_epoch(epoch, loader, iters, start_step=0, wandb=None):</code>
- **LoRA 参数**　LoRA · L43 — <code>torch.nn.utils.clip_grad_norm_(lora_params, args.grad_clip)</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 训练开销 · [README.md](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/b435e8abb4.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- 分词与数据集 · [README.md](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/693fbcc41c.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- 预训练 · [trainer/train_pretrain.py](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/trainer/train_pretrain.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/89d27c3595.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- 监督微调 · [trainer/train_full_sft.py](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/trainer/train_full_sft.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/e6d776c047.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- LoRA · [trainer/train_lora.py](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/trainer/train_lora.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/b6637c0420.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
