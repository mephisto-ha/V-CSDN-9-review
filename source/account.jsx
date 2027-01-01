import { api, useServer, useApi, refresh, derive, appUrl } from "./api.js";
import { saveFile } from "./store.js";
const React = window.React, { useState } = React;
export const when = (t) => t ? new Date(t).toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", ...(new Date(t).getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) }) : "—";
export const ROLE = { owner: "所有者", admin: "管理员", editor: "可编辑", viewer: "只读" };

// 顶栏右侧的账号入口，不占主导航
export function AccountChip({ D }) {
  const s = useServer();
  return <D to="/login" className={"ac9" + (s.user ? " in" : "")} aria-label={s.user ? "账号 " + s.user.display : "登录"}>{s.user ? [...s.user.display][0].toUpperCase() : "登录"}</D>;
}
// 没有账号服务时的说明
export function NoServer({ what }) {
  const s = useServer(); if (s.mode === "checking") return <div className="load9" role="status">正在连接账号服务……</div>;
  return <div className="note9"><b>{s.mode === "down" ? "账号服务暂时连不上" : "这个地址没有账号服务"}</b><p>{s.mode === "down" ? "已经保存在这台设备上的内容不受影响。" : what + "需要账号服务。GitHub Pages 和离线版只能放静态页面，" + (appUrl ? "请到完整站点使用。" : "站长按仓库里的 cloud/README.md 部署到 Cloudflare 之后即可使用。")}</p>{s.mode === "down" ? <button className="btn" onClick={refresh}>重新连接</button> : appUrl ? <a className="btn main" href={appUrl + location.hash}>打开完整站点</a> : <a className="btn" href="#kb-private">先用本机私人知识库</a>}</div>;
}
export function Confirm({ children, ask, run, className = "link" }) { const [on, set] = useState(false); return <button className={className + (on ? " sure9" : "")} onBlur={() => set(false)} onClick={() => on ? (set(false), run()) : set(true)}>{on ? ask : children}</button>; }

export function Login({ D, id }) {
  const s = useServer();
  if (s.mode !== "ok") return <div className="vsite ed-section kb9"><div className="ed-box kb9-pad"><h1>登录</h1><NoServer what="登录" /></div></div>;
  return s.user ? <Me D={D} s={s} /> : <Forms D={D} s={s} first={id} />;
}
function Forms({ D, s, first }) {
  const [tab, go] = useState(s.setup ? "setup" : first === "new" ? "new" : "in"), [v, set] = useState({ name: "", display: "", pass: "", again: "", invite: "", setup: "", code: "" }), [busy, work] = useState(false), [err, fail] = useState("");
  const f = (k) => ({ value: v[k], onChange: (e) => { set({ ...v, [k]: e.target.value }); fail(""); } }), creating = tab !== "in", lost = tab === "lost";
  async function submit(e) {
    e.preventDefault(); if (busy) return;
    if (creating) { if (v.pass.length < 10) return fail("密码至少 10 个字符"); if (/^(.)\1+$|^(0?123456789\d*|password\d*|qwertyuiop)$/i.test(v.pass) || v.pass.toLowerCase().includes(v.name.trim().toLowerCase()) && v.name.trim().length > 3) return fail("这个密码太容易猜到，请换一个"); if (v.pass !== v.again) return fail("两次输入的密码不一致"); }
    work(true); fail("");
    try { const key = await derive(v.name, v.pass); await api("POST", lost ? "reset" : creating ? "register" : "login", lost ? { name: v.name.trim(), code: v.code.trim(), key } : creating ? { name: v.name.trim(), display: v.display.trim() || v.name.trim(), key, invite: v.invite.trim() || undefined, setup: tab === "setup" ? v.setup.trim() : undefined } : { name: v.name.trim(), key }); await refresh(); location.hash = "kb-private"; } catch (x) { fail(x.message); } finally { work(false); }
  }
  return <div className="vsite ed-section kb9"><div className="ed-box lg9"><div><h1>{tab === "setup" ? "创建站点管理员" : lost ? "设置新密码" : creating ? "注册账号" : "登录"}</h1>
    <div className="ed-tabs">{[["in", "登录"], ["new", "注册"], ...(s.setup ? [["setup", "初始化"]] : [])].map(([k, t]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => { go(k); fail(""); }}>{t}</button>)}</div>
    <form onSubmit={submit}>{tab === "setup" && <label>初始化口令<input required autoComplete="off" {...f("setup")} /><small>部署时用 SETUP_CODE 设置的那一串，只在没有管理员时有效。</small></label>}
      <label>账号名<input required minLength={2} maxLength={24} autoComplete="username" autoCapitalize="none" {...f("name")} /></label>{lost && <label>重置码<input required autoComplete="off" {...f("code")} /><small>向站点管理员索取，24 小时内有效。管理员自己忘记密码时，填部署时设置的 SETUP_CODE。</small></label>}{creating && !lost && <label>显示名<input maxLength={24} placeholder="不填则与账号名相同" {...f("display")} /></label>}
      <label>密码<input required type="password" autoComplete={creating ? "new-password" : "current-password"} {...f("pass")} />{creating && <small>至少 10 个字符。没有绑定邮箱，忘记后需要向站点管理员索取重置码。</small>}</label>{creating && <label>再输一次<input required type="password" autoComplete="new-password" {...f("again")} /></label>}
      {tab === "new" && <label>企业邀请码{s.register === "invite" ? "" : "（选填）"}<input required={s.register === "invite"} autoComplete="off" {...f("invite")} /></label>}
      {err && <p className="err9" role="alert">{err}</p>}{tab === "new" && s.register === "closed" ? <p className="err9">目前没有开放注册。</p> : <button className="btn main" disabled={busy}>{busy ? "正在处理……" : lost ? "设置新密码并登录" : creating ? "创建账号" : "登录"}</button>}{tab === "in" && <p><button type="button" className="link" onClick={() => go("lost")}>忘记密码</button></p>}</form></div>
    <aside><h2>登录后能做什么</h2><dl><dt>私人知识库</dt><dd>资料存在账号里，换设备也能看。不登录时存在当前浏览器。</dd><dt>公共知识库</dt><dd>投稿并查看审核结果。阅读不需要登录。</dd><dt>企业资料与工作流</dt><dd>按成员和名单控制谁能看，起草的内容经人审批后才写入。</dd><dt>AI 访问</dt><dd>为 Claude 等客户端创建令牌，限定能读哪些知识库，随时撤销。</dd></dl><p>课程、仿真台和工具都不需要登录。密码在浏览器里处理后才提交，服务器不接触原文。</p></aside></div></div>;
}
function Me({ D, s }) {
  const [msg, say] = useState(""), [err, fail] = useState(""), [p, set] = useState({ old: "", a: "", b: "" }), [gone, close] = useState(""), log = useApi("audit");
  const run = async (f, ok) => { say(""); fail(""); try { await f(); say(ok); } catch (e) { fail(e.message); } };
  return <div className="vsite ed-section kb9"><div className="ed-box kb9-pad"><div className="hd9"><h1>{s.user.display}</h1><small>账号名 {s.user.name}{s.user.role === "admin" ? "　站点管理员" : ""}</small><button className="btn" onClick={() => run(async () => { await api("POST", "logout", {}); await refresh(); }, "已退出")}>退出登录</button></div>
    <p className="lk9"><D to="/kb/private">私人知识库</D><D to="/kb/org">企业</D><D to="/flow">工作流</D><D to="/kb/ai">AI 访问令牌</D><D to="/me">学习记录与备份</D></p>
    {(msg || err) && <p role="status" className={err ? "err9" : "ok9"}>{err || msg}</p>}
    <div className="two9 wide9"><form onSubmit={(e) => { e.preventDefault(); run(async () => { if (p.a.length < 10) throw Error("新密码至少 10 个字符"); if (p.a !== p.b) throw Error("两次输入的新密码不一致"); await api("POST", "password", { old: await derive(s.user.name, p.old), key: await derive(s.user.name, p.a) }); set({ old: "", a: "", b: "" }); }, "密码已修改，其他设备需要重新登录"); }}><h2>修改密码</h2>{[["old", "当前密码", "current-password"], ["a", "新密码", "new-password"], ["b", "再输一次新密码", "new-password"]].map(([k, t, a]) => <label key={k}>{t}<input type="password" required autoComplete={a} value={p[k]} onChange={(e) => set({ ...p, [k]: e.target.value })} /></label>)}<button className="btn">修改密码</button></form>
      <div><h2>我的数据</h2><p>私人知识库可以整份导出。企业里的文档属于企业，不在导出范围内。</p><button className="btn" onClick={() => run(async () => { const d = await api("GET", "export"); saveFile("V-CSDN-账号资料.json", JSON.stringify(d, null, 1), "application/json"); }, "已导出")}>导出私人资料</button>
        <details><summary>注销账号</summary><p>删除账号、私人知识库、令牌和登录状态，不能恢复。你在企业和公共知识库里的文档会保留。</p><label>输入密码确认<input type="password" value={gone} autoComplete="current-password" onChange={(e) => close(e.target.value)} /></label><Confirm className="btn" ask="再点一次永久删除" run={() => run(async () => { await api("POST", "account/delete", { key: await derive(s.user.name, gone) }); await refresh(); }, "账号已注销")}>注销账号</Confirm></details></div></div>
    {s.user.role === "admin" && <ResetFor />}<h2>账号活动</h2>{log.error && <p className="err9">{log.error}</p>}<ul className="lg9-log">{(log.data?.log || []).slice(0, 30).map((l) => <li key={l.id}><time>{when(l.created)}</time><b>{l.action}</b><span>{l.target} {l.detail}</span><small>{l.via === "web" ? "" : l.via}</small></li>)}</ul></div></div>;
}
// 站点管理员：为忘记密码的人生成重置码
function ResetFor() {
  const [name, set] = useState(""), [r, got] = useState(null), [err, fail] = useState("");
  return <section><h2>为成员重置密码</h2><p>核实对方身份后再生成。使用后，对方的其他设备会退出，已有的访问令牌全部失效。</p><form className="bar9" onSubmit={(e) => { e.preventDefault(); api("POST", "admin/reset", { name }).then((d) => { got(d); fail(""); }, (x) => { got(null); fail(x.message); }); }}><input aria-label="要重置的账号名" placeholder="账号名" required value={name} onChange={(e) => set(e.target.value)} /><button className="btn">生成重置码</button></form>{err && <p className="err9" role="alert">{err}</p>}{r && <p className="ok9">{r.name} 的重置码 <code>{r.code}</code>，24 小时内有效，只显示这一次。</p>}</section>;
}
