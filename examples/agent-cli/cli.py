"""命令行入口。用法：python cli.py 项目目录 "测试失败了，请修复" """
import sys
 
from agent.llm import OpenAICompatible
from agent.loop import solve
from agent.policy import Policy
from agent.tools import Workspace
 
 
def ask(name: str, args: dict) -> bool:
    """给人看的是实际要改的内容，不是模型写的摘要。"""
    print(f"\n准备修改 {args.get('path')}\n--- 原来\n{args.get('old')}\n+++ 改成\n{args.get('new')}")
    return input("同意吗？[y/N] ").strip().lower() == "y"
 
 
if __name__ == "__main__":
    root, task = sys.argv[1], sys.argv[2]
    r = solve(task, OpenAICompatible(), Workspace(root), Policy(confirm=ask))
    print(f"\n{r.answer}\n\n测试{'通过' if r.ok else '没有通过'}，共 {r.steps} 步，用量 {r.tokens}")
    sys.exit(0 if r.ok else 1)
