# “解码器”模型

- 课号：llm.5
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-llm.5
- 来源：Hugging Face 大模型课程（中文） https://github.com/huggingface/course/blob/main/chapters/zh-CN/chapter1/6.mdx
- 许可：Apache-2.0

---

“解码器”模型仅使用 Transformer 模型的解码器部分。在每个阶段，对于给定的单词，注意力层只能获取到句子中位于将要预测单词前面的单词。这些模型通常被称为自回归模型。

“解码器”模型的预训练通常围绕预测句子中的下一个单词进行。

这些模型最适合处理文本生成的任务。

该系列模型的典型代表有：

- [CTRL](https://huggingface.co/transformers/model_doc/ctrl)

- [GPT](https://huggingface.co/docs/transformers/model_doc/openai-gpt)

- [GPT-2](https://huggingface.co/transformers/model_doc/gpt2)

- [Transformer XL](https://huggingface.co/transformers/model_doc/transfor-xl)
