# 快速入门

- 课号：hw.14
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.14
- 来源：ESP-IDF 编程指南（中文，乐鑫） https://docs.espressif.com/projects/esp-idf/zh_CN/stable/esp32/get-started/index.html
- 许可：Apache-2.0

---

`en:[English]`

本文档旨在指导用户搭建 ESP32 硬件开发的软件环境，通过一个简单的示例展示如何使用 ESP-IDF (Espressif IoT Development Framework) 配置菜单，并编译、下载固件至 ESP32 开发板等步骤。

## 概述

ESP32 SoC 芯片支持以下功能：

- 2.4 GHz Wi-Fi

- 蓝牙

- 高性能 Xtensa® 32 位 LX6 双核处理器

- 超低功耗协处理器

- 多种外设

乐鑫为用户提供完整的软、硬件资源，进行 ESP32 硬件设备的开发。其中，乐鑫的软件开发环境 ESP-IDF 旨在协助用户快速开发物联网 (IoT) 应用，可满足用户对 Wi-Fi、蓝牙、低功耗等方面的要求。

## 准备工作

### 硬件：

- 一款 **ESP32** 开发板

- **USB 数据线** （A 转 Micro-B）

- 电脑（Windows、Linux 或 macOS）

**备注**

目前一些开发板使用的是 USB Type C 接口。请确保使用合适的数据线来连接开发板！

以下是 ESP32 官方开发板，点击链接可了解更多硬件信息。

### 软件：

如需在 **ESP32** 上使用 ESP-IDF，请安装以下软件：

- 设置 **工具链**，用于编译 ESP32 代码；

- **编译构建工具** —— CMake 和 Ninja 编译构建工具，用于编译 ESP32 **应用程序**；

- 获取 **ESP-IDF** 软件开发框架。该框架已经基本包含 ESP32 使用的 API（软件库和源代码）和运行 **工具链** 的脚本；

（图：Development of applications for ESP32）

## 工作流程概览

ESP-IDF 的入门流程分为两个主要阶段：

1. **搭建环境** —— 安装前置依赖和 ESP-IDF（参见 安装）

2. **开发** —— 创建、配置、编译、烧录项目并监视输出（参见 构建首个项目）

如果不确定从哪里开始，请参见 [工作流程概览](https://docs.espressif.com/projects/esp-idf/zh_CN/stable/esp32/get-started/workflow-overview.html)，查看完整工作流程图示。

## 安装

请使用 ESP-IDF 安装管理器 (EIM) 来安装 ESP-IDF、构建工具和相关工具链，该管理器支持多种操作系统。

EIM 提供两种安装方式：

- **图形用户界面 (GUI)**：用户友好，适合大多数用户。

- **命令行界面 (CLI)**：适用于 CI/CD 流水线和自动化安装。

## 构建首个项目

安装 ESP-IDF 后，您可选择在集成开发环境 (IDE) 中或通过命令行来构建首个项目。

### 在 IDE 中构建

通过 EIM 安装的 ESP-IDF 版本可搭配以下 IDE 使用，获得图形化开发体验：

- 基于 Eclipse CDT 的 [Espressif-IDE](https://docs.espressif.com/projects/espressif-ide/zh_CN/latest/)

该 IDE 已集成 IDF Eclipse 插件、必备 Eclipse CDT 插件和其他 Eclipse 平台插件，可支持 ESP-IDF 应用的开发和构建。

- 安装 [ESP-IDF 拓展](https://docs.espressif.com/projects/vscode-esp-idf-extension/zh_CN/latest/index.html) 的 Visual Studio Code

通过安装拓展，您可直接在 Visual Studio Code 中开发、构建、烧录和监视 ESP-IDF 应用程序。

关于 IDE 的具体配置与使用方法，请参阅上述对应的文档。

### 通过命令行构建

如果使用命令行构建项目、构建、烧录至 ESP32、监视设备输出，请根据您的操作系统参考以下说明：

**备注**

如果尚未安装 ESP-IDF，请跳转至 安装，按照说明先安装所有必需的软件。

## 卸载 ESP-IDF

如需卸载通过 EIM 安装的 ESP-IDF 及相关工具，可使用图形用户界面 (GUI) 或命令行界面 (CLI) 两种方式。

## 相关文档

- [ESP-IDF 安装管理器 (EIM) 文档](https://docs.espressif.com/projects/idf-im-ui/en/latest/)

- [Espressif-IDE (ESP-IDF Eclipse 插件) GitHub 仓库](https://github.com/espressif/idf-eclipse-plugin/tree/master)

- [VSCode ESP-IDF 扩展 GitHub 仓库](https://github.com/espressif/vscode-esp-idf-extension/tree/master)
