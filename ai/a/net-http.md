# Socket HTTP 服务器

- 课号：csbase.7
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-csbase.7
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

不用任何框架，处理粘包、长连接、超大请求和各种错误，顺便看清 Flask 和 FastAPI 底下在做什么。

## 一、怎么运行

```bash
python main.py
curl -v http://127.0.0.1:8080/notes
python -m pytest -q
```

验证情况：11 项测试通过，包括请求被拆成多段和两个请求粘在一起。

## 二、项目架构

三个文件正好对应三层，**每层只和相邻的打交道**：

| 文件 | 知道什么 | 不知道什么 |
| --- | --- | --- |
| `app.py` | 地址、处理函数 | 字节怎么来的 |
| `connection.py` | 字节流、请求的边界 | 请求是什么意思 |
| `message.py` | HTTP 格式 | socket 的存在 |

```
浏览器 ──TCP 字节流──> Connection ──Request──> App.handle ──> 处理函数
       <──字节────────            <──Response──
```

这就是计算机网络课讲的分层。`message.py` 不碰 socket，所以测试它不需要联网。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `minihttp/__init__.py` | 对外只公开三个名字 |
| `minihttp/message.py` | 应用层，报文的解析与生成 |
| `minihttp/connection.py` | 从字节流里切出完整请求 |
| `minihttp/app.py` | 路由、错误处理、监听循环 |
| `main.py` | 示例应用，写法和常见框架一样 |
| `subnet.py` | 子网划分和最长前缀匹配 |
| `test_net.py` | 直接发原始字节的测试 |

## 四、为什么这样分

- 一切错误在 `handle` 里变成响应，一个请求出错不会拖垮整个服务器

- 头部和正文都有长度上限，否则一个恶意请求就能耗尽内存

- 每个连接一个线程，最容易理解。连接数上万时要换成异步模型，这是真实服务器的做法

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| Address already in use | 端口被占用，或刚关闭的连接还在 TIME_WAIT | 有没有设置 SO_REUSEADDR，旧程序是否还在运行 |
| 浏览器一直转圈 | Content-Length 比实际内容长，浏览器还在等 | 是不是用字符数代替了字节数 |
| Connection reset by peer | 对方还在发数据，这边就关了连接 | 有没有把请求读完再关闭 |
| curl 正常但浏览器中文乱码 | 没有声明编码 | Content-Type 里的 charset |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 加上静态文件服务，注意防止用 ../ 读到目录以外的文件

2. 把一个线程一个连接改成 asyncio，对比代码

3. 用 Wireshark 抓一次请求，找出三次握手和四次挥手的报文

## 七、交给 AI 的提示词

```
我运行 main.py 后用 curl -v 访问，把完整输出贴给你。请逐行对应到代码里是哪个文件的哪一行产生的。
```

## minihttp/__init__.py

对外只公开三个名字

````
"""minihttp：只用标准库 socket 写成的 HTTP 服务器，用来看清框架底下发生了什么。"""
from .app import App
from .message import Request, Response

__all__ = ["App", "Request", "Response"]
````

## minihttp/message.py

应用层，报文的解析与生成

````
"""应用层：HTTP 报文的解析和生成。这一层完全不知道 socket 的存在，所以很好测试。"""
import json
from dataclasses import dataclass, field
from urllib.parse import parse_qsl, unquote, urlsplit

REASONS = {200: "OK", 201: "Created", 400: "Bad Request", 404: "Not Found", 405: "Method Not Allowed",
           413: "Content Too Large", 500: "Internal Server Error"}

 
class BadRequest(ValueError):
    """报文不合法。单独定义一个类型，外层才能准确地返回 400，而不是一律 500。"""

 
@dataclass
class Request:
    method: str
    path: str
    query: dict[str, str] = field(default_factory=dict)
    headers: dict[str, str] = field(default_factory=dict)
    body: bytes = b""

    def json(self):
        try:
            return json.loads(self.body)
        except ValueError as e:
            raise BadRequest("请求体不是合法的 JSON") from e

 
@dataclass
class Response:
    body: bytes | str | dict | list = b""
    status: int = 200
    type: str = ""

    def encode(self, keep_alive: bool) -> bytes:
        """按 HTTP/1.1 的格式拼成字节：状态行、头部、空行、正文。"""
        body, kind = self.body, self.type
        if isinstance(body, (dict, list)):
            body, kind = json.dumps(body, ensure_ascii=False).encode(), kind or "application/json"
        elif isinstance(body, str):
            body, kind = body.encode(), kind or "text/plain; charset=utf-8"
        head = [f"HTTP/1.1 {self.status} {REASONS.get(self.status, 'Unknown')}",
                f"Content-Length: {len(body)}",            # 按字节算，不是字符数。中文一个字占三个字节
                f"Content-Type: {kind or 'application/octet-stream'}",
                f"Connection: {'keep-alive' if keep_alive else 'close'}"]
        return "\r\n".join(head).encode() + b"\r\n\r\n" + body

 
def parse_head(raw: bytes) -> Request:
    """解析请求行和头部，不含正文。"""
    try:
        line, *rows = raw.decode("latin-1").split("\r\n")
        method, target, version = line.split(" ")
    except ValueError as e:
        raise BadRequest("请求行格式不对") from e
    if version not in ("HTTP/1.1", "HTTP/1.0"):
        raise BadRequest("不支持的协议版本")
    headers = {}
    for row in rows:
        name, sep, value = row.partition(":")
        if not sep or name != name.strip():
            raise BadRequest("头部格式不对")
        headers[name.lower()] = value.strip()              # 头部名称不区分大小写，统一转小写
    url = urlsplit(target)
    return Request(method, unquote(url.path), dict(parse_qsl(url.query)), headers)
````

## minihttp/connection.py

从字节流里切出完整请求

````
"""传输层之上的一层：从字节流里切出一个个完整的请求。

TCP 只保证字节按顺序到达，不保证一次 recv 就是一个完整请求。
可能只到一半，也可能一次到两个，这就是常说的“粘包”。
解决办法是自己找边界：头部以空行结束，正文长度看 Content-Length。
"""
import socket

from .message import BadRequest, Request, parse_head

MAX_HEAD, MAX_BODY = 16 * 1024, 1024 * 1024                # 不设上限，别人就能用超大请求耗尽内存

 
class TooLarge(ValueError):
    pass

 
class Connection:
    def __init__(self, sock: socket.socket, timeout: float = 5):
        self.sock = sock
        self.sock.settimeout(timeout)                      # 防止对方连上以后一直不说话
        self.buf = b""                                     # 已收到但还没处理的字节

    def _more(self) -> bool:
        """再收一批。对方关闭连接时 recv 返回空字节。"""
        data = self.sock.recv(4096)
        self.buf += data
        return bool(data)

    def read_request(self) -> Request | None:
        """读出一个完整请求；对方正常关闭则返回 None。"""
        while b"\r\n\r\n" not in self.buf:
            if len(self.buf) > MAX_HEAD:
                raise TooLarge("头部太长")
            if not self._more():
                if self.buf:
                    raise BadRequest("请求没有发完就断开了")
                return None
        head, _, self.buf = self.buf.partition(b"\r\n\r\n")
        req = parse_head(head)
        length = req.headers.get("content-length", "0")
        if not length.isdigit():
            raise BadRequest("Content-Length 不是数字")
        n = int(length)
        if n > MAX_BODY:
            raise TooLarge("正文太大")
        while len(self.buf) < n:
            if not self._more():
                raise BadRequest("正文没有发完就断开了")
        req.body, self.buf = self.buf[:n], self.buf[n:]    # 多出来的留给下一个请求
        return req

    def send(self, data: bytes) -> None:
        self.sock.sendall(data)                            # send 可能只发出一部分，sendall 会发完
````

## minihttp/app.py

路由、错误处理、监听循环

````
"""路由和服务器循环。写法有意接近 Flask 和 FastAPI，对照着看就明白框架做了什么。"""
import re
import socket
import threading
import traceback
from collections.abc import Callable

from .connection import Connection, TooLarge
from .message import BadRequest, Request, Response

 
class App:
    def __init__(self):
        self.routes: list[tuple[str, re.Pattern, Callable]] = []

    def route(self, method: str, path: str):
        """装饰器：登记一条路由。路径里的 {id} 会变成正则的命名分组。"""
        pattern = re.compile("^" + re.sub(r"\{(\w+)\}", r"(?P<\1>[^/]+)", path) + "$")

        def add(fn):
            self.routes.append((method, pattern, fn))
            return fn
        return add

    def handle(self, req: Request) -> Response:
        """找到处理函数并调用。任何错误都变成响应，不会让服务器崩掉。"""
        allowed = []
        try:
            for method, pattern, fn in self.routes:
                if m := pattern.match(req.path):
                    if method == req.method:
                        out = fn(req, **m.groupdict())
                        return out if isinstance(out, Response) else Response(out)
                    allowed.append(method)
            if allowed:                                    # 路径对、方法不对是 405，不是 404
                return Response({"error": f"只支持 {'、'.join(allowed)}"}, 405)
            return Response({"error": "没有这个地址"}, 404)
        except BadRequest as e:
            return Response({"error": str(e)}, 400)
        except Exception:
            traceback.print_exc()                          # 细节只写进日志，不返回给用户
            return Response({"error": "服务器内部错误"}, 500)

    def _serve(self, sock: socket.socket) -> None:
        """一个连接可以连续处理多个请求，这就是长连接。"""
        with sock:
            conn = Connection(sock)
            try:
                while (req := conn.read_request()) is not None:
                    keep = req.headers.get("connection", "keep-alive").lower() != "close"
                    conn.send(self.handle(req).encode(keep))
                    if not keep:
                        return
            except TooLarge as e:
                conn.send(Response({"error": str(e)}, 413).encode(False))
            except BadRequest as e:
                conn.send(Response({"error": str(e)}, 400).encode(False))
            except (TimeoutError, ConnectionError):
                pass                                       # 对方超时或断开，结束这个连接即可

    def listen(self, host: str = "127.0.0.1", port: int = 8080) -> socket.socket:
        """socket、bind、listen 三步。拆成单独的函数，测试时可以用 0 号端口让系统随便分配。"""
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)   # 重启时不必等 TIME_WAIT 结束
        s.bind((host, port))
        s.listen(128)                                      # 还没来得及 accept 的连接最多排 128 个
        return s

    def run(self, server: socket.socket) -> None:
        """每来一个连接开一个线程。简单，但连接上万时会撑不住，那时要换成异步模型。"""
        with server:
            while True:
                try:
                    sock, _ = server.accept()              # 三次握手完成后，accept 才返回
                except OSError:
                    return                                 # 监听的 socket 被关闭，正常退出
                threading.Thread(target=self._serve, args=(sock,), daemon=True).start()
````

## main.py

示例应用，写法和常见框架一样

````
"""示例应用。运行 python main.py，再打开 http://127.0.0.1:8080/ ，或者用 curl -v 看完整报文。"""
from minihttp import App, Request, Response

app = App()
notes: dict[int, str] = {}

 
@app.route("GET", "/")
def index(req: Request):
    return Response("<h1>minihttp</h1><p>试试 POST /notes</p>", type="text/html; charset=utf-8")

 
@app.route("GET", "/notes")
def listing(req: Request):
    word = req.query.get("q", "")
    return [{"id": i, "text": t} for i, t in notes.items() if word in t]

 
@app.route("POST", "/notes")
def create(req: Request):
    text = str(req.json().get("text", "")).strip()
    if not text:
        return Response({"error": "text 不能为空"}, 400)
    nid = max(notes, default=0) + 1
    notes[nid] = text
    return Response({"id": nid, "text": text}, 201)

 
@app.route("GET", "/notes/{nid}")
def detail(req: Request, nid: str):
    note = notes.get(int(nid)) if nid.isdigit() else None
    return {"id": int(nid), "text": note} if note else Response({"error": "没有这条笔记"}, 404)

 
if __name__ == "__main__":
    server = app.listen(port=8080)
    print("http://127.0.0.1:8080/")
    app.run(server)
````

## subnet.py

子网划分和最长前缀匹配

````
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
````

## test_net.py

直接发原始字节的测试

````
import http.client
import json
import socket
import threading

import pytest

import main
import subnet

 
@pytest.fixture
def addr():
    main.notes.clear()
    server = main.app.listen(port=0)                       # 0 表示让系统挑一个空闲端口
    threading.Thread(target=main.app.run, args=(server,), daemon=True).start()
    yield server.getsockname()
    server.close()

 
def raw(addr, *chunks: bytes) -> bytes:
    """直接发原始字节，用来测试框架通常替你挡住的情况。"""
    with socket.create_connection(addr, timeout=3) as s:
        for c in chunks:
            s.sendall(c)
        s.shutdown(socket.SHUT_WR)                         # 半关闭：告诉对方我发完了，但还能继续收
        out = b""
        while data := s.recv(4096):
            out += data
        return out

 
def test_create_then_read_on_one_connection(addr):
    c = http.client.HTTPConnection(*addr, timeout=3)
    c.request("POST", "/notes", json.dumps({"text": "你好"}))
    r = c.getresponse()
    assert r.status == 201 and json.loads(r.read())["text"] == "你好"
    c.request("GET", "/notes?q=%E4%BD%A0")                 # 同一个连接发第二个请求
    assert json.loads(c.getresponse().read()) == [{"id": 1, "text": "你好"}]

 
def test_request_split_across_packets(addr):
    """一个请求分成三次到达，也必须能拼起来。"""
    out = raw(addr, b"GET /no", b"tes HTTP/1.1\r\nHo", b"st: x\r\n\r\n")
    assert out.startswith(b"HTTP/1.1 200 OK") and out.endswith(b"[]")

 
def test_two_requests_in_one_packet(addr):
    """两个请求一次到达，要能切开，各自得到响应。"""
    one = b"GET /notes HTTP/1.1\r\nHost: x\r\n\r\n"
    assert raw(addr, one + one).count(b"HTTP/1.1 200 OK") == 2

 
@pytest.mark.parametrize("data, status", [
    (b"HELLO\r\n\r\n", b"400"), (b"GET /nope HTTP/1.1\r\n\r\n", b"404"), (b"DELETE /notes HTTP/1.1\r\n\r\n", b"405"),
    (b"POST /notes HTTP/1.1\r\nContent-Length: 3\r\n\r\n{x}", b"400"),
    (b"POST /notes HTTP/1.1\r\nContent-Length: 99999999\r\n\r\n", b"413"),
    (b"POST /notes HTTP/1.1\r\nContent-Length: 50\r\n\r\nshort", b"400"),
])
def test_errors(addr, data, status):
    assert raw(addr, data).split(b" ")[1] == status

 
def test_subnet():
    d = subnet.describe("192.168.10.75/26")
    assert d == {"掩码": "255.255.255.192", "网络地址": "192.168.10.64", "广播地址": "192.168.10.127", "可用主机数": 62}

 
def test_longest_prefix_wins():
    table = [("0.0.0.0/0", "默认"), ("10.0.0.0/8", "A"), ("10.1.0.0/16", "B"), ("10.1.2.0/24", "C")]
    assert [subnet.longest_match(ip, table) for ip in ("10.1.2.3", "10.1.9.9", "10.9.9.9", "8.8.8.8")] == ["C", "B", "A", "默认"]
````
