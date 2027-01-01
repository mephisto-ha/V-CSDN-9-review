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
