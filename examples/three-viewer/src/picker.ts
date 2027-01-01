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
