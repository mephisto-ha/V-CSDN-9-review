// 修正上游 Markdown 转换时的系统性错误：缩进的提示段落被当成了代码块。
// 只处理标为“文本”、以中文句子为主、且不像命令或代码的块，文字内容不改。
const PICS = {"compiler5.png": "bbfc199d9a.avif", "vscode-7.png": "56ba756d90.avif", "02Develop03.png": "904aaf8a83.avif", "zh-cn_image_0000001511421264.png": "5dbb8e8eac.avif", "zh-cn_image_0000001511421268.png": "1e099b2658.avif", "zh-cn_image_0000001563060689.gif": "2a010ac5dd.avif", "zh-cn_image_0000001563060690.gif": "05b2b630a4.avif", "zh-cn_image_0000001563060709.png": "86f58e8b87.avif", "zh-cn_image_0000001563060710.png": "d11d383081.avif"};
const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
function isProse(raw) {
  if (/!\[[^\]]*\]\((?!https?:)[^)]+\)/.test(raw)) return true; // 含相对路径图片的一定是漏转的 Markdown
  const t = raw.replace(/\]\([^)\s]*\)/g, "]"); // 链接地址不计入字数
  const cjk = (t.match(/[\u4e00-\u9fff]/g) || []).length;
  return cjk > 25 && cjk / t.length > 0.35 && /[。，．；：！？]/.test(t) && !/^\s*(\$|#|\/\*|\/\/|>>>)/.test(t);
}
const inline = (s) => s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => { const n = PICS[u.split("/").pop()]; return n ? `</p><figure class="fg"><img data-l="${n}" alt="${/image_/.test(a) ? "" : a}" loading="lazy"></figure><p>` : a && !/image_/.test(a) ? `<strong>${a}</strong>` : ""; })
  .replace(/\[\^[\w-]+\]/g, "").replace(/(`+)(.+?)\1/g, "<code>$2</code>").replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>').replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\[([^\]]+)\]\[[^\]]*\]/g, "$1").replace(/\\_/g, "_");
function toHtml(src) {
  const out = []; let list = null; const close = () => { if (list) { out.push(`</${list}>`); list = null; } }, L = src.split("\n");
  for (let i = 0; i < L.length; i++) {
    const s = L[i].replace(/^\s*&gt;\s?/, ""); let m;
    if (!s.trim()) continue;
    if (/^\s*\|/.test(s) && /^\s*\|[\s:|-]+\|?\s*$/.test(L[i + 1] || "")) { close(); const c = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((x) => inline(x.trim())); let t = `<div class="tb"><table><thead><tr>${c(s).map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>`; for (i += 2; i < L.length && /^\s*\|/.test(L[i]); i++) t += `<tr>${c(L[i]).map((x) => `<td>${x}</td>`).join("")}</tr>`; i--; out.push(t + "</tbody></table></div>"); continue; }
    if ((m = /^\s*(\d+\.|[-*+])\s+(.*)$/.exec(s))) { const k = /\d/.test(m[1]) ? "ol" : "ul"; if (list !== k) { close(); out.push(`<${k}>`); list = k; } out.push(`<li>${inline(m[2])}</li>`); continue; }
    close(); out.push(`<p>${inline(s.trim())}</p>`);
  }
  close(); return out.join("").replace(/<p>\s*<\/p>/g, "");
}
// 按 link-map.json 改写链接。空字符串表示目标已不存在，"-" 表示原文里的占位符
function relink(courses, map) {
  let n = 0; const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const [id, m] of Object.entries(map)) for (const [from, to] of Object.entries(m)) {
    const box = courses.lessons[id], re = new RegExp(`<a [^>]*href="${esc(from)}"[^>]*>([\\s\\S]*?)</a>`, "g");
    box.html = box.html.replace(re, (_, t) => { n++; return to === "-" ? t : !to ? t + "（原链接已失效）" : to[0] === "/" ? `<a href="${to}">${t}</a>` : `<a href="${to.replace(/&/g, "&amp;")}" target="_blank" rel="noreferrer">${t}</a>`; });
  }
  return n;
}
module.exports = function repair(courses) {
  const hit = [];
  for (const [id, box] of [...Object.entries(courses.lessons), ...Object.entries(courses.articles).map(([k, v]) => ["@" + k, v])]) {
    if (!box.html) continue;
    box.html = box.html.replace(/<div class="code"><div class="code-bar"><span>文本<\/span>[\s\S]*?<\/div><pre[^>]*>([\s\S]*?)<\/pre><\/div>/g, (all, c) => {
      const src = c.replace(/<span class="ln">/g, "\n").replace(/<\/?span[^>]*>/g, "").replace(/^\n/, ""); if (!isProse(plain(src))) return all;
      hit.push(id); return `<blockquote class="adm9">${toHtml(src)}</blockquote>`;
    });
  }
  return hit;
};
module.exports.relink = relink;
