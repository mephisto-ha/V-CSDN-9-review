# 有状态 widget

- 课号：app.5
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-app.5
- 来源：Flutter 官方文档（中文） https://github.com/cfug/flutter.cn/blob/main/sites/docs/src/content/learn/pathway/tutorial/stateful-widget.md
- 许可：CC BY 4.0

---

了解 widget 何时需要是有状态的，以及如何使用 setState 触发 UI 更新。

---

### 介绍

到目前为止，你的应用会显示网格和输入框，
但网格尚未根据用户的猜测进行更新。
当应用完成时，下一未填满行中的每个方块应在
每次提交用户猜测后按以下方式更新：

- Displaying the correct letter.

显示正确的字母。

- Changing color to reflect whether the letter is correct (green),
  is in the word but at an incorrect position (yellow), or
  doesn't appear in the word at all (grey).

更改颜色以反映字母是否正确（绿色）、
  是否在单词中但位置不正确（黄色），或
  是否完全不在单词中（灰色）。

要处理这种动态行为，你需要将 `GamePage` 从
`StatelessWidget` 转换为 [`StatefulWidget`][]。

### 为什么需要 stateful widget？

当 widget 的外观或数据在其生命周期内需要变化时，
你需要 `StatefulWidget` 以及配套的 `State` 对象。
虽然 `StatefulWidget` 本身仍不可变
（其属性在创建后无法更改），
但 `State` 对象是长期存在的，
可以保存可变数据，并在数据变化时重建，
从而更新 UI。

例如，下面的 widget 树展示了一个简单应用，
它使用带有计数器的有状态 widget，按下按钮时计数器会增加。

以下是基本的 `StatefulWidget` 结构（目前尚无任何功能）：

```dart
class ExampleWidget extends StatefulWidget {
  ExampleWidget({super.key});

  @override
  State<ExampleWidget> createState() => _ExampleWidgetState();
}

class _ExampleWidgetState extends State<ExampleWidget> {
  @override
  Widget build(BuildContext context) {
    return Container();
  }
}
```

### 将 GamePage 转换为有状态 widget

要将 `GamePage`（或任何其他）widget 从无状态 widget 转换为有状态 widget，
请执行以下步骤：

1.
Change `GamePage` to extend `StatefulWidget` instead of `StatelessWidget`.

将 `GamePage` 改为继承 `StatefulWidget`，而不是 `StatelessWidget`。

2.
Create a new class named `_GamePageState`, that extends `State<GamePage>`.
    This new class will hold the mutable state and the `build` method.
    Move the `build` method and all properties instantiated on the widget
    from `GamePage` to the state object.

创建一个名为 `_GamePageState` 的新类，继承 `State<GamePage>`。
这个新类将保存可变状态以及 `build` 方法。
将 `build` 方法以及所有在 widget 上 **实例化的属性**
从 `GamePage` 移到 state 对象中。

3.
Implement the `createState()` method in `GamePage`, which
    returns an instance of `_GamePageState`.

在 `GamePage` 中实现 `createState()` 方法，
该方法返回 `_GamePageState` 的实例。

你不必手动完成这些工作，因为适用于 VS Code 和 IntelliJ 的
Flutter 插件提供了可以为你完成此转换的 [快速操作](https://docs.flutter.cn/tools/android-studio#assists-quick-fixes)。

修改后的代码应如下所示：

```dart
class GamePage extends StatefulWidget {
  GamePage({super.key});

  @override
  State<GamePage> createState() => _GamePageState();
}

class _GamePageState extends State<GamePage> {
  final Game _game = Game();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(8.0),
      child: Column(
        children: [
          for (var guess in _game.guesses)
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                for (var letter in guess)
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 2.5, vertical: 2.5),
                    child: Tile(letter.char, letter.type),
                  )
              ],
            ),
          GuessInput(
            onSubmitGuess: (_) {
              // TODO, handle guess
              print(guess); // Temporary
            },
          ),
        ],
      ),
    );
  }
}
```

### 使用 setState 更新 UI

每当你修改 `State` 对象时，
必须调用 [`setState`][] 以通知框架更新用户界面并再次调用 `build` 方法。

在本应用中，当用户进行猜测时，
他们猜的单词会保存在 `Game` 对象上，
它是 `GamePage` 类的一个属性，
因此属于可能变化并需要 UI 更新的状态。
当此状态被修改时，应重新绘制网格以显示用户的猜测。

要实现这一点，请更新传给 `GuessInput` 的回调函数。
该函数需要调用 `setState`，
并在 `setState` 内部执行用于判断用户猜测是否正确的逻辑。

游戏逻辑已抽象到 `Game` 对象中，
不在本教程范围内。

更新你的代码：

```dart
class GamePage extends StatefulWidget {
  GamePage({super.key});

  @override
  State<GamePage> createState() => _GamePageState();
}

class _GamePageState extends State<GamePage> {
  final Game _game = Game();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(8.0),
      child: Column(
        children: [
          for (var guess in _game.guesses)
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                for (var letter in guess)
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 2.5, vertical: 2.5),
                    child: Tile(letter.char, letter.type),
                  )
              ],
            ),
          GuessInput(
            onSubmitGuess: (String guess) {
              setState(() { // NEW
                _game.guess(guess);
              });
            },
          ),
        ],
      ),
    );
  }
}
```

现在，当你在 `TextInput` 中输入合法猜测并提交时，
应用会反映用户的猜测。
如果你 **不** 调用 `setState` 就调用 `_game.guess(guess)`，
内部游戏数据会变化，但 Flutter 不会知道需要重绘屏幕，
用户也就看不到任何更新。

### Convert GuessInput to a stateful widget

When `GamePage` rebuilds after calling `setState`,
all of its child widgets are rebuilt as well.
Because `GuessInput` was originally created as a `StatelessWidget`,
its `TextEditingController` and `FocusNode` were stored directly in the widget class.
Since a new widget instance is created on every rebuild, these controllers
were recreated each time, causing the text input field to lose focus
and leaving unused controllers without proper disposal.

To keep focus on the text field between guesses and
manage controller lifecycles properly,
convert `GuessInput` into a `StatefulWidget`:

1. Change `GuessInput` to extend `StatefulWidget` instead of `StatelessWidget`.

2. Create a companion `_GuessInputState` class extending `State<GuessInput>`.

3. Move `_textEditingController`, `_focusNode`, `_onSubmit()`, and `build()`
   into `_GuessInputState`.

4. Implement `dispose()` to clean up `_textEditingController` and `_focusNode`.

Your modified `GuessInput` widget should look like this:

```dart
class GuessInput extends StatefulWidget {
  const GuessInput({super.key, required this.onSubmitGuess});

  final void Function(String) onSubmitGuess;

  @override
  State<GuessInput> createState() => _GuessInputState();
}

class _GuessInputState extends State<GuessInput> {
  final TextEditingController _textEditingController = TextEditingController();
  final FocusNode _focusNode = FocusNode();

  @override
  void dispose() {
    _textEditingController.dispose();
    _focusNode.dispose();
    super.dispose();
  }

  void _onSubmit() {
    widget.onSubmitGuess(_textEditingController.text.trim());
    _textEditingController.clear();
    _focusNode.requestFocus();
  }

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: Padding(
            padding: const EdgeInsets.all(8.0),
            child: TextField(
              maxLength: 5,
              focusNode: _focusNode,
              autofocus: true,
              decoration: const InputDecoration(
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.all(Radius.circular(35)),
                ),
              ),
              controller: _textEditingController,
              onSubmitted: (input) {
                _onSubmit();
              },
            ),
          ),
        ),
        IconButton(
          padding: EdgeInsets.zero,
          icon: const Icon(Icons.arrow_circle_up),
          onPressed: _onSubmit,
        ),
      ],
    );
  }
}
```

### 回顾

### 自测
