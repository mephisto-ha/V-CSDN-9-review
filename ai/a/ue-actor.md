# UE5 的骨架：Actor、组件、角色和游戏规则

- 课号：ue.2
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-ue.2
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

根据公开笔记翻译合并。原笔记写于 UE4 时期，下面已按 UE5 更正。本站没有安装 UE，步骤和代码**没有在引擎里跑过**，菜单名称以你的版本为准。

## 一、生活里像什么

一场舞台剧。**Actor** 是台上的一切：演员、桌子、灯。**组件**是演员身上的东西：服装、麦克风。**Controller** 是提线的人，**GameMode** 是导演手里的规则。

## 二、Actor：能放进场景的东西

- 灯、门、金币、敌人，全都是 Actor

- 子类会继承父类的组件、变量、函数和事件，所以“会发光的门”可以从“门”派生

- 运行时用 `Spawn Actor from Class` 节点生成新的

新建一个：内容浏览器里右键 → 蓝图类 → 选父类。想在某个蓝图的基础上改，右键它 → 创建子蓝图类。

## 三、组件：拼出功能

| 类型 | 有没有位置 | 例子 |
| --- | --- | --- |
| Scene Component | 有，还能一层套一层 | 模型、相机、碰撞盒、弹簧臂 |
| Actor Component | 没有 | 血量、背包、移动逻辑 |

父组件动，子组件跟着动。相机常挂在弹簧臂上，弹簧臂挂在角色上：角色转身，相机平滑跟随，遇到墙会自动拉近。

**先想组件，再想继承**。“能被打坏”写成一个血量组件，门、箱子、敌人都能用；写进某个父类，就只有它的子类能用。

## 四、从 Pawn 到 Character

- **Pawn**：能被控制的 Actor，比如一辆车

- **Character**：会走路的 Pawn，自带胶囊碰撞体、骨骼模型和移动组件。走、跑、跳、游泳都由移动组件算好

让玩家控制哪个角色：在 GameMode 里设 Default Pawn Class；或者选中场景里的角色，把 Auto Possess Player 设成 Player 0。

## 五、五个管理类

| 类 | 管什么 | 联网时在哪里 |
| --- | --- | --- |
| GameMode | 规则：几分算赢、怎么出生 | 只在服务器 |
| GameState | 大家都要知道的：比分、剩余时间 | 所有人都有 |
| PlayerState | 每个玩家自己的：名字、得分 | 所有人都有 |
| PlayerController | 接收输入、管界面 | 服务器和自己 |
| Pawn / Character | 身体 | 所有人都有 |

血量放在角色身上，得分放在 PlayerState。因为角色死了会被销毁，得分不能跟着消失。

## 六、常见误解

- **把所有逻辑写进关卡蓝图**：换一张地图就没了。能放进 Actor 的就放进 Actor

- **每帧都查一遍**：用 `Get All Actors Of Class` 放在 Tick 里，敌人一多就卡。开始时存一次引用，或者让对方主动通知你

## 检查

- ☐ 说得出 Pawn 和 Character 的区别

- ☐ 能解释得分为什么不放在角色身上

- ☐ 打开第三人称模板，指出胶囊体、弹簧臂、相机的层级

## 来源

- LearningUnrealEngine　https://github.com/ibbles/LearningUnrealEngine　CC0 1.0　用于：Actor、Components、Character、Basic project setup 四篇
- UE5 Style Guide　https://github.com/Allar/ue5-style-guide　MIT　用于：命名习惯
