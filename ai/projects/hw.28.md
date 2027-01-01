# Micropad 键盘的 STM32 电路与器件

按下或转动 S1 时，STM32 的哪些引脚会收到信号？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.28)

## 查阅顺序

- **PCB**　PCB 布线
- **原理图**　电路图
- **引脚定义**　引脚配置 · L202 — <code>gpioa.pa3.into_pull_up_input(cs),   // Encoder button</code>
- **读数**　编码器读数 · L65 — <code>pub fn read_count(&amp;mut self) -&gt; i32 {</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- PCB 布线 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 电路图 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 作者说明 · [README.md](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/24059bf4b3.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 原始用料表 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 原理图源文件 · [hardware/micropad/micropad.sch](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/micropad.sch#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/0025f59ecd.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 网络表 · [hardware/micropad/micropad.net](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/micropad.net#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/2776103ee6.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 作者修订记录 · [TODO.org](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/TODO.org#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/f5e40b62a5.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 引脚配置 · [firmware/src/main.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/main.rs#L202) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/572a0dee33.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 编码器读数 · [firmware/src/encoder.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/encoder.rs#L65) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/7314128212.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
