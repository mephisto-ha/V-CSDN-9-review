import { createMachine, build, examples, pinName, pinList, verify, KINDS } from "./avr";
import { renderBoard } from "./board";
import { lessons, added, askAI } from "./lessons";
import { CHECKS, describe, runCheck } from "./probe";
const React = window.React, { useState: S, useRef: R, useEffect: E, useMemo: M } = React;
const idle = { pins: [], ms: 0, pc: 0, adch: 0, serial: "", line: 0 };
const get = (k, d) => { try { return JSON.parse(localStorage.getItem("vckb:" + k)) ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem("vckb:" + k, JSON.stringify(v)); } catch { /* 存不下就只留在本次会话 */ } };
const stored = () => get("boards", []).flatMap((x) => { try { return [verify(x)]; } catch { return []; } });

/* ---- C 高亮 ---- */
const KW = /^(if|else|while|for|do|switch|case|default|break|continue|return|static|volatile|const|typedef|enum|sizeof|unsigned|signed|ISR)$/;
const TY = /^(void|char|int|long|short|bool|u?int(8|16|32)_t)$/;
const RG = /^(PORT[BCD]|DDR[BCD]|PIN[BCD]|TCCR\w+|TCNT\w+|OCR\w+|TIMSK\d|TIFR\d|ADC\w*|ADMUX|UBRR0\w?|UCSR0[ABC]|UDR0|EICRA|EIMSK|PCICR|PCMSK\d|SREG)$/;
export const paint = (src) => {
  const out = [], re = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(^[ \t]*#\w+)|(\b\d\w*)|([A-Za-z_]\w*)/gm;
  let i = 0, m, k = 0;
  while ((m = re.exec(src))) {
    if (m.index > i) out.push(src.slice(i, m.index));
    const c = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "n" : KW.test(m[5]) ? "k" : TY.test(m[5]) ? "t" : RG.test(m[5]) ? "r" : src[re.lastIndex] === "(" ? "f" : "";
    out.push(c ? <i key={k++} className={"h-" + c}>{m[0]}</i> : m[0]);
    i = re.lastIndex;
  }
  out.push(src.slice(i));
  return out;
};
export function Editor({ value, set, bad, now, fresh, lock, plain, label }) {
  const back = R(), num = R(), lines = value.split("\n");
  const sync = (e) => { back.current.scrollTop = num.current.scrollTop = e.target.scrollTop; back.current.scrollLeft = e.target.scrollLeft; };
  const tab = (e) => {
    if (e.key !== "Tab" || e.shiftKey) return;
    e.preventDefault();
    const t = e.target, a = t.selectionStart;
    set(value.slice(0, a) + "  " + value.slice(t.selectionEnd));
    requestAnimationFrame(() => (t.selectionStart = t.selectionEnd = a + 2));
  };
  return (
    <div className={"c-ed" + (lock ? " lock" : "")}>
      <pre ref={num} className="c-no" aria-hidden="true">
        {lines.map((_, i) => <span key={i} className={(bad === i + 1 ? "bad " : "") + (now === i + 1 ? "now " : "") + (fresh?.has(i + 1) ? "new" : "")}>{i + 1}{"\n"}</span>)}
      </pre>
      <div className="c-pg">
        <pre ref={back} className="c-hl" aria-hidden="true">{plain ? value : paint(value)}{"\n\n"}</pre>
        <textarea aria-label={label || "源码"} placeholder="在这里写。不知道怎么开头，先点右上角的“看参考”，看懂了再回来自己写。" spellCheck={false} wrap="off" value={value} readOnly={lock} onScroll={sync} onKeyDown={lock ? undefined : tab} onChange={(e) => set(e.target.value)} />
      </div>
    </div>
  );
}

function Board({ parts, input, out }) {
  const view = R(), box = R(), [flat, F] = S(false);
  E(() => {
    try { view.current = renderBoard(box.current, parts); } catch { F(true); }
    return () => view.current?.dispose();
  }, [parts]);
  E(() => { view.current?.update(out, input); }, [out, input, parts]);
  return (
    <div className="v-model">
      <div ref={box} />
      {flat ? (
        <section>
          <strong>Arduino Uno · 端口监视</strong>
          <p>当前设备无法启用 WebGL。固件仍可运行。</p>
          {parts.map(([t, p], k) => <p key={p}>{pinName(p)}　{t}　{t === "LED" ? (out.pins[k] ? "亮" : "灭") : t === "电位器" ? (input[p] ?? 65) + "%" : input[p] ? "按下" : "松开"}</p>)}
        </section>
      ) : (<><small>拖动旋转 · 滚轮缩放</small><button onClick={() => view.current?.reset()}>复位视角</button></>)}
    </div>
  );
}

/* ---- 自己写验收 ---- */
const FIELDS = {
  period: [["pin", "led"], ["ms", "ms"]], follow: [["key", "key"], ["pin", "led"], ["in", "ms"]], once: [["key", "key"], ["pin", "led"]],
  serial: [["has", "text"], ["by", "ms"]], level: [["pin", "led"], ["at", "ms"], ["v", "hl"]], volts: [["adc", "pot"], ["pin", "led"], ["steps", "steps"]], alive: [],
};
const LAB = { pin: "输出", key: "按键", adc: "电压输入", ms: "周期 ms", in: "几 ms 内", by: "几 ms 内", at: "第几 ms", has: "文字", v: "电平", steps: "电压:高低" };
function Rules({ list, set, parts, res }) {
  const of = (t) => parts.filter((p) => (t === "led" ? p[0] === "LED" : t === "pot" ? p[0] === "电位器" : p[0].startsWith("按键"))).map((p) => p[1]);
  const make = (k) => {
    const led = of("led")[0] ?? 13, key = of("key")[0] ?? 2, pot = of("pot")[0] ?? 14;
    return { k, ...{ period: { pin: led, ms: 1000 }, follow: { key, pin: led, in: 5 }, once: { key, pin: led }, serial: { has: "ready", by: 50 }, level: { pin: led, at: 5, v: true }, volts: { adc: pot, pin: led, steps: [[1, 0], [3.5, 1]] }, alive: {} }[k] };
  };
  const up = (i, f, v) => set(list.map((c, j) => (j === i ? { ...c, [f]: v } : c)));
  return (
    <div className="c-rules">
      {list.map((c, i) => (
        <div key={i} className={res?.[i] ? (res[i].ok ? "ok" : "no") : ""}>
          <select aria-label="检查类型" value={c.k} onChange={(e) => set(list.map((x, j) => (j === i ? make(e.target.value) : x)))}>
            {Object.keys(FIELDS).map((k) => <option key={k} value={k}>{CHECKS[k].n}</option>)}
          </select>
          {FIELDS[c.k].map(([f, t]) => (
            <label key={f}>{LAB[f]}
              {["led", "key", "pot"].includes(t) ? <select value={c[f]} onChange={(e) => up(i, f, +e.target.value)}>{[...new Set([c[f], ...of(t)])].map((n) => <option key={n} value={n}>{pinName(n)}</option>)}</select>
                : t === "hl" ? <select value={c.v ? 1 : 0} onChange={(e) => up(i, f, e.target.value === "1")}><option value="1">高</option><option value="0">低</option></select>
                : t === "steps" ? <input defaultValue={c.steps.map((x) => x.map(Number).join(":")).join(" ")} onBlur={(e) => { const s = e.target.value.trim().split(/\s+/).map((x) => x.split(":").map(Number)).filter((x) => x.length === 2 && x.every(Number.isFinite)); if (s.length) up(i, f, s.slice(0, 12)); }} />
                : t === "text" ? <input value={c[f]} maxLength={40} onChange={(e) => up(i, f, e.target.value)} />
                : <input className="n" type="number" min="1" max="3000" value={c[f]} onChange={(e) => up(i, f, Math.max(1, Math.min(3000, +e.target.value || 1)))} />}
            </label>
          ))}
          <button onClick={() => set(list.filter((_, j) => j !== i))}>删除</button>
          {res?.[i] && <p>{res[i].ok ? "✓ " : "✗ "}{res[i].got}</p>}
        </div>
      ))}
      <button disabled={list.length >= 12} onClick={() => set([...list, make("period")])}>＋ 加一条检查</button>
    </div>
  );
}

const blank = { name: "自由工程", mode: "C", parts: lessons[0].parts, code: lessons[1].code, checks: [{ k: "alive" }] };
export function Bench({ D }) {
  const [free, setFree] = S(() => get("cfree", false)), [at, setAt] = S(() => Math.min(lessons.length - 1, get("cstep", 0)));
  const [work, W] = S(() => get("cwork", {})), [pass, setPass] = S(() => get("cpass", {}));
  const les = lessons[at], fromStep = (i) => ({ name: "第 " + (i + 1) + " 步 " + lessons[i].t, mode: "C", parts: lessons[i].parts, code: work[i] ?? lessons[i].start, checks: work["c" + i] ?? lessons[i].checks });
  const [pr, P] = S(() => (get("cfree", false) ? stored()[0] ?? blank : fromStep(Math.min(lessons.length - 1, get("cstep", 0)))));
  const [db, setDb] = S(stored), [msg, Msg] = S(""), [err, setErr] = S(null), [bt, setBt] = S(null), [out, O] = S(idle), [vars, Vr] = S([]);
  const [run, G] = S(false), [input, I] = S({}), [res, setRes] = S(null), [busy, B] = S(false), [tab, T] = S("check"), [ref, setRef] = S(false), [want, setWant] = S("");
  const mc = R(null), sig = R({}), raf = R(), file = R(), box = R(), dirty = R(false);
  const checks = pr.checks ?? [], own = free || les.own;
  const stop = () => { cancelAnimationFrame(raf.current); G(false); };
  E(() => () => cancelAnimationFrame(raf.current), []);
  const reset = () => { stop(); mc.current = null; O(idle); Vr([]); };
  /* 停手 0.4 秒后自动编译，错误直接标在行上 */
  E(() => {
    const t = setTimeout(() => {
      try { setBt(build(pr)); setErr(null); }
      catch (e) { setBt(null); setErr(pr.code.trim() ? { m: e.message, line: e.line, hint: e.hint } : null); }
    }, 400);
    return () => clearTimeout(t);
  }, [pr.code, pr.mode]);
  const change = (x) => {
    reset(); setRes(null); Msg(""); dirty.current = true;
    const n = { ...pr, ...x };
    P(n);
    if (!free) W((w) => { const v = { ...w, [at]: n.code, ["c" + at]: n.checks }; put("cwork", v); return v; });
  };
  const load = (p) => { reset(); setRes(null); setRef(false); P(p); sig.current = {}; I({}); dirty.current = false; Msg(""); };
  const go = (i) => { setFree(false); put("cfree", false); setAt(i); put("cstep", i); load(fromStep(i)); T("check"); };
  const setIn = (p, n) => { sig.current = { ...sig.current, [p]: n }; I(sig.current); };
  const machine = () => {
    if (mc.current) return mc.current;
    const b = build(pr);
    setBt(b); setErr(null);
    return (mc.current = createMachine(pr, b));
  };
  const fail = (e) => { stop(); setErr({ m: e.message, line: e.line, hint: e.hint }); };
  const show = (o) => { O(o); const m = mc.current; if (m.built.vars) Vr(m.built.vars.map((v) => (v.t.k === "int" ? m.mem(v.a, v.t) : v.t.k === "arr" && v.t.of.k === "int" ? Array.from({ length: Math.min(12, v.t.n) }, (_, i) => m.mem(v.a + i * v.t.of.size, v.t.of)).join(" ") : "0x" + m.mem(v.a, { size: 2, u: true }).toString(16)))); };
  function tick() {
    try {
      const t0 = performance.now(); let o;
      for (let k = 0; k < 7 && performance.now() - t0 < 13; k++) o = mc.current.step(sig.current, 38000);
      show(o);
      raf.current = requestAnimationFrame(tick);
    } catch (e) { fail(e); }
  }
  const start = () => { try { machine(); G(true); tick(); } catch (e) { fail(e); } };
  const step = () => { try { stop(); const m = machine(); show(pr.mode === "C" ? m.line(sig.current) : m.step(sig.current, 1)); } catch (e) { fail(e); } };
  async function accept() {
    stop(); T("check"); setRes(null); B(true);
    let b;
    try { b = build(pr); setBt(b); setErr(null); } catch (e) { B(false); return fail(e); }
    const r = [];
    for (const c of checks) { await new Promise((f) => setTimeout(f, 16)); r.push(runCheck(c, pr, b)); setRes([...r]); }
    B(false);
    if (!free && r.length && r.every((x) => x.ok)) setPass((p) => { const v = { ...p, [at]: 1 }; put("cpass", v); return v; });
  }
  const save = () => {
    try {
      const v = verify(pr), list = [v, ...db.filter((x) => x.name !== v.name)].slice(0, 40);
      put("boards", list); setDb(list); dirty.current = false; Msg("已保存到本机");
    } catch (e) { fail(e); }
  };
  const dl = (name, text) => { const a = document.createElement("a"); a.download = name; a.href = URL.createObjectURL(new Blob([text], { type: "application/octet-stream" })); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  const [ask, setAsk] = S(null);
  const guard = (f) => (free && dirty.current ? setAsk(() => f) : f());
  const openFree = (p) => { setFree(true); put("cfree", true); load(p); };
  async function read(f) {
    try {
      if (!f) return;
      if (f.size > 350000) throw Error("文件过大。");
      const src = await f.text(), nm = f.name.replace(/\.[^.]+$/, "");
      guard(() => { try { openFree(/\.json$/i.test(f.name) ? verify(JSON.parse(src)) : { ...pr, name: nm, mode: /\.hex$/i.test(f.name) ? "HEX" : /\.(asm|s)$/i.test(f.name) ? "ASM" : "C", code: src }); Msg("已载入 " + f.name); } catch (e) { fail(e); } });
    } catch (e) { fail(e); }
  }
  const used = (p) => pr.parts.some((a) => a[1] === p);
  const add = (t) => { const p = pinList(t).reverse().find((n) => !used(n)); if (p !== undefined) change({ parts: [...pr.parts, [t, p]] }); };
  const fresh = M(() => (ref ? added(les.start, les.code) : null), [ref, at]);
  const okAll = res && !busy && res.length === checks.length && res.length > 0 && res.every((x) => x.ok), nPass = res?.filter((x) => x.ok).length ?? 0;
  const isC = pr.mode === "C", rows = bt?.rows?.filter((x) => x.w).length;
  const pipe = [
    ["写 C", `${pr.code.trim() ? pr.code.trimEnd().split("\n").length : 0} 行`, pr.code.trim() ? 1 : 0, () => box.current?.querySelector("textarea")?.focus()],
    ["编译", err ? `第 ${err.line ?? "?"} 行有错` : bt ? (bt.warns?.length ? `通过，${bt.warns.length} 条提醒` : "通过") : "等待", err ? 2 : bt ? 1 : 0, () => T("asm")],
    ["看汇编", rows ? `${rows} 条指令` : "—", bt && isC ? 1 : 0, () => T("asm")],
    ["上板运行", out.ms ? `${out.ms < 1000 ? out.ms.toFixed(1) + " ms" : (out.ms / 1000).toFixed(2) + " s"}` : "未运行", run ? 1 : out.ms ? 1 : 0, () => (run ? stop() : start())],
    ["验收", busy ? "检查中" : res ? `${nPass} / ${checks.length} 通过` : `${checks.length} 条`, okAll ? 1 : res && !busy ? 2 : 0, accept],
    ["导出", bt ? `${bt.flash} 字节` : "—", okAll ? 1 : 0, () => { try { const b = build(pr); if (b.hex) dl((free ? pr.name : "main") + ".hex", b.hex); } catch (e) { fail(e); } }],
  ];
  return (
    <div className="vsite v-bench c-bench">
      <section className="ed-box v-title">
        <h2>C 固件仿真</h2>
        <b>ATmega328P · 源码在网页里编译成机器码，再逐条执行</b>
        <span />
        <div className="seg" role="group" aria-label="模式">
          <button aria-pressed={!free} onClick={() => guard(() => go(at))}>跟着写</button>
          <button aria-pressed={free} onClick={() => !free && openFree(db[0] ?? blank)}>自由工程</button>
        </div>
        <D to="/sim/uno-blink">Arduino 草图</D>
        <D to="/sim/lab">信号实验</D>
      </section>
      {!free && (
        <nav className="c-steps ed-box" aria-label="步骤">
          {lessons.map((l, i) => <button key={i} aria-current={i === at ? "step" : undefined} className={pass[i] ? "done" : ""} onClick={() => go(i)}><i>{pass[i] ? "✓" : i + 1}</i>{l.t}</button>)}
        </nav>
      )}
      <ol className="c-pipe">
        {pipe.map(([n, s, st, f], i) => <li key={n} className={["", "ok", "no"][st]}><button onClick={f}><b>{n}</b><span>{s}</span></button>{i < 5 && <em aria-hidden="true">→</em>}</li>)}
      </ol>
      {ask && <div className="ed-box ed-pad c-ask" role="alertdialog"><p>当前工程有没保存的修改，继续会丢掉它们。</p><button className="ed-primary" onClick={() => { const f = ask; setAsk(null); dirty.current = false; f(); }}>不保存，继续</button><button onClick={() => { save(); const f = ask; setAsk(null); f(); }}>先保存</button><button onClick={() => setAsk(null)}>取消</button></div>}
      <section className="ed-box">
        {free ? (
          <div className="v-tools">
            <select aria-label="打开工程" value="" onChange={(e) => { const v = e.target.value; if (v) guard(() => load(v[0] === "s" ? { ...fromStep(+v.slice(1)), code: lessons[+v.slice(1)].code || lessons[1].code } : v[0] === "x" ? examples[+v.slice(1)] : db[+v.slice(1)])); }}>
              <option value="">打开工程</option>
              <optgroup label="C 示例">{lessons.filter((l) => !l.own && !l.hex).map((l, i) => <option key={i} value={"s" + i}>{l.t}</option>)}</optgroup>
              <optgroup label="汇编示例">{examples.map((l, i) => <option key={i} value={"x" + i}>{l.name}</option>)}</optgroup>
              <optgroup label="本机工程">{db.map((l, i) => <option key={i} value={"d" + i}>{l.name}</option>)}</optgroup>
            </select>
            <button onClick={() => guard(() => load({ ...blank, name: "新工程 " + (db.length + 1), code: lessons[0].code }))}>新建</button>
            <input aria-label="工程名称" maxLength={60} value={pr.name} onChange={(e) => { P({ ...pr, name: e.target.value }); dirty.current = true; }} />
            <button onClick={save}>保存</button>
            <button onClick={() => file.current.click()}>导入</button>
            <input hidden ref={file} type="file" accept=".c,.hex,.asm,.s,.json" onChange={(e) => { read(e.target.files[0]); e.target.value = ""; }} />
            <button onClick={() => { try { dl(pr.name + ".json", JSON.stringify(verify(pr), null, 2)); } catch (e) { fail(e); } }}>导出工程</button>
            <span role="status">{msg}</span>
          </div>
        ) : (
          <div className="c-les">
            <h3>第 {at + 1} 步　{les.t}</h3>
            <p className="goal">{les.goal}</p>
            {les.why.map((x) => <p key={x}>{x}</p>)}
          </div>
        )}
        <div className="v-layout">
          <div className="v-code" ref={box}>
            <div className="v-line">
              <strong>{ref ? "参考写法，左侧标出的是这一步新增的行" : isC ? "main.c" : pr.mode === "ASM" ? "main.asm" : "firmware.hex"}</strong>
              {free && <select aria-label="源码格式" value={pr.mode} onChange={(e) => change({ mode: e.target.value })}><option value="C">C</option><option value="ASM">汇编</option><option value="HEX">HEX</option></select>}
              {!free && !les.own && <button onClick={() => setRef(!ref)}>{ref ? "回到我写的" : "看参考"}</button>}
              {ref && <button className="ed-primary" onClick={() => { setRef(false); change({ code: les.code }); }}>用这份</button>}
              {!free && !ref && <button onClick={() => change({ code: les.start, checks: les.checks })}>从头写</button>}
            </div>
            {ref ? <Editor value={les.code} fresh={fresh} lock label="参考源码" /> : <Editor value={pr.code} set={(code) => change({ code })} bad={err?.line} now={!run && out.ms ? out.line : 0} plain={!isC} />}
            {err && <p className="c-msg no" role="alert"><b>{err.line ? `第 ${err.line} 行　` : ""}{err.m}</b>{err.hint && <span>{err.hint}</span>}</p>}
            {!err && bt?.warns?.map((w, i) => <p className="c-msg" key={i}><b>第 {w.ln} 行　{w.msg}</b>{w.hint && <span>{w.hint}</span>}</p>)}
            <div className="v-line c-run">
              <button className="ed-primary" onClick={run ? stop : start}>{run ? "暂停" : out.ms ? "继续" : "运行"}</button>
              <button disabled={run} onClick={step}>{isC ? "走一行" : "单步"}</button>
              <button onClick={reset}>复位</button>
              <button onClick={accept} disabled={busy}>{busy ? "检查中" : "验收"}</button>
              <span>{out.ms ? `${out.ms.toFixed(3)} ms　PC 0x${out.pc.toString(16).padStart(4, "0")}` : ""}</span>
            </div>
          </div>
          <div>
            <Board parts={pr.parts} out={out} input={input} />
            <div className="v-line">
              <strong>接线</strong>
              {KINDS.map((t) => <button key={t} disabled={pr.parts.length >= 6} onClick={() => add(t)}>＋ {t}</button>)}
            </div>
            {pr.parts.map(([t, p], k) => (
              <div className="v-part" key={p}>
                <b>{t}</b>
                <select aria-label={t + " 引脚"} value={p} onChange={(e) => change({ parts: pr.parts.map((a, j) => (j === k ? [t, +e.target.value] : a)) })}>
                  {pinList(t).map((n) => <option value={n} key={n} disabled={n !== p && used(n)}>{pinName(n)}</option>)}
                </select>
                {t === "LED" ? <span className={out.pins[k] ? "v-on" : ""}>● {out.pins[k] ? "亮" : "灭"}</span>
                  : t === "电位器" ? <><input aria-label="电位器输入" type="range" min="0" max="100" value={input[p] ?? 65} onChange={(e) => setIn(p, +e.target.value)} /><span>{((input[p] ?? 65) * 0.05).toFixed(2)} V</span></>
                  : <button className={input[p] ? "down" : ""} onPointerDown={(e) => { e.target.setPointerCapture(e.pointerId); setIn(p, true); }} onLostPointerCapture={() => setIn(p, false)} onKeyDown={(e) => { if (e.key === " ") { e.preventDefault(); setIn(p, true); } }} onKeyUp={() => setIn(p, false)} onBlur={() => setIn(p, false)}>{input[p] ? (t === "按键" ? "高电平" : "低电平") : "按住"}</button>}
                <button onClick={() => change({ parts: pr.parts.filter((_, i) => k !== i) })}>移除</button>
              </div>
            ))}
            <div className="v-monitor"><strong>串口监视器 · 9600</strong><pre>{out.serial || "还没有收到内容"}</pre></div>
          </div>
        </div>
      </section>
      <section className="ed-box c-pan">
        <div className="ed-tabs" role="tablist">
          {[["check", "验收"], ["asm", "汇编对照"], ["vars", "变量"], ["hex", "机器码"]].map(([k, n]) => <button key={k} role="tab" aria-selected={tab === k} aria-pressed={tab === k} onClick={() => T(k)}>{n}</button>)}
        </div>
        {tab === "check" && (
          <div className="ed-pad">
            {own ? <Rules list={checks} parts={pr.parts} res={res} set={(c) => change({ checks: c })} /> : (
              <ul className="c-chk">{checks.map((c, i) => <li key={i} className={res?.[i] ? (res[i].ok ? "ok" : "no") : ""}><b>{describe(c)}</b><span>{res?.[i] ? res[i].got : busy ? "检查中" : "还没检查"}</span></li>)}</ul>
            )}
            {okAll && !free && <p className="c-next">这一步做完了。{at < lessons.length - 1 && <button className="ed-primary" onClick={() => go(at + 1)}>第 {at + 2} 步：{lessons[at + 1].t}</button>}</p>}
            {les.hex && !free && <pre className="c-cmd">{"avrdude -p m328p -c arduino -b 115200 -P COM3 -U flash:w:main.hex:i\n\nCOM3 换成设备管理器里看到的端口号。macOS 和 Linux 是 /dev/cu.usbmodem* 或 /dev/ttyACM0。"}</pre>}
            {own && (
              <div className="c-askai">
                <h4>交给 AI 的需求</h4>
                <textarea aria-label="补充要求" rows={2} placeholder="还想要什么，用一两句话写在这里" value={want} onChange={(e) => setWant(e.target.value)} />
                <pre>{askAI(checks.map(describe), want.trim())}</pre>
                <button className="ed-primary" onClick={(e) => { const b = e.target; navigator.clipboard?.writeText(askAI(checks.map(describe), want.trim())).then(() => { b.textContent = "已复制"; setTimeout(() => (b.textContent = "复制需求"), 1500); }, () => Msg("复制失败，请手动选中")); }}>复制需求</button>
              </div>
            )}
          </div>
        )}
        {tab === "asm" && (bt?.rows ? <Asm src={pr.code} rows={bt.rows} now={out.line} /> : <p className="ed-pad">{err ? "先把错误改掉，才能看到汇编。" : "只有 C 工程有逐行对照。"}</p>)}
        {tab === "vars" && (
          <div className="ed-pad">
            {bt?.vars?.length ? <table className="c-vars"><thead><tr><th>变量</th><th>类型</th><th>内存地址</th><th>现在的值</th></tr></thead><tbody>{bt.vars.map((v, i) => <tr key={v.name}><td>{v.name}</td><td>{v.type}</td><td>0x{v.a.toString(16).padStart(4, "0")}</td><td>{vars[i] ?? "—"}</td></tr>)}</tbody></table> : <p>没有全局变量。局部变量在栈上，函数结束就不在了。</p>}
            {bt?.ram !== undefined && <p className="ed-quiet">程序占 {bt.flash} / 32768 字节闪存，全局变量占 {bt.ram} / 2048 字节内存，其余留给栈。</p>}
          </div>
        )}
        {tab === "hex" && <div className="ed-pad"><pre className="c-hex">{bt?.hex ?? (pr.mode === "HEX" ? pr.code : "编译通过后显示。")}</pre></div>}
      </section>
      <section className="ed-box ed-pad v-notes">
        <h3>能做什么，不能做什么</h3>
        <p>编译器支持整数、指针、数组、函数、递归、枚举、switch、中断和常用寄存器，不支持浮点、结构体和多文件。它不做深度优化，所以代码比 avr-gcc 编译的大一些，行为一致。</p>
        <p>芯片部分模拟了端口、定时器、ADC、中断和串口发送。电源、限流、走线和电气故障没有模拟。D0–D7 对应 PD0–PD7，D8–D13 对应 PB0–PB5，A0–A5 对应 ADC0–ADC5。</p>
        <a href="https://github.com/wokwi/avr8js" target="_blank" rel="noreferrer">芯片模型 AVR8js 0.21.2 ↗</a>　<a href="https://threejs.org/" target="_blank" rel="noreferrer">三维 Three.js r149 ↗</a>
      </section>
    </div>
  );
}
function Asm({ src, rows, now }) {
  const lines = src.split("\n");
  /* 连续属于同一行 C 的指令归成一组 */
  const g = M(() => {
    const out = [];
    let name = "";
    for (const r of rows) {
      if (r.l !== undefined) { if (!r.l.startsWith(".")) name = r.l; out.push({ l: r.l }); continue; }
      const last = out.at(-1);
      if (last?.r && last.ln === r.ln) last.r.push(r); else out.push({ ln: r.ln, r: [r], name });
    }
    return out;
  }, [rows]);
  const mine = g.filter((x) => (x.l ? true : x.ln > 0)), [all, A] = S(false), list = all ? g : mine.filter((x, i) => !x.l || (mine[i + 1] && !mine[i + 1].l) || !x.l.startsWith("__"));
  return (
    <div className="c-asm">
      <p className="ed-quiet"><label><input type="checkbox" checked={all} onChange={(e) => A(e.target.checked)} /> 连启动代码和运行库一起看</label></p>
      {list.map((x, i) => x.l ? <h5 key={i}>{x.l}:</h5> : (
        <div key={i} className={x.ln && x.ln === now ? "now" : ""}>
          <pre className="s">{x.ln ? <><em>{x.ln}</em>{paint(lines[x.ln - 1]?.trim() ?? "")}</> : <em>自动生成</em>}</pre>
          <pre>{x.r.map((r) => `${(r.pc * 2).toString(16).padStart(4, "0")}  ${(r.w.length > 4 ? "…" : r.w.map((w) => w.toString(16).padStart(4, "0")).join(" ")).padEnd(10)} ${r.t}`).join("\n")}</pre>
        </div>
      ))}
    </div>
  );
}
