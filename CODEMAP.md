# V-CSDN 9.0 源码阅读指南

[本次变更与检查入口](REVIEW.md) · [项目索引构建](source/project-index.cjs) · [报价底稿](source/estimate.jsx)

同一份源码构建出网页版（index.html、web/）、离线版（offline.html）和 AI 可读目录（ai/、llms.txt）。按模块读下面的文本文件即可理解设计，完整图片、下载包与课程正文只在需要时读取。

| 主题 | 源码 |
|---|---|
| 构建入口 | [build.cjs](source/build.cjs) · [boot.js](source/boot.js) · [ai.cjs](source/ai.cjs) · [package.json](source/package.json) |
| 正文修正 | [fixes.json](source/fixes.json) · [link-map.json](source/link-map.json) · [repair.cjs](source/repair.cjs) |
| 按需加载与本机存储 | [data.js](source/data.js) · [store.js](source/store.js) |
| 课内操作页 | [extra.js](source/extra.js) · [trace.jsx](source/trace.jsx) · [refund.jsx](source/refund.jsx) · [hardware.jsx](source/hardware.jsx) · [evidence.jsx](source/evidence.jsx) · [layout.jsx](source/layout.jsx) · [paper.jsx](source/paper.jsx) |
| 账号、知识库与工作流 | [api.js](source/api.js) · [account.jsx](source/account.jsx) · [knowledge.jsx](source/knowledge.jsx) · [flows.jsx](source/flows.jsx) · [md.jsx](source/md.jsx) · [files.js](source/files.js) |
| Cloudflare 服务 | [worker.js](cloud/src/worker.js) · [auth.js](cloud/src/auth.js) · [kb.js](cloud/src/kb.js) · [flow.js](cloud/src/flow.js) · [mcp.js](cloud/src/mcp.js) · [text.js](cloud/src/text.js) · [0001_init.sql](cloud/migrations/0001_init.sql) |
| 检查与试验 | [audit.mjs](source/tools/audit.mjs) · [stock-mutation.mjs](source/tools/stock-mutation.mjs) · [version_drift.py](source/tools/version_drift.py) · [tests/](tests/) |
| 主站、导航和课表 | [base.js](source/base.js) · [main.jsx](source/main.jsx) |
| 项目阅读、账本与作品 | [inside8.jsx](source/inside8.jsx) · [originals7.jsx](source/originals7.jsx) |
| 源码对比、笔记和电路图 | [review8.jsx](source/review8.jsx) · [notes8.jsx](source/notes8.jsx) · [schematic8.jsx](source/schematic8.jsx) |
| 课程与真实文件的定位 | [route8.js](source/route8.js) · [sources7.json](source/sources7.json) |
| 仿真台与编译器 | [bench.jsx](source/bench.jsx) · [board.js](source/board.js) · [cc.js](source/cc.js) · [cc-front.js](source/cc-front.js) · [avr.js](source/avr.js) |
| 专栏与原作 | [readings.js](source/readings.js) · [catalog.js](source/catalog.js) · [opensource.js](source/opensource.js) · [features.js](source/features.js) |
| 书库与工作室 | [lib.jsx](source/lib.jsx) · [eyes.jsx](source/eyes.jsx) · [studio.jsx](source/studio.jsx) |
| 界面样式 | [base.css](source/base.css) · [site.css](source/site.css) · [site2.css](source/site2.css) · [inside8.css](source/inside8.css) · [site9.css](source/site9.css) |

[范例源码](examples/) · [课序与来源](docs/credits.md) · [原件目录](COURSES-8.md)

## 数据结构

- source/courses.json 中 content.course.tracks 按方向组织课序。stages[].l 按顺序引用 lessons 或带 @ 的文章 ID。跨方向会复用同一篇材料。
- source/sources7.json 中 units、bridge、focus81 分别记录课号、普通课关联、原件的位置。
- source/inside8.json 的 units 描述页签，pages 提供课内文件内容，meta 保存许可与原件包。需要阅读时可通过下表的小文件索引先定位。

## 课内原件

### [research.7　Zotero 文献管理与笔记](https://mephisto-ha.github.io/V-CSDN-9-review/#l-research.7)

- 快速开始　zotero-chinese/wiki　user-guide/quick-start.md
- 阅读笔记　zotero-chinese/wiki　user-guide/take-notes.md
- 论文中的引用　openjournals/joss　docs/example_paper.md

### [research.8　公开零售数据与 Pandas 数据预处理](https://mephisto-ha.github.io/V-CSDN-9-review/#l-research.8)

- 逐笔查账　Daqing Chen / Online Retail　retail
- Pandas 预处理　d2l-ai/d2l-zh　chapter_preliminaries/pandas.md
- Jupyter 环境　d2l-ai/d2l-zh　chapter_appendix-tools-for-deep-learning/jupyter.md

### [research.9　模型选择中的验证偏差与实验复现](https://mephisto-ha.github.io/V-CSDN-9-review/#l-research.9)

- 嵌套交叉验证　scikit-learn/scikit-learn　examples/model_selection/plot_nested_cross_validation_iris.py
- 网格搜索　scikit-learn/scikit-learn　examples/model_selection/plot_grid_search_digits.py
- 复现要求　openjournals/joss　docs/review_criteria.md

### [research.10　JOSS 的软件论文与同行评审](https://mephisto-ha.github.io/V-CSDN-9-review/#l-research.10)

- 论文样稿　openjournals/joss　docs/example_paper.md
- 提交要求　openjournals/joss　docs/submitting.md
- 评审标准　openjournals/joss　docs/review_criteria.md
- 审稿表　openjournals/joss　docs/review_checklist.md
- 审稿人指南　openjournals/joss　docs/reviewer_guidelines.md

### [research.11　开源之夏的项目申报与导师职责](https://mephisto-ha.github.io/V-CSDN-9-review/#l-research.11)

- 学生指南　summer-ospp/help　docs/student.md
- 申请材料　summer-ospp/help　docs/proj_apply.md
- 导师指南　summer-ospp/help　docs/mentor.md
- 教材协作　d2l-ai/d2l-zh　chapter_appendix-tools-for-deep-learning/contributing.md

### [hw.28　Micropad 键盘的 STM32 电路与器件](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.28)

- PCB 布线　blakesmith/micropad　pcb
- 电路图　blakesmith/micropad　sch
- 作者说明　blakesmith/micropad　README.md
- 原始用料表　blakesmith/micropad　bom
- 原理图源文件　blakesmith/micropad　hardware/micropad/micropad.sch
- 网络表　blakesmith/micropad　hardware/micropad/micropad.net
- 作者修订记录　blakesmith/micropad　TODO.org
- 引脚配置　blakesmith/micropad　firmware/src/main.rs　L202
- 编码器读数　blakesmith/micropad　firmware/src/encoder.rs　L65

### [hw.29　旋转编码器与 USB 媒体按键固件](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.29)

- 旋钮事件　blakesmith/micropad　firmware/src/main.rs　L283
- PCB 布线　blakesmith/micropad　pcb
- 编码器　blakesmith/micropad　firmware/src/encoder.rs
- USB HID　blakesmith/micropad　firmware/src/hid.rs
- 依赖版本　blakesmith/micropad　firmware/Cargo.toml
- 电路图　blakesmith/micropad　sch
- 作者修订记录　blakesmith/micropad　TODO.org
- 编码器读数　blakesmith/micropad　firmware/src/encoder.rs　L65

### [hw.30　KiCad 版图、用料表与制板文件](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.30)

- 原始用料表　blakesmith/micropad　bom
- PCB 布线　blakesmith/micropad　pcb
- PCB 文件　blakesmith/micropad　hardware/micropad/micropad.kicad_pcb
- 板框　blakesmith/micropad　hardware/micropad/gerbers/micropad-Edge_Cuts.gbr
- 顶层铜　blakesmith/micropad　hardware/micropad/gerbers/micropad-F_Cu.gbr
- 钻孔　blakesmith/micropad　hardware/micropad/gerbers/micropad-PTH.drl
- 电路图　blakesmith/micropad　sch
- 作者修订记录　blakesmith/micropad　TODO.org
- 引脚配置　blakesmith/micropad　firmware/src/main.rs　L202

### [hw.31　Micropad 的 OpenSCAD 外壳与板框](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.31)

- 外壳参数　blakesmith/micropad　hardware/case.scad
- PCB 布线　blakesmith/micropad　pcb
- 工程说明　blakesmith/micropad　README.md
- 板框坐标　blakesmith/micropad　hardware/micropad/gerbers/micropad-Edge_Cuts.gbr
- 电路图　blakesmith/micropad　sch
- 作者修订记录　blakesmith/micropad　TODO.org
- 引脚配置　blakesmith/micropad　firmware/src/main.rs　L202

### [hw.32　ESP-IDF 外设工程与板级测试](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.32)

- I²C 说明　espressif/esp-idf　docs/zh_CN/api-reference/peripherals/i2c.rst
- EEPROM　espressif/esp-idf　examples/peripherals/i2c/i2c_eeprom/README.md
- 读写实现　espressif/esp-idf　examples/peripherals/i2c/i2c_eeprom/main/i2c_eeprom_main.c
- pytest　espressif/esp-idf　docs/zh_CN/contribute/esp-idf-tests-with-pytest.rst
- 板端输出　espressif/esp-idf　examples/get-started/hello_world/main/hello_world_main.c
- 测试文件　espressif/esp-idf　examples/get-started/hello_world/pytest_hello_world.py

### [hw.33　专利申请文件与公开条件](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.33)

- 专利法条文　　law
- 公开工程实例　blakesmith/micropad　README.md
- PCB 布线　blakesmith/micropad　pcb
- 结构文件　blakesmith/micropad　hardware/case.scad

### [eng.17　Vue 工具链、测试与项目协作](https://mephisto-ha.github.io/V-CSDN-9-review/#l-eng.17)

- 工程工具　vuejs-translations/docs-zh-cn　src/guide/scaling-up/tooling.md
- 前端测试　vuejs-translations/docs-zh-cn　src/guide/scaling-up/testing.md
- 项目管理　linlinjava/litemall　doc/project.md　L1310
- 提交变更　github/opensource.guide　_articles/zh-hans/how-to-contribute.md

### [eng.18　litemall 订单状态与退款实现](https://mephisto-ha.github.io/V-CSDN-9-review/#l-eng.18)

- 文档与实现　linlinjava/litemall　diff
- 订单状态　linlinjava/litemall　doc/database.md　L186
- 小程序申请　linlinjava/litemall　litemall-wx/pages/ucenter/orderDetail/orderDetail.js　L116
- 申请处理　linlinjava/litemall　litemall-wx-api/src/main/java/org/linlinjava/litemall/wx/service/WxOrderService.java　L835
- 后台表单　linlinjava/litemall　litemall-admin/src/views/mall/order.vue　L524
- 退款处理　linlinjava/litemall　litemall-admin-api/src/main/java/org/linlinjava/litemall/admin/service/AdminOrderService.java　L93
- 状态定义　linlinjava/litemall　litemall-db/src/main/java/org/linlinjava/litemall/db/util/OrderUtil.java
- 微信支付 · 参数　wechatpay-apiv3/wechatpay-go　docs/refunddomestic/CreateRequest.md
- 微信支付 · SDK　wechatpay-apiv3/wechatpay-go　services/refunddomestic/api_refunds.go　L55
- SDK 示例　wechatpay-apiv3/wechatpay-go　services/refunddomestic/api_refunds_example_test.go
- 库存 SQL　linlinjava/litemall　litemall-db/src/main/resources/org/linlinjava/litemall/db/dao/GoodsProductMapper.xml　L4
- 库存测试　linlinjava/litemall　litemall-db/src/test/java/org/linlinjava/litemall/db/StockTest.java　L27

### [eng.19　商城部署与 Nginx 配置](https://mephisto-ha.github.io/V-CSDN-9-review/#l-eng.19)

- 部署架构　linlinjava/litemall　doc/project.md　L786
- Nginx　linlinjava/litemall　doc/project.md　L1044
- Compose　linlinjava/litemall　docker/docker-compose.yml
- 项目评估　linlinjava/litemall　doc/project.md　L1208

### [biz.7　英国网店的销售记录与取消单](https://mephisto-ha.github.io/V-CSDN-9-review/#l-biz.7)

- 逐笔查账　Daqing Chen / Online Retail　retail
- 另一案例 · 退款　linlinjava/litemall　doc/database.md　L278
- 开源项目收入　github/opensource.guide　_articles/zh-hans/getting-paid.md

### [biz.8　定制开发报价与硬件用料成本](https://mephisto-ha.github.io/V-CSDN-9-review/#l-biz.8)

- 公开价格　　cost
- 原始用料表　blakesmith/micropad　bom
- 商城功能范围　linlinjava/litemall　doc/project.md　L65
- 用户获取　github/opensource.guide　_articles/zh-hans/finding-users.md

### [biz.9　年度财务数据与软件采购成交价](https://mephisto-ha.github.io/V-CSDN-9-review/#l-biz.9)

- 收入与净利润　　reports
- 政府采购　　cost
- 逐笔查账　Daqing Chen / Online Retail　retail

### [biz.10　开源项目的参与条件与资助](https://mephisto-ha.github.io/V-CSDN-9-review/#l-biz.10)

- 学生指南　summer-ospp/help　docs/student.md
- 申请材料　summer-ospp/help　docs/proj_apply.md
- 导师指南　summer-ospp/help　docs/mentor.md
- 贡献流程　github/opensource.guide　_articles/zh-hans/how-to-contribute.md
- 报酬与资助　github/opensource.guide　_articles/zh-hans/getting-paid.md
- 项目指标　github/opensource.guide　_articles/zh-hans/metrics.md

### [sec.45　DeepSeek Harness 的用户审批](https://mephisto-ha.github.io/V-CSDN-9-review/#l-sec.45)

- 审批机制　deepseek-ai/deepseek-harness　packages/interaction/user-approval/README.zh.md
- 类型定义　deepseek-ai/deepseek-harness　packages/interaction/user-approval/src/types.ts
- 审批测试　deepseek-ai/deepseek-harness　packages/interaction/user-approval/tests/approval.spec.ts
- 项目安全　github/opensource.guide　_articles/zh-hans/security-best-practices-for-your-project.md

### [sec.46　CycloneDX 软件与硬件物料清单](https://mephisto-ha.github.io/V-CSDN-9-review/#l-sec.46)

- 软件清单　cycloneDX/bom-examples　components
- 软件原件　cycloneDX/bom-examples　SBOM/cern-lhc-vdm-editor-e564943/bom.json
- 硬件清单　cycloneDX/bom-examples　components
- 硬件原件　cycloneDX/bom-examples　HBOM/PCIe-SATA-adapter-board/bom.json
- 运行环境清单　cycloneDX/bom-examples　components
- 运行环境原件　cycloneDX/bom-examples　OBOM/Example-1-Decoupled/obom.json

### [sec.47　微服务资产与运行环境清单](https://mephisto-ha.github.io/V-CSDN-9-review/#l-sec.47)

- Online Boutique　GoogleCloudPlatform/microservices-demo　README.md
- 运行环境　cycloneDX/bom-examples　components
- 安全维护　github/opensource.guide　_articles/zh-hans/security-best-practices-for-your-project.md

### [sec.48　安全服务采购与企业经营数据](https://mephisto-ha.github.io/V-CSDN-9-review/#l-sec.48)

- 采购范围　　cost
- 企业年报　　reports
- 安全维护　github/opensource.guide　_articles/zh-hans/security-best-practices-for-your-project.md

### [llm.37　MiniMind 模型结构与注意力机制](https://mephisto-ha.github.io/V-CSDN-9-review/#l-llm.37)

- 架构图　jingyaogong/minimind　README.md　L587
- Attention　jingyaogong/minimind　model/model_minimind.py　L91
- 模型层　jingyaogong/minimind　model/model_minimind.py　L183
- 自动微分　karpathy/micrograd　micrograd/engine.py
- 梯度测试　karpathy/micrograd　test/test_engine.py
- 神经网络层　karpathy/micrograd　micrograd/nn.py

### [llm.38　MiniMind 预训练与微调](https://mephisto-ha.github.io/V-CSDN-9-review/#l-llm.38)

- 训练开销　jingyaogong/minimind　README.md　L647
- 分词与数据集　jingyaogong/minimind　README.md　L404
- 预训练　jingyaogong/minimind　trainer/train_pretrain.py
- 监督微调　jingyaogong/minimind　trainer/train_full_sft.py
- LoRA　jingyaogong/minimind　trainer/train_lora.py

### [aiapp.14　AgentScope 消息共享与多智能体协作](https://mephisto-ha.github.io/V-CSDN-9-review/#l-aiapp.14)

- 会话机制　agentscope-ai/agentscope-samples　conversational_agents/multiagent_conversation/README.md
- 会话实现　agentscope-ai/agentscope-samples　conversational_agents/multiagent_conversation/main.py
- 辩论机制　agentscope-ai/agentscope-samples　conversational_agents/multiagent_debate/README.md
- 辩论实现　agentscope-ai/agentscope-samples　conversational_agents/multiagent_debate/main.py

### [aiapp.15　智能体的人工审批与测试用例](https://mephisto-ha.github.io/V-CSDN-9-review/#l-aiapp.15)

- 审批机制　deepseek-ai/deepseek-harness　packages/interaction/user-approval/README.zh.md
- 类型定义　deepseek-ai/deepseek-harness　packages/interaction/user-approval/src/types.ts
- 审批测试　deepseek-ai/deepseek-harness　packages/interaction/user-approval/tests/approval.spec.ts

### [aiapp.16　RAGFlow 论文切分与知识库检索](https://mephisto-ha.github.io/V-CSDN-9-review/#l-aiapp.16)

- 采购与实现　　market
- 系统设计　infiniflow/ragflow　README_zh.md
- 论文切分　infiniflow/ragflow　rag/app/paper.py　L136
- 引用定位　infiniflow/ragflow　rag/nlp/search.py　L147
- 检索逻辑　infiniflow/ragflow　rag/nlp/search.py　L293
- 通用切分　infiniflow/ragflow　rag/app/naive.py
- 采购记录　　cost

### [mlsys.32　vLLM 推理服务与性能评测](https://mephisto-ha.github.io/V-CSDN-9-review/#l-mlsys.32)

- 启动服务　vllm-project/vllm　docs/source/getting_started/quickstart.md
- 离线示例　vllm-project/vllm　examples/offline_inference/basic/basic.py
- 性能优化　vllm-project/vllm　docs/source/performance/optimization.md
- 服务指标　vllm-project/vllm　docs/source/serving/metrics.md
- 指标计算　vllm-project/vllm　benchmarks/benchmark_serving.py　L137

### [mlsys.33　GPU 硬件与推理成本](https://mephisto-ha.github.io/V-CSDN-9-review/#l-mlsys.33)

- 硬件原理　d2l-ai/d2l-zh　chapter_computational-performance/hardware.md
- 多卡训练　d2l-ai/d2l-zh　chapter_computational-performance/multiple-gpus.md
- 训练开销　jingyaogong/minimind　README.md　L649
- 调用计费　　cost

### [mlsys.34　H20 与 H200 的公开监管记录](https://mephisto-ha.github.io/V-CSDN-9-review/#l-mlsys.34)

- 公告记录　　events
- 部署环境　vllm-project/vllm　docs/source/getting_started/installation/gpu.md
- 调用计费　　cost

### [game.21　Godot 平台游戏的移动与碰撞](https://mephisto-ha.github.io/V-CSDN-9-review/#l-game.21)

- 角色控制　godotengine/godot-demo-projects　2d/platformer/player/player.gd
- 敌人状态　godotengine/godot-demo-projects　2d/platformer/enemy/enemy.gd
- 示例说明　godotengine/godot-demo-projects　2d/platformer/README.md

### [game.22　Godot 场景组织与节点职责](https://mephisto-ha.github.io/V-CSDN-9-review/#l-game.22)

- 场景组织　godotengine/godot-docs　tutorials/best_practices/scene_organization.rst
- 角色节点　godotengine/godot-demo-projects　2d/platformer/player/player.gd
- 场景文件　godotengine/godot-demo-projects　2d/platformer/player/player.tscn

### [game.23　Godot 音频总线与音频流](https://mephisto-ha.github.io/V-CSDN-9-review/#l-game.23)

- 混音与总线　godotengine/godot-docs　tutorials/audio/audio_buses.rst
- 音频流　godotengine/godot-docs　tutorials/audio/audio_streams.rst

### [game.24　Godot 导出与开源项目发布](https://mephisto-ha.github.io/V-CSDN-9-review/#l-game.24)

- 项目导出　godotengine/godot-docs　tutorials/export/exporting_projects.rst
- 发布准备　github/opensource.guide　_articles/zh-hans/best-practices.md
- 寻找用户　github/opensource.guide　_articles/zh-hans/finding-users.md
- 统计指标　github/opensource.guide　_articles/zh-hans/metrics.md

### [art.8　鲁迅与朱自清作品原文对读](https://mephisto-ha.github.io/V-CSDN-9-review/#l-art.8)

- 孔乙己　　lit
- 故乡　　lit
- 药　　lit
- 秋夜　　lit
- 雪　　lit
- 背影　　lit
- 荷塘月色　　lit

### [art.9　馆藏绘画与版画的构图对照](https://mephisto-ha.github.io/V-CSDN-9-review/#l-art.9)

- 木版画　　art
- 绘画　　art
- 水墨与设色　　art

### [art.10　OpenSCAD 产品外壳与结构尺寸](https://mephisto-ha.github.io/V-CSDN-9-review/#l-art.10)

- 建模源码　blakesmith/micropad　hardware/case.scad
- PCB 布线　blakesmith/micropad　pcb
- 原始用料表　blakesmith/micropad　bom
- 电路图　blakesmith/micropad　sch
- 作者修订记录　blakesmith/micropad　TODO.org

### [art.11　商业海报与装饰图案原作](https://mephisto-ha.github.io/V-CSDN-9-review/#l-art.11)

- 海报　　art
- 图案　　art
