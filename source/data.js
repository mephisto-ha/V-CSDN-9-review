// 数据加载。网页版按需请求 web/data 下的小文件；离线版的数据已内嵌在页面里，直接返回。
// 所有请求都带内容版本号，旧缓存不会和新页面混用。
const React = window.React, { useState, useEffect } = React;
const WEB = !!window.__WEB, V = window.__V || "", pending = new Map();

export const url = (path) => path + (V ? "?v=" + V : "");

async function get(path) {
  let last;
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url(path), i ? { cache: "reload" } : undefined);
      if (!r.ok) throw Error(r.status === 404 ? "服务器上没有这份文件" : "服务器返回 " + r.status);
      return await r.json();
    } catch (e) { last = e; }
  }
  throw Error(navigator.onLine === false ? "当前没有网络" : last.message === "Failed to fetch" ? "连不上服务器" : last.message);
}
// 同一份数据只请求一次。失败不缓存，下次可以重试。
function once(key, run) {
  if (!pending.has(key)) pending.set(key, run().catch((e) => { pending.delete(key); throw e; }));
  return pending.get(key);
}

export const db = window.__I8;
const D = () => window.__D;

export const lessonReady = (id) => !!D().lessons[id];
export const loadLesson = (id) => lessonReady(id) ? Promise.resolve() : once("l/" + id, () => get("web/data/l/" + id + ".json").then((v) => { D().lessons[id] = v; }));
export const articleReady = (id) => !!D().articles[id];
export const loadArticle = (id, example) => articleReady(id) ? Promise.resolve()
  : example ? loadExamples() : once("a/" + id, () => get("web/data/a/" + id + ".json").then((v) => { D().articles[id] = v; }));
export const loadExamples = () => once("x", () => get("web/data/x.json").then((v) => { Object.assign(D().articles, v); }));

// exam、labs 两份整包
export const part = (name) => D()[name] ? Promise.resolve(D()[name]) : once("d/" + name, () => get("web/data/" + name + ".json").then((v) => (D()[name] = v)));

// 课内原件
export const pageReady = (id) => !id || !WEB || "data" in db.pages[id];
export const loadPage = (id) => pageReady(id) ? Promise.resolve() : once("p/" + id, () => get("web/data/p/" + db.pages[id].file + ".json").then((v) => { db.pages[id].data = v.data; }));
// retail、lit、notices 三份附属数据
export const extraReady = (name) => !WEB || !!db[name];
export const loadExtra = (name) => extraReady(name) ? Promise.resolve() : once("i/" + name, () => get("web/data/" + name + ".json").then((v) => { db[name] = v; }));
// 课内全部代码文件，用于函数名搜索与标识符追踪
export const codeReady = () => !WEB || Object.values(db.pages).every((p) => p.mode !== "code" || "data" in p);
export const loadCode = () => codeReady() ? Promise.resolve() : once("code", () => get("web/data/code.json").then((v) => { for (const k in v) db.pages[k].data = v[k]; }));
export const notice = (k) => WEB ? db.notices?.[k] : db.meta[k].copy;

export function three() {
  if (window.THREE) return Promise.resolve(window.THREE);
  return once("three", () => new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = url("assets/vendor/three.min.js");
    s.onload = () => ok(window.THREE);
    s.onerror = () => { s.remove(); no(Error("三维库没有加载成功")); };
    document.head.append(s);
  }));
}

export function Failed({ error, retry }) {
  return <div className="load9" role="alert"><b>这部分内容没有加载出来</b><p>{error}。页面其他部分不受影响，已保存的记录也还在。</p><button className="btn" onClick={retry}>重新加载</button></div>;
}
// 把一组“是否就绪、如何加载”接到界面上
export function useReady(ready, load, deps) {
  const [state, set] = useState({ n: 0, error: "" });
  useEffect(() => {
    if (ready()) return;
    let on = true;
    set((s) => ({ ...s, error: "" }));
    load().then(() => on && set((s) => ({ n: s.n + 1, error: "" })), (e) => on && set((s) => ({ ...s, error: e.message })));
    return () => { on = false; };
  }, deps);
  const retry = () => { set((s) => ({ ...s, error: "" })); load().then(() => set((s) => ({ n: s.n + 1, error: "" })), (e) => set((s) => ({ ...s, error: e.message }))); };
  return { ok: ready(), error: state.error, retry };
}
export function Wait({ ready, load, deps, children, tall }) {
  const s = useReady(ready, load, deps);
  if (s.ok) return children();
  return s.error ? <Failed {...s} /> : <div className={"load9" + (tall ? " tall9" : "")} role="status">正在读取……</div>;
}

// 路由需要的正文。返回空值表示可以直接渲染。
export function routeNeeds(o, r, find, articles) {
  if (o === "x" && !r) return Object.values(D().articles).some((a) => a.files) ? null : { key: "x", load: loadExamples, ready: () => Object.values(D().articles).some((a) => a.files) };
  let id = o === "a" || o === "x" ? r : o === "l" ? find(r)?.id : null;
  if (!id) return null;
  if (o === "l" && id[0] !== "@") return lessonReady(id) ? null : { key: id, load: () => loadLesson(id), ready: () => lessonReady(id) };
  if (id[0] === "@") id = id.slice(1);
  const a = articles.get(id);
  if (!a || articleReady(id)) return null;
  return { key: id, load: () => loadArticle(id, a.kind === "example"), ready: () => articleReady(id) };
}
// 空闲时预取下一课，翻页不用等
export function prefetch(next) {
  if (!WEB || !next || navigator.connection?.saveData) return;
  const run = () => { if (next[0] === "@") return; loadLesson(next).catch(() => {}); };
  (window.requestIdleCallback || setTimeout)(run, { timeout: 3000 });
}
