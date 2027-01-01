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
