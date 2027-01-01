# Docker 部署与回滚

- 课号：linux.28、pyweb.18
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-linux.28
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、Docker 解决什么问题

“在我电脑上能跑”的原因通常是环境不同。镜像把程序和它需要的环境打包在一起，在哪里运行都一样。

| 名词 | 是什么 |
| --- | --- |
| 镜像 | 打包好的模板，不会变 |
| 容器 | 镜像运行起来的样子，删了就没 |
| 数据卷 | 存放要长期保留的数据 |

容器随时可能被删掉重建，所以数据库文件和用户上传的内容必须放在数据卷或外部存储里。

## 二、写一个合格的 Dockerfile

```dockerfile
# 第一阶段：装依赖
FROM python:3.13-slim AS build
WORKDIR /app
RUN python -m venv /venv
COPY requirements.txt .
RUN /venv/bin/pip install --no-cache-dir -r requirements.txt

# 第二阶段：只带运行需要的东西
FROM python:3.13-slim
WORKDIR /app
COPY --from=build /venv /venv
COPY app ./app
RUN useradd --system --no-create-home web
USER web
ENV PATH=/venv/bin:$PATH PYTHONUNBUFFERED=1
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

四个要点：

- **先复制依赖清单，再复制代码**。代码天天变，依赖不常变，这样重新构建时依赖那步可以直接用缓存

- **分两个阶段**。编译工具留在第一阶段，最后的镜像更小，漏洞也更少

- **不用管理员身份运行**

- **密钥不写进镜像**。镜像的每一层都能被看到，删掉也还在

配上 `.dockerignore`，避免把不该有的东西打包进去：

```
.git
.env
node_modules
__pycache__
*.db
```

## 三、用 Compose 启动整套服务

```yaml
services:
  db:
    image: postgres:18
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD:?请在 .env 里设置}
    volumes: [dbdata:/var/lib/postgresql]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 10
  api:
    build: .
    environment:
      DATABASE_URL: postgresql://postgres:${DB_PASSWORD}@db:5432/postgres
    depends_on:
      db: { condition: service_healthy }
    ports: ["8000:8000"]
volumes:
  dbdata:
```

- 服务之间用名字互相访问，这里数据库地址是 `db`，不是 `localhost`

- `depends_on` 要配合健康检查，否则数据库还没准备好，程序就启动了

- 数据库不对外开放端口，只有同一个网络里的服务能连

## 四、自动测试和上线

```yaml
# .github/workflows/ci.yml
name: ci
on:
  pull_request:
  push: { branches: [main] }
permissions: { contents: read }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.13", cache: pip }
      - run: pip install -r requirements.txt
      - run: pytest -q
      - run: docker build -t app:${{ github.sha }} .
```

镜像用提交编号做标签，不要只用 `latest`。这样出问题时，能准确地说出退回哪一个。写之前请到各个 action 的主页确认当前版本，更严格的做法是固定到具体的提交编号。

## 五、上线前检查

| 检查 | 没做会怎样 |
| --- | --- |
| 健康检查接口 | 程序卡死了，流量还在往里送 |
| 数据库备份并恢复过一次 | 出事时才发现备份是坏的 |
| 收到停止信号后处理完手上的请求 | 每次上线都有用户看到报错 |
| 表结构改动兼容旧代码 | 没法退回 |
| 日志输出到标准输出 | 容器一删日志就没了 |

## 六、退回上一版

先退回，再查原因。线上出错时不要现场调试。

能退回的关键在数据库：新版本加的列，旧版本不认识没关系；新版本删了旧版本要用的列，就退不回去了。所以删除操作要推迟到下一次上线。

## 七、线上不正常，本地正常，怎么查

1. 环境变量齐不齐，名字有没有写错

2. 程序监听的是不是 `0.0.0.0`，写成 `127.0.0.1` 外面访问不到

3. 文件名大小写，Linux 区分，Windows 和 macOS 默认不区分

4. 依赖有没有锁定版本

5. 进到容器里看：`docker compose logs -f api`，`docker compose exec api sh`

## 来源

- Docker 官方文档（构建最佳实践）　https://docs.docker.com/build/building/best-practices/　Apache-2.0　用于：多阶段构建、缓存顺序
- Full Stack FastAPI Template　https://github.com/fastapi/full-stack-fastapi-template　MIT　用于：服务的组成方式
