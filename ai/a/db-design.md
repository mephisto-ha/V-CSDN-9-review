# 数据库设计与索引：从建表到查慢查询

- 课号：db.5
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-db.5
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、从需求到表

先把需求里的名词圈出来，再问它们之间是什么关系。

顾客可以下很多订单，每个订单里有多种商品，每种商品买了若干件。

| 关系 | 怎么建 |
| --- | --- |
| 一个顾客有很多订单 | 订单表里存顾客编号 |
| 订单和商品互相对应多个 | 单独建一张订单明细表 |

```sql
create table customers (
  id         bigint generated always as identity primary key,
  email      text not null unique,
  created_at timestamptz not null default now()
);

create table products (
  id          bigint generated always as identity primary key,
  name        text not null,
  price_cents integer not null check (price_cents >= 0),
  stock       integer not null check (stock >= 0)
);

create table orders (
  id          bigint generated always as identity primary key,
  customer_id bigint not null references customers(id),
  status      text not null check (status in ('pending','paid','shipped','cancelled')),
  request_key text not null unique,
  created_at  timestamptz not null default now()
);

create table order_items (
  order_id    bigint not null references orders(id) on delete cascade,
  product_id  bigint not null references products(id),
  quantity    integer not null check (quantity > 0),
  price_cents integer not null,
  primary key (order_id, product_id)
);
```

## 二、五个容易做错的决定

1. **金额用整数分**。小数在计算机里不精确，加多了会差一分钱。

2. **时间用带时区的类型**，统一存 UTC，显示时再转成当地时间。

3. **订单明细要存当时的价格**。商品以后会改价，历史订单不能跟着变。这不是重复，是另一个事实。

4. **规则写进约束**。只在代码里检查库存不能为负，两个请求同时进来就会出错；`check (stock >= 0)` 一定挡得住。

5. **防重复提交用唯一键**。`request_key` 由前端生成，同一次提交重发多少遍，都只会成功一次。

## 三、扣库存为什么会超卖

```sql
-- 错误：两个人同时读到 stock = 1，都以为能买
select stock from products where id = 7;
update products set stock = 0 where id = 7;

-- 正确：判断和修改在同一条语句里完成
update products set stock = stock - 1
where id = 7 and stock >= 1
returning stock;
```

没有返回任何行，就是库存不足。扣库存和创建订单要放在同一个事务里，要么都成功，要么都撤销。

## 四、索引：给什么列建

索引像书后面的词条表，查得快，但每次写入都要多维护一份。

**应该建**：经常出现在 `where`、`join`、`order by` 里的列，以及外键列。PostgreSQL 不会自动给外键建索引。

**不必建**：很小的表；只有两三种取值又不配合其他条件的列；几乎不用来查询的列。

### 多列索引的顺序

```sql
-- 查某个顾客最近的订单
create index on orders (customer_id, created_at desc);
```

规则是：**用等号比较的列放前面，用范围或排序的列放后面。**

这个索引能加速“某顾客的订单”和“某顾客最近的订单”。只按 `created_at` 查时，它帮助不大。较新的 PostgreSQL 有跳跃扫描，前面那列取值很少时也可能用上，但不要指望它。

### 只给一部分行建索引

```sql
create index on orders (created_at) where status = 'pending';
```

待付款的订单只占很小一部分，这样的索引又小又快。

## 五、查慢查询

```sql
explain (analyze, buffers)
select * from orders where customer_id = 42 order by created_at desc limit 20;
```

从里往外看，重点看三处：

| 看到什么 | 说明 |
| --- | --- |
| `Seq Scan`，而且表很大 | 在整张表里逐行找，可能缺索引 |
| 估计行数和实际行数差很多 | 统计信息过时，运行 `analyze` |
| `Rows Removed by Filter` 很大 | 读了很多行又扔掉，索引没选对 |

还有一种慢，单条查询看不出来：查出一百个订单，又循环查一百次顾客。这叫 N 加 1 查询，应该用 `join` 或一次把编号都查出来。

## 六、深入：事务和锁

“扣库存和创建订单要么都成功，要么都撤销”，写出来是这样：

```sql
begin;
update products set stock = stock - 2 where id = 7 and stock >= 2 returning price_cents;
-- 没有返回行：库存不足，执行 rollback
insert into orders (customer_id, status, request_key) values (42, 'pending', 'c1f0…') returning id;
insert into order_items (order_id, product_id, quantity, price_cents) values (1001, 7, 2, 1999);
commit;
```

**同时买同一件商品时会发生什么**。第一个事务的 `update` 会锁住那一行，第二个事务等在那里。第一个提交后，第二个会用最新的库存重新判断条件，所以不会超卖。

**死锁**。甲先锁商品 1 再锁商品 2，乙先锁 2 再锁 1，两边互相等，数据库会强行终止其中一个。解决办法是所有代码都按同样的顺序更新，比如按商品编号从小到大。

**事务要短**。不要在事务里调用支付接口或发邮件，否则锁会一直占着，其他人都在等。正确顺序是：先在事务里创建“待付款”订单并提交，再去调用支付，收到结果后用另一个事务更新状态。

**隔离级别**。PostgreSQL 默认是读已提交，同一个事务里两次查询可能看到不同的结果。如果业务是“先查一遍，再根据结果写”，有三种办法：把判断写进 `update` 的条件里；用 `select … for update` 先锁住；或者使用可串行化级别，并准备好失败重试。优先用第一种。

## 七、数据多了怎么办

按顺序来，大多数项目走不到第四步：

1. 修慢查询，补索引

2. 加缓存，减少重复读取

3. 加只读副本，把读和写分开

4. 分区或拆分数据

不要因为“以后可能很大”，一开始就上最后一步。

## 八、改表结构不停机

直接改列名会让正在运行的旧代码崩溃。分三次上线：先加新列，新旧都写；再把旧数据补过去，读取改用新列；确认没人用旧列了，再删除。

## 九、交给 AI 的提示词

```
根据这份需求设计 PostgreSQL 表结构，先不要写业务代码。
1. 列出实体和关系，说明每个多对多怎么处理
2. 能用约束保证的规则都写成约束，并列出无法用约束保证的
3. 列出最常用的五个查询，为它们设计索引，说明列的顺序为什么这样排
4. 指出并发时可能出错的地方和处理办法
```

## 来源

- PostgreSQL 官方文档（索引章节）　https://www.postgresql.org/docs/current/indexes.html　PostgreSQL License　用于：多列索引与跳跃扫描的规则
- System Design Primer　https://github.com/donnemartin/system-design-primer　CC BY 4.0　用于：数据库扩展的顺序
