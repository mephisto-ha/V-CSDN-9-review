// 构建：node build.cjs [--web] [--offline]，默认两份都生成。只依赖 esbuild。
//   网页版   ../index.html + ../web/       首屏之外的课程、原件、资料包按需请求
//   离线版   ../offline.html               同一份源码和资料，全部内嵌，双击即可打开
//   AI 可读  ../llms.txt + ../ai/          课程正文的 Markdown 版，附来源与许可
// 图片、视频、React、Three.js 在 ../assets/，两个版本共用，构建时只读。
const path = require("node:path"), fs = require("node:fs"), zlib = require("node:zlib"), crypto = require("node:crypto");
let es;
for (const p of ["esbuild", process.env.ESBUILD]) { try { if (p) { es = require(p); break; } } catch { /* 换下一个 */ } }
if (!es) { console.error("没有找到 esbuild。先在本目录运行 npm install。"); process.exit(1); }

const root = process.env.OUT ? path.resolve(process.env.OUT) : path.dirname(__dirname);
const assets = path.join(path.dirname(__dirname), "assets");
const only = process.argv.slice(2), want = (n) => !only.length || only.includes("--" + n);
const read = (n) => fs.readFileSync(path.join(__dirname, n), "utf8");
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);
const safe = (s) => s.replace(/<\/(script)/gi, "<\\/$1");
const size = (n) => n > 1e6 ? (n / 1e6).toFixed(2) + " MB" : (n / 1e3).toFixed(0) + " KB";
const write = (n, s) => { const f = path.join(root, n); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); return Buffer.byteLength(s); };
const MIME = { avif: "image/avif", webp: "image/webp", jpg: "image/jpeg", png: "image/png", svg: "image/svg+xml", gif: "image/gif", mp4: "video/mp4" };
const list = (d) => fs.readdirSync(path.join(assets, d)).sort();

// ---- 代码与样式 ----
const app = es.buildSync({
  entryPoints: [path.join(__dirname, "main.jsx")], bundle: true, write: false, charset: "utf8", globalName: "E", minify: true, legalComments: "inline", loader: { ".js": "jsx" },
}).outputFiles[0].text;
// 课程数据先到，界面代码后执行，所以包成函数由启动脚本调用
const appJs = `window.__ed=function(){${app}\nwindow.Editorial=E};`;
const baseJs = es.transformSync(read("base.js"), { minify: true, charset: "utf8" }).code;
const css = ["base.css", "site.css", "site2.css", "inside8.css", "site9.css"].map((f) => es.transformSync(read(f), { loader: "css", minify: true, charset: "utf8" }).code).join("");

// ---- 内容 ----
const courses = JSON.parse(read("courses.json")), inside = JSON.parse(read("inside8.json"));
const fix = JSON.parse(read("fixes.json"));
const fixed = applyFixes(courses, fix), prose = require("./repair.cjs")(courses), relinked = require("./repair.cjs").relink(courses, JSON.parse(read("link-map.json")));

function applyFixes(D, F) {
  let n = 0;
  for (const [k, c] of Object.entries(F.pins)) if (inside.meta[k]) { inside.meta[k].commit = c; inside.meta[k].url = `https://github.com/${inside.meta[k].repo}/tree/${c}`; }
  for (const [k, v] of Object.entries(F.sources)) Object.assign(D.content.course.src[k], v);
  for (const f of F.replace) {
    const box = f.at.startsWith("@") ? D.articles[f.at.slice(1)] : D.lessons[f.at];
    if (!box || !box.html.includes(f.from)) throw Error("修正没有命中：" + f.at + " " + f.from.slice(0, 50));
    box.html = box.html.split(f.from).join(f.to); n++;
  }
  return n;
}

// 精选知识库按章节标题检索，正文不进首包
const toc = Object.fromEntries(Object.entries(courses.lessons).filter(([, v]) => v.toc?.length).map(([k, v]) => [k, v.toc.map((x) => x.text)]));
const firstImage = (id) => inside.pages[id].data.match(/src="([^"]+)"/)[1];
const COVERS = { "eng.18": "mall/doc/database.md:186:305", "llm.37": "mina/README.md:587:646" };
const notice = read("shell-notice.html").trim();
const head = (extra) => `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>V-CSDN</title>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%23cf3e27%22%2F%3E%3Cpath%20fill%3D%22white%22%20d%3D%22M4%206h6l6%2015%206-15h6l-9%2021h-6Z%22%2F%3E%3C%2Fsvg%3E">
<meta name="description" content="V-CSDN 中文技术课程与参考资料。包含课程、项目原件、范例工程、C 固件仿真、模拟考试，以及私人、公共和企业知识库。">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${extra}</head>
<body>
<div id="root"><p class="boot">V-CSDN</p></div>
<noscript>这个页面需要启用 JavaScript。</noscript>
`;

if (want("web")) web();
if (want("offline")) offline();
if (want("ai")) require("./ai.cjs")({ courses, inside, hash, write, size });
console.log("正文修正", fixed, "处；误转成代码的段落", prose.length, "处，涉及", new Set(prose).size, "课；改写链接", relinked, "处");

function web() {
  fs.rmSync(path.join(root, "web"), { recursive: true, force: true });
  const parts = [];
  const put = (n, v) => { const s = JSON.stringify(v); parts.push(hash(s)); return write("web/data/" + n + ".json", s); };
  // 课程：目录留在首包，正文一课一个文件
  const keep = Object.fromEntries(Object.entries(courses.lessons).filter(([, v]) => v.reading7));
  const core = { content: courses.content, lessons: keep, articles: {} };
  for (const [k, v] of Object.entries(courses.lessons)) if (!keep[k]) put("l/" + k, v);
  const ex = {};
  for (const [k, v] of Object.entries(courses.articles)) v.files ? (ex[k] = v) : put("a/" + k, v);
  put("x", ex); put("exam", courses.exam); put("labs", courses.labs);
  put("toc", toc);
  // 原件：页签目录留在首包，正文、图片、资料包分开
  const img = (html) => html.replace(/src="data:(image\/[\w+]+);base64,([^"]+)"/g, (all, type, b64) => {
    if (b64.length < 3000) return all;
    const buf = Buffer.from(b64, "base64"), n = "web/img/" + hash(buf) + "." + Object.keys(MIME).find((k) => MIME[k] === type);
    write(n, buf); return `loading="lazy" src="${n}"`;
  });
  const pages = {}, code = {}, notices = {}, meta = {};
  for (const [id, p] of Object.entries(inside.pages)) {
    const { data, ...rest } = p, file = hash(id);
    pages[id] = { ...rest, file };
    put("p/" + file, { data: p.mode === "md" ? img(data) : data });
    if (p.mode === "code") code[id] = data;
  }
  for (const [k, { bytes, copy, ...m }] of Object.entries(inside.meta)) {
    const zip = "web/zip/" + m.repo.split("/").pop().trim().replace(/[^\w.-]+/g, "-") + "-" + k + ".zip";
    write(zip, Buffer.from(bytes, "base64")); meta[k] = { ...m, zip }; notices[k] = copy;
  }
  put("code", code); put("notices", notices); put("lit", inside.lit); put("rows", inside.retail.rows);
  const { rows, ...retail } = inside.retail;
  const covers = Object.fromEntries(Object.entries(COVERS).map(([k, id]) => [k, img(`src="${firstImage(id)}"`).match(/src="([^"]+)"$/)[1]]));
  const i8 = { ...inside, pages, meta, retail, covers };
  delete i8.lit;
  const coreText = JSON.stringify({ d: core, i: i8 });
  const v = hash(appJs + baseJs + css + read("boot.js") + coreText + parts.join());
  write("web/core.json", coreText); write("web/app.js", appJs); write("web/base.js", baseJs); write("web/site.css", css);
  write("web/boot.js", es.transformSync(read("boot.js"), { minify: true, charset: "utf8" }).code);
  write("web/version.json", JSON.stringify({ v }));
  const q = "?v=" + v;
  const html = head(`<script>if(location.protocol==="file:")location.replace("offline.html"+location.hash);window.__WEB=1;window.__V="${v}"</script>
<link rel="preload" as="fetch" crossorigin href="web/core.json${q}">
<link rel="stylesheet" href="web/site.css${q}">
<link rel="alternate" type="text/markdown" href="llms.txt" title="AI 可读目录">
`) + `${notice}
<script defer src="assets/vendor/react.production.min.js${q}"></script>
<script defer src="assets/vendor/react-dom.production.min.js${q}"></script>
<script defer src="web/app.js${q}"></script>
<script defer src="web/base.js${q}"></script>
<script defer src="web/boot.js${q}"></script>
</body>
</html>
`;
  write("index.html", html);
  console.log("网页版 首包", ["web/app.js", "web/base.js", "web/site.css", "web/core.json"].map((n) => { const b = fs.readFileSync(path.join(root, n)); return n.slice(4) + " " + size(b.length) + "（gzip " + size(zlib.gzipSync(b).length) + "）"; }).join("　"));
}

function offline() {
  const uri = (d, f) => `data:${MIME[f.split(".").pop()]};base64,` + fs.readFileSync(path.join(assets, d, f)).toString("base64");
  const media = (d, strip) => Object.fromEntries(list(d).map((f) => [strip ? f.replace(/\.\w+$/, "") : f, uri(d, f)]));
  const gz = (o) => zlib.gzipSync(JSON.stringify(o), { level: 9 }).toString("base64");
  const covers = Object.fromEntries(Object.entries(COVERS).map(([k, id]) => [k, firstImage(id)]));
  const vendor = (f) => `<script>\n${safe(fs.readFileSync(path.join(assets, "vendor", f), "utf8"))}</script>\n`;
  const script = (s) => `<script>${s}</script>\n`;
  const projectGuides = Object.fromEntries(Object.keys(inside.units).map(at => [at, require('./project-index.cjs')(inside,require('./site.json').static,at,hash).text]));
  const html = head(`<style>${css}</style>\n`) + notice + "\n" + vendor("react.production.min.js") + vendor("react-dom.production.min.js") + vendor("three.min.js")
    + script("window.__ART=" + JSON.stringify(media("art", true)))
    + script("window.__SHOTS=" + JSON.stringify(media("shots", true)) + ";window.__SHOTS.metwave=window.__ART[45434]")
    + script("window.__PICS=" + JSON.stringify(media("pics")))
    + `<script type="text/plain" id="zip">${gz({ ...courses, toc })}</script>\n<script type="text/plain" id="zip8">${gz({ ...inside, covers, projectGuides })}</script>\n`
    + script(safe(appJs)) + script(safe(baseJs)) + script(safe(es.transformSync(read("boot.js"), { minify: true, charset: "utf8" }).code)) + "</body>\n</html>\n";
  console.log("离线版 offline.html", size(write("offline.html", html)));
}
