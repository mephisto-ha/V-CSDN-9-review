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
