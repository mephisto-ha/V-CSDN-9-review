// 生成 docs/coverage.md。数字由脚本统计，“已改”“缺口”为人工填写。
import { readFileSync, writeFileSync } from "node:fs"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url), R = new URL("../", import.meta.url), J = (f) => JSON.parse(readFileSync(new URL(f, R))), D = J("courses.json"), A = J("../docs/audit.json"), map = J("link-map.json"), rep = require("../repair.cjs"), prose = rep(D), C = D.content;
const M = { // [人工核对的位置, 本次改动, 剩余缺口]
  hw: ["hw.28–hw.31", "新增对象对照、采样推演、更换接口三个页面；课内文件可追踪位号和引脚", "没有上板实测。专利交底书、ESP32 板级验证、现行打样报价没有补"],
  eng: ["eng.18", "新增退款推演与库存 SQL 变异试验，可导出改动说明", "没有启动原项目。前端、缓存、队列、监控、回滚没有按业务重排；接单报价案例没有新增"],
  aiapp: ["aiapp.16", "新增权限、阈值、引用三处可执行对照和验收用例；本站知识库可实际验收", "AgentScope 单智能体与多智能体的同条件对比没有做，缺可用的模型额度"],
  art: ["art.9、art.11", "新增改版工具，按测量决定文字位置，导出可编辑 SVG", "商业设计案例仍是 31 项外链加分析，没有收录改稿原图；文学段落练习没有新增"],
  research: ["论文页 CodeSync", "更正代码仓库地址；新增两版本对跑试验（11 段，实际运行）", "其余 6 篇论文没有补数据或代码路径；导师联系、署名、经费的具名复盘没有新增"],
  c: ["c.1、c.3", "恢复 2 张丢失的插图", "没有逐课精读"], app: ["app.19", "Flutter 文档链接恢复到真实域名；还原 CI/CD 步骤的平台标注", "没有逐课精读"], rust: ["rust.5", "书内互链改为站内跳转", "没有逐课精读"],
  mlsys: ["mlsys.32–34 只查结构", "锁定 vLLM v0.8.5 的提交号；恢复 1 张插图", "卡型、租价与出口政策仍停在 2026 年 1 月的记录，没有更新"], llm: ["llm.37、llm.38 只查结构", "Hugging Face 课程链接恢复", "llm.4、llm.5 正文各不到 250 字，上游以视频为主；没有新增评测或训练实测"],
  sec: ["sec.45–48 只查结构", "无内容改动", "合规服务的客户要求、报价与交付样本没有新增；告警复核的同条件对比没有做"], biz: ["biz.7 只查结构", "无内容改动", "国内小型业务的公开需求、报价和成本没有新增"], career: ["无", "无内容改动", "有实际入口的平台、准入与申请流程没有核实"], game: ["game.21 只查结构", "锁定 Godot 示例与文档的提交号", "没有在引擎里运行；试玩反馈和导出没有补"],
};
const ids = {}, rows = [], count = (l) => l.length; for (const t of C.course.tracks) { const l = t.stages.flatMap((s) => s.l), key = new Set(l), links = l.flatMap((k) => Object.values(map[k] || {})), m = M[t.id] || ["无", "", "没有逐课精读，也没有新增站内操作或作品"], fix = l.filter((k) => prose.includes(k)); const auto = [fix.length && `还原 ${prose.filter((p) => key.has(p)).length} 段被误当成代码的正文`, links.length && `改写 ${links.length} 个链接`, links.filter((x) => x[0] === "/").length && `其中 ${links.filter((x) => x[0] === "/").length} 个转为站内`].filter(Boolean).join("，"); rows.push(`| ${t.n} | ${l.length} | ${m[0]} | ${[m[1], auto].filter(Boolean).join("；") || "结构检查通过，无改动"} | ${m[2]} |`); }
const s = A.sum; writeFileSync(new URL("../docs/coverage.md", R), `# 9.0 覆盖表

日期 ${A.at}，基于提交 eafb87e7f750e146fe6b67e016dcac0b7d3ff11d。

**全部 ${s.课序位置} 个位置都做过结构检查**：课号、正文是否存在、图片、链接格式、来源标识、项目课的页签与行号。**人工打开核对过内容的只有下表“人工打开核对”一列**，其余课程没有精修，不能算作 665 课全部更新。

## 检查范围与结果

| 项目 | 数量 | 结果 |
|---|---|---|
| 课序位置与独立条目 | ${s.课序位置} / ${s.独立条目} | 没有缺失；${s.跨位置复用} 篇跨方向复用，按引用处理 |
| 图片引用 | ${s.图片引用} | 没有缺图；从上游找回 9 张转换时丢失的插图，其中 2 张原为动图，改成了静态首帧 |
| 误当成代码的正文 | ${s.已修正段落} 段 | 已还原为正常段落 |
| GitHub 链接 | 567 个地址 | 逐个请求，185 个 404。已按上游原文恢复、改为站内跳转或标明失效，共改写 ${s.改写链接} 处 |
| 其他域名链接 | 约 2200 个 | **没有测试**，运行环境只能访问 GitHub |
| 项目课页签与定位 | ${s.项目课} 课 ${s.页签} 个页签 | 行号和章节都能对上；补上 eng.18、aiapp.16 缺少的定位 |
| 资料包 | ${s.资料包} 个 ${s.资料包内文件} 个文件 | 页面正文与包内文件逐字一致；6 个只写标签或分支的来源已核对并锁定到提交号 |
| 没有列出来源的站内文章 | 63 篇 | 未处理，需要补写依据 |

眼界库 385 条的网址仍是凭记忆整理，没有核对，页面上已写明。六本工作室手册、书库外部资料和视频索引没有复核。

## 按方向

| 方向 | 位置 | 人工打开核对 | 本次改动 | 剩余缺口 |
|---|---|---|---|---|
${rows.join("\n")}

完整问题清单见 docs/audit.json，重新检查运行 \`node source/tools/audit.mjs\`。
`); console.log("ok");
