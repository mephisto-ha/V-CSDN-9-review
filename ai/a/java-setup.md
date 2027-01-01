# 安装 JDK：从下载到跑通第一个 Java 程序

- 课号：java.1
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-java.1
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、先分清三个词

| 词 | 是什么 | 要不要装 |
| --- | --- | --- |
| JVM | 真正运行程序的虚拟机 | 包含在下面里 |
| JRE | 虚拟机加标准库，只能运行 | 新版本不再单独提供 |
| JDK | 再加上编译器等开发工具 | 装这个 |

版本选长期支持版（LTS），例如 17、21 或 25。公司项目用哪个就装哪个，学习选较新的 LTS。

JDK 有很多家发行版，Eclipse Temurin、Oracle、微软、阿里 Dragonwell 等，日常学习没有区别。商用前看清许可条款，Temurin 可以免费商用。

## 二、安装

**Windows**，在终端里：

```powershell
winget search Temurin          # 看有哪些版本
winget install EclipseAdoptium.Temurin.21.JDK
```

或去 adoptium.net 下载 .msi 安装包。安装时勾上 **Set JAVA_HOME** 和 **Add to PATH**，能省掉手动配置。

**macOS**：

```bash
brew install --cask temurin@21
```

**Ubuntu 或 WSL**：

```bash
sudo apt update && sudo apt install -y openjdk-21-jdk
```

装完**关掉终端重新打开**，旧窗口看不到新的环境变量。

## 三、确认装对了

```bash
java -version      # 能运行程序
javac -version     # 能编译。只有前一个能用，说明装成了 JRE
echo $JAVA_HOME    # Windows 用 echo %JAVA_HOME%
```

两个版本号应该相同。

## 四、第一个程序

新建 `Hello.java`，**文件名必须和类名一样，大小写也要一样**：

```java
public class Hello {
    public static void main(String[] args) {
        String name = args.length > 0 ? args[0] : "世界";
        System.out.println("你好，" + name);
    }
}
```

```bash
javac Hello.java       # 生成 Hello.class，这是给虚拟机看的字节码
java Hello 小林         # 注意这里不写 .class
java Hello.java 小林    # JDK 11 起也可以直接运行单个源文件
```

三步分别对应编译、运行、偷懒。大项目不会手动敲 javac，而是交给 Maven 或 Gradle，后面第四课讲。

## 五、常见报错

| 报错 | 原因 | 怎么办 |
| --- | --- | --- |
| 'javac' 不是内部或外部命令 | PATH 里没有 JDK 的 bin | 重开终端；还不行就检查 PATH |
| 找不到或无法加载主类 Hello | 运行时多写了 .class，或不在同一个文件夹 | 用 `java Hello`，先 `cd` 到文件所在处 |
| 类 Hello 是公共的，应在名为 Hello.java 的文件中声明 | 文件名和类名不一致 | 改成一致 |
| 编码 GBK 的不可映射字符 | Windows 下编码不同 | `javac -encoding UTF-8 Hello.java` |
| UnsupportedClassVersionError | 用新版本编译、旧版本运行 | 让两个 `-version` 一致 |

## 六、同时装多个版本

不同项目要求不同版本时，macOS 和 Linux 用 SDKMAN，Windows 可以在 IDEA 里给每个项目单独选 JDK，不必改系统变量。

## 七、检查

- ☐ 两个 -version 都有输出且版本相同

- ☐ 能编译并运行 Hello

- ☐ 说得出 .java 和 .class 的区别

## 来源

- Eclipse Adoptium 安装文档　https://adoptium.net/installation/　见官网　用于：下载入口与安装方式
- Java 教程（dunwu）　https://github.com/dunwu/java-tutorial　CC BY-SA 4.0　用于：后续 IDE 与 Maven 课程
