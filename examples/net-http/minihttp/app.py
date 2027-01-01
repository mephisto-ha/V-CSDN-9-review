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
