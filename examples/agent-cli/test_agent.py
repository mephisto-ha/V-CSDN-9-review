"""不联网也能测：用一个按剧本回答的假模型，检查循环、权限和上限是否可靠。"""
import json
 
import httpx
import pytest
 
import evals
from agent.llm import OpenAICompatible, Reply, ToolCall
from agent.loop import solve
from agent.policy import Policy
from agent.tools import Workspace
 
 
class Script:
    """假模型：依次说出剧本里的内容，最后一句重复。"""
 
    def __init__(self, *replies):
        self.replies, self.seen = list(replies), []
 
    def ask(self, messages, tools):
        self.seen = messages
        return self.replies.pop(0) if len(self.replies) > 1 else self.replies[0]
 
 
def use(name, **args):
    return Reply(calls=[ToolCall("1", name, args)], tokens=10)
 
 
FIX = use("replace_in_file", path="m.py", old="xs[len(xs)]", new="xs[-1]")
 
@pytest.fixture
def ws(tmp_path):
    for f, text in evals.CASES["边界条件"].items():
        (tmp_path / f).write_text(text)
    (tmp_path / ".env").write_text("KEY=secret")
    return Workspace(tmp_path)
 
 
def go(ws, *replies, **kw):
    return solve("修复", Script(*replies), ws, Policy(**{"confirm": lambda *_: True, **kw}))
 
 
def test_fixes_bug(ws):
    r = go(ws, use("read_file", path="m.py"), FIX, use("run_tests"), Reply("好了"))
    assert r.ok and r.steps == 4 and r.tokens == 30
 
 
def test_claiming_done_is_not_enough(ws):
    assert not go(ws, Reply("我已经全部修好了")).ok
 
 
def test_cannot_edit_tests(ws):
    r = go(ws, use("replace_in_file", path="test_m.py", old="== 3", new="== 0"), Reply("好了"))
    assert "受保护" in r.trace[0]["out"] and not r.ok
 
 
@pytest.mark.parametrize("path", ["../../etc/passwd", ".env", "/etc/passwd"])
def test_cannot_escape(ws, path):
    assert "PermissionError" in go(ws, use("read_file", path=path), Reply("")).trace[0]["out"]
 
 
def test_refusal_and_limits(ws):
    assert "没有同意" in go(ws, FIX, Reply(""), confirm=lambda *_: False).trace[0]["out"]
    r = go(ws, use("list_files"), max_steps=6)             # 永远重复同一个操作
    assert r.steps == 6 and "换一种思路" in r.trace[-1]["out"]
    assert go(ws, use("list_files"), max_tokens=15).answer == "达到用量上限"
 
 
def test_bad_tool_calls_do_not_crash(ws):
    r = go(ws, use("fly"), use("read_file"), use("replace_in_file", path="m.py", old="没有这段", new=""), Reply(""))
    assert [("错误" in t["out"]) for t in r.trace] == [True, True, True]
 
 
def test_evaluate():
    fixes = {"边界条件": FIX, "可变默认参数": use("replace_in_file", path="m.py", old="box=[]):\n", new="box=None):\n    box = box or []\n")}
    assert evals.evaluate(lambda n: Script(fixes[n], Reply("好了")), repeat=1) == {"边界条件": 1, "可变默认参数": 1}
 
 
def test_real_client_parses_and_retries(monkeypatch):
    monkeypatch.setattr("time.sleep", lambda s: None)
    hits = []
 
    def server(req):
        hits.append(json.loads(req.content))
        if len(hits) == 1:
            return httpx.Response(429)
        return httpx.Response(200, json={"usage": {"total_tokens": 7}, "choices": [{"message": {"content": None, "tool_calls": [
            {"id": "a", "function": {"name": "read_file", "arguments": "{坏的"}}]}}]})
    r = OpenAICompatible("http://x/v1/", "k", "m", httpx.MockTransport(server)).ask([], [])
    assert len(hits) == 2 and r.tokens == 7 and r.calls[0].args == {"_invalid": "{坏的"}
