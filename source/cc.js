/* C 子集后端：生成 ATmega328P 指令、汇编、链接、导出 HEX。
   寄存器约定和 avr-gcc 接近：16 位值放 r25:r24，32 位值放 r25:r22，r1 恒为 0，Y 指向栈帧。 */
import { parse, cv, wrap, prom, arith, isPtr, CError, I16, U16, tname, VECTORS } from "./cc-front";
export { CError };

/* ---------- 指令编码 ---------- */
const RR = { add: 0x0c00, adc: 0x1c00, sub: 0x1800, sbc: 0x0800, and: 0x2000, or: 0x2800, eor: 0x2400, cp: 0x1400, cpc: 0x0400, mov: 0x2c00, mul: 0x9c00 };
const RI = { ldi: 0xe000, subi: 0x5000, sbci: 0x4000, andi: 0x7000, ori: 0x6000, cpi: 0x3000 };
const R1 = { com: 0x9400, neg: 0x9401, inc: 0x9403, asr: 0x9405, lsr: 0x9406, ror: 0x9407, dec: 0x940a, push: 0x920f, pop: 0x900f };
const ALIAS = { lsl: "add", rol: "adc", clr: "eor", tst: "and" };
const BR = { brne: 0xf401, breq: 0xf001, brlo: 0xf000, brsh: 0xf400, brlt: 0xf004, brge: 0xf404, brmi: 0xf002, brpl: 0xf402 };
const INV = { brne: "breq", breq: "brne", brlo: "brsh", brsh: "brlo", brlt: "brge", brge: "brlt", brmi: "brpl", brpl: "brmi" };
const IOB = { sbi: 0x9a00, cbi: 0x9800, sbic: 0x9900, sbis: 0x9b00 };
const Z0 = { ret: 0x9508, reti: 0x9518, sei: 0x9478, cli: 0x94f8, nop: 0 };
function encode([o, a, b], pc, at) {
  if (o in ALIAS) return [RR[ALIAS[o]] | ((a & 16) << 5) | (a << 4) | (a & 15)];
  if (o in RR) return [RR[o] | ((b & 16) << 5) | (a << 4) | (b & 15)];
  if (o in RI) return [RI[o] | ((b & 0xf0) << 4) | ((a - 16) << 4) | (b & 15)];
  if (o in R1) return [R1[o] | (a << 4)];
  if (o in IOB) return [IOB[o] | (a << 3) | b];
  if (o in Z0) return [Z0[o]];
  switch (o) {
    case "adiw": case "sbiw": return [(o === "adiw" ? 0x9600 : 0x9700) | ((b & 0x30) << 2) | (((a - 24) / 2) << 4) | (b & 15)];
    case "in": return [0xb000 | ((b & 0x30) << 5) | (a << 4) | (b & 15)];
    case "out": return [0xb800 | ((a & 0x30) << 5) | (b << 4) | (a & 15)];
    case "sbrc": case "sbrs": return [(o === "sbrc" ? 0xfc00 : 0xfe00) | (a << 4) | b];
    case "lds": return [0x9000 | (a << 4), b];
    case "sts": return [0x9200 | (b << 4), a];
    case "movw": return [0x0100 | ((a / 2) << 4) | (b / 2)];
    case "ldy": case "ldz": return [0x8000 | (o === "ldy" ? 8 : 0) | ((b & 32) << 8) | ((b & 24) << 7) | (a << 4) | (b & 7)];
    case "sty": case "stz": return [0x8200 | (o === "sty" ? 8 : 0) | ((a & 32) << 8) | ((a & 24) << 7) | (b << 4) | (a & 7)];
    case "lpm+": return [0x9005 | (a << 4)];
    case "stx+": return [0x920d | (a << 4)];
    case "rjmp": case "rcall": return [(o === "rjmp" ? 0xc000 : 0xd000) | ((at(a) - pc - 1) & 0xfff)];
    case "jmp": case "call": return [o === "jmp" ? 0x940c : 0x940e, at(a)];
  }
  if (o in BR) return [BR[o] | (((at(a) - pc - 1) & 0x7f) << 3)];
  throw Error("编码不了 " + o);
}
const hx = (n, w = 2) => "0x" + n.toString(16).padStart(w, "0");
function text([o, a, b]) {
  const r = (n) => "r" + n;
  if (o in ALIAS || o in R1) return `${o} ${r(a)}`;
  if (o in RR || o === "movw") return `${o} ${r(a)}, ${r(b)}`;
  if (o in RI) return `${o} ${r(a)}, ${hx(b & 255)}`;
  if (o in IOB) return `${o} ${hx(a)}, ${b}`;
  if (o in Z0) return o;
  if (o in BR || ["rjmp", "rcall", "jmp", "call"].includes(o)) return `${o} ${a}`;
  return { adiw: () => `adiw ${r(a)}, ${b}`, sbiw: () => `sbiw ${r(a)}, ${b}`, in: () => `in ${r(a)}, ${hx(b)}`, out: () => `out ${hx(a)}, ${r(b)}`,
    sbrc: () => `sbrc ${r(a)}, ${b}`, sbrs: () => `sbrs ${r(a)}, ${b}`, lds: () => `lds ${r(a)}, ${hx(b, 4)}`, sts: () => `sts ${hx(a, 4)}, ${r(b)}`,
    ldy: () => `ldd ${r(a)}, Y+${b}`, ldz: () => (b ? `ldd ${r(a)}, Z+${b}` : `ld ${r(a)}, Z`), sty: () => `std Y+${a}, ${r(b)}`,
    stz: () => (a ? `std Z+${a}, ${r(b)}` : `st Z, ${r(b)}`), "lpm+": () => `lpm ${r(a)}, Z+`, "stx+": () => `st X+, ${r(a)}` }[o]();
}

/* ---------- 随用随带的运行库 ---------- */
const RT = {
  __udivmodhi4: "sub 20 20;sub 21 21;ldi 26 17;rjmp ep;1:;rol 20;rol 21;cp 20 18;cpc 21 19;brlo ep;sub 20 18;sbc 21 19;ep:;rol 24;rol 25;dec 26;brne 1;com 24;com 25;ret",
  __divmodhi4: "mov 27 25;eor 27 19;mov 0 25;sbrs 25 7;rjmp a;neg 25;neg 24;sbci 25 0;a:;sbrs 19 7;rjmp b;neg 19;neg 18;sbci 19 0;b:;rcall !__udivmodhi4;sbrs 27 7;rjmp c;neg 25;neg 24;sbci 25 0;c:;sbrs 0 7;ret;neg 21;neg 20;sbci 21 0;ret",
  __mulsi3: "ldi 16 0;mul 22 18;movw 26 0;mul 23 19;movw 30 0;mul 22 20;add 30 0;adc 31 1;mul 24 18;add 30 0;adc 31 1;mul 23 18;add 27 0;adc 30 1;adc 31 16;mul 22 19;add 27 0;adc 30 1;adc 31 16;mul 22 21;add 31 0;mul 25 18;add 31 0;mul 23 20;add 31 0;mul 24 19;add 31 0;clr 1;movw 22 26;movw 24 30;ret",
  __udivmodsi4: "ldi 16 33;sub 26 26;sub 27 27;movw 30 26;rjmp ep;1:;rol 26;rol 27;rol 30;rol 31;cp 26 18;cpc 27 19;cpc 30 20;cpc 31 21;brlo ep;sub 26 18;sbc 27 19;sbc 30 20;sbc 31 21;ep:;rol 22;rol 23;rol 24;rol 25;dec 16;brne 1;com 22;com 23;com 24;com 25;ret",
  __divmodsi4: "mov 17 25;eor 17 21;mov 0 25;sbrs 25 7;rjmp a;rcall !__negsi2;a:;sbrs 21 7;rjmp b;com 21;com 20;com 19;neg 18;sbci 19 255;sbci 20 255;sbci 21 255;b:;rcall !__udivmodsi4;sbrs 17 7;rjmp c;rcall !__negsi2;c:;sbrs 0 7;ret;com 31;com 30;com 27;neg 26;sbci 27 255;sbci 30 255;sbci 31 255;ret",
  __negsi2: "com 25;com 24;com 23;neg 22;sbci 23 255;sbci 24 255;sbci 25 255;ret",
};
const DEPS = { __divmodhi4: ["__udivmodhi4"], __divmodsi4: ["__negsi2", "__udivmodsi4"] };
/* 用到才编译进来的 C 库函数 */
const LIB = {
  strlen: ["string.h", "uint16_t strlen(char *s) { uint16_t n = 0; while (*s) { s++; n++; } return n; }"],
  utoa: ["stdlib.h", "char *utoa(uint16_t v, char *b, uint8_t base) { char t[17]; uint8_t i = 0; uint8_t j = 0; do { uint8_t d = v % base; t[i++] = d < 10 ? '0' + d : 'a' + d - 10; v /= base; } while (v); while (i) b[j++] = t[--i]; b[j] = 0; return b; }"],
  itoa: ["stdlib.h", "char *utoa(uint16_t v, char *b, uint8_t base); char *itoa(int v, char *b, uint8_t base) { if (v < 0) { b[0] = '-'; utoa(0 - (uint16_t)v, b + 1, base); } else utoa(v, b, base); return b; }"],
  abs: ["stdlib.h", "int abs(int v) { return v < 0 ? -v : v; }"],
};

/* ---------- 代码生成 ---------- */
function codegen(ast) {
  const out = [], rt = new Set();
  let ln = 0, nl = 0, fr = 0, fn = null, brk = [], cont = [];
  const E = (o, a, b) => out.push({ i: [o, a, b], ln });
  const L = (l) => out.push({ l });
  const lab = () => ".L" + ++nl;
  const lo = (v) => v & 255, hi = (v) => (v >> 8) & 255;
  const call = (n) => { rt.add(n); (DEPS[n] || []).forEach((x) => rt.add(x)); if (/si/.test(n)) fn.hi = true; E("rcall", n); };

  /* 静态地址：全局变量、寄存器、数组里的固定元素 */
  const place = (e) => {
    if (e.k === "reg") return { a: e.a, io: true };
    if (e.k === "var") return e.s.kind === "glob" ? { a: e.s.a } : { y: e.s.y };
    if (e.k === "deref") {
      const q = base(e.e);
      if (q) return q;
    }
    return null;
  };
  const base = (e) => {
    if (e.k === "var" && e.t.k === "arr") return e.s.kind === "glob" ? { a: e.s.a } : { y: e.s.y };
    if (e.k === "addr") return e.s.kind === "glob" ? { a: e.s.a } : { y: e.s.y };
    if (e.k === "bin" && (e.op === "+" || e.op === "-") && cv(e.b) !== null) {
      const q = base(e.a), d = e.op === "+" ? cv(e.b) : -cv(e.b);
      if (q) return q.a !== undefined ? { a: q.a + d } : { y: q.y + d };
    }
    if (e.k === "num" && e.t.k !== "arr") return { a: e.v };
    return null;
  };
  const far = (q, n) => q.y !== undefined && (q.y + n > 63 || q.y < 1);
  const ld = (r, q, i) => {
    if (q.z) E("ldz", r, i);
    else if (q.y !== undefined) E("ldy", r, q.y + i);
    else if (q.a + i >= 0x20 && q.a + i < 0x60) E("in", r, q.a + i - 0x20);
    else E("lds", r, q.a + i);
  };
  const st = (r, q, i) => {
    if (q.z) E("stz", i, r);
    else if (q.y !== undefined) E("sty", q.y + i, r);
    else if (q.a + i >= 0x20 && q.a + i < 0x60) E("out", q.a + i - 0x20, r);
    else E("sts", q.a + i, r);
  };
  const regA = (n) => (n === 4 ? 22 : 24);
  /* 取 n 个字节到从 r 开始的寄存器，再按类型扩展到 w 字节。先读低字节，定时器的 16 位寄存器要求这样 */
  const load = (q, t, r, w) => {
    const n = Math.min(t.size, w);
    if (q.z && r === 30 && n > 1) { ld(0, q, 0); ld(31, q, 1); E("mov", 30, 0); return; }
    for (let i = 0; i < n; i++) ld(r + i, q, i);
    ext(t, r, n, w);
  };
  const ext = (t, r, n, w) => {
    if (w <= n) return;
    if (t.u || t.k !== "int") for (let i = n; i < w; i++) r + i >= 16 ? E("ldi", r + i, 0) : E("clr", r + i);
    else {
      E("mov", 0, r + n - 1); E("lsl", 0);
      for (let i = n; i < w; i++) E("sbc", r + i, r + i);
    }
  };
  const imm = (v, r, w) => { for (let i = 0; i < w; i++) E("ldi", r + i, Number((BigInt(v) >> BigInt(8 * i)) & 255n)); };
  const simple = (e) => e.k === "num" || e.k === "str" || (e.t.k !== "arr" && ["var", "reg", "deref"].includes(e.k) && place(e) && !far(place(e), e.t.size)) || (base(e) && base(e).a !== undefined && isPtr(e.t));
  /* 把简单的值直接装进指定寄存器，不影响其他寄存器 */
  const into = (e, r, w) => {
    if (e.k === "num") return imm(e.v, r, w);
    if (e.k === "str") return imm(ast.strs[e.id].a, r, w);
    if (e.t.k === "arr" || e.k === "addr" || (e.k === "bin" && isPtr(e.t))) return imm(base(e).a, r, w);
    load(place(e), e.t, r, w);
  };
  /* 地址 → Z */
  const zaddr = (e) => {
    const p0 = e.k === "deref" ? e.e : { k: "addr", s: e.s, t: U16 };
    if (simple(p0)) into(p0, 30, 2);
    else { gen(p0, 2); E("movw", 30, 24); }
  };
  const loc = (e) => { const q = place(e); if (q && !far(q, e.t.size)) return q; zaddr(e); return { z: true }; };

  /* 求值到 A，占 w 字节；w=1 时只保证 r24 */
  function gen(e, w = Math.max(2, prom(e.t).size)) {
    const A = regA(w);
    if (e.ln) ln = e.ln;
    if (e.t.k === "arr" && e.k !== "str") { const q = base(e); if (q) return addrOf(q); return gen(e.e, 2); }
    switch (e.k) {
      case "num": case "str": return into(e, A, w);
      case "addr": return addrOf(base(e));
      case "var": case "reg": case "deref": return load(loc(e), e.t, A, w);
      case "asg": return assign(e, w, true);
      case "inc": return incdec(e, w, true);
      case "comma": stmtE(e.a); return gen(e.b, w);
      case "call": callF(e); return fix(e.t, w);
      case "cast": {
        const sz = Math.min(e.t.size, w);
        gen(e.e, sz === 1 ? 1 : Math.max(2, sz));
        if (e.t.size < w || (e.t.size === 1 && w > 1)) { if (w === 4 && sz <= 2) E("movw", 22, 24); ext(e.t, A, sz, w); }
        return;
      }
      case "log": case "un": case "bin": case "cond": break;
      default: throw new CError("这里不能写" + e.k, e.ln);
    }
    if (e.k === "cond") {
      const a = lab(), b = lab();
      br(e.c, a, false); gen(e.a, w); E("rjmp", b); L(a); gen(e.b, w); L(b);
      return;
    }
    if (e.k === "log" || (e.k === "un" && e.op === "!") || (e.k === "bin" && CMP[e.op])) {
      const t = lab(), d = lab();
      br(e, t, true); E("ldi", A, 0); E("rjmp", d); L(t); E("ldi", A, 1); L(d);
      for (let i = 1; i < w; i++) E("ldi", A + i, 0);
      return;
    }
    const full = e.t.size === 4 ? 4 : 2, narrow = w === 1 && full === 2 && (e.k === "un" || ["+", "-", "&", "|", "^", "*"].includes(e.op) || (e.op === "<<" && cv(e.b) !== null && cv(e.b) < 8));
    if (e.k === "un") {
      const n = narrow ? 1 : full, r = regA(n);
      gen(e.e, n);
      if (e.op === "~") for (let i = 0; i < n; i++) E("com", r + i);
      else if (n === 1) E("neg", r);
      else if (n === 2) { E("neg", 25); E("neg", 24); E("sbci", 25, 0); }
      else call("__negsi2");
      return fixN(e.t, n, w);
    }
    const n = narrow ? 1 : full;
    binop(e.op, e.a, e.b, n, e.ct, w);
    fixN(e.t, n, w);
  }
  const CMP = { "<": 1, ">": 1, "<=": 1, ">=": 1, "==": 1, "!=": 1 };
  const addrOf = (q) => {
    if (q.a !== undefined) return imm(q.a, 24, 2);
    E("movw", 24, 28);
    if (q.y <= 63 && q.y >= 0) E("adiw", 24, q.y); else { E("subi", 24, lo(-q.y)); E("sbci", 25, hi(-q.y)); }
  };
  const fix = (t, w) => {
    const n = Math.max(2, t.size);
    if (t.size === 1 && w > 1) ext(t, 24, 1, 2);
    fixN(prom(t), n, w);
  };
  /* A 里现在是 n 字节，消费者要 w 字节 */
  const fixN = (t, n, w) => {
    if (w === 4 && n < 4) { E("movw", 22, 24); ext(prom(t), 22, 2, 4); }
    if (w < 4 && n === 4) E("movw", 24, 22);
  };
  function pair(a, b, n) {
    /* a → A，b → B(r18..) */
    if (simple(b)) { gen(a, n); into(b, 18, n); return; }
    gen(a, n);
    const r = regA(n);
    for (let i = 0; i < n; i++) E("push", r + i);
    gen(b, n);
    if (n === 4) { E("movw", 18, 22); E("movw", 20, 24); } else if (n === 2) E("movw", 18, 24); else E("mov", 18, 24);
    for (let i = n - 1; i >= 0; i--) E("pop", r + i);
  }
  function binop(op, a, b, n, ct) {
    const r = regA(n), c = cv(b);
    if (op === "<<" || op === ">>") return shift(op, a, b, n, ct);
    if (c !== null && op !== "*" && op !== "/" && op !== "%") {
      gen(a, n);
      const k = (i) => Number((BigInt(c) >> BigInt(8 * i)) & 255n);
      if (op === "+" || op === "-") {
        const v = op === "+" ? c : -c;
        if (n === 2 && v >= 0 && v <= 63) return v ? E("adiw", 24, v) : 0;
        if (n === 2 && v < 0 && v >= -63) return E("sbiw", 24, -v);
        for (let i = 0; i < n; i++) E(i ? "sbci" : "subi", r + i, Number((BigInt(-v) >> BigInt(8 * i)) & 255n));
        return;
      }
      for (let i = 0; i < n; i++) {
        const x = k(i);
        if (op === "&") x === 255 ? 0 : E(x ? "andi" : "ldi", r + i, x);
        else if (op === "|") x && E("ori", r + i, x);
        else if (x) { E("ldi", 18, x); E("eor", r + i, 18); }
      }
      return;
    }
    if ((op === "*" || op === "/" || op === "%") && c > 1 && ct.u && Number.isInteger(Math.log2(c))) {
      const s = Math.log2(c);
      if (op === "%") return binop("&", a, { k: "num", v: c - 1, t: ct }, n, ct);
      return shift(op === "*" ? "<<" : ">>", a, { k: "num", v: s, t: I16 }, n, ct);
    }
    if (op === "*" && c > 1 && Number.isInteger(Math.log2(c)) && Math.log2(c) < 4) return shift("<<", a, { k: "num", v: Math.log2(c), t: I16 }, n, ct);
    pair(a, b, n);
    const two = { "+": ["add", "adc"], "-": ["sub", "sbc"], "&": ["and", "and"], "|": ["or", "or"], "^": ["eor", "eor"] }[op];
    if (two) { for (let i = 0; i < n; i++) E(two[i ? 1 : 0], r + i, 18 + i); return; }
    if (op === "*") {
      if (n === 1) { E("mul", 24, 18); E("mov", 24, 0); E("clr", 1); return; }
      if (n === 4) return call("__mulsi3");
      E("mul", 24, 18); E("movw", 20, 0); E("mul", 24, 19); E("add", 21, 0); E("mul", 25, 18); E("add", 21, 0); E("clr", 1); E("movw", 24, 20);
      return;
    }
    if (n === 4) { call(ct.u ? "__udivmodsi4" : "__divmodsi4"); if (op === "%") { E("movw", 22, 26); E("movw", 24, 30); } }
    else { call(ct.u ? "__udivmodhi4" : "__divmodhi4"); if (op === "%") E("movw", 24, 20); }
  }
  function shift(op, a, b, n, ct) {
    const r = regA(n), left = op === "<<", c = cv(b), top = r + n - 1;
    const one = () => {
      if (left) for (let i = 0; i < n; i++) E(i ? "rol" : "lsl", r + i);
      else for (let i = n - 1; i >= 0; i--) E(i === n - 1 ? (ct.u ? "lsr" : "asr") : "ror", r + i);
    };
    if (c !== null) {
      gen(a, n);
      let k = Math.min(c, n * 8);
      while (k >= 8) {
        if (left) { for (let i = n - 1; i > 0; i--) E("mov", r + i, r + i - 1); E("ldi", r, 0); }
        else {
          for (let i = 0; i < n - 1; i++) E("mov", r + i, r + i + 1);
          if (ct.u) E("ldi", top, 0); else { E("lsl", top); E("sbc", top, top); }
        }
        k -= 8;
      }
      while (k-- > 0) one();
      return;
    }
    if (simple(b)) { gen(a, n); into(b, 18, 1); }
    else { gen(a, n); for (let i = 0; i < n; i++) E("push", r + i); gen(b, 1); E("mov", 18, 24); for (let i = n - 1; i >= 0; i--) E("pop", r + i); }
    const l = lab(), t = lab();
    E("rjmp", t); L(l); one(); L(t); E("dec", 18); E("brpl", l);
  }
  /* 条件跳转：e 的真假等于 when 时跳到 to */
  function br(e, to, when) {
    if (e.ln) ln = e.ln;
    const c = cv(e);
    if (c !== null) { if (!!c === when) E("rjmp", to); return; }
    if (e.k === "un" && e.op === "!") return br(e.e, to, !when);
    if (e.k === "log") {
      const and = e.op === "&&";
      if (and === when) { const s = lab(); br(e.a, s, !when); br(e.b, to, when); L(s); }
      else { br(e.a, to, when); br(e.b, to, when); }
      return;
    }
    /* 测试寄存器里的一位 */
    let t = e, w = when;
    if (e.k === "bin" && (e.op === "==" || e.op === "!=") && cv(e.b) === 0 && e.a.k === "bin" && e.a.op === "&") { t = e.a; w = e.op === "==" ? !when : when; }
    if (t.k === "bin" && t.op === "&") {
      const [x, m] = cv(t.b) !== null ? [t.a, cv(t.b)] : [t.b, cv(t.a)];
      if (m !== null && m > 0 && m < 256 && !(m & (m - 1)) && x.t.size === 1) {
        const b = Math.log2(m);
        if (x.k === "reg" && x.a < 0x40) E(w ? "sbic" : "sbis", x.a - 0x20, b);
        else { gen(x, 1); E(w ? "sbrc" : "sbrs", 24, b); }
        E("rjmp", to);
        return;
      }
      if (m !== null && m >= 0 && m < 256 && x.t.size <= 2) { gen(t, 1); E("tst", 24); E(w ? "brne" : "breq", to); return; }
    }
    if (e.k === "bin" && CMP[e.op]) {
      let { op, a, b, ct } = e;
      const swap = { "<": ">", ">": "<", "<=": ">=", ">=": "<=", "==": "==", "!=": "!=" };
      if (cv(a) !== null && cv(b) === null) { [a, b] = [b, a]; op = swap[op]; }
      let k = cv(b);
      const small = k !== null && a.t.k === "int" && a.t.size === 1 && a.t.u && k >= 0 && k <= 255;
      let n = small ? 1 : ct.size, u = small || ct.u;
      if (k !== null) k = small ? k : wrap(k, ct);
      const max = small ? 255 : ct.u ? 2 ** (8 * n) - 1 : 2 ** (8 * n - 1) - 1;
      if (k !== null && (op === ">" || op === "<=") && k < max) { k++; op = op === ">" ? ">=" : "<"; }
      if (op === ">" || op === "<=") {
        /* 反过来比：b < a */
        pair(a, k !== null ? { k: "num", v: k, t: ct } : b, n);
        const r = regA(n);
        for (let i = 0; i < n; i++) E(i ? "cpc" : "cp", 18 + i, r + i);
        const lt = op === ">";
        return E(lt === when ? (u ? "brlo" : "brlt") : u ? "brsh" : "brge", to);
      }
      const r = regA(n);
      if (k !== null) {
        gen(a, n);
        const by = (i) => Number((BigInt(k) >> BigInt(8 * i)) & 255n);
        if (n === 2 && k === 0 && (op === "==" || op === "!=")) E("or", 24, 25);
        else {
          E("cpi", r, by(0));
          for (let i = 1; i < n; i++) if (by(i)) { E("ldi", 18, by(i)); E("cpc", r + i, 18); } else E("cpc", r + i, 1);
        }
      } else { pair(a, b, n); for (let i = 0; i < n; i++) E(i ? "cpc" : "cp", r + i, 18 + i); }
      const j = { "==": ["breq", "brne"], "!=": ["brne", "breq"], "<": u ? ["brlo", "brsh"] : ["brlt", "brge"], ">=": u ? ["brsh", "brlo"] : ["brge", "brlt"] }[op];
      return E(j[when ? 0 : 1], to);
    }
    const n = e.t.size === 1 && ["var", "reg", "deref", "cast"].includes(e.k) ? 1 : e.t.size === 4 ? 4 : 2;
    gen(e, n);
    if (n === 1) E("tst", 24);
    else { E("or", regA(n), regA(n) + 1); if (n === 4) { E("or", 22, 24); E("or", 22, 25); } }
    E(when ? "brne" : "breq", to);
  }
  /* 写回。先写高字节，定时器的 16 位寄存器要求这样 */
  const store = (q, t, r) => { for (let i = t.size - 1; i >= 0; i--) st(r + i, q, i); };
  function assign(e, w, need) {
    const { l, r, op } = e, t = l.t, n = t.size, m = n === 4 ? 4 : n;
    const q = place(l), c = cv(r);
    if (op && l.k === "reg" && l.a < 0x40 && c !== null && !need) {
      const v = c & 255, z = ~c & 255;
      if (op === "|" && v && !(v & (v - 1))) return E("sbi", l.a - 0x20, Math.log2(v));
      if (op === "&" && z && !(z & (z - 1))) return E("cbi", l.a - 0x20, Math.log2(z));
    }
    if (!op) {
      if (q && !far(q, n)) { gen(r, m); store(q, t, regA(m)); }
      else if (simple(l.k === "deref" ? l.e : { k: "?", t: U16 })) { gen(r, m); into(l.e, 30, 2); store({ z: true }, t, regA(m)); }
      else if (simple(r)) { zaddr(l); if (r.k === "deref" && place(r)?.z) gen(r, m); else into(r, regA(m), m); store({ z: true }, t, regA(m)); }
      else {
        gen(r, m);
        const a = regA(m);
        for (let i = 0; i < m; i++) E("push", a + i);
        zaddr(l);
        for (let i = m - 1; i >= 0; i--) E("pop", a + i);
        store({ z: true }, t, a);
      }
      if (need) need_(t, m, w);
      return;
    }
    const ct = isPtr(t) ? U16 : op === "<<" || op === ">>" ? prom(t) : arith(t, r.t);
    const rr = isPtr(t) ? scale(t, r) : r;
    if (q && !far(q, n)) {
      const a = { k: "bin", op, a: l, b: rr, t: ct, ct, ln: e.ln };
      gen(a, m); store(q, t, regA(m));
    } else {
      zaddr(l);
      E("push", 30); E("push", 31);
      const cs = ct.size;
      held = () => load({ z: true }, t, regA(cs), cs);
      genHeld(op, rr, cs, ct);
      if (cs === 4 && m < 4) E("movw", 24, 22);
      E("pop", 31); E("pop", 30);
      store({ z: true }, t, cs === 4 && m === 4 ? 22 : 24);
    }
    if (need) need_(t, m, w);
  }
  let held = null;
  /* 左边已经在 Z 指向处：先取值进 A，再和右边运算 */
  function genHeld(op, r, n, ct) {
    held();
    const a = regA(n);
    if (op === "<<" || op === ">>" || !simple(r)) {
      for (let i = 0; i < n; i++) E("push", a + i);
      gen(r, op === "<<" || op === ">>" ? 1 : n);
      if (n === 4 && op !== "<<" && op !== ">>") { E("movw", 18, 22); E("movw", 20, 24); } else E("movw", 18, 24);
      for (let i = n - 1; i >= 0; i--) E("pop", a + i);
    } else into(r, 18, n);
    if (op === "<<" || op === ">>") {
      const l = lab(), t = lab();
      E("rjmp", t); L(l);
      if (op === "<<") for (let i = 0; i < n; i++) E(i ? "rol" : "lsl", a + i);
      else for (let i = n - 1; i >= 0; i--) E(i === n - 1 ? (ct.u ? "lsr" : "asr") : "ror", a + i);
      L(t); E("dec", 18); E("brpl", l);
      return;
    }
    const two = { "+": ["add", "adc"], "-": ["sub", "sbc"], "&": ["and", "and"], "|": ["or", "or"], "^": ["eor", "eor"] }[op];
    if (two) { for (let i = 0; i < n; i++) E(two[i ? 1 : 0], a + i, 18 + i); return; }
    if (op === "*") {
      if (n === 4) return call("__mulsi3");
      E("mul", 24, 18); E("movw", 20, 0); E("mul", 24, 19); E("add", 21, 0); E("mul", 25, 18); E("add", 21, 0); E("clr", 1); E("movw", 24, 20);
      return;
    }
    if (n === 4) { call(ct.u ? "__udivmodsi4" : "__divmodsi4"); if (op === "%") { E("movw", 22, 26); E("movw", 24, 30); } }
    else { call(ct.u ? "__udivmodhi4" : "__divmodhi4"); if (op === "%") E("movw", 24, 20); }
  }
  const need_ = (t, m, w) => { if (m === 1 && w > 1) ext(t, 24, 1, 2); fixN(prom(t), Math.max(2, m), w); };
  const scale = (t, r) => {
    const s = (t.to ?? t.of).size;
    return s === 1 ? r : cv(r) !== null ? { k: "num", v: cv(r) * s, t: I16 } : { k: "bin", op: "*", a: r, b: { k: "num", v: s, t: I16 }, t: I16, ct: I16, ln: r.ln };
  };
  function incdec(e, w, need) {
    const t = e.l.t, n = t.size, by = isPtr(t) ? (t.to ?? t.of).size : 1, d = e.op === "+" ? by : -by;
    const q0 = place(e.l), q = q0 && !far(q0, n) ? q0 : (zaddr(e.l), { z: true }), a = regA(n);
    load(q, t, a, n);
    const add = () => {
      if (n === 2 && Math.abs(d) < 64) E(d > 0 ? "adiw" : "sbiw", 24, Math.abs(d));
      else for (let i = 0; i < n; i++) E(i ? "sbci" : "subi", a + i, Number((BigInt(-d) >> BigInt(8 * i)) & 255n));
    };
    if (need && !e.pre) {
      const b = 18;
      if (n === 4) { E("movw", 18, 22); E("movw", 20, 24); } else if (n === 2) E("movw", b, 24); else E("mov", b, 24);
      add(); store(q, t, a);
      if (n === 4) { E("movw", 22, 18); E("movw", 24, 20); } else if (n === 2) E("movw", 24, b); else E("mov", 24, b);
    } else { add(); store(q, t, a); }
    if (need) need_(t, n === 1 ? 1 : n, w);
  }
  /* 参数从 r25 往下排，和 avr-gcc 一致 */
  const slots = (ts, l) => {
    let r = 26;
    return ts.map((t) => { r -= Math.max(2, t.size); if (r < 18) throw new CError("参数太多，寄存器放不下", l, "最多 4 个 16 位参数。可以改用全局变量或数组。"); return r; });
  };
  function callF(e) {
    const f = ast.funcs.get(e.name), ts = f.params.map((x) => x.t), at = slots(ts, e.ln);
    e.args.forEach((a, i) => { if (a.t.k === "void") throw new CError("没有返回值的函数不能当参数", a.ln); });
    const last = e.args.length - 1;
    if (e.args.slice(1).every(simple)) {
      if (e.args.length) { const n = Math.max(2, ts[0].size); gen(e.args[0], ts[0].size === 1 ? 1 : n); }
      e.args.slice(1).forEach((a, i) => into(a, at[i + 1], ts[i + 1].size));
    } else {
      e.args.forEach((a, i) => { const n = Math.max(2, ts[i].size), r = regA(n); gen(a, n); if (i < last) for (let j = 0; j < n; j++) E("push", r + j); });
      const n = Math.max(2, ts[last].size), r = regA(n);
      if (n === 4) { if (at[last] !== 22) { E("movw", at[last], 22); E("movw", at[last] + 2, 24); } } else if (at[last] !== 24) E("movw", at[last], 24);
      for (let i = last - 1; i >= 0; i--) for (let j = Math.max(2, ts[i].size) - 1; j >= 0; j--) E("pop", at[i] + j);
      void r;
    }
    ln = e.ln;
    fn.calls_ = true;
    E("rcall", e.name);
  }
  function delay(us) {
    let c = Math.round(us * 16);
    while (c > 0) {
      if (c < 3 * 4) { E("nop"); c--; continue; }
      const l = lab();
      if (c <= 768) { const n = Math.floor(c / 3); E("ldi", 18, n & 255); L(l); E("dec", 18); E("brne", l); c -= 3 * n; }
      else if (c <= 262144) { const n = Math.floor((c - 1) / 4); E("ldi", 30, n & 255); E("ldi", 31, n >> 8); L(l); E("sbiw", 30, 1); E("brne", l); c -= 4 * n + 1; }
      else { const n = Math.min(0xffffff, Math.floor((c - 2) / 5)); imm(n, 18, 3); L(l); E("subi", 18, 1); E("sbci", 19, 0); E("sbci", 20, 0); E("brne", l); c -= 5 * n + 2; }
    }
  }
  const stmtE = (e) => {
    if (e.ln) ln = e.ln;
    if (e.k === "asg") assign(e, e.t.size, false);
    else if (e.k === "inc") incdec(e, e.t.size, false);
    else if (e.k === "delay") delay(e.us);
    else if (e.k === "asm") E(e.op);
    else if (e.k === "call") callF(e);
    else if (e.k === "comma") { stmtE(e.a); stmtE(e.b); }
    else if (e.k === "cond" && e.t.k === "void") { const a = lab(), b = lab(); br(e.c, a, false); stmtE(e.a); E("rjmp", b); L(a); stmtE(e.b); L(b); }
    else if (e.k === "cast" && e.t.k === "void") stmtE(e.e);
    else if (e.k !== "num") gen(e);
  };
  function stmt(s) {
    if (!s) return;
    if (s.ln) ln = s.ln;
    switch (s.k) {
      case "blk": return s.b.forEach(stmt);
      case "expr": return stmtE(s.e);
      case "copy": {
        const l = lab();
        gen({ k: "addr", s: s.to, t: U16 }, 2);
        E("movw", 26, 24); imm(s.from.a, 30, 2); E("ldi", 18, s.n & 255);
        L(l); E("ldz", 0, 0); E("adiw", 30, 1); E("stx+", 0); E("dec", 18); E("brne", l);
        return;
      }
      case "if": {
        const a = lab(), b = lab();
        br(s.c, a, false); stmt(s.a);
        if (s.b) { E("rjmp", b); L(a); stmt(s.b); L(b); } else L(a);
        return;
      }
      case "while": {
        const t = lab(), x = lab();
        L(t); br(s.c, x, false); brk.push(x); cont.push(t); stmt(s.b); ln = s.ln; E("rjmp", t); L(x); brk.pop(); cont.pop();
        return;
      }
      case "do": {
        const t = lab(), c = lab(), x = lab();
        L(t); brk.push(x); cont.push(c); stmt(s.b); L(c); br(s.c, t, true); L(x); brk.pop(); cont.pop();
        return;
      }
      case "for": {
        const t = lab(), c = lab(), x = lab();
        stmt(s.i); L(t); if (s.c) br(s.c, x, false);
        brk.push(x); cont.push(c); stmt(s.b); L(c); if (s.s) { ln = s.ln; stmtE(s.s); } E("rjmp", t); L(x); brk.pop(); cont.pop();
        return;
      }
      case "switch": {
        const x = lab();
        gen(s.e, 2);
        for (const c of s.cases) {
          c.l = lab();
          if (c.v !== null) { E("cpi", 24, lo(c.v)); if (hi(c.v)) { E("ldi", 18, hi(c.v)); E("cpc", 25, 18); } else E("cpc", 25, 1); E("breq", c.l); }
        }
        E("rjmp", s.cases.find((c) => c.v === null)?.l ?? x);
        brk.push(x); stmt(s.b); L(x); brk.pop();
        return;
      }
      case "case": return L(s.l);
      case "break": if (!brk.length) throw new CError("break 只能写在循环或 switch 里", s.ln); return E("rjmp", brk.at(-1));
      case "continue": if (!cont.length) throw new CError("continue 只能写在循环里", s.ln); return E("rjmp", cont.at(-1));
      case "ret": if (s.e) gen(s.e, fn.t.size === 1 ? 1 : Math.max(2, fn.t.size)); ln = s.ln; return E("rjmp", fn.x);
    }
  }
  const HI = [0, 1];
  function func(f) {
    fn = f; brk = []; cont = [];
    f.x = lab();
    fr = 0;
    for (const v of f.locals) { v.y = fr + 1; fr += v.t.size; }
    const at = out.length;
    ln = f.ln;
    const s0 = out.length;
    if (fr) f.args?.forEach((a, i) => { const r = slots(f.params.map((x) => x.t), f.ln)[i]; for (let j = 0; j < a.t.size; j++) { if (a.y + j > 63) throw new CError("局部变量太大，参数放不下", f.ln, "大数组改成全局变量。"); E("sty", a.y + j, r + j); } });
    stmt(f.body);
    if (f.name === "main" && !out.slice(s0).some((x) => x.i?.[0] === "rjmp" && x.i[1] === f.x)) void 0;
    ln = f.end;
    L(f.x);
    const bodyCode = out.splice(at);
    /* 序言 */
    ln = f.ln;
    L(f.name);
    const main = f.name === "main", isr = f.isr !== undefined;
    const used = new Set(bodyCode.flatMap((x) => (x.i ? regsOf(x.i) : [])));
    if (f.calls_ || bodyCode.some((x) => x.i?.[0] === "rcall")) [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 30, 31].forEach((r) => used.add(r));
    if (f.hi || (isr && f.calls_)) [16, 17].forEach((r) => used.add(r));
    const save = [...used].filter((r) => r >= 16 && r !== 28 && r !== 29).sort((a, b) => a - b);
    if (isr) { E("push", HI[1]); E("push", HI[0]); E("in", 0, 0x3f); E("push", 0); E("clr", 1); save.forEach((r) => E("push", r)); }
    if (fr) {
      if (!main) { E("push", 28); E("push", 29); }
      E("in", 28, 0x3d); E("in", 29, 0x3e);
      if (fr < 64) E("sbiw", 28, fr); else { E("subi", 28, lo(fr)); E("sbci", 29, hi(fr)); }
      spw();
    }
    out.push(...bodyCode);
    ln = f.end;
    if (fr && !main) {
      if (fr < 64) E("adiw", 28, fr); else { E("subi", 28, lo(-fr)); E("sbci", 29, hi(-fr)); }
      spw();
      E("pop", 29); E("pop", 28);
    }
    if (isr) { save.reverse().forEach((r) => E("pop", r)); E("pop", 0); E("out", 0x3f, 0); E("pop", 0); E("pop", 1); E("reti"); }
    else E("ret");
  }
  const spw = () => { E("in", 0, 0x3f); E("cli"); E("out", 0x3e, 29); E("out", 0x3f, 0); E("out", 0x3d, 28); };
  const regsOf = ([o, a, b]) => {
    if (["out", "sts", "sty", "stz"].includes(o)) return [b];
    if (o === "movw") return [a, a + 1];
    if (o === "adiw" || o === "sbiw") return [a, a + 1];
    if (o === "stx+") return [a, 26, 27];
    if (o in RR || o in RI || o in R1 || o in ALIAS || ["in", "lds", "ldy", "ldz", "lpm+"].includes(o)) return [a];
    return [];
  };
  return { func, out, rt, L, E, setLn: (n) => (ln = n) };
}

/* ---------- 清理：去掉多余的跳转和到不了的指令，让汇编更好读 ---------- */
const SKIP = ["sbic", "sbis", "sbrc", "sbrs"];
function tidy(items) {
  for (;;) {
    const ref = new Set(items.filter((x) => x.i).flatMap((x) => (typeof x.i[1] === "string" ? [x.i[1]] : [])));
    const keep = [];
    let dead = false, changed = false;
    items.forEach((x, k) => {
      if (x.l !== undefined) {
        if (x.l.startsWith(".L") && !ref.has(x.l)) { changed = true; return; }
        dead = false;
      } else if (x.raw) dead = false;
      if (dead) { changed = true; return; }
      const o = x.i?.[0], cond = SKIP.includes(keep.at(-1)?.i?.[0]);
      if (o === "rjmp" && !cond) {
        let j = k + 1;
        while (items[j]?.l !== undefined && items[j].l !== x.i[1]) j++;
        if (items[j]?.l === x.i[1]) { changed = true; return; }
      }
      keep.push(x);
      if (["rjmp", "ret", "reti"].includes(o) && !cond) dead = true;
    });
    items = keep;
    if (!changed) return items;
  }
}

/* ---------- 汇编：短跳转放不下时自动换成长跳转 ---------- */
function assemble(items) {
  const wide = new Set();
  for (;;) {
    const at = new Map();
    let pc = 0;
    for (const [k, x] of items.entries()) {
      if (x.l !== undefined) { at.set(x.l, pc); continue; }
      x.pc = pc;
      const o = x.i?.[0];
      pc += x.raw ? x.raw.length : o === "jmp" || o === "call" || o === "lds" || o === "sts" ? 2 : wide.has(k) ? (o in BR ? 2 : 2) : 1;
    }
    let again = false;
    for (const [k, x] of items.entries()) {
      if (!x.i || wide.has(k)) continue;
      const o = x.i[0];
      if (!(o in BR) && o !== "rjmp" && o !== "rcall") continue;
      const to = at.get(x.i[1]);
      if (to === undefined) throw Error("找不到标签 " + x.i[1]);
      const d = to - x.pc - 1, lim = o in BR ? 63 : 2047;
      if (d > lim || d < -lim - 1) { wide.add(k); again = true; }
    }
    if (again) continue;
    const words = [], rows = [], get = (l) => at.get(l);
    for (const [k, x] of items.entries()) {
      if (x.l !== undefined) { rows.push({ l: x.l }); continue; }
      if (x.raw) { rows.push({ pc: x.pc, w: x.raw, t: x.t, ln: 0 }); words.push(...x.raw); continue; }
      let list = [x.i];
      if (wide.has(k)) {
        if (x.i[0] in BR) list = [[INV[x.i[0]], { skip: 1 }], ["rjmp", x.i[1]]];
        else list = [[x.i[0] === "rjmp" ? "jmp" : "call", x.i[1]]];
      }
      let pc2 = x.pc;
      for (const i of list) {
        const w = i[1]?.skip ? [BR[i[0]] | (1 << 3)] : encode(i, pc2, get);
        rows.push({ pc: pc2, w, t: i[1]?.skip ? `${i[0]} .+2` : text(i), ln: x.ln });
        words.push(...w);
        pc2 += w.length;
      }
    }
    return { words, rows, at };
  }
}

/* ---------- 总入口 ---------- */
export function compile(src) {
  let ast = parse(src);
  /* 库函数 */
  const missing = [...new Set(ast.calls.map((c) => c.name))].filter((n) => !ast.funcs.has(n));
  const lib = [];
  for (const n of missing) {
    const at = ast.calls.find((c) => c.name === n);
    if (!(n in LIB)) throw new CError(`没有定义函数 ${n}`, at.ln, near(n, [...ast.funcs.keys()]) || "函数要在调用之前写好，或者先写一行声明。");
    if (!ast.inc.has(LIB[n][0])) throw new CError(`用 ${n} 之前要包含头文件`, at.ln, `在文件开头加 #include <${LIB[n][0]}>`);
    if (n === "itoa") lib.push("utoa");
    lib.push(n);
  }
  if (lib.length) {
    const names = [...new Set(lib)], extra = names.map((n) => LIB[n][1]).join(" ");
    const head = "#include <stdint.h>\n";
    const l2 = parse(head + extra);
    for (const [n, f] of l2.funcs) if (f.body) { f.lib = true; ast.funcs.set(n, f); }
    /* 库里没有字符串和静态变量，直接并入 */
  }
  const main = ast.funcs.get("main");
  if (!main?.body) throw new CError(ast.funcs.has("setup") || ast.funcs.has("loop") ? "这里要写 main 函数，不是 setup 和 loop" : "缺少 main 函数", ast.lastLn, "程序从 main 开始：int main(void) { ... while (1) { } }");
  /* 检查调用 */
  for (const c of ast.calls) {
    const f = ast.funcs.get(c.name);
    if (!f.body) throw new CError(`函数 ${c.name} 只有声明，没有内容`, c.ln);
    if (f.params.length !== c.args.length) throw new CError(`${c.name} 要 ${f.params.length} 个参数，这里给了 ${c.args.length} 个`, c.ln);
    if (f.ln > c.ln && !f.lib && ![...src.split("\n").slice(0, c.ln - 1)].some((x) => new RegExp(`\\b${c.name}\\s*\\([^;]*\\)\\s*;?\\s*(\\{.*)?$`).test(x)))
      throw new CError(`调用 ${c.name} 的时候，编译器还没见过它`, c.ln, "把函数挪到前面，或者在文件开头写一行声明，例如 " + `${tname(f.t).replace("int16_t", "int")} ${c.name}(void);`);
    c.t = f.t;
  }
  fixTypes(ast);
  lint(ast);
  /* 只保留用得到的函数 */
  const live = new Set(), go = (n) => { if (live.has(n)) return; live.add(n); (ast.funcs.get(n).calls || []).forEach(go); };
  go("main");
  for (const [n, f] of ast.funcs) if (f.isr !== undefined) go(n);
  for (const [n, f] of ast.funcs) if (f.body && !live.has(n) && !f.lib) ast.warn(f.ln, `函数 ${n} 写了但没有被调用`);

  /* 内存布局：有初值的在前，其余在后 */
  const gs = [...ast.globals.values()].filter((g) => g.kind === "glob").concat(ast.statics);
  const data = gs.filter((g) => g.init), bss = gs.filter((g) => !g.init);
  let a = 0x100;
  for (const g of data) { g.a = a; a += g.t.size; }
  for (const s of ast.strs) { s.a = a; a += s.b.length; }
  const dataEnd = a;
  for (const g of bss) { g.a = a; a += g.t.size; }
  const ram = a - 0x100;
  if (ram > 1800) throw new CError(`变量占了 ${ram} 字节，内存一共只有 2048 字节，还要留给栈`, 1, "缩小数组。");
  const image = [];
  for (const g of data) image.push(...(g.init[0]?.str !== undefined ? [ast.strs[g.init[0].str].a & 255, ast.strs[g.init[0].str].a >> 8] : g.init));
  for (const s of ast.strs) image.push(...s.b);

  const G = codegen(ast), { E, L } = G;
  /* 向量表和启动代码 */
  G.setLn(0);
  E("jmp", "__start");
  for (let v = 1; v < 26; v++) E("jmp", ast.funcs.has("__vector_" + v) ? "__vector_" + v : "__bad_interrupt");
  L("__start");
  E("clr", 1); E("out", 0x3f, 1); E("ldi", 28, 0xff); E("ldi", 29, 0x08); E("out", 0x3e, 29); E("out", 0x3d, 28);
  if (image.length) {
    E("ldi", 26, 0); E("ldi", 27, 1);
    G.out.push({ i: ["ldi", 30, 0], ln: 0, fix: "lo" }, { i: ["ldi", 31, 0], ln: 0, fix: "hi" });
    E("rjmp", ".Ldc"); L(".Ldl"); E("lpm+", 0); E("stx+", 0); L(".Ldc"); E("cpi", 26, dataEnd & 255); E("ldi", 18, dataEnd >> 8); E("cpc", 27, 18); E("brne", ".Ldl");
  }
  if (bss.length) {
    E("ldi", 26, dataEnd & 255); E("ldi", 27, dataEnd >> 8); E("rjmp", ".Lbc"); L(".Lbl"); E("stx+", 1); L(".Lbc"); E("cpi", 26, a & 255); E("ldi", 18, a >> 8); E("cpc", 27, 18); E("brne", ".Lbl");
  }
  E("rcall", "main"); E("cli"); L("__stop"); E("rjmp", "__stop"); L("__bad_interrupt"); E("jmp", "__start");
  for (const n of live) if (n !== "main") G.func(ast.funcs.get(n));
  G.func(main);
  G.setLn(0);
  for (const n of G.rt) {
    L(n);
    for (const s of RT[n].split(";")) {
      const l = /^(\w+):$/.exec(s);
      if (l) { L(`.L${n}_${l[1]}`); continue; }
      const [o, x, y] = s.split(" "), J = o in BR || o === "rjmp" || o === "rcall";
      E(o, J ? (x[0] === "!" ? x.slice(1) : `.L${n}_${x}`) : x === undefined ? x : +x, y === undefined ? y : +y);
    }
  }
  if (image.length) {
    L("__data");
    const w = [];
    for (let i = 0; i < image.length; i += 2) w.push(image[i] | ((image[i + 1] ?? 0) << 8));
    G.out.push({ raw: w, t: `.data  ${image.length} 字节初始值` });
  }
  const code = tidy(G.out);
  let r = assemble(code);
  if (image.length) {
    const z = r.at.get("__data") * 2;
    for (const x of code) if (x.fix) x.i[2] = x.fix === "lo" ? z & 255 : z >> 8;
    r = assemble(code);
  }
  if (r.words.length > 16384) throw new CError("程序超过了 32 KB", 1);
  const bytes = new Uint8Array(r.words.length * 2);
  r.words.forEach((w, i) => { bytes[2 * i] = w & 255; bytes[2 * i + 1] = w >> 8; });
  const map = new Int32Array(16384);
  for (const x of r.rows) if (x.ln) for (let i = 0; i < x.w.length; i++) map[x.pc + i] = x.ln;
  /* 库函数的行号没有意义 */
  const cut = [...live].filter((n) => ast.funcs.get(n).lib).map((n) => r.at.get(n));
  if (cut.length) { let on = false; for (const x of r.rows) { if (x.l !== undefined && !x.l.startsWith(".")) on = cut.includes(r.at.get(x.l)); if (on && x.pc !== undefined) { x.ln = 0; for (let i = 0; i < x.w.length; i++) map[x.pc + i] = 0; } } }
  return {
    bytes, rows: r.rows, map, hex: toHex(bytes), warns: ast.warns.sort((x, y) => x.ln - y.ln), flash: bytes.length, ram,
    vars: gs.filter((g) => !g.hide && !g.cst).map((g) => ({ name: g.name, a: g.a, t: g.t, type: tname(g.t) })),
    funcs: [...live].filter((n) => !ast.funcs.get(n).lib).map((n) => ({ name: ast.funcs.get(n).show || n, pc: r.at.get(n), ln: ast.funcs.get(n).ln })),
  };
}
const near = (n, xs) => { const x = xs.find((y) => y.toLowerCase() === n.toLowerCase()); return x ? `是不是想写 ${x}？C 语言区分大小写。` : ""; };

/* 函数返回类型在解析完才知道，把依赖它的表达式类型补正 */
function fixTypes(ast) {
  const up = (e) => {
    if (!e || typeof e !== "object") return;
    for (const k of ["a", "b", "c", "e", "l", "r"]) if (e[k] && e[k].k) up(e[k]);
    e.args?.forEach(up);
    if (e.k === "bin" && !isPtr(e.a.t) && !isPtr(e.b.t)) {
      const sh = e.op === "<<" || e.op === ">>";
      e.ct = sh ? prom(e.a.t) : arith(e.a.t, e.b.t);
      if (!["<", ">", "<=", ">=", "==", "!="].includes(e.op)) e.t = e.ct;
    } else if (e.k === "un" && e.op !== "!") e.t = prom(e.e.t);
    else if (e.k === "cond" && e.t.k !== "void" && !isPtr(e.t)) e.t = arith(e.a.t, e.b.t);
    else if (e.k === "comma") e.t = e.b.t;
  };
  const st = (s) => {
    if (!s) return;
    if (Array.isArray(s.b)) s.b.forEach(st); else if (s.b?.k) st(s.b);
    ["a", "i"].forEach((k) => s[k]?.k && st(s[k]));
    if (s.k === "expr" || s.k === "switch" || s.k === "ret") up(s.e);
    if (["if", "while", "do", "for"].includes(s.k)) { up(s.c); if (s.s) up(s.s); }
  };
  for (const f of ast.funcs.values()) if (f.body) st(f.body);
}

/* 从业者会在审查时指出的问题 */
function lint(ast) {
  for (const g of ast.globals.values()) {
    if (g.kind !== "glob") continue;
    const inIsr = g.setBy?.has("isr"), inMain = g.by?.has("main");
    if (inIsr && inMain && !g.vol) ast.warn(g.ln, `${g.name} 在中断里被修改，主循环里又在读，却没有 volatile`, "真实的 avr-gcc 开优化后会把它缓存进寄存器，主循环永远看不到新值。声明成 volatile。");
    if (inIsr && inMain && g.t.size > 1 && g.t.k === "int" && !ast.macros.guard) ast.warn(g.ln, `${g.name} 有 ${g.t.size} 个字节，主循环读到一半可能被中断打断`, "读之前 cli()，读完 sei()，中间只做一次复制。");
    if (!g.used && !g.cst) ast.warn(g.ln, `${g.name} 声明了但没有用到`);
  }
}

/* ---------- Intel HEX，可以直接给 avrdude ---------- */
export function toHex(bytes) {
  const out = [], rec = (a, t, d) => {
    const b = [d.length, a >> 8, a & 255, t, ...d];
    out.push(":" + [...b, -b.reduce((x, y) => x + y, 0) & 255].map((x) => x.toString(16).padStart(2, "0")).join("").toUpperCase());
  };
  for (let i = 0; i < bytes.length; i += 16) rec(i, 0, [...bytes.slice(i, i + 16)]);
  rec(0, 1, []);
  return out.join("\n") + "\n";
}
