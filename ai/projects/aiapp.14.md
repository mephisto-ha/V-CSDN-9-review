# AgentScope 消息共享与多智能体协作

共享消息后，下一个发言者由谁决定？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-aiapp.14)

## 查阅顺序

- **消息组**　会话实现 · L48 — <code>async with MsgHub(</code>
- **发言顺序**　会话实现 · L58 — <code>await sequential_pipeline([alice, bob, charlie])</code>
- **广播**　会话实现 · L67 — <code>await hub.broadcast(</code>
- **裁判输出**　辩论实现 · L68 — <code>class JudgeModel(BaseModel):</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 会话机制 · [conversational_agents/multiagent_conversation/README.md](https://github.com/agentscope-ai/agentscope-samples/blob/ae0a749d7329978f04cdba946145d643aef441d4/conversational_agents/multiagent_conversation/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/1cfe76165d.json) · [agentscope-ai/agentscope-samples](https://github.com/agentscope-ai/agentscope-samples/tree/ae0a749d7329978f04cdba946145d643aef441d4) ae0a749d73 · Apache-2.0
- 会话实现 · [conversational_agents/multiagent_conversation/main.py](https://github.com/agentscope-ai/agentscope-samples/blob/ae0a749d7329978f04cdba946145d643aef441d4/conversational_agents/multiagent_conversation/main.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/c3b96c022d.json) · [agentscope-ai/agentscope-samples](https://github.com/agentscope-ai/agentscope-samples/tree/ae0a749d7329978f04cdba946145d643aef441d4) ae0a749d73 · Apache-2.0
- 辩论机制 · [conversational_agents/multiagent_debate/README.md](https://github.com/agentscope-ai/agentscope-samples/blob/ae0a749d7329978f04cdba946145d643aef441d4/conversational_agents/multiagent_debate/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/8d9a282f5a.json) · [agentscope-ai/agentscope-samples](https://github.com/agentscope-ai/agentscope-samples/tree/ae0a749d7329978f04cdba946145d643aef441d4) ae0a749d73 · Apache-2.0
- 辩论实现 · [conversational_agents/multiagent_debate/main.py](https://github.com/agentscope-ai/agentscope-samples/blob/ae0a749d7329978f04cdba946145d643aef441d4/conversational_agents/multiagent_debate/main.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/f08819dfa4.json) · [agentscope-ai/agentscope-samples](https://github.com/agentscope-ai/agentscope-samples/tree/ae0a749d7329978f04cdba946145d643aef441d4) ae0a749d73 · Apache-2.0
