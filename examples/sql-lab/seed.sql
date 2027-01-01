-- seed.sql 数据量很小，每条查询的结果都能心算核对
insert into department values (1, '计算机'), (2, '数学'), (3, '物理');
insert into student values (1, '林晓', 1), (2, '陈默', 1), (3, '周宁', 2), (4, '吴桐', 2), (5, '郑好', 3);
insert into course values (1, '高等数学', 5, 100, null), (2, '数据结构', 4, 3, 1), (3, '数据库', 3, 50, 2), (4, '电影赏析', 1, 50, null);
insert into enrollment values
  (1, 1, 92), (1, 2, 88), (1, 3, 95),
  (2, 1, 75), (2, 2, 58),
  (3, 1, 98), (3, 2, 90), (3, 3, null),
  (4, 1, 60);
