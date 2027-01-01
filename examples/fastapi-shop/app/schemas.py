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
