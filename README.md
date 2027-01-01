# V-CSDN 9.0 · 审阅版

[课程索引](llms.txt) · [项目课示例](ai/projects/eng.18.md) · [报价底稿](https://mephisto-ha.github.io/V-CSDN-9-review/#l-biz.8) · [审阅记录](REVIEW.md)

此仓库用于临时审阅。当前发布的是静态站，个人记录存于本机。账号、企业服务和 MCP 未部署。

[打开网站](https://mephisto-ha.github.io/V-CSDN-9-review/) · [课程目录](https://mephisto-ha.github.io/V-CSDN-9-review/#learn) · [源码阅读指南](CODEMAP.md) · [使用说明](USAGE.md)

中文技术课程、工程源码、作品阅读与知识库。网页版按需加载；离线使用请打开根目录的 offline.html，双击 index.html 也会转过去。学习记录、修改稿和本机私人资料保存在当前浏览器。外部原站、视频和更新内容需要联网。

升级内容与回退办法见 [UPGRADE-9.0.md](UPGRADE-9.0.md)，各方向改了什么、还缺什么见 [覆盖表](docs/coverage.md)。

## 几个入口

- [Micropad](https://mephisto-ha.github.io/V-CSDN-9-review/#l-hw.28)　从旋转编码器的电路图定位到固件引脚和读数。
- [litemall](https://mephisto-ha.github.io/V-CSDN-9-review/#l-eng.18)　对照退款说明、接口、库存 SQL 与测试。
- [企业知识库](https://mephisto-ha.github.io/V-CSDN-9-review/#l-aiapp.16)　把采购范围与开源实现对照。两者来自独立项目。
- [馆藏作品](https://mephisto-ha.github.io/V-CSDN-9-review/#l-art.9)　对照作品的构图与明度。
- [仿真台](https://mephisto-ha.github.io/V-CSDN-9-review/#sim)　浏览器内的 AVR 固件与电路实验。

## 参与开发

从 [CODEMAP.md](CODEMAP.md) 进入。图片、视频和第三方库是 assets/ 下的独立文件，index.html、offline.html、web/、ai/ 都由构建生成，不要手改。

使用 Node.js 22.13 或更高版本，安装后运行以下命令。

```sh
cd source
npm install
npm run build
```

GitHub Pages 从 main 分支根目录发布，推送时请一并提交 index.html、offline.html、web/、ai/、llms.txt 和 assets/。

登录、公共与企业知识库、工作流和 MCP 接口需要部署到 Cloudflare，步骤见 [cloud/README.md](cloud/README.md)。

## 许可

本项目自行开发的程序代码按 [MIT](LICENSE) 开源。第三方代码、课程、译文、图片、数据集、模型资料、开源工程节选及内嵌依赖保留各自的署名和原许可。MIT 不重新授予这些材料的权利。引用或再发布前请按文件核对 [依赖许可](LICENSES.txt)、[课内项目](COURSES-8.md)、[课程出处](docs/credits.md) 和 [资料索引](SOURCES.md)。工程资料包按课内需要选取，可能不包含完整依赖。原始资料、编辑注释与计算结果的范围详见站内各课。
