// 用官方 SDK 连接。v2 客户端走 2026-07-28 无状态协议，v1 客户端走旧的 initialize 握手。
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { Client as New, StreamableHTTPClientTransport as NewT } from "@modelcontextprotocol/client";
import { Client as Old } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport as OldT } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { start, key, client } from "./start.js";
let S, token, space, secret, doc;
before(async () => {
  S = await start(); const c = client(S.base); await c("POST", "/api/register", { name: "owner", key: await key("owner", "owner long pass"), setup: "first-run" });
  const o = (await c("POST", "/api/orgs", { name: "企业" })).d; space = o.space; secret = (await c("POST", `/api/orgs/${o.id}/spaces`, { name: "机密", limited: true })).d.id;
  doc = (await c("POST", "/api/docs", { space, title: "退款规则", body: "# 退款规则\n\n微信返回成功后恢复库存。" })).d.id; await c("POST", "/api/docs", { space: secret, title: "机密", body: "代号 白鹭" });
  token = (await c("POST", "/api/tokens", { name: "助手", spaces: [space], draft: true })).d.token;
}, { timeout: 120000 });
after(() => S?.stop());
async function walk(C, T, options) {
  const c = new C({ name: "test", version: "1.0.0" }, options); await c.connect(new T(new URL(S.base + "/mcp"), { requestInit: { headers: { authorization: "Bearer " + token } } }));
  const { tools } = await c.listTools(); assert.deepEqual(tools.map((t) => t.name), ["list_spaces", "search", "read", "propose"]);
  const call = async (name, args) => { const r = await c.callTool({ name, arguments: args }); return { e: r.isError, v: r.structuredContent, t: r.content[0].text }; };
  assert.deepEqual((await call("list_spaces", {})).v.spaces.map((s) => s.id), ["curated", space]);
  const s = (await call("search", { query: "什么时候恢复库存" })).v; assert.equal(s.hits[0].id, doc); assert.ok(s.hits[0].lines[0] > 0);
  assert.equal((await call("search", { query: "白鹭" })).v.hits.length, 0, "令牌没有授权的知识库不应出现"); assert.equal((await call("search", { query: "白鹭", space: secret })).e, true);
  assert.match((await call("read", { id: doc })).v.text, /恢复库存/); assert.match((await call("read", { id: "lesson:demo" })).v.text, /测试用正文/);
  const p = (await call("propose", { space, title: "AI 草稿 " + C.name, body: "待人审核" })).v; assert.equal(p.state, "待审"); assert.equal((await call("propose", { space: "public", title: "x", body: "x" })).e, true);
  const v = c.getNegotiatedProtocolVersion?.() ?? null; await c.close(); return v;
}
test("官方 v1 SDK（initialize 握手）", async () => { await walk(Old, OldT); });
test("官方 v2 SDK，默认协商", async (t) => { t.diagnostic("协商版本 " + (await walk(New, NewT))); });
test("官方 v2 SDK，自动探测到 2026-07-28", async () => { assert.equal(await walk(New, NewT, { versionNegotiation: { mode: "auto" } }), "2026-07-28"); });
test("没有令牌只能读公开内容", async () => {
  const c = new New({ name: "anon", version: "1" }); await c.connect(new NewT(new URL(S.base + "/mcp"))); const r = await c.callTool({ name: "list_spaces", arguments: {} }); assert.deepEqual(r.structuredContent.spaces.map((s) => s.id), ["curated", "public"]);
  assert.equal((await c.callTool({ name: "read", arguments: { id: doc } })).isError, true); await c.close();
});
