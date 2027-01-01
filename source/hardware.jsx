import { db, loadPage, pageReady } from "./data.js";
const React = window.React, { useState, useMemo, useEffect } = React;
const num = (v, a, b) => Math.min(b, Math.max(a, +v || 0));
const tabOf = (tabs, f) => tabs.findIndex(([, t]) => t.id && db.pages[t.id].f === f);

// encoder.rs 第 19–36 行的查找表，逐项照录。1 顺时针，-1 逆时针
const ACT = [0, -1, 1, 0, 1, 0, 0, -1, -1, 0, 0, 1, 0, 1, -1, 0], CW = [0b00, 0b10, 0b11, 0b01];
function turn(rps, hold, loop, ppr = 24) {
  const edges = ppr * 4 * rps, dt = 1000 / edges; let t = 0, state = 0, count = 0, wrong = 0; const at = (ms) => CW[Math.floor(ms / dt) % 4];
  while (t < 1000) { state = ((state << 2) | at(t)) & 15; const a = ACT[state]; count += a; if (a < 0) wrong++; t += loop + (a ? hold : 0); }
  return { real: Math.floor(edges), count, wrong };
}
export function Encoder({ go, tabs }) {
  const [rps, speed] = useState(1), [hold, wait] = useState(10), [loop, cost] = useState(0.1), main = tabOf(tabs, "firmware/src/main.rs"), enc = tabOf(tabs, "firmware/src/encoder.rs");
  const r = useMemo(() => turn(rps, hold, loop), [rps, hold, loop]), line = useMemo(() => Array.from({ length: 101 }, (_, i) => { const v = 0.05 + i * 0.0495; return [v, turn(v, hold, loop)]; }), [hold, loop]);
  const max = 480, X = (v) => 36 + v * 88, Y = (c) => 150 - (c / max) * 120, edge = line.find(([, x]) => x.count < x.real * 0.95)?.[0];
  return <div className="hw9"><h3>旋钮转多快会漏掉刻度</h3>
    <p>主循环每认出一次转动就发一个按键，然后<button className="link" onClick={() => go(main, 363)}>停 10 毫秒</button>。这段时间不读旋钮。拖动转速，看读数什么时候跟不上，什么时候会反向。</p>
    <div className="fm9"><label>转速　{rps.toFixed(1)} 圈/秒<input type="range" min=".1" max="5" step=".1" value={rps} onChange={(e) => speed(+e.target.value)} /></label><label>发键后的等待（毫秒）<input type="number" min="0" max="50" value={hold} onChange={(e) => wait(num(e.target.value, 0, 50))} /></label><label>循环自身耗时（毫秒）<input type="number" min=".02" max="10" step=".05" value={loop} onChange={(e) => cost(num(e.target.value, 0.02, 10))} /></label></div>
    <div className={"rf9-now" + (r.count < r.real * 0.95 ? " bad" : "")}>{[["一秒内实际变化", r.real + " 次"], ["程序数到", r.count + " 次"], ["误判为反转", r.wrong + " 次"]].map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}<p role="status">{r.count < 0 ? "大部分变化被看成反方向，旋钮往右转，音量反而会降。" : r.wrong ? "两次采样之间走过三格，查表结果变成反方向。" : r.count < r.real * 0.95 ? "两次采样之间走过两格，查表得到“没有动作”，这些刻度丢失。" : "没有丢失。"}</p></div>
    <svg className="ch9" viewBox="0 0 500 178" role="img" aria-label="转速与读数的关系"><g stroke="var(--line)">{[0, 120, 240, 360, 480].map((v) => <line key={v} x1="36" x2="480" y1={Y(v)} y2={Y(v)} />)}</g><g fontSize="11" fill="var(--text2)">{[0, 240, 480].map((v) => <text key={v} x="30" y={Y(v) + 4} textAnchor="end">{v}</text>)}{[1, 2, 3, 4, 5].map((v) => <text key={v} x={X(v)} y="172" textAnchor="middle">{v} 圈/秒</text>)}</g>
      <polyline fill="none" stroke="var(--text2)" strokeDasharray="4 4" points={line.map(([v, x]) => X(v) + "," + Y(x.real)).join(" ")} /><polyline fill="none" stroke="var(--main)" strokeWidth="2" points={line.map(([v, x]) => X(v) + "," + Math.min(162, Y(x.count))).join(" ")} /><line x1={X(rps)} x2={X(rps)} y1="20" y2="160" stroke="var(--link)" /><text x="470" y="22" textAnchor="end" fontSize="11" fill="var(--text2)">虚线为实际次数，实线为程序读数</text></svg>
    <p>{edge ? `在当前设置下，转速超过约 ${edge.toFixed(1)} 圈/秒就开始丢失。` : "在 5 圈/秒以内没有丢失。"}把等待改成 0 可以看到瓶颈来自哪里。实际修改时，可以把计数放进引脚中断，主循环只负责取走累计值，代价是要处理中断里的抖动。</p>
    <small>查找表取自<button onClick={() => go(enc, 19)}>encoder.rs 第 19–36 行</button>，位移方式取自第 77–80 行，在浏览器里逐次执行。料号 PEC11R-4015F-S0024 按每圈 24 个脉冲、每个脉冲 4 次电平变化计算。假设匀速且没有触点抖动。循环自身耗时仓库没有给出，默认值是假设。没有在真板上测量。</small></div>;
}

// 换接口：尺寸从 KiCad 与 OpenSCAD 原件里读出来再计算
function facts() {
  const P = db.pages, scad = P["pad/hardware/case.scad"].data, edge = P["pad/hardware/micropad/gerbers/micropad-Edge_Cuts.gbr"].data, pcb = P["pad/hardware/micropad/micropad.kicad_pcb"].data;
  const v = (k) => { const L = scad.split("\n"), i = L.findIndex((l) => l.startsWith(k + " =")); return { v: parseFloat(L[i].split("=")[1]), l: i + 1 }; };
  const ys = [...edge.matchAll(/^X(-?\d+)Y(-?\d+)D/gm)].map((m) => +m[2] / 1e6), top = -Math.max(...ys), j = db.pcb.components.find((c) => c.ref === "J2");
  const mod = pcb.slice(pcb.indexOf("USB_C_Receptacle_Molex")), fab = [...mod.slice(0, mod.indexOf("(module", 20)).matchAll(/fp_line \(start (-?[\d.]+) (-?[\d.]+)\) \(end (-?[\d.]+) (-?[\d.]+)\) \(layer F\.Fab\)/g)].map((m) => m.slice(1).map(Number));
  return { length: v("usb_length"), height: v("usb_height"), pcbw: v("pcb_width"), wall: v("case_wall_thickness"), pcbh: v("pcb_height"), top, j, w: Math.max(...fab.flatMap((f) => [f[0], f[2]])) * 2, d: Math.max(...fab.flatMap((f) => [f[1], f[3]])), pcbLine: pcb.slice(0, pcb.indexOf("USB_C_Receptacle_Molex")).split("\n").length };
}
const PRESET = { c: ["USB-C（原设计 J2）", { pw: 12.35, ph: 6.5, plug: 6.65, note: "注塑头为规范允许的最大尺寸，很多线比这个窄" }], micro: ["Micro-B", { pw: 10.6, ph: 8.5, plug: 5, note: "未核对规范的占位数值，请按你的线实测" }], own: ["我的线和插座", { pw: 11, ph: 6, plug: 6.65, note: "量一下手头的线再填" }] };
const NEEDS = ["pad/hardware/case.scad", "pad/hardware/micropad/gerbers/micropad-Edge_Cuts.gbr", "pad/hardware/micropad/micropad.kicad_pcb"];
export function Connector({ go, tabs, save, keep }) {
  const [, tick] = useState(0), [err, fail] = useState(""), ok = NEEDS.every(pageReady); useEffect(() => { if (!ok) Promise.all(NEEDS.map(loadPage)).then(() => tick(1), (e) => fail(e.message)); }, []);
  const [kind, pick] = useState("c"), [d, set] = useState(PRESET.c[1]), [cut, open] = useState(null), [qty, count] = useState(5), [msg, say] = useState("");
  const f = useMemo(() => ok ? facts() : null, [ok]);
  if (!f) return <div className="load9 tall9" role="status">{err || "正在读取原件尺寸……"}</div>;
  const w = cut ?? f.length.v, h = f.height.v + 3, pcbGap = (f.pcbw.v + 3.2 - f.wall.v) / 2 - f.pcbw.v / 2, recess = +(f.j.y - f.d - f.top + pcbGap + f.wall.v / 2).toFixed(2), fits = d.pw + 0.4 <= w && d.ph + 0.4 <= h, loss = fits ? 0 : recess, left = Math.max(0, d.plug - loss);
  const T = (n) => tabOf(tabs, n), at = (file, l) => T(file) >= 0 ? <button onClick={() => go(T(file), l)}>{file.split("/").pop()}{l ? " L" + l : ""}</button> : <span>{file.split("/").pop()}{l ? " L" + l : ""}</span>;
  const rows = [
    ["原理图", "micropad.sch", kind === "c" ? "J2 与 CC1、CC2 下拉电阻已在原图中" : "换符号，重新核对引脚顺序。USB-C 的两个 CC 下拉电阻不再需要", kind !== "c"],
    ["封装", "hardware/micropad/micropad.kicad_pcb", kind === "c" ? `现用 Molex 1054500101，外形 ${f.w.toFixed(1)} × ${(f.d * 2).toFixed(1)} mm，${f.j.pads.length} 个焊盘` : "换封装后重新布 D+、D−、5V 和外壳接地，再跑一次 DRC", kind !== "c", f.pcbLine],
    ["物料表", "bom", "作者的表里 Micro B 和 USB-C 两行都在，下单前要删掉不用的一行。" + qty + " 套需要 " + qty + " 个插座" + (kind === "micro" ? "，5.1k 电阻可以不买" : "，5.1k 电阻 " + qty * 2 + " 个"), true],
    ["外壳开孔", "hardware/case.scad", fits ? `开孔 ${w} × ${h.toFixed(2)} mm，插头可以进去` : `开孔 ${w} × ${h.toFixed(2)} mm，插头注塑部分 ${d.pw} × ${d.ph} mm，进不去`, !fits || w !== f.length.v, f.length.l],
    ["制板文件", "hardware/micropad/gerbers", kind === "c" && w === f.length.v ? "板子没变，不用重新导出" : kind === "c" ? "只改外壳，制板文件不变" : "铜层、阻焊、钢网、钻孔都要重新导出，旧文件作废并标注版本", kind !== "c"],
    ["库存与测试", "", kind === "c" ? "上电前测 VBUS 对地阻值，两个方向各插一次，确认都能识别" : "旧板和旧外壳不能混用，上电前测 VBUS 对地阻值，再确认枚举和按键", true],
  ];
  const text = `# 接口改版单：Micropad ${PRESET[kind][0]}\n\n依据 blakesmith/micropad 提交 7f9e0d7f。作者在 TODO.org 中已标记完成 USB-C 改版和外壳开孔，仓库没有给出装配测量记录。本单由 V-CSDN 按原件尺寸计算，需要实物确认。\n\n- 数量：${qty} 套\n- 插头注塑部分：${d.pw} × ${d.ph} mm，金属部分长 ${d.plug} mm（${d.note}）\n- 外壳开孔：${w} × ${h.toFixed(2)} mm\n- 插座前沿到外壳外表面：约 ${recess} mm\n- 结论：${fits ? "注塑头能进入开孔，插入深度不受影响" : `注塑头被外壳挡住，预计少插入 ${loss} mm，金属部分剩余 ${left.toFixed(2)} mm 可用`}\n\n## 要改和要核对的文件\n\n${rows.map(([a, b, c, x]) => `- [ ] ${a}${b ? "（" + b + "）" : ""}：${c}${x ? "" : "（无需改动）"}`).join("\n")}\n\n## 回退\n\n保留旧版制板文件和外壳 STL，文件名带版本号。新板首件不通过时，按旧版继续生产。\n`;
  const S = 9, cx = 150, cy = 70;
  return <div className="hw9"><h3>换一种接口，哪些文件跟着改</h3><p>填入手头线材的插头尺寸。板框、插座位置和外壳尺寸从原件读取。</p>
    <div className="e8-tools">{Object.entries(PRESET).map(([k, [t, v]]) => <button key={k} aria-pressed={k === kind} onClick={() => { pick(k); set(v); open(null); }}>{t}</button>)}</div>
    <div className="fm9">{[["pw", "插头注塑宽（mm）", 4, 20], ["ph", "插头注塑高（mm）", 2, 15], ["plug", "金属部分长（mm）", 2, 15]].map(([k, t, a, b]) => <label key={k}>{t}<input type="number" step=".05" value={d[k]} onChange={(e) => set({ ...d, [k]: num(e.target.value, a, b), note: "自行填写" })} /></label>)}<label>外壳开孔宽（mm）<input type="number" step=".1" value={w} onChange={(e) => open(num(e.target.value, 4, 30))} /></label><label>制作套数<input type="number" min="1" value={qty} onChange={(e) => count(Math.floor(num(e.target.value, 1, 10000)))} /></label></div>
    <div className="cn9"><svg viewBox="0 0 300 140" role="img" aria-label="开孔与插头正面对照"><rect x="4" y="4" width="292" height="132" rx="8" fill="var(--soft)" stroke="var(--line)" /><rect x={cx - w * S / 2} y={cy - h * S / 2} width={w * S} height={h * S} rx={S} fill="#1b2430" /><rect x={cx - d.pw * S / 2} y={cy - d.ph * S / 2} width={d.pw * S} height={d.ph * S} rx={S * 1.4} fill="none" stroke={fits ? "var(--ok)" : "var(--main)"} strokeWidth="2.5" /><text x={cx} y="20" textAnchor="middle" fontSize="11" fill="var(--text2)">从外面看：深色是开孔，{fits ? "绿" : "红"}框是插头注塑部分</text></svg>
      <div className={"rf9-now" + (fits ? "" : " bad")}>{[["开孔", `${w} × ${h.toFixed(2)} mm`], ["插座离外表面", recess + " mm"], ["可插入长度", left.toFixed(2) + " mm"]].map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}<p role="status">{fits ? "插头能进入开孔。" : `插头被外壳挡住，会少插 ${loss} mm。把开孔加宽到 ${(d.pw + 0.4).toFixed(2)} mm 以上，或换窄头的线。`}</p></div></div>
    <div className="e8-table"><table><thead><tr><th>文件</th><th>结论</th><th>改动</th></tr></thead><tbody>{rows.map(([a, b, c, x, l]) => <tr key={a}><td>{a}<br />{b === "bom" ? <button onClick={() => go(tabs.findIndex(([, t]) => t.mode === "bom"))} disabled={tabs.findIndex(([, t]) => t.mode === "bom") < 0}>bom.org</button> : b && at(b, l)}</td><td>{c}</td><td>{x ? <b className="bad9">要处理</b> : "不变"}</td></tr>)}</tbody></table></div>
    <div className="e8-tools"><button className="go9" onClick={() => save("接口改版单.md", text)}>下载改版单</button><button onClick={() => keep(text, "接口改版单 " + PRESET[kind][0], { name: "blakesmith/micropad 7f9e0d7f", url: "https://github.com/blakesmith/micropad", license: "MIT", at: "hw.30" }).then(() => say("已存入私人知识库"), () => say("没有保存成功"))}>存入私人知识库</button><small role="status">{msg}</small></div>
    <small>USB-C 注塑头上限 12.35 × 6.5 mm 来自 <a href="https://www.amphenol-socapex.com/faq/products?page=22" target="_blank" rel="noreferrer">Amphenol Socapex 对 USB-IF 要求的说明 ↗</a>，2027 年 1 月 1 日查阅。开孔高度按 case.scad 第 166 行 usb_height + 3 计算，前沿距离按板框、插座外形线和壁厚推算。公差和装配偏差没有计入，需要实物试插。</small></div>;
}
