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
