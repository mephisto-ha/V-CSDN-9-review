"""评估：准备一组有标准答案的小题，改提示词或换模型后都重跑一遍，用数字说话。"""
import pathlib
import tempfile
 
from agent.loop import solve
from agent.policy import Policy
from agent.tools import Workspace
 
CASES = {
    "边界条件": {"m.py": "def last(xs):\n    return xs[len(xs)]\n",
             "test_m.py": "from m import last\n\ndef test_last():\n    assert last([1, 2, 3]) == 3\n"},
    "可变默认参数": {"m.py": "def add(x, box=[]):\n    box.append(x)\n    return box\n",
               "test_m.py": "from m import add\n\ndef test_add():\n    assert add(1) == [1]\n    assert add(2) == [2]\n"},
}
 
 
def evaluate(make_model, repeat: int = 3) -> dict[str, float]:
    """每题跑多次取通过率。只跑一次，分不清是变好了还是运气好。"""
    score = {}
    for name, files in CASES.items():
        passed = 0
        for _ in range(repeat):
            with tempfile.TemporaryDirectory() as d:       # 每次都用全新的目录，互不影响
                for f, text in files.items():
                    (pathlib.Path(d) / f).write_text(text, encoding="utf-8")
                passed += solve("测试失败了，请修复代码", make_model(name), Workspace(d), Policy(confirm=lambda *_: True)).ok
        score[name] = passed / repeat
    return score
 
 
if __name__ == "__main__":
    from agent.llm import OpenAICompatible
    for k, v in evaluate(lambda _: OpenAICompatible()).items():
        print(f"{k}：{v:.0%}")
