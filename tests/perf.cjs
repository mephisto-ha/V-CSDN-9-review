// 性能对比：node tests/perf.cjs <目录> [标签]。模拟 10 Mbps、40 ms 往返的网络，结果取三次的中位数。
const { chromium } = require(process.env.PLAYWRIGHT || "playwright"), serve = require("./serve.cjs"), path = require("node:path");
const dir = path.resolve(process.argv[2] || "."), med = (a) => a.sort((x, y) => x - y)[a.length >> 1];
(async () => {
  const s = await serve(dir, 8633), b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] }), U = "http://localhost:8633/V-CSDN/", runs = [];
  for (let i = 0; i < +(process.env.N || 3); i++) for (const [name, vp, mob, cpu] of [["桌面", { width: 1366, height: 860 }, false, 1], ["手机（CPU 慢 4 倍）", { width: 390, height: 844 }, true, 4]]) {
    const c = await b.newContext({ viewport: vp, isMobile: mob, hasTouch: mob }), p = await c.newPage(), cdp = await c.newCDPSession(p); await cdp.send("Network.enable"); await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 40, downloadThroughput: 10e6 / 8, uploadThroughput: 5e6 / 8 }); await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
    let bytes = 0; cdp.on("Network.loadingFinished", (e) => (bytes += e.encodedDataLength)); const hero = () => p.waitForFunction(() => document.querySelector("canvas.dust") && document.querySelector(".l-t h1"), null, { timeout: 120000 });
    let t = Date.now(); await p.goto(U, { waitUntil: "commit", timeout: 120000 }); await p.waitForSelector("header.top", { timeout: 120000 }); const shell = Date.now() - t; await hero(); const home = Date.now() - t, first = bytes; await p.waitForTimeout(2500); const settled = bytes;
    t = Date.now(); await p.evaluate(() => { location.hash = "l-eng.18"; }); await p.waitForSelector(".e8-tabs", { timeout: 60000 }); const lesson = Date.now() - t; await p.evaluate(() => { location.hash = "l-rust.5"; }); t = Date.now(); await p.waitForSelector(".post h1", { timeout: 60000 }); const plain = Date.now() - t;
    bytes = 0; t = Date.now(); await p.goto("about:blank"); t = Date.now(); await p.goto(U, { waitUntil: "commit", timeout: 120000 }); await p.waitForSelector("header.top", { timeout: 120000 }); const again = Date.now() - t; runs.push({ name, shell, home, first, settled, lesson, plain, again, warm: bytes }); await c.close();
  }
  for (const n of [...new Set(runs.map((r) => r.name))]) { const r = runs.filter((x) => x.name === n), m = (k) => med(r.map((x) => x[k])); console.log(JSON.stringify({ 版本: process.argv[3] || path.basename(dir), 设备: n, 导航可用ms: m("shell"), 首页可见ms: m("home"), 首页可见时已下载MB: +(m("first") / 1e6).toFixed(2), 首页稳定后MB: +(m("settled") / 1e6).toFixed(2), 进入项目课ms: m("lesson"), 进入普通课ms: m("plain"), 二次打开ms: m("again"), 二次下载MB: +(m("warm") / 1e6).toFixed(2) })); }
  await b.close(); s.close();
})();
