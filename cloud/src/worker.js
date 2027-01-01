import { Stop, json, body, need } from "./http.js";
import { routes as auth, identify, sameSite } from "./auth.js";
import { routes as kb, spacesOf } from "./kb.js";
import { routes as flow } from "./flow.js";
import { mcp } from "./mcp.js";

const table = Object.entries({ ...auth, ...kb, ...flow }).map(([k, run]) => {
  const [method, path] = k.split(" "); return { method, run, re: new RegExp("^" + path.replace(/:(\w+)/g, "(?<$1>[a-z0-9]+)") + "$") };
});
// 访问令牌只能用这几个接口，其余都要在网页登录后操作
const TOKEN = /^(GET \/api\/(spaces|docs|search)|GET \/api\/docs\/\w+|POST \/api\/docs|PUT \/api\/docs\/\w+)$/;

export default {
  async fetch(req, env) {
    const url = new URL(req.url), api = url.pathname.startsWith("/api/"), isMcp = url.pathname === "/mcp";
    if (!api && !isMcp) return env.ASSETS.fetch(req);
    const db = env.DB;
    try {
      const who = await identify(req, db);
      if (isMcp) return await mcp({ req, env, db, who });
      const hit = table.map((r) => ({ r, m: r.re.exec(url.pathname) })).filter((x) => x.m), one = hit.find((x) => x.r.method === req.method);
      need(hit.length, 404, "没有这个接口"); need(one, 405, "不支持这种请求方式");
      if (who.via === "token") need(TOKEN.test(req.method + " " + url.pathname), 403, "访问令牌不能使用这个接口");
      let data = {};
      if (req.method !== "GET") { sameSite(req, who); if (req.method !== "DELETE") data = await body(req); }
      return await one.r.run({ req, env, db, who, data, q: url.searchParams, p: one.m.groups || {}, spaces: () => spacesOf(db, who) });
    } catch (e) {
      if (e instanceof Stop) return isMcp && e.status === 401 ? json({ error: e.message }, 401, { "www-authenticate": 'Bearer realm="v-csdn"' }) : json({ error: e.message, ...(e.data || {}) }, e.status);
      console.error(req.method, url.pathname, e?.stack || e); return json({ error: "服务器出错了，这次操作没有生效" }, 500);
    }
  },
};
