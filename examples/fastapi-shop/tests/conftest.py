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
