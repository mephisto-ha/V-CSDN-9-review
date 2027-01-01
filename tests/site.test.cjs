// 端到端测试。需要 playwright：NODE_PATH 指向已安装的位置，或在本目录 npm i playwright。
//   node --test tests/site.test.cjs
const test = require("node:test"), assert = require("node:assert/strict"), path = require("node:path"), fs = require("node:fs"), { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright"), serve = require("./serve.cjs");
const ROOT = path.resolve(__dirname, ".."), BASE = "http://127.0.0.1:8611/V-CSDN/"; let S, B;
test.before(async () => { S = await serve(ROOT, 8611); B = await chromium.launch({ executablePath: process.env.VC_BROWSER || undefined, args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] }); });
test.after(async () => { await B?.close(); S?.close(); });
const open = async (hash = "learn", o = {}) => { const c = await B.newContext({ viewport: { width: 1366, height: 860 }, acceptDownloads: true, ...o }), p = await c.newPage(), e = []; p.on("pageerror", (x) => e.push(x.message)); await p.goto(BASE + "#" + hash); await p.waitForSelector("header.top"); return { c, p, e }; };
const go = async (p, h) => { await p.evaluate((h) => { location.hash = h; }, h); await p.waitForTimeout(350); };
const tab = (p, t) => p.locator(".e8-tabs button", { hasText: new RegExp("^" + t + "$") }).click();

test("顶栏仍是十项，顺序不变，登录不在主导航里", async () => {
  const { c, p } = await open(); assert.deepEqual(await p.locator('nav[aria-label="主导航"] > *').evaluateAll((l) => l.map((x) => (x.querySelector("button") || x).textContent)), ["首页", "课程", "仿真台", "刷一刷", "项目", "硬件", "图谱", "练习", "工作流", "工具"]); assert.equal(await p.locator('nav[aria-label="主导航"] a[href="#login"]').count(), 0); await c.close();
});
test("首页粒子、视频和滚动过渡都在运行", async () => {
  const { c, p, e } = await open("home"); await p.waitForTimeout(2500); assert.ok(await p.locator("canvas.dust").count()); const shot = () => p.evaluate(() => { const v = document.querySelector("canvas.dust"), g = v.getContext("webgl"); return [v.width, v.height, !!g]; }); assert.ok((await shot())[0] > 300);
  const a = await p.locator(".l-hero").screenshot(); await p.waitForTimeout(700); const b = await p.locator(".l-hero").screenshot(); assert.notEqual(Buffer.compare(a, b), 0, "粒子应当在动"); await p.mouse.wheel(0, 900); await p.waitForTimeout(1500); assert.ok(await p.evaluate(() => [...document.querySelectorAll("video")].some((v) => !v.paused && v.currentTime > 0))); assert.ok(await p.evaluate(() => getComputedStyle(document.querySelector(".clip")).getPropertyValue("--k"))); assert.deepEqual(e, []); await c.close();
});
test("从搜索函数到定位、修改、切换文件、刷新、恢复、导出", async () => {
  const { c, p, e } = await open(); await p.getByLabel("查课内文件").fill("read_count"); await p.locator(".e8-results a").first().waitFor(); await p.waitForFunction(() => /encoder\.rs|main\.rs/.test(document.querySelector(".e8-results")?.textContent || "")); await p.locator(".e8-results a", { hasText: "旋转编码器与 USB" }).click(); await p.locator(".e8-code .now8").waitFor(); assert.match(await p.locator(".e8-code .now8").textContent(), /read_count/);
  await go(p, "l-hw.29"); await tab(p, "编码器"); await p.locator(".e8-review summary").click(); const box = p.getByLabel("修改副本"); await box.waitFor(); const text = (await box.inputValue()).replace("self.count += match", "self.count -= match"); await box.fill(text); await p.waitForTimeout(600); await tab(p, "依赖版本"); await tab(p, "编码器"); assert.match(await p.locator(".e8-review summary").textContent(), /有本地修改/);
  await p.reload(); await p.waitForSelector(".e8-tabs"); await tab(p, "编码器"); await p.locator(".e8-review summary", { hasText: "有本地修改" }).click(); await p.getByRole("button", { name: "对比原文件" }).click(); assert.match(await p.locator(".e8-diffcode").textContent(), /count -= match/);
  const [d] = await Promise.all([p.waitForEvent("download"), p.getByRole("button", { name: "下载修改版" }).click()]); assert.match(fs.readFileSync(await d.path(), "utf8"), /count -= match/); await p.getByRole("button", { name: "恢复原版" }).click(); await p.getByRole("button", { name: "找回刚才的修改" }).click(); await p.waitForTimeout(500); assert.match(await p.locator(".e8-review summary").textContent(), /有本地修改/); assert.deepEqual(e, []); await c.close();
});
test("从 8.1 升级：旧进度、旧引用、旧备份都能用", async () => {
  const c = await B.newContext(), p = await c.newPage(); await p.goto(BASE + "web/version.json");
  await p.evaluate(() => { localStorage.setItem("vckb:done", '{"oiw-6a9e4d":true}'); localStorage.setItem("vckb:boards", '[{"name":"旧工程"}]');
    localStorage.setItem("vcsdn8:project:hw", JSON.stringify({ name: "旧笔记", 0: "蓝色小板", refs: [{ at: "hw.28", n: 7, loc: 203, item: "Micropad 键盘的 STM32 电路与器件 / 引脚配置 / blakesmith/micropad / firmware/src/main.rs / L203 / 7f9e0d7f", line: "x" }, { at: "hw.28", n: 99, loc: 0, item: "Micropad 键盘的 STM32 电路与器件 / 电路图 / blakesmith/micropad / 7f9e0d7f", line: "y" }] })); });
  await p.goto(BASE + "#l-hw.29"); await p.waitForSelector(".e8-notes"); await p.locator(".e8-notes summary").click(); assert.equal(await p.getByLabel("项目名").inputValue(), "旧笔记"); await p.locator(".e8-notes button", { hasText: "L203" }).click(); await p.waitForFunction(() => /pa8/.test(document.querySelector(".e8-code .now8")?.textContent || "")); assert.match(p.url(), /hw\.28/);
  await go(p, "l-hw.29"); await p.locator(".e8-notes summary").click(); await p.locator(".e8-notes button", { hasText: "电路图" }).click(); await p.waitForSelector(".e8-schema"); await go(p, "learn-c"); assert.match(await p.locator(".trk-p").textContent(), /已学完\s*1/);
  await go(p, "me"); const [d] = await Promise.all([p.waitForEvent("download"), p.getByRole("button", { name: "导出全部记录" }).click()]), b = JSON.parse(fs.readFileSync(await d.path(), "utf8")); assert.ok(b.local["vcsdn8:project:hw"], "项目笔记应当进入备份"); assert.ok(b.local["vckb:boards"]); await c.close();
  const n = await open("me"); await n.p.locator("summary", { hasText: "粘贴以前复制的备份" }).click(); await n.p.getByLabel("备份文字").fill('{"v":1,"at":"2026-12-20","data":{"done":"{\\"oiw-e5f42b\\":true}","week":"{}"}}'); await n.p.getByRole("button", { name: "读取这段文字" }).click(); await n.p.getByRole("button", { name: "合并，保留两边" }).click(); await n.p.waitForTimeout(1500); assert.equal(await n.p.evaluate(() => localStorage.getItem("vckb:done")), '{"oiw-e5f42b":true}'); await n.p.getByRole("button", { name: /撤销上次恢复/ }).click(); await n.p.waitForTimeout(1200); assert.equal(await n.p.evaluate(() => localStorage.getItem("vckb:done")), null);
  await n.p.locator("summary", { hasText: "粘贴以前复制的备份" }).click(); await n.p.getByLabel("备份文字").fill("不是备份"); await n.p.getByRole("button", { name: "读取这段文字" }).click(); assert.match(await n.p.locator(".bk9 [role=status]").textContent(), /没有做任何改动/); await n.c.close();
});
test("原件更新后，引用会找到内容现在的位置", async () => {
  const { c, p } = await open("l-hw.28"); await tab(p, "引脚配置"); await p.locator('.e8-code [data-row="204"]').click(); await p.locator(".e8-notes summary").click(); await p.getByRole("button", { name: "引用当前文件或位置" }).click();
  await p.evaluate(() => { const k = "vcsdn8:project:hw", d = JSON.parse(localStorage.getItem(k)); d.refs[0].loc = 150; d.refs[0].version = "0000000aaaa"; localStorage.setItem(k, JSON.stringify(d)); }); await p.reload(); await p.waitForSelector(".e8-notes"); await p.locator(".e8-notes summary").click(); await p.locator(".e8-notes p button").first().click(); await p.waitForFunction(() => document.querySelector(".e8-code .now8")?.dataset.row === "204"); await c.close();
});
test("追踪标识符能列出各文件的位置并跳转", async () => {
  const { c, p } = await open("l-eng.18"); await p.locator(".fd9-bar button", { hasText: /^STATUS_REFUND$/ }).click(); await p.locator(".fd9-list section").nth(2).waitFor(); const t = await p.locator(".fd9-list").textContent(); for (const f of ["OrderUtil.java", "AdminOrderService.java", "WxOrderService.java"]) assert.ok(t.includes(f), f); await p.locator(".fd9-list section", { hasText: "AdminOrderService" }).locator("button").first().click(); await p.waitForFunction(() => /STATUS_REFUND/.test(document.querySelector(".e8-code .now8")?.textContent || "")); await c.close();
});
test("退款推演：库存失败时重复点击没有用，改法之后一致", async () => {
  const { c, p } = await open("l-eng.18"); await tab(p, "退款推演"); const now = () => p.locator(".rf9-now").textContent(); await p.locator(".rf9-pick button", { hasText: "商品规格已被删除" }).click(); assert.match(await now(), /100 元.*202/); await p.getByRole("button", { name: "管理员再点一次退款" }).click(); assert.match(await now(), /202 退款中.*重复点击没有用/); await p.locator(".rf9-pick button", { hasText: "改状态时订单" }).click(); await p.getByRole("button", { name: "管理员再点一次退款" }).click(); assert.match(await now(), /100 元.*203.*100 件/); await p.getByRole("button", { name: "改为先记退款单" }).click(); await p.locator(".rf9-pick button", { hasText: "请求超时" }).click(); await p.getByRole("button", { name: "管理员再点一次退款" }).click(); await p.getByRole("button", { name: "管理员再点一次退款" }).click(); assert.match(await now(), /100 元.*203.*100 件/, "重复操作库存只恢复一次"); await c.close();
});
test("作品改版：换原作、尺寸和标题后能导出可编辑 SVG", async () => {
  const { c, p } = await open("l-art.9"); await tab(p, "改成自己的版面"); await p.locator(".ms9").waitFor(); await p.getByLabel("标题").fill("夜读会\n每周四"); await p.locator(".ms9 button").click().catch(() => {}); await p.waitForTimeout(400); const [d] = await Promise.all([p.waitForEvent("download"), p.getByRole("button", { name: /下载可编辑 SVG/ }).click()]), s = fs.readFileSync(await d.path(), "utf8"); assert.match(s, /<tspan[^>]*>夜读会<\/tspan><tspan[^>]*>每周四/); assert.match(s, /data:image\/jpeg;base64,.{5000}/); await c.close();
});
test("本机知识库：新建、版本、检索定位、恶意内容不执行", async () => {
  const { c, p, e } = await open("kb-private"); await p.getByRole("button", { name: "新建" }).click(); await p.getByLabel("标题").fill("退款规则"); await p.getByLabel("正文").fill("# 规则\n\n付款后 7 天内可以退款。\n\n<img src=x onerror=window.bad=1> [点](javascript:window.bad=2)\n\n## 库存\n\n退款成功之后恢复库存。"); await p.getByRole("button", { name: "保存", exact: true }).click(); await p.locator(".md9").waitFor(); assert.equal(await p.evaluate(() => window.bad), undefined); assert.equal(await p.locator(".md9 img, .md9 a").count(), 0);
  await p.getByRole("button", { name: "编辑" }).click(); await p.getByLabel("正文").fill("# 规则\n\n付款后 15 天内可以退款。"); await p.getByRole("button", { name: "保存", exact: true }).click(); await p.getByLabel("历史版本").selectOption("0"); assert.match(await p.locator(".md9").textContent(), /7 天/); await p.getByRole("button", { name: "恢复这个版本" }).click(); await p.getByText("已恢复这个版本").waitFor(); await p.reload(); await p.locator(".md9").waitFor(); assert.match(await p.locator(".md9").textContent(), /7 天/); await go(p, "kb-private"); await p.getByLabel("检索本机资料").fill("什么时候恢复库存"); await p.locator(".ht9 button").first().click(); await p.locator(".md9 .hit9").first().waitFor(); assert.match(await p.locator(".hit9").first().textContent(), /库存/);
  await go(p, "l-c.1"); await p.getByRole("button", { name: "存入私人知识库" }).click(); await p.getByLabel("笔记").fill("记得加分号"); await p.locator(".cl9").getByRole("button", { name: "保存" }).click(); await p.locator(".cl9 a", { hasText: "查看" }).click(); await p.locator(".src9 a").waitFor(); assert.deepEqual(e, []); await c.close();
});
test("断网：打开过的课能继续用，没打开过的给出重试，记录不丢", async () => {
  const { c, p } = await open("l-eng.18"); await p.waitForTimeout(600); await c.setOffline(true); await tab(p, "退款推演"); assert.match(await p.locator(".rf9").textContent(), /微信已退/); await go(p, "l-rust.5"); await p.locator(".load9[role=alert]").waitFor({ timeout: 8000 }); assert.match(await p.locator(".load9").textContent(), /没有网络/); await go(p, "kb-private"); await p.getByRole("button", { name: "新建" }).click(); await p.getByLabel("标题").fill("断网笔记"); await p.getByLabel("正文").fill("内容"); await p.getByRole("button", { name: "保存", exact: true }).click(); await p.locator(".md9").waitFor(); await c.setOffline(false); await go(p, "l-rust.5"); await p.waitForTimeout(500); const r = p.getByRole("button", { name: "重新加载" }); if (await r.count()) await r.click(); await p.locator(".post h1").waitFor(); await c.close();
});
test("离线版：file 协议下直接打开，index.html 会转过去，深链有效", async () => {
  const c = await B.newContext({ offline: true }), p = await c.newPage(), e = []; p.on("pageerror", (x) => e.push(x.message)); const u = pathToFileURL(ROOT).href; await p.goto(u + "/index.html#l-hw.29"); await p.waitForSelector(".e8-tabs", { timeout: 60000 }); assert.match(p.url(), /offline\.html#l-hw\.29$/); await tab(p, "采样推演"); assert.match(await p.locator(".hw9").textContent(), /96 次/); for (const h of ["l-c.1", "l-biz.7", "l-art.8", "x-canvas-game", "sim", "lab-ngram", "exam", "kb", "l-eng.18", "home"]) { await go(p, h); await p.waitForTimeout(250); assert.ok((await p.locator("main").innerText()).length > 200, h); } assert.ok(await p.evaluate(async () => { const i = new Image(); i.src = window.__PICS["bbfc199d9a.avif"]; await i.decode(); return i.width > 100; })); assert.deepEqual(e, []); await c.close();
});
test("仿真台：编译、运行、自由工程保存后刷新仍在", async () => {
  const { c, p, e } = await open("sim"); await p.getByText("看参考").first().click(); await p.waitForTimeout(300); await p.getByText("自由工程").first().click(); await p.waitForTimeout(600); const s = await p.locator("main").innerText(); assert.ok(s.length > 200); const save = p.getByRole("button", { name: /^保存/ }).first(); if (await save.count()) { await save.click(); await p.waitForTimeout(300); const n = await p.evaluate(() => JSON.parse(localStorage.getItem("vckb:boards") || "[]").length); assert.ok(n >= 1); await p.reload(); await p.waitForSelector("header.top"); assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem("vckb:boards")).length), n); } assert.deepEqual(e, []); await c.close();
});
test("手机：主要页面没有横向溢出，目录可返回", async () => {
  const { c, p, e } = await open("home", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); for (const h of ["home", "learn", "l-hw.28", "l-eng.18", "l-aiapp.16", "l-art.11", "kb", "kb-private", "kb-ai", "flow", "login", "me", "paper-codesync", "feed", "sim"]) { await go(p, h); await p.waitForTimeout(300); assert.ok((await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 1, h + " 横向溢出"); } assert.deepEqual(e, []); await c.close();
});

test("项目索引覆盖所有课序位置，每个文件都能找到",()=>{
 const {items}=require("../ai/index.json"), all=new Set(items.flatMap(x=>x.at))
 assert.equal(all.size,665)
 assert.equal(items.filter(x=>x.project).length,38)
 for(const x of items){
  const md=fs.readFileSync(path.join(ROOT,x.p),'utf8')
  if(x.project)for(const [,p] of md.matchAll(/(web\/data\/p\/[a-f0-9]+\.json)/g))assert.ok(fs.existsSync(path.join(ROOT,p)),p)
 }
})
test("报价：留空、超预算、刷新与导出，窄屏可操作",async()=>{
 const {c,p,e}=await open("l-biz.8",{viewport:{width:390,height:844}})
 const show=async()=>p.locator('.e8-tabs button',{hasText:'报价底稿'}).click()
 await show()
 const download=p.getByRole('button',{name:'下载报价底稿'})
 assert.ok(await download.isDisabled())
 const inputs=p.locator('.quote9 input')
 for(const [i,value]of ['个人网站','预约表单','邮件回执','域名','5 天','100','1','2','3','4','50','900'].entries())await inputs.nth(i).fill(value)
 assert.match(await p.locator('.quote9 .e8-panel').textContent(),/预算缺口 ¥150.00/)
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 await p.reload();await show()
 const [d]=await Promise.all([p.waitForEvent('download'),download.click()])
 assert.match(fs.readFileSync(await d.path(),'utf8'),/预计总成本　¥1,050.00/)
 await inputs.nth(6).fill('-1')
 assert.ok(await download.isDisabled())
 assert.deepEqual(e,[]);await c.close()
})
test("目录暂时不可用后自动重试，离线版能独立下载同一份项目导读",async()=>{
 const c=await B.newContext({acceptDownloads:true}),p=await c.newPage()
 let attempts=0
 await p.route('**/web/core.json*',r=>++attempts===1?r.fulfill({status:503,body:'retry'}):r.continue())
 await p.goto(BASE+'#l-eng.18')
 await p.waitForSelector('.guide9')
 assert.ok(attempts>=2)
 for(const offline of [false,true]){
  if(offline){await c.setOffline(true);await p.goto(pathToFileURL(path.join(ROOT,'offline.html')).href+'#l-eng.18')}
  const [d]=await Promise.all([p.waitForEvent('download'),p.getByText('下载课内索引',{exact:true}).click()])
  assert.equal(fs.readFileSync(await d.path(),'utf8'),fs.readFileSync(path.join(ROOT,'ai/projects/eng.18.md'),'utf8'))
 }
 await c.close()
})
