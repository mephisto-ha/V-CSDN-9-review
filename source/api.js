// 账号服务的客户端。站点由 Cloudflare Worker 提供时可用；GitHub Pages 和离线版没有这项服务。
import site from "./site.json";
const React = window.React, { useState, useEffect } = React;
const possible = location.protocol.startsWith("http") && !/\.github\.io$/.test(location.hostname);
let now = { mode: possible ? "checking" : "none", user: null }, asked = false; const subs = new Set();
const set = (v) => { now = { ...now, ...v }; subs.forEach((f) => f(now)); };
export class ApiError extends Error { constructor(m, s, d) { super(m); this.status = s; this.data = d; } }
export async function api(method, path, data) {
  let r; try { r = await fetch("api/" + path, { method, headers: data ? { "content-type": "application/json" } : {}, body: data ? JSON.stringify(data) : undefined }); } catch { throw new ApiError(navigator.onLine === false ? "当前没有网络，这次操作没有提交" : "连不上服务器，这次操作没有提交", 0); }
  const j = await r.json().catch(() => null); if (!r.ok) { if (r.status === 401 && now.user && path !== "login") refresh(); throw new ApiError(j?.error || "服务器返回 " + r.status, r.status, j); } if (!j) throw new ApiError("服务器返回的内容无法识别", r.status); return j;
}
export async function refresh() { try { set({ mode: "ok", ...(await api("GET", "state")) }); } catch (e) { set({ mode: e.status ? "none" : "down", user: null }); } }
export function useServer() { const [s, f] = useState(now); useEffect(() => { subs.add(f); f(now); if (possible && !asked) { asked = true; refresh(); } return () => { subs.delete(f); }; }, []); return s; }
// 读取一组接口数据，带加载、失败、重试
export function useApi(path, deps = []) {
  const [s, f] = useState({ data: null, error: "", n: 0 });
  useEffect(() => { if (!path) { f((v) => ({ ...v, data: null, error: "" })); return; } let on = true; f((v) => ({ ...v, error: "" })); api("GET", path).then((d) => on && f((v) => ({ ...v, data: d, error: "" })), (e) => on && f((v) => ({ ...v, error: e.message, status: e.status }))); return () => { on = false; }; }, [path, s.n, ...deps]);
  return { ...s, reload: () => f((v) => ({ ...v, n: v.n + 1 })) };
}
// 密码只在浏览器里处理，提交的是 60 万次 PBKDF2 的结果
export async function derive(name, password) {
  if (!crypto.subtle) throw Error("当前页面不是 HTTPS，浏览器不允许处理密码");
  const t = new TextEncoder(), k = await crypto.subtle.importKey("raw", t.encode(password), "PBKDF2", false, ["deriveBits"]), b = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: t.encode("v-csdn|" + name.trim().toLowerCase()), iterations: 600000 }, k, 256);
  return btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export const appUrl = site.app;
