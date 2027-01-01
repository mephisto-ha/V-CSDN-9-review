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
