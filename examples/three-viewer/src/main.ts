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
