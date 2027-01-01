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
