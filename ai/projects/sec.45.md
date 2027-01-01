# DeepSeek Harness 的用户审批

DSH 如何记录一次授权决定？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-sec.45)

## 查阅顺序

- **策略**　审批机制 · 设置策略
- **请求事件**　类型定义 · L63 — <code>export interface ApprovalRequestEvent {</code>
- **结果类型**　类型定义 · L32 — <code>export type ApprovalOutcome = 'allowed-once' | 'rejected' | 'cancelled' | 'unavailable'</code>
- **拒绝用例**　审批测试 · L161 — <code>ctx.on('approval/request', () =&gt; Promise.resolve&lt;ApprovalOutcome&gt;('rejected'))</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 审批机制 · [packages/interaction/user-approval/README.zh.md](https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/interaction/user-approval/README.zh.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/a837ce1b04.json) · [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness/tree/c66d0951286d8351e85186dc50d660ae2703ba4c) c66d095128 · MIT
- 类型定义 · [packages/interaction/user-approval/src/types.ts](https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/interaction/user-approval/src/types.ts#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/71f3ea122f.json) · [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness/tree/c66d0951286d8351e85186dc50d660ae2703ba4c) c66d095128 · MIT
- 审批测试 · [packages/interaction/user-approval/tests/approval.spec.ts](https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/interaction/user-approval/tests/approval.spec.ts#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/fb48bfb787.json) · [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness/tree/c66d0951286d8351e85186dc50d660ae2703ba4c) c66d095128 · MIT
- 项目安全 · [_articles/zh-hans/security-best-practices-for-your-project.md](https://github.com/github/opensource.guide/blob/89d10cba4fac10de4713583183bda724f4ea2ce6/_articles/zh-hans/security-best-practices-for-your-project.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/e209a22117.json) · [github/opensource.guide](https://github.com/github/opensource.guide/tree/89d10cba4fac10de4713583183bda724f4ea2ce6) 89d10cba4f · CC BY 4.0
