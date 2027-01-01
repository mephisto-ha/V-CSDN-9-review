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
