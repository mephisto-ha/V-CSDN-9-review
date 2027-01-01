// 生成 AI 可读的 Markdown 目录：llms.txt、ai/index.json、ai/<方向>.md、ai/l/<课>.md。
// 正文由课程 HTML 转写，只改排版不改内容。每份文件开头写明出处、许可和课号。
const fs = require("node:fs"), path = require("node:path");
const SITE = require("./site.json").static;
const projectIndex = require("./project-index.cjs");
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", "#39": "'" };
const dec = (s) => s.replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (_, k) => ENT[k]).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
const bare = (s) => dec(s.replace(/<[^>]+>/g, ""));
// 代码块一行一个 span.ln，换行要补回来
const code = (c) => bare(c.replace(/<span class="ln">/g, "\n")).replace(/^\n/, "").replace(/\n \n/g, "\n\n").replace(/\s+$/, "");
function markdown(html) {
  const keep = [], hold = (s) => "\u0001" + (keep.push(s) - 1) + "\u0001";
  let s = html.replace(/<button[\s\S]*?<\/button>/g, "")
    .replace(/<div class="code-bar">(?:<span>([^<]*)<\/span>)?[\s\S]*?<\/div>/g, (_, l) => "\u0002" + (l || "") + "\u0002")
    .replace(/(?:\u0002([^\u0002]*)\u0002)?\s*<pre[^>]*>([\s\S]*?)<\/pre>/g, (_, l, c) => { const t = code(c), f = t.includes("```") ? "````" : "```"; return "\n\n" + hold(f + (l || "").trim().toLowerCase().replace(/[^\w+#-]/g, "") + "\n" + t + "\n" + f) + "\n\n"; })
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/g, (_, c) => { const t = bare(c).replace(/\n/g, " "); return t ? hold(t.includes("`") ? "`` " + t + " ``" : "`" + t + "`") : ""; })
    .replace(/<table[\s\S]*?<\/table>/g, (t) => { const r = [...t.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => bare(c[1].replace(/<br\s*\/?>/g, " ")).replace(/\s+/g, " ").replace(/\|/g, "\\|").trim())).filter((x) => x.length); return r.length ? "\n\n" + hold([r[0], r[0].map(() => "---"), ...r.slice(1)].map((x) => "| " + x.join(" | ") + " |").join("\n")) + "\n\n" : ""; })
    .replace(/<img[^>]*?alt="([^"]*)"[^>]*>/g, (_, a) => a.trim() ? "（图：" + a.trim() + "）" : "（图）").replace(/<img[^>]*>/g, "（图）").replace(/<figcaption[\s\S]*?<\/figcaption>/g, "")
    .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g, (_, n, t) => "\n\n" + "#".repeat(Math.min(6, +n)) + " " + t.replace(/\s+/g, " ") + "\n\n")
    .replace(/<a [^>]*?href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, u, t) => bare(t).trim() ? "[" + t + "](" + u + ")" : "").replace(/<a [^>]*?href="\/([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, u, t) => bare(t).trim() ? "[" + t + "](" + SITE + "#" + u.replace("/", "-") + ")" : "").replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, "**$2**").replace(/<br\s*\/?>/g, "\n")
    .replace(/<ol[^>]*>([\s\S]*?)<\/ol>/g, (_, b) => { let n = 0; return b.replace(/<li[^>]*>/g, () => "\n" + ++n + ". "); }).replace(/<li[^>]*>/g, "\n- ").replace(/<\/(p|div|ul|ol|blockquote|figure|section|dd|dt|details|summary)>/g, "\n\n").replace(/<hr[^>]*>/g, "\n\n---\n\n");
  s = bare(s.replace(/\u0002[^\u0002]*\u0002/g, "")).replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n"); while (/\u0001\d+\u0001/.test(s)) s = s.replace(/\u0001(\d+)\u0001/g, (_, i) => keep[i]);
  return s.trim() + "\n";
}
module.exports = function ({ courses, inside, hash, write, size }) {
  const out = process.env.OUT ? path.resolve(process.env.OUT) : path.dirname(__dirname); fs.rmSync(path.join(out, "ai"), { recursive: true, force: true });
  const C = courses.content, src = C.course.src, items = [], where = {}, lists = []; let total = 0;
  for (const t of C.course.tracks) { let n = 0; for (const s of t.stages) for (const l of s.l) { n++; (where[l] ??= []).push(t.id + "." + n); } }
  for (const t of C.course.tracks) {
    let n = 0; const list = [];
    for (const s of t.stages) { list.push("", "## " + s.n, ""); for (const l of s.l) { n++; const at = t.id + "." + n, art = l[0] === "@", id = art ? l.slice(1) : l, a = art && C.articles.find((x) => x.id === id), b = art ? courses.articles[id] : courses.lessons[id], title = a ? a.title : b.t, link = SITE + "#l-" + at;
      if (b.reading7) {
        const page=projectIndex(inside,SITE,b.reading7,hash), p="ai/projects/"+b.reading7+".md"
        list.push("- ["+title+"](projects/"+b.reading7+".md)　项目原件与源码位置")
        if (where[l][0]===at) {
          total+=write(p,page.text)
          items.push({id,t:title,c:t.n,h:page.question,p,l:"原件许可见各文件",at:where[l],project:true})
        }
        continue
      }
      const p = "ai/" + (art ? "a/" : "l/") + id + ".md", lic = art ? (b.sources?.length ? "站内整理，来源见文末" : "站内整理，原文未列出处") : src[b.s].l; list.push(`- [${title}](${id ? "../" + p : ""})　${lic}`);
      if (where[l][0] !== at) continue;
      const from = art ? (b.sources || []).map((x) => `- ${x.n}　${x.u}　${x.l}${x.w ? "　用于：" + x.w : ""}`).join("\n") : "";
      const files = (b.files || []).map((f) => `\n## ${f.path}\n\n${f.note || ""}\n\n\`\`\`\`\n${code(f.html || "")}\n\`\`\`\`\n`).join("");
      const head = `# ${title}\n\n- 课号：${where[l].join("、")}\n- 网页：${link}\n- 来源：${art ? "V-CSDN 整理" : src[b.s].n + " " + b.o}\n- 许可：${lic}${!art && src[b.s].mt ? "\n- 说明：中文由上游机器翻译" : ""}${!art && src[b.s].en ? "\n- 说明：英文原文" : ""}\n\n---\n\n`;
      total += write(p, head + markdown(b.html || "") + files + (from ? "\n## 来源\n\n" + from + "\n" : "")); items.push({ id, t: title, c: t.n, h: (art ? a.heads : (b.toc || []).map((x) => x.text)).join(" ").slice(0, 260), p, l: lic, at: where[l] }); } }
    write("ai/" + t.id + ".md", `# ${t.n}\n\n${t.d}。网页版 ${SITE}#learn-${t.id}\n${list.join("\n")}\n`); lists.push(`- [${t.n}](ai/${t.id}.md)：${t.d}`);
  }
  write("ai/index.json", JSON.stringify({ site: SITE, note: "id 唯一；p 为 Markdown 路径；l 为许可；at 为课号", items }));
  write("llms.txt", `# V-CSDN\n\n> 中文技术课程与项目原件。下面每个方向的目录都指向 Markdown 正文，正文开头写明来源、许可和课号。\n\n引用时请保留来源与许可，并给出课号链接，例如 ${SITE}#l-eng.18 。课程来自多个开放教程，版本可能落后于官方文档，涉及具体版本时请再核对原始来源。项目课提供查阅顺序、版本、源码位置与站内文件数据。交互操作请打开网页。\n\n机器可读索引：[ai/index.json](ai/index.json)\n\n## 方向\n\n${lists.join("\n")}\n\n## 登录后的资料\n\n私人、公共和企业知识库不在这里。GitHub Pages 未启用云端服务。\n`);
  console.log("AI 可读目录", items.length, "篇", size(total));
};
