# Godot 平台游戏的移动与碰撞

同一次跳跃在什么地方修改运动状态和动画？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-game.21)

## 查阅顺序

- **物理帧**　角色控制 · L27 — <code>func _physics_process(delta: float) -&gt; void:</code>
- **跳跃条件**　角色控制 · L78 — <code>func try_jump() -&gt; void:</code>
- **动画**　角色控制 · L61 — <code>func get_new_animation(is_shooting: bool = false) -&gt; String:</code>
- **敌人状态**　敌人状态 · L20 — <code>func _physics_process(delta: float) -&gt; void:</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 角色控制 · [2d/platformer/player/player.gd](https://github.com/godotengine/godot-demo-projects/blob/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e/2d/platformer/player/player.gd#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/642e3eb746.json) · [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects/tree/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e) 64e8cd6dd1 · MIT
- 敌人状态 · [2d/platformer/enemy/enemy.gd](https://github.com/godotengine/godot-demo-projects/blob/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e/2d/platformer/enemy/enemy.gd#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/31fcee1a1c.json) · [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects/tree/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e) 64e8cd6dd1 · MIT
- 示例说明 · [2d/platformer/README.md](https://github.com/godotengine/godot-demo-projects/blob/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e/2d/platformer/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/c097661cf4.json) · [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects/tree/64e8cd6dd1495acf1dfa1461d632b9b18abeab0e) 64e8cd6dd1 · MIT
