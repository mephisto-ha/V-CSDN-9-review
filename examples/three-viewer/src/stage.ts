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
