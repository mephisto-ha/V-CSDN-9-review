"""生产者与消费者：用信号量解决同步和互斥。"""
import threading
from collections import deque
 
 
class BoundedBuffer:
    """有界缓冲区，三个信号量各管一件事。"""
 
    def __init__(self, size: int):
        self.items = deque()
        self.empty = threading.Semaphore(size)       # 还有几个空位
        self.full = threading.Semaphore(0)           # 已经有几件产品
        self.mutex = threading.Semaphore(1)          # 同一时刻只许一个线程动缓冲区
 
    def put(self, x):
        self.empty.acquire()                         # P(empty)：没有空位就等
        self.mutex.acquire()                         # P(mutex)
        # 上面两行不能交换。先拿 mutex 再等空位，消费者就进不来，双方互相等，形成死锁
        self.items.append(x)
        self.mutex.release()                         # V(mutex)
        self.full.release()                          # V(full)：通知有货了
 
    def get(self):
        self.full.acquire()
        self.mutex.acquire()
        x = self.items.popleft()
        self.mutex.release()
        self.empty.release()
        return x
 
 
def run(producers: int, consumers: int, each: int, size: int = 3) -> list[int]:
    """启动多个生产者和消费者，返回消费到的全部产品。"""
    buf, got, lock = BoundedBuffer(size), [], threading.Lock()
 
    def produce(k):
        for i in range(each):
            buf.put(k * each + i)
 
    def consume():
        while (x := buf.get()) is not None:          # None 是约定的“收工”信号
            with lock:
                got.append(x)
 
    ps = [threading.Thread(target=produce, args=(k,)) for k in range(producers)]
    cs = [threading.Thread(target=consume) for _ in range(consumers)]
    for t in ps + cs:
        t.start()
    for t in ps:
        t.join()
    for _ in cs:                                     # 每个消费者发一个收工信号
        buf.put(None)
    for t in cs:
        t.join()
    return got
