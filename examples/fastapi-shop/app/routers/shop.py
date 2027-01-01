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
