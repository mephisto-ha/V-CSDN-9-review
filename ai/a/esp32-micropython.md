# ESP32 入门：用 MicroPython 做一个联网温度计

- 课号：hw.23
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.23
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、需要准备的东西

ESP32 开发板、DS18B20 温度传感器、4.7 kΩ 电阻、面包板、几根杜邦线、能传数据的 USB 线。最后一项经常出错，很多线只能充电。

## 二、刷入 MicroPython

到 MicroPython 官网下载对应芯片型号的固件，页面上写着烧录的起始地址，不同型号不一样，以下载页为准。

```bash
pip install esptool mpremote
esptool --port /dev/ttyUSB0 erase_flash
esptool --port /dev/ttyUSB0 --baud 460800 write_flash 起始地址 固件文件.bin
mpremote connect /dev/ttyUSB0 repl     # 进入交互界面，按 Ctrl+] 退出
```

Windows 上端口是 `COM3` 这样的名字。找不到端口时，先换线，再装 USB 转串口芯片的驱动。

## 三、接线

| 传感器 | 开发板 |
| --- | --- |
| VDD | 3V3 |
| GND | GND |
| DATA | GPIO 4，并用 4.7 kΩ 电阻接到 3V3 |

ESP32 的引脚只能承受 3.3 V，接 5 V 会烧坏。那个电阻叫上拉电阻，不接就读不到传感器。

选引脚时注意：经典款 ESP32 的 34 到 39 只能输入；0、2、12、15 会影响启动；6 到 11 通常连着内部闪存，不能用。不同型号有差别，以你那块板的说明为准。

## 四、完整程序

先把账号信息单独放在 `config.py`，不要提交到公开仓库：

```python
WIFI_SSID = "你的无线名称"
WIFI_KEY = "你的无线密码"
URL = "https://example.com/api/temperature"
TOKEN = "这台设备专用的令牌"
```

```python
# main.py
import time, network, requests, onewire, ds18x20
from machine import Pin, WDT, reset_cause
import config

wdt = WDT(timeout=60000)          # 60 秒没有喂狗就自动重启
ds = ds18x20.DS18X20(onewire.OneWire(Pin(4)))
wlan = network.WLAN(network.WLAN.IF_STA)
pending = []                      # 断网时先存在内存里

 
def connect(timeout=20):
    wlan.active(True)
    if wlan.isconnected():
        return True
    wlan.connect(config.WIFI_SSID, config.WIFI_KEY)
    for _ in range(timeout):
        if wlan.isconnected():
            return True
        wdt.feed()
        time.sleep(1)
    wlan.disconnect()
    return False

 
def read_temp():
    roms = ds.scan()
    if not roms:
        raise OSError("没有找到传感器，检查接线和上拉电阻")
    ds.convert_temp()
    time.sleep_ms(750)            # 传感器需要时间转换
    t = ds.read_temp(roms[0])
    if t == 85.0:                 # 上电默认值，不是真实温度
        raise ValueError("传感器还没准备好")
    return t

 
def send(items):
    r = requests.post(config.URL, json={"items": items}, timeout=10,
                      headers={"Authorization": "Bearer " + config.TOKEN})
    ok = r.status_code < 300
    r.close()                     # 不关闭会慢慢耗尽内存
    return ok

 
print("启动原因", reset_cause())
while True:
    wdt.feed()
    try:
        pending.append({"t": read_temp(), "at": time.ticks_ms()})
        pending = pending[-200:]
        if connect() and send(pending):
            pending = []
    except Exception as e:
        print("出错，下一轮重试：", repr(e))
    for _ in range(6):            # 等 60 秒，期间继续喂狗
        wdt.feed()
        time.sleep(10)
```

```bash
mpremote cp config.py main.py :
mpremote reset
```

## 五、为什么这样写

**看门狗**：程序卡死时自动重启。装在墙上的设备，不可能每次都去拔电源。

**85 度要丢弃**：这种传感器刚上电会返回 85.0，直接上报会产生假的高温。

**断网先存着**：网络一定会断，恢复后补传。这里只保留最近 200 条，防止内存用完。

**每台设备一个令牌**：一台丢了，只作废那一台。

这个例子用的是开机后的毫秒数，断电就清零。需要真实时间时，联网后用 `ntptime` 同步。

## 六、深入：用状态机处理多件事

想同时处理按键、闪灯和定时上报，新手会写一长串 `time.sleep()`。问题是睡着的时候，按键按了也没反应。

办法是不睡，每次循环都看一眼时间，到点才做：

```python
import time
from machine import Pin

led = Pin(2, Pin.OUT)
key = Pin(0, Pin.IN, Pin.PULL_UP)
state = "idle"                     # idle 等待，alarm 报警
last_blink = last_key = time.ticks_ms()
was_down = False

 
def every(last, ms):
    return time.ticks_diff(time.ticks_ms(), last) >= ms

 
while True:
    down = key.value() == 0
    if down != was_down and every(last_key, 30):      # 30 毫秒内的抖动不算
        was_down, last_key = down, time.ticks_ms()
        if down:
            state = "idle" if state == "alarm" else "alarm"
    if every(last_blink, 200 if state == "alarm" else 2000):
        led.value(not led.value())
        last_blink = time.ticks_ms()
    time.sleep_ms(1)
```

- 用 `ticks_diff` 比较时间，不要直接相减。计时器走到头会从零开始，直接相减那一刻会出错

- 按键按下的瞬间会抖动几毫秒，不处理就会被当成按了好几次

- 状态写成有名字的几种，先画出它们怎么互相转换，再写代码。让 AI 写固件时，把这张转换图给它，比描述功能准确得多

上面的引脚编号适用于常见的开发板，动手前请核对你那块板的说明。

## 七、用电池供电怎么办

联网时耗电很大，休眠时很小。所以大部分时间应该在睡：

```python
import machine
machine.deepsleep(10 * 60 * 1000)   # 睡 10 分钟，醒来后从头运行 main.py
```

续航用平均电流估算，不用峰值：

```
假设每 10 分钟工作 5 秒，工作 120 mA，休眠 0.05 mA
平均 = (120 × 5 + 0.05 × 595) ÷ 600 ≈ 1.05 mA
2000 mAh 电池 ÷ 1.05 mA ≈ 1900 小时，约 79 天，实际会更短
```

开发板上的指示灯和稳压芯片一直耗电，所以真要省电，得自己画板子。

## 八、常见问题

| 现象 | 先查什么 |
| --- | --- |
| 一直重启 | 供电不足，换线或换电源 |
| 找不到传感器 | 上拉电阻、接线方向 |
| 连不上无线 | 多数型号只支持 2.4 GHz |
| 跑几天后死机 | 内存泄漏，确认每次请求都关闭 |

## 九、下一步

依次学：中断和状态机、I2C 和 SPI、实时操作系统、画自己的电路板。需要更低功耗、更快响应或量产时，再换成 C 和官方开发框架。

## 来源

- MicroPython 官方文档（ESP32）　https://docs.micropython.org/en/latest/esp32/quickref.html　MIT　用于：引脚、WLAN、看门狗与休眠接口
- Embedded Engineering Roadmap　https://github.com/m3y54m/Embedded-Engineering-Roadmap　CC BY-SA 4.0　用于：学习顺序
