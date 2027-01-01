# Godot 场景组织与节点职责

移动逻辑依赖哪些节点？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-game.22)

## 查阅顺序

- **节点关系**　场景组织 · How to build relationships effectively
- **场景树**　场景文件 · L1 — <code>[gd_scene format=3 uid="uid://dsqy8lxrpip13"]</code>
- **角色脚本**　角色节点 · L27 — <code>func _physics_process(delta: float) -&gt; void:</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 场景组织 · [tutorials/best_practices/scene_organization.rst](https://github.com/godotengine/godot-docs/blob/e6f95ad22fb60b817833a98dcee03696ed17325e/tutorials/best_practices/scene_organization.rst) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/24becc081e.json) · [godotengine/godot-docs](https://github.com/godotengine/godot-docs/tree/e6f95ad22fb60b817833a98dcee03696ed17325e) e6f95ad22f · CC BY 3.0
- 角色节点 · [2d/platformer/player/player.gd](https://github.com/godotengine/godot-demo-projects/blob/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e/2d/platformer/player/player.gd#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/642e3eb746.json) · [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects/tree/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e) 64e8cd6dd1 · MIT
- 场景文件 · [2d/platformer/player/player.tscn](https://github.com/godotengine/godot-demo-projects/blob/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e/2d/platformer/player/player.tscn#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/b94b8d8631.json) · [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects/tree/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e) 64e8cd6dd1 · MIT
