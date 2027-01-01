// 浏览器内的持久数据。修改稿和私人资料放 IndexedDB，进度类小数据沿用 localStorage 的原有键名。
const React = window.React, { useState, useEffect, useRef } = React;

let opening;
const open = () => opening ??= new Promise((ok, no) => {
  const r = indexedDB.open("vcsdn", 1);
  r.onupgradeneeded = () => { for (const n of ["drafts", "notes", "snaps"]) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, { keyPath: "id" }); };
  r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); opening = null; }; ok(r.result); };
  r.onerror = () => no(r.error);
}).catch((e) => { opening = null; throw e; });
async function tx(store, mode, run) {
  const d = await open();
  return new Promise((ok, no) => { const t = d.transaction(store, mode), q = run(t.objectStore(store)); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error || Error("写入中断")); });
}
export const all = (s) => tx(s, "readonly", (o) => o.getAll());
export const get = (s, id) => tx(s, "readonly", (o) => o.get(id));
export const put = (s, v) => tx(s, "readwrite", (o) => o.put(v));
export const del = (s, id) => tx(s, "readwrite", (o) => o.delete(id));
export const why = (e) => /quota/i.test(e?.name + e?.message) ? "浏览器空间已满" : "当前浏览器不允许保存";

// 很短的内容指纹，用来发现“原件变了”。不作安全用途。
export const print = (s) => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = (a * 33) ^ c; b = (b * 31) ^ c; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };

// ---- 课内修改稿 ----
// 键由仓库、提交号和路径组成。原件升级后旧修改稿仍在，并会提示它基于哪个版本。
const cache = new Map(), subs = new Set(), timers = new Map();
const ping = () => subs.forEach((f) => f());
let loaded = false;
const ready = all("drafts").then((l) => l.forEach((d) => cache.has(d.id) || cache.set(d.id, d)), () => {}).then(() => { loaded = true; ping(); });
export const draftId = (repo, file) => [repo?.repo || "local", repo?.commit || repo?.ref || "", file].join("|");
export const drafts = () => [...cache.values()].sort((a, b) => b.at - a.at);
export function useDraft(repo, file) {
  const id = draftId(repo, file.f), [, redraw] = useState(0), [msg, note] = useState(""), live = useRef(true);
  useEffect(() => { live.current = true; const f = () => redraw((n) => n + 1); subs.add(f); return () => { live.current = false; subs.delete(f); }; }, []);
  const d = cache.get(id), stale = [...cache.values()].filter((x) => x.id !== id && x.repo === repo?.repo && x.file === file.f);
  const say = (t) => live.current && note(t);
  function write(text) {
    clearTimeout(timers.get(id));
    if (text === file.data) { cache.delete(id); ping(); del("drafts", id).then(() => say("与原文相同，没有需要保存的修改"), () => {}); return; }
    const v = { id, repo: repo?.repo || "", version: repo?.commit || repo?.ref || "", file: file.f, base: print(file.data), text, prev: cache.get(id)?.prev, at: Date.now() };
    cache.set(id, v); ping(); say("正在保存……");
    timers.set(id, setTimeout(() => put("drafts", v).then(() => say("已保存到当前浏览器 " + new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })), (e) => say(why(e) + "，请立即下载修改版")), 350));
  }
  // 恢复原版前留一份，可以再撤回
  function reset() { const old = cache.get(id); if (!old) return; const v = { ...old, text: null, prev: old.text, at: Date.now() }; clearTimeout(timers.get(id)); cache.set(id, v); ping(); put("drafts", v).then(() => say("已恢复原版，刚才的修改可以找回"), (e) => say(why(e))); }
  function undo() { if (d?.prev != null) write(d.prev); }
  return { text: d?.text ?? null, undoable: d?.text == null && d?.prev != null, changed: !!d && d.base !== print(file.data), stale: stale.filter((x) => x.text != null), loaded, msg, write, reset, undo, note };
}
if (typeof addEventListener === "function") addEventListener("pagehide", () => { for (const [id, t] of timers) { clearTimeout(t); const v = cache.get(id); if (v) put("drafts", v).catch(() => {}); } });

// ---- 本机私人资料 ----
const noteSubs = new Set(), changed = () => noteSubs.forEach((f) => f());
export function useNotes() {
  const [list, set] = useState(null), [error, fail] = useState("");
  useEffect(() => { let on = true; const load = () => all("notes").then((l) => on && set(l.sort((a, b) => b.updated - a.updated)), (e) => on && (set([]), fail(why(e)))); load(); noteSubs.add(load); return () => { on = false; noteSubs.delete(load); }; }, []);
  return { list, error };
}
export async function saveNote(v) {
  const old = v.id && (await get("notes", v.id)), t = Date.now(), id = v.id || "n" + t.toString(36) + Math.random().toString(36).slice(2, 6);
  const same = old && old.title === v.title && old.body === v.body;
  const versions = old && !same ? [{ at: old.updated, title: old.title, body: old.body }, ...(old.versions || [])].slice(0, 20) : old?.versions || [];
  const n = { id, title: v.title, body: v.body, source: v.source ?? old?.source ?? {}, tags: v.tags ?? old?.tags ?? "", created: old?.created || t, updated: t, versions };
  await put("notes", n); changed(); return n;
}
export const dropNote = async (id) => { await del("notes", id); changed(); };

// ---- 备份 ----
const mine = (k) => /^(vckb:|vcsdn8:|vcsdn9:)/.test(k);
const locals = () => Object.fromEntries(Object.keys(localStorage).filter(mine).sort().map((k) => [k, localStorage.getItem(k)]));
export async function dump() {
  await ready; const safe = (s) => all(s).catch(() => []);
  return { v: 2, app: "V-CSDN", at: new Date().toISOString(), local: locals(), drafts: (await safe("drafts")).filter((d) => d.text != null || d.prev != null), notes: await safe("notes") };
}
// 读取备份。8.1 及更早导出的文字（v:1）也能识别。
export function readBackup(text) {
  let o; try { o = JSON.parse(text); } catch { throw Error("这不是本站导出的备份，没有做任何改动"); }
  if (o?.v === 1 && o.data && typeof o.data === "object") o = { v: 2, at: o.at, local: Object.fromEntries(Object.entries(o.data).map(([k, v]) => ["vckb:" + k, v])), drafts: [], notes: [], old: true };
  if (o?.v !== 2 || typeof o.local !== "object") throw Error("这不是本站导出的备份，没有做任何改动");
  const local = {}; for (const [k, v] of Object.entries(o.local || {})) if (mine(k) && typeof v === "string") { try { JSON.parse(v); local[k] = v; } catch { /* 跳过损坏的一项 */ } }
  const ok = (l, f) => (Array.isArray(l) ? l : []).filter(f);
  return { at: o.at, old: !!o.old, local, drafts: ok(o.drafts, (d) => d && typeof d.id === "string" && (typeof d.text === "string" || typeof d.prev === "string")), notes: ok(o.notes, (n) => n && typeof n.id === "string" && typeof n.title === "string" && typeof n.body === "string") };
}
// 合并两份记录。对象按键合并，数组去重相接，其余以备份为准（replace）或保留现有（merge）。
function blend(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) { const s = new Set(a.map((x) => JSON.stringify(x))); return [...a, ...b.filter((x) => !s.has(JSON.stringify(x)))]; }
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) { const o = { ...a }; for (const k in b) o[k] = k in a ? blend(a[k], b[k]) : b[k]; return o; }
  return a ?? b;
}
export async function restore(b, mode) {
  await put("snaps", { id: "last", ...(await dump()) });
  for (const [k, v] of Object.entries(b.local)) { const now = localStorage.getItem(k); localStorage.setItem(k, mode === "merge" && now != null ? JSON.stringify(blend(JSON.parse(now), JSON.parse(v))) : v); }
  const have = mode === "merge" ? new Map([...(await all("drafts")), ...(await all("notes"))].map((x) => [x.id, x])) : new Map();
  for (const d of b.drafts) if (!have.has(d.id) || have.get(d.id).at < d.at) await put("drafts", d);
  for (const n of b.notes) if (!have.has(n.id) || have.get(n.id).updated < n.updated) await put("notes", n);
}
export const lastSnap = () => get("snaps", "last").catch(() => null);
export async function undoRestore() {
  const s = await lastSnap(); if (!s) return;
  for (const k of Object.keys(localStorage).filter(mine)) localStorage.removeItem(k);
  for (const [k, v] of Object.entries(s.local)) localStorage.setItem(k, v);
  for (const t of ["drafts", "notes"]) { await tx(t, "readwrite", (o) => o.clear()); for (const v of s[t]) await put(t, v); }
  await del("snaps", "last");
}
export const saveFile = (name, text, type = "text/plain;charset=utf-8") => { const a = document.createElement("a"); a.download = name; a.href = URL.createObjectURL(text instanceof Blob ? text : new Blob([text], { type })); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };

export function Backup({ clearTime }) {
  const [info, set] = useState(null), [snap, setSnap] = useState(null), [b, pick] = useState(null), [msg, say] = useState(""), [text, type] = useState(""), [ask, confirm] = useState(false);
  useEffect(() => { dump().then(set); lastSnap().then(setSnap); }, []);
  const fail = (e) => say(e.message || why(e));
  const read = (t) => { try { pick(readBackup(t)); say(""); } catch (e) { pick(null); fail(e); } };
  const apply = (mode) => restore(b, mode).then(() => { say("已恢复，正在刷新……"); setTimeout(() => location.reload(), 500); }, fail);
  const names = { "vckb:boards": "仿真工程", "vckb:done": "学习进度", "vckb:time": "学习时间", "vckb:mine": "导入文章", "vckb:sources7": "收藏", "vckb:exam:log": "考试记录" };
  const count = (d) => { const l = Object.keys(d.local); return [...l.filter((k) => names[k]).map((k) => names[k]), l.some((k) => k.startsWith("vcsdn8:project:")) && l.filter((k) => k.startsWith("vcsdn8:project:")).length + " 个方向的项目笔记", d.drafts.length && d.drafts.length + " 份课内修改稿", d.notes.length && d.notes.length + " 篇本机资料"].filter(Boolean).join("、") || "暂无记录"; };
  return <section className="card pad bk9"><h2>备份和恢复</h2>
    <p className="hint">{info ? "当前包含：" + count(info) : "正在统计……"}。记录只在这个浏览器里，换浏览器、清理数据或换域名之前请先导出。</p>
    <div className="acts"><button className="btn main" onClick={() => dump().then((d) => { saveFile("V-CSDN-备份-" + d.at.slice(0, 10) + ".json", JSON.stringify(d), "application/json"); say("已导出全部记录"); }, fail)}>导出全部记录</button>
      <label className="btn file9">选择备份文件<input type="file" accept=".json,.txt,application/json" onChange={(e) => { const f = e.target.files[0]; e.target.value = ""; f?.text().then(read); }} /></label>
      <button className="link" onClick={() => ask ? (clearTime(), confirm(false), say("学习时间已清空")) : confirm(true)} onBlur={() => confirm(false)}>{ask ? "再点一次确认清空" : "清空学习时间"}</button></div>
    <details><summary>粘贴以前复制的备份文字</summary><textarea aria-label="备份文字" rows={4} value={text} onChange={(e) => type(e.target.value)} /><button className="btn" disabled={!text.trim()} onClick={() => read(text)}>读取这段文字</button></details>
    {b && <div className="ask9"><b>备份里有：{count(b)}</b><p>{b.at ? "导出时间 " + String(b.at).slice(0, 16).replace("T", " ") : ""}{b.old ? "，来自 8.1 或更早版本" : ""}。恢复前会自动留一份当前记录，可以撤销。</p><button className="btn main" onClick={() => apply("merge")}>合并，保留两边</button><button className="btn" onClick={() => apply("replace")}>同名项目用备份覆盖</button><button className="link" onClick={() => pick(null)}>取消</button></div>}
    {snap && <p><button className="link" onClick={() => undoRestore().then(() => location.reload(), fail)}>撤销上次恢复（回到 {snap.at.slice(0, 16).replace("T", " ")} 的记录）</button></p>}
    {msg && <p role="status">{msg}</p>}
    {drafts().some((d) => d.text != null) && <><h3>课内修改稿</h3><ul className="dl9">{drafts().filter((d) => d.text != null).map((d) => <li key={d.id}><span><b>{d.file}</b><small>{d.repo} {String(d.version).slice(0, 8)}　{new Date(d.at).toLocaleString("zh-CN")}</small></span><button className="link" onClick={() => saveFile(d.file.split("/").pop(), d.text)}>下载</button></li>)}</ul></>}
  </section>;
}
