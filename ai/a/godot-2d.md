# Godot 做第一个 2D 小游戏：从移动到手感

- 课号：game.19
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-game.19
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、先懂两个概念

**节点**是最小的零件，每种只做一件事：显示图片、播放声音、检测碰撞。

**场景**是一组节点拼成的东西，可以反复使用。一个敌人是一个场景，一个关卡也是一个场景，关卡里可以放很多个敌人。

玩家场景通常长这样：

```
Player（CharacterBody2D）     负责移动和碰撞
├── Sprite2D                  负责显示
├── CollisionShape2D          负责碰撞范围
└── Camera2D                  负责跟随
```

节点之间用**信号**通信。敌人被打败时只喊一声“我倒下了”，由计分板自己决定加分。敌人不需要知道计分板存在，这样以后改哪边都不影响另一边。

## 二、能跑能跳的角色

先在“项目设置 → 输入映射”里添加 `left`、`right`、`jump` 三个动作并绑定按键。

```gdscript
extends CharacterBody2D

@export var speed := 220.0
@export var jump_velocity := -380.0
@export var gravity := 1100.0
@export var coyote_time := 0.1      # 离开平台后还能跳的时间
@export var buffer_time := 0.12     # 落地前提前按跳也算数

var coyote := 0.0
var buffer := 0.0

 
func _physics_process(delta: float) -> void:
	coyote = coyote_time if is_on_floor() else coyote - delta
	buffer = buffer_time if Input.is_action_just_pressed("jump") else buffer - delta

	if not is_on_floor():
		velocity.y += gravity * delta

	if buffer > 0.0 and coyote > 0.0:
		velocity.y = jump_velocity
		buffer = 0.0
		coyote = 0.0

	if Input.is_action_just_released("jump") and velocity.y < 0.0:
		velocity.y *= 0.5               # 早点松手，跳得低一些

	velocity.x = Input.get_axis("left", "right") * speed
	move_and_slide()
```

`@export` 会把数值放到编辑器面板里，运行时就能边玩边调。

`delta` 是距离上一帧过去的时间。乘上它，快电脑和慢电脑上的速度才会一样。`move_and_slide()` 内部已经处理了时间，所以给 `velocity` 赋值时不要再乘一次。

## 三、手感从哪里来

同样是跳跃，有的游戏很顺，有的很别扭，差别主要在三件事：

- **土狼时间**：角色刚走出平台边缘，仍然允许跳。玩家觉得自己按了，那就算他按了

- **输入缓冲**：落地前一瞬间按了跳，落地后自动执行

- **反馈**：落地时有一点灰尘、一声响、一点镜头震动

把 `coyote_time` 和 `buffer_time` 都改成 0，玩一分钟，就能体会到差别。

## 四、敌人和信号

```gdscript
extends Area2D

signal defeated(points: int)

 
func _on_body_entered(body: Node2D) -> void:
	if body.is_in_group("player"):
		defeated.emit(100)
		queue_free()
```

在编辑器里把 `body_entered` 信号连到这个函数，并把玩家加入 `player` 分组。

## 五、完整的小循环：计时、胜负、重来

只会移动不算游戏。加上目标和结局，才能判断它好不好玩。主场景的脚本：

```gdscript
extends Node2D

enum State { READY, PLAYING, OVER }

@export var time_limit := 30.0
@export var goal := 500

var state := State.READY
var score := 0
var left := 0.0

@onready var label: Label = $HUD/Label
@onready var player: CharacterBody2D = $Player
@onready var spawn: Vector2 = $Player.position

 
func _ready() -> void:
	player.set_physics_process(false)
	label.text = "按跳跃键开始"

 
func start() -> void:
	score = 0
	left = time_limit
	player.position = spawn
	player.velocity = Vector2.ZERO
	player.set_physics_process(true)
	state = State.PLAYING

 
func _process(delta: float) -> void:
	if state != State.PLAYING:
		if Input.is_action_just_pressed("jump"):
			start()
		return
	left -= delta
	label.text = "分数 %d / %d　剩余 %.0f 秒" % [score, goal, max(left, 0.0)]
	if score >= goal or left <= 0.0:
		finish()

 
func finish() -> void:
	state = State.OVER
	player.set_physics_process(false)
	label.text = "%s　得分 %d　按跳跃键再来一次" % ["过关" if score >= goal else "时间到", score]

 
func add_score(points: int) -> void:
	if state == State.PLAYING:
		score += points
```

生成敌人时，把它的信号接到计分函数：`enemy.defeated.connect(add_score)`。

重新开始要尽量快。失败后让人等三秒再看一个菜单，很多人就不玩了。

## 六、开发顺序

1. 用方块代替所有图片，先让核心动作好玩

2. 做一个完整的小循环：开始、玩、输、再来一次

3. 找没玩过的人试，坐在旁边不说话，记下他卡住的地方

4. 调难度

5. 最后才做美术、音乐和菜单

核心动作用方块都不好玩，加上精美画面也不会好玩。

## 七、常见问题

| 现象 | 原因 |
| --- | --- |
| 角色穿过地面 | 缺少碰撞形状，或碰撞层没有对上 |
| 不同电脑速度不一样 | 忘了乘 `delta`，或写在了 `_process` 里 |
| 斜着走更快 | 方向向量没有归一化，用 `normalized()` |
| 像素图发糊 | 纹理过滤设为“最近” |
| 存档打不开 | 改了数据结构却没有版本号 |

## 八、交给 AI 的提示词

```
用 Godot 4 的 GDScript 做______的核心玩法原型。
- 只用 ColorRect 和基本碰撞形状，不需要美术
- 所有影响手感的数值都用 @export 暴露
- 节点之间用信号通信，不要写死路径去找其他节点
- 先说明场景树结构，我确认后再写代码
请标明用的是哪个 Godot 版本的接口，不确定的地方指出来。
```

## 来源

- Godot 官方文档（入门）　https://docs.godotengine.org/en/stable/getting_started/introduction/index.html　CC BY 3.0　用于：节点、场景、信号与输入的概念
