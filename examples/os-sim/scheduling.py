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
