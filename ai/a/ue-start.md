# Unreal Engine 工程配置

- 课号：ue.1
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-ue.1
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、先看电脑

官方推荐 32 GB 内存、8 GB 以上显存的独立显卡、固态硬盘留出 150 GB。16 GB 内存能打开，但编译和打包会很慢。电脑不够就先学 [Godot](https://mephisto-ha.github.io/V-CSDN-9-review/#learn-game) 或 [Unity](https://mephisto-ha.github.io/V-CSDN-9-review/#learn-unity)，概念是相通的。

## 二、安装

1. 去 unrealengine.com 下载 Epic Games Launcher，注册登录

2. 左侧 Unreal Engine，选库，点加号装最新的 5.x 正式版

3. 要写 C++，再装 Visual Studio，勾选“使用 C++ 的游戏开发”

4. 新建项目，选第三人称模板，蓝图，能跑起来走动就算成功

第一次打开会编译很多着色器，几十分钟是正常的，不是卡死。

## 三、蓝图还是 C++

|  | 蓝图（连线） | C++ |
| --- | --- | --- |
| 上手 | 几天 | 几周 |
| 改完看效果 | 立刻 | 要编译 |
| 适合 | 玩法原型、界面、动画逻辑 | 底层系统、大量计算、多人联网 |
| 团队协作 | 是二进制文件，难合并 | 能正常审查和合并 |

业内的常见做法是 C++ 写底层，留出接口给蓝图调用。新手先只用蓝图做完一个小游戏，再学 C++。

## 四、选哪个引擎

| 你要做 | 建议 |
| --- | --- |
| 写实画面、大场景、影视预演 | UE |
| 手机游戏、二维、AR/VR、团队小 | Unity |
| 学习、独立小游戏、想要完全开源 | Godot |
| 网页里玩 | 自己写或用 Three.js，见画布小游戏 |

三家的收费和授权条款都改过，商用前去官网看当前版本。

## 五、先认识这些词

引擎的中文翻译不统一，资料也多是英文，先认识这二十个词：

Actor 场景里的任何东西；Component 挂在 Actor 上的部件；Pawn 能被控制的 Actor；Character 会走路的 Pawn；Controller 控制者；Blueprint 蓝图；Event Graph 事件图；Construction Script 生成时执行的脚本；BeginPlay 开始时执行一次；Tick 每一帧执行；Collision 碰撞；Overlap 重叠；Cast 转换成某个具体类型；Widget 界面控件；Material 材质；Static Mesh 静态模型；Skeletal Mesh 带骨骼的模型；Behavior Tree 行为树；Blackboard 行为树用的小黑板；Level 关卡。

## 来源

- LearningUnrealEngine　https://github.com/ibbles/LearningUnrealEngine　CC0 1.0　用于：后续课程原文
- UE5 Style Guide　https://github.com/Allar/ue5-style-guide　MIT　用于：命名规范
