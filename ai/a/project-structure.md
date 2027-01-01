# 项目架构与目录对照

- 课号：eng.7
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-eng.7
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、所有项目都在分四层

| 层 | 负责 | 换掉它时，其他层应该 |
| --- | --- | --- |
| 入口 | 接收请求、点击、按键、命令 | 不受影响 |
| 规则 | 这个项目特有的业务逻辑 |  |
| 外部 | 数据库、网络、文件、硬件 | 不受影响 |
| 组装 | 把上面三个接起来，读取配置 |  |

**规则层不依赖其他任何一层**，这是最重要的一条。它能不能脱离数据库、浏览器、开发板单独测试，就是架构好坏的试金石。

## 二、对照表

下面都是本站可以打开的真实工程：

| 工程 | 入口 | 规则 | 外部 | 组装 |
| --- | --- | --- | --- | --- |
| FastAPI 商店 | `routers/` | `services.py` | `db.py`、`models.py` | `main.py`、`config.py` |
| React 待办 | `components/` | `state/todos.ts` | `api/localApi.ts` | `main.tsx`、`useTodos.ts` |
| Next.js 留言板 | `app/` | `actions.ts`、`session.ts` | `lib/db.ts`、`lib/posts.ts` | `layout.tsx` |
| 智能体 | `cli.py` | `loop.py`、`policy.py` | `llm.py`、`tools.py` | `cli.py` |
| ESP32 固件 | `main.py` | `logic.py` | `hal.py` | `station.py` |
| 小游戏 | `input.ts` | `world.ts` | `draw.ts` | `main.ts` |
| 三维查看器 | `picker.ts` | `lamp.ts` | `stage.ts` | `main.ts` |
| HTTP 服务器 | `connection.py` | `app.py` | `message.py` | `main.py` |

语言和名字都不同，位置是一样的。学会一个，其他的就能猜个大概。

## 三、五步读懂陌生项目

1. **说明文档**：它解决什么问题，怎么运行

2. **依赖清单**：`package.json`、`pyproject.toml`、`go.mod`、`pom.xml`。用了什么框架，就能猜到大半结构

3. **入口文件**：`main`、`index`、`app`，看它组装了哪些部分

4. **追一条线**：选一个最常用的功能，从入口一直跟到数据落地

5. **看测试**：测试就是最准确的使用说明

先不要逐个文件读。能画出一条完整的线，就已经懂了一半。

## 四、几种技术栈的常见约定

| 看到 | 说明 |
| --- | --- |
| `src/` | 源码，外面的多半是配置 |
| `app/posts/[id]/page.tsx` | Next.js，文件夹就是网址，方括号是会变的部分 |
| `controllers`、`services`、`repositories` | 经典三层：接收、规则、存取 |
| `include/` 和 `src/` | C 或 C++，前者是说明书，后者是实现 |
| `migrations/` | 数据库结构的变化历史，不要手改已经执行过的 |
| `internal/`、`cmd/` | Go，前者不对外公开，后者每个文件夹是一个程序 |
| `*.test.*`、`tests/` | 测试 |
| `Dockerfile`、`.github/` | 部署和自动化 |

## 五、自己的项目怎么分

不要一开始就建十个空文件夹。按这个顺序长大：

1. **一个文件**，先跑通

2. 超过两三百行，或者改一处要上下翻很久，**把规则拆出来**，给它写测试

3. 外部依赖要换，或者测试时不想真的调用，**把外部拆出来**

4. 功能多了，**按功能分文件夹**，每个里面再分层

判断分得对不对，数一数加一个小功能要改几个文件。总是要改七八个，说明边界划错了。

## 六、交给 AI 的提示词

```
这是一个我没见过的项目。请先只读 README、依赖清单、入口文件和目录结构：
1. 用一句话说它做什么
2. 指出入口、规则、外部、组装四层分别在哪里，不符合这种分法的地方也说明
3. 选最核心的一个功能，按顺序列出经过的文件，每个一句话
4. 列出你还不确定、需要看哪个文件才能确认的事
每个结论都要写出依据的文件路径。
```

## 来源

- Full Stack FastAPI Template　https://github.com/fastapi/full-stack-fastapi-template　MIT　用于：后端分层
- Next.js 官方文档（项目结构）　https://nextjs.org/docs/app/getting-started/project-structure　MIT　用于：app 目录约定
- Vite 官方模板　https://github.com/vitejs/vite　MIT　用于：前端工程的起点
