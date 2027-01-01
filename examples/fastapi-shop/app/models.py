"""数据库表。只描述数据长什么样，不写业务规则。"""
from datetime import UTC, datetime
 
from sqlalchemy import CheckConstraint, ForeignKey, String, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
 
from .db import Base
 
 
def now() -> datetime:
    return datetime.now(UTC)
 
 
class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(200), unique=True)
    password_hash: Mapped[str]                    # 只存哈希，永远不存明文
    is_admin: Mapped[bool] = mapped_column(default=False)
 
 
class Product(Base):
    __tablename__ = "products"
    __table_args__ = (CheckConstraint("price_cents >= 0"), CheckConstraint("stock >= 0"))
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    price_cents: Mapped[int]
    stock: Mapped[int]
 
 
class Order(Base):
    __tablename__ = "orders"
    __table_args__ = (UniqueConstraint("user_id", "request_key"),)   # 同一次提交重发多少遍都只有一单
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    request_key: Mapped[str] = mapped_column(String(64))
    status: Mapped[str] = mapped_column(String(20), default="pending")
    created_at: Mapped[datetime] = mapped_column(default=now)
    items: Mapped[list["OrderItem"]] = relationship(lazy="selectin")  # 一次查出明细，避免 N+1
 
 
class OrderItem(Base):
    __tablename__ = "order_items"
    order_id: Mapped[int] = mapped_column(ForeignKey("orders.id"), primary_key=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("products.id"), primary_key=True)
    quantity: Mapped[int]
    price_cents: Mapped[int]                      # 下单时的价格。商品以后改价，历史订单不变
