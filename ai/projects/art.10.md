# OpenSCAD 产品外壳与结构尺寸

顶板开孔如何随按键间距变化？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-art.10)

## 查阅顺序

- **间距**　建模源码 · L16 — <code>switch_cutout_1u_width = 14.0;</code>
- **顶板尺寸**　建模源码 · L24 — <code>top_plate_width = (((row_count * switch_cutout_1u_pitch) + top_plate_padding_top_bottom) * 1.854) + 1.5;</code>
- **建模操作**　建模源码 · L132 — <code>module top_plate(height=0) {</code>
- **作者修订记录**　作者修订记录 · L22 — <code>* DONE Solve top plate spacing issue</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 建模源码 · [hardware/case.scad](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/case.scad#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/cde16b6855.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 布线 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 原始用料表 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 电路图 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 作者修订记录 · [TODO.org](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/TODO.org#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/f5e40b62a5.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
