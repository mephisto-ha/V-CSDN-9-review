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
