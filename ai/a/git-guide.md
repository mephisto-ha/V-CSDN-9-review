# Git 版本管理与变更恢复

- 课号：eng.3
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-eng.3
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、三个地方

```
工作目录 ──git add──→ 暂存区 ──git commit──→ 仓库
（正在改）           （准备存档的）         （存好的历史）
```

暂存区的意义是让你挑选：这次改了五个文件，可以只把其中三个存成一次提交。

## 二、每天用的命令

```bash
git status               # 现在是什么状态，迷路时先敲它
git diff                 # 还没暂存的改动
git add -p               # 一块一块地挑选要存的改动
git commit -m "说明原因"
git log --oneline -10    # 最近十次提交
git switch -c 新分支      # 新建并切换到分支
git push -u origin 新分支
```

提交说明写**为什么**，因为改了什么可以从代码看出来。“修复空购物车结算时报错”比“更新 cart.js”有用。

## 三、后悔药

| 情况 | 命令 |
| --- | --- |
| 某个文件改坏了，想回到上次提交 | `git restore 文件名` |
| 暂存错了，想拿出来 | `git restore --staged 文件名` |
| 刚提交，说明写错了，还没推送 | `git commit --amend` |
| 已经推送的提交想撤销 | `git revert 提交编号`，会新增一次反向提交 |
| 手上的改动先收起来 | `git stash`，取回用 `git stash pop` |
| 误删分支或提交 | `git reflog` 找到编号，再 `git switch -c 名字 编号` |

`git reset --hard` 和 `git clean -fd` 会丢掉没有提交的内容，找不回来。让 AI 运行它们之前必须先问你。

## 四、和 AI 配合的四个习惯

1. **让它动手前先提交**。这是最便宜的保险，改坏了一条命令就能退回。

2. **每完成一小片就提交**。出问题时只需要退一小步。

3. **先看 `git diff --stat` 再接受改动**。文件数量超出预期，就停下来问。

4. **不要让它用 `git add .`**。它会把密钥、日志、临时文件一起提交。

`.gitignore` 至少要有：

```
.env
.env.*
!.env.example
node_modules/
__pycache__/
dist/
*.log
.DS_Store
```

## 五、几个 AI 同时干活：worktree

两个 AI 在同一个文件夹里改代码，会互相覆盖。`worktree` 让一个仓库同时有几个工作目录，各在各的分支上。

```bash
git worktree add ../shop-login -b login    # 新目录，新分支
git worktree add ../shop-search -b search
git worktree list
git worktree remove ../shop-login          # 做完合并后删除
```

注意：被忽略的文件不会带过去，所以新目录里没有 `.env` 和依赖，要重新安装。两个目录启动服务时，也要用不同的端口和数据库。

## 六、找出是哪次改坏的

```bash
git bisect start
git bisect bad                 # 现在是坏的
git bisect good v1.2.0         # 这个版本是好的
git bisect run npm test        # 自动二分查找
git bisect reset
```

一千次提交，大约试十次就能找到。前提是每次提交都能运行，这也是要小步提交的原因。

## 七、密钥提交上去了怎么办

1. **立刻去服务商那里作废这个密钥**，换新的。这是唯一真正有效的一步

2. 查使用记录，看有没有被别人用过

3. 再清理历史。只删文件没用，旧提交里还在

4. 装上 `gitleaks` 这类检查，提交前自动拦截

## 八、深入：合并还是变基

两种办法都能把主分支的新内容带进你的分支：

|  | 合并 merge | 变基 rebase |
| --- | --- | --- |
| 做了什么 | 新增一次合并提交，保留两边的历史 | 把你的提交逐个挪到最新位置上重放 |
| 历史 | 真实，但会分叉 | 一条直线，容易读 |
| 风险 | 低 | 会改写提交编号 |

规则只有一条：**已经推送、别人可能在用的分支，不要变基**。自己的本地分支随意。

整理自己的提交，可以把“修错别字”“再改一下”这些合并掉：

```bash
git rebase -i main      # 在编辑器里把要合并的提交标成 squash
git rebase --abort      # 弄乱了随时可以放弃，回到开始前
```

**为什么 Git 很难真的丢东西**。每次提交都是一个完整快照的记录，由内容算出编号。分支只是一个指向某次提交的标签。删除分支只是撕掉标签，提交还在，`git reflog` 记着你最近去过的每个位置，默认保留几十天。真正会丢的，只有从来没提交过的改动。

## 九、解决冲突

冲突说明两边改了同一个地方。不要让 AI 直接“解决冲突”，先让它说明两边各自想做什么：

```
这里有合并冲突。先不要修改文件。
分别说明两边的改动目的，它们是否真的矛盾，
给出能同时满足两边的写法。我确认后再改，并运行测试。
```

## 来源

- Vibe Coding 实战教学指南　https://github.com/Lling0000/Vibe_coding_guide　CC BY 4.0　用于：用 worktree 并行、忽略文件要点
- Pro Git 中文版　https://github.com/progit/progit2-zh　CC BY-NC-SA 3.0　用于：延伸阅读，用于核对命令，未改编其内容
