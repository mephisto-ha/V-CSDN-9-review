# 混淆 Dart 代码

- 课号：app.18
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-app.18
- 来源：Flutter 官方文档（中文） https://github.com/cfug/flutter.cn/blob/main/sites/docs/src/content/deployment/obfuscate.md
- 许可：CC BY 4.0

---

## 什么是代码混淆？

[Code obfuscation](https://en.wikipedia.org/wiki/Obfuscation_(software)) is the process of modifying an
app's binary to make it harder for humans to understand.
Obfuscation hides function and class names in your
compiled Dart code, replacing each symbol with
another symbol, making it difficult for an attacker
to reverse engineer your proprietary app.

[代码混淆](https://en.wikipedia.org/wiki/Obfuscation_(software)) 是一种将应用程序二进制文件转换为功能上等价，
但人类难于阅读和理解的行为。
在编译 Dart 代码时，混淆会隐藏函数和类的名称，
并用其他符号替代每个符号，从而使攻击者难以进行逆向工程。

## 局限性和警告

**Flutter 的代码混淆功能仅在 [生产构建](https://docs.flutter.cn/testing/build-modes#release) 上生效。**

在应用程序中存储重要私密的信息（如密码、密钥等）
是一种 **非常不安全的做法**。

混淆你的代码并 **不会** 加密资源，
也不能防止逆向工程。
它只是用更晦涩的名称重命名这些符号。

Web 应用不支持混淆。
但 Web 应用支持 [代码压缩](https://en.wikipedia.org/wiki/Minification_(programming))，这提供了类似的效果。
在构建 Flutter Web 应用的发布 (release) 版本时，
Web 编译器会对应用进行代码压缩。
请参阅 [构建和发布为 Web 应用](https://docs.flutter.cn/deployment/web)，
来了解更多信息。

## 支持的构建目标

以下构建目标支持本篇介绍的混淆过程：

- `aar`

- `apk`

- `appbundle`

- `ios`

- `ios-framework`

- `ipa`

- `linux`

- `macos`

- `macos-framework`

- `windows`

构建目标可以使用命令行选项来了解更详细的信息，
请运行以下命令。
输出的命令行帮助信息应该会列出 `--obfuscate` 和  `--split-debug-info` 选项。
如果没有这些选项，你需要安装最新版本的 Flutter 来混淆代码。

```
$ flutter build <build-target> -h
```

-
`<build-target>`: The build target. For example,
      `apk`.

`<build-target>`：构建目标，例如 `apk`。

## 混淆你的应用

要混淆你的应用并创建符号表 (symbol)，
请在 release 模式下使用 `flutter build` 命令以及
`--obfuscate` 和 `--split-debug-info` 选项。
在以后需要调试经过混淆处理的应用的时候，就需要符号表 (symbol)。

1. Run the following command to obfuscate your app and
   generate a SYMBOLS file:

运行以下命令来混淆应用并生成 SYMBOLS 文件：

```
$ flutter build <build-target> \
   --obfuscate \
   --split-debug-info=/<symbols-directory>
```

-
`<build-target>`: The build target. For example,
      `apk`.

`<build-target>`：构建目标，例如 `apk`。

-
`<symbols-directory>`: The directory where the SYMBOLS
      file should be placed. For example,
      `out/android`.

`<symbols-directory>`：存放 SYMBOLS 文件的目录。例如，`out/android`。

在 Windows x64 系统上，
   构建过程会生成一个 PDB 文件 (`app.windows-x64.pdb`)，
   而不是 SYMBOLS 文件。
   :::

1. Once you've obfuscated your binary, **backup
   the SYMBOLS file** (or the PDB file on Windows x64).
   You might need this if you lose
   your original SYMBOLS file (or PDB file) and you
   want to de-obfuscate a stack trace.

混淆二进制文件后，请 **备份符号表 SYMBOLS 文件**（或在 Windows x64 系统上备份 PDB 文件）。
   这是为了避免你丢失原始 SYMBOLS 文件（或 PDB 文件），
   而你又想解析混淆后的堆栈跟踪，
   这个时候你就需要使用备份的 SYMBOLS 文件。

如果输出中没有列出这些标志，
请运行 `flutter --version` 命令，检查你的 Flutter 版本。

## 读取混淆的堆栈跟踪

如果你需要调试被混淆的应用程序创建的堆栈跟踪，
请遵循以下步骤将其解析为人类可读的内容：

在 Windows x64 系统上，`--split-debug-info` 会生成 PDB 文件
而非 SYMBOLS 文件，
`flutter symbolize` 命令不支持 PDB 文件。
如果要读取经过混淆的 Windows x64 构建的堆栈跟踪，
请在类似 WinDbg 等 Windows 调试器中加载该 PDB 文件。

1. Find the matching SYMBOLS file.
   For example, a crash from an Android arm64
   device would need `app.android-arm64.symbols`.

找到与应用程序匹配的 SYMBOLS 符号文件。
   例如，在 Android arm64 设备崩溃时，
   需要 `app.android-arm64.symbols` 文件。

1. Provide both the stack trace (stored in a file)
   and the SYMBOLS file to the `flutter symbolize` command.

向 `flutter symbolize` 命令提供堆栈跟踪（存储在文件中）和 SYMBOLS 符号文件。
   例如：

```
$ flutter symbolize \
   -i <stack-trace-file> \
   -d <obfuscated-symbols-file>
```

-
`<stack-trace-file>`: The file path for the
      stacktrace. For example, `???`.

`<stack-trace-file>`：堆栈跟踪的文件路径。例如，`???`。

-
`<obfuscated-symbols-file>`: The file path for the
      symbols file that contains the obfuscated symbols.
      For example, `out/android/app.android-arm64.symbols`.

`<obfuscated-symbols-file>`：包含混淆符号的符号表文件路径。
  例如，`out/android/app.android-arm64.symbols`。

关于 `symbolize` 命令的更多信息，
   请运行 `flutter symbolize -h` 命令。

## 读取混淆的名称

你可以生成一个包含混淆表的 JSON 文件。
混淆表是一个 JSON 数组，包含成对的原始名称和混淆名称。
例如，`["MaterialApp", "ex", "Scaffold", "ey"]` 中的 `ex` 是 `MaterialApp` 的混淆名称。

你可以使用以下命令，来生成混淆表：

```
$ flutter build <build-target> \
   --obfuscate \
   --split-debug-info=/<symbols-directory> \
   --extra-gen-snapshot-options=--save-obfuscation-map=/<obfuscation-map-file>
```

- `<build-target>`: The build target. For example,
   `apk`.

`<build-target>`：构建目标。例如，`apk`。

- `<symbols-directory>`: The directory where the symbols
   should be placed. For example, `out/android`

`<symbols-directory>`：存放 SYMBOLS 符号的目录。例如，`out/android`。

- `<obfuscation-map-file>`: The file path where the
   JSON obfuscation map should be placed. For example,
   `out/android/map.json`

`<obfuscation-map-file>`：存放 JSON 混淆表的目录。例如，`out/android/map.json`。

## 注意事项

当你打算将二进制的应用程序进行混淆时，
需要注意以下内容：

- Code that relies on matching specific class, function,
  or library names will fail.
  For example, the following call to `expect()` won't
  work in an obfuscated binary:

使用匹配特定的类、函数或库名的代码将会失效。
  例如，以下在混淆的二进制文件中对 `expect()` 的调用就不会工作：

```dart
expect(foo.runtimeType.toString(), equals('Foo'));
```

- Enum names are not obfuscated currently.

目前，枚举 (Enum) 名称未被混淆。
