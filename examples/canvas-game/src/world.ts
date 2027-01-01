// world.ts 游戏规则。不碰画布和键盘：给它输入和时间，它就往前走一步，所以没有浏览器也能测试
import type { Level, Rect } from './level';
 
export type Input = { left: boolean; right: boolean; jump: boolean };
export type World = {
  player: Rect & { vx: number; vy: number; grounded: boolean };
  coins: Rect[]; score: number; state: 'playing' | 'won' | 'lost';
  coyote: number; buffer: number; jumpHeld: boolean;
};
 
/** 手感全部由这几个数决定，单位是像素和秒。 */
export const FEEL = { speed: 220, accel: 1800, gravity: 1500, jump: 560, cut: 0.45, coyote: 0.1, buffer: 0.12, maxFall: 900 };
 
export function createWorld(level: Level): World {
  return {
    player: { ...level.spawn, w: 24, h: 32, vx: 0, vy: 0, grounded: false },
    coins: [...level.coins], score: 0, state: 'playing', coyote: 0, buffer: 0, jumpHeld: false,
  };
}
 
export const overlap = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const toward = (v: number, goal: number, step: number) => (v < goal ? Math.min(v + step, goal) : Math.max(v - step, goal));
 
/** 向前推进一步。dt 是固定的小时间段，见 loop.ts。 */
export function step(w: World, level: Level, input: Input, dt: number): void {
  if (w.state !== 'playing') return;
  const p = w.player;
 
  // 土狼时间：刚离开平台一小会儿仍然能跳。输入缓冲：落地前提前按跳也算数
  w.coyote = p.grounded ? FEEL.coyote : w.coyote - dt;
  w.buffer = input.jump && !w.jumpHeld ? FEEL.buffer : w.buffer - dt;
  if (w.buffer > 0 && w.coyote > 0) {
    p.vy = -FEEL.jump;
    w.buffer = w.coyote = 0;
  }
  if (w.jumpHeld && !input.jump && p.vy < 0) p.vy *= FEEL.cut; // 早松手，跳得低
  w.jumpHeld = input.jump;
 
  p.vx = toward(p.vx, (Number(input.right) - Number(input.left)) * FEEL.speed, FEEL.accel * dt);
  p.vy = Math.min(p.vy + FEEL.gravity * dt, FEEL.maxFall);
 
  // 横向和纵向分开移动、分开检查，才知道撞到的是墙还是地面
  p.x += p.vx * dt;
  for (const s of level.solids) if (overlap(p, s)) { p.x = p.vx > 0 ? s.x - p.w : s.x + s.w; p.vx = 0; }
  p.x = Math.max(0, Math.min(p.x, level.width - p.w));
  p.y += p.vy * dt;
  p.grounded = false;
  for (const s of level.solids)
    if (overlap(p, s)) {
      if (p.vy > 0) { p.y = s.y - p.h; p.grounded = true; } else p.y = s.y + s.h;
      p.vy = 0;
    }
 
  const left = w.coins.filter((c) => !overlap(p, c));
  w.score += w.coins.length - left.length;
  w.coins = left;
  if (!left.length) w.state = 'won';
  else if (p.y > level.height + 200) w.state = 'lost';
}
