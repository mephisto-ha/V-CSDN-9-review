# 旋转编码器与 USB 媒体按键固件

旋钮的读数怎样变成音量控制？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.29)

## 查阅顺序

- **按键映射**　旋钮事件 · L56 — <code>Key::Media(MediaCode::VolumeUp),</code>
- **计数器**　编码器 · L65 — <code>pub fn read_count(&amp;mut self) -&gt; i32 {</code>
- **转动方向**　旋钮事件 · L285 — <code>let encoder_diff: i32 = encoder_sample - current_encoder_count;</code>
- **HID 实现**　USB HID · L1 — <code>use usb_device::class_prelude::*;</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 旋钮事件 · [firmware/src/main.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/main.rs#L283) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/572a0dee33.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 布线 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 编码器 · [firmware/src/encoder.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/encoder.rs#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/7314128212.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- USB HID · [firmware/src/hid.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/hid.rs#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/ffb2e00495.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 依赖版本 · [firmware/Cargo.toml](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/Cargo.toml#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/9010d1aa4f.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 电路图 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 作者修订记录 · [TODO.org](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/TODO.org#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/f5e40b62a5.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 编码器读数 · [firmware/src/encoder.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/encoder.rs#L65) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/7314128212.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
