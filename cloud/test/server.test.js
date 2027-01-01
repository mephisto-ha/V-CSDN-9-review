import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { start, key, client } from "./start.js";
let S, boss, ed, view, out, anon, org, all, secret; const keys = {};
const reg = async (c, name, extra = {}) => { keys[name] = await key(name, name + " long pass"); return c("POST", "/api/register", { name, key: keys[name], ...extra }); };
const ok = (r, s = 200) => { assert.equal(r.s, s, JSON.stringify(r.d)); return r.d; };
const REFUND = "# 退款规则\n\n## 申请条件\n\n付款后 7 天内、尚未发货的订单可以全额退款。\n\n## 库存\n\n微信返回退款成功之后才恢复库存，恢复动作按订单号只执行一次。\n\n## 时限\n\n客服需要在 24 小时内处理退款申请。\n";
before(async () => {
  S = await start(); [boss, ed, view, out, anon] = Array.from({ length: 5 }, () => client(S.base));
  ok(await reg(boss, "老板", { setup: "first-run" })); ok(await reg(ed, "editor")); ok(await reg(view, "viewer")); ok(await reg(out, "outsider"));
  org = ok(await boss("POST", "/api/orgs", { name: "测试企业" })); all = org.space;
  for (const [c, role] of [[ed, "editor"], [view, "viewer"]]) { const i = ok(await boss("POST", `/api/orgs/${org.id}/invites`, { role, uses: 1 })); ok(await c("POST", "/api/orgs/join", { code: i.code })); if (role === "viewer") ok(await out("POST", "/api/orgs/join", { code: i.code }), 403); }
  secret = ok(await boss("POST", `/api/orgs/${org.id}/spaces`, { name: "薪酬", limited: true })).id;
}, { timeout: 120000 });
after(() => S?.stop());

test("账号：重名、错误密码、初始化口令只能用一次、会话退出", async () => {
  ok(await reg(client(S.base), "EDITOR"), 409); ok(await reg(client(S.base), "x2", { setup: "first-run" }), 409); ok(await reg(client(S.base), "x3", { setup: "wrong" }), 403);
  const c = client(S.base); const a = await c("POST", "/api/login", { name: "editor", key: "bad" }), b = await c("POST", "/api/login", { name: "nobody", key: "bad" });
  assert.equal(a.s, 401); assert.deepEqual(a.d, b.d, "账号存在与否的提示应当一致");
  const r = await c("POST", "/api/login", { name: "editor", key: keys.editor }); ok(r); assert.match(r.h.get("set-cookie"), /HttpOnly; SameSite=Lax/);
  assert.equal(ok(await c("GET", "/api/state")).user.name, "editor"); ok(await c("POST", "/api/logout", {})); assert.equal(ok(await c("GET", "/api/state")).user, null);
});
test("账号：连续试错会被限制，别的来源错误不会被跨站利用", async () => {
  const c = client(S.base); let last; for (let i = 0; i < 9; i++) last = await c("POST", "/api/login", { name: "outsider", key: "bad" + i }); assert.equal(last.s, 429);
  ok(await ed("POST", "/api/docs", { space: all, title: "x", body: "x" }, { origin: "https://evil.example" }), 403);
  const r = await fetch(S.base + "/api/docs", { method: "POST", headers: { "content-type": "text/plain" }, body: "{}" }); assert.equal(r.status, 403);
});
test("权限：企业资料对外人不可见，名单外成员看不到受限知识库", async () => {
  const d = ok(await boss("POST", "/api/docs", { space: secret, title: "薪酬表", body: "工程师月薪区间 保密代号 青鸟计划" })), n = ok(await ed("POST", "/api/docs", { space: all, title: "退款规则", body: REFUND }));
  assert.equal(n.pending, false);
  for (const c of [out, anon]) { ok(await c("GET", "/api/docs/" + n.id), 404); ok(await c("GET", "/api/docs?space=" + all), 404); assert.equal(ok(await c("GET", "/api/search?q=" + encodeURIComponent("退款库存"))).hits.length, 0); }
  for (const c of [ed, view]) { ok(await c("GET", "/api/docs/" + d.id), 404); assert.equal(ok(await c("GET", "/api/search?q=" + encodeURIComponent("青鸟计划"))).hits.length, 0); assert.equal(ok(await c("GET", `/api/search?q=${encodeURIComponent("青鸟计划")}&spaces=${secret}`)).hits.length, 0); }
  assert.equal(ok(await boss("GET", "/api/search?q=" + encodeURIComponent("青鸟计划"))).hits.length, 1);
  ok(await view("POST", "/api/docs", { space: all, title: "x", body: "x" }), 403); ok(await view("PUT", "/api/docs/" + n.id, { title: "x", body: "x", last: 1 }), 403); ok(await view("DELETE", "/api/docs/" + n.id), 403); ok(await view("GET", "/api/audit?org=" + org.id), 403);
});
test("权限：移出名单或企业后立刻失效", async () => {
  const me = ok(await ed("GET", "/api/state")).user.id; ok(await boss("POST", `/api/spaces/${secret}/access`, { user: me, role: "viewer" }));
  assert.equal(ok(await ed("GET", "/api/search?q=" + encodeURIComponent("青鸟计划"))).hits.length, 1);
  ok(await boss("POST", `/api/spaces/${secret}/access`, { user: me, role: "none" })); assert.equal(ok(await ed("GET", "/api/search?q=" + encodeURIComponent("青鸟计划"))).hits.length, 0);
  const outId = ok(await boss("GET", "/api/state")).user.id; ok(await boss("POST", `/api/orgs/${org.id}/members`, { user: outId, role: "editor" }), 409);
});
test("检索：命中给出标题路径和行号，行号与原文一致；无关问题判定为依据不足", async () => {
  const r = ok(await view("GET", "/api/search?q=" + encodeURIComponent("什么时候恢复库存"))); assert.ok(r.enough); const h = r.hits[0]; assert.match(h.heading, /库存/);
  assert.equal(REFUND.split("\n").slice(h.from - 1, h.to).join("\n").trim(), h.text.trim());
  assert.equal(ok(await view("GET", "/api/search?q=" + encodeURIComponent("年会抽奖几点开始"))).enough, false);
  for (const q of ['" OR 1=1 --', "NEAR(a b)", "*", "退款 AND NOT 库存", "'); DROP TABLE docs;"]) ok(await view("GET", "/api/search?q=" + encodeURIComponent(q)));
});
test("版本：同时修改会被拒绝，旧版本可以恢复，检索跟随生效版本", async () => {
  const n = ok(await ed("POST", "/api/docs", { space: all, title: "发货规则", body: "每天 16 点截单，代号 甲方案。" }));
  const [a, b] = await Promise.all([boss("PUT", "/api/docs/" + n.id, { title: "发货规则", body: "每天 18 点截单，代号 乙方案。", last: 1 }), ed("PUT", "/api/docs/" + n.id, { title: "发货规则", body: "每天 20 点截单。", last: 1 })]);
  assert.deepEqual([a.s, b.s].sort(), [200, 409]);
  ok(await ed("POST", `/api/docs/${n.id}/restore`, { version: 1 })); const d = ok(await ed("GET", "/api/docs/" + n.id)); assert.equal(d.doc.version, 3); assert.match(d.view.body, /甲方案/); assert.deepEqual(d.versions.map((v) => v.state), ["live", "old", "old"]);
  assert.match(ok(await ed("GET", "/api/search?q=" + encodeURIComponent("截单 甲方案"))).hits[0].text, /16 点/);
});
test("公共知识库：投稿要写出处和许可，审核通过才公开", async () => {
  ok(await anon("POST", "/api/docs", { space: "public", title: "x", body: "x" }), 401); ok(await out("POST", "/api/docs", { space: "public", title: "投稿", body: "正文" }), 400);
  const n = ok(await out("POST", "/api/docs", { space: "public", title: "示波器探头补偿", body: "方波校准时调整补偿电容。", source: { own: "1", license: "CC BY 4.0", url: "javascript:alert(1)" } })); assert.equal(n.pending, true);
  ok(await anon("GET", "/api/docs/" + n.id), 404); ok(await ed("GET", "/api/docs/" + n.id), 404); assert.equal(ok(await out("GET", "/api/docs/" + n.id)).view.state, "pending"); assert.equal(ok(await out("GET", "/api/docs/" + n.id)).doc.source.url, undefined);
  ok(await out("POST", `/api/docs/${n.id}/review`, { version: 1, approve: true }), 403); ok(await boss("POST", `/api/docs/${n.id}/review`, { version: 1, approve: true }));
  assert.match(ok(await anon("GET", "/api/docs/" + n.id)).view.body, /方波/); assert.equal(ok(await anon("GET", "/api/search?q=" + encodeURIComponent("探头补偿"))).hits.length, 1);
  const m = ok(await ed("PUT", "/api/docs/" + n.id, { title: "示波器探头补偿", body: "被改掉的内容", last: 1 })); assert.equal(m.pending, true); assert.match(ok(await anon("GET", "/api/docs/" + n.id)).view.body, /方波/); ok(await out("PUT", "/api/docs/" + n.id, { title: "x", body: "抢占待审", last: 2 }), 409);
  ok(await anon("GET", `/api/docs/${n.id}?version=2`), 403); ok(await boss("POST", `/api/docs/${n.id}/review`, { version: 2, approve: false, note: "没有依据" })); assert.match(ok(await anon("GET", "/api/docs/" + n.id)).view.body, /方波/);
});
test("问答：逐句核对引用，编造的数字和编号会被标出；无依据时不调用模型", async () => {
  const at = (d, t) => d.messages[1].content.split("\n\n[").findIndex((x) => x.includes(t)) + 1; // 找到真正含有该事实的片段编号
  S.model.reply = (d) => `付款后 7 天内未发货可以全额退款 [${at(d, "7 天内")}]。客服需在 48 小时内处理 [${at(d, "24 小时")}]。退款会收 5% 手续费。详见附件 [9]。`;
  const r = ok(await ed("POST", "/api/ask", { q: "退款申请的条件和处理时限", spaces: [all] })); assert.deepEqual(r.checks.map((c) => c.ok), [true, false, false, false]); assert.match(r.checks[1].why, /48/); assert.match(r.checks[3].why, /9/);
  const n = S.calls.length, no = ok(await ed("POST", "/api/ask", { q: "年会抽奖几点开始" })); assert.equal(no.refused, true); assert.equal(S.calls.length, n); ok(await anon("POST", "/api/ask", { q: "退款" }), 401);
});
test("AI 令牌：范围受限，只能提交草稿，撤销立即生效", async () => {
  ok(await ed("POST", "/api/tokens", { name: "越权", spaces: [secret] }), 403); const ro = ok(await ed("POST", "/api/tokens", { name: "只读", spaces: [all] })), rw = ok(await ed("POST", "/api/tokens", { name: "起草", spaces: [all], draft: true })), R = client(S.base, ro.token), W = client(S.base, rw.token);
  const sp = ok(await R("GET", "/api/spaces")).spaces.map((s) => s.id); assert.deepEqual(sp, [all]); ok(await R("POST", "/api/docs", { space: all, title: "x", body: "x" }), 403); ok(await W("POST", "/api/tokens", { name: "套娃", spaces: [all] }), 403); ok(await W("GET", "/api/export"), 403);
  const d = ok(await W("POST", "/api/docs", { space: all, title: "AI 草稿", body: "代号 白鹭" })); assert.equal(d.pending, true); assert.equal(ok(await ed("GET", "/api/search?q=" + encodeURIComponent("白鹭"))).hits.length, 0); ok(await W("POST", `/api/docs/${d.id}/review`, { version: 1, approve: true }), 403);
  ok(await ed("POST", `/api/docs/${d.id}/review`, { version: 1, approve: true })); assert.equal(ok(await ed("GET", "/api/search?q=" + encodeURIComponent("白鹭"))).hits.length, 1); ok(await ed("POST", "/api/tokens/revoke", { id: rw.id })); ok(await W("GET", "/api/spaces"), 401);
  assert.ok(!JSON.stringify(ok(await ed("GET", "/api/tokens"))).includes(ro.token));
});
const flow = (extra = []) => ({ inputs: [{ key: "q", label: "客户问题" }], steps: [{ type: "search", name: "查规则", spaces: [all], query: "{{input.q}}", empty: "stop" }, { type: "draft", name: "起草", mode: "ai", prompt: "问题：{{input.q}}\n依据：\n{{search}}" }, { type: "check", name: "核对", cites: true, ban: ["保证到账"] }, { type: "approve", name: "主管审批", role: "admin", other: true }, { type: "write", name: "归档", space: all, title: "答复 {{input.q}}" }, ...extra] });
test("工作流：没有审批不能写入；起草、核对、审批、写入、撤回全程有记录", async () => {
  const bad = flow(); bad.steps.splice(3, 1); ok(await ed("POST", "/api/flows", { org: org.id, name: "无审批", def: bad }), 400); ok(await view("POST", "/api/flows", { org: org.id, name: "x", def: flow() }), 403);
  const f = ok(await ed("POST", "/api/flows", { org: org.id, name: "客服答复", def: flow() })); S.model.reply = () => "未发货的订单可以全额退款 [1]。";
  const r = ok(await ed("POST", `/api/flows/${f.id}/run`, { input: { q: "未发货能不能全额退款" } })); assert.equal(r.status, "waiting"); const see = ok(await ed("GET", "/api/runs/" + r.id)); assert.equal(see.can.approve, false); ok(await ed("POST", `/api/runs/${r.id}/act`, { act: "approve", rev: see.run.rev }), 403); ok(await out("GET", "/api/runs/" + r.id), 404);
  const v = ok(await boss("GET", "/api/runs/" + r.id)); assert.equal(v.can.approve, true); assert.match(S.calls.at(-1).messages[1].content, /7 天内/);
  const two = await Promise.all([1, 2].map(() => boss("POST", `/api/runs/${r.id}/act`, { act: "approve", rev: v.run.rev, draft: v.run.draft + "\n\n如需帮助请联系客服。" }))); assert.deepEqual(two.map((x) => x.s).sort(), [200, 409], "重复点击只能成功一次");
  const done = ok(await boss("GET", "/api/runs/" + r.id)); assert.equal(done.run.status, "done"); assert.ok(done.log.some((l) => l.detail.before && l.detail.after)); const doc = ok(await ed("GET", "/api/docs/" + done.run.written.doc)); assert.match(doc.view.body, /联系客服/); assert.match(doc.view.via, /工作流/);
  assert.equal(ok(await ed("GET", "/api/docs?space=" + all)).docs.filter((d) => d.title.startsWith("答复")).length, 1); ok(await boss("POST", `/api/runs/${r.id}/act`, { act: "undo", rev: done.run.rev })); ok(await ed("GET", "/api/docs/" + done.run.written.doc), 404); ok(await boss("POST", `/api/runs/${r.id}/act`, { act: "undo", rev: done.run.rev + 1 }), 409);
});
test("工作流：无依据就停，模型出错可从原步骤重试，退回要写原因", async () => {
  const f = ok(await boss("POST", "/api/flows", { org: org.id, name: "答复二", def: flow() })); const n = S.calls.length; const e = ok(await ed("POST", `/api/flows/${f.id}/run`, { input: { q: "年会抽奖几点开始" } })); assert.equal(e.status, "stopped"); assert.equal(S.calls.length, n);
  S.model.status = 500; const r = ok(await ed("POST", `/api/flows/${f.id}/run`, { input: { q: "退款申请多久处理" } })); assert.equal(r.status, "failed"); S.model.status = 200; S.model.reply = () => "48 小时内处理 [1]。";
  let v = ok(await ed("GET", "/api/runs/" + r.id)); ok(await ed("POST", `/api/runs/${r.id}/act`, { act: "retry", rev: v.run.rev })); v = ok(await boss("GET", "/api/runs/" + r.id)); assert.equal(v.run.status, "waiting"); assert.match(v.run.check, /48/); assert.deepEqual(v.log.map((l) => l.status), ["done", "failed", "retry", "done", "warn", "waiting"]);
  ok(await boss("POST", `/api/runs/${r.id}/act`, { act: "reject", rev: v.run.rev }), 400); ok(await boss("POST", `/api/runs/${r.id}/act`, { act: "reject", rev: v.run.rev, note: "时限写错" })); assert.equal(ok(await ed("GET", "/api/runs/" + r.id)).run.status, "stopped");
});
test("长文：10 万字以内可写入并检索，超出会拒绝", async () => {
  const body = "## 第一节\n\n" + "库存盘点说明文字。".repeat(11000) + "\n\n唯一标记 海盐柠檬"; ok(await ed("POST", "/api/docs", { space: all, title: "长文", body })); assert.equal(ok(await ed("GET", "/api/search?q=" + encodeURIComponent("海盐柠檬"))).hits.length, 1); ok(await ed("POST", "/api/docs", { space: all, title: "过长", body: "字".repeat(100001) }), 400);
});
test("账号：导出、唯一所有者不能注销、注销后资料清除", async () => {
  const c = client(S.base); ok(await reg(c, "leaver")); const sp = ok(await c("GET", "/api/spaces")).spaces.find((s) => s.kind === "private").id; ok(await c("POST", "/api/docs", { space: sp, title: "日记", body: "私人内容" })); assert.equal(ok(await c("GET", "/api/export")).docs[0].body, "私人内容");
  ok(await boss("POST", "/api/account/delete", { key: keys["老板"] }), 409); ok(await c("POST", "/api/account/delete", { key: "bad" }), 403); ok(await c("POST", "/api/account/delete", { key: keys.leaver })); ok(await c("POST", "/api/login", { name: "leaver", key: keys.leaver }), 401);
});
test("账号：重置码只能用一次，使用后旧会话与令牌失效；管理员只能用部署口令", async () => {
  const c = client(S.base); ok(await reg(c, "forgetful")); const sp = ok(await c("GET", "/api/spaces")).spaces[0].id, t = ok(await c("POST", "/api/tokens", { name: "t", spaces: [sp] })); ok(await ed("POST", "/api/admin/reset", { name: "forgetful" }), 403); ok(await boss("POST", "/api/admin/reset", { name: "老板" }), 403);
  const r = ok(await boss("POST", "/api/admin/reset", { name: "forgetful" })), n = client(S.base), k = await key("forgetful", "a new long pass"); ok(await n("POST", "/api/reset", { name: "forgetful", code: "wrong", key: k }), 403); ok(await n("POST", "/api/reset", { name: "forgetful", code: r.code, key: k })); ok(await client(S.base)("POST", "/api/reset", { name: "forgetful", code: r.code, key: k }), 403);
  assert.equal(ok(await c("GET", "/api/state")).user, null); ok(await client(S.base, t.token)("GET", "/api/spaces"), 401); ok(await client(S.base)("POST", "/api/login", { name: "forgetful", key: k })); ok(await client(S.base)("POST", "/api/reset", { name: "老板", code: "wrong", key: keys["老板"] }), 403); ok(await boss("POST", "/api/reset", { name: "老板", code: "first-run", key: keys["老板"] }));
});
test("审计：企业管理员能查到写入、审批和 AI 提交", async () => { const a = ok(await boss("GET", "/api/audit?org=" + org.id)).log.map((l) => l.action); for (const x of ["新建文档", "批准工作流", "工作流写入", "撤回工作流写入", "提交待审文档", "通过审核", "退回工作流"]) assert.ok(a.includes(x), x); });
