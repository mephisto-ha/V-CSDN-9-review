# SQL 选课系统

- 课号：db.1
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-db.1
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

十条覆盖考试题型的查询，一个会被八个人同时抢的选课事务，再加执行计划。不用安装数据库。

## 一、怎么运行

```bash
python lab.py
python -m pytest -q
```

验证情况：13 项测试通过，八个连接抢最后一个名额只成功一个。

## 二、项目架构

SQL 单独放在 `.sql` 文件里，不和 Python 混在一起。这样编辑器能高亮，数据库老师能直接看，也方便贴进别的工具运行。

```
schema.sql ─┐
seed.sql   ─┴─> lab.setup ──> 内存数据库 <── queries.sql
                                  ▲
                            lab.enroll（事务）
```

四张表的关系：系有多个学生（一对多），学生和课程多对多，所以有 `enrollment` 这张表；课程的先修课指向课程表自己。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `schema.sql` | 建表、约束、索引 |
| `seed.sql` | 很小的数据，结果可以心算 |
| `queries.sql` | 十条典型查询，每条都有注释 |
| `lab.py` | 连接、事务、执行计划 |
| `test_sql.py` | 每条查询的标准答案和并发测试 |

## 四、为什么这样分

- 规则能写进约束的都写进约束。程序会有漏洞，约束不会

- `begin immediate` 一开始就拿写锁，检查人数和写入之间不会有别人插进来

- 测试数据小到可以心算，查询写错了一眼就能发现

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| FOREIGN KEY constraint failed | 引用了不存在的记录 | 插入顺序，先插入被引用的一方 |
| UNIQUE constraint failed | 主键或唯一键重复 | 是不是重复执行了 seed.sql |
| database is locked | 有别的连接占着写锁 | 有没有忘记 commit 或 rollback |
| 左连接后数据变少了 | where 里对右表加了条件，把空行过滤掉了 | 条件是不是应该写在 on 里 |
| 平均分比预期高 | avg 会跳过空值 | 没有成绩的人要不要算 0 分，先和需求确认 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 写一条查询：每个系平均分最高的学生

2. 加上退课功能，退课后候补名单的第一个人自动补上

3. 把数据库换成 PostgreSQL，列出需要修改的地方

## 七、交给 AI 的提示词

```
这是 schema.sql。给我出五道由易到难的查询题，只说要求不给答案。我写完后你先指出结果错在哪一行，再讲原因。
```

## schema.sql

建表、约束、索引

````
-- schema.sql 选课系统。用约束把业务规则写进数据库，而不是只靠程序检查
pragma foreign_keys = on;   -- SQLite 默认不检查外键，每次连接都要打开

create table department (
  id   integer primary key,
  name text not null unique
);

create table student (
  id      integer primary key,
  name    text not null,
  dept_id integer not null references department(id)
);

create table course (
  id       integer primary key,
  name     text not null,
  credit   integer not null check (credit between 1 and 8),
  capacity integer not null check (capacity >= 0),
  pre_id   integer references course(id)          -- 先修课，指向自己这张表
);

-- 多对多关系：一个学生选多门课，一门课有多个学生，所以单独建表
create table enrollment (
  student_id integer not null references student(id),
  course_id  integer not null references course(id),
  score      integer check (score between 0 and 100),   -- null 表示还没有成绩
  primary key (student_id, course_id)             -- 联合主键：同一门课不能选两次
);

-- 主键已经能按 student_id 查，再补一个按课程查的索引
create index idx_enrollment_course on enrollment(course_id, score);
````

## seed.sql

很小的数据，结果可以心算

````
-- seed.sql 数据量很小，每条查询的结果都能心算核对
insert into department values (1, '计算机'), (2, '数学'), (3, '物理');
insert into student values (1, '林晓', 1), (2, '陈默', 1), (3, '周宁', 2), (4, '吴桐', 2), (5, '郑好', 3);
insert into course values (1, '高等数学', 5, 100, null), (2, '数据结构', 4, 3, 1), (3, '数据库', 3, 50, 2), (4, '电影赏析', 1, 50, null);
insert into enrollment values
  (1, 1, 92), (1, 2, 88), (1, 3, 95),
  (2, 1, 75), (2, 2, 58),
  (3, 1, 98), (3, 2, 90), (3, 3, null),
  (4, 1, 60);
````

## queries.sql

十条典型查询，每条都有注释

````
-- queries.sql 十条覆盖考试常见题型的查询。每条以“-- 名称：”开头，测试会按名称取用

-- 连接：每个学生的姓名、系和选课数，没选课的也要列出
select s.name, d.name, count(e.course_id)
from student s
join department d on d.id = s.dept_id
left join enrollment e on e.student_id = s.id   -- 用左连接才能保留没选课的学生
group by s.id
order by s.id;

-- 分组过滤：平均分在 80 以上的课程
select c.name, round(avg(e.score), 1)
from course c join enrollment e on e.course_id = c.id
group by c.id
having avg(e.score) >= 80                       -- 对分组结果过滤用 having，对行过滤用 where
order by 2 desc;

-- 空值：还没有成绩的选课记录
select s.name, c.name
from enrollment e join student s on s.id = e.student_id join course c on c.id = e.course_id
where e.score is null;                          -- 写成 = null 永远查不到

-- 不存在：没有选过任何课的学生
select name from student s
where not exists (select 1 from enrollment e where e.student_id = s.id);

-- 除法：选了编号 1、2、3 全部三门课的学生
-- 关系代数的除法用双重否定来写，读作“没有任何一门课是他没选的”
select s.name from student s
where not exists (
  select 1 from course c
  where c.id in (1, 2, 3)
    and not exists (select 1 from enrollment e where e.student_id = s.id and e.course_id = c.id)
);

-- 相关子查询：分数高于该课程平均分的学生
select s.name, c.name, e.score
from enrollment e join student s on s.id = e.student_id join course c on c.id = e.course_id
where e.score > (select avg(x.score) from enrollment x where x.course_id = e.course_id)
order by c.id, e.score desc;

-- 窗口函数：每门课的前两名
select course, student, score from (
  select c.name as course, s.name as student, e.score,
         dense_rank() over (partition by c.id order by e.score desc) as rk
  from enrollment e join student s on s.id = e.student_id join course c on c.id = e.course_id
  where e.score is not null
) where rk <= 2 order by course, score desc;

-- 自连接：每门课和它的先修课
select c.name, p.name from course c join course p on p.id = c.pre_id order by c.id;

-- 递归：学数据库之前要依次学完哪些课
with recursive chain(id, name, pre_id, depth) as (
  select id, name, pre_id, 0 from course where name = '数据库'
  union all
  select p.id, p.name, p.pre_id, depth + 1 from course p join chain on p.id = chain.pre_id
)
select name from chain where depth > 0 order by depth desc;

-- 条件聚合：一行里同时统计及格和不及格人数
select c.name,
       sum(case when e.score >= 60 then 1 else 0 end),
       sum(case when e.score < 60 then 1 else 0 end)
from course c join enrollment e on e.course_id = c.id
group by c.id order by c.id;
````

## lab.py

连接、事务、执行计划

````
"""用 Python 连接数据库，演示事务、参数化查询和执行计划。运行：python lab.py"""
import pathlib
import re
import sqlite3

HERE = pathlib.Path(__file__).parent

 
def connect(path: str = ":memory:") -> sqlite3.Connection:
    """isolation_level=None 关闭自动开事务，由我们自己写 begin 和 commit，看得更清楚。"""
    db = sqlite3.connect(path, isolation_level=None, timeout=5)
    db.execute("pragma foreign_keys = on")
    return db

 
def setup(db: sqlite3.Connection) -> None:
    for name in ("schema.sql", "seed.sql"):
        db.executescript((HERE / name).read_text(encoding="utf-8"))

 
def named_queries() -> dict[str, str]:
    """把 queries.sql 按“-- 名称：说明”切开。SQL 放在独立文件里，编辑器能高亮，也方便复查。"""
    text = (HERE / "queries.sql").read_text(encoding="utf-8")
    parts = re.split(r"^-- ([^：\n]+)：.*$", text, flags=re.M)[1:]
    return {parts[i]: parts[i + 1].strip() for i in range(0, len(parts), 2) if "select" in parts[i + 1]}

 
class EnrollError(Exception):
    """业务上的拒绝，和程序出错区分开。"""

 
def enroll(db: sqlite3.Connection, student: int, course: int) -> None:
    """选课：检查先修、检查容量、写入，三步必须在同一个事务里。"""
    db.execute("begin immediate")          # 立刻拿到写锁，防止两个人同时看到最后一个名额
    try:
        row = db.execute("select capacity, pre_id from course where id = ?", (course,)).fetchone()
        if row is None:
            raise EnrollError("没有这门课")
        capacity, pre = row
        if pre and not db.execute("select 1 from enrollment where student_id = ? and course_id = ? and score >= 60",
                                  (student, pre)).fetchone():
            raise EnrollError("先修课还没有通过")
        used = db.execute("select count(*) from enrollment where course_id = ?", (course,)).fetchone()[0]
        if used >= capacity:
            raise EnrollError("人数已满")
        db.execute("insert into enrollment(student_id, course_id) values (?, ?)", (student, course))
        db.execute("commit")
    except sqlite3.IntegrityError as e:    # 联合主键挡住了重复选课
        db.execute("rollback")
        raise EnrollError("已经选过这门课，或学生不存在") from e
    except BaseException:
        db.execute("rollback")             # 任何意外都要回滚，否则锁一直不释放
        raise

 
def plan(db: sqlite3.Connection, sql: str) -> str:
    """看数据库打算怎么执行。SCAN 是逐行找，SEARCH 是用索引定位。"""
    return "; ".join(r[3] for r in db.execute("explain query plan " + sql))

 
if __name__ == "__main__":
    db = connect()
    setup(db)
    for name, sql in named_queries().items():
        print(f"\n【{name}】")
        for row in db.execute(sql):
            print("  ", row)
    print("\n【执行计划】")
    print("   按课程查：", plan(db, "select * from enrollment where course_id = 1"))
    print("   按姓名查：", plan(db, "select * from student where name = '林晓'"))
````

## test_sql.py

每条查询的标准答案和并发测试

````
import threading

import pytest

import lab

 
@pytest.fixture
def db():
    d = lab.connect()
    lab.setup(d)
    return d

 
EXPECT = {
    "连接": [("林晓", "计算机", 3), ("陈默", "计算机", 2), ("周宁", "数学", 3), ("吴桐", "数学", 1), ("郑好", "物理", 0)],
    "分组过滤": [("数据库", 95.0), ("高等数学", 81.3)],
    "空值": [("周宁", "数据库")],
    "不存在": [("郑好",)],
    "除法": [("林晓",), ("周宁",)],
    "相关子查询": [("周宁", "高等数学", 98), ("林晓", "高等数学", 92), ("周宁", "数据结构", 90), ("林晓", "数据结构", 88)],
    "自连接": [("数据结构", "高等数学"), ("数据库", "数据结构")],
    "递归": [("高等数学",), ("数据结构",)],
    "条件聚合": [("高等数学", 4, 0), ("数据结构", 2, 1), ("数据库", 1, 0)],
}

 
@pytest.mark.parametrize("name", EXPECT)
def test_queries(db, name):
    assert db.execute(lab.named_queries()[name]).fetchall() == EXPECT[name]

 
def test_window(db):
    rows = db.execute(lab.named_queries()["窗口函数"]).fetchall()
    assert [r[1] for r in rows if r[0] == "高等数学"] == ["周宁", "林晓"]

 
def test_enroll_rules(db):
    with pytest.raises(lab.EnrollError, match="先修课"):
        lab.enroll(db, 2, 3)                               # 陈默数据结构 58 分，没过
    with pytest.raises(lab.EnrollError, match="已满"):
        lab.enroll(db, 4, 2)                               # 数据结构只有 3 个名额
    lab.enroll(db, 5, 4)
    with pytest.raises(lab.EnrollError, match="已经选过"):
        lab.enroll(db, 5, 4)
    assert not db.in_transaction                           # 失败后没有留下打开的事务

 
def test_last_seat_is_sold_once(tmp_path):
    """八个连接同时抢最后一个名额，只能有一个成功。"""
    path = str(tmp_path / "t.db")
    first = lab.connect(path)
    lab.setup(first)
    first.execute("update course set capacity = 1 where id = 4")
    for i in range(10, 18):
        first.execute("insert into student values (?, ?, 1)", (i, f"学生{i}"))
    ok, gate = [], threading.Barrier(8)

    def grab(i):
        c = lab.connect(path)
        gate.wait()                                        # 等八个线程都就位，再一起冲
        try:
            lab.enroll(c, i, 4)
            ok.append(i)
        except lab.EnrollError:
            pass
        finally:
            c.close()
    ts = [threading.Thread(target=grab, args=(i,)) for i in range(10, 18)]
    [t.start() for t in ts], [t.join() for t in ts]
    assert len(ok) == 1

 
def test_index_is_used(db):
    assert "idx_enrollment_course" in lab.plan(db, "select * from enrollment where course_id = 1")
    assert "SCAN" in lab.plan(db, "select * from student where name = '林晓'")
````
