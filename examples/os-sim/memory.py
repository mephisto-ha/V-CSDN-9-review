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
