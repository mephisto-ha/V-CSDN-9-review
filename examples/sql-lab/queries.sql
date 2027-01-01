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
