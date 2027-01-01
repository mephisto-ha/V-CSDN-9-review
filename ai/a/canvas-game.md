# Canvas 平台跳跃

- 课号：js.32、game.20
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-js.32
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

规则、输入、画面、循环四个部分互不混写。包含固定步长、土狼时间、输入缓冲，规则可以脱离浏览器测试。

## 一、怎么运行

```bash
npm install
npm run dev
npm test
npm run build
```

验证情况：7 项测试和构建通过，并在浏览器中试玩过。

## 二、项目架构

```
input ──> step(世界, 输入, 时间) ──> 世界的新状态 ──> draw
            ▲                                         │
            └──────────── loop 不断重复 ──────────────┘
```

Godot、Unity 这些引擎内部也是这个循环，只是把每一部分做得更强。先弄懂它，再学引擎会快很多。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `src/main.ts` | 把四个部分接起来 |
| `src/world.ts` | 全部规则，不碰键盘和画布 |
| `src/loop.ts` | 固定步长的循环 |
| `src/input.ts` | 键盘变成“现在按着什么” |
| `src/draw.ts` | 只负责画 |
| `src/level.ts` | 用字符画描述关卡 |
| `src/world.test.ts` | 手感和胜负的测试 |
| `index.html` | 页面外壳 |
| `package.json` | 依赖和命令 |
| `tsconfig.json` | 类型检查配置 |

## 四、为什么这样分

- `step` 只看输入和时间，所以“跳得高不高”“能不能过关”都能写成测试

- 固定步长保证在 60 赫兹和 144 赫兹的屏幕上速度相同

- 关卡是一段文字，策划或 AI 不懂代码也能改

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| 高刷新率屏幕上游戏变快 | 按帧移动，没有乘时间 | 是不是每帧固定加一个数 |
| 切换标签页回来角色穿墙 | 一次经过的时间太长 | 单次时间有没有封顶 |
| 松开按键角色还在跑 | 窗口失去焦点，收不到松开事件 | 有没有监听 blur |
| 撞墙时被弹到奇怪的地方 | 横向和纵向一起检查碰撞 | 要分开移动、分开检查 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 加入会左右巡逻的敌人，从上面踩到它得分，从旁边碰到失败

2. 加第二关，让 AI 按字符画的格式生成，你来试玩和修改

3. 加上触屏按钮，要求 world.ts 不改

## 七、交给 AI 的提示词

```
我想加会巡逻的敌人。先说明 World 类型要加什么字段、step 里在哪一步处理，并写出三条测试。确认后再实现，不要改 loop.ts 和 input.ts。
```

## src/main.ts

把四个部分接起来

````
// main.ts 组装：规则、输入、画面、循环各在一个文件，这里只负责接起来
import { draw } from './draw';
import { listen } from './input';
import { LEVEL_1, parseLevel } from './level';
import { startLoop } from './loop';
import { createWorld, step } from './world';

const ctx = document.querySelector<HTMLCanvasElement>('#game')!.getContext('2d')!;
const level = parseLevel(LEVEL_1);
let world = createWorld(level);
const input = listen(() => { world = createWorld(level); });
startLoop((dt) => step(world, level, input, dt), () => draw(ctx, world, level));
````

## src/world.ts

全部规则，不碰键盘和画布

````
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
````

## src/loop.ts

固定步长的循环

````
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
````

## src/input.ts

键盘变成“现在按着什么”

````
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
````

## src/draw.ts

只负责画

````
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
````

## src/level.ts

用字符画描述关卡

````
// level.ts 关卡用字符画表示。改关卡不用懂代码，也方便让 AI 生成
export const TILE = 40;
export type Rect = { x: number; y: number; w: number; h: number };

export const LEVEL_1 = [
  '................',
  '................',
  '..........o.....',
  '.........###....',
  '...o............',
  '..###......o....',
  '..........###...',
  '.@....o.........',
  '################',
];

/** # 是地面，o 是金币，@ 是出生点，其他字符都是空。 */
export function parseLevel(rows: string[]) {
  const solids: Rect[] = [], coins: Rect[] = [];
  let spawn = { x: 0, y: 0 };
  rows.forEach((row, r) =>
    [...row].forEach((c, k) => {
      const x = k * TILE, y = r * TILE;
      if (c === '#') solids.push({ x, y, w: TILE, h: TILE });
      if (c === 'o') coins.push({ x: x + 12, y: y + 12, w: 16, h: 16 });
      if (c === '@') spawn = { x: x + 8, y: y + 8 };
    }),
  );
  return { solids, coins, spawn, width: (rows[0]?.length ?? 0) * TILE, height: rows.length * TILE };
}
export type Level = ReturnType<typeof parseLevel>;
````

## src/world.test.ts

手感和胜负的测试

````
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
````

## index.html

页面外壳

````
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>方块跳跳</title>
    <style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#1d2330;color:#fff;font-family:sans-serif}canvas{max-width:100%}</style>
  </head>
  <body>
    <main>
      <canvas id="game" width="640" height="360" aria-label="平台跳跃游戏"></canvas>
      <p>左右方向键移动，空格跳跃，R 重来。吃完全部金币过关。</p>
    </main>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
````

## package.json

依赖和命令

````
{
  "name": "canvas-game",
  "private": true,
  "type": "module",
  "scripts": { "dev": "vite", "build": "tsc && vite build", "test": "vitest run" },
  "devDependencies": { "@types/node": "^26.0.0", "typescript": "5.9.3", "vite": "8.4.2", "vitest": "5.1.2" }
}
````

## tsconfig.json

类型检查配置

````
{
  "compilerOptions": {
    "target": "ES2022", "lib": ["ES2022", "DOM"], "module": "ESNext", "moduleResolution": "bundler",
    "strict": true, "noUncheckedIndexedAccess": true, "noEmit": true, "skipLibCheck": true
  },
  "include": ["src"]
}
````
