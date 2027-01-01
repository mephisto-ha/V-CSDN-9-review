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
