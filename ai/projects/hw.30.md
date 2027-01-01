# KiCad 版图、用料表与制板文件

第二版改成 USB-C 后，旧物料表哪些条目要重新核对？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.30)

## 查阅顺序

- **修订记录**　作者修订记录 · L16 — <code>* DONE Update PCB to USB-C</code>
- **连接器**　PCB 布线
- **物料表**　原始用料表
- **制板边界**　板框 · L1 — <code>%TF.GenerationSoftware,KiCad,Pcbnew,5.1.9-73d0e3b20d~88~ubuntu20.10.1*%</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 原始用料表 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 布线 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 文件 · [hardware/micropad/micropad.kicad_pcb](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/micropad.kicad_pcb#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/1387d4fa42.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 板框 · [hardware/micropad/gerbers/micropad-Edge_Cuts.gbr](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/gerbers/micropad-Edge_Cuts.gbr#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/653a2c616c.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 顶层铜 · [hardware/micropad/gerbers/micropad-F_Cu.gbr](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/gerbers/micropad-F_Cu.gbr#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/05e9af5f9c.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 钻孔 · [hardware/micropad/gerbers/micropad-PTH.drl](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/gerbers/micropad-PTH.drl#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/d1aa2332b1.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 电路图 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 作者修订记录 · [TODO.org](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/TODO.org#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/f5e40b62a5.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 引脚配置 · [firmware/src/main.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/main.rs#L202) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/572a0dee33.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
