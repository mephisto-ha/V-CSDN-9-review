// loop.ts 固定步长的游戏循环
// 屏幕有 60、120、144 赫兹等不同的刷新率。如果每次刷新就走一步，高刷新率的屏幕上游戏会变快。
// 做法是把经过的时间攒起来，每攒够 1/120 秒走一步，画面能画多快就画多快。
export const STEP = 1 / 120;
 
export function createStepper(update: (dt: number) => void) {
  let rest = 0;
  return (elapsed: number) => {
    rest += Math.min(elapsed, 0.1); // 切到别的标签页再回来，可能一次过去几分钟，必须封顶
    let n = 0;
    while (rest >= STEP - 1e-9) { update(STEP); rest -= STEP; n++; } // 减去极小的数，抵消浮点误差
    return n;
  };
}
 
export function startLoop(update: (dt: number) => void, draw: () => void) {
  const advance = createStepper(update);
  let last = performance.now(), id = 0;
  const frame = (now: number) => {
    advance((now - last) / 1000);
    last = now;
    draw();
    id = requestAnimationFrame(frame);
  };
  id = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(id);
}
