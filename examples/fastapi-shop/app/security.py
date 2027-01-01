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
