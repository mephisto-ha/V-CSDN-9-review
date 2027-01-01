# Three.js 台灯模型

- 课号：ts.22
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-ts.22
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

舞台、模型、交互、界面各一个模块，按需渲染，离开时释放显存，并给键盘用户准备了同样的操作。

## 一、怎么运行

```bash
npm install
npm run dev
npm test
npm run build
```

验证情况：3 项测试和构建通过，并在浏览器中点选、拆开过。

## 二、项目架构

```
main.ts ──> Stage（通用，和内容无关）
       ├──> lamp（这个项目特有的内容）
       ├──> picker（鼠标到零件编号）
       └──> 普通 HTML 按钮（键盘和读屏软件也能用）
```

规则只有一条：**谁改了画面，谁就调用 `stage.render()`**。没人调用就不重画，静止时不耗电。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `src/main.ts` | 组装舞台、模型和界面 |
| `src/stage.ts` | 渲染器、相机、灯光、尺寸、释放 |
| `src/lamp.ts` | 模型数据和拆开的计算 |
| `src/picker.ts` | 点击选中零件 |
| `src/viewer.test.ts` | 位置计算、坐标换算、释放 |
| `index.html` | 画布和旁边的普通按钮 |
| `package.json` | 依赖和命令 |
| `tsconfig.json` | 类型检查配置 |

## 四、为什么这样分

- `Stage` 不知道台灯的存在，下一个项目可以直接复用

- 拆开的位置每次都从原位算起，来回拖动不会累积误差

- 位置和坐标的计算不需要显卡，所以能写成普通测试

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| 画面全黑 | 没有灯光，或相机在物体里面 | 临时加 AxesHelper 看位置 |
| 画面被拉伸 | 改了宽高比没有更新投影矩阵 | 有没有调用 updateProjectionMatrix |
| 什么都看不见也不报错 | 容器高度是 0 | 给容器设置高度 |
| 切换页面后越来越卡 | 显存没有释放 | 有没有调用 dispose |
| 点不中物体 | 坐标换算错误或画布不在页面左上角 | 有没有减去画布的 left 和 top |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 把台灯换成从 glTF 文件加载的模型，零件按名字对应

2. 拆开时加上过渡动画，并尊重系统的减少动态效果设置

3. 零件加到五百个，用 InstancedMesh 优化

## 七、交给 AI 的提示词

```
我要把模型换成 glTF 文件。先告诉我哪些文件要改、哪些不用改，加载失败时界面显示什么，旧资源怎么释放。确认后再写。
```

## src/main.ts

组装舞台、模型和界面

````
// main.ts 组装舞台、模型和界面
import * as THREE from 'three';
import { buildLamp, explode } from './lamp';
import { onPick } from './picker';
import { Stage } from './stage';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const stage = new Stage($('stage'));
const { group, parts } = buildLamp();
stage.scene.add(group);

const outline = new THREE.BoxHelper(group, '#1a66d6'); // 选中框
outline.visible = false;
stage.scene.add(outline);

const buttons = parts.map((p) => {
  const b = document.createElement('button');
  b.textContent = p.name;
  b.onclick = () => select(p.id);
  $('parts').append(b, ' ');
  return b;
});

let current = '';
function select(id: string) {
  current = id;
  const i = parts.findIndex((p) => p.id === id), part = parts[i];
  if (!part) return;
  $('info').textContent = `${part.name}：${part.info}`;
  buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  outline.setFromObject(part.object);
  outline.visible = true;
  stage.render(); // 改了画面就要主动要求重画
}

$<HTMLInputElement>('open').oninput = (e) => {
  explode(parts, Number((e.target as HTMLInputElement).value));
  if (current) outline.update();
  stage.render();
};
const stopPicking = onPick(stage.canvas, stage.camera, parts.map((p) => p.object), select);

// 开发时修改代码会热更新，先清理旧的，否则画布越叠越多
import.meta.hot?.dispose(() => { stopPicking(); stage.dispose(); $('parts').replaceChildren(); });
````

## src/stage.ts

渲染器、相机、灯光、尺寸、释放

````
// stage.ts 舞台：渲染器、相机、灯光、尺寸变化。和展示什么内容无关，换个项目可以直接拿走
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class Stage {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly controls: OrbitControls;
  private readonly watcher: ResizeObserver;
  private frame = 0;

  constructor(private readonly host: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // 三倍屏按两倍画，肉眼几乎看不出，但省一半以上
    this.canvas = this.renderer.domElement;
    host.append(this.canvas);
    this.scene.background = new THREE.Color('#eef1f5');
    this.camera.position.set(4.5, 4.4, 8.5);
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.target.set(0, 2.3, 0);
    this.controls.addEventListener('change', this.render);
    const sun = new THREE.DirectionalLight('#ffffff', 2.5);
    sun.position.set(3, 6, 4);
    this.scene.add(sun, new THREE.HemisphereLight('#ffffff', '#9aa5b1', 1.6));
    this.watcher = new ResizeObserver(this.resize);
    this.watcher.observe(host);
    this.controls.update();
  }

  /** 请求重画。一帧里调用多少次都只画一次；没人调用就不画，静止时不耗电。 */
  render = () => {
    this.frame ||= requestAnimationFrame(() => {
      this.frame = 0;
      this.renderer.render(this.scene, this.camera);
    });
  };

  private resize = () => {
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!w || !h) return; // 被隐藏时尺寸是 0，此时计算宽高比会得到无穷大
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix(); // 改了相机参数必须调用，否则画面会被拉伸
    this.render();
  };

  dispose() {
    cancelAnimationFrame(this.frame);
    this.watcher.disconnect();
    this.controls.dispose();
    disposeAll(this.scene);
    this.renderer.dispose();
    this.canvas.remove();
  }
}

/** Three.js 不会自动释放显存。几何体、材质、贴图都要手动清理，否则切换页面会越来越卡。 */
export function disposeAll(root: THREE.Object3D) {
  root.traverse((o) => {
    const m = o as Partial<THREE.Mesh>;
    m.geometry?.dispose();
    for (const mat of [m.material ?? []].flat()) {
      for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
      mat.dispose();
    }
  });
}
````

## src/lamp.ts

模型数据和拆开的计算

````
// lamp.ts 台灯模型。数据和造型写在一起，加零件只需要往列表里加一项
import * as THREE from 'three';

export type Part = { id: string; name: string; info: string; home: THREE.Vector3; lift: number; object: THREE.Object3D };

const metal = () => new THREE.MeshStandardMaterial({ color: '#3f4a5a', metalness: 0.6, roughness: 0.4 });

/** lift 是拆开时向上移动多少。越靠上的零件移得越远，才不会互相穿过。 */
const SPEC: [id: string, name: string, info: string, y: number, lift: number, make: () => THREE.Mesh][] = [
  ['base', '底座', '降低重心，防止倾倒', 0.1, 0, () => new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1, 0.2, 48), metal())],
  ['pole', '支架', '决定灯的高度，电线从里面穿过', 1.2, 0.5, () => new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2, 24), metal())],
  ['bulb', '灯泡', '发光的部分，也是最热的地方', 2.4, 1.2, () => new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 16), new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffcf5c', emissiveIntensity: 0.8 }))],
  ['shade', '灯罩', '挡住直射眼睛的光，把光引向桌面', 2.5, 2.2, () => new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.85, 0.8, 48, 1, true), new THREE.MeshStandardMaterial({ color: '#d8573c', side: THREE.DoubleSide }))],
];

export function buildLamp() {
  const group = new THREE.Group();
  const parts: Part[] = SPEC.map(([id, name, info, y, lift, make]) => {
    const object = make();
    object.name = id;
    object.position.y = y;
    group.add(object);
    return { id, name, info, home: object.position.clone(), lift, object };
  });
  return { group, parts };
}

/** 按拆开程度摆放零件。每次都从原位算起，而不是在当前位置上累加，来回拖动才不会越走越远。 */
export function explode(parts: Part[], amount: number) {
  for (const p of parts) p.object.position.set(p.home.x, p.home.y + p.lift * amount, p.home.z);
}
````

## src/picker.ts

点击选中零件

````
// picker.ts 点选：从相机穿过鼠标位置射出一条线，看先碰到哪个物体
import * as THREE from 'three';

/** 把屏幕坐标换算成 -1 到 1。注意纵向是反的：屏幕向下为正，三维空间向上为正。 */
export function toNdc(x: number, y: number, r: { left: number; top: number; width: number; height: number }) {
  return new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
}

export function onPick(canvas: HTMLCanvasElement, camera: THREE.Camera, targets: THREE.Object3D[], pick: (id: string) => void) {
  const ray = new THREE.Raycaster();
  let start: [number, number] = [0, 0];
  const down = (e: PointerEvent) => { start = [e.clientX, e.clientY]; };
  const up = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 5) return; // 移动超过 5 像素是在旋转，不是点击
    ray.setFromCamera(toNdc(e.clientX, e.clientY, canvas.getBoundingClientRect()), camera);
    const hit = ray.intersectObjects(targets, true)[0];
    if (hit) pick(hit.object.name);
  };
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointerup', up);
  return () => { canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointerup', up); };
}
````

## src/viewer.test.ts

位置计算、坐标换算、释放

````
import * as THREE from 'three';
import { expect, test, vi } from 'vitest';
import { buildLamp, explode } from './lamp';
import { toNdc } from './picker';
import { disposeAll } from './stage';

test('拆开后零件不重叠，合上回到原位', () => {
  const { parts } = buildLamp();
  explode(parts, 1);
  const boxes = parts.map((p) => { p.object.updateMatrixWorld(); return new THREE.Box3().setFromObject(p.object); });
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => expect(a.intersectsBox(b)).toBe(false)));
  explode(parts, 0.3);
  explode(parts, 0);
  parts.forEach((p) => expect(p.object.position.equals(p.home)).toBe(true));
});
test('屏幕坐标换算', () => {
  const r = { left: 100, top: 50, width: 200, height: 100 };
  expect(toNdc(100, 50, r).toArray()).toEqual([-1, 1]);
  expect(toNdc(300, 150, r).toArray()).toEqual([1, -1]);
});
test('释放几何体、材质和贴图', () => {
  const map = new THREE.Texture(), mat = new THREE.MeshBasicMaterial({ map }), geo = new THREE.BoxGeometry();
  const spies = [map, mat, geo].map((x) => vi.spyOn(x, 'dispose'));
  disposeAll(new THREE.Group().add(new THREE.Mesh(geo, mat)));
  spies.forEach((s) => expect(s).toHaveBeenCalledOnce());
});
````

## index.html

画布和旁边的普通按钮

````
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>台灯拆解</title>
    <style>body{margin:0;font-family:sans-serif}#stage{height:70vh}#panel{padding:16px}button[aria-pressed=true]{background:#1a66d6;color:#fff}</style>
  </head>
  <body>
    <div id="stage"></div>
    <!-- 画布里的内容键盘和读屏软件都用不了，所以旁边放一组普通按钮做同样的事 -->
    <div id="panel">
      <label>拆开程度 <input id="open" type="range" min="0" max="1" step="0.01" value="0" /></label>
      <div id="parts" role="group" aria-label="零件"></div>
      <p id="info" aria-live="polite">点零件或按钮，看它的作用。</p>
    </div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
````

## package.json

依赖和命令

````
{
  "name": "three-viewer",
  "private": true,
  "type": "module",
  "scripts": { "dev": "vite", "build": "tsc && vite build", "test": "vitest run" },
  "dependencies": { "three": "0.187.0" },
  "devDependencies": { "@types/node": "^26.0.0", "@types/three": "0.187.0", "typescript": "5.9.3", "vite": "8.4.2", "vitest": "5.1.2" }
}
````

## tsconfig.json

类型检查配置

````
{
  "compilerOptions": {
    "target": "ES2022", "lib": ["ES2022", "DOM"], "module": "ESNext", "moduleResolution": "bundler",
    "strict": true, "noUncheckedIndexedAccess": true, "noEmit": true, "skipLibCheck": true, "types": ["vite/client"]
  },
  "include": ["src"]
}
````
