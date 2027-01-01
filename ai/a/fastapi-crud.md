# FastAPI 实战：写一个带校验、权限和测试的接口

- 课号：webdev.23、pyweb.12
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-webdev.23
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、FastAPI 帮你做了什么

你用 Python 类型说明参数应该是什么，它自动完成四件事：检查请求、转换类型、返回清楚的错误、生成可以试用的接口文档。

## 二、完整代码

```bash
pip install "fastapi[standard]" sqlmodel pytest
```

```python
# main.py
from collections.abc import Generator
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException, Query
from sqlmodel import Field, Session, SQLModel, create_engine, select

engine = create_engine("sqlite:///app.db", connect_args={"check_same_thread": False})

 
class ItemBase(SQLModel):
    title: str = Field(min_length=1, max_length=100)
    price_cents: int = Field(ge=0, description="价格，单位是分")

 
class Item(ItemBase, table=True):       # 数据库里的样子
    id: int | None = Field(default=None, primary_key=True)
    owner: str = Field(index=True)

 
class ItemPublic(ItemBase):             # 返回给用户的样子
    id: int

 
class ItemUpdate(SQLModel):             # 修改时每项都可以不填
    title: str | None = Field(default=None, min_length=1, max_length=100)
    price_cents: int | None = Field(default=None, ge=0)

 
def get_session() -> Generator[Session, None, None]:
    with Session(engine) as s:
        yield s

 
def current_user(x_user: Annotated[str | None, Header()] = None) -> str:
    # 仅供演示。正式项目要在这里验证会话或令牌，不能相信请求头里的名字
    if not x_user:
        raise HTTPException(401, "请先登录")
    return x_user

 
Db = Annotated[Session, Depends(get_session)]
User = Annotated[str, Depends(current_user)]

 
def own_item(item_id: int, db: Db, user: User) -> Item:
    item = db.get(Item, item_id)
    if item is None or item.owner != user:   # 不是自己的，也说不存在
        raise HTTPException(404, "没有这条记录")
    return item

 
Own = Annotated[Item, Depends(own_item)]
app = FastAPI(title="清单接口")

 
@app.post("/items", response_model=ItemPublic, status_code=201)
def create(data: ItemBase, db: Db, user: User):
    item = Item.model_validate(data, update={"owner": user})
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

 
@app.get("/items", response_model=list[ItemPublic])
def listing(db: Db, user: User, offset: int = 0, limit: Annotated[int, Query(le=100)] = 20):
    return db.exec(select(Item).where(Item.owner == user).order_by(Item.id).offset(offset).limit(limit)).all()

 
@app.patch("/items/{item_id}", response_model=ItemPublic)
def update(data: ItemUpdate, item: Own, db: Db):
    item.sqlmodel_update(data.model_dump(exclude_unset=True))   # 只改用户填了的
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

 
@app.delete("/items/{item_id}", status_code=204)
def delete(item: Own, db: Db):
    db.delete(item)
    db.commit()
```

第一次运行前先建表，再启动：

```bash
python -c "from main import *; SQLModel.metadata.create_all(engine)"
fastapi dev main.py
```

打开 `http://127.0.0.1:8000/docs` 就能直接试用。

## 三、四处值得注意的写法

**一个东西，三个模型。** 数据库里的、返回给用户的、允许用户修改的，是三种形态。只用一个模型，迟早会把内部字段返回出去，或者让用户改到不该改的字段。

**依赖注入。** `Db` 和 `User` 写一次，每个接口声明就能用。测试时可以整个替换。

**权限检查集中在 `own_item`。** 修改和删除都经过它，不会有某个接口忘了检查。不是自己的数据返回 404，不告诉对方它存在。

**`exclude_unset=True`。** 区分“没有填”和“填了空值”，否则只改标题会把价格清掉。

## 四、测试

```python
# test_main.py
import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, SQLModel, create_engine
from sqlmodel.pool import StaticPool
from main import app, get_session

 
@pytest.fixture
def client():
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    SQLModel.metadata.create_all(engine)

    def session():
        with Session(engine) as s:
            yield s
    app.dependency_overrides[get_session] = session
    yield TestClient(app)
    app.dependency_overrides.clear()

 
A, B = {"X-User": "甲".encode()}, {"X-User": "乙".encode()}
BOOK = {"title": "书", "price_cents": 1999}

 
def test_needs_login(client):
    assert client.get("/items").status_code == 401

 
def test_rejects_negative_price(client):
    r = client.post("/items", json={"title": "书", "price_cents": -1}, headers=A)
    assert r.status_code == 422

 
def test_cannot_touch_others(client):
    item = client.post("/items", json=BOOK, headers=A).json()
    assert client.get("/items", headers=B).json() == []
    assert client.patch(f"/items/{item['id']}", json={"title": "改"}, headers=B).status_code == 404
    assert client.delete(f"/items/{item['id']}", headers=B).status_code == 404

 
def test_partial_update_keeps_price(client):
    item = client.post("/items", json=BOOK, headers=A).json()
    r = client.patch(f"/items/{item['id']}", json={"title": "新书"}, headers=A).json()
    assert r["title"] == "新书" and r["price_cents"] == 1999
```

## 五、变大以后怎么拆

```
app/
├── main.py        创建应用，挂载路由
├── api/deps.py    Db、User 这些依赖
├── api/routes/    每类资源一个文件，只负责收发
├── models.py      数据模型
├── services/      业务规则，不知道 HTTP 的存在
└── core/config.py 读取环境变量
migrations/        用 Alembic 记录每次表结构变化
```

## 六、常见问题

**`def` 还是 `async def`？** 函数里用的库支持异步就用 `async def`，否则用普通的 `def`。在 `async def` 里调用会阻塞的库，会让整个服务卡住。

**返回 422？** 请求没通过校验。响应里的 `loc` 写明了是哪个字段。

**前端报跨域错误？** 只允许你自己的前端网址，不要图省事写成允许所有来源再带上凭证。

## 七、交给 AI 的提示词

```
用 FastAPI 和 SQLModel 为______写接口。
先只列出接口表：路径、方法、请求示例、成功返回、每一种错误返回。我确认后再实现。
要求：读、写、公开三种模型分开；归属检查集中在一个依赖里；
每个接口至少三条测试：未登录、正常、操作别人的数据。
```

## 来源

- FastAPI 官方教程（中文）　https://fastapi.tiangolo.com/zh/tutorial/　MIT　用于：依赖注入、SQLModel 多模型写法
- Full Stack FastAPI Template　https://github.com/fastapi/full-stack-fastapi-template　MIT　用于：目录划分
