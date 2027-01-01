# Micropad 的 OpenSCAD 外壳与板框

更换连接器后，外壳哪些尺寸也得改？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.31)

## 查阅顺序

- **改版记录**　作者修订记录 · L16 — <code>* DONE Update PCB to USB-C</code>
- **接口尺寸**　外壳参数 · L51 — <code>usb_width = 9;</code>
- **板卡尺寸**　外壳参数 · L62 — <code>pcb_width = 76.4;</code>
- **开孔**　外壳参数 · L165 — <code>module usb_case_cutout() {</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 外壳参数 · [hardware/case.scad](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/case.scad#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/cde16b6855.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 布线 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 工程说明 · [README.md](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/24059bf4b3.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 板框坐标 · [hardware/micropad/gerbers/micropad-Edge_Cuts.gbr](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/gerbers/micropad-Edge_Cuts.gbr#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/653a2c616c.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 电路图 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 作者修订记录 · [TODO.org](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/TODO.org#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/f5e40b62a5.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 引脚配置 · [firmware/src/main.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/main.rs#L202) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/572a0dee33.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
