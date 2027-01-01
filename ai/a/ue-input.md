# UE5 输入和碰撞：增强输入系统与三种碰撞反应

- 课号：ue.4
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-ue.4
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

根据公开笔记翻译合并。原笔记写于 UE4 时期，下面已按 UE5 更正。本站没有安装 UE，步骤和代码**没有在引擎里跑过**，菜单名称以你的版本为准。

## 一、输入系统换了

原笔记和很多旧教程用的是 `BindAction("Jump", IE_Pressed, …)`，按键写在项目设置里。**UE5 默认使用增强输入（Enhanced Input）**，旧写法已经不推荐。看到教程里在 Project Settings → Input 里加按键的，多半是旧的。

## 二、四样东西

| 名字 | 是什么 |
| --- | --- |
| Input Action（IA） | 一个动作，比如“跳”“移动”，并写明值的类型 |
| Input Mapping Context（IMC） | 一张对照表：空格 → 跳，W → 移动 |
| Trigger | 什么情况算触发：按下、松开、长按 0.5 秒 |
| Modifier | 先加工一下：取反、死区、平滑 |

好处是能整张换表：开车时换成驾驶的表，打开背包换成菜单的表，同一个键不会打架。

## 三、蓝图里怎么配

1. 内容浏览器右键 → 输入 → Input Action，建 `IA_Jump`，值类型选数字（布尔）

2. 建 `IMC_Default`，加入 IA_Jump，选空格

3. 角色的 BeginPlay 里，取得 Enhanced Input Local Player Subsystem，调用 Add Mapping Context

4. 事件图表里右键搜 IA_Jump，从 Started 连到 Jump，从 Completed 连到 Stop Jumping

按了没反应，十次有八次是漏了第 3 步。

## 四、C++ 写法

```cpp
// 头文件。模块的 Build.cs 里要加上 "EnhancedInput"
UPROPERTY(EditDefaultsOnly, Category = "Input") TObjectPtr<UInputMappingContext> DefaultContext;
UPROPERTY(EditDefaultsOnly, Category = "Input") TObjectPtr<UInputAction> MoveAction;
void Move(const FInputActionValue& Value);

// 源文件
void AMyCharacter::BeginPlay()
{
    Super::BeginPlay();
    if (const APlayerController* PC = Cast<APlayerController>(GetController()))
        if (auto* Input = ULocalPlayer::GetSubsystem<UEnhancedInputLocalPlayerSubsystem>(PC->GetLocalPlayer()))
            Input->AddMappingContext(DefaultContext, 0);
}

void AMyCharacter::SetupPlayerInputComponent(UInputComponent* PlayerInputComponent)
{
    Super::SetupPlayerInputComponent(PlayerInputComponent);
    if (auto* EIC = Cast<UEnhancedInputComponent>(PlayerInputComponent))
        EIC->BindAction(MoveAction, ETriggerEvent::Triggered, this, &AMyCharacter::Move);
}

void AMyCharacter::Move(const FInputActionValue& Value)
{
    const FVector2D Axis = Value.Get<FVector2D>();
    AddMovementInput(GetActorForwardVector(), Axis.Y);
    AddMovementInput(GetActorRightVector(), Axis.X);
}
```

## 五、碰撞：先问“想要什么反应”

| 反应 | 效果 | 用在 |
| --- | --- | --- |
| Ignore 忽略 | 互相穿过，什么也不发生 | 装饰 |
| Overlap 重叠 | 穿过，但会通知你 | 金币、检查点、触发区 |
| Block 阻挡 | 撞上停下 | 墙、地面 |

**两边取更弱的那个**。一边是阻挡、另一边是重叠，结果就是重叠。

每个碰撞体有自己的类型（Pawn、WorldStatic 等），再对每一种类型设反应。项目设置 → Collision 里能新建自己的类型，比如“子弹”。

## 六、碰撞事件排查

1. 两边的 Collision Enabled 是不是关着

2. 要收到重叠事件，两边都要勾 Generate Overlap Events

3. 要收到撞击事件，勾 Simulation Generates Hit Events

4. 类型和反应对不对，选 Custom 才能逐项改

5. 控制台输入 `show Collision`，把碰撞体画出来看

移动速度很快的子弹会穿墙，因为两帧之间已经跨过去了。勾上 CCD，或改用射线检测。

## 检查

- ☐ 建出 IA 和 IMC，空格能跳

- ☐ 做一枚金币：碰到消失，加一分

- ☐ 说得出阻挡遇到重叠，结果是什么

## 来源

- LearningUnrealEngine　https://github.com/ibbles/LearningUnrealEngine　CC0 1.0　用于：C++ inputs、Collisions 两篇，输入部分已按 UE5 重写
- UE5 Style Guide　https://github.com/Allar/ue5-style-guide　MIT　用于：命名习惯
