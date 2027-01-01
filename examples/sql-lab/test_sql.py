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
