# FastAPI 商店后端

- 课号：python.16、db.12、pyweb.13
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-python.16
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

路由、服务、数据三层分开的标准后端结构，含密码哈希、权限、事务、日志、容器和自动测试。

## 一、怎么运行

```bash
pip install -r requirements.txt
cp .env.example .env  # 填写 SHOP_SECRET
python -c "from app.db import *; from app import models; Base.metadata.create_all(engine)"
fastapi dev app/main.py
python -m pytest -q
```

验证情况：8 项测试通过。Dockerfile 和 CI 配置没有实际运行。

## 二、项目架构

依赖方向只能**从外往里**：

```
routers（HTTP）──> services（业务规则）──> models（数据表）
    │                    │
    └── schemas          └── errors
    └── deps ──> security, db ──> config
```

判断一段代码该放哪里，问一句：**换成命令行程序，它还需要吗？** 需要就放 `services`，不需要就放 `routers`。

跟踪一次下单：`shop.place` 收到请求 → `deps.current_user` 验证令牌 → `schemas.OrderIn` 检查格式 → `services.place_order` 扣库存、建订单 → `db.get_db` 提交事务 → `schemas.OrderOut` 决定返回哪些字段。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `app/main.py` | 组装应用，统一处理错误和日志 |
| `app/routers/auth.py` | 注册、登录接口 |
| `app/routers/shop.py` | 商品、订单接口 |
| `app/deps.py` | 数据库会话、当前用户、管理员 |
| `app/services.py` | 全部业务规则 |
| `app/models.py` | 数据库表 |
| `app/schemas.py` | 接口的输入输出格式 |
| `app/security.py` | 密码哈希和令牌 |
| `app/errors.py` | 业务错误类型 |
| `app/db.py` | 连接和事务 |
| `app/config.py` | 读取环境变量 |
| `app/__init__.py` | 空文件，标记这是一个包 |
| `app/routers/__init__.py` | 空文件，标记这是一个包 |
| `tests/conftest.py` | 测试的公共准备 |
| `tests/test_shop.py` | 用户能观察到的行为 |
| `requirements.txt` | 依赖 |
| `.env.example` | 环境变量样例 |
| `Dockerfile` | 两阶段构建镜像 |
| `.github/workflows/ci.yml` | 提交后自动测试 |

## 四、为什么这样分

- 服务层不出现 HTTP，所以定时任务和命令行也能调用同样的规则

- 事务在 `get_db` 里统一管理。业务代码中途抛错，前面扣掉的库存自动还回去

- 扣库存的判断写在 `update` 的条件里，数据库保证不会超卖

- 没有设置密钥就启动失败，不会带着默认密钥上线

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| ValidationError: secret Field required | 没有设置 SHOP_SECRET | .env 在不在启动目录，变量名有没有前缀 |
| no such table: users | 没有建表 | 运行说明里的建表命令 |
| 422 Unprocessable Entity | 请求格式不符合 schemas | 响应里 detail 的 loc 字段 |
| DetachedInstanceError | 会话关闭后才去读关联数据 | 关系是否设置了 selectin，或在会话内先读出来 |
| 测试单独跑能过、一起跑就失败 | 测试之间共用了数据 | 是否每条测试都用新的数据库 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 加上取消订单，注意库存要还回去，已发货的不能取消

2. 换成 PostgreSQL，用两个线程同时买最后一件，写测试证明不会超卖

3. 接入 Alembic 管理表结构变化

## 七、交给 AI 的提示词

```
我要加“取消订单”。先不要写代码，告诉我每一层各要改哪个文件、哪些测试会受影响、有哪些并发和权限问题。我确认后再按测试、服务、路由的顺序实现。
```

## app/main.py

组装应用，统一处理错误和日志

````
"""组装：创建应用、登记路由、统一处理错误和日志。"""
import logging
import time
import uuid

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text

from .db import SessionLocal
from .errors import ShopError
from .routers import auth, shop

log = logging.getLogger("shop")
app = FastAPI(title="小商店")
app.include_router(auth.router)
app.include_router(shop.router)

 
@app.exception_handler(ShopError)
def shop_error(_: Request, e: ShopError):
    """业务错误在这一处统一变成 HTTP 响应，各个接口里就不用反复写 try。"""
    return JSONResponse({"error": e.message}, e.status)

 
@app.middleware("http")
async def access_log(request: Request, call_next):
    """给每个请求一个编号，写进日志也返回给前端。用户报错时凭编号就能查到整个过程。"""
    rid, start = uuid.uuid4().hex[:12], time.perf_counter()
    try:
        response = await call_next(request)
    except Exception:
        log.exception("请求 %s 未处理的异常", rid)
        response = JSONResponse({"error": "服务器内部错误", "request_id": rid}, 500)
    response.headers["X-Request-ID"] = rid
    log.info("%s %s %s %s %.1fms", rid, request.method, request.url.path, response.status_code, (time.perf_counter() - start) * 1000)
    return response

 
@app.get("/health", tags=["运维"])
def health():
    with SessionLocal() as db:
        db.execute(text("select 1"))              # 真的查一次数据库，不要只返回 ok
    return {"ok": True}
````

## app/routers/auth.py

注册、登录接口

````
"""注册和登录。路由层很薄：收参数、调用服务、返回结果。"""
from fastapi import APIRouter

from .. import services
from ..deps import Db
from ..schemas import Credentials, Token

router = APIRouter(prefix="/auth", tags=["账号"])

 
@router.post("/register", status_code=201)
def register(data: Credentials, db: Db) -> dict[str, int]:
    return {"id": services.register(db, data).id}

 
@router.post("/login")
def login(data: Credentials, db: Db) -> Token:
    return Token(access_token=services.login(db, data))
````

## app/routers/shop.py

商品、订单接口

````
"""商品和订单。"""
from typing import Annotated

from fastapi import APIRouter, Query
from sqlalchemy import select

from .. import services
from ..deps import Admin, CurrentUser, Db
from ..models import Order, Product
from ..schemas import OrderIn, OrderOut, ProductIn, ProductOut

router = APIRouter(tags=["商店"])

 
@router.get("/products", response_model=list[ProductOut])
def products(db: Db, after: int = 0, limit: Annotated[int, Query(ge=1, le=100)] = 20):
    """用上一页最后的编号翻页。比 offset 快，而且翻页途中有新商品也不会重复或漏掉。"""
    return db.scalars(select(Product).where(Product.id > after).order_by(Product.id).limit(limit)).all()

 
@router.post("/products", response_model=ProductOut, status_code=201)
def add_product(data: ProductIn, db: Db, _: Admin):
    p = Product(**data.model_dump())
    db.add(p)
    db.flush()
    return p

 
@router.post("/orders", response_model=OrderOut, status_code=201)
def place(data: OrderIn, db: Db, user: CurrentUser):
    return services.place_order(db, user, data)

 
@router.get("/orders", response_model=list[OrderOut])
def mine(db: Db, user: CurrentUser):
    return db.scalars(select(Order).where(Order.user_id == user.id).order_by(Order.id.desc()).limit(50)).all()

 
@router.get("/orders/{order_id}", response_model=OrderOut)
def one(order_id: int, db: Db, user: CurrentUser):
    return services.get_order(db, user, order_id)
````

## app/deps.py

数据库会话、当前用户、管理员

````
"""各个接口共用的依赖：数据库会话、当前用户、管理员。"""
from typing import Annotated

from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from . import security
from .db import get_db
from .errors import Forbidden, Unauthorized
from .models import User

Db = Annotated[Session, Depends(get_db)]
_bearer = HTTPBearer(auto_error=False)

 
def current_user(db: Db, cred: Annotated[HTTPAuthorizationCredentials | None, Depends(_bearer)]) -> User:
    if cred is None:
        raise Unauthorized("请先登录")
    user = db.get(User, security.read_token(cred.credentials))
    if user is None:
        raise Unauthorized("账号不存在")
    return user

 
CurrentUser = Annotated[User, Depends(current_user)]

 
def admin(user: CurrentUser) -> User:
    if not user.is_admin:
        raise Forbidden("需要管理员权限")
    return user

 
Admin = Annotated[User, Depends(admin)]
````

## app/services.py

全部业务规则

````
"""业务规则都在这里。输入输出是普通的 Python 对象，不出现 Request、Response。"""
from sqlalchemy import select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from . import security
from .errors import Conflict, NotFound, Unauthorized
from .models import Order, OrderItem, Product, User
from .schemas import Credentials, OrderIn

 
def register(db: Session, data: Credentials) -> User:
    user = User(email=data.email.lower(), password_hash=security.hash_password(data.password))
    try:
        with db.begin_nested():                   # 保存点：失败只撤销这一步
            db.add(user)
    except IntegrityError as e:
        raise Conflict("这个邮箱已经注册过") from e
    return user

 
def login(db: Session, data: Credentials) -> str:
    user = db.scalar(select(User).where(User.email == data.email.lower()))
    if not security.check_password(data.password, user and user.password_hash):
        raise Unauthorized("邮箱或密码不对")        # 不说是哪一个错
    return security.make_token(user.id)

 
def place_order(db: Session, user: User, data: OrderIn) -> Order:
    """下单。整个函数在一个事务里，中途抛错，前面扣掉的库存会自动还回去。"""
    old = db.scalar(select(Order).where(Order.user_id == user.id, Order.request_key == data.request_key))
    if old:
        return old                                # 重复提交，返回上次的结果，而不是报错

    wanted: dict[int, int] = {}
    for line in data.items:                       # 同一商品写了两行时合并
        wanted[line.product_id] = wanted.get(line.product_id, 0) + line.quantity

    order = Order(user_id=user.id, request_key=data.request_key)
    for pid in sorted(wanted):                    # 固定按编号从小到大加锁，避免两个订单互相等待而死锁
        # 判断库存和扣减写在同一条语句里，两个人同时买最后一件也不会超卖
        price = db.scalar(update(Product).where(Product.id == pid, Product.stock >= wanted[pid])
                          .values(stock=Product.stock - wanted[pid]).returning(Product.price_cents))
        if price is None:
            name = db.scalar(select(Product.name).where(Product.id == pid))
            raise Conflict(f"“{name}”库存不足") if name else NotFound(f"没有编号为 {pid} 的商品")
        order.items.append(OrderItem(product_id=pid, quantity=wanted[pid], price_cents=price))
    db.add(order)
    db.flush()                                    # 立刻写入以取得编号，但还没有提交
    return order

 
def get_order(db: Session, user: User, order_id: int) -> Order:
    order = db.get(Order, order_id)
    if order is None or order.user_id != user.id:
        raise NotFound("没有这个订单")              # 别人的订单也说不存在，不泄露信息
    return order
````

## app/models.py

数据库表

````
"""数据库表。只描述数据长什么样，不写业务规则。"""
from datetime import UTC, datetime

from sqlalchemy import CheckConstraint, ForeignKey, String, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .db import Base

 
def now() -> datetime:
    return datetime.now(UTC)

 
class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(200), unique=True)
    password_hash: Mapped[str]                    # 只存哈希，永远不存明文
    is_admin: Mapped[bool] = mapped_column(default=False)

 
class Product(Base):
    __tablename__ = "products"
    __table_args__ = (CheckConstraint("price_cents >= 0"), CheckConstraint("stock >= 0"))
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    price_cents: Mapped[int]
    stock: Mapped[int]

 
class Order(Base):
    __tablename__ = "orders"
    __table_args__ = (UniqueConstraint("user_id", "request_key"),)   # 同一次提交重发多少遍都只有一单
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    request_key: Mapped[str] = mapped_column(String(64))
    status: Mapped[str] = mapped_column(String(20), default="pending")
    created_at: Mapped[datetime] = mapped_column(default=now)
    items: Mapped[list["OrderItem"]] = relationship(lazy="selectin")  # 一次查出明细，避免 N+1

 
class OrderItem(Base):
    __tablename__ = "order_items"
    order_id: Mapped[int] = mapped_column(ForeignKey("orders.id"), primary_key=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("products.id"), primary_key=True)
    quantity: Mapped[int]
    price_cents: Mapped[int]                      # 下单时的价格。商品以后改价，历史订单不变
````

## app/schemas.py

接口的输入输出格式

````
"""接口上的数据形状。和 models 分开，才不会把密码哈希这类字段返回出去。"""
from typing import Annotated

from pydantic import BaseModel, ConfigDict, EmailStr, Field

Password = Annotated[str, Field(min_length=10, max_length=128)]

 
class Credentials(BaseModel):
    email: EmailStr
    password: Password

 
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

 
class ProductOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)   # 允许直接从数据库对象转换
    id: int
    name: str
    price_cents: int
    stock: int

 
class ProductIn(BaseModel):
    name: Annotated[str, Field(min_length=1, max_length=100)]
    price_cents: Annotated[int, Field(ge=0)]
    stock: Annotated[int, Field(ge=0)]

 
class Line(BaseModel):
    product_id: int
    quantity: Annotated[int, Field(ge=1, le=99)]

 
class OrderIn(BaseModel):
    request_key: Annotated[str, Field(min_length=8, max_length=64)]   # 前端生成的随机串，用来防重复
    items: Annotated[list[Line], Field(min_length=1, max_length=50)]

 
class LineOut(Line):
    model_config = ConfigDict(from_attributes=True)
    price_cents: int

 
class OrderOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    status: str
    items: list[LineOut]
````

## app/security.py

密码哈希和令牌

````
"""密码哈希和令牌。加密的事只用成熟的库，不自己发明。"""
from datetime import UTC, datetime, timedelta

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

from .config import settings
from .errors import Unauthorized

_hasher = PasswordHasher()
_DUMMY = _hasher.hash("用来拖平时间的假密码")

 
def hash_password(password: str) -> str:
    return _hasher.hash(password)

 
def check_password(password: str, stored: str | None) -> bool:
    """账号不存在时也算一遍，否则响应变快，别人就能试出哪些邮箱注册过。"""
    try:
        return _hasher.verify(stored or _DUMMY, password) and stored is not None
    except VerifyMismatchError:
        return False

 
def make_token(user_id: int) -> str:
    exp = datetime.now(UTC) + timedelta(minutes=settings().token_minutes)
    return jwt.encode({"sub": str(user_id), "exp": exp}, settings().secret.get_secret_value(), "HS256")

 
def read_token(token: str) -> int:
    try:
        # algorithms 必须写死，不能相信令牌自己声明的算法
        data = jwt.decode(token, settings().secret.get_secret_value(), algorithms=["HS256"])
        return int(data["sub"])
    except (jwt.PyJWTError, KeyError, ValueError) as e:
        raise Unauthorized("登录已失效，请重新登录") from e
````

## app/errors.py

业务错误类型

````
"""业务错误。服务层只抛这些，不知道 HTTP 的存在，所以也能给命令行或定时任务用。"""

 
class ShopError(Exception):
    status = 400

    def __init__(self, message: str):
        self.message = message
        super().__init__(message)

 
class NotFound(ShopError):
    status = 404

 
class Conflict(ShopError):
    status = 409

 
class Unauthorized(ShopError):
    status = 401

 
class Forbidden(ShopError):
    status = 403
````

## app/db.py

连接和事务

````
"""数据库连接。"""
from collections.abc import Iterator

from sqlalchemy import create_engine, event
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from .config import settings

 
class Base(DeclarativeBase):
    pass

 
def make_engine(url: str, **kw):
    engine = create_engine(url, **kw)
    if url.startswith("sqlite"):
        @event.listens_for(engine, "connect")
        def _fk(conn, _):
            conn.execute("pragma foreign_keys = on")
    return engine

 
engine = make_engine(settings().database_url)
SessionLocal = sessionmaker(engine, expire_on_commit=False)

 
def get_db() -> Iterator[Session]:
    """每个请求一个会话。正常结束就提交，出错就回滚，业务代码不用自己操心。"""
    with SessionLocal() as db, db.begin():
        yield db
````

## app/config.py

读取环境变量

````
"""配置只在这里读取。其他文件不允许直接碰环境变量，这样一眼就能看出程序依赖哪些设置。"""
from functools import lru_cache

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

 
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="SHOP_")

    database_url: str = "sqlite:///shop.db"
    secret: SecretStr = Field(min_length=32)      # 没有默认值：忘了设置就启动失败，好过带着弱密钥上线
    token_minutes: int = 60

 
@lru_cache
def settings() -> Settings:
    return Settings()
````

## app/__init__.py

空文件，标记这是一个包

````

````

## app/routers/__init__.py

空文件，标记这是一个包

````

````

## tests/conftest.py

测试的公共准备

````
"""测试用的公共准备。每条测试都用全新的内存数据库，互不影响。"""
import os

os.environ["SHOP_SECRET"] = "only-for-test-" + "x" * 32   # 必须在导入 app 之前设置

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.db import Base, get_db, make_engine
from app.main import app
from app.models import Product, User

PW = "correct horse battery"

 
@pytest.fixture
def sessions():
    engine = make_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    make = sessionmaker(engine, expire_on_commit=False)
    with make.begin() as db:
        db.add_all([Product(name="笔记本", price_cents=1500, stock=3), Product(name="钢笔", price_cents=8000, stock=1)])
    yield make
    engine.dispose()

 
@pytest.fixture
def client(sessions):
    def override():
        with sessions() as db, db.begin():
            yield db
    app.dependency_overrides[get_db] = override
    yield TestClient(app)
    app.dependency_overrides.clear()

 
@pytest.fixture
def login(client, sessions):
    """返回一个函数：login("a@x.com") 注册并登录，得到请求头。"""
    def go(email: str, admin: bool = False) -> dict[str, str]:
        client.post("/auth/register", json={"email": email, "password": PW})
        if admin:
            with sessions.begin() as db:
                db.query(User).filter_by(email=email).update({"is_admin": True})
        r = client.post("/auth/login", json={"email": email, "password": PW})
        return {"Authorization": "Bearer " + r.json()["access_token"]}
    return go
````

## tests/test_shop.py

用户能观察到的行为

````
"""测的是用户能观察到的行为，不关心内部怎么实现。"""
KEY = "request-0001"

 
def order(client, headers, *lines, key=KEY):
    items = [{"product_id": p, "quantity": q} for p, q in lines]
    return client.post("/orders", json={"request_key": key, "items": items}, headers=headers)

 
def stock(client, pid):
    return next(p["stock"] for p in client.get("/products").json() if p["id"] == pid)

 
def test_order_takes_stock_and_keeps_price(client, login):
    h = login("a@example.com")
    r = order(client, h, (1, 2))
    assert r.status_code == 201
    assert r.json()["items"] == [{"product_id": 1, "quantity": 2, "price_cents": 1500}]
    assert stock(client, 1) == 1

 
def test_same_request_twice_is_one_order(client, login):
    h = login("a@example.com")
    assert order(client, h, (1, 1)).json()["id"] == order(client, h, (1, 1)).json()["id"]
    assert stock(client, 1) == 2

 
def test_failed_order_gives_stock_back(client, login):
    """第一件够，第二件不够：第一件扣掉的库存也必须还回来。"""
    h = login("a@example.com")
    r = order(client, h, (1, 1), (2, 5))
    assert r.status_code == 409 and "钢笔" in r.json()["error"]
    assert stock(client, 1) == 3

 
def test_duplicate_lines_cannot_oversell(client, login):
    assert order(client, login("a@example.com"), (2, 1), (2, 1)).status_code == 409

 
def test_cannot_see_others_order(client, login):
    oid = order(client, login("a@example.com"), (1, 1)).json()["id"]
    assert client.get(f"/orders/{oid}", headers=login("b@example.com")).status_code == 404

 
def test_login_errors_look_the_same(client, login):
    login("a@example.com")
    bad = {"password": "wrong password here"}
    r1 = client.post("/auth/login", json={"email": "a@example.com", **bad})
    r2 = client.post("/auth/login", json={"email": "nobody@example.com", **bad})
    assert (r1.status_code, r1.json()) == (r2.status_code, r2.json()) == (401, {"error": "邮箱或密码不对"})

 
def test_permissions(client, login):
    p = {"name": "橡皮", "price_cents": 200, "stock": 9}
    assert client.post("/products", json=p).status_code == 401
    assert client.post("/products", json=p, headers=login("a@example.com")).status_code == 403
    assert client.post("/products", json=p, headers=login("root@example.com", admin=True)).status_code == 201
    assert client.get("/orders", headers={"Authorization": "Bearer junk"}).status_code == 401

 
def test_paging_has_no_gap(client):
    first = client.get("/products?limit=1").json()
    rest = client.get(f"/products?after={first[-1]['id']}").json()
    assert [p["id"] for p in first + rest] == [1, 2]
````

## requirements.txt

依赖

````
fastapi[standard]
sqlalchemy>=2
pydantic-settings
pyjwt
argon2-cffi
pytest
````

## .env.example

环境变量样例

````
# 复制成 .env 再填写。生成密钥：python -c "import secrets; print(secrets.token_urlsafe(48))"
SHOP_SECRET=
SHOP_DATABASE_URL=sqlite:///shop.db
````

## Dockerfile

两阶段构建镜像

````
# 第一阶段装依赖，第二阶段只带运行需要的东西
FROM python:3.13-slim AS build
WORKDIR /app
RUN python -m venv /venv
COPY requirements.txt .
RUN /venv/bin/pip install --no-cache-dir -r requirements.txt

FROM python:3.13-slim
WORKDIR /app
COPY --from=build /venv /venv
COPY app ./app
RUN useradd --system --no-create-home web
USER web
ENV PATH=/venv/bin:$PATH PYTHONUNBUFFERED=1
HEALTHCHECK CMD ["python", "-c", "import urllib.request as u; u.urlopen('http://127.0.0.1:8000/health', timeout=3)"]
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
````

## .github/workflows/ci.yml

提交后自动测试

````
# 每次提交自动跑测试。动作的版本号请到各自主页确认最新的
name: ci
on: [push, pull_request]
permissions: { contents: read }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.13", cache: pip }
      - run: pip install -r requirements.txt
      - run: python -m pytest -q
````
