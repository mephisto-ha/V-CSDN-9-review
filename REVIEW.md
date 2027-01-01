# V-CSDN 9.0 审阅版

这是临时公开副本，原 8.1 版本未被覆盖。仓库下线后本页的在线入口会失效。完整离线版为根目录的 offline.html。若再次部署，请修改 source/site.json 中的静态站地址并重新构建，文档中的站点与仓库链接也要同步更新。

## 从这里读

- [源码导读](CODEMAP.md) 对照界面找代码。构建用 Node.js 22.13 以上版本，在 source 下执行 `npm ci` 和 `npm run build`。网页、离线文件和课程索引来自同一套源码。
- [按方向读课程](llms.txt) 或读取 [ai/index.json](ai/index.json)。按 at 课号定位，p 是相对于仓库根目录的 Markdown 路径。665 个课序位置对应 623 个独立条目。38 节项目课带有 project 标记。项目导读按课内原件整理，互动界面保留在网站里。
- [商城退款](ai/projects/eng.18.md) 可查到支付调用、状态更新、库存操作和测试文件。检查测试中实际写了什么断言。不同仓库的资料有各自的来源。
- [定制开发报价](https://mephisto-ha.github.io/V-CSDN-9-review/#l-biz.8) 中的「报价底稿」支持填写交付范围、人工与直接成本。预算可留空，导出 Markdown 或存入本机私人知识库。公开报价不代填成本。计算入口在 [estimate.jsx](source/estimate.jsx)。
- [绘画构图](ai/projects/art.9.md) 中可对照作品、作者、馆藏和课内图像。在网页里切换灰度和同步缩放。[文学原作](ai/projects/art.8.md) 标出篇目和文本来源，校勘情况见 USAGE.md。

## 范围

课内索引在网页与离线版均可下载。启动时会重试一次目录请求。项目笔记保存完整的代码引用行，兼容旧版截短记录。公开仓库不带个人学习进度、私人知识库或访问凭据。GitHub Pages 只提供静态页面，cloud/ 是可选服务源码，当前没有部署云端账号、团队知识库或 MCP。

[原版覆盖记录](docs/coverage.md) 保留了 9.0 作者报告的检查范围。当前版本没有逐条重新核实眼界库和外站链接。索引中缺少出处的条目不应作为已经核实的原始资料。项目包是课程选编，完整依赖和原始许可请按 [资料目录](COURSES-8.md) 核查。

浏览器测试入口为 [tests/site.test.cjs](tests/site.test.cjs)，在仓库根目录运行 `node --test tests/site.test.cjs`。可用 PLAYWRIGHT 指定 Playwright 模块路径、VC_BROWSER 指定 Chromium 可执行文件。测试涉及浏览器交互、备份兼容、离线版与索引，不覆盖第三方工程实机运行。