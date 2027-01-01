// 在原件页签之后追加的操作页。只追加，不改动原有顺序，旧引用和 sources7.json 里的序号仍然有效。
import { db } from "./data.js";
const add = {
  "biz.8": [["报价底稿", "estimate"]],
  "hw.28": [["对象对照", "objects"]],
  "hw.29": [["采样推演", "encoder"]],
  "hw.30": [["更换接口", "connector"]],
  "hw.31": [["更换接口", "connector"]],
  "eng.18": [["退款推演", "refund"]],
  "aiapp.16": [["引用与权限", "evidence"]],
  "art.9": [["改成自己的版面", "layout"]],
  "art.11": [["改成自己的版面", "layout"]],
};
for (const [at, list] of Object.entries(add)) { const u = db.units[at]; if (u && !u.tabs.some(([, t]) => t.lab)) u.tabs.push(...list.map(([name, mode]) => [name, { mode, lab: true }])); }

export const labs = (at) => db.units[at].tabs.map(([name, t], n) => [name, n, t.lab]).filter((x) => x[2]);
export const tabKey = ([, t]) => t.id || [t.mode, t.i, t.j, (t.ids || []).join("+")].filter((x) => x !== undefined && x !== "").join(":");
// 找到引用指向的页签。8.1 的旧引用没有标识，按当时写下的页签名和文件名找，最后才用序号。
export function findTab(unit, ref) {
  const keys = unit.tabs.map(tabKey);
  if (ref.tab) return keys.indexOf(ref.tab);
  const p = String(ref.item || "").split(" / "), by = unit.tabs.findIndex(([name]) => name === p[1]);
  if (by >= 0) return by;
  const f = unit.tabs.findIndex(([, t]) => t.id && db.pages[t.id]?.f === p[3]);
  return f >= 0 ? f : unit.tabs[ref.n] ? ref.n : -1;
}
