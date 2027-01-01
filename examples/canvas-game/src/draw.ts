// draw.ts 只负责画，不改任何游戏数据
import type { Level } from './level';
import type { World } from './world';
 
export function draw(ctx: CanvasRenderingContext2D, w: World, level: Level) {
  ctx.fillStyle = '#9fc7e8';
  ctx.fillRect(0, 0, level.width, level.height);
  ctx.fillStyle = '#4b6043';
  for (const s of level.solids) ctx.fillRect(s.x, s.y, s.w, s.h);
  ctx.fillStyle = '#f2b632';
  for (const c of w.coins) { ctx.beginPath(); ctx.arc(c.x + 8, c.y + 8, 8, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#c8442e';
  ctx.fillRect(Math.round(w.player.x), Math.round(w.player.y), w.player.w, w.player.h);
  ctx.fillStyle = '#1d2330';
  ctx.font = '18px sans-serif';
  const text = { won: '过关了，按 R 再来一次', lost: '掉下去了，按 R 重来', playing: `金币 ${w.score}` }[w.state];
  ctx.fillText(text, 14, 28);
}
