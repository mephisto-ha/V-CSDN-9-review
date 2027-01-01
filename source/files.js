// 读取本地文件为文本。Word 文档在浏览器里解压并提取段落、标题、列表和表格，不上传。
async function unzip(buf, name) {
  const v = new DataView(buf); let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw Error("文件已损坏，不是有效的 Word 文档");
  let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true);
  for (let i = 0; i < n; i++) { const size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), at = v.getUint32(p + 42, true), method = v.getUint16(p + 10, true), f = new TextDecoder().decode(new Uint8Array(buf, p + 46, nl));
    if (f === name) { const s = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = new Uint8Array(buf, s, size); return method ? new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text() : new TextDecoder().decode(raw); }
    p += 46 + nl + xl + cl; }
  throw Error("没有找到正文，可能不是 .docx 格式");
}
function word(xml) {
  const d = new DOMParser().parseFromString(xml, "application/xml"), W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main", T = (e, n) => [...e.getElementsByTagNameNS(W, n)], out = [];
  const text = (p) => [...p.getElementsByTagNameNS(W, "*")].map((n) => n.localName === "t" ? n.textContent : n.localName === "tab" && n.parentNode.localName === "r" ? "\t" : n.localName === "br" ? "\n" : "").join("");
  const body = T(d, "body")[0]; if (!body) throw Error("没有读到正文");
  for (const n of body.children) {
    if (n.localName === "p") { const t = text(n).trim(); if (!t) continue; const st = T(n, "pStyle")[0]?.getAttributeNS(W, "val") || "", o = T(n, "outlineLvl")[0]?.getAttributeNS(W, "val"), h = /^(?:heading|标题)?\s*([1-6])$/i.exec(st)?.[1] || (o != null ? +o + 1 : 0); out.push(h ? "#".repeat(Math.min(6, h)) + " " + t : T(n, "numPr").length ? "- " + t : t); }
    if (n.localName === "tbl") { const r = T(n, "tr").map((x) => T(x, "tc").map((c) => T(c, "p").map(text).join(" ").trim().replace(/\|/g, "\\|"))); if (r.length) out.push(["| " + r[0].join(" | ") + " |", "|" + r[0].map(() => "---").join("|") + "|", ...r.slice(1).map((x) => "| " + x.join(" | ") + " |")].join("\n")); }
  }
  return out.join("\n\n");
}
// 过长的文件按标题拆成几篇，每篇不超过 limit 字
export function split(d, limit = 90000) {
  if (d.body.length <= limit) return [d];
  const parts = []; let buf = "";
  for (const s of d.body.split(/\n(?=#{1,3} )/).flatMap((x) => x.length <= limit ? [x] : x.match(new RegExp(`[\\s\\S]{1,${limit - 2000}}(?:\\n|$)|[\\s\\S]{1,${limit - 2000}}`, "g")))) { if (buf && buf.length + s.length > limit) { parts.push(buf); buf = ""; } buf += (buf ? "\n" : "") + s; }
  parts.push(buf); return parts.map((body, i) => ({ ...d, body, title: `${d.title.slice(0, 100)}（${i + 1}/${parts.length}）` }));
}
const CODE = /\.(js|jsx|ts|tsx|py|java|c|h|cpp|rs|go|sql|sh|css|html?|xml|ya?ml|toml|ini|vue|ino|gd|scad)$/i;
export const ACCEPT = ".md,.markdown,.txt,.csv,.json,.docx,.log,.js,.ts,.py,.java,.c,.h,.cpp,.rs,.go,.sql,.sh,.yml,.yaml,.toml,.xml,.html,.vue";
export async function readFile(f) {
  if (f.size > 8e6) throw Error(f.name + "：超过 8 MB"); const title = f.name.replace(/\.[^.]+$/, "");
  if (/\.docx$/i.test(f.name)) return { title, body: word(await unzip(await f.arrayBuffer(), "word/document.xml")), source: { name: f.name } };
  if (/\.(doc|pdf|pptx?|xlsx?|zip|png|jpe?g)$/i.test(f.name)) throw Error(f.name + "：暂不支持这种格式。PDF 请先在阅读器里另存为文本或 Word");
  let t = await f.text(); if (t.includes("\0")) throw Error(f.name + "：不是文本文件"); if (t.includes("\uFFFD")) { try { t = new TextDecoder("gb18030", { fatal: true }).decode(await f.arrayBuffer()); } catch { throw Error(f.name + "：文字编码无法识别，请另存为 UTF-8"); } }
  const x = CODE.exec(f.name) || /\.(json)$/i.exec(f.name); return { title, body: x ? "```" + x[1].toLowerCase() + "\n" + t.replace(/\r\n?/g, "\n") + "\n```" : t.replace(/\r\n?/g, "\n"), source: { name: f.name } };
}
