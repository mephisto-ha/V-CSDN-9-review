# 操作系统调度与内存管理

- 课号：python.15、csbase.6
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-python.15
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

把操作系统课的四类计算题写成能运行的程序。手算完直接对答案，也能改数据自己出题。

## 一、怎么运行

```bash
pip install pytest
python main.py
python -m pytest -q
```

验证情况：12 项测试通过，结果与手算一致。

## 二、项目架构

每个文件对应一章，互相独立。`scheduling.py` 里有一个值得学的设计：**所有算法返回同样的 `Result`**，所以周转时间、等待时间只写一次，测试也能对五种算法统一检查。

```
Job 列表 ──> fcfs / sjf / srtf / round_robin / priority ──> Result（甘特图）
                                                            ├─ turnaround
                                                            └─ waiting
```

非抢占的两种算法只差“按什么挑下一个”，所以共用 `_run_to_end`，把挑选规则当参数传进去。抢占的两种同理。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `scheduling.py` | 五种调度算法，共用同一个结果结构 |
| `memory.py` | 三种页面置换和地址变换 |
| `deadlock.py` | 安全性检查和资源请求 |
| `sync.py` | 用信号量实现生产者与消费者 |
| `main.py` | 打印可以和手算对照的表格 |
| `test_os.py` | 标准答案和“永远成立的规则” |

## 四、为什么这样分

- 把变化的部分（挑选规则）和不变的部分（推进时间）分开，加新算法只需要一行

- 测试除了核对答案，还检查三条不变的规则：时间给够、不提前运行、同一时刻只跑一个

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| 手算和程序的时间片轮转结果不同 | 新到达和刚被换下的进程谁先进队列，各教材约定不同 | 题目有没有说明，本工程约定新到达的先进 |
| 生产者消费者卡住不动 | 信号量顺序写反造成死锁 | 是不是先申请了 mutex 再申请 empty |
| ValueError: max() arg is an empty sequence | 进程从来没有运行过 | 运行时间是不是写成了 0 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 加入多级反馈队列调度

2. 加入时钟置换算法（CLOCK），用测试验证它介于 FIFO 和 LRU 之间

3. 用信号量实现读者与写者，并说明你的版本偏向哪一方

## 七、交给 AI 的提示词

```
给我出一道时间片轮转的计算题，四个进程，到达时间不同。先不要给答案，等我算完再用这个程序核对，指出我第一处算错的地方。
```

## scheduling.py

五种调度算法，共用同一个结果结构

````
"""进程调度模拟：先来先服务、短作业优先、时间片轮转、抢占式优先级。

所有算法都返回同样的结果结构，所以可以放在一起比较，也可以共用一套测试。
"""
from collections import deque
from dataclasses import dataclass

 
@dataclass(frozen=True)
class Job:
    name: str
    arrive: int        # 到达时间
    burst: int         # 需要运行多久
    priority: int = 0  # 数字越小越优先

 
@dataclass
class Result:
    gantt: list[tuple[str, int, int]]  # 甘特图：（进程名，开始，结束）
    jobs: list[Job]

    def finish(self, job: Job) -> int:
        return max(end for name, _, end in self.gantt if name == job.name)

    def turnaround(self, job: Job) -> int:
        """周转时间 = 完成时间 - 到达时间。"""
        return self.finish(job) - job.arrive

    def waiting(self, job: Job) -> int:
        """等待时间 = 周转时间 - 运行时间。"""
        return self.turnaround(job) - job.burst

    def average(self, metric) -> float:
        return sum(metric(j) for j in self.jobs) / len(self.jobs)

 
def _merge(gantt):
    """把同一进程相邻的时间段合并，甘特图更好读。"""
    out = []
    for name, s, e in gantt:
        if out and out[-1][0] == name and out[-1][2] == s:
            out[-1] = (name, out[-1][1], e)
        else:
            out.append((name, s, e))
    return out

 
def _run_to_end(jobs, key) -> Result:
    """非抢占算法的共同骨架：每次从已到达的里面按 key 选一个，一直运行到结束。"""
    left, now, gantt = list(jobs), 0, []
    while left:
        ready = [j for j in left if j.arrive <= now]
        if not ready:                                # CPU 空闲，直接跳到下一个到达时间
            now = min(j.arrive for j in left)
            continue
        job = min(ready, key=key)
        gantt.append((job.name, now, now + job.burst))
        now += job.burst
        left.remove(job)
    return Result(gantt, list(jobs))

 
def fcfs(jobs) -> Result:
    return _run_to_end(jobs, key=lambda j: j.arrive)

 
def sjf(jobs) -> Result:
    return _run_to_end(jobs, key=lambda j: (j.burst, j.arrive))

 
def round_robin(jobs, quantum: int) -> Result:
    """时间片轮转。

    约定：时间片用完的同一时刻有新进程到达，新到达的先进队列。
    不同教材约定不同，考试时先看题目怎么写。
    """
    order = deque(sorted(jobs, key=lambda j: j.arrive))
    left = {j.name: j.burst for j in jobs}
    ready, now, gantt = deque(), 0, []
    while order or ready:
        if not ready:
            now = max(now, order[0].arrive)
        while order and order[0].arrive <= now:
            ready.append(order.popleft())
        job = ready.popleft()
        run = min(quantum, left[job.name])
        gantt.append((job.name, now, now + run))
        now += run
        left[job.name] -= run
        while order and order[0].arrive <= now:      # 先放新到达的
            ready.append(order.popleft())
        if left[job.name]:                           # 再放刚被换下来的
            ready.append(job)
    return Result(_merge(gantt), list(jobs))

 
def _preemptive(jobs, key) -> Result:
    """抢占算法的骨架：每个时间单位都重新选一次。慢，但逻辑最清楚。"""
    left = {j.name: j.burst for j in jobs}
    now, gantt = 0, []
    while any(left.values()):
        ready = [j for j in jobs if j.arrive <= now and left[j.name]]
        if ready:
            job = min(ready, key=lambda j: key(j, left[j.name]))
            gantt.append((job.name, now, now + 1))
            left[job.name] -= 1
        now += 1
    return Result(_merge(gantt), list(jobs))

 
def srtf(jobs) -> Result:
    """最短剩余时间优先：短作业优先的抢占版。"""
    return _preemptive(jobs, key=lambda j, rest: (rest, j.arrive))

 
def priority_preemptive(jobs) -> Result:
    return _preemptive(jobs, key=lambda j, rest: (j.priority, j.arrive))
````

## memory.py

三种页面置换和地址变换

````
"""页面置换与地址变换。"""
from collections import OrderedDict, deque

 
def fifo(pages: list[int], frames: int) -> int:
    """先进先出。返回缺页次数。"""
    mem, queue, faults = set(), deque(), 0
    for p in pages:
        if p in mem:
            continue
        faults += 1
        if len(mem) == frames:
            mem.remove(queue.popleft())
        mem.add(p)
        queue.append(p)
    return faults

 
def lru(pages: list[int], frames: int) -> int:
    """最近最久未使用。OrderedDict 按使用先后排列，最前面的就是最久没用的。"""
    mem, faults = OrderedDict(), 0
    for p in pages:
        if p in mem:
            mem.move_to_end(p)                       # 命中也要更新顺序，这是和 FIFO 唯一的区别
            continue
        faults += 1
        if len(mem) == frames:
            mem.popitem(last=False)
        mem[p] = True
    return faults

 
def opt(pages: list[int], frames: int) -> int:
    """最佳置换：淘汰将来最晚才用到的。需要预知未来，只能用来当参照。"""
    mem, faults = set(), 0
    for i, p in enumerate(pages):
        if p in mem:
            continue
        faults += 1
        if len(mem) == frames:
            future = pages[i + 1:]
            mem.remove(max(mem, key=lambda q: future.index(q) if q in future else len(future)))
        mem.add(p)
    return faults

 
class PageFault(Exception):
    pass

 
def translate(vaddr: int, page_size: int, table: dict[int, int]) -> int:
    """虚拟地址到物理地址：页号查表换成页框号，页内偏移不变。"""
    page, offset = divmod(vaddr, page_size)
    if page not in table:
        raise PageFault(f"第 {page} 页不在内存")
    return table[page] * page_size + offset
````

## deadlock.py

安全性检查和资源请求

````
"""银行家算法：分配之前先假装分配，确认系统仍然安全才真的给。"""

 
def safe_sequence(available, allocated, maximum):
    """返回一个安全序列，不存在则返回 None。

    思路：反复找一个“剩余需求能被满足”的进程，假设它运行完并归还全部资源。
    """
    work = list(available)
    n = len(allocated)
    need = [[m - a for m, a in zip(maximum[i], allocated[i])] for i in range(n)]
    done, order = [False] * n, []
    while len(order) < n:
        for i in range(n):
            if not done[i] and all(x <= w for x, w in zip(need[i], work)):
                work = [w + a for w, a in zip(work, allocated[i])]   # 归还的是已分配量，不是需求量
                done[i] = True
                order.append(i)
                break
        else:                                        # 一轮下来谁也满足不了，说明不安全
            return None
    return order

 
def request(pid, req, available, allocated, maximum):
    """处理一次资源请求，返回（是否同意，原因）。"""
    need = [m - a for m, a in zip(maximum[pid], allocated[pid])]
    if any(r > x for r, x in zip(req, need)):
        return False, "超过了它声明的最大需求"
    if any(r > a for r, a in zip(req, available)):
        return False, "现有资源不够，需要等待"
    new_available = [a - r for a, r in zip(available, req)]
    new_allocated = [list(row) for row in allocated]                 # 复制一份再改，不影响原数据
    new_allocated[pid] = [a + r for a, r in zip(new_allocated[pid], req)]
    order = safe_sequence(new_available, new_allocated, maximum)
    return (True, f"安全序列 {order}") if order else (False, "分配后不安全，可能死锁")
````

## sync.py

用信号量实现生产者与消费者

````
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
````

## main.py

打印可以和手算对照的表格

````
"""把各个模块串起来，打印可以和手算结果对照的表格。运行：python main.py"""
import memory
import scheduling as s

JOBS = [s.Job("P1", 0, 7, 3), s.Job("P2", 2, 4, 1), s.Job("P3", 4, 1, 4), s.Job("P4", 5, 4, 2)]
PAGES = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2]

 
def show(title: str, r: s.Result) -> None:
    bar = " ".join(f"{name}[{a}-{b}]" for name, a, b in r.gantt)
    print(f"{title:　<8}平均周转 {r.average(r.turnaround):.2f}  平均等待 {r.average(r.waiting):.2f}  {bar}")

 
if __name__ == "__main__":
    show("先来先服务", s.fcfs(JOBS))
    show("短作业优先", s.sjf(JOBS))
    show("最短剩余", s.srtf(JOBS))
    show("时间片为2", s.round_robin(JOBS, 2))
    show("抢占优先级", s.priority_preemptive(JOBS))
    for f in (memory.opt, memory.lru, memory.fifo):
        print(f"{f.__name__.upper():5}3 个页框，缺页 {f(PAGES, 3)} 次")
````

## test_os.py

标准答案和“永远成立的规则”

````
import pytest

import deadlock
import memory
import scheduling as s
import sync

JOBS = [s.Job("P1", 0, 7, 3), s.Job("P2", 2, 4, 1), s.Job("P3", 4, 1, 4), s.Job("P4", 5, 4, 2)]
ALL = [s.fcfs, s.sjf, s.srtf, s.priority_preemptive, lambda j: s.round_robin(j, 2)]

 
@pytest.mark.parametrize("algo", ALL)
def test_every_job_gets_exactly_its_time(algo):
    """不管哪种算法，这三条都必须成立：时间给够、不提前运行、同一时刻只跑一个。"""
    r = algo(JOBS)
    for j in JOBS:
        spans = [(a, b) for n, a, b in r.gantt if n == j.name]
        assert sum(b - a for a, b in spans) == j.burst
        assert min(a for a, _ in spans) >= j.arrive
    ends = [b for _, _, b in r.gantt]
    starts = [a for _, a, _ in r.gantt]
    assert all(e <= a for e, a in zip(ends, starts[1:]))

 
def test_known_answers():
    r = s.sjf(JOBS)
    assert [n for n, _, _ in r.gantt] == ["P1", "P3", "P2", "P4"]
    assert r.average(r.waiting) == 4
    r = s.srtf(JOBS)
    assert r.average(r.waiting) == 3

 
def test_idle_cpu():
    assert s.fcfs([s.Job("A", 3, 2)]).gantt == [("A", 3, 5)]

 
def test_page_replacement_known_answers():
    pages = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2]
    assert (memory.opt(pages, 3), memory.lru(pages, 3), memory.fifo(pages, 3)) == (7, 9, 10)

 
def test_belady_anomaly():
    """先进先出有个反常现象：页框变多，缺页反而更多。LRU 不会这样。"""
    pages = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
    assert (memory.fifo(pages, 3), memory.fifo(pages, 4)) == (9, 10)
    assert memory.lru(pages, 4) <= memory.lru(pages, 3)

 
def test_translate():
    assert memory.translate(5000, 4096, {0: 3, 1: 7}) == 7 * 4096 + 904
    with pytest.raises(memory.PageFault):
        memory.translate(9000, 4096, {0: 3, 1: 7})

 
def test_banker():
    alloc = [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]]
    maxi = [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]]
    assert deadlock.safe_sequence([3, 3, 2], alloc, maxi) == [1, 3, 0, 2, 4]
    assert deadlock.request(1, [1, 0, 2], [3, 3, 2], alloc, maxi)[0]
    assert deadlock.request(4, [3, 3, 0], [2, 3, 0], alloc, maxi) == (False, "现有资源不够，需要等待")
    assert not deadlock.request(0, [0, 3, 0], [2, 3, 0], alloc[:1] + [[3, 0, 2]] + alloc[2:], maxi)[0]

 
def test_producer_consumer_loses_nothing():
    got = sync.run(producers=3, consumers=4, each=200)
    assert sorted(got) == list(range(600))           # 不多、不少、不重复
````
