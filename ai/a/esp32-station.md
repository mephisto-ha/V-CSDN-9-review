# ESP32 温度站

- 课号：hw.24
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.24
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

把纯逻辑和硬件操作分开。滤波、报警、断网补传都在电脑上测好，再烧进板子。

## 一、怎么运行

```bash
python -m pytest -q
cp device/config_example.py device/config.py  # 填写
mpremote cp device/*.py :
mpremote reset
```

验证情况：8 项逻辑测试在电脑上通过，包括计时器归零。没有在真实开发板上运行。

## 二、项目架构

```
main.py ──> Station ──> logic.py（规则，电脑上可测）
                └────> hal.py（硬件，换板子只改这里）
                         ▲
           测试时换成 FakeHal，随意控制时间、温度和网络
```

报警的状态转换：

| 现在 | 条件 | 变成 |
| --- | --- | --- |
| 正常 | 温度到达上限 | 待确认 |
| 待确认 | 温度回落 | 正常 |
| 待确认 | 持续超过设定时间 | 报警 |
| 报警 | 温度降到下限 | 正常 |

触发用 30 度，解除用 28 度，中间的 2 度叫回差，防止在 30 度附近一直响了又停。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `device/logic.py` | 滤波、报警状态机、缓存，不碰硬件 |
| `device/hal.py` | 唯一接触引脚和网络的文件 |
| `device/station.py` | 主流程，不阻塞 |
| `device/main.py` | 上电后运行的入口 |
| `device/config_example.py` | 配置样例 |
| `tests/test_station.py` | 用假硬件测试 |

## 四、为什么这样分

- 在板子上等温度升高、等断网、等十二天后计时器归零，都不现实。假硬件让这些在一瞬间测完

- 每次循环只做一小步，不用长时间的 `sleep`，所以读传感器和发数据互不耽误

- 发送失败后等待时间加倍，一大批设备同时恢复网络时不会冲垮服务器

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| 没有找到传感器 | 接线或上拉电阻的问题 | 数据线和 3V3 之间有没有 4.7 kΩ 电阻 |
| OSError: -202 或 ENOMEM | 域名解析失败或内存不足 | 每次请求后有没有 close |
| 每隔一分钟重启 | 看门狗没有及时喂 | 有没有某一步阻塞超过 60 秒 |
| 运行十几天后突然不工作 | 毫秒计数归零 | 时间比较是不是用了 ticks_diff |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 加入湿度，要求 logic.py 不用改

2. 断电后缓存会丢，把它存进闪存，注意闪存的写入次数有限

3. 加上远程升级，要求升级失败能退回旧版本

## 七、交给 AI 的提示词

```
我想加“温度突然下降时也报警”。先画出新的状态转换表给我确认，再写测试，最后改 logic.py。不要改 hal.py。
```

## device/logic.py

滤波、报警状态机、缓存，不碰硬件

````
# logic.py 纯逻辑：滤波、报警状态机、断网缓存
# 这个文件不导入任何硬件模块，所以在电脑上就能测试。固件里最容易出错的部分都放在这里。

 
class MedianFilter:
    """中位数滤波。偶尔跳一下的毛刺会被直接丢掉，平均值滤波做不到这一点。"""

    def __init__(self, size=5):
        self.size = size
        self.buf = []

    def add(self, x):
        self.buf.append(x)
        if len(self.buf) > self.size:
            self.buf.pop(0)
        return sorted(self.buf)[len(self.buf) // 2]

 
class Alarm:
    """报警状态机：正常 -> 待确认 -> 报警 -> 正常

    两个设计避免误报和反复响：
    1. 连续超标 hold 毫秒才报警
    2. 触发和解除用不同的温度（回差）。只用一个值，温度在附近抖动时会一直响了又停
    """
    OK, PENDING, ALARM = "ok", "pending", "alarm"

    def __init__(self, high, low, hold):
        self.high, self.low, self.hold = high, low, hold
        self.state = self.OK
        self.since = 0

    def update(self, temp, now, diff):
        """diff 是计算时间差的函数。单片机的毫秒计数会归零，不能直接相减。"""
        if self.state == self.OK and temp >= self.high:
            self.state, self.since = self.PENDING, now
        elif self.state == self.PENDING:
            if temp < self.high:
                self.state = self.OK
            elif diff(now, self.since) >= self.hold:
                self.state = self.ALARM
        elif self.state == self.ALARM and temp <= self.low:
            self.state = self.OK
        return self.state

 
class Outbox:
    """待发送队列。断网时先存着，满了丢最旧的，发送成功才删除。"""

    def __init__(self, limit=200):
        self.limit = limit
        self.items = []
        self.dropped = 0

    def put(self, item):
        self.items.append(item)
        if len(self.items) > self.limit:
            self.items.pop(0)
            self.dropped += 1

    def flush(self, send, batch=20):
        """分批发送。send 返回 True 才删除这一批；失败就停下，等下次再试。"""
        sent = 0
        while self.items:
            part = self.items[:batch]
            if not send(part):
                break
            self.items = self.items[len(part):]
            sent += len(part)
        return sent

 
class Backoff:
    """失败后等待时间逐次加倍。成千上万台设备同时断网又恢复时，不会一起把服务器冲垮。"""

    def __init__(self, first=1000, most=60000):
        self.first, self.most = first, most
        self.wait = 0

    def fail(self):
        self.wait = min(self.wait * 2 or self.first, self.most)
        return self.wait

    def ok(self):
        self.wait = 0
````

## device/hal.py

唯一接触引脚和网络的文件

````
# hal.py 硬件抽象层：只有这个文件接触引脚、无线和网络
# 换开发板或换传感器，只改这里；测试时用假的 hal 替换，逻辑代码一行不动。
import time

import ds18x20
import network
import onewire
import requests
from machine import WDT, Pin

 
class Hal:
    def __init__(self, cfg):
        self.cfg = cfg
        self.led = Pin(cfg.LED_PIN, Pin.OUT)
        self.bus = ds18x20.DS18X20(onewire.OneWire(Pin(cfg.SENSOR_PIN)))
        self.wlan = network.WLAN(network.WLAN.IF_STA)
        self.wdt = WDT(timeout=60000)          # 60 秒没有喂狗就自动重启

    ticks = staticmethod(time.ticks_ms)
    diff = staticmethod(time.ticks_diff)       # 毫秒计数大约十二天归零一次，加减都要用专门的函数
    add = staticmethod(time.ticks_add)

    def sleep(self, ms):
        self.wdt.feed()
        time.sleep_ms(ms)

    def read_temp(self):
        roms = self.bus.scan()
        if not roms:
            raise OSError("没有找到传感器")
        self.bus.convert_temp()
        time.sleep_ms(750)                     # 等传感器完成转换
        t = self.bus.read_temp(roms[0])
        if t == 85.0:                          # 上电默认值，不是真实温度
            raise ValueError("传感器还没准备好")
        return t

    def set_led(self, on):
        self.led.value(1 if on else 0)

    def online(self):
        """不在这里死等。没连上就发起连接，下一轮再来看。"""
        self.wlan.active(True)
        if self.wlan.isconnected():
            return True
        if self.wlan.status() != network.STAT_CONNECTING:
            self.wlan.connect(self.cfg.WIFI_SSID, self.cfg.WIFI_KEY)
        return False

    def post(self, items):
        r = requests.post(self.cfg.URL, json={"device": self.cfg.DEVICE, "items": items}, timeout=10,
                          headers={"Authorization": "Bearer " + self.cfg.TOKEN})
        ok = 200 <= r.status_code < 300
        r.close()                              # 不关闭会慢慢耗尽内存
        return ok
````

## device/station.py

主流程，不阻塞

````
# station.py 主流程：把逻辑和硬件接起来
from logic import Alarm, Backoff, MedianFilter, Outbox

 
class Station:
    """每次 tick 只做一小步就返回，不阻塞。几件事因此可以“同时”进行。"""

    def __init__(self, hal, cfg):
        self.hal, self.cfg = hal, cfg
        self.filter = MedianFilter(5)
        self.alarm = Alarm(cfg.HIGH, cfg.LOW, cfg.HOLD_MS)
        self.outbox, self.backoff = Outbox(), Backoff()
        now = hal.ticks()
        self.next_read = self.next_send = now  # 用“下次该做的时间”，不用 sleep
        self.errors = 0

    def _due(self, at):
        return self.hal.diff(self.hal.ticks(), at) >= 0

    def tick(self):
        if self._due(self.next_read):
            self.next_read = self.hal.add(self.hal.ticks(), self.cfg.READ_MS)
            try:
                t = self.filter.add(self.hal.read_temp())
            except Exception as e:             # 传感器偶尔失败很正常，记下来，下一轮再读
                self.errors += 1
                print("读取失败：", repr(e))
            else:
                state = self.alarm.update(t, self.hal.ticks(), self.hal.diff)
                self.hal.set_led(state == Alarm.ALARM)
                self.outbox.put({"t": round(t, 2), "s": state})
        if self.outbox.items and self._due(self.next_send):
            self.next_send = self.hal.add(self.hal.ticks(), self._send())

    def _send(self):
        """尝试发送，返回多少毫秒后再试。"""
        try:
            if self.hal.online():
                self.outbox.flush(self.hal.post)
                if not self.outbox.items:
                    self.backoff.ok()
                    return self.cfg.SEND_MS
        except Exception as e:
            print("发送失败：", repr(e))
        return self.backoff.fail()
````

## device/main.py

上电后运行的入口

````
# main.py 上电后自动运行
import config
from hal import Hal
from station import Station

hal = Hal(config)
station = Station(hal, config)
while True:
    station.tick()
    hal.sleep(20)
````

## device/config_example.py

配置样例

````
# 复制成 config.py 再填写。config.py 不要提交到公开仓库
DEVICE = "station-01"
WIFI_SSID = ""
WIFI_KEY = ""
URL = "https://example.com/api/readings"
TOKEN = ""                 # 每台设备用不同的令牌，丢了一台只作废一台
SENSOR_PIN, LED_PIN = 4, 2 # 不同开发板引脚不同，以你那块板的说明为准
READ_MS, SEND_MS = 2000, 30000
HIGH, LOW, HOLD_MS = 30.0, 28.0, 10000
````

## tests/test_station.py

用假硬件测试

````
"""在电脑上测试固件逻辑。假的 hal 可以随意控制时间、温度和网络，不用等真的过十秒。"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent.parent / "device"))

import config_example as cfg
from logic import Alarm, Backoff, MedianFilter, Outbox
from station import Station

WRAP = 2 ** 30                                 # MicroPython 的毫秒计数到这里会归零

 
def diff(a, b):
    """和 time.ticks_diff 行为相同：跨过归零点也能算对。"""
    return (a - b + WRAP // 2) % WRAP - WRAP // 2

 
class FakeHal:
    def __init__(self, start=0):
        self.now, self.temp, self.net, self.led, self.got = start, 25.0, True, False, []

    diff = staticmethod(diff)
    add = staticmethod(lambda a, b: (a + b) % WRAP)

    def ticks(self): return self.now % WRAP

    def read_temp(self):
        if isinstance(self.temp, Exception):
            raise self.temp
        return self.temp

    def set_led(self, on): self.led = on

    def online(self): return self.net

    def post(self, items):
        self.got += items
        return True

 
def run(st, hal, ms):
    for _ in range(ms // 20):
        st.tick()
        hal.now += 20

 
def test_median_ignores_spike():
    f = MedianFilter(5)
    assert [f.add(x) for x in (20, 20, 99, 20, 20)][-1] == 20

 
def test_alarm_needs_time_and_has_hysteresis():
    a = Alarm(30, 28, 1000)
    assert a.update(31, 0, diff) == "pending"
    assert a.update(29, 500, diff) == "ok"          # 只高了一下，不报警
    a.update(31, 1000, diff)
    assert a.update(31, 2000, diff) == "alarm"
    assert a.update(29, 2100, diff) == "alarm"      # 还没降到 28，继续报警
    assert a.update(28, 2200, diff) == "ok"

 
def test_outbox_keeps_newest_and_unsent():
    o = Outbox(limit=3)
    for i in range(5):
        o.put(i)
    assert o.items == [2, 3, 4] and o.dropped == 2
    assert o.flush(lambda b: False) == 0 and o.items == [2, 3, 4]
    assert o.flush(lambda b: b != [4], batch=2) == 2 and o.items == [4]   # 第二批失败，只保留第二批

 
def test_backoff_doubles_until_cap():
    b = Backoff(1000, 5000)
    assert [b.fail() for _ in range(4)] == [1000, 2000, 4000, 5000]

 
def test_offline_data_arrives_later():
    hal = FakeHal()
    hal.net = False
    st = Station(hal, cfg)
    run(st, hal, 60_000)
    assert hal.got == [] and len(st.outbox.items) == 30
    hal.net = True
    run(st, hal, 70_000)
    assert len(hal.got) >= 60 and hal.got[0]["t"] == 25.0

 
def test_alarm_lights_led_end_to_end():
    hal = FakeHal()
    st = Station(hal, cfg)
    hal.temp = 35.0
    run(st, hal, 8_000)
    assert not hal.led
    run(st, hal, 6_000)
    assert hal.led

 
def test_sensor_failure_does_not_stop_station():
    hal = FakeHal()
    hal.temp = OSError("断线")
    st = Station(hal, cfg)
    run(st, hal, 10_000)
    assert st.errors == 5
    hal.temp = 22.0
    run(st, hal, 4_000)
    assert st.outbox.items or hal.got

 
def test_survives_tick_wraparound():
    """计数器归零的前后几秒，读取节奏不能乱。设备连续运行十二天左右就会遇到。"""
    hal = FakeHal(start=WRAP - 5_000)
    st = Station(hal, cfg)
    run(st, hal, 20_000)
    assert len(hal.got) + len(st.outbox.items) == 10
````
