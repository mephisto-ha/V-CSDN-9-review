// 在真实的本地 Worker 上跑一次“检索、模板起草、核对、审批改稿、写入”，导出记录供静态站展示。
import { writeFileSync } from "node:fs";
import { start, key, client } from "./start.js";
const S = await start();
try {
  const a = client(S.base), b = client(S.base), ok = (r) => { if (r.s !== 200) throw Error(JSON.stringify(r.d)); return r.d; };
  ok(await a("POST", "/api/register", { name: "lin", display: "林主管", key: await key("lin", "sample pass 1"), setup: "first-run" })); ok(await b("POST", "/api/register", { name: "zhou", display: "周客服", key: await key("zhou", "sample pass 2") }));
  const o = ok(await a("POST", "/api/orgs", { name: "示例商城" })), i = ok(await a("POST", `/api/orgs/${o.id}/invites`, { role: "editor" })); ok(await b("POST", "/api/orgs/join", { code: i.code }));
  ok(await a("POST", "/api/docs", { space: o.space, title: "退款规则（示例）", body: "# 退款规则\n\n## 申请条件\n\n付款后、发货前的订单可以全额退款。已发货的订单走退货流程。\n\n## 库存与优惠券\n\n支付平台返回退款成功之后才恢复库存和优惠券，按退款单号只执行一次。\n\n## 时限\n\n客服在 24 小时内处理退款申请。" }));
  const f = ok(await b("POST", "/api/flows", { org: o.id, name: "客服答复草稿", def: { inputs: [{ key: "q", label: "客户的问题" }], steps: [{ type: "search", name: "查规则", spaces: [o.space], query: "{{input.q}}", k: 3, empty: "stop" }, { type: "draft", name: "套用模板", mode: "template", prompt: "您好，关于“{{input.q}}”：\n\n（答复正文）\n\n依据：\n\n{{search}}" }, { type: "check", name: "核对答复", must: ["您好"], ban: ["（答复正文）", "保证到账"] }, { type: "approve", name: "主管审批", role: "admin" }, { type: "write", name: "归档", space: o.space, title: "答复 {{input.q}}" }] } }));
  const r = ok(await b("POST", `/api/flows/${f.id}/run`, { input: { q: "付款了还没发货，能全额退款吗" } })); let v = ok(await a("GET", "/api/runs/" + r.id));
  ok(await a("POST", `/api/runs/${r.id}/act`, { act: "approve", rev: v.run.rev, note: "补上正文，引用保留", draft: v.run.draft.replace("（答复正文）", "您的订单还没有发货，可以全额退款。请在订单详情里点“申请退款”，我们会在 24 小时内处理。") })); v = ok(await a("GET", "/api/runs/" + r.id));
  writeFileSync(new URL("../../source/flow-sample.json", import.meta.url), JSON.stringify({ at: new Date().toISOString().slice(0, 10), run: { name: v.run.name, status: v.run.status, steps: v.run.steps.map(({ type, name }) => ({ type, name })), inputs: v.run.inputs, input: v.run.input }, log: v.log.map(({ id, ...l }) => l) }, null, 1)); console.log(v.run.status, v.log.map((l) => l.type + ":" + l.status).join(" "));
} finally { S.stop(); }
