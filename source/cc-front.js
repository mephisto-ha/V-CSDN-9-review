/* C 子集前端：词法、预处理、语法、类型。
   目标芯片 ATmega328P：int 是 16 位，long 是 32 位，没有浮点。
   报错尽量说清“哪一行、为什么、怎么改”。 */
export class CError extends Error {
  constructor(msg, line, hint) {
    super(msg);
    this.line = line;
    this.hint = hint;
  }
}

/* ---------- 寄存器和位名，地址取自 ATmega328P 数据手册 ---------- */
export const R8 = {
  PINB: 0x23, DDRB: 0x24, PORTB: 0x25, PINC: 0x26, DDRC: 0x27, PORTC: 0x28, PIND: 0x29, DDRD: 0x2a, PORTD: 0x2b,
  TIFR0: 0x35, TIFR1: 0x36, TIFR2: 0x37, PCIFR: 0x3b, EIFR: 0x3c, EIMSK: 0x3d, GPIOR0: 0x3e, GTCCR: 0x43,
  TCCR0A: 0x44, TCCR0B: 0x45, TCNT0: 0x46, OCR0A: 0x47, OCR0B: 0x48, GPIOR1: 0x4a, GPIOR2: 0x4b, SMCR: 0x53, MCUSR: 0x54,
  MCUCR: 0x55, SPL: 0x5d, SPH: 0x5e, SREG: 0x5f, WDTCSR: 0x60, PRR: 0x64, PCICR: 0x68, EICRA: 0x69, PCMSK0: 0x6b,
  PCMSK1: 0x6c, PCMSK2: 0x6d, TIMSK0: 0x6e, TIMSK1: 0x6f, TIMSK2: 0x70, ADCL: 0x78, ADCH: 0x79, ADCSRA: 0x7a,
  ADCSRB: 0x7b, ADMUX: 0x7c, DIDR0: 0x7e, TCCR1A: 0x80, TCCR1B: 0x81, TCCR1C: 0x82, TCNT1L: 0x84, TCNT1H: 0x85,
  OCR1AL: 0x88, OCR1AH: 0x89, OCR1BL: 0x8a, OCR1BH: 0x8b, TCCR2A: 0xb0, TCCR2B: 0xb1, TCNT2: 0xb2, OCR2A: 0xb3,
  OCR2B: 0xb4, UCSR0A: 0xc0, UCSR0B: 0xc1, UCSR0C: 0xc2, UBRR0L: 0xc4, UBRR0H: 0xc5, UDR0: 0xc6,
};
export const R16 = { TCNT1: 0x84, ICR1: 0x86, OCR1A: 0x88, OCR1B: 0x8a, ADC: 0x78, ADCW: 0x78, UBRR0: 0xc4 };
const BITS = {};
const list = (s) => s.split(" ").forEach((n, i) => n !== "-" && (BITS[n] = i));
[
  "ADPS0 ADPS1 ADPS2 ADIE ADIF ADATE ADSC ADEN", "MUX0 MUX1 MUX2 MUX3 - ADLAR REFS0 REFS1", "ADTS0 ADTS1 ADTS2",
  "MPCM0 U2X0 UPE0 DOR0 FE0 UDRE0 TXC0 RXC0", "TXB80 RXB80 UCSZ02 TXEN0 RXEN0 UDRIE0 TXCIE0 RXCIE0",
  "UCPOL0 UCSZ00 UCSZ01 USBS0 UPM00 UPM01 UMSEL00 UMSEL01", "PCIE0 PCIE1 PCIE2", "ISC00 ISC01 ISC10 ISC11",
  "INT0 INT1", "INTF0 INTF1", "SE SM0 SM1 SM2", "PCIF0 PCIF1 PCIF2",
].forEach(list);
for (const t of [0, 1, 2]) {
  list(`WGM${t}0 WGM${t}1 - - COM${t}B0 COM${t}B1 COM${t}A0 COM${t}A1`);
  list(`CS${t}0 CS${t}1 CS${t}2 WGM${t}2${t === 1 ? " WGM13 - ICES1 ICNC1" : ""}`);
  list(`TOIE${t} OCIE${t}A OCIE${t}B${t === 1 ? " - - ICIE1" : ""}`);
  list(`TOV${t} OCF${t}A OCF${t}B${t === 1 ? " - - ICF1" : ""}`);
}
for (const p of "BCD")
  for (let i = 0; i < 8; i++)
    for (const n of ["P" + p, "DD" + p, "PORT" + p, "PIN" + p]) BITS[n + i] = i;
for (let i = 0; i < 24; i++) if (i !== 15) BITS["PCINT" + i] = i % 8;
export const VECTORS = {
  INT0: 1, INT1: 2, PCINT0: 3, PCINT1: 4, PCINT2: 5, WDT: 6, TIMER2_COMPA: 7, TIMER2_COMPB: 8, TIMER2_OVF: 9,
  TIMER1_CAPT: 10, TIMER1_COMPA: 11, TIMER1_COMPB: 12, TIMER1_OVF: 13, TIMER0_COMPA: 14, TIMER0_COMPB: 15,
  TIMER0_OVF: 16, SPI_STC: 17, USART_RX: 18, USART_UDRE: 19, USART_TX: 20, ADC: 21,
};

/* ---------- 词法 ---------- */
const FULL = { "；": ";", "，": ",", "（": "(", "）": ")", "｛": "{", "｝": "}", "“": '"', "”": '"', "‘": "'", "’": "'", "：": ":", "＝": "=", "！": "!", "＋": "+", "－": "-", "＜": "<", "＞": ">", "　": " " };
const PUNCT = ["<<=", ">>=", "...", "->", "++", "--", "<<", ">>", "<=", ">=", "==", "!=", "&&", "||", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "##"];
const ESC = { n: 10, r: 13, t: 9, 0: 0, "\\": 92, "'": 39, '"': 34, a: 7, b: 8 };

function lexLine(src, ln, st) {
  const out = [];
  let i = 0;
  const push = (k, v, x) => out.push({ k, v, ln, ...x });
  while (i < src.length) {
    const c = src[i];
    if (st.cmt) {
      const e = src.indexOf("*/", i);
      if (e < 0) return out;
      st.cmt = false;
      i = e + 2;
      continue;
    }
    if (c === " " || c === "\t" || c === "\r") { i++; continue; }
    if (src.startsWith("//", i)) return out;
    if (src.startsWith("/*", i)) { st.cmt = ln; i += 2; continue; }
    if (FULL[c]) throw new CError(`这里用了中文标点“${c}”`, ln, `换成英文的 ${FULL[c] === " " ? "空格" : FULL[c]}。写代码时把输入法切到英文。`);
    let m = /^(0[xX][0-9a-fA-F]+|0[bB][01]+|\d+\.\d*|\d+)([uUlL]*)/.exec(src.slice(i));
    if (m) {
      const [all, n, suf] = m;
      if (n.includes(".")) throw new CError("这块芯片没有浮点运算单元，本站编译器也不支持小数", ln, "用整数代替，例如把 3.3 伏写成 3300 毫伏。");
      if (/[A-Za-z_]/.test(src[i + all.length] || "")) throw new CError(`数字 ${all} 后面多了字母`, ln, "变量名不能以数字开头。");
      const v = /^0[bB]/.test(n) ? parseInt(n.slice(2), 2) : /^0\d/.test(n) ? parseInt(n, 8) : Number(n);
      push("num", v, { hex: /^0[xXbB]/.test(n), suf: suf.toUpperCase() });
      i += all.length;
      continue;
    }
    m = /^[A-Za-z_]\w*/.exec(src.slice(i));
    if (m) { push("id", m[0]); i += m[0].length; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1;
      const b = [];
      while (j < src.length && src[j] !== c) {
        if (src[j] === "\\") {
          j++;
          if (!(src[j] in ESC)) throw new CError(`不认识的转义 \\${src[j] ?? ""}`, ln);
          b.push(ESC[src[j++]]);
        } else {
          const code = src.codePointAt(j);
          b.push(...(code < 128 ? [code] : new TextEncoder().encode(String.fromCodePoint(code))));
          j += code > 0xffff ? 2 : 1;
        }
      }
      if (src[j] !== c) throw new CError(c === '"' ? "字符串少了右边的双引号" : "字符少了右边的单引号", ln);
      if (c === "'") {
        if (b.length !== 1) throw new CError("单引号里只能放一个字符", ln, "多个字符要用双引号，那是字符串。");
        push("num", b[0], { chr: true, suf: "" });
      } else push("str", b);
      i = j + 1;
      continue;
    }
    const p = PUNCT.find((x) => src.startsWith(x, i)) || (/[-+*/%&|^~!<>=?:;,.(){}[\]#]/.test(c) && c);
    if (!p) throw new CError(`不认识的字符“${c}”`, ln);
    push("p", p);
    i += p.length;
  }
  return out;
}

/* ---------- 预处理：include、define、条件编译 ---------- */
const HEADERS = ["avr/io.h", "avr/interrupt.h", "util/delay.h", "stdint.h", "stdbool.h", "stdlib.h", "string.h", "stddef.h", "avr/sleep.h"];
export function preprocess(src) {
  const macros = new Map([["F_CPU", { body: [{ k: "num", v: 16000000, suf: "UL", ln: 0 }], soft: true }], ["_BV", { args: ["b"], body: lexLine("(1<<(b))", 0, {}) }]]);
  const inc = new Set(), out = [], st = {}, skip = [];
  const lines = src.split("\n");
  const expand = (toks, busy) => {
    const r = [];
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i], m = t.k === "id" && !busy.has(t.v) && macros.get(t.v);
      if (!m) { r.push(t); continue; }
      const at = (b) => b.map((x) => ({ ...x, ln: t.ln, mac: t.v }));
      if (!m.args) { r.push(...expand(at(m.body), new Set([...busy, t.v]))); continue; }
      if (toks[i + 1]?.v !== "(") { r.push(t); continue; }
      let d = 0, j = i + 1, cur = [];
      const args = [];
      for (; j < toks.length; j++) {
        const v = toks[j].k === "p" && toks[j].v;
        if (v === "(" && d++ === 0) continue;
        if (v === ")" && --d === 0) break;
        if (v === "," && d === 1) { args.push(cur); cur = []; } else cur.push(toks[j]);
      }
      if (j >= toks.length) throw new CError(`宏 ${t.v} 少了右括号`, t.ln);
      args.push(cur);
      if (args.length !== m.args.length) throw new CError(`宏 ${t.v} 要 ${m.args.length} 个参数，这里给了 ${args.length} 个`, t.ln);
      const body = m.body.flatMap((x) => (x.k === "id" && m.args.includes(x.v) ? args[m.args.indexOf(x.v)] : [{ ...x, ln: t.ln }]));
      r.push(...expand(body, new Set([...busy, t.v])));
      i = j;
    }
    return r;
  };
  let pend = [];
  const flush = () => { out.push(...expand(pend, new Set())); pend = []; };
  for (let n = 0; n < lines.length; n++) {
    const ln = n + 1;
    let text = lines[n];
    if (!st.cmt && /^\s*#/.test(text)) {
      flush();
      while (/\\\s*$/.test(text) && n + 1 < lines.length) text = text.replace(/\\\s*$/, " ") + lines[++n];
      const [, dir, rest] = /^\s*#\s*(\w+)\s*(.*)$/.exec(text) || [];
      const on = !skip.includes(true);
      if (dir === "ifdef" || dir === "ifndef") { const nm = rest.trim().split(/\s/)[0]; skip.push(macros.has(nm) === (dir === "ifndef")); continue; }
      if (dir === "if") { if (!/^[01]\s*(\/\/.*)?$/.test(rest.trim())) throw new CError("#if 只支持 0 和 1", ln); skip.push(rest.trim()[0] === "0"); continue; }
      if (dir === "else") { if (!skip.length) throw new CError("多了一个 #else", ln); skip.push(!skip.pop()); continue; }
      if (dir === "endif") { if (!skip.length) throw new CError("多了一个 #endif", ln); skip.pop(); continue; }
      if (!on) continue;
      if (dir === "include") {
        const h = /^[<"]([^>"]+)[>"]/.exec(rest)?.[1];
        if (!h) throw new CError("#include 的写法不对", ln, "写成 #include <avr/io.h>");
        if (h === "Arduino.h") throw new CError("这里是纯 C 环境，没有 Arduino 库", ln, "想写 digitalWrite 那一套，去“Arduino 草图”页面。");
        if (h === "stdio.h") throw new CError("没有 stdio.h：单片机没有屏幕，printf 不知道往哪里打印", ln, "把字节送进串口寄存器 UDR0，看引导第 7 步。");
        if (!HEADERS.includes(h)) throw new CError(`没有头文件 ${h}`, ln, "这里有：" + HEADERS.join("、"));
        inc.add(h);
      } else if (dir === "define") {
        const m = /^([A-Za-z_]\w*)(\(([^)]*)\))?\s*(.*)$/.exec(rest);
        if (!m) throw new CError("#define 的写法不对", ln, "写成 #define LED PB5，后面不要加分号。");
        const body = lexLine(m[4], ln, st);
        if (body.at(-1)?.v === ";") throw new CError(`#define ${m[1]} 末尾多了分号`, ln, "宏是原样替换，分号会一起被塞进代码里。");
        const fn = m[2] && rest[m[1].length] === "(";
        macros.set(m[1], { args: fn ? m[3].split(",").map((x) => x.trim()).filter(Boolean) : null, body });
      } else if (dir === "undef") macros.delete(rest.trim());
      else if (dir !== "pragma") throw new CError(`不支持 #${dir ?? ""}`, ln);
      continue;
    }
    if (skip.includes(true)) continue;
    pend.push(...lexLine(text, ln, st));
  }
  flush();
  if (st.cmt) throw new CError("注释 /* 没有对应的 */", st.cmt);
  if (skip.length) throw new CError("#if 没有对应的 #endif", lines.length);
  return { toks: out, inc, macros };
}

/* ---------- 类型 ---------- */
export const I8 = { k: "int", size: 1, u: false }, U8 = { k: "int", size: 1, u: true }, I16 = { k: "int", size: 2, u: false },
  U16 = { k: "int", size: 2, u: true }, I32 = { k: "int", size: 4, u: false }, U32 = { k: "int", size: 4, u: true }, VOID = { k: "void", size: 0 };
export const ptr = (to) => ({ k: "ptr", size: 2, u: true, to });
export const isPtr = (t) => t.k === "ptr" || t.k === "arr";
export const wrap = (v, t) => {
  if (t.k !== "int") return v & 0xffff;
  if (t.size === 4) return t.u ? v >>> 0 : v | 0;
  const m = t.size === 1 ? 0xff : 0xffff, x = v & m;
  return !t.u && x > m >> 1 ? x - m - 1 : x;
};
export const prom = (t) => (t.k === "int" && t.size === 1 ? I16 : t.k === "arr" ? ptr(t.of) : t);
export const arith = (a, b) => {
  a = prom(a); b = prom(b);
  if (a.size === 4 || b.size === 4) return (a.size === 4 && a.u) || (b.size === 4 && b.u) ? U32 : I32;
  return a.u || b.u ? U16 : I16;
};
export const tname = (t) => t.k === "void" ? "void" : t.k === "ptr" ? tname(t.to) + " *" : t.k === "arr" ? `${tname(t.of)}[${t.n}]` :
  (t.u ? "u" : "") + "int" + t.size * 8 + "_t";
const TYPES = { uint8_t: U8, int8_t: I8, uint16_t: U16, int16_t: I16, uint32_t: U32, int32_t: I32, bool: U8, _Bool: U8, size_t: U16 };
const ARDUINO = ["digitalWrite", "digitalRead", "analogRead", "analogWrite", "pinMode", "delay", "millis", "Serial"];

/* ---------- 语法 ---------- */
export function parse(src) {
  const { toks, inc, macros } = preprocess(src);
  const lastLn = src.split("\n").length;
  let p = 0, fn = null, scope = null;
  const warns = [], globals = new Map(), funcs = new Map(), strs = [], tdefs = new Map();
  const warn = (ln, msg, hint) => warns.some((w) => w.ln === ln && w.msg === msg) || warns.push({ ln, msg, hint });
  const T = (o = 0) => toks[p + o] || { k: "eof", v: "文件末尾", ln: toks.at(-1)?.ln ?? lastLn };
  const is = (v) => T().v === v && (T().k === "p" || T().k === "id");
  const eat = (v) => is(v) && (p++, true);
  const err = (msg, ln = T().ln, hint) => { throw new CError(msg, ln, hint); };
  const show = (t) => t.k === "str" ? "字符串" : t.k === "num" ? String(t.v) : t.v;
  function need(v, why) {
    if (is(v)) return toks[p++];
    if (v === ";") {
      const prev = toks[p - 1]?.ln ?? T().ln;
      err("行末少了分号", prev, "C 语言的每条语句都用 ; 结尾。");
    }
    if (v === "}") err("大括号没有配对，少了 }", T().ln, "从最近的 { 往下数，每个 { 都要有自己的 }。");
    err(`这里应该是 ${v}，却遇到了 ${show(T())}`, T().ln, why);
  }
  const has = (h) => inc.has(h);
  const typeAt = (o = 0) => {
    const t = T(o);
    return t.k === "id" && (["void", "char", "int", "short", "long", "signed", "unsigned", "const", "volatile", "static", "extern", "inline", "enum", "typedef", "struct", "union", "float", "double", "register"].includes(t.v) || t.v in TYPES || tdefs.has(t.v));
  };
  function spec() {
    const s = { vol: false, cst: false, sta: false, td: false, ln: T().ln };
    let base = null, u = null, lng = 0, shrt = false, any = false;
    for (;;) {
      const t = T();
      if (t.k !== "id") break;
      if (t.v === "volatile") s.vol = true;
      else if (t.v === "const") s.cst = true;
      else if (t.v === "static") s.sta = true;
      else if (t.v === "typedef") s.td = true;
      else if (["extern", "inline", "register"].includes(t.v)) void 0;
      else if (t.v === "unsigned") (u = true), (any = true);
      else if (t.v === "signed") (u = false), (any = true);
      else if (t.v === "long") lng++, (any = true);
      else if (t.v === "short") (shrt = true), (any = true);
      else if (t.v === "int") any = true;
      else if (t.v === "char") base = I8;
      else if (t.v === "void") base = VOID;
      else if (t.v === "float" || t.v === "double") err("不支持浮点数", t.ln, "这块 8 位芯片没有浮点单元。把单位放大成整数，例如用毫伏代替伏。");
      else if (t.v === "struct" || t.v === "union") err(`这个小编译器还不支持 ${t.v}`, t.ln, "先用几个分开的变量代替。");
      else if (t.v === "enum") {
        p++;
        if (T().k === "id") { tdefs.set(T().v, U8); p++; }
        if (eat("{")) {
          let v = 0;
          while (!is("}")) {
            const nm = toks[p++];
            if (nm?.k !== "id") err("枚举里应该写名字", nm?.ln);
            if (eat("=")) v = constant("枚举的值");
            globals.set(nm.v, { name: nm.v, kind: "const", v: v++, t: I16, ln: nm.ln });
            if (!eat(",")) break;
          }
          need("}");
        }
        base = U8;
        p--;
      } else if (!base && !any && t.v in TYPES) {
        if (t.v === "bool" ? !has("stdbool.h") : t.v !== "_Bool" && !has("stdint.h") && !has("avr/io.h") && !has("avr/interrupt.h"))
          err(`用 ${t.v} 之前要包含头文件`, t.ln, t.v === "bool" ? "在文件开头加 #include <stdbool.h>" : "在文件开头加 #include <stdint.h>");
        base = TYPES[t.v];
      } else if (!base && !any && tdefs.has(t.v)) base = tdefs.get(t.v);
      else break;
      p++;
    }
    if (!base && !any) err(`这里应该写类型，却遇到了 ${show(T())}`, T().ln, "例如 int、uint8_t、void。");
    s.t = base === I8 ? (u ? U8 : I8) : base || (lng ? (u ? U32 : I32) : u ? U16 : I16);
    return s;
  }
  function declr(s) {
    let t = s.t;
    while (eat("*")) { t = ptr(t); while (is("const") || is("volatile")) p++; }
    const nm = T();
    if (nm.k !== "id") err(`这里应该是名字，却遇到了 ${show(nm)}`);
    if (typeAt()) err(`${nm.v} 是保留的类型名，不能当变量名`, nm.ln);
    p++;
    const dims = [];
    while (eat("[")) { dims.push(is("]") ? 0 : constant("数组长度")); need("]"); }
    for (const n of dims.reverse()) t = { k: "arr", of: t, n, size: t.size * n, u: true };
    return { name: nm.v, t, ln: nm.ln };
  }
  const constant = (what) => {
    const e = cond(), v = cv(e);
    if (v === null) err(`${what}必须在编译时就能算出来`, e.ln);
    return v;
  };
  const find = (n) => {
    for (let s = scope; s; s = s.up) if (s.m.has(n)) return s.m.get(n);
    return globals.get(n);
  };
  /* 初始化列表 → 字节 */
  function initBytes(t, ln) {
    const put = (v, ty) => Array.from({ length: ty.size }, (_, i) => (v >>> (8 * i)) & 255);
    if (t.k === "arr") {
      if (T().k === "str" && t.of.size === 1) {
        const b = [...toks[p++].v, 0];
        if (!t.n) { t.n = b.length; t.size = b.length; }
        if (b.length > t.n + 1) err(`字符串有 ${b.length} 个字节（含结尾的 0），数组只有 ${t.n} 个`, ln);
        while (b.length < t.n) b.push(0);
        return b.slice(0, t.n);
      }
      need("{", "数组的初始值要写在大括号里。");
      const b = [];
      let c = 0;
      while (!is("}")) { b.push(...initBytes(t.of, ln)); c++; if (!eat(",")) break; }
      need("}");
      if (!t.n) { t.n = c; t.size = c * t.of.size; }
      if (c > t.n) err(`初始值有 ${c} 个，数组只能放 ${t.n} 个`, ln);
      while (b.length < t.size) b.push(0);
      return b;
    }
    if (T().k === "str" && t.k === "ptr") return [{ str: strId(toks[p++].v) }, null];
    const e = cond(), v = cv(e);
    if (v === null) err("全局变量的初始值必须是常数", e.ln, "需要计算的话，放进函数里赋值。");
    return put(v, t);
  }
  const strId = (b) => {
    const k = b.join();
    let i = strs.findIndex((x) => x.k === k);
    if (i < 0) i = strs.push({ k, b: [...b, 0] }) - 1;
    return i;
  };

  /* ---- 表达式 ---- */
  const N = (o) => o;
  const num = (v, t, ln) => N({ k: "num", v: wrap(v, t), t, ln });
  function primary() {
    const t = T();
    if (t.k === "num") {
      p++;
      const U = t.suf?.includes("U"), L = t.suf?.includes("L"), v = t.v;
      if (v > 0xffffffff) err(`${v} 超出了 32 位能表示的范围`, t.ln);
      const ty = L ? (U || v > 0x7fffffff ? U32 : I32) : U ? (v > 0xffff ? U32 : U16) : v <= 0x7fff ? I16 : t.hex && v <= 0xffff ? U16 : v <= 0x7fffffff ? I32 : U32;
      return num(v, ty, t.ln);
    }
    if (t.k === "str") { p++; return N({ k: "str", id: strId(t.v), t: ptr(I8), ln: t.ln }); }
    if (eat("(")) { const e = expr(); need(")"); return { ...e, par: true }; }
    if (t.k !== "id") err(`这里应该是一个值，却遇到了 ${show(t)}`, t.ln);
    p++;
    const nm = t.v;
    if (is("(")) return call(t);
    const s = find(nm);
    if (s) {
      if (s.kind === "const") return num(s.v, I16, t.ln);
      s.used = true;
      if (fn) (s.by ??= new Set()).add(fn.isr ? "isr" : "main");
      return N({ k: "var", s, t: s.t, ln: t.ln });
    }
    if ((nm in R8 || nm in R16) && has("avr/io.h")) return N({ k: "reg", name: nm, a: R8[nm] ?? R16[nm], t: nm in R8 ? U8 : U16, ln: t.ln });
    if (nm in BITS && has("avr/io.h")) return num(BITS[nm], I16, t.ln);
    if ((nm === "true" || nm === "false") && has("stdbool.h")) return num(nm === "true" ? 1 : 0, I16, t.ln);
    if (nm === "NULL") return num(0, U16, t.ln);
    if (nm in R8 || nm in R16 || nm in BITS) err(`不认识 ${nm}`, t.ln, "它来自 <avr/io.h>，在文件开头加 #include <avr/io.h>。");
    if (nm === "HIGH" || nm === "LOW" || nm === "OUTPUT" || nm === "INPUT") err(`${nm} 是 Arduino 的写法`, t.ln, "纯 C 里直接改寄存器：DDRB 定方向，PORTB 定电平。");
    const near = [...globals.keys(), ...(scope ? [...allNames()] : []), ...Object.keys(R8), ...Object.keys(BITS)].find((x) => x !== nm && (x.toLowerCase() === nm.toLowerCase() || dist(x, nm) === 1));
    err(`没有声明过 ${nm}`, t.ln, near ? `是不是想写 ${near}？C 语言区分大小写。` : "变量要先声明再使用，例如 int " + nm + " = 0;");
  }
  function* allNames() { for (let s = scope; s; s = s.up) yield* s.m.keys(); }
  const dist = (a, b) => {
    if (Math.abs(a.length - b.length) > 1 || a.length < 4) return 9;
    let i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) i++, j++;
      else { d++; if (a.length > b.length) i++; else if (a.length < b.length) j++; else i++, j++; }
    }
    return d + (a.length - i) + (b.length - j);
  };
  function call(t) {
    need("(");
    const args = [];
    if (!is(")")) do args.push(asg()); while (eat(","));
    need(")", "函数的参数之间用逗号隔开。");
    const nm = t.v;
    if (nm === "_delay_ms" || nm === "_delay_us") {
      if (!has("util/delay.h")) err(`用 ${nm} 之前要包含头文件`, t.ln, "在文件开头加 #include <util/delay.h>");
      const v = args.length === 1 ? cv(args[0]) : null;
      if (v === null) err(`${nm} 的参数必须是常数`, t.ln, "真实的 avr-gcc 也这样要求。需要变化的延时，写成循环：while (n--) _delay_ms(1);");
      if (fn?.isr && nm === "_delay_ms") warn(t.ln, "中断函数里在等待", "中断里停留期间，其他中断都进不来。中断里只改标志，等待放到主循环。");
      return N({ k: "delay", us: nm === "_delay_ms" ? v * 1000 : v, t: VOID, ln: t.ln });
    }
    if (nm === "sei" || nm === "cli") {
      if (!has("avr/interrupt.h")) err(`用 ${nm}() 之前要包含头文件`, t.ln, "在文件开头加 #include <avr/interrupt.h>");
      if (nm === "cli" && !fn?.isr) macros.guard = true;
      return N({ k: "asm", op: nm, t: VOID, ln: t.ln });
    }
    if (nm === "printf" || nm === "puts") err(`这里没有 ${nm}`, t.ln, "单片机要自己把字节送进串口，看引导第 7 步。");
    if (ARDUINO.includes(nm)) err(`${nm} 是 Arduino 的函数`, t.ln, "这里写的是纯 C，直接操作寄存器。Arduino 写法在“Arduino 草图”页面。");
    if (!fn) err("全局变量的初始值必须是常数", t.ln, "把调用放进 main 里。");
    (fn.calls ??= []).push(nm);
    const f = N({ k: "call", name: nm, args, t: I16, ln: t.ln });
    calls.push(f);
    return f;
  }
  const calls = [];
  function postfix() {
    let e = primary();
    for (;;) {
      const ln = T().ln;
      if (eat("[")) {
        const i = expr();
        need("]");
        if (!isPtr(e.t)) err("只有数组和指针才能用方括号取元素", ln);
        const c = cv(i);
        if (e.t.k === "arr" && c !== null && (c < 0 || c >= e.t.n)) err(`下标 ${c} 越界：数组只有 ${e.t.n} 个元素，下标从 0 到 ${e.t.n - 1}`, ln, "真实的编译器常常不拦你，程序会悄悄改掉别的变量。");
        e = deref(bin("+", e, i, ln), ln);
      } else if (is("++") || is("--")) { const o = toks[p++].v; e = inc_(o, false, e, ln); }
      else if (is(".") || is("->")) err("这个小编译器不支持结构体", ln);
      else return e;
    }
  }
  const deref = (e, ln) => {
    if (!isPtr(e.t)) err("* 后面要跟指针", ln);
    return N({ k: "deref", e, t: e.t.to ?? e.t.of, ln });
  };
  const lv = (e, ln, what) => {
    if (!["var", "reg", "deref"].includes(e.k) || e.t.k === "arr") err(`${what}的左边必须是变量`, ln, e.t.k === "arr" ? "数组不能整体赋值，要逐个元素来。" : undefined);
    if (e.k === "var" && e.s.cst) err(`${e.s.name} 声明成了 const，不能再改`, ln);
    return e;
  };
  const inc_ = (o, pre, l, ln) => { if (l.k === "var" && fn) (l.s.setBy ??= new Set()).add(fn.isr ? "isr" : "main"); return N({ k: "inc", op: o[0], pre, l: lv(l, ln, o), t: l.t, ln }); };
  function unary() {
    const t = T(), ln = t.ln;
    if (t.k === "p") {
      if (t.v === "++" || t.v === "--") { p++; return inc_(t.v, true, unary(), ln); }
      if (t.v === "&") {
        p++;
        const e = unary();
        if (e.k === "reg") err(`不要取寄存器 ${e.name} 的地址`, ln, "把端口写进函数，或者用宏区分。");
        if (e.k === "deref") return e.e;
        if (e.k !== "var") err("& 后面要跟变量", ln);
        e.s.addr = true;
        return N({ k: "addr", s: e.s, t: ptr(e.t.k === "arr" ? e.t.of : e.t), ln });
      }
      if (t.v === "*") { p++; return deref(unary(), ln); }
      if (t.v === "(" && typeAt(1)) {
        p++;
        const s = spec();
        let ty = s.t;
        while (eat("*")) ty = ptr(ty);
        need(")");
        const e = unary(), v = cv(e);
        return v !== null && ty.k === "int" ? num(v, ty, ln) : N({ k: "cast", e, t: ty, ln });
      }
      if ("+-~!".includes(t.v)) {
        p++;
        const e = unary();
        if (t.v === "+") return e;
        const v = cv(e), ty = t.v === "!" ? I16 : prom(e.t);
        if (v !== null) return num(t.v === "-" ? -v : t.v === "~" ? ~v : v ? 0 : 1, ty, ln);
        return N({ k: "un", op: t.v, e, t: ty, ln });
      }
    }
    if (t.k === "id" && t.v === "sizeof") {
      p++;
      need("(");
      let sz;
      if (typeAt()) { const s = spec(); let ty = s.t; while (eat("*")) ty = ptr(ty); sz = ty.size; } else sz = expr().t.size;
      need(")");
      return num(sz, U16, ln);
    }
    return postfix();
  }
  const PREC = { "*": 10, "/": 10, "%": 10, "+": 9, "-": 9, "<<": 8, ">>": 8, "<": 7, ">": 7, "<=": 7, ">=": 7, "==": 6, "!=": 6, "&": 5, "^": 4, "|": 3, "&&": 2, "||": 1 };
  function bin(op, a, b, ln) {
    if (a.t.k === "void" || b.t.k === "void") err("没有返回值的函数不能参与运算", ln);
    if (op === "&&" || op === "||") return N({ k: "log", op, a, b, t: I16, ln });
    const cmp = ["<", ">", "<=", ">=", "==", "!="].includes(op);
    if (isPtr(a.t) || isPtr(b.t)) {
      if (cmp) return N({ k: "bin", op, a, b, t: I16, ct: U16, ln });
      if (op === "+" && !isPtr(a.t)) [a, b] = [b, a];
      if (op !== "+" && op !== "-") err(`指针不能做 ${op} 运算`, ln);
      const el = prom(a.t).to;
      if (isPtr(b.t)) return bin("/", N({ k: "bin", op: "-", a, b, t: I16, ct: U16, ln }), num(el.size, I16, ln), ln);
      const c = cv(b), off = c !== null ? num(c * el.size, I16, ln) : el.size === 1 ? b : bin("*", b, num(el.size, I16, ln), ln);
      return N({ k: "bin", op, a, b: off, t: prom(a.t), ct: U16, ln });
    }
    const sh = op === "<<" || op === ">>", ct = sh ? prom(a.t) : arith(a.t, b.t);
    const x = cv(a), y = cv(b);
    if ((op === "/" || op === "%") && y === 0) err("除数是 0", ln);
    if (sh && y !== null && (y < 0 || y >= ct.size * 8)) warn(ln, `移动 ${y} 位超出了 ${ct.size * 8} 位整数的宽度`, "先转成更宽的类型，例如 (uint32_t)1 << 20。");
    if (x !== null && y !== null) {
      const l = wrap(x, ct), r = sh ? y : wrap(y, ct);
      const f = { "+": () => l + r, "-": () => l - r, "*": () => (ct.size === 4 ? Math.imul(l, r) : l * r), "/": () => Math.trunc(l / r), "%": () => l % r, "&": () => l & r, "|": () => l | r, "^": () => l ^ r, "<<": () => l * 2 ** r, ">>": () => (ct.u ? l >>> r : l >> r), "<": () => +(l < r), ">": () => +(l > r), "<=": () => +(l <= r), ">=": () => +(l >= r), "==": () => +(l === r), "!=": () => +(l !== r) }[op]();
      const res = num(f, cmp ? I16 : ct, ln);
      if (cmp) res.cmp = true;
      const big = op === "*" && ct.size === 4 ? l * r : f;
      if (!cmp && !ct.u && big !== res.v && !["&", "|", "^", "~"].includes(op)) warn(ln, `${l} ${op} ${r} 溢出了：int 在这块芯片上只有 ${ct.size * 8} 位，结果变成 ${res.v}`, "给其中一个数加后缀 UL，例如 1000UL * 60。");
      return res;
    }
    return N({ k: "bin", op, a, b, t: cmp ? I16 : ct, ct, ln });
  }
  function binary(min) {
    let a = unary();
    for (;;) {
      const t = T(), pr = t.k === "p" ? PREC[t.v] : 0;
      if (!pr || pr < min) return a;
      p++;
      const b = binary(pr + 1);
      if ((t.v === "&" || t.v === "|" || t.v === "^") && [a, b].some((e) => (e.cmp || (e.k === "bin" && ["==", "!=", "<", ">", "<=", ">="].includes(e.op))) && !e.par))
        warn(t.ln, `${t.v} 的优先级比 == 低，这里先算了比较`, "加上括号：(PIND & (1 << PD2)) == 0");
      a = bin(t.v, a, b, t.ln);
    }
  }
  function cond() {
    const c = binary(1);
    if (!is("?")) return c;
    const ln = T().ln;
    p++;
    const a = expr();
    need(":");
    const b = cond(), v = cv(c);
    if (v !== null) return v ? a : b;
    return N({ k: "cond", c, a, b, t: isPtr(a.t) ? prom(a.t) : a.t.k === "void" ? VOID : arith(a.t, b.t), ln });
  }
  function asg() {
    const l = cond(), t = T();
    if (t.k !== "p" || !/^([-+*/%&|^]|<<|>>)?=$/.test(t.v)) return l;
    p++;
    lv(l, t.ln, "赋值");
    const r = asg();
    if (r.t.k === "void") err("这个函数没有返回值，不能用来赋值", t.ln);
    const v = t.v === "=" ? cv(r) : null;
    if (v !== null && l.t.k === "int" && l.t.size < 4) {
      const lo = l.t.u ? 0 : -(2 ** (l.t.size * 8 - 1)), hi = 2 ** (l.t.size * 8) - 1;
      if (v < lo - (l.t.u ? 2 ** (l.t.size * 8 - 1) : 0) || v > hi) warn(t.ln, `${v} 放不进 ${tname(l.t)}，会变成 ${wrap(v, l.t)}`, "换成更宽的类型。");
    }
    if (l.k === "var") { l.s.set = true; if (fn) (l.s.setBy ??= new Set()).add(fn.isr ? "isr" : "main"); }
    if (t.v === "=" && l.k === "reg" && /^(PORT|DDR)/.test(l.name) && v === null) void 0;
    return N({ k: "asg", op: t.v.slice(0, -1), l, r, t: l.t, ln: t.ln });
  }
  function expr() {
    let e = asg();
    while (is(",")) { const ln = toks[p++].ln; const b = asg(); e = N({ k: "comma", a: e, b, t: b.t, ln }); }
    return e;
  }

  /* ---- 语句 ---- */
  const test = (e) => {
    if (e.k === "asg" && !e.op) warn(e.ln, "条件里写的是赋值 =，不是比较 ==", "想比较就写两个等号。");
    if (e.t.k === "void") err("没有返回值的函数不能当条件", e.ln);
    return e;
  };
  function declare(s, d, init) {
    if (scope.m.has(d.name)) err(`${d.name} 在这一层已经声明过了`, d.ln);
    if (d.t.k === "void") err("变量不能是 void 类型", d.ln);
    const sym = { name: d.name, t: d.t, ln: d.ln, vol: s.vol, cst: s.cst, kind: s.sta ? "glob" : "loc", init };
    scope.m.set(d.name, sym);
    if (s.sta) { sym.name = fn.name + "." + d.name; statics.push(sym); } else fn.locals.push(sym);
    return sym;
  }
  const statics = [];
  function localDecl() {
    const s = spec(), out = [];
    if (s.td) { const d = declr(s); tdefs.set(d.name, d.t); need(";"); return { k: "blk", b: [] }; }
    if (is(";")) { p++; return { k: "blk", b: [] }; }
    do {
      const d = declr(s);
      if (s.sta) {
        const sym = declare(s, d);
        if (eat("=")) sym.init = initBytes(sym.t, d.ln);
        if (sym.t.k === "arr" && !sym.t.n) err("数组要写明长度", d.ln);
        continue;
      }
      if (eat("=")) {
        if (d.t.k === "arr") {
          const b = initBytes(d.t, d.ln), sym = declare(s, d);
          const src = { name: fn.name + "." + d.name + ".init", t: d.t, ln: d.ln, kind: "glob", init: b, used: true, hide: true };
          statics.push(src);
          out.push({ k: "copy", to: sym, from: src, n: b.length, ln: d.ln });
        } else {
          const e = asg(), sym = declare(s, d);
          if (e.t.k === "void") err("这个函数没有返回值", d.ln);
          const v = cv(e);
          if (v !== null && d.t.k === "int" && wrap(v, d.t) !== v && !(d.t.size === e.t.size)) warn(d.ln, `${v} 放不进 ${tname(d.t)}，会变成 ${wrap(v, d.t)}`, "换成更宽的类型。");
          sym.set = true;
          out.push({ k: "expr", e: N({ k: "asg", op: "", l: { k: "var", s: sym, t: sym.t, ln: d.ln }, r: e, t: sym.t, ln: d.ln }), ln: d.ln });
        }
      } else {
        const sym = declare(s, d);
        if (sym.t.k === "arr" && !sym.t.n) err("数组要写明长度", d.ln);
        sym.raw = true;
      }
    } while (eat(","));
    need(";");
    return { k: "blk", b: out, flat: true };
  }
  function block() {
    need("{");
    scope = { m: new Map(), up: scope };
    const b = [];
    while (!is("}")) { if (T().k === "eof") need("}"); b.push(stmt()); }
    p++;
    scope = scope.up;
    return { k: "blk", b };
  }
  function stmt() {
    const t = T(), ln = t.ln;
    if (is("{")) return block();
    if (eat(";")) return { k: "blk", b: [] };
    if (typeAt()) return localDecl();
    if (t.k === "id") {
      if (t.v === "if") {
        p++; need("(", "if 的条件要放在小括号里。");
        const c = test(expr()); need(")");
        if (is(";")) warn(T().ln, "if 后面多了一个分号，下面的语句不受条件控制", "删掉这个分号。");
        const a = stmt(), b = eat("else") ? stmt() : null;
        return { k: "if", c, a, b, ln };
      }
      if (t.v === "while") {
        p++; need("(");
        const c = test(expr()); need(")");
        const semi = is(";"), b = stmt();
        if (semi && cv(c)) { /* while(1); 停在这里，合法 */ }
        return { k: "while", c, b, ln, spin: semi };
      }
      if (t.v === "do") { p++; const b = stmt(); if (!eat("while")) err("do 后面要有 while (条件);"); need("("); const c = test(expr()); need(")"); need(";"); return { k: "do", c, b, ln }; }
      if (t.v === "for") {
        p++; need("(");
        scope = { m: new Map(), up: scope };
        const i = is(";") ? (p++, null) : typeAt() ? localDecl() : (() => { const e = expr(); need(";"); return { k: "expr", e, ln }; })();
        const c = is(";") ? null : test(expr()); need(";", "for 的小括号里要有两个分号。");
        const s = is(")") ? null : expr(); need(")");
        if (is(";")) warn(T().ln, "for 后面多了一个分号，循环体是空的", "删掉这个分号。");
        const b = stmt();
        scope = scope.up;
        return { k: "for", i, c, s, b, ln };
      }
      if (t.v === "switch") {
        p++; need("("); const e = expr(); need(")");
        const sw = { k: "switch", e, cases: [], ln }, up = fn.sw;
        fn.sw = sw; sw.b = stmt(); fn.sw = up;
        return sw;
      }
      if (t.v === "case" || t.v === "default") {
        p++;
        if (!fn.sw) err(`${t.v} 只能写在 switch 里`, ln);
        const v = t.v === "case" ? constant("case 后面的值") : null;
        need(":");
        if (fn.sw.cases.some((c) => c.v === v)) err(v === null ? "有两个 default" : `case ${v} 重复了`, ln);
        const c = { k: "case", v, ln };
        fn.sw.cases.push(c);
        return c;
      }
      if (t.v === "break" || t.v === "continue") { p++; need(";"); return { k: t.v, ln }; }
      if (t.v === "return") {
        p++;
        const e = is(";") ? null : expr();
        need(";");
        if (e && fn.t.k === "void") err(`${fn.name} 声明成 void，不能返回值`, ln);
        if (!e && fn.t.k !== "void") err(`${fn.name} 要返回 ${tname(fn.t)}，这里没有给值`, ln);
        return { k: "ret", e, ln };
      }
      if (t.v === "goto") err("不支持 goto", ln);
      if (t.v === "else") err("else 找不到对应的 if", ln, "检查前一个 if 的大括号有没有写对。");
    }
    const e = expr();
    if (["bin", "num", "var", "un", "log"].includes(e.k)) warn(ln, "这一行算出了结果，却没有用它", e.op === "==" ? "赋值用一个等号。" : undefined);
    need(";");
    return { k: "expr", e, ln };
  }

  /* ---- 顶层 ---- */
  function func(s, d) {
    const params = [];
    if (!is(")")) {
      if (is("void") && T(1).v === ")") p++;
      else do { const ps = spec(), pd = is(",") || is(")") || (T().v === "*" && T(1).k !== "id") ? (eat("*") ? { t: ptr(ps.t) } : { t: ps.t }) : declr(ps); if (pd.t.k === "arr") pd.t = ptr(pd.t.of); params.push({ ...pd, vol: ps.vol, cst: false }); } while (eat(","));
    }
    need(")");
    const old = funcs.get(d.name);
    if (eat(";")) { if (!old) funcs.set(d.name, { name: d.name, t: s.t === d.t ? s.t : d.t, params, ln: d.ln }); return; }
    if (!is("{")) err(`函数 ${d.name} 后面要接 {`, T().ln);
    if (old?.body) err(`函数 ${d.name} 写了两遍`, d.ln);
    if (globals.has(d.name)) err(`${d.name} 已经是变量名了`, d.ln);
    const f = { name: d.name, t: d.t, params, ln: d.ln, locals: [] };
    funcs.set(d.name, f);
    body(f, params);
  }
  function body(f, params) {
    fn = f;
    scope = { m: new Map(), up: null };
    f.args = params.map((q) => {
      if (!q.name) err("参数要有名字", f.ln);
      const y = { name: q.name, t: q.t, ln: q.ln, kind: "loc", vol: q.vol, set: true };
      scope.m.set(q.name, y);
      f.locals.push(y);
      return y;
    });
    f.body = block();
    f.end = toks[p - 1].ln;
    fn = null;
    scope = null;
  }
  while (T().k !== "eof") {
    if (eat(";")) continue;
    if (is("ISR")) {
      const ln = toks[p++].ln;
      if (!has("avr/interrupt.h")) err("用 ISR 之前要包含头文件", ln, "在文件开头加 #include <avr/interrupt.h>");
      need("(");
      const v = toks[p++], nm = v?.v?.replace?.(/_vect$/, "");
      if (!(nm in VECTORS) || nm === v.v) err(`没有中断 ${show(v)}`, ln, "例如 TIMER1_COMPA_vect、INT0_vect、USART_RX_vect。");
      need(")");
      const f = { name: "__vector_" + VECTORS[nm], show: v.v, isr: VECTORS[nm], t: VOID, params: [], ln, locals: [] };
      if (funcs.has(f.name)) err(`${v.v} 写了两个处理函数`, ln);
      funcs.set(f.name, f);
      body(f, []);
      continue;
    }
    if (T().k === "id" && !typeAt() && T(1).v === "(") err(`函数 ${T().v} 前面少了返回类型`, T().ln, "没有返回值就写 void。语句要放进函数里面。");
    if (T().k === "id" && !typeAt()) err(`看不懂这一行：${T().v}`, T().ln, (T().v in R8 || find(T().v)) ? "赋值、调用这类语句必须写在函数里面。" : "变量前面要写类型。");
    if (is("}")) err("多了一个 }", T().ln);
    const s = spec();
    if (eat(";")) continue;
    if (s.td) { const d = declr(s); tdefs.set(d.name, d.t); need(";"); continue; }
    let first = true;
    do {
      const d = declr(s);
      if (first && eat("(")) { func(s, d); d.fn = true; break; }
      first = false;
      if (globals.has(d.name)) err(`${d.name} 已经声明过了`, d.ln);
      if (d.t.k === "void") err("变量不能是 void 类型", d.ln);
      const g = { name: d.name, t: d.t, ln: d.ln, vol: s.vol, cst: s.cst, kind: "glob" };
      globals.set(d.name, g);
      if (eat("=")) g.init = initBytes(g.t, d.ln);
      if (g.t.k === "arr" && !g.t.n) err("数组要写明长度", d.ln);
      if (!is(",")) need(";");
    } while (eat(","));
  }
  return { globals, funcs, statics, strs, calls, warns, warn, inc, macros, lastLn };
}
/* 常数求值：不是常数返回 null */
export const cv = (e) => (e.k === "num" ? e.v : null);
