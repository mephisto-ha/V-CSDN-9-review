# UE5 角色动画和界面：状态机与控件

- 课号：ue.6
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-ue.6
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

根据公开笔记翻译合并。原笔记写于 UE4 时期，下面已按 UE5 更正。本站没有安装 UE，步骤和代码**没有在引擎里跑过**，菜单名称以你的版本为准。

## 一、动画蓝图有两张图

- **事件图表**：每帧收集信息，速度是多少，在不在空中

- **动画图表**：根据这些信息，决定现在摆什么姿势

一张管“知道什么”，一张管“怎么动”，不要混在一起。

层次是这样的：动画蓝图 → 动画图表 → 状态机 → 状态 → 过渡规则。

## 二、做一个走路状态机

1. 右键骨骼 → 创建 → 动画蓝图

2. 事件图表：从 Blueprint Update Animation 出发，用 Try Get Pawn Owner 拿到角色，取速度的长度存进 `Speed`，从移动组件取 Is Falling 存进 `bIsInAir`

3. 动画图表：新建状态机，连到 Output Pose

4. 状态机里加三个状态：待机、移动、空中

5. 拖线建立过渡，双击过渡规则写条件：待机 → 移动 写 `Speed > 5`，反过来写 `Speed <= 5`，任意 → 空中 写 `bIsInAir`

6. 双击“移动”状态，把跑步动画拖进去

**进和出的条件要有一点间隔**，比如大于 10 进、小于 5 出，否则在临界速度会抖。这和[仿真台](https://mephisto-ha.github.io/V-CSDN-9-review/#sim-station)里报警的回差是一个道理。

1. 选中角色的 Mesh 组件，Animation Mode 选 Use Animation Blueprint，Anim Class 选刚做的

## 三、走路脚会打滑

动画播放速度和实际移动速度不一致。用 **Blend Space**：横轴放速度，0 放待机、300 放走、600 放跑，中间自动混合，比三个状态切来切去自然。

出拳、换弹这类一次性动作，用 **Animation Montage**，不要塞进状态机。

## 四、界面

右键 → 用户界面 → 控件蓝图。设计器里摆，图表里写逻辑。

- **锚点**决定跟着屏幕哪里走。血条锚在左上角，准星锚在中心。不设锚点，换个分辨率就跑到屏幕外

- 在 PlayerController 的 BeginPlay 里：Create Widget → Add to Viewport。放在这里而不是角色里，角色死了界面还在

## 五、血条不要每帧去问

原笔记用的是“绑定”：界面每一帧都调用一次函数问血量。能用，但控件一多就浪费。

更好的做法是**变了才通知**：血量组件里建一个事件分发器 `OnHealthChanged`，受伤时广播；界面在创建时订阅，收到再改进度条。

## 六、打开菜单以后按键没反应

输入模式没切。打开菜单：Set Input Mode Game And UI，再把 Show Mouse Cursor 打开；关闭菜单：Set Input Mode Game Only，再关掉鼠标。两边要成对。

## 检查

- ☐ 站、走、跑用 Blend Space，跳用状态机

- ☐ 血条改成变了才更新

- ☐ 把窗口拉成很宽和很窄，界面还在原位

## 来源

- LearningUnrealEngine　https://github.com/ibbles/LearningUnrealEngine　CC0 1.0　用于：Animation、Animation Blueprint、GUI-HUD 三篇
- UE5 Style Guide　https://github.com/Allar/ue5-style-guide　MIT　用于：命名习惯
