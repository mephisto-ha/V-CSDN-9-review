"""工具：智能体能做的全部事情都登记在这里。没登记的，它做不了。"""
import inspect
import pathlib
import subprocess
import sys
from collections.abc import Callable
from dataclasses import dataclass
 
MAX_OUT = 6000
 
 
@dataclass
class Tool:
    fn: Callable
    writes: bool                                           # 是否会改变外部状态，决定要不要人工确认
 
    def spec(self) -> dict:
        """从函数签名和文档字符串自动生成说明，代码和说明就不会对不上。"""
        params = inspect.signature(self.fn).parameters
        return {"type": "function", "function": {
            "name": self.fn.__name__, "description": inspect.getdoc(self.fn),
            "parameters": {"type": "object", "properties": {p: {"type": "string"} for p in params},
                           "required": [n for n, p in params.items() if p.default is p.empty]}}}
 
 
class Workspace:
    """限定在一个目录里的一组工具。"""
 
    def __init__(self, root: str | pathlib.Path):
        self.root = pathlib.Path(root).resolve()
        self.tools = {t.fn.__name__: t for t in (
            Tool(self.list_files, False), Tool(self.read_file, False), Tool(self.replace_in_file, True), Tool(self.run_tests, False))}
 
    def _safe(self, path: str) -> pathlib.Path:
        """先解析成真实路径再检查，这样 ../ 和符号链接都绕不过去。"""
        p = (self.root / path).resolve()
        if not p.is_relative_to(self.root):
            raise PermissionError("不能访问工作目录以外的文件")
        if any(part.startswith(".env") or part == ".git" for part in p.relative_to(self.root).parts):
            raise PermissionError("这个文件不对智能体开放")
        return p
 
    def list_files(self) -> str:
        """列出工作目录里的全部文件。"""
        return "\n".join(sorted(str(p.relative_to(self.root)) for p in self.root.rglob("*")
                                if p.is_file() and not any(x.startswith((".", "__")) for x in p.relative_to(self.root).parts)))
 
    def read_file(self, path: str) -> str:
        """读取一个文件，返回带行号的内容。"""
        return "\n".join(f"{i}\t{line}" for i, line in enumerate(self._safe(path).read_text(encoding="utf-8").splitlines(), 1))
 
    def replace_in_file(self, path: str, old: str, new: str) -> str:
        """把文件里的 old 换成 new。old 必须原样出现且只出现一次，不含行号。"""
        p = self._safe(path)
        text = p.read_text(encoding="utf-8")
        if (n := text.count(old)) != 1:                    # 出现多次就拒绝，避免改错地方
            raise ValueError(f"old 在文件里出现了 {n} 次，必须正好 1 次")
        p.write_text(text.replace(old, new), encoding="utf-8")
        return f"已修改 {path}"
 
    def run_tests(self) -> str:
        """运行全部测试，第一行是退出码，0 表示通过。"""
        r = subprocess.run([sys.executable, "-m", "pytest", "-q", "-p", "no:cacheprovider"], cwd=self.root,
                           capture_output=True, text=True, timeout=120)
        return f"退出码 {r.returncode}\n{r.stdout}{r.stderr}"
 
    def call(self, name: str, args: dict) -> str:
        """执行工具。出错也返回文字，让模型看到原因后自己换个做法。"""
        tool = self.tools.get(name)
        if tool is None:
            return f"错误：没有名为 {name} 的工具，可用的有 {'、'.join(self.tools)}"
        try:
            out = str(tool.fn(**args))
        except Exception as e:
            out = f"错误：{type(e).__name__}: {e}"
        return out if len(out) <= MAX_OUT else out[:MAX_OUT] + f"\n（已截断，原文共 {len(out)} 个字符）"
