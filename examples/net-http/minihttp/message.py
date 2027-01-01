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
