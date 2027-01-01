import video from "./studio/video.txt";
import image from "./studio/image.txt";
import write from "./studio/write.txt";
import taste from "./studio/taste.txt";
import research from "./studio/research.txt";
import media from "./studio/media.txt";
import { Plan } from "./eyes";
const React = window.React, { useState: S, useMemo: M } = React;
const get = (k, d) => { try { return JSON.parse(localStorage.getItem("vckb:" + k)) ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem("vckb:" + k, JSON.stringify(v)); } catch {} };
export const DOCS = [
  { id: "video", n: "AI 视频", t: "从一句话到一集片子", d: "模型怎么选，镜头语言，分镜，关键帧，角色不变脸，动画和短剧，声音，成本，上线备案。", s: video, kit: ["shots"], lib: "dong", eye: "film" },
  { id: "image", n: "AI 生图与设计", t: "立绘、标志、海报、界面", d: "八步流程，画面说明书，四类作品各自怎么做、怎么评、怎么避开一眼 AI 的样子。", s: image, kit: [], lib: "she", eye: "graphic" },
  { id: "write", n: "AI 写作", t: "先有一把尺子", d: "六个刻度量好坏，十二种文体的标准，剧本、对白和镜头描写单独深讲。", s: write, kit: ["taste"], lib: "wen", eye: null },
  { id: "taste", n: "去 AI 味", t: "把只有你知道的放回去", d: "常见 AI 腔对照表，市面上六种解决办法的好处和代价，七步去味，可直接用的提示词。", s: taste, kit: ["taste"], lib: "wen", eye: null },
  { id: "research", n: "科研工具流", t: "选题到回复审稿", d: "每一步用什么、交什么、必须自己核什么。四条能照做的工作流。", s: research, kit: [], lib: "ke", eye: "sci" },
  { id: "media", n: "自媒体运营", t: "哪些套路能用，哪些别碰", d: "平台差别，推荐怎么算，选题、标题、开头、骨架、复盘、报价和合规。", s: media, kit: [], lib: "shang", eye: "biz" },
];
const KITS = { shots: ["分镜表", "填镜头，自动查毛病、算成本、导出提示词"], taste: ["AI 味体检", "贴一段文字，标出可疑的地方"] };
const EYE = { film: "动画与影像", graphic: "平面与品牌", sci: "科研与开放科学", biz: "商业与增长" };
const LIB = { dong: "动画与影像", she: "设计与审美", wen: "文学", ke: "科研", shang: "商业与工作" };
export const studioIndex = () => [
  ...DOCS.map((x) => [x.n, x.d, "工作室手册", "/studio/" + x.id]),
  ...DOCS.flatMap((x) => [...x.s.matchAll(/^## (.*)$/gm)].filter((m) => m[1] !== "资料").map((m) => [m[1], x.n + "手册里的一节", "工作室手册 · " + x.n, "/studio/" + x.id])),
  ...Object.entries(KITS).map(([k, x]) => [x[0], x[1], "工作室工具", "/kit/" + k]),
];

/* 手册用的小排版器：标题、段落、列表、表格、引用、代码块 */
function inline(s, D, k = 0) {
  return s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g).map((x, i) => {
    let m;
    if ((m = /^\*\*(.+)\*\*$/.exec(x))) return <b key={i}>{m[1]}</b>;
    if ((m = /^`(.+)`$/.exec(x))) return <code key={i}>{m[1]}</code>;
    if ((m = /^\[(.+)\]\((.+)\)$/.exec(x))) return m[2].startsWith("/") ? <D key={i} to={m[2]}>{m[1]}</D> : <a key={i} href={m[2]} target="_blank" rel="noreferrer">{m[1]} ↗</a>;
    return x;
  });
}
function Code({ s }) {
  const [ok, Ok] = S(false);
  return <div className="s-code"><button onClick={() => navigator.clipboard?.writeText(s).then(() => { Ok(true); setTimeout(() => Ok(false), 1400); })}>{ok ? "已复制" : "复制"}</button><pre>{s}</pre></div>;
}
function Doc({ s, D }) {
  const out = [], l = s.split("\n");
  for (let i = 0; i < l.length; i++) {
    const x = l[i];
    if (!x.trim()) continue;
    const take = (re) => { const a = []; while (i < l.length && re.test(l[i])) a.push(l[i++]); i--; return a; };
    if (x.startsWith("## ")) out.push(<h2 key={i} id={"s" + i}>{x.slice(3)}</h2>);
    else if (x.startsWith("```")) { const a = []; i++; while (i < l.length && !l[i].startsWith("```")) a.push(l[i++]); out.push(<Code key={i} s={a.join("\n")} />); }
    else if (x.startsWith("|")) { const k = i, a = take(/^\|/).map((r) => r.replace(/^\|\s?|\s?\|\s*$/g, "").split(" | ").map((c) => c.trim())); out.push(<div className="s-tab" key={k}><table><thead><tr>{a[0].map((c, j) => <th key={j}>{inline(c, D)}</th>)}</tr></thead><tbody>{a.length > 1 ? a.slice(1).map((r, n) => <tr key={n}>{a[0].map((_, j) => <td key={j}>{inline((r[j] ?? "").replace(/^\|$/, ""), D)}</td>)}</tr>) : <tr>{a[0].map((_, j) => <td key={j}>　</td>)}</tr>}</tbody></table></div>); }
    else if (/^- /.test(x)) { const k = i; out.push(<ul key={k}>{take(/^- /).map((r, n) => <li key={n}>{inline(r.slice(2), D)}</li>)}</ul>); }
    else if (/^\d+\. /.test(x)) { const k = i; out.push(<ol key={k}>{take(/^\d+\. /).map((r, n) => <li key={n}>{inline(r.replace(/^\d+\. /, ""), D)}</li>)}</ol>); }
    else if (x.startsWith("> ")) out.push(<blockquote key={i}>{inline(x.slice(2), D)}</blockquote>);
    else out.push(<p key={i}>{inline(x, D)}</p>);
  }
  return <div className="s-doc">{out}</div>;
}

export function Studio({ D, id }) {
  const x = DOCS.find((a) => a.id === id);
  if (!x) return (
    <div className="vsite s-hub">
      <section className="ed-box b-head"><h1>工作室</h1><p>制作手册与工具。手册由 AI 起草，文末附参考资料。</p></section>
      <div className="s-docs">{DOCS.map((a) => <D key={a.id} to={"/studio/" + a.id} className="ed-box"><small>{a.n}</small><h2>{a.t}</h2><p>{a.d}</p></D>)}</div>
      <div className="s-kits">{Object.entries(KITS).map(([k, a]) => <D key={k} to={"/kit/" + k} className="ed-box"><h2>{a[0]}</h2><p>{a[1]}</p></D>)}<D to="/kit/plan" className="ed-box"><h2>拼方案</h2><p>从眼界库挑几个效果，得到需求说明和技术方案</p></D></div>
    </div>
  );
  const heads = x.s.split("\n").map((l, i) => (l.startsWith("## ") ? [i, l.slice(3)] : null)).filter(Boolean);
  return (
    <div className="vsite ed-home s-page">
      <aside className="ed-left"><section className="ed-box ed-menu s-toc"><h3>{x.n}</h3>{heads.map(([i, t]) => <button key={i} onClick={() => document.getElementById("s" + i)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" })}>{t}</button>)}</section></aside>
      <article className="ed-box ed-post"><div className="ed-path"><D to="/studio">工作室</D>　/　{x.n}</div><h1>{x.t}</h1><Doc s={x.s} D={D} /></article>
      <aside className="ed-rail">
        {x.kit.length > 0 && <section className="ed-box ed-pane"><h3>边看边做</h3>{x.kit.map((k) => <D key={k} to={"/kit/" + k}>{KITS[k][0]}</D>)}</section>}
        <section className="ed-box ed-pane"><h3>看真人的作品</h3>{x.eye && <D to={"/eyes/" + x.eye}>眼界库：{EYE[x.eye]}</D>}<D to={"/lib/" + x.lib}>书库：{LIB[x.lib]}</D></section>
        <section className="ed-box ed-pane"><h3>其他手册</h3>{DOCS.filter((a) => a !== x).map((a) => <D key={a.id} to={"/studio/" + a.id}>{a.n}</D>)}</section>
      </aside>
    </div>
  );
}

/* ---------- AI 味体检 ---------- */
const big = "赋能|助力|打造|引领|全方位|多维度|底层逻辑|生态圈|闭环|沉浸式|颠覆性?|重塑|范式|抓手|心智|降维打击|一站式|高质量发展|新质".split("|");
const RULES = [
  ["先否定再肯定", /(?:不是|并非|不仅仅?是?|不只是|不再是|不单是)[^。！？\n]{1,32}?(?:而是|更是|而且是|也是)/g, "直接说后半句，再给一个证据"],
  ["三个等长短语", /([\u4e00-\u9fa5]{2,7})[、，]([\u4e00-\u9fa5]{2,7})(?:、|，|和|与|以及)([\u4e00-\u9fa5]{2,7})(?=[，。！；的、]|$)/g, "真有这三样就留着；凑数的，只留最要紧的一个，说细", (m) => m[1].length === m[2].length && m[2].length === m[3].length],
  ["大词", new RegExp(big.join("|"), "g"), "换成看得见的事：到底做了什么"],
  ["填充词", /值得注意的是|不可否认|毫无疑问|总而言之|总的来说|综上所述|在某种程度上|从某种意义上|众所周知|不难发现|需要指出的是|与此同时/g, "删掉，读一遍，意思多半没变"],
  ["空副词", /深度(?=[\u4e00-\u9fa5]{2})|极大地?|显著地?|充分地?|切实|有效地?(?=[\u4e00-\u9fa5]{2})|高效地?|深刻地?/g, "删掉，或者换成数字"],
  ["动词变名词", /(?:进行|实现|开展|完成|得到)了?[^，。\n]{0,8}?(?:优化|提升|改进|分析|探索|突破|升级|整合|创新)/g, "“进行了优化”就是“改了”，再写清改了什么"],
  ["时代开头", /在(?:这个|当今|如今)?[^，。\n]{0,14}(?:时代|背景下|浪潮(?:中|下)?|大环境下)|随着[^，。\n]{2,22}(?:发展|普及|进步|到来|兴起)/g, "从第一件具体的事讲起"],
  ["自问自答", /[^。！？\n]{2,22}？(?=(?:因为|答案|其实|很简单|原因))|为什么呢？?|答案(?:很简单|是)/g, "直接说原因"],
  ["出处含糊", /专家(?:认为|指出|表示)|研究(?:表明|显示|发现)|数据(?:显示|表明)|业内人士|有(?:人|网友)(?:说|表示)/g, "写出是谁、哪一年；找不到就删"],
  ["假人假事", /小明|小红(?!书)|某(?:公司|企业|品牌|知名)|一位用户|某位/g, "换成真有其人其事，没有就不举例"],
  ["结尾拔高", /让我们(?:一起|共同|携手)|未来可期|拭目以待|值得(?:我们)?(?:期待|深思)|开启[^。\n]{0,10}新(?:篇章|时代|征程)|共同见证|更加美好/g, "整句删掉，停在上一句"],
  ["两边讨好", /因人而异|根据(?:自身|个人|实际)(?:的)?情况|各有(?:优劣|利弊|千秋)|没有绝对的/g, "说出你自己会怎么选"],
  ["把情绪直接说出来", /眼含泪光|热泪盈眶|心如刀割|百感交集|露出(?:了)?(?:欣慰|复杂|会心)的[^。，\n]{0,4}|充满(?:了)?(?:希望|力量|感动|期待)|饱经沧桑/g, "写他做了什么动作"],
  ["画面套话", /电影感|史诗级|\b8K\b|超高清|大师级|氛围感(?:拉满)?|高级感|细节拉满/g, "写机位、光从哪来、颜色是什么"],
  ["破折号揭晓", /——/g, "改成逗号或句号"],
  ["加粗冒号列表", /^[ \t]*(?:[-*•]|\d+[.、])?[ \t]*\*\*[^*\n]+\*\*[ \t]*[：:]/gm, "改成一段正常的话"],
  ["表情当标题", /^[ \t#]*\p{Extended_Pictographic}/gmu, "去掉"],
];
const demo = `在这个信息爆炸的时代，如何高效阅读已经成为每个人都必须面对的课题。这款阅读器不仅仅是一个工具，更是你知识生活的贴心伴侣，它将全方位赋能你的学习、工作、生活。

值得注意的是，研究表明，良好的阅读习惯可以显著提升认知能力。小明就是一个很好的例子。为什么呢？因为他每天坚持阅读，实现了自我的全面提升。

总而言之，阅读方式因人而异，适合自己的才是最好的。让我们一起开启阅读新篇章！`;
function scan(t) {
  const hits = [];
  RULES.forEach(([n, re, fix, ok], r) => { for (const m of t.matchAll(re)) if (m[0] && (!ok || ok(m))) hits.push({ a: m.index, b: m.index + m[0].length, r }); });
  hits.sort((p, q) => p.a - q.a || q.b - p.b);
  const keep = []; let end = -1;
  for (const h of hits) if (h.a >= end) { keep.push(h); end = h.b; }
  const len = (s) => s.replace(/\s/g, "").length, sen = t.split(/[。！？!?\n]+/).map(len).filter((n) => n > 1), par = t.split(/\n\s*\n|\n/).map(len).filter((n) => n > 1);
  const cv = (a) => { const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length) / m; };
  const n = len(t), solid = (t.match(/\d+(?:\.\d+)?|[一二三四五六七八九十百千万两]+(?=[个块元米公斤年月日点分秒次条页本岁])|“[^”]{2,}”|《[^》]+》|[A-Z][a-zA-Z]+/g) || []).length;
  const notes = [];
  if (sen.length >= 8 && cv(sen) < 0.38) notes.push(["句子长短太齐", "试着让其中几句只有四五个字"]);
  if (par.length >= 4 && cv(par) < 0.25) notes.push(["每段差不多一样长", "重要的展开写，次要的一句带过"]);
  if (n > 120 && solid / n < 0.008) notes.push(["几乎没有数字、引语和具体名称", "补上时间、地点、数量，或者一句原话"]);
  return { n, hits: keep, notes, sen: sen.length ? Math.round(sen.reduce((a, b) => a + b, 0) / sen.length) : 0, solid };
}
function Taste({ D }) {
  const [t, T] = S(() => get("taste", "")), [msg, Msg] = S(""), r = M(() => scan(t), [t]);
  const by = RULES.map((x, i) => [x, r.hits.filter((h) => h.r === i)]).filter(([, h]) => h.length).sort((a, b) => b[1].length - a[1].length), set = (v) => { T(v); put("taste", v.slice(0, 60000)); };
  const parts = []; let at = 0;
  r.hits.forEach((h, i) => { parts.push(t.slice(at, h.a), <mark key={i} title={RULES[h.r][0] + "：" + RULES[h.r][2]}>{t.slice(h.a, h.b)}</mark>); at = h.b; }); parts.push(t.slice(at));
  const ask = `下面这篇稿子里有这些毛病，请帮我改：
${by.map(([x, h]) => `- ${x[0]}（${h.length} 处，例如“${t.slice(h[0].a, h[0].b)}”）：${x[2]}`).join("\n")}${r.notes.map((x) => `\n- ${x[0]}：${x[1]}`).join("")}

要求，前面的比后面的重要：
1. 不改变事实，不改变我对每件事有多大把握
2. 保留我的口气和故意重复的地方
3. 需要具体例子而我没给的，写【缺例子】，不许编
4. 没问题的段落一个字都不要动
先列出要改的句子和理由，等我同意再给全文。

稿子：
${t}`;
  return (
    <div className="vsite s-kit">
      <section className="ed-box b-head"><h1>AI 味体检</h1><p>标出可疑的写法，由你决定改不改。它只会找线索，判断不了一篇文章是不是 AI 写的，真人也会这样写。文字不会离开你的浏览器。</p></section>
      <div className="s-two">
        <section className="ed-box ed-pad"><textarea aria-label="要检查的文字" rows={16} value={t} onChange={(e) => set(e.target.value)} placeholder="把文章、剧本或提示词贴在这里" /><p className="b-act"><button onClick={() => set(demo)}>放一段例子</button><button onClick={() => set("")}>清空</button><button className="ed-primary" disabled={!t.trim()} onClick={() => navigator.clipboard?.writeText(ask).then(() => { Msg("已复制"); setTimeout(() => Msg(""), 1500); }, () => Msg("复制失败"))}>复制修改要求给 AI</button><span role="status">{msg}</span></p></section>
        <section className="ed-box ed-pad s-res">
          {t.trim() ? <><p className="s-sum"><b>{r.hits.length + r.notes.length}</b> 处线索　{r.n} 字　平均每句 {r.sen} 字　具体信息 {r.solid} 处</p><div className="s-text">{parts}</div></> : <p className="ed-quiet">左边贴上文字，这里会标出来。</p>}
        </section>
      </div>
      {(by.length > 0 || r.notes.length > 0) && <section className="ed-box ed-pad"><h2>怎么改</h2><div className="s-tab"><table><thead><tr><th>毛病</th><th>几处</th><th>原文</th><th>先这样试</th></tr></thead><tbody>{by.map(([x, h]) => <tr key={x[0]}><td><b>{x[0]}</b></td><td>{h.length}</td><td>{[...new Set(h.map((a) => t.slice(a.a, a.b).trim()))].slice(0, 3).join(" ／ ")}</td><td>{x[2]}</td></tr>)}{r.notes.map((x) => <tr key={x[0]}><td><b>{x[0]}</b></td><td>整篇</td><td></td><td>{x[1]}</td></tr>)}</tbody></table></div><p>为什么这些写法招人烦，见<D to="/studio/taste">去 AI 味</D>。</p></section>}
    </div>
  );
}

/* ---------- 分镜表 ---------- */
const SIZE = ["大远景", "远景", "全景", "中景", "近景", "特写", "微距"], MOVE = ["固定", "推近", "拉远", "摇", "移", "跟拍", "升", "降", "手持"];
const lamp = [["大远景", "固定", "夜，崖边的灯塔，窗里一点微光。海面全黑", "海浪，远处一声汽笛", 4, "S01"], ["中景", "固定", "老人趴在窗口，用袖子擦玻璃", "布擦玻璃的声音", 3, "A01 S02"], ["远景", "固定", "隔着玻璃，海上一个小光点往左移动", "汽笛，更近", 3, "S01"], ["近景", "推近", "老人回头，看向头顶的灯", "海浪压低", 2, "A01 S02"], ["特写", "固定", "右手拧灯泡，拧到一半停住。灯没有亮", "金属螺纹摩擦", 4, "A01 P01"], ["全景", "跟拍", "老人拖着一床旧被子走下旋梯", "脚步，喘气", 4, "A01 S03"], ["中景", "手持", "崖边，老人划着火柴，扔向堆起来的被子和椅子", "风声，火柴划响", 4, "A01 S01"], ["大远景", "拉远", "崖顶一堆火，海上的光点停住，慢慢转向", "汽笛两声，长", 6, "S01"]].map(([z, m, a, s, t, e]) => ({ z, m, a, s, t, e }));
const fresh = () => ({ z: "中景", m: "固定", a: "", s: "", t: 3, e: "" });
function lint(l) {
  const w = [];
  l.forEach((x, i) => {
    const n = "镜头 " + (i + 1);
    if (i && l[i - 1].z === x.z) w.push([n, `和上一镜都是${x.z}，接起来会像跳了一下。换个景别`]);
    if (/然后|接着|随后|同时|紧接着|最后/.test(x.a)) w.push([n, "写了不止一个动作，拆成两个镜头"]);
    const v = /希望|绝望|悲伤|孤独|坚定|感动|压抑|温暖|沧桑|震撼|美丽|命运/.exec(x.a); if (v) w.push([n, `“${v[0]}”摄影机拍不到，换成一个动作`]);
    if (/电影感|史诗|8K|高级感|大师/.test(x.a)) w.push([n, "套话不起作用，写清光从哪来、颜色是什么"]);
    if (x.t > 15) w.push([n, "超过 15 秒，多数模型一次出不了，而且观众会走神"]);
    if (x.t < 1) w.push([n, "不到 1 秒，观众看不清"]);
    const say = (x.s.match(/[“"「]([^”"」]+)[”"」]/g) || []).join("").replace(/[“”"「」，。！？、\s]/g, "").length; if (say && say / x.t > 5) w.push([n, `台词 ${say} 个字，${x.t} 秒念不完`]);
    if (!x.a.trim()) w.push([n, "还没写画面"]);
  });
  if (l.length > 3 && !l.some((x) => /远景|全景/.test(x.z))) w.push(["整场", "没有远景或全景，观众不知道人在哪儿"]);
  if (l.length > 4 && l.filter((x) => x.m === "推近").length / l.length > 0.4) w.push(["整场", "推近用得太多，这是最常见的 AI 视频毛病"]);
  return w;
}
function Shots({ D }) {
  const init = () => get("shots", { t: "", r: "9:16", k: 4, g: 5, p: 0, l: [fresh()] });
  const [o, O] = S(init), [msg, Msg] = S(""), l = o.l, up = (n) => O((c) => { const v = { ...c, ...n }; put("shots", v); return v; }), row = (i, n) => up({ l: l.map((x, j) => (j === i ? { ...x, ...n } : x)) });
  const move = (i, d) => { const n = [...l], j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; up({ l: n }); };
  const sum = l.reduce((a, x) => a + (+x.t || 0), 0), gen = l.length * o.k * o.g, w = lint(l), no = (i) => String(i + 1).padStart(2, "0"), say = (t) => { Msg(t); setTimeout(() => Msg(""), 1600); };
  const one = (x, i) => `【镜号 ${no(i)}】${x.t} 秒，${o.r}\n景别机位：${x.z}，${x.m === "固定" ? "机位固定" : x.m}\n画面：${x.a}\n声音：${x.s || "只有环境声"}\n参考素材：${x.e || "无"}\n不要：字幕，水印，人物看镜头，多余的手，漂浮光斑`;
  let at = 0;
  const multi = `${o.r}，共 ${sum} 秒，${l.length} 个镜头，人物和场景以参考图为准。\n` + l.map((x, i) => { const a = at; at += +x.t || 0; return `镜头${i + 1}（${a}-${at}秒）${x.z}，${x.m}。${x.a}。声音：${x.s || "环境声"}`; }).join("\n");
  const csv = "\ufeff镜号,景别,运动,画面,台词与声音,秒数,资产编号\n" + l.map((x, i) => [no(i), x.z, x.m, x.a, x.s, x.t, x.e].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const copy = (t, m) => navigator.clipboard?.writeText(t).then(() => say(m), () => say("复制失败"));
  const save = () => { const u = URL.createObjectURL(new Blob([csv], { type: "text/csv" })), a = document.createElement("a"); a.href = u; a.download = (o.t || "分镜表") + ".csv"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); };
  return (
    <div className="vsite s-kit">
      <section className="ed-box b-head"><h1>分镜表</h1><p>按镜头记录景别、时长、动作与台词。支持导出 CSV。</p></section>
      <section className="ed-box ed-pad s-top">
        <label>片名<input value={o.t} onChange={(e) => up({ t: e.target.value })} placeholder="守灯人" /></label>
        <label>画幅<select value={o.r} onChange={(e) => up({ r: e.target.value })}>{["9:16", "16:9", "2.39:1", "1:1", "4:3"].map((x) => <option key={x}>{x}</option>)}</select></label>
        <label>每镜候选<input type="number" min={1} max={20} value={o.k} onChange={(e) => up({ k: Math.max(1, +e.target.value || 1) })} /></label>
        <label>每条秒数<input type="number" min={1} max={60} value={o.g} onChange={(e) => up({ g: Math.max(1, +e.target.value || 1) })} /></label>
        <label>每秒单价<input type="number" min={0} step="0.01" value={o.p} onChange={(e) => up({ p: Math.max(0, +e.target.value || 0) })} /></label>
        <p><b>{sum}</b> 秒成片　{l.length} 个镜头　要生成 <b>{gen}</b> 秒{o.p > 0 && <>　约 <b>{(gen * o.p).toFixed(2)}</b> 元</>}</p>
      </section>
      <div className="s-board">
        <div>
          {l.map((x, i) => (
            <section className="ed-box s-shot" key={i}>
              <div className="no"><b>{no(i)}</b><button aria-label="上移" disabled={!i} onClick={() => move(i, -1)}>↑</button><button aria-label="下移" disabled={i === l.length - 1} onClick={() => move(i, 1)}>↓</button></div>
              <div className="bd">
                <div className="r"><select aria-label="景别" value={x.z} onChange={(e) => row(i, { z: e.target.value })}>{SIZE.map((v) => <option key={v}>{v}</option>)}</select><select aria-label="运动" value={x.m} onChange={(e) => row(i, { m: e.target.value })}>{MOVE.map((v) => <option key={v}>{v}</option>)}</select><input aria-label="秒数" type="number" min={0.5} step={0.5} value={x.t} onChange={(e) => row(i, { t: +e.target.value || 0 })} />秒<input aria-label="资产编号" className="as" value={x.e} placeholder="角色、场景编号" onChange={(e) => row(i, { e: e.target.value })} /></div>
                <textarea aria-label="画面" rows={2} value={x.a} placeholder="画面里看得见的一个动作" onChange={(e) => row(i, { a: e.target.value })} />
                <input aria-label="台词与声音" value={x.s} placeholder="台词放在“”里，或者写声音" onChange={(e) => row(i, { s: e.target.value })} />
              </div>
              <div className="op"><button onClick={() => up({ l: [...l.slice(0, i + 1), { ...x }, ...l.slice(i + 1)] })}>复制一镜</button><button disabled={l.length < 2} onClick={() => up({ l: l.filter((_, j) => j !== i) })}>删除</button></div>
            </section>
          ))}
          <p className="b-act"><button className="ed-primary" onClick={() => up({ l: [...l, fresh()] })}>＋ 加一个镜头</button><button onClick={() => { if (l.some((x) => x.a) && !confirm("会替换现在的内容，继续吗？")) return; up({ t: "守灯人", l: lamp }); }}>放入例子：守灯人</button></p>
        </div>
        <aside>
          <section className="ed-box ed-pane"><h3>检查<small>{w.length ? w.length + " 处" : "没有明显问题"}</small></h3>{w.slice(0, 12).map(([a, b], i) => <p key={i}><b>{a}</b>　{b}</p>)}</section>
          <section className="ed-box ed-pane s-exp"><h3>导出</h3><button onClick={() => copy(l.map(one).join("\n\n"), "已复制逐镜说明")}>逐镜说明书</button><button onClick={() => copy(multi, "已复制多镜头版")}>多镜头连写版</button><button onClick={save}>下载 CSV 表格</button><p role="status">{msg}</p></section>
          <section className="ed-box ed-pane"><h3>怎么填</h3><D to="/studio/video">镜头语言和说明书</D><D to="/studio/write">把形容词翻译成动作</D></section>
        </aside>
      </div>
    </div>
  );
}
export const Kit = ({ D, id }) => (id === "plan" ? <Plan D={D} /> : id === "shots" ? <Shots D={D} /> : id === "taste" ? <Taste D={D} /> : <Studio D={D} />);
