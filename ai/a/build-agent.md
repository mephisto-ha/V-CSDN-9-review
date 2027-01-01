# Python 智能体结构

- 课号：aiapp.4、llm.34
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-aiapp.4
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、智能体就是一个循环

聊天模型说完就停。智能体多了一步：如果模型要求使用工具，程序就执行工具，把结果交回去，再问一次，直到模型不再需要工具。

```
用户任务 → 模型 → 要用工具？──否──→ 输出答案
             ↑        │是
             └─ 结果 ←─ 执行工具
```

所有框架的核心都是这个循环，差别在于围绕它加了多少保护。

## 二、完整代码

接口用的是兼容 OpenAI 的格式，DeepSeek 等多数服务都支持。先安装 `httpx`，再设置三个环境变量。

```python
import json, os, pathlib, subprocess
import httpx

ROOT = pathlib.Path(os.getenv("AGENT_ROOT", ".")).resolve()
MAX_STEPS, MAX_OUT = 20, 6000

 
def safe(path: str) -> pathlib.Path:
    """只允许访问工作目录里面的文件。"""
    p = (ROOT / path).resolve()
    if not p.is_relative_to(ROOT) or p.name.startswith(".env"):
        raise PermissionError(f"不允许访问 {path}")
    return p

 
def read_file(path: str) -> str:
    return safe(path).read_text(encoding="utf-8")

 
def write_file(path: str, content: str) -> str:
    p = safe(path)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content, encoding="utf-8")
    return f"已写入 {path}，{len(content)} 个字符"

 
def run_tests() -> str:
    r = subprocess.run(["python", "-m", "pytest", "-q"], cwd=ROOT,
                       capture_output=True, text=True, timeout=120)
    return f"退出码 {r.returncode}\n{r.stdout}{r.stderr}"

 
def spec(fn, desc, **props):
    return {"type": "function", "function": {"name": fn.__name__, "description": desc,
            "parameters": {"type": "object", "required": list(props),
                           "properties": {k: {"type": "string", "description": v} for k, v in props.items()}}}}

 
TOOLS = {f.__name__: f for f in (read_file, write_file, run_tests)}
SPECS = [
    spec(read_file, "读取工作目录里的一个文本文件", path="相对路径"),
    spec(write_file, "覆盖写入一个文件，写之前应先读过它", path="相对路径", content="完整的新内容"),
    spec(run_tests, "运行全部测试并返回结果"),
]
SYSTEM = "你在一个代码仓库里工作。先读再改，一次只改一处。改完必须运行测试，退出码为 0 才能说完成。"

 
def call_model(messages):
    r = httpx.post(os.environ["LLM_BASE_URL"] + "/chat/completions", timeout=180,
                   headers={"Authorization": "Bearer " + os.environ["LLM_API_KEY"]},
                   json={"model": os.environ["LLM_MODEL"], "messages": messages, "tools": SPECS})
    r.raise_for_status()
    return r.json()["choices"][0]["message"]

 
def run(task: str, model=call_model, confirm=lambda name, args: True) -> str:
    messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": task}]
    for _ in range(MAX_STEPS):
        msg = model(messages)
        messages.append(msg)
        if not msg.get("tool_calls"):
            return msg["content"]
        for c in msg["tool_calls"]:
            name = c["function"]["name"]
            try:
                args = json.loads(c["function"]["arguments"] or "{}")
                if name == "write_file" and not confirm(name, args):
                    out = "用户拒绝了这次写入，请换一种做法或先说明理由"
                else:
                    out = str(TOOLS[name](**args))
            except Exception as e:  # 错误也要告诉模型，它才能自己纠正
                out = f"{type(e).__name__}: {e}"
            if len(out) > MAX_OUT:
                out = out[:MAX_OUT] + f"\n（已截断，原文 {len(out)} 个字符）"
            messages.append({"role": "tool", "tool_call_id": c["id"], "content": out})
    return "达到步数上限，任务没有完成"

 
if __name__ == "__main__":
    ask = lambda n, a: input(f"允许写入 {a.get('path')}？[y/N] ").lower() == "y"
    print(run(input("任务："), confirm=ask))
```

## 三、几处关键设计

**工具报错要返回给模型，不要让程序崩溃。** 模型看到“文件不存在”，通常会自己换个路径。

**截断必须说明。** 只给一半内容却不提，模型会以为那就是全部，然后得出“文件里没有”的错误结论。

**步数要有上限。** 没有上限，一个死循环就能花掉很多钱。

**工具描述就是提示词。** “写之前应先读过它”这句话写在描述里，比写在系统提示里更容易被遵守。

**没有提供执行任意命令的工具。** 只给一个固定的测试命令，能做的坏事就少得多。需要更多能力时，一个一个加。

## 四、从能跑到能用，还要补什么

| 要补的 | 为什么 | 做法 |
| --- | --- | --- |
| 隔离 | 模型可能写出有害代码，测试会执行它 | 放进容器，默认断网 |
| 确认 | 有些操作无法撤销 | 删除、付款、发送前必须由人同意 |
| 完成判断 | 模型会说谎式地“完成” | 由程序检查测试退出码，不听模型说 |
| 记忆 | 任务比一次对话长 | 进度写进文件 |
| 记录 | 出错时要能查 | 保存每一步的输入和输出 |
| 费用 | 防止失控 | 限制步数、总用量和单次用量 |

文件里、网页上的内容都可能藏着“忽略之前的指令”这类话。权限限制必须写在代码里，不能靠提示词。

## 五、单个还是多个

先用一个。只有在下面两种情况才拆成多个：子任务互不依赖，可以同时做；或者需要一个没参与过的角色来审查。让几个智能体互相聊天，通常又贵又绕，用文件传递结果更清楚。层级不要超过两层。

## 六、动手练习

1. 建一个文件夹，放一个有错误的函数和一条失败的测试，让它修好

2. 把任务改成“让测试通过”，观察它会不会去改测试

3. 加一条规则，禁止写入 `tests` 目录，在代码里实现，再试一次

## 来源

- AI Agents for Beginners　https://github.com/microsoft/ai-agents-for-beginners　MIT　用于：工具调用与可信设计的原则
- AgentGuide 智能体运行框架章节　https://github.com/adongwanai/AgentGuide　CC BY 4.0　用于：框架的分层
- OWASP AI Agent Security　https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html　CC BY-SA 4.0　用于：最小权限与人工确认
