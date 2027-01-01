// Markdown 阅读。只生成 React 元素，不插入 HTML，别人写的内容不能在页面里执行脚本。
const React = window.React;
const safe = (u) => /^(https?:|mailto:|#)/i.test(u.trim()) ? u.trim() : null;
function inline(s, k = "") {
  const out = [], re = /(`+)(.+?)\1|!\[([^\]]*)\]\(([^)\s]+)[^)]*\)|\[([^\]]+)\]\(([^)\s]+)[^)]*\)|\*\*(.+?)\*\*|\*([^*\s][^*]*)\*|(https?:\/\/[^\s<>"'）】，。；]+)/g; let i = 0, m, n = 0;
  while ((m = re.exec(s))) {
    if (m.index > i) out.push(s.slice(i, m.index)); const key = k + n++;
    if (m[2]) out.push(<code key={key}>{m[2]}</code>);
    else if (m[4]) { const u = safe(m[4]); out.push(u ? <a key={key} href={u} target="_blank" rel="noreferrer noopener">图：{m[3] || u}</a> : m[3]); }
    else if (m[6] || m[9]) { const u = safe(m[6] || m[9]); out.push(u ? <a key={key} href={u} {...(u[0] === "#" ? {} : { target: "_blank", rel: "noreferrer noopener" })}>{m[5] || m[9]}</a> : m[5]); }
    else if (m[7]) out.push(<b key={key}>{inline(m[7], key)}</b>); else out.push(<em key={key}>{m[8]}</em>);
    i = re.lastIndex;
  }
  out.push(s.slice(i)); return out;
}
export function Markdown({ text, mark }) {
  const L = text.replace(/\r\n?/g, "\n").split("\n"), out = []; let i = 0;
  const hit = (a, b) => mark && a <= mark[1] && b >= mark[0] ? "hit9" : undefined, item = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
  while (i < L.length) {
    const s = L[i], at = i + 1; let m;
    if (!s.trim()) { i++; continue; }
    if ((m = /^\s*(```|~~~)\s*([\w+-]*)/.exec(s))) { const a = ++i; while (i < L.length && !L[i].trim().startsWith(m[1])) i++; out.push(<pre key={at} data-line={at} className={hit(at, i + 1)}><code>{L.slice(a, i).join("\n")}</code></pre>); i++; continue; }
    if ((m = /^(#{1,6})\s+(.*?)\s*#*$/.exec(s))) { const T = "h" + Math.min(6, m[1].length + 1); out.push(<T key={at} data-line={at} className={hit(at, at)}>{inline(m[2])}</T>); i++; continue; }
    if (/^\s*([-*_]\s*){3,}$/.test(s)) { out.push(<hr key={at} />); i++; continue; }
    if (s.includes("|") && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(L[i + 1] || "")) { const cells = (r) => r.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|")), h = cells(s); i += 2; const b = []; while (i < L.length && L[i].includes("|")) b.push(cells(L[i++])); out.push(<div key={at} data-line={at} className={"tb9 " + (hit(at, i) || "")}><table><thead><tr>{h.map((c, j) => <th key={j}>{inline(c)}</th>)}</tr></thead><tbody>{b.map((r, j) => <tr key={j}>{h.map((_, n) => <td key={n}>{inline(r[n] || "")}</td>)}</tr>)}</tbody></table></div>); continue; }
    if (/^\s*>/.test(s)) { const a = i; while (i < L.length && /^\s*>/.test(L[i])) i++; out.push(<blockquote key={at} data-line={at} className={hit(at, i)}>{L.slice(a, i).map((x, j) => <p key={j}>{inline(x.replace(/^\s*>\s?/, ""))}</p>)}</blockquote>); continue; }
    if (item.test(s)) { const num = /^\s*\d/.test(s), rows = []; while (i < L.length && (item.test(L[i]) || (L[i].trim() && /^\s{2,}/.test(L[i])))) { const q = item.exec(L[i]); q ? rows.push([q[1].length, q[3], i + 1]) : (rows[rows.length - 1][1] += " " + L[i].trim()); i++; } const T = num ? "ol" : "ul"; out.push(<T key={at} start={num ? parseInt(s, 10) : undefined}>{rows.map(([d, t, n]) => { const c = /^\[([ xX])\]\s+(.*)$/.exec(t); return <li key={n} data-line={n} className={hit(n, n)} style={d ? { marginLeft: Math.min(4, d / 2) * 16 } : undefined}>{c ? <><input type="checkbox" checked={c[1] !== " "} readOnly aria-label={c[2]} /> {inline(c[2])}</> : inline(t)}</li>; })}</T>); continue; }
    const a = i; while (i < L.length && L[i].trim() && !/^(#{1,6}\s|\s*(```|~~~|>))/.test(L[i]) && !(i > a && item.test(L[i]))) i++; if (i === a) i++; out.push(<p key={at} data-line={at} className={hit(at, i)}>{L.slice(a, i).flatMap((x, j) => j ? [<br key={"b" + j} />, ...inline(x, j + "-")] : inline(x, j + "-"))}</p>);
  }
  return <div className="md9">{out}</div>;
}
