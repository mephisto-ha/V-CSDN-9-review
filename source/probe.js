/* 自动验收：把“算不算做完”写成能跑的检查。每条检查都从复位开始，单独跑一遍芯片。 */
import { createMachine, pinName } from "./avr";
const at = (log, t) => { let v = log[0][1]; for (const [x, y] of log) if (x <= t) v = y; else break; return v; };
const lv = (v) => (v ? "高" : "低");
const f1 = (x) => (Math.round(x * 10) / 10).toString();
const V = (v) => v * 20;
export const CHECKS = {
  alive: { n: "程序一直在跑", run: (c, m) => { const r = m.trace(30, [], []); return r.line ? [true, "跑了 30 ms，仍在 main 里"] : [false, "main 已经结束，芯片停住了"]; }, say: () => "程序跑 30 ms 后仍在 main 里" },
  level: { n: "某时刻的电平", run: (c, m) => { const v = at(m.trace(c.at + 1, [c.pin], []).log[0], c.at); return [v === c.v, `${c.at} ms 时 ${pinName(c.pin)} 是${lv(v)}电平`]; }, say: (c) => `${c.at} ms 时 ${pinName(c.pin)} 是${lv(c.v)}电平` },
  period: {
    n: "闪烁周期",
    run: (c, m) => {
      const l = m.trace(Math.max(60, c.ms * 3.3), [c.pin], []).log[0].slice(1), up = l.filter((x) => x[1]).map((x) => x[0]);
      if (up.length < 2) return [false, `${pinName(c.pin)} 没有在闪，只变化了 ${l.length} 次`];
      const p = (up.at(-1) - up[0]) / (up.length - 1);
      return [Math.abs(p - c.ms) <= c.ms * 0.03, `实测亮灭一轮 ${f1(p)} ms`];
    },
    say: (c) => `${pinName(c.pin)} 每 ${c.ms} ms 亮灭一轮，误差不超过 3%`,
  },
  follow: {
    n: "跟随按键",
    run: (c, m) => {
      const sc = [[40, { [c.key]: true }], [140, { [c.key]: false }], [223, { [c.key]: true }], [301, { [c.key]: false }]];
      const l = m.trace(360, [c.pin], sc).log[0], want = [[39, false], ...sc.map(([t, i]) => [t + c.in, i[c.key]])];
      for (const [t, w] of want) if (at(l, t) !== w) return [false, `${f1(t)} ms 时按键${w ? "按着" : "松开"}，${pinName(c.pin)} 却是${lv(!w)}电平`];
      return [true, `按下、松开各两次，都在 ${c.in} ms 内跟上`];
    },
    say: (c) => `按住 ${pinName(c.key)} 的按键，${pinName(c.pin)} 在 ${c.in} ms 内变高；松开后变低`,
  },
  once: {
    n: "按一次翻一次",
    run: (c, m) => {
      const sc = [], bounce = (t, to) => { for (let i = 0; i < 6; i++) sc.push([t + i * 0.7, { [c.key]: i % 2 ? !to : to }]); sc.push([t + 4.5, { [c.key]: to }]); };
      bounce(60, true); bounce(200, false); bounce(330, true); bounce(460, false); bounce(600, true); bounce(740, false);
      const l = m.trace(860, [c.pin], sc).log[0];
      return [l.length === 4, `带抖动地按了 3 次，${pinName(c.pin)} 翻转 ${l.length - 1} 次`];
    },
    say: (c) => `带抖动地按 3 次 ${pinName(c.key)}，${pinName(c.pin)} 恰好翻转 3 次`,
  },
  serial: {
    n: "串口内容",
    run: (c, m) => { const s = m.trace(c.by, [], c.press ? [[60, { [c.press]: true }], [160, { [c.press]: false }]] : []).serial; return [s.includes(c.has), s ? `收到：${JSON.stringify(s.slice(0, 60))}` : "串口没有输出"]; },
    say: (c) => `${c.press ? `按一下 ${pinName(c.press)}，` : ""}${c.by} ms 内串口（9600）出现 ${c.has}`,
  },
  volts: {
    n: "电压阈值",
    run: (c, m) => {
      const hold = 60, sc = c.steps.map(([v], i) => [i * hold, { [c.adc]: V(v) }]), l = m.trace(hold * c.steps.length, [c.pin], sc).log[0];
      for (const [i, [v, w]] of c.steps.entries()) { const g = at(l, (i + 1) * hold - 2); if (g !== !!w) return [false, `第 ${i + 1} 步 ${pinName(c.adc)} = ${v} V，${pinName(c.pin)} 应为${lv(w)}，实测${lv(g)}`]; }
      return [true, c.steps.map(([v, w]) => `${v} V→${lv(w)}`).join("，")];
    },
    say: (c) => `${pinName(c.adc)} 依次给 ${c.steps.map(([v]) => v + " V").join("、")}，${pinName(c.pin)} 依次为${c.steps.map(([, w]) => lv(w)).join("、")}`,
  },
};
export const describe = (c) => CHECKS[c.k].say(c);
export function runCheck(c, project, built) {
  try {
    const [ok, got] = CHECKS[c.k].run(c, createMachine(project, built));
    return { ok, got };
  } catch (e) { return { ok: false, got: e.message }; }
}
