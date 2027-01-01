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
