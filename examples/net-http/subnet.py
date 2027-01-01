"""子网计算：用位运算写出笔试的手算过程。"""
 
 
def to_int(ip: str) -> int:
    parts = [int(x) for x in ip.split(".")]
    if len(parts) != 4 or not all(0 <= x <= 255 for x in parts):
        raise ValueError(f"不是合法的 IPv4 地址：{ip}")
    a, b, c, d = parts
    return a << 24 | b << 16 | c << 8 | d
 
 
def to_ip(n: int) -> str:
    return ".".join(str(n >> s & 255) for s in (24, 16, 8, 0))
 
 
def describe(cidr: str) -> dict:
    """例：describe("192.168.10.75/26")"""
    ip, prefix = cidr.split("/")
    p = int(prefix)
    mask = (0xFFFFFFFF << (32 - p)) & 0xFFFFFFFF           # 前 p 位是 1，其余是 0
    net = to_int(ip) & mask                                # 与掩码相与，主机位清零，得到网络地址
    cast = net | (~mask & 0xFFFFFFFF)                      # 主机位全部置 1，得到广播地址
    return {"掩码": to_ip(mask), "网络地址": to_ip(net), "广播地址": to_ip(cast),
            "可用主机数": max(2 ** (32 - p) - 2, 0) if p < 31 else 2 ** (32 - p)}
 
 
def longest_match(dest: str, table: list[tuple[str, str]]) -> str | None:
    """最长前缀匹配：有多条路由都匹配时，选掩码最长的那条。"""
    best, hop = -1, None
    for cidr, next_hop in table:
        net, p = cidr.split("/")
        p = int(p)
        if p > best and to_int(dest) >> (32 - p) == to_int(net) >> (32 - p):
            best, hop = p, next_hop
    return hop
