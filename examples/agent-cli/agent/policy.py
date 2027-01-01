"""策略：哪些操作要确认，什么时候必须停。全部写在代码里，不靠提示词。"""
import fnmatch
from collections.abc import Callable
from dataclasses import dataclass, field
 
 
@dataclass
class Policy:
    confirm: Callable[[str, dict], bool] = lambda name, args: False   # 默认拒绝，忘了配置也不会出事
    protected: tuple[str, ...] = ("test_*", "*/test_*", "tests/*", "AGENTS.md")
    max_steps: int = 25
    max_tokens: int = 200_000
    max_repeat: int = 3
    _seen: dict[str, int] = field(default_factory=dict)
 
    def check(self, name: str, args: dict, writes: bool) -> str | None:
        """返回拒绝的理由；允许则返回 None。"""
        key = f"{name}{sorted(args.items())}"
        self._seen[key] = self._seen.get(key, 0) + 1
        if writes and any(fnmatch.fnmatch(str(args.get("path", "")), g) for g in self.protected):
            return "这个文件受保护，不允许修改。请修改被测代码"
        if self._seen[key] > self.max_repeat:              # 反复做同一件事，说明陷入了循环
            return "同样的操作已经重复多次，请换一种思路"
        if writes and not self.confirm(name, args):
            return "用户没有同意这次修改"
        return None
