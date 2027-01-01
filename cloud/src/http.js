export class Stop extends Error { constructor(status, message, data) { super(message); this.status = status; this.data = data; } }
export const need = (ok, status, message) => { if (!ok) throw new Stop(status, message); return ok; };
const SAFE = { "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "same-origin" };
export const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", ...SAFE, ...headers } });
export const now = () => Date.now();
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const rand = (n = 16) => b64(crypto.getRandomValues(new Uint8Array(n)));
export const id = () => { const a = "abcdefghijkmnpqrstuvwxyz23456789", r = crypto.getRandomValues(new Uint8Array(14)); return Array.from(r, (x) => a[x & 31]).join(""); };
export const sha = async (s) => b64(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
export function same(a, b) { const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b); let d = x.length ^ y.length; for (let i = 0; i < x.length; i++) d |= x[i] ^ (y[i % (y.length || 1)] ?? 0); return d === 0; }
export async function body(req, max = 1_500_000) {
  need((req.headers.get("content-type") || "").includes("application/json"), 415, "请求需要使用 JSON 格式");
  need(+(req.headers.get("content-length") || 0) <= max, 413, "内容太大");
  const t = await req.text(); need(t.length <= max, 413, "内容太大");
  try { const v = JSON.parse(t); need(v && typeof v === "object", 400, "请求内容不完整"); return v; } catch (e) { if (e instanceof Stop) throw e; throw new Stop(400, "请求内容不是有效的 JSON"); }
}
export const str = (v, name, max, min = 1) => {
  const s = typeof v === "string" ? v.trim() : "";
  need(s.length >= min, 400, min ? name + "不能为空" : name + "格式不对"); need(s.length <= max, 400, name + "最多 " + max + " 个字符"); return s;
};
export const parse = (s, d) => { try { return JSON.parse(s) ?? d; } catch { return d; } };
// 计数限制。窗口内超过 max 次返回 false。
export async function allow(db, key, max, ms) {
  const t = now();
  const r = await db.prepare("INSERT INTO limits (k, n, until) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN until < ?3 THEN 1 ELSE n + 1 END, until = CASE WHEN until < ?3 THEN ?2 ELSE until END RETURNING n").bind(key, t + ms, t).first();
  return r.n <= max;
}
export const log = (db, who, action, target = "", detail = "", org = null, space = null) => db.prepare("INSERT INTO audit (org_id, space_id, actor_id, via, action, target, detail, created) VALUES (?,?,?,?,?,?,?,?)")
  .bind(org, space, who?.user?.id ?? null, who?.token ? "令牌 " + who.token.name : who?.via || "web", action, String(target).slice(0, 200), String(detail).slice(0, 500), now());
// 批处理里的前置条件。条件不成立时触发约束错误，整批回滚，避免两个人同时操作造成半成品。
export const guard = (db, cond, ...args) => db.prepare("INSERT INTO limits (k, n, until) SELECT 'guard', NULL, 0 WHERE NOT EXISTS (" + cond + ")").bind(...args);
export async function atomic(db, list, message) { try { return await db.batch(list); } catch (e) { if (/limits\.n|UNIQUE/.test(e.message)) throw new Stop(409, message); throw e; } }
