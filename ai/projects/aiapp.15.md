# 智能体的人工审批与测试用例

审批被拒绝或取消时，调用方收到的结果有什么区别？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-aiapp.15)

## 查阅顺序

- **用户看到的内容**　审批机制 · 模型与用户看到什么
- **结果枚举**　类型定义 · L32 — <code>export type ApprovalOutcome = 'allowed-once' | 'rejected' | 'cancelled' | 'unavailable'</code>
- **拒绝**　审批测试 · L161 — <code>ctx.on('approval/request', () =&gt; Promise.resolve&lt;ApprovalOutcome&gt;('rejected'))</code>
- **取消**　审批测试 · L274 — <code>it('settles cancelled immediately on an already-aborted signal without asking anyone', async () =&gt; {</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 审批机制 · [packages/interaction/user-approval/README.zh.md](https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/interaction/user-approval/README.zh.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/a837ce1b04.json) · [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness/tree/c66d0951286d8351e85186dc50d660ae2703ba4c) c66d095128 · MIT
- 类型定义 · [packages/interaction/user-approval/src/types.ts](https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/interaction/user-approval/src/types.ts#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/71f3ea122f.json) · [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness/tree/c66d0951286d8351e85186dc50d660ae2703ba4c) c66d095128 · MIT
- 审批测试 · [packages/interaction/user-approval/tests/approval.spec.ts](https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/interaction/user-approval/tests/approval.spec.ts#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/fb48bfb787.json) · [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness/tree/c66d0951286d8351e85186dc50d660ae2703ba4c) c66d095128 · MIT
