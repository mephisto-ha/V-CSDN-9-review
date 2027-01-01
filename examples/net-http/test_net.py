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
