"""业务规则都在这里。输入输出是普通的 Python 对象，不出现 Request、Response。"""
from sqlalchemy import select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
 
from . import security
from .errors import Conflict, NotFound, Unauthorized
from .models import Order, OrderItem, Product, User
from .schemas import Credentials, OrderIn
 
 
def register(db: Session, data: Credentials) -> User:
    user = User(email=data.email.lower(), password_hash=security.hash_password(data.password))
    try:
        with db.begin_nested():                   # 保存点：失败只撤销这一步
            db.add(user)
    except IntegrityError as e:
        raise Conflict("这个邮箱已经注册过") from e
    return user
 
 
def login(db: Session, data: Credentials) -> str:
    user = db.scalar(select(User).where(User.email == data.email.lower()))
    if not security.check_password(data.password, user and user.password_hash):
        raise Unauthorized("邮箱或密码不对")        # 不说是哪一个错
    return security.make_token(user.id)
 
 
def place_order(db: Session, user: User, data: OrderIn) -> Order:
    """下单。整个函数在一个事务里，中途抛错，前面扣掉的库存会自动还回去。"""
    old = db.scalar(select(Order).where(Order.user_id == user.id, Order.request_key == data.request_key))
    if old:
        return old                                # 重复提交，返回上次的结果，而不是报错
 
    wanted: dict[int, int] = {}
    for line in data.items:                       # 同一商品写了两行时合并
        wanted[line.product_id] = wanted.get(line.product_id, 0) + line.quantity
 
    order = Order(user_id=user.id, request_key=data.request_key)
    for pid in sorted(wanted):                    # 固定按编号从小到大加锁，避免两个订单互相等待而死锁
        # 判断库存和扣减写在同一条语句里，两个人同时买最后一件也不会超卖
        price = db.scalar(update(Product).where(Product.id == pid, Product.stock >= wanted[pid])
                          .values(stock=Product.stock - wanted[pid]).returning(Product.price_cents))
        if price is None:
            name = db.scalar(select(Product.name).where(Product.id == pid))
            raise Conflict(f"“{name}”库存不足") if name else NotFound(f"没有编号为 {pid} 的商品")
        order.items.append(OrderItem(product_id=pid, quantity=wanted[pid], price_cents=price))
    db.add(order)
    db.flush()                                    # 立刻写入以取得编号，但还没有提交
    return order
 
 
def get_order(db: Session, user: User, order_id: int) -> Order:
    order = db.get(Order, order_id)
    if order is None or order.user_id != user.id:
        raise NotFound("没有这个订单")              # 别人的订单也说不存在，不泄露信息
    return order
