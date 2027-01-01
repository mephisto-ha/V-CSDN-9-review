import { Stop, need, json, now, rand, id, sha, same, str, parse, allow, log } from "./http.js";

// 密码在浏览器里做 60 万次 PBKDF2，服务端只收到派生结果，再加随机盐存 SHA-256。
// 免费版 Worker 每次只有 10 ms CPU，慢哈希放在服务端会超时。拿到数据库的人仍要对每个猜测做 60 万次计算，
// 也不能拿库里的值直接登录。代价是服务端无法检查密码强度，由登录页检查。
const DAY = 864e5, LIFE = 30 * DAY;
const KEY = /^[A-Za-z0-9_-]{43}$/;
const NAME = /^[\p{L}\p{N}][\p{L}\p{N}_.-]{1,23}$/u;
const COOKIE = "vcsdn";

const setCookie = (req, value, age) => `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${new URL(req.url).protocol === "https:" ? "; Secure" : ""}`;
const show = (u) => ({ id: u.id, name: u.name, display: u.display, role: u.role });
const ip = (req) => req.headers.get("cf-connecting-ip") || "local";

export async function identify(req, db) {
  const auth = req.headers.get("authorization") || "";
  if (auth) {
    const raw = auth.replace(/^Bearer\s+/i, "");
    const t = await db.prepare("SELECT t.*, u.name uname, u.display, u.role, u.status FROM tokens t JOIN users u ON u.id = t.user_id WHERE t.hash = ?").bind(await sha(raw)).first();
    if (!t || t.revoked || t.expires < now() || t.status !== "active") throw new Stop(401, "访问令牌无效、已撤销或已过期");
    return { via: "token", user: { id: t.user_id, name: t.uname, display: t.display, role: "user" }, token: { id: t.id, name: t.name, spaces: parse(t.spaces, []), draft: !!t.draft } };
  }
  const m = new RegExp("(?:^|;\\s*)" + COOKIE + "=([A-Za-z0-9_-]+)").exec(req.headers.get("cookie") || "");
  if (!m) return { via: "web", user: null };
  const hash = await sha(m[1]);
  const s = await db.prepare("SELECT s.expires, u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.hash = ?").bind(hash).first();
  if (!s || s.expires < now() || s.status !== "active") return { via: "web", user: null };
  return { via: "web", user: show(s), session: hash };
}
// 网页会话的写操作必须来自本站页面
export function sameSite(req, who) {
  if (who.via === "token") return;
  const o = req.headers.get("origin");
  need(o && new URL(o).host === new URL(req.url).host, 403, "请求来源不是本站页面");
}
async function open(req, db, user, extra = []) {
  const raw = rand(32), t = now();
  await db.batch([...extra, db.prepare("INSERT INTO sessions (hash, user_id, created, expires, agent) VALUES (?,?,?,?,?)").bind(await sha(raw), user.id, t, t + LIFE, (req.headers.get("user-agent") || "").slice(0, 160)),
    db.prepare("DELETE FROM sessions WHERE user_id = ? AND expires < ?").bind(user.id, t)]);
  return json({ user: show(user) }, 200, { "set-cookie": setCookie(req, raw, LIFE / 1000) });
}

export const routes = {
  "GET /api/state": async ({ env, db, who }) => {
    const admin = await db.prepare("SELECT 1 x FROM users WHERE role = 'admin' LIMIT 1").first();
    return json({ user: who.user, register: env.REGISTER || "open", setup: !admin && !!env.SETUP_CODE, hasAdmin: !!admin, ai: !!(env.AI_BASE && env.AI_KEY && env.AI_MODEL), model: env.AI_MODEL || "" });
  },
  "POST /api/register": async ({ req, env, db, data }) => {
    const name = str(data.name, "账号名", 24, 2), display = str(data.display || name, "显示名", 24);
    need(NAME.test(name), 400, "账号名用 2 到 24 个文字、数字、点或横线，以文字或数字开头");
    need(KEY.test(data.key || ""), 400, "密码没有正确处理，请刷新页面再试");
    need(await allow(db, "reg:" + ip(req), 10, 36e5), 429, "这个网络一小时内注册次数过多，请稍后再试");
    const mode = env.REGISTER || "open", setup = !!data.setup;
    let role = "user", invite = null;
    if (setup) {
      need(env.SETUP_CODE && same(String(data.setup), env.SETUP_CODE), 403, "初始化口令不对");
      need(!(await db.prepare("SELECT 1 x FROM users WHERE role = 'admin' LIMIT 1").first()), 409, "管理员已经存在");
      role = "admin";
    } else if (data.invite) invite = await checkInvite(db, data.invite);
    else need(mode === "open", 403, mode === "invite" ? "目前需要企业邀请码才能注册" : "目前没有开放注册");
    const salt = rand(16), user = { id: id(), name, display, role }, t = now(), space = id();
    const extra = [
      db.prepare("INSERT INTO users (id, name, display, salt, hash, role, created) VALUES (?,?,?,?,?,?,?)").bind(user.id, name, display, salt, await sha(salt + data.key), role, t),
      db.prepare("INSERT INTO spaces (id, kind, owner_id, name, brief, created) VALUES (?, 'private', ?, '私人知识库', '只有你能看到', ?)").bind(space, user.id, t),
      log(db, { user }, "注册账号", name),
      ...(invite ? joinOrg(db, invite, user) : []),
    ];
    try { return await open(req, db, user, extra); } catch (e) { if (/UNIQUE/.test(e.message)) throw new Stop(409, "这个账号名已经有人用了"); throw e; }
  },
  "POST /api/login": async ({ req, db, data }) => {
    const name = str(data.name, "账号名", 24, 2), key = String(data.key || "");
    const u = await db.prepare("SELECT * FROM users WHERE name = ?").bind(name).first();
    const ok = same(await sha((u?.salt || "none") + key), u?.hash || "x") && u.status === "active";
    // 按“账号加网络”限制，别人反复试错不会把你锁在外面；另有账号总量上限
    const near = "login:" + name.toLowerCase() + "|" + ip(req), all = "login:" + name.toLowerCase();
    const lock = await db.prepare("SELECT 1 x FROM limits WHERE until > ?1 AND ((k = ?2 AND n >= 8) OR (k = ?3 AND n >= 60))").bind(now(), near, all).first();
    need(!lock, 429, "尝试次数过多，请 15 分钟后再试");
    if (!ok) { await allow(db, near, 8, 9e5); await allow(db, all, 60, 9e5); throw new Stop(401, "账号名或密码不对"); }
    return open(req, db, u, [db.prepare("DELETE FROM limits WHERE k = ?").bind(near)]);
  },
  "POST /api/logout": async ({ req, db, who }) => {
    if (who.session) await db.prepare("DELETE FROM sessions WHERE hash = ?").bind(who.session).run();
    return json({ ok: true }, 200, { "set-cookie": setCookie(req, "", 0) });
  },
  "POST /api/password": async ({ db, who, data }) => {
    need(who.user, 401, "请先登录"); need(KEY.test(data.key || ""), 400, "新密码没有正确处理");
    need(await allow(db, "pw:" + who.user.id, 8, 9e5), 429, "尝试次数过多，请稍后再试");
    const u = await db.prepare("SELECT salt, hash FROM users WHERE id = ?").bind(who.user.id).first();
    need(same(await sha(u.salt + String(data.old || "")), u.hash), 403, "当前密码不对");
    const salt = rand(16);
    await db.batch([db.prepare("UPDATE users SET salt = ?, hash = ? WHERE id = ?").bind(salt, await sha(salt + data.key), who.user.id),
      db.prepare("DELETE FROM sessions WHERE user_id = ? AND hash <> ?").bind(who.user.id, who.session), log(db, who, "修改密码")]);
    return json({ ok: true });
  },
  // 忘记密码：站点管理员生成一次性重置码。管理员自己忘记时，用部署口令 SETUP_CODE 重置。
  "POST /api/admin/reset": async ({ db, who, data }) => {
    need(who.user?.role === "admin" && who.via === "web", 403, "需要站点管理员权限");
    const u = need(await db.prepare("SELECT id, name, role FROM users WHERE name = ?").bind(str(data.name, "账号名", 24, 2)).first(), 404, "没有这个账号");
    need(u.role !== "admin", 403, "管理员密码只能用部署口令重置");
    const code = rand(18); await db.batch([db.prepare("INSERT INTO resets (user_id, hash, expires) VALUES (?,?,?) ON CONFLICT(user_id) DO UPDATE SET hash = excluded.hash, expires = excluded.expires").bind(u.id, await sha(code), now() + DAY), log(db, who, "生成密码重置码", u.name, "24 小时内有效")]);
    return json({ name: u.name, code });
  },
  "POST /api/reset": async ({ req, env, db, data }) => {
    const name = str(data.name, "账号名", 24, 2), code = str(data.code, "重置码", 200); need(KEY.test(data.key || ""), 400, "新密码没有正确处理");
    need(await allow(db, "reset:" + ip(req), 10, 9e5) && await allow(db, "reset:" + name.toLowerCase(), 20, 9e5), 429, "尝试次数过多，请 15 分钟后再试");
    const u = await db.prepare("SELECT u.*, r.hash rh, r.expires re FROM users u LEFT JOIN resets r ON r.user_id = u.id WHERE u.name = ?").bind(name).first();
    const ok = u && u.status === "active" && (u.role === "admin" ? !!env.SETUP_CODE && same(code, env.SETUP_CODE) : !!u.rh && u.re > now() && same(await sha(code), u.rh));
    need(ok, 403, "账号名或重置码不对，或者重置码已过期");
    const salt = rand(16); return open(req, db, u, [db.prepare("UPDATE users SET salt = ?, hash = ? WHERE id = ?").bind(salt, await sha(salt + data.key), u.id), db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id), db.prepare("DELETE FROM resets WHERE user_id = ?").bind(u.id), db.prepare("UPDATE tokens SET revoked = ? WHERE user_id = ? AND revoked IS NULL").bind(now(), u.id), log(db, { user: u }, "重置密码", "", "已退出其他设备并撤销全部访问令牌")]);
  },
  "GET /api/export": async ({ db, who }) => {
    need(who.user && who.via === "web", 401, "请先登录");
    const docs = await db.prepare("SELECT d.id, d.title, d.source, d.tags, d.created, d.updated, v.body, v.version FROM docs d JOIN spaces s ON s.id = d.space_id JOIN versions v ON v.doc_id = d.id AND v.version = max(d.version, d.pending) WHERE s.owner_id = ? AND d.deleted IS NULL").bind(who.user.id).all();
    return json({ v: 1, app: "V-CSDN", user: who.user.name, at: new Date().toISOString(), docs: docs.results.map((d) => ({ ...d, source: parse(d.source, {}) })) });
  },
  "POST /api/account/delete": async ({ req, db, who, data }) => {
    need(who.user && who.via === "web", 401, "请先登录");
    const u = await db.prepare("SELECT salt, hash FROM users WHERE id = ?").bind(who.user.id).first();
    need(same(await sha(u.salt + String(data.key || "")), u.hash), 403, "密码不对");
    const sole = await db.prepare("SELECT o.name FROM members m JOIN orgs o ON o.id = m.org_id WHERE m.user_id = ? AND m.role = 'owner' AND (SELECT count(*) FROM members x WHERE x.org_id = m.org_id) > 1 AND (SELECT count(*) FROM members x WHERE x.org_id = m.org_id AND x.role = 'owner') = 1 LIMIT 1").bind(who.user.id).first();
    need(!sole, 409, "你是“" + sole?.name + "”唯一的所有者，请先把所有权交给其他成员");
    await db.batch([
      db.prepare("DELETE FROM fts WHERE rowid IN (SELECT c.id FROM chunks c JOIN spaces s ON s.id = c.space_id WHERE s.owner_id = ?)").bind(who.user.id),
      db.prepare("DELETE FROM chunks WHERE space_id IN (SELECT id FROM spaces WHERE owner_id = ?)").bind(who.user.id),
      db.prepare("DELETE FROM versions WHERE doc_id IN (SELECT d.id FROM docs d JOIN spaces s ON s.id = d.space_id WHERE s.owner_id = ?)").bind(who.user.id),
      db.prepare("DELETE FROM docs WHERE space_id IN (SELECT id FROM spaces WHERE owner_id = ?)").bind(who.user.id),
      ...["spaces WHERE owner_id", "tokens WHERE user_id", "sessions WHERE user_id", "members WHERE user_id", "space_members WHERE user_id", "users WHERE id"].map((t) => db.prepare("DELETE FROM " + t + " = ?").bind(who.user.id)),
    ]);
    return json({ ok: true }, 200, { "set-cookie": setCookie(req, "", 0) });
  },
  // 访问令牌：给 AI 客户端用。只显示一次，库里只存摘要。
  "GET /api/tokens": async ({ db, who }) => {
    need(who.user && who.via === "web", 401, "请先登录");
    const r = await db.prepare("SELECT id, name, prefix, spaces, draft, created, expires, used, calls, revoked FROM tokens WHERE user_id = ? ORDER BY created DESC LIMIT 50").bind(who.user.id).all();
    return json({ tokens: r.results.map((t) => ({ ...t, spaces: parse(t.spaces, []), draft: !!t.draft })) });
  },
  "POST /api/tokens": async ({ db, who, data, spaces }) => {
    need(who.user && who.via === "web", 401, "请先登录");
    const name = str(data.name, "令牌名称", 40), days = Math.min(365, Math.max(1, Math.floor(+data.days || 30)));
    const mine = await spaces(), pick = [...new Set(Array.isArray(data.spaces) ? data.spaces : [])];
    need(pick.length, 400, "至少选择一个知识库"); need(pick.every((x) => mine.some((s) => s.id === x)), 403, "选择了你无权访问的知识库");
    const raw = "vk_" + rand(32), t = { id: id(), name, prefix: raw.slice(0, 9), spaces: pick, draft: !!data.draft, created: now(), expires: now() + days * DAY };
    await db.batch([db.prepare("INSERT INTO tokens (id, user_id, name, hash, prefix, spaces, draft, created, expires) VALUES (?,?,?,?,?,?,?,?,?)").bind(t.id, who.user.id, name, await sha(raw), t.prefix, JSON.stringify(pick), +t.draft, t.created, t.expires), log(db, who, "创建访问令牌", name, pick.length + " 个知识库，" + days + " 天")]);
    return json({ token: raw, ...t });
  },
  "POST /api/tokens/revoke": async ({ db, who, data }) => {
    need(who.user && who.via === "web", 401, "请先登录");
    const r = await db.prepare("UPDATE tokens SET revoked = ? WHERE id = ? AND user_id = ? AND revoked IS NULL RETURNING name").bind(now(), String(data.id), who.user.id).first();
    need(r, 404, "没有找到这个令牌"); await log(db, who, "撤销访问令牌", r.name).run(); return json({ ok: true });
  },
};

export async function checkInvite(db, code) {
  const v = await db.prepare("SELECT i.*, o.name org FROM invites i JOIN orgs o ON o.id = i.org_id WHERE i.hash = ?").bind(await sha(String(code).trim())).first();
  need(v && v.left_uses > 0 && v.expires > now(), 403, "邀请码无效、已用完或已过期"); return v;
}
export const joinOrg = (db, v, user) => [
  db.prepare("INSERT INTO members (org_id, user_id, role, joined) SELECT ?1, ?2, ?3, ?4 WHERE EXISTS (SELECT 1 FROM invites WHERE hash = ?5 AND left_uses > 0) ON CONFLICT DO NOTHING").bind(v.org_id, user.id, v.role, now(), v.hash),
  db.prepare("UPDATE invites SET left_uses = left_uses - 1 WHERE hash = ? AND left_uses > 0").bind(v.hash),
  log(db, { user }, "加入企业", v.org, "角色 " + v.role, v.org_id),
];
