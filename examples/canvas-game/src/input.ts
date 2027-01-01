// input.ts 把键盘事件变成“现在按着什么”。规则代码不需要知道是键盘还是手柄
import type { Input } from './world';
 
const KEYS: Record<string, keyof Input> = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'jump', ArrowUp: 'jump', KeyW: 'jump',
};
 
export function listen(onRestart: () => void): Input {
  const now: Input = { left: false, right: false, jump: false };
  const set = (down: boolean) => (e: KeyboardEvent) => {
    if (down && e.code === 'KeyR') onRestart();
    const k = KEYS[e.code];
    if (!k) return;
    e.preventDefault(); // 否则按空格会让页面滚动
    now[k] = down;
  };
  addEventListener('keydown', set(true));
  addEventListener('keyup', set(false));
  addEventListener('blur', () => { now.left = now.right = now.jump = false; }); // 切走窗口时收不到松开事件，角色会一直跑
  return now;
}
