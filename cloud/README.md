# 部署到 Cloudflare

Worker 同时提供网页和接口，D1 保存账号、资料和工作流。用户只用浏览器，不装软件。

## 第一次部署

需要一个 Cloudflare 账号和 Node.js 22 以上。命令都在 `cloud` 目录里运行。

```sh
cd cloud
npm install
npx wrangler login
npx wrangler d1 create v-csdn
```

最后一条会输出 `database_id`，把它填进仓库根目录的 `wrangler.jsonc`，替换那串 0。然后：

```sh
npm run db
npm run deploy
npx wrangler secret put SETUP_CODE -c ../wrangler.jsonc
```

`SETUP_CODE` 填一串自己想的长口令。打开部署后显示的网址，进入“登录 › 初始化”，用这个口令创建站点管理员。**部署后请立刻完成这一步。** 之后可以用 `npx wrangler secret delete SETUP_CODE -c ../wrangler.jsonc` 删掉口令；管理员忘记密码时再设置一次即可重置。

之后每次更新：改完源码后在 `source` 运行 `npm run build`，再回到 `cloud` 运行 `npm run deploy`。数据库结构有变化时先运行 `npm run db`。

## 可选设置

| 位置 | 名称 | 作用 |
|---|---|---|
| wrangler.jsonc | `REGISTER` | `open` 任何人可注册，`invite` 需要企业邀请码，`closed` 关闭注册 |
| wrangler.jsonc | `AI_BASE`、`AI_MODEL` | 兼容 OpenAI 接口的模型服务地址和模型名 |
| secret | `AI_KEY` | 模型密钥，用 `npx wrangler secret put AI_KEY -c ../wrangler.jsonc` 保存，不要写进文件 |
| wrangler.jsonc | `AI_DAILY` | 每人每天最多调用模型的次数 |

不配置模型也能用：提问会直接列出原文片段，工作流的起草步骤使用固定模板。配置后，检索到的资料片段会发给这个模型服务，企业资料能不能发出去请先确认。

把部署后的网址写进 `source/site.json` 的 `app`，GitHub Pages 上的登录页就会引导到完整站点。面向中国大陆用户时建议绑定自己的域名，`workers.dev` 在大陆的连通性不稳定。

## 免费额度内的边界

2027 年 1 月 1 日查阅 Cloudflare 文档：免费版每天 10 万次请求、每次 10 毫秒 CPU、单个数据库 500 MB、单个静态文件 25 MiB。对应的设计：

- 密码的 60 万次 PBKDF2 在浏览器里完成，服务端只做一次摘要。服务端因此无法检查密码强度，由登录页检查。
- 单篇文档上限 10 万字，导入更长的文件会自动拆分。本机测得 10 万字建索引约 7 毫秒 CPU，线上没有测过。
- 38 MB 的离线包不上传，下载链接指向 GitHub Pages。

## 数据与恢复

- D1 自带时间点恢复，免费版保留 7 天：`npx wrangler d1 time-travel restore v-csdn --timestamp=…`
- 整库导出需要带 `--compatibility=sqlite3_cli_only`，因为用到了全文索引。这种导出只能用 SQLite 打开，不能直接导回 D1。
- 用户可以在账号页导出自己的私人资料。
- 代码回退：`npx wrangler rollback -c ../wrangler.jsonc`。本版是第一个数据库结构，回到 8.1 不需要改动数据库。

## AI 接入

`/mcp` 是 MCP 接口，兼容 2026-07-28 版和 2025 年的三个版本。令牌在“知识库 › AI 访问”里创建，只能访问勾选的知识库，提交的内容一律待审。`/llms.txt` 是不需要令牌的课程目录。

## 测试

`npm test` 在本机 workerd 里启动真实的 Worker 和 D1，跑 19 项，其中 4 项用官方 MCP SDK 连接。测试用的模型是替身，只验证调用流程和引用核对，不代表任何模型的质量。

## 目前没有的

邮件找回密码、第三方登录、两步验证、PDF 导入、图片附件、单点登录。需要严格合规的企业场景请先补齐这些再使用。
