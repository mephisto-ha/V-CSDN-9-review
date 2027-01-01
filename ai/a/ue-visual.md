# UE5 画面：灯光、Lumen 和材质

- 课号：ue.5
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-ue.5
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

根据公开笔记翻译合并。原笔记写于 UE4 时期，下面已按 UE5 更正。本站没有安装 UE，步骤和代码**没有在引擎里跑过**，菜单名称以你的版本为准。

## 一、灯的种类

| 灯 | 像什么 | 移动它有没有用 |
| --- | --- | --- |
| Directional 定向光 | 太阳，光线平行 | 没用，要旋转 |
| Sky Light 天光 | 天空的漫射光 | 没用 |
| Point 点光 | 灯泡 | 有 |
| Spot 聚光 | 手电筒，内圈最亮，外圈渐暗 | 有，旋转也有 |
| Rect 矩形光 | 窗户、灯箱 | 有 |

新场景先放一个定向光、一个天光、一个 Sky Atmosphere，就有白天了。

**Attenuation Radius（衰减半径）** 是性能开关：超出这个范围的物体完全不算这盏灯。半径越小越省。

## 二、UE5 最大的变化：Lumen

以前要“构建光照”，把光影提前算好存成贴图。左上角出现 LIGHTING NEEDS TO BE REBUILT，就是说东西动过了，存的光影对不上。

UE5 新项目默认用 **Lumen**：光照实时计算，移动墙壁，屋里的反光立刻变，不用构建。

|  | Lumen | 提前烘焙 |
| --- | --- | --- |
| 改场景 | 立刻看到 | 要重新算 |
| 能不能动 | 都能动 | 只能是静止的 |
| 性能 | 要较好的显卡 | 运行时很省 |
| 适合 | 电脑、主机 | 手机、VR |

原笔记里大段讲命令行构建光照时的报错，用 Lumen 就碰不到。做手机或 VR 时才需要回头学。

## 三、灯的移动性

- **Static**：不能动、不能变。全部烘焙，最省

- **Stationary**：不能动，能变亮度和颜色

- **Movable**：随便动。最费，Lumen 下通常用它

能不动就不动。满屋子会动的灯，是新手项目卡顿的首要原因。

## 四、Nanite：模型不用再减面

打开 Nanite 的模型，引擎只画你看得清的细节，几百万面的石头也能直接放。它对静态模型效果最好；透明材质等情况有限制，具体看你版本的官方文档。

## 五、材质：从三个参数开始

- **Base Color**：本来的颜色，不要自己画阴影上去

- **Roughness**：0 像镜子，1 像石膏。**真实感主要靠它的变化**，不是靠颜色

- **Metallic**：金属填 1，非金属填 0，中间值很少用

做一个主材质，把颜色、粗糙度设成参数，再右键创建**材质实例**。改实例不用重新编译，几百个物体共用一个主材质。

## 六、让草随风动

材质的 World Position Offset 能让顶点偏离原位。引擎自带 **Simple Grass Wind** 节点：

- WindIntensity：风有多大，整株相同

- WindWeight：每个点受多少影响。**根部填 0，越往上越大**，否则草会整根平移

权重可以用顶点颜色画出来，也可以按高度算。很远的草关掉这个效果，能省不少。

## 七、画面卡了先看谁

控制台输入 `stat unit`：Game 高，查蓝图和逻辑；Draw 高，物体太多；GPU 高，查灯、阴影、半透明和分辨率。**先量再改**。

## 检查

- ☐ 同一间屋子，白天和晚上各做一版

- ☐ 做一个主材质和三个实例

- ☐ 用 stat unit 说出自己的场景卡在哪

## 来源

- LearningUnrealEngine　https://github.com/ibbles/LearningUnrealEngine　CC0 1.0　用于：Lighting、Building lighting、Material tips and tricks 三篇，补充了 Lumen 与 Nanite
- UE5 Style Guide　https://github.com/Allar/ue5-style-guide　MIT　用于：命名习惯
