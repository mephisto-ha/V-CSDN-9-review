// 切分、检索词与引用核对。浏览器里的私人知识库和 Cloudflare 上的服务共用这一份。

const CJK = /[\u3400-\u9fff\uf900-\ufaff]/;
// 全文索引按单字存中文。查询时把相邻两字组成短语，等价于按原文匹配。
export const spaced = (s) => s.toLowerCase().replace(/[\u3400-\u9fff\uf900-\ufaff]/g, " $& ");

const STOP = new Set("什么 怎么 怎样 如何 哪些 哪个 哪里 为什 是否 可以 可不 能不 不能 需要 应该 这个 那个 一个 一下 我们 你们 他们 以及 或者 还是 的是 了吗 是什 多少 有没 没有 请问 时候 the a an is are of to in on for and or what how when which with does do".split(" "));
// 疑问词先去掉，免得和前后的字拼成没有意义的检索词
const ASKING = /什么时候|为什么|是什么|怎么样|怎么办|怎么|怎样|如何|什么|哪些|哪个|哪里|哪一|多久|多少|是否|是不是|有没有|能不能|可不可以|可以|需要|应该|请问|一下/g;
// 把问题拆成检索词：英文按单词，中文按相邻两字
export function terms(q) {
  const out = [], seen = new Set();
  const add = (t) => { if (!STOP.has(t) && !seen.has(t)) { seen.add(t); out.push(t); } };
  const s = q.replace(ASKING, " ").trim() || q;
  for (const m of s.toLowerCase().matchAll(/[\u3400-\u9fff\uf900-\ufaff]+|[a-z0-9_][a-z0-9_.\-]*[a-z0-9_]|[a-z0-9_]/g)) {
    const w = m[0];
    if (!CJK.test(w)) { add(w); continue; }
    if (w.length === 1) add(w);
    for (let i = 0; i + 1 < w.length; i++) if (!/[的了吗呢是在和与把被就也都很]/.test(w[i] + w[i + 1]) || w.length === 2) add(w.slice(i, i + 2));
  }
  return out.slice(0, 32);
}
// SQLite FTS5 查询串。每个词都加引号，用户输入里的运算符不会生效。
export const ftsQuery = (list) => list.map((t) => '"' + spaced(t).trim().replace(/"/g, "").replace(/\s+/g, " ") + '"').filter((t) => t.length > 2).join(" OR ");
// 命中的检索词占比。用来判断“有没有足够依据”，不靠排名分数。
export function coverage(text, list) {
  if (!list.length) return 0;
  const s = text.toLowerCase();
  return list.filter((t) => s.includes(t)).length / list.length;
}
export const ENOUGH = 0.4;

// 按标题与段落切分，保留标题路径和原文行号。代码块不拆开。
export function chunk(body, limit = 700) {
  const lines = body.replace(/\r\n?/g, "\n").split("\n"), out = [], path = [];
  let buf = [], from = 1, size = 0, fence = false;
  const flush = (to) => {
    while (buf.length && !buf[0].trim()) { buf.shift(); from++; }
    const text = buf.join("\n").trimEnd();
    if (text.trim()) out.push({ heading: path.filter(Boolean).join(" › "), from, to: from + text.split("\n").length - 1, text });
    buf = []; size = 0; from = to + 1;
  };
  lines.forEach((line, i) => {
    const h = !fence && /^(#{1,6})\s+(.+?)\s*#*$/.exec(line);
    if (h) { flush(i); from = i + 1; path.length = h[1].length - 1; path[h[1].length - 1] = h[2].trim(); }
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    // 单行过长时按句切开，行号仍指向同一行
    if (line.length > limit * 2 && !fence) {
      flush(i);
      for (const s of line.match(new RegExp(`[\\s\\S]{1,${limit}}(?:[。！？；.!?;]|$)|[\\s\\S]{1,${limit}}`, "g")) || []) out.push({ heading: path.filter(Boolean).join(" › "), from: i + 1, to: i + 1, text: s });
      from = i + 2; return;
    }
    buf.push(line); size += line.length + 1;
    if (!fence && size >= limit && !line.trim()) flush(i + 1);
    else if (size >= limit * 3) flush(i + 1);
  });
  flush(lines.length);
  return out;
}

const sentences = (s) => (s.match(/[^。！？!?\n]+[。！？!?]?(?:\s*\[\d+\])*/g) || []).map((x) => x.trim()).filter((x) => /[\u3400-\u9fffa-z0-9]/i.test(x));
// 逐句核对回答：有没有引用、引用编号是否存在、句中的数字在被引片段里找不找得到
export function checkAnswer(answer, hits) {
  return sentences(answer).map((text) => {
    const cites = [...text.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]), bare = text.replace(/\[\d+\]/g, "");
    if (!cites.length) return { text, cites, ok: false, why: "没有引用" };
    const bad = cites.filter((n) => !hits[n - 1]);
    if (bad.length) return { text, cites, ok: false, why: "引用了不存在的片段 " + bad.join("、") };
    const src = cites.map((n) => hits[n - 1].heading + "\n" + hits[n - 1].text).join("\n").replace(/[,，\s]/g, "");
    const lost = [...new Set((bare.match(/\d[\d,，]*(?:\.\d+)?/g) || []).map((n) => n.replace(/[,，]/g, "")))].filter((n) => !src.includes(n));
    if (lost.length) return { text, cites, ok: false, why: "数字 " + lost.join("、") + " 不在被引片段里" };
    return { text, cites, ok: true, why: "" };
  });
}

// 浏览器内检索：没有服务器时用。BM25，词频按原文子串计算。
export function rank(chunks, q, k = 8) {
  const list = terms(q); if (!list.length || !chunks.length) return [];
  const avg = chunks.reduce((n, c) => n + c.text.length, 0) / chunks.length || 1;
  const low = chunks.map((c) => (c.title + "\n" + c.heading + "\n" + c.text).toLowerCase());
  const idf = list.map((t) => { const n = low.filter((s) => s.includes(t)).length; return Math.log(1 + (chunks.length - n + 0.5) / (n + 0.5)); });
  return chunks.map((c, i) => {
    let score = 0;
    list.forEach((t, j) => { let f = 0, p = -1; while ((p = low[i].indexOf(t, p + 1)) >= 0 && f < 40) f++; if (f) score += idf[j] * f * 2.2 / (f + 1.2 * (0.25 + 0.75 * c.text.length / avg)); });
    return { ...c, score, cover: coverage(low[i], list) };
  }).filter((c) => c.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
}

export const fill = (tpl, ctx) => String(tpl ?? "").replace(/\{\{\s*([\w.\u3400-\u9fff]+)\s*\}\}/g, (_, p) => { const v = p.split(".").reduce((o, k) => o?.[k], ctx); return v == null ? "" : typeof v === "string" ? v : JSON.stringify(v); });
