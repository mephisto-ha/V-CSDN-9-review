// 在本机 workerd 里启动真实的 Worker 和 D1，数据放在临时目录，测完即删。
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";
import { tmpdir } from "node:os";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "../.."), bin = path.join(root, "cloud/node_modules/.bin/wrangler");

export async function start({ assets } = {}) {
  const dir = mkdtempSync(path.join(tmpdir(), "vcsdn-")), port = 8700 + Math.floor(Math.random() * 200), calls = [];
  // 模型替身：只用来验证调用链路和引用核对，不代表任何真实模型的质量
  const model = { reply: () => "没有依据", status: 200 };
  const ai = createServer((q, r) => { let b = ""; q.on("data", (c) => (b += c)).on("end", () => { const d = JSON.parse(b); calls.push(d); r.writeHead(model.status, { "content-type": "application/json" }); r.end(JSON.stringify({ choices: [{ message: { content: model.reply(d) } }], usage: { prompt_tokens: 100, completion_tokens: 20 } })); }); });
  await new Promise((ok) => ai.listen(0, "127.0.0.1", ok));
  const conf = JSON.parse(readFileSync(path.join(root, "wrangler.jsonc"), "utf8").replace(/^\s*\/\/.*$/gm, ""));
  conf.main = path.join(root, conf.main); conf.assets.directory = assets || path.join(root, "cloud/test/public"); conf.d1_databases[0].migrations_dir = path.join(root, "cloud/migrations");
  Object.assign(conf.vars, { SETUP_CODE: "first-run", AI_BASE: `http://127.0.0.1:${ai.address().port}/v1`, AI_MODEL: "stub", AI_KEY: "k", AI_DAILY: "20" }); delete conf.$schema;
  const file = path.join(dir, "wrangler.json"); writeFileSync(file, JSON.stringify(conf));
  const env = { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "1" }, state = path.join(dir, "state");
  const m = spawnSync(bin, ["d1", "migrations", "apply", "v-csdn", "--local", "-c", file, "--persist-to", state], { env, encoding: "utf8" });
  if (m.status) throw Error(m.stdout + m.stderr);
  const p = spawn(bin, ["dev", "-c", file, "--port", String(port), "--persist-to", state, "--local", "--show-interactive-dev-session=false"], { env, detached: true });
  let out = ""; p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
  const base = "http://127.0.0.1:" + port;
  for (let i = 0; ; i++) { try { if ((await fetch(base + "/api/state")).ok) break; } catch { /* 还没起来 */ } if (i > 120) throw Error("启动失败\n" + out); await new Promise((r) => setTimeout(r, 500)); }
  return { base, model, calls, log: () => out, stop: () => { try { process.kill(-p.pid); } catch { /* 已退出 */ } ai.close(); rmSync(dir, { recursive: true, force: true }); } };
}
export async function key(name, password) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  return Buffer.from(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode("v-csdn|" + name.toLowerCase()), iterations: 600000 }, k, 256)).toString("base64url");
}
export function client(base, token) {
  let cookie = "";
  return async function call(method, url, data, headers = {}) {
    const r = await fetch(base + url, { method, headers: { ...(data ? { "content-type": "application/json" } : {}), ...(method !== "GET" && !token ? { origin: base } : {}), ...(cookie ? { cookie } : {}), ...(token ? { authorization: "Bearer " + token } : {}), ...headers }, body: data ? JSON.stringify(data) : undefined });
    const c = r.headers.get("set-cookie"); if (c) cookie = c.split(";")[0].replace(/=$/, "=x");
    const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = t; } return { s: r.status, d: j, h: r.headers };
  };
}
