import { pinName } from "./avr";
export function renderBoard(host, parts) {
  const T = window.THREE,
    S = new T.Scene(),
    cam = new T.OrthographicCamera(-6, 6, 4, -4, 0.01, 110);
  const R = new T.WebGLRenderer({ antialias: true, alpha: true }),
    pi = Math.PI;
  R.setPixelRatio(Math.min(2, window.devicePixelRatio));
  R.outputEncoding = T.sRGBEncoding;
  R.domElement.setAttribute("aria-label", "Arduino Uno 接线模型");
  host.append(R.domElement);
  const vec = (...p) => new T.Vector3(...p);
  function mesh(g, c, x, y, z, metal = 0.12) {
    const m = new T.Mesh(
      g,
      new T.MeshStandardMaterial({
        color: c,
        metalness: metal,
        roughness: 0.55,
      }),
    );
    m.position.set(x, y, z);
    S.add(m);
    return m;
  }
  const box = (x, y, z, w, h, d, c, m) =>
    mesh(new T.BoxGeometry(w, h, d), c, x, y, z, m);
  const cyl = (x, y, z, r, h, c, m) =>
    mesh(new T.CylinderGeometry(r, r, h, 32), c, x, y, z, m);
  const ink = 0x182032,
    silver = 0xcad4de,
    pcb = 0x005766,
    gold = 0xebbf62;
  function print(x, y, z, str, w, h, color = "#ffffff") {
    const a = document.createElement("canvas");
    a.width = 512;
    a.height = Math.round((512 * h) / w);
    const ctx = a.getContext("2d");
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.font = "bold " + a.height * 0.87 + "px Arial";
    ctx.fillStyle = color;
    ctx.fillText(str, 256, a.height / 2, 504);
    const t = new T.CanvasTexture(a);
    t.encoding = T.sRGBEncoding;
    t.anisotropy = 4;
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }),
    );
    m.position.set(x, y, z);
    m.rotation.x = -pi / 2;
    S.add(m);
    return m;
  }
  const L = new T.DirectionalLight(0xffffff, 0.64);
  L.position.set(-5, 8, 3);
  S.add(L, new T.HemisphereLight(0xf6fbff, 0xb4bac8, 0.67));
  const grid = new T.GridHelper(38, 76, 0xc4cdd8, 0xd9dfe6);
  grid.position.y = -0.41;
  S.add(grid);
  box(-2.1, 0, 0, 6.2, 0.22, 4.45, pcb);
  for (let i = 0; i < 18; i++)
    box(
      -1.6,
      0.114,
      -1.27 + 0.14 * i,
      4 + 0.25 * Math.sin(i),
      0.01,
      0.022,
      0x20949c,
    );
  for (let x of [-4.87, 0.7])
    for (let z of [-1.91, 1.91]) {
      cyl(x, 0.14, z, 0.145, 0.07, silver);
      cyl(x, 0.18, z, 0.09, 0.05, ink);
    }
  box(-4.99, 0.52, -0.94, 1.44, 0.8, 1.03, silver, 0.45);
  box(-5.72, 0.55, -0.94, 0.024, 0.58, 0.79, ink);
  box(-5.05, 0.52, 1.27, 1.21, 0.8, 0.78, ink);
  cyl(-4.4, 0.29, 0.12, 0.23, 0.35, silver);
  cyl(-3.73, 0.31, 1.13, 0.24, 0.39, silver);
  box(-1.17, 0.32, 0.73, 3.28, 0.34, 0.74, ink);
  for (let k = 0; k < 14; k++)
    for (let j of [-1, 1])
      box(
        -2.65 + 0.224 * k,
        0.2,
        0.73 + j * 0.42,
        0.098,
        0.19,
        0.19,
        silver,
        0.5,
      );
  print(-1.17, 0.51, 0.72, "ATmega328P", 1.68, 0.22, "#e5ebf1");
  print(-2.55, 0.14, -0.63, "UNO", 1.64, 0.56);
  print(-0.91, 0.14, -0.6, "16 MHz", 0.94, 0.19);
  box(-3.95, 0.25, -0.65, 0.64, 0.28, 0.5, ink);
  for (let i = 0; i < 6; i++) {
    box(-3.4 + i * 0.39, 0.16, 0.05, 0.22, 0.1, 0.12, 0xdddbb0);
  }
  function socket(n) {
    const x = n < 14 ? 0.29 * n - 3.58 : 0.32 * (n - 14) - 1.36,
      z = n < 14 ? -1.92 : 1.91;
    box(x, 0.29, z, 0.28, 0.37, 0.33, ink);
    box(x, 0.48, z, 0.107, 0.015, 0.12, gold);
    print(x, 0.15, z * 0.808, pinName(n).slice(1), 0.228, 0.147);
    return [x, 0.49, z];
  }
  const sockets = Array.from({ length: 20 }, (_, i) => socket(i));
  for (let i = 0; i < 8; i++) {
    const x = -3.96 + 0.29 * i;
    box(x, 0.29, 1.9, 0.28, 0.37, 0.34, ink);
    box(x, 0.48, 1.9, 0.1, 0.025, 0.12, gold);
  }
  print(-2.72, 0.14, 1.51, "POWER", 1, 0.16);
  print(-0.46, 0.14, 1.32, "ANALOG IN", 1.12, 0.15);
  const handles = [],
    colors = [0x1859ba, 0xe47410, 0x8448b6, 0x008577, 0xc43c3e, 0x9c6124];
  parts.forEach(([type, n], i) => {
    const x = parts.length <= 3 ? 3.47 : 2.5 + (i % 2) * 2.27,
      z =
        parts.length <= 3
          ? (i - (parts.length - 1) / 2) * 2.22
          : (Math.floor(i / 2) - 1) * 2.25;
    box(x, -0.1, z, 1.75, 0.2, 1.76, 0x205aa1);
    const [a, b, c] = sockets[n],
      h = 1 + i * 0.13;
    const curve = new T.CatmullRomCurve3(
      [
        vec(a, b, c),
        vec(a, h, c),
        vec(1.43, h, c),
        vec(x - 0.73, 0.91, z),
        vec(x - 0.73, 0.12, z),
      ],
      false,
      "catmullrom",
      0.29,
    );
    mesh(new T.TubeGeometry(curve, 60, 0.038, 8, false), colors[i], 0, 0, 0);
    box(x - 0.73, 0.09, z, 0.17, 0.21, 0.26, gold);
    print(x, 0.044, z + 0.643, pinName(n), 0.53, 0.22);
    if (type === "LED") {
      cyl(x, 0.09, z, 0.37, 0.17, silver);
      const bulb = cyl(x, 0.35, z, 0.31, 0.48, 0xaf3025),
        cap = mesh(new T.SphereGeometry(0.309, 32, 20), 0xaf3025, x, 0.58, z),
        glow = new T.PointLight(0xff5c33, 0, 2.4);
      glow.position.set(x, 0.97, z);
      S.add(glow);
      handles.push((st) => {
        const on = st.pins[i];
        for (const a of [bulb, cap]) {
          a.material.color.setHex(on ? 0xff4213 : 0x832b2b);
          a.material.emissive.setHex(on ? 0xff683b : 0);
        }
        glow.intensity = on ? 2.8 : 0;
      });
    } else if (type === "电位器") {
      cyl(x, 0.27, z, 0.55, 0.45, silver, 0.4);
      cyl(x, 0.62, z, 0.49, 0.4, ink);
      for (let j = 0; j < 11; j++) {
        let u = (j - 5) * 0.46;
        cyl(
          x + 0.686 * Math.sin(u),
          0.033,
          z - 0.686 * Math.cos(u),
          0.031,
          0.03,
          silver,
        );
      }
      const tick = box(x, 0.84, z, 0.055, 0.026, 0.26, 0xf6f6f6);
      handles.push((st, v) => {
        let u = ((v[n] ?? 65) - 50) * 0.046;
        tick.rotation.y = -u;
        tick.position.x = x + 0.287 * Math.sin(u);
        tick.position.z = z - 0.287 * Math.cos(u);
      });
    } else {
      box(x, 0.17, z, 1, 0.31, 1, ink);
      box(x, 0.36, z, 0.89, 0.08, 0.89, silver);
      const btn = cyl(x, 0.51, z, 0.31, 0.39, 0xed4334);
      handles.push((st, v) => (btn.position.y = v[n] ? 0.33 : 0.56));
    }
  });
  let yaw = -0.17,
    el = 1.01,
    zoom = 1,
    mouse = null;
  const draw = () => {
    cam.position.set(
      14 * Math.cos(el) * Math.sin(yaw),
      14 * Math.sin(el),
      14 * Math.cos(el) * Math.cos(yaw),
    );
    cam.lookAt(0, 0.2, 0);
    cam.zoom = zoom;
    cam.updateProjectionMatrix();
    R.render(S, cam);
  };
  const resize = () => {
    let w = Math.max(1, host.clientWidth),
      h = Math.max(host.clientHeight, 1),
      f = Math.max(6.37, (3.35 * w) / h);
    cam.left = -f;
    cam.right = f;
    cam.top = (f * h) / w;
    cam.bottom = -cam.top;
    R.setSize(w, h);
    draw();
  };
  const obs = new ResizeObserver(resize);
  obs.observe(host);
  resize();
  let elmt = R.domElement;
  elmt.onpointerdown = (e) => {
    elmt.setPointerCapture(e.pointerId);
    mouse = [e.clientX, e.clientY];
  };
  elmt.onpointermove = (e) => {
    if (!mouse) return;
    yaw -= (e.clientX - mouse[0]) * 0.009;
    el = Math.min(1.56, Math.max(0.16, el + (e.clientY - mouse[1]) * 0.009));
    mouse = [e.clientX, e.clientY];
    draw();
  };
  elmt.onlostpointercapture = () => (mouse = null);
  elmt.onwheel = (e) => {
    e.preventDefault();
    zoom = Math.max(0.57, Math.min(2.9, zoom * Math.exp(-0.001 * e.deltaY)));
    draw();
  };
  let prev = "";
  return {
    update(st, v) {
      let k = JSON.stringify([st.pins, v]);
      if (prev === k) return;
      prev = k;
      handles.forEach((f) => f(st, v));
      draw();
    },
    reset() {
      yaw = -0.17;
      el = 1.01;
      zoom = 1;
      draw();
    },
    dispose() {
      obs.disconnect();
      S.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      R.dispose();
      elmt.remove();
    },
  };
}
