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
