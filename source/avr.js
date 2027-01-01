import {
  CPU,
  avrInstruction,
  AVRIOPort,
  portBConfig,
  portCConfig,
  portDConfig,
  AVRTimer,
  timer0Config,
  timer1Config,
  timer2Config,
  AVRADC,
  adcConfig,
  AVRUSART,
  usart0Config,
  assemble,
} from "./avr8js";
import { compile } from "./cc";
export const KINDS = ["LED", "按键", "按键接地", "电位器"];
export const examples = [
  {
    name: "电压阈值指示器",
    parts: [
      ["LED", 13],
      ["电位器", 14],
    ],
    code: "; ATmega328P · A0 采样 · D13 输出\n; ADCH 取左对齐结果的高 8 位\nsbi 4, 5        ; DDRB5 设为输出\nldi r16, 0x60   ; AVcc / ADLAR / ADC0\nsts 0x7c, r16\nsample:\n  ldi r16, 0xc7 ; ADEN / ADSC / 128 分频\n  sts 0x7a, r16\nwait:\n  lds r16, 0x7a\n  sbrc r16, 6\n  rjmp wait\n  lds r17, 0x79 ; 读取 ADCH\n  cpi r17, 128  ; 0–255 范围内的阈值\n  brlo off\n  sbi 5, 5      ; PORTB5 置高\n  rjmp sample\noff:\n  cbi 5, 5\n  rjmp sample",
  },
  {
    name: "按键控制指示灯",
    parts: [
      ["LED", 13],
      ["按键", 2],
    ],
    code: "; D2 外部下拉，按下为高电平\nsbi 4, 5       ; D13 输出\nloop:\n  sbis 9, 2    ; 检查 PIND2\n  rjmp off\n  sbi 5, 5\n  rjmp loop\noff:\n  cbi 5, 5\n  rjmp loop",
  },
  {
    name: "双灯交替与串口",
    parts: [
      ["LED", 13],
      ["LED", 12],
    ],
    code: "; 16 MHz / 9600 baud\nldi r16, 103\nsts 0xc4, r16\nldi r16, 8\nsts 0xc1, r16\nsbi 4, 5\nsbi 4, 4\nloop:\n  sbi 5, 5\n  cbi 5, 4\n  ldi r16, 65  ; A\n  rcall send\n  cbi 5, 5\n  sbi 5, 4\n  ldi r16, 66  ; B\n  rcall send\n  rjmp loop\nsend:\n  sts 0xc6, r16\n  ldi r20, 20\nouter:\n  ldi r19, 255\nmiddle:\n  ldi r18, 255\ninner:\n  dec r18\n  brne inner\n  dec r19\n  brne middle\n  dec r20\n  brne outer\n  ret",
  },
].map((o) => ({ ...o, name: o.name + "（汇编）", mode: "ASM" }));
export const pinName = (p) => (p < 14 ? "D" + p : "A" + (p - 14));
export const pinList = (t) =>
  Array.from({ length: t === "电位器" ? 6 : 14 }, (_, i) =>
    t === "电位器" ? i + 14 : i,
  );
export function verify(obj) {
  if (
    !obj ||
    typeof obj.name !== "string" ||
    !obj.name.trim() ||
    obj.name.length > 60 ||
    typeof obj.code !== "string" ||
    obj.code.length > 150000 ||
    !["C", "ASM", "HEX"].includes(obj.mode) ||
    !Array.isArray(obj.parts) ||
    obj.parts.length > 6
  )
    throw Error("工程格式错误。请使用本站导出的 JSON 文件。");
  const pins = new Set();
  for (const row of obj.parts) {
    if (
      !Array.isArray(row) ||
      row.length !== 2 ||
      !KINDS.includes(row[0]) ||
      !pinList(row[0]).includes(row[1]) ||
      pins.has(row[1])
    )
      throw Error("请检查接线。每个端口仅连接一个元件。");
    pins.add(row[1]);
  }
  const checks = Array.isArray(obj.checks) ? obj.checks.filter((c) => c && ["alive", "level", "period", "follow", "once", "serial", "volts"].includes(c.k)).slice(0, 12) : undefined;
  return {
    ...(checks ? { checks } : {}),
    code: obj.code,
    mode: obj.mode,
    parts: obj.parts,
    name: obj.name.trim(),
  };
}
function loadHEX(src) {
  const bytes = new Uint8Array(32768),
    written = new Set();
  let cursor = 0,
    eof = false;
  src.split(/\r?\n/).forEach((line, i) => {
    const err = (msg) => {
      throw Error("HEX 第 " + (i + 1) + " 行 · " + msg);
    };
    line = line.trim();
    if (!line) return;
    if (eof || !/^:(?:[a-f0-9A-F]{2}){5,260}$/.test(line))
      err("记录格式不正确");
    const r = line
        .slice(1)
        .match(/../g)
        .map((x) => parseInt(x, 16)),
      [n, h, l, k] = r;
    if (r.length !== n + 5 || r.reduce((a, b) => a + b, 0) % 256)
      err("长度或校验和错误");
    const start = cursor + h * 256 + l;
    if (k === 0) {
      if (start + n > 32768) err("超出 Flash 地址范围");
      for (let a = 0; a < n; a++) {
        if (written.has(start + a)) err("地址重复");
        written.add(start + a);
        bytes[start + a] = r[4 + a];
      }
    } else if (k === 1 && n === 0 && h + l === 0) eof = true;
    else if ((k === 2 || k === 4) && n === 2)
      cursor = (r[4] * 256 + r[5]) * (k === 2 ? 16 : 65536);
    else if (!([3, 5].includes(k) && n === 4)) err("无法识别记录类型");
  });
  if (!eof || !written.has(0) || !written.has(1))
    throw Error("需要包含复位入口和结束记录的程序。");
  return bytes;
}
/* 源码 → 机器码。C 工程额外带回汇编、行号对照、变量表 */
export function build(raw) {
  const obj = verify(raw);
  if (!obj.code.trim()) throw Error("固件为空。");
  if (obj.mode === "C") return compile(obj.code);
  let bytes;
  if (obj.mode === "ASM") {
    if (obj.code.length > 48000 || /_LOC/i.test(obj.code) || /^\s*(?:\w+:\s*)?[.](?:org|loc)|^\s*(?:\w+:\s*)?(?:org|_loc)\b/im.test(obj.code))
      throw Error("汇编程序超过 48,000 字符或包含地址重定位指令。");
    const r = assemble(obj.code);
    if (r.errors.length) throw Error(r.errors.slice(0, 4).join("\n"));
    bytes = r.bytes;
  } else bytes = loadHEX(obj.code);
  if (!bytes.length || bytes.length > 32768) throw Error("请检查程序大小。Flash 容量为 32 KB。");
  return { bytes, flash: bytes.length };
}
export function createMachine(raw, built = build(raw)) {
  const obj = verify(raw), rom = new Uint16Array(16384);
  new Uint8Array(rom.buffer).set(built.bytes);
  const cpu = new CPU(rom),
    ports = [portDConfig, portBConfig, portCConfig].map((p) => new AVRIOPort(cpu, p)),
    adc = new AVRADC(cpu, adcConfig), uart = new AVRUSART(cpu, usart0Config, 16e6);
  [timer0Config, timer1Config, timer2Config].forEach((t) => new AVRTimer(cpu, t));
  let raw8 = [], serial = "";
  uart.onByteTransmit = (v) => {
    raw8.push(v);
    if (raw8.length > 4000) raw8 = raw8.slice(-2400);
    serial = null;
  };
  const tx = () => (serial ??= new TextDecoder().decode(new Uint8Array(raw8)));
  const high = (n) => ports[n >> 3].pinState(n % 8) === 1;
  const sample = () => ({
    ms: cpu.cycles / 16000, pc: cpu.pc, line: built.map?.[cpu.pc] || 0,
    pins: obj.parts.map(([t, n]) => (t === "LED" ? high(n) : false)),
    serial: tx(), adch: cpu.data[0x79], bytes: built.bytes.length,
  });
  /* 接地按键：按下是低电平；松开时要靠芯片内部上拉，没开上拉就是悬空，读到的值乱跳 */
  const feed = (input) => {
    for (const [t, n] of obj.parts) {
      const p = ports[n >> 3], b = n % 8;
      if (t === "电位器") adc.channelValues[n - 14] = (input[n] ?? 65) / 20;
      else if (t === "按键") p.setPin(b, !!input[n]);
      else if (t === "按键接地") p.setPin(b, input[n] ? false : p.pinState(b) === 3 ? true : ((cpu.cycles >> 9) * 2654435761) % 7 > 3);
    }
  };
  const one = () => { avrInstruction(cpu); cpu.tick(); };
  return {
    cpu, sample, high, built, tx,
    mem: (a, t) => { let v = 0; for (let i = t.size - 1; i >= 0; i--) v = v * 256 + cpu.data[a + i]; return t.u === false && v >= 2 ** (8 * t.size - 1) ? v - 2 ** (8 * t.size) : v; },
    step(input, delta) {
      feed(input);
      const end = cpu.cycles + delta;
      while (cpu.cycles < end) one();
      return sample();
    },
    /* 走一行 C：跑到行号变化为止。延时会整段跑完 */
    line(input) {
      const from = built.map[cpu.pc], sp0 = cpu.SP;
      feed(input);
      for (let i = 0; i < 6e6; i++) {
        one();
        const l = built.map[cpu.pc];
        if (l && (l !== from || cpu.SP !== sp0) && (l !== from || i > 200000)) break;
        if ((i & 1023) === 0) feed(input);
      }
      return sample();
    },
    /* 验收用：连续跑到 ms，途中按脚本改输入，记录指定引脚的每次翻转 */
    trace(ms, pins, script) {
      const log = pins.map((n) => [[0, high(n)]]);
      let input = {}, k = 0;
      const end = cpu.cycles + ms * 16000, t0 = cpu.cycles;
      feed(input);
      for (let c = 0; cpu.cycles < end; c++) {
        one();
        if ((c & 63) === 0) {
          const t = (cpu.cycles - t0) / 16000;
          while (k < script.length && script[k][0] <= t) input = { ...input, ...script[k++][1] };
          feed(input);
          pins.forEach((n, i) => { const v = high(n), l = log[i]; if (v !== l.at(-1)[1]) l.push([t, v]); });
        }
      }
      return { log, serial: tx(), pc: cpu.pc, line: built.map?.[cpu.pc] || 0 };
    },
  };
}
