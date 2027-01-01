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
