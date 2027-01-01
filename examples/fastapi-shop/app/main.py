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
