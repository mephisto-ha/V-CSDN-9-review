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
