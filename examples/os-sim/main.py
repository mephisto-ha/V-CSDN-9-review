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
