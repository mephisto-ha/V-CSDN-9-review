# UE5 敌人 AI：行为树、黑板和导航

- 课号：ue.7
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-ue.7
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

根据公开笔记翻译合并。原笔记写于 UE4 时期，下面已按 UE5 更正。本站没有安装 UE，步骤和代码**没有在引擎里跑过**，菜单名称以你的版本为准。

## 一、四个部件

| 部件 | 像什么 |
| --- | --- |
| AI Controller | 大脑的外壳，控制一个角色 |
| 黑板 Blackboard | 记事本，写着“目标是谁”“上次在哪看到” |
| 行为树 Behavior Tree | 一套做决定的规则 |
| 导航网格 Nav Mesh | 地图上能走的地方 |

行为树**自己不记事**，要记的都写在黑板上。

## 二、三种组合节点

从左到右执行，越靠左优先级越高。

- **Selector 选一个**：依次试，有一个成功就停。读作“要么……要么……”

- **Sequence 按顺序**：依次做，有一个失败就停。读作“先……再……”

- **Simple Parallel 同时**：一边走一边做别的

## 三、做一个会追人的守卫

```
Selector
├── Sequence  〔条件：黑板里有 TargetActor〕      ← 看见了人
│   ├── Move To  TargetActor
│   └── 攻击
└── Sequence                                      ← 没看见，就巡逻
    ├── 找一个随机可到达的点，写进 PatrolPoint
    ├── Move To  PatrolPoint
    └── Wait 2 秒
```

1. 场景里放 **Nav Mesh Bounds Volume**，按 P 键，地面变绿就是能走

2. 建黑板，加两个键：`TargetActor`（Object，基类选 Actor）、`PatrolPoint`（Vector）

3. 建行为树，选上这块黑板，照上面搭

4. 建 AI Controller，在 **On Possess** 里调用 Run Behavior Tree。不要放在 BeginPlay，那时可能还没有接管角色

5. 敌人角色的 AI Controller Class 选它，Auto Possess AI 选 Placed in World or Spawned

第 5 步漏选，场景里摆的敌人会动，运行时生成的不会。

## 四、怎样“看见”

给 AI Controller 加 **AI Perception** 组件，配上视觉：能看多远、多宽的角度、跟丢几秒后忘记。在 On Target Perception Updated 里，看到了就写 TargetActor，跟丢了就清空。

给条件装饰器设 **Observer Aborts = Both**，黑板一变就立刻打断当前动作。否则敌人看见你以后，还会先走完巡逻的那段路。

## 五、移动状态排查

1. 按 P，脚下是不是绿的

2. 运行时按单引号键 `'` 打开 AI 调试，看有没有 Controller、正在执行哪个节点

3. 移动组件的 Max Walk Speed 是不是 0

4. Move To 的 Acceptable Radius 是不是太小，永远到不了

5. 角色是不是卡在另一个碰撞体里

## 六、行为反馈与玩家感知

玩家觉得敌人聪明，是因为**看得懂它在想什么**。发现你之前先停一下、转头、喊一声，比算出最优路线更有用。永远不会失误的敌人，只会让人觉得不公平。

## 检查

- ☐ 守卫会巡逻、会追、跟丢会回去

- ☐ 用调试画面指出它正在执行哪个节点

- ☐ 加一个“发现玩家先愣 0.5 秒”

## 来源

- LearningUnrealEngine　https://github.com/ibbles/LearningUnrealEngine　CC0 1.0　用于：AI Controller、Behavior tree、Blackboard 三篇
- UE5 Style Guide　https://github.com/Allar/ue5-style-guide　MIT　用于：命名习惯
