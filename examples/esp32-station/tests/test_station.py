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
