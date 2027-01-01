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
