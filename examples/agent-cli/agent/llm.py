"""模型接口。只有这个文件知道用的是哪家服务，换模型只改这里。"""
import json
import os
import time
from dataclasses import dataclass, field
from typing import Protocol
 
import httpx
 
 
@dataclass
class ToolCall:
    id: str
    name: str
    args: dict
 
 
@dataclass
class Reply:
    text: str = ""
    calls: list[ToolCall] = field(default_factory=list)
    tokens: int = 0
 
 
class Model(Protocol):
    """协议类：只要有这个方法，就能当模型用。测试时换成假的，完全不用联网。"""
 
    def ask(self, messages: list[dict], tools: list[dict]) -> Reply: ...
 
 
class OpenAICompatible:
    """兼容 OpenAI 格式的服务，DeepSeek 等多数厂商都支持。"""
 
    def __init__(self, base: str | None = None, key: str | None = None, name: str | None = None, transport=None):
        self.name = name or os.environ["LLM_MODEL"]
        self.http = httpx.Client(base_url=base or os.environ["LLM_BASE_URL"], timeout=180, transport=transport,
                                 headers={"Authorization": "Bearer " + (key or os.environ["LLM_API_KEY"])})
 
    def ask(self, messages, tools) -> Reply:
        for attempt in range(4):
            r = self.http.post("chat/completions", json={"model": self.name, "messages": messages, "tools": tools})
            if r.status_code not in (429, 500, 502, 503):
                break
            time.sleep(min(2 ** attempt, 8) * 0.5)          # 限流或临时故障才重试，间隔逐次加倍
        r.raise_for_status()
        data = r.json()
        msg = data["choices"][0]["message"]
        calls = []
        for c in msg.get("tool_calls") or []:
            try:
                args = json.loads(c["function"]["arguments"] or "{}")
            except ValueError:
                args = {"_invalid": c["function"]["arguments"]}   # 模型偶尔会给出坏的 JSON，交给工具层报错
            calls.append(ToolCall(c["id"], c["function"]["name"], args))
        return Reply(msg.get("content") or "", calls, data.get("usage", {}).get("total_tokens", 0))
