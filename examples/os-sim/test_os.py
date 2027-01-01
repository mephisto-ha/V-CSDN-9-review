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
