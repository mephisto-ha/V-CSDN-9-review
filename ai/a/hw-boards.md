# 开发板选型

- 课号：hw.2
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.2
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、先看结论

| 你要做的事 | 选 | 理由 |
| --- | --- | --- |
| 第一次接触硬件 | Arduino UNO | 资料最多，耐折腾，引脚 5 V |
| 要联网 | ESP32 | 自带无线，便宜 |
| 学单片机原理、应付考试 | 51 或 STM32F103 | 教材和题目都围绕它们 |
| 低成本、要很多精确时序 | 树莓派 Pico | 有可编程的输入输出单元 |
| 电池供电的蓝牙设备 | nRF52840 | 休眠电流很小 |
| 工业产品、找工作 | STM32 | 型号全，企业用得多 |
| 要跑摄像头、网页、Python 大程序 | 树莓派 5 这类小电脑 | 它有操作系统，不是单片机 |
| 教小朋友 | micro:bit | 自带灯、按键、传感器，图形化编程 |

## 二、关键参数对照

| 板子 | 主频 | 内存 | 闪存 | 引脚电压 | 无线 |
| --- | --- | --- | --- | --- | --- |
| Arduino UNO R3 | 16 MHz | 2 KB | 32 KB | 5 V | 无 |
| ESP32 经典款 | 240 MHz，双核 | 520 KB | 常见 4 MB | 3.3 V | Wi-Fi、蓝牙 |
| ESP32-S3 | 240 MHz，双核 | 512 KB | 常见 8 到 16 MB | 3.3 V | Wi-Fi、低功耗蓝牙 |
| ESP32-C3 | 160 MHz | 400 KB | 常见 4 MB | 3.3 V | Wi-Fi、低功耗蓝牙 |
| 树莓派 Pico | 133 MHz，双核 | 264 KB | 2 MB | 3.3 V | W 版本有 |
| STM32F103C8 | 72 MHz | 20 KB | 64 KB | 3.3 V，部分引脚能承受 5 V | 无 |
| STC89C52（51） | 常用 11.0592 或 12 MHz | 512 字节 | 8 KB | 5 V | 无 |
| nRF52840 | 64 MHz | 256 KB | 1 MB | 3.3 V | 低功耗蓝牙 |

同一芯片有很多种开发板，闪存大小和引脚排列以你手上那块的说明为准。

**看引脚电压是第一件事**。把 5 V 的信号接到 3.3 V 的引脚上，芯片很可能当场损坏。

## 三、每种板子怎样点亮第一盏灯

### Arduino UNO

安装 Arduino IDE，选板子和端口，点上传。

```cpp
void setup() { pinMode(LED_BUILTIN, OUTPUT); }
void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(500);
  digitalWrite(LED_BUILTIN, LOW);
  delay(500);
}
```

坑：0 号和 1 号引脚就是串口，上传程序时不要接东西。标了波浪号的引脚才能输出 PWM。

### ESP32

可以用 Arduino IDE、MicroPython 或官方的 ESP-IDF。入门建议 MicroPython，见[《ESP32 入门》](https://mephisto-ha.github.io/V-CSDN-9-review/#a-esp32-micropython)。

坑：上传时一直显示 Connecting，按住 BOOT 键再松开。经典款的 ADC2 在使用 Wi-Fi 时不能用，模拟输入接 32 到 39。

### 树莓派 Pico

按住 BOOTSEL 键插上电脑，会出现一个 U 盘，把 MicroPython 固件拖进去就行。

```python
from machine import Pin
import time

led = Pin("LED", Pin.OUT)     # 用名字，普通版和 W 版都能用
while True:
    led.toggle()
    time.sleep(0.5)
```

坑：没有复位按钮，要重新插拔。3V3 引脚能提供的电流有限，电机、灯带要另外供电。

### STM32F103

需要一个 ST-Link 下载器，接 SWDIO、SWCLK、GND、3.3V 四根线。软件用 STM32CubeIDE，先在图形界面里配置引脚，再生成代码。

```c
/* 生成的代码里，在 while (1) 中加上： */
HAL_GPIO_TogglePin(GPIOC, GPIO_PIN_13);
HAL_Delay(500);
```

坑：自己写的代码必须放在 `USER CODE BEGIN` 和 `END` 之间，否则重新生成时会被删掉。在 CubeMX 里要把调试接口设为 Serial Wire，否则下载一次后就连不上了，要按住复位键再下载。

想知道 HAL 底下在做什么，看 [STM32 裸机工程](https://mephisto-ha.github.io/V-CSDN-9-review/#x-stm32-bare)。

### 51 单片机

用 Keil C51 编译，STC-ISP 下载。下载时要先点“下载”，再给板子**重新上电**，这叫冷启动。

```c
#include <reg52.h>
sbit LED = P2^0;                       // 引脚以你的板子为准

void delay_ms(unsigned int n) {
    unsigned int i, j;
    for (i = n; i > 0; i--)
        for (j = 110; j > 0; j--);     // 大约 1 毫秒，与晶振频率有关
}

void main(void) {
    while (1) { LED = 0; delay_ms(500); LED = 1; delay_ms(500); }   // 多数板子低电平点亮
}
```

坑：P0 口没有内部上拉，当普通输出时要外接电阻。

### 树莓派 5

它是一台运行 Linux 的小电脑。优点是能直接写 Python、开网页服务、接摄像头。缺点是启动要几十秒、耗电大、对时间的控制不精确。

需要精确控制时，常见做法是**树莓派负责思考，单片机负责动作**，两者用串口通信。

## 四、换板子时，哪些变，哪些不变

| 不变 | 会变 |
| --- | --- |
| 欧姆定律、上拉、分压、滤波 | 引脚编号和电压 |
| I2C、SPI、串口的协议 | 初始化的函数名 |
| 状态机、消抖、断网缓存 | 定时器和中断的写法 |
| 先测供电再测信号 | 下载工具和方法 |

所以把会变的部分单独放一个文件，换板子就只改这个文件。[ESP32 固件工程](https://mephisto-ha.github.io/V-CSDN-9-review/#x-esp32-station)的 `hal.py` 和 [STM32 裸机工程](https://mephisto-ha.github.io/V-CSDN-9-review/#x-stm32-bare)的 `board.c` 都是这样做的。

## 五、买之前检查

- ☐ 引脚电压和你要用的模块一致，或者准备了电平转换

- ☐ 需要的引脚数量和种类够用：PWM、模拟输入、串口各几个

- ☐ 供电电流够，电机和灯带另外算

- ☐ 有中文资料或活跃社区

- ☐ 数据线能传数据，不是只能充电的

- ☐ 需要量产时，查芯片的供货情况

## 六、交给 AI 的提示词

```
我要做______，需要这些功能：______，供电方式：______，数量：______。
从常见开发板里推荐两个，说明取舍。然后列出：
1. 每个模块接哪个引脚，为什么选这个引脚
2. 每一路的电压是否匹配，总电流估算
3. 我最容易踩的三个坑
引脚信息请注明来自哪份官方文档，不确定的标出来让我自己查。
```

## 来源

- Embedded Engineering Roadmap　https://github.com/m3y54m/Embedded-Engineering-Roadmap　CC BY-SA 4.0　用于：学习范围与分类
- MicroPython 官方文档　https://docs.micropython.org/　MIT　用于：ESP32 与 Pico 的接口
