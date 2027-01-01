import { expect, test } from 'vitest';
import { parseLevel } from './level';
import { createStepper, STEP } from './loop';
import { createWorld, step, type Input } from './world';
 
const none: Input = { left: false, right: false, jump: false };
const flat = parseLevel(['..........', '.@.......o', '##########']);
const cliff = parseLevel(['..........', '.@........', '####......', '.........o']);
 
/** 走指定的时间，期间可以按时间改变输入。 */
function play(level: typeof flat, seconds: number, input: (t: number) => Partial<Input>) {
  const w = createWorld(level);
  let minY = Infinity;
  for (let t = 0; t < seconds; t += STEP) { step(w, level, { ...none, ...input(t) }, STEP); minY = Math.min(minY, w.player.y); }
  return { w, minY };
}
 
test('会落到地面上停住', () => {
  const { w } = play(flat, 1, () => ({}));
  expect(w.player.grounded).toBe(true);
  expect(w.player.y + w.player.h).toBe(80);
});
test('按得久跳得高', () => {
  const long = play(flat, 1.5, (t) => ({ jump: t > 0.5 })), short = play(flat, 1.5, (t) => ({ jump: t > 0.5 && t < 0.55 }));
  expect(short.minY).toBeGreaterThan(long.minY + 20);
});
test('按住不放只跳一次', () => expect(play(flat, 3, () => ({ jump: true })).w.player.grounded).toBe(true));
test('落地前提前按跳也有效', () => {
  const w = createWorld(flat);
  w.player.y -= 30; // 从空中落下
  let jumped = false;
  for (let t = 0; t < 0.6; t += STEP) {
    step(w, flat, { ...none, jump: 80 - (w.player.y + w.player.h) < 12 }, STEP);
    jumped ||= w.player.vy < -300;
  }
  expect(jumped).toBe(true);
});
test('刚走出边缘仍然能跳，晚了就不行', () => {
  const run = (delay: number) => {
    const w = createWorld(cliff);
    let air = 0;
    for (let t = 0; t < 2; t += STEP) {
      air = w.player.x < 160 ? 0 : air + STEP; // 160 是平台的右边缘
      step(w, cliff, { ...none, right: true, jump: air > delay }, STEP);
      if (w.player.vy < -300) return true;
    }
    return false;
  };
  expect([run(0.05), run(0.2)]).toEqual([true, false]);
});
test('吃完金币过关，掉下去失败', () => {
  expect(play(flat, 4, () => ({ right: true })).w.state).toBe('won');
  expect(play(cliff, 4, (t) => ({ right: t < 1 })).w.state).toBe('lost');
});
test('不管屏幕多快，一秒走的步数都一样', () => {
  for (const hz of [30, 60, 144]) {
    let n = 0;
    const go = createStepper(() => n++);
    for (let i = 0; i < hz; i++) go(1 / hz);
    expect(Math.abs(n - 120)).toBeLessThanOrEqual(1);
  }
  expect(createStepper(() => {})(300)).toBe(12); // 离开五分钟再回来，不会一口气补三万步
});
