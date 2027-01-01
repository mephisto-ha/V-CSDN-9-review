// 在一课的全部文件里追踪同一个对象。
import { db, loadPage, pageReady } from "./data.js";
import { Sketch } from "./schematic8.jsx";
const React = window.React, { useState, useEffect, useMemo } = React;
const SEEDS = { "hw.28": ["S1", "R4", "PA8", "PA9", "J2"], "hw.29": ["S1", "R4", "PA8", "VolumeUp", "read_count"], "hw.30": ["J2", "USB", "S1", "PA11"], "hw.31": ["usb_length", "J2", "pcb_width"], "eng.18": ["STATUS_REFUND", "STATUS_REFUND_CONFIRM", "addStock", "updateWithOptimisticLocker", "refundMoney"], "aiapp.16": ["kb_ids", "similarity_threshold", "positions", "insert_citations"], "aiapp.15": ["cancelled", "denied", "approval"], "sec.45": ["cancelled", "denied", "approval"], "llm.37": ["num_attention_heads", "Attention", "backward"], "llm.38": ["lora", "loss", "epochs"], "mlsys.32": ["ttft", "tpot", "gpu_memory_utilization"], "game.21": ["velocity", "is_on_floor", "jump"], "art.10": ["usb_length", "pcb_width", "encoder_cutout"], "hw.32": ["i2c", "expect", "EEPROM"] };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const plain = (h) => h.replace(/<[^>]+>/g, " ");

export function Finder({ at, go, tabs, here }) {
  const files = useMemo(() => { const s = new Set(); return tabs.map(([name, t], n) => ({ name, n, id: t.id })).filter((x) => x.id && !s.has(db.pages[x.id].f + x.id) && s.add(db.pages[x.id].f + x.id)); }, [at]);
  const [term, set] = useState(""), [open, toggle] = useState(false), [state, load] = useState("");
  useEffect(() => { const f = (e) => { if (!e.target.closest?.(".e8-code")) return; const w = String(getSelection()).trim(); if (/^[\w$.]{2,50}$/.test(w)) { set(w); } }; addEventListener("dblclick", f); return () => removeEventListener("dblclick", f); }, []);
  useEffect(() => { if (!term || files.every((f) => pageReady(f.id))) return; load("busy"); Promise.allSettled(files.map((f) => loadPage(f.id))).then((r) => load(r.some((x) => x.status === "rejected") ? "部分文件没有读取到，下面的结果不完整" : "")); }, [term]);
  const rows = useMemo(() => {
    const q = term.trim(); if (q.length < 2) return [];
    const re = new RegExp(/^[\w$]+$/.test(q) ? "(?<![A-Za-z0-9$])" + esc(q) + "(?![A-Za-z0-9$])" : esc(q), "i");
    return files.filter((f) => pageReady(f.id)).map((f) => {
      const p = db.pages[f.id];
      if (p.mode === "md") { const n = plain(p.data).split(re).length - 1; return { ...f, file: p.f, n, md: true, lines: [] }; }
      const lines = []; p.data.split("\n").forEach((l, i) => re.test(l) && lines.push([i + 1, l.trim().slice(0, 140)])); return { ...f, file: p.f, n: lines.length, lines };
    }).filter((x) => x.n);
  }, [term, state, files]);
  const comp = db.units[at].tabs.findIndex(([, t]) => t.mode === "pcb"), part = comp >= 0 && db.pcb.components.find((c) => c.ref.toLowerCase() === term.trim().toLowerCase());
  const total = rows.reduce((n, r) => n + r.n, 0);
  if (files.length < 2) return null;
  return <div className="fd9"><div className="fd9-bar"><label>追踪标识符<input type="search" value={term} placeholder="器件位号、变量或函数名" onChange={(e) => { set(e.target.value); toggle(true); }} /></label>
    {(SEEDS[at] || []).map((s) => <button key={s} aria-pressed={s === term} onClick={() => { set(s === term ? "" : s); toggle(true); }}>{s}</button>)}
    {term && <button className="link" onClick={() => toggle(!open)}>{state === "busy" ? "正在读取本课文件……" : total + (part ? 1 : 0) + " 处，" + (rows.length + (part ? 1 : 0)) + " 个文件"}　{open ? "收起" : "展开"}</button>}</div>
    {state && state !== "busy" && <p role="status">{state}</p>}
    {term && open && state !== "busy" && <div className="fd9-list">
      {part && <section><b>PCB 布线</b><button onClick={() => go(comp, { ref: part.ref })}><em>{part.ref}</em>{part.value}，{part.pads.filter((p) => p[6]).length} 个已连接焊盘，{part.x} × {part.y} mm</button></section>}
      {rows.map((r) => <section key={r.n + r.id} className={r.n === here ? "on" : ""}><b>{r.name}<small>{r.file}　{r.n} 处</small></b>
        {r.md ? <button onClick={() => go(tabs.findIndex(([, t]) => t.id === r.id), { find: term.trim() })}>打开原文并标出</button> : r.lines.slice(0, 6).map(([l, t]) => <button key={l} onClick={() => go(tabs.findIndex(([, x]) => x.id === r.id), l)}><em>L{l}</em>{t}</button>)}
        {r.lines.length > 6 && <small>另有 {r.lines.length - 6} 处，打开文件后可在文件内查找</small>}</section>)}
      {!rows.length && !part && <p>{term.trim().length < 2 ? "至少输入两个字符。" : "本课文件里没有出现。"}</p>}</div>}</div>;
}

// 一个信号在四份资料里的样子。引脚关系全部从网络表、PCB 和符号库算出，不是手写的表。
const SIGNALS = { ENC_A: "编码器 A 相", ENC_B: "编码器 B 相", ENC_BTN: "编码器按下", USB_DM: "USB D−", USB_DP: "USB D+", LED_USR: "用户指示灯", APA_MOSI: "彩灯数据", APA_SCK: "彩灯时钟", SWDIO: "调试数据", SWCLK: "调试时钟" };
export function ObjectMap({ tabs, go, Trace }) {
  const [sig, set] = useState("ENC_A"), { nets, components } = db.pcb, tab = (f) => tabs.findIndex(([, t]) => t.id && db.pages[t.id].f === f), code = tab("firmware/src/main.rs"), net = tab("hardware/micropad/micropad.net");
  const [, tick] = useState(0); useEffect(() => { Promise.all([code, net].filter((n) => n >= 0).map((n) => loadPage(tabs[n][1].id))).then(() => tick((n) => n + 1), () => {}); }, []);
  const m = useMemo(() => {
    const id = Object.keys(nets).find((k) => nets[k] === "/" + sig), pads = (n) => components.flatMap((c) => c.pads.filter((p) => p[6] === n).map((p) => ({ ref: c.ref, pin: p[8], x: p[0], y: p[1], value: c.value })));
    const near = pads(id), mcu = near.find((p) => p.ref === "U2"), lib = db.schematic.cache[db.schematic.symbols.find((s) => s.ref === "U2").name].lines, pin = lib.find((l) => l[0] === "X" && l[2] === mcu?.pin)?.[1];
    // 两端电阻的另一侧也算同一条信号路径，电源和地除外
    const far = near.filter((p) => /^R/.test(p.ref)).flatMap((p) => { const o = components.find((c) => c.ref === p.ref).pads.find((q) => q[8] !== p.pin); return o && +o[6] > 2 ? pads(o[6]).filter((q) => q.ref !== p.ref).map((q) => ({ ...q, via: p.ref, net: o[6] })) : []; });
    return { id, near, mcu, pin, far };
  }, [sig]);
  const lines = (n, re) => n >= 0 && pageReady(tabs[n][1].id) ? db.pages[tabs[n][1].id].data.split("\n").map((t, i) => [i + 1, t.trim()]).filter(([, t]) => re.test(t)) : null;
  const src = lines(code, new RegExp("gpioa\\." + (m.pin || "").toLowerCase() + "\\b", "i")), nl = lines(net, new RegExp("name /?\"?/?" + sig + "\"?\\)"));
  const all = [...m.near, ...m.far], xs = all.map((p) => p.x), ys = all.map((p) => p.y), pad = 5, w = Math.max(20, Math.max(...xs) - Math.min(...xs) + pad * 2), h = Math.max(20, Math.max(...ys) - Math.min(...ys) + pad * 2);
  // 主路径只列连接器、开关、灯等器件；电阻电容作为同路附件列出
  const passive = /^[RC]\d/, main = [...m.far, ...m.near].filter((p) => !passive.test(p.ref) && p.ref !== "U2"), vias = new Set(m.far.map((p) => p.via)), rest = [...new Set([...m.near, ...m.far].filter((p) => passive.test(p.ref) && !vias.has(p.ref)).map((p) => p.ref + "（" + p.value + "）"))];
  const lb = db.schematic.labels.filter((l) => l[3] === sig), end = lb.sort((a, b) => b[0] - a[0])[0];
  const show = (l, t, n) => l == null ? <p>正在读取……</p> : l.length ? l.map(([i, s]) => <button key={i} onClick={() => go(n, i)}><em>L{i}</em>{s}</button>) : <p>{t}</p>;
  return <div className="ob9"><div className="e8-pins">{Object.entries(SIGNALS).map(([k, v]) => <button key={k} aria-pressed={k === sig} onClick={() => set(k)}>{v}</button>)}</div>
    <p className="ob9-path">{main.map((p) => p.ref + "." + p.pin + (p.via ? " → " + p.via : "")).join("，") || "（只接到测试点或电阻）"}{" → "}<b>/{sig}</b>{" → "}U2.{m.mcu?.pin}{" → "}<b>{m.pin}</b>{rest.length > 0 && <small>　同一路上还有 {rest.join("、")}</small>}</p>
    <div className="ob9-grid">
      <section><h3>PCB</h3><div className="ob9-pcb"><Trace box={`${Math.min(...xs) - pad} ${Math.min(...ys) - pad} ${w} ${h}`} selected="" active={m.id} /></div><small>亮黄色是网络 /{sig} 的铜线与焊盘。{m.far.length > 0 && "经过 " + [...new Set(m.far.map((p) => p.via))].join("、") + " 之后网络名会变，仍是同一路信号。"}</small></section>
      <section><h3>电路图</h3>{end && <Sketch box={`${end[0] - 1100} ${end[1] - 800} 2200 1600`} mark={[sig]} />}<small>{lb.length} 处标签 {sig}，同名标签之间没有画线也算相连。</small></section>
      <section><h3>网络表</h3>{show(nl, "这份节选里没有找到该网络。", net)}{m.near.map((p) => <p key={p.ref + p.pin} className="ob9-pad">{p.ref} 第 {p.pin} 脚　<small>{p.value}</small></p>)}</section>
      <section><h3>固件</h3>{show(src, m.pin + " 没有出现在 main.rs 的引脚配置里。调试口由芯片默认功能提供，固件不需要配置。", code)}</section>
    </div><small>引脚关系由 micropad.net、micropad.kicad_pcb 和符号库算出。点行号可打开原文件。</small></div>;
}
