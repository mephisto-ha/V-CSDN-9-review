import wen1 from "./lib/wen1.txt";
import { cards } from "./lib/cards";
import { links, shelf } from "./lib/links";
import { checked } from "./lib/checked";
const React = window.React, { useState: S, useMemo: M, useRef: R, useEffect: E } = React;
const get = (k, d) => { try { return JSON.parse(localStorage.getItem("vckb:" + k)) ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem("vckb:" + k, JSON.stringify(v)); return true; } catch { return false; } };

/* 每个领域围着一个绕不开的取舍来排：q 是那个问题，parts 是把它拆开后的四步 */
export const FIELDS = {
  wen: { n: "文学", q: "视角、时间与信息的安排", parts: ["谁在说，他知道多少", "写什么，不写什么", "句子怎么走", "怎么改，怎么判断好坏"] },
  hua: { n: "绘画与书法", q: "观察、构图、用笔与评判", parts: ["先看懂", "怎么摆", "怎么下笔", "毛病和评判"] },
  dong: { n: "动画与影像", q: "关键帧、镜头、叙事与制作流程", parts: ["动起来", "讲清楚", "故事的骨架", "一部片子怎么做完"] },
  she: { n: "设计与审美", q: "可用性、字体、版式与案例", parts: ["可用性", "视觉", "字体、版式与说明", "案例积累"] },
  you: { n: "游戏", q: "规则、手感、关卡与复盘", parts: ["规则和选择", "手感和实现", "关卡和叙事", "做完和复盘"] },
  ke: { n: "科研", q: "选题、查证、实验与写作", parts: ["选什么题", "读和查证", "实验和统计", "写出来"] },
  shang: { n: "商业与工作", q: "生意模式、核算、组织与复盘", parts: ["看清生意", "算账和取舍", "把人组织起来", "出错以后"] },
  ji: { n: "技术书架", q: "官方文档、论文与原作者教程", parts: [] },
};
export const fieldOf = { write: "wen", art: "hua", film: "dong", anim: "dong", ui: "she", game: "you", unity: "you", ue: "you", research: "ke", sci: "ke", biz: "shang", career: "shang", plan: "shang" };
const KIND = { 文: "文章", 访: "访谈", 影: "影片", 课: "书和课", 库: "资料库", 练: "资料" };

const texts = wen1.split("\n===\n").map((b) => {
  const [h, body] = b.split("\n---\n"), x = { f: "wen", look: [], body: body.trim() };
  for (const l of h.split("\n")) {
    const m = /^@(\w+) (.*)$/.exec(l);
    if (!m) continue;
    if (m[1] === "look") x.look.push(m[2]); else x[{ id: "id", t: "t", by: "by", y: "era", k: "kind", p: "p", ck: "ck", from: "from", src: "src" }[m[1]]] = m[2];
  }
  x.p = +x.p; x.ck = +x.ck;
  const [sn, su] = x.src.split("|");
  x.sn = sn; x.url = su.includes("wikisource") ? find(x.t) : su;
  return x;
});
function find(q) { return "https://zh.wikisource.org/w/index.php?search=" + encodeURIComponent(q); }
const deck = cards.map(([id, f, p, t, by, era, kind, q, look]) => ({ id, f, p, t, by, era, kind, look, url: /^https?:/.test(q) ? q : find(q), sn: /gutenberg/.test(q) ? "古登堡计划" : /archive\.org/.test(q) ? "互联网档案馆" : /^https?:/.test(q) ? "英文维基文库" : "维基文库" }));
const all = [...texts, ...deck];
const mine = () => get("mine", []);
const own = (id) => get("own", {})[id];
const words = (s) => s.replace(/\s/g, "").length;
const outer = Object.values(links).reduce((a, b) => a + b.length, 0) + shelf.reduce((a, b) => a + b[2].length, 0);
export const libIndex = () => [
  ...all.map((x) => [x.t, x.by + " · " + x.kind + " · " + x.look[0], "书库 · " + FIELDS[x.f].n, "/read/" + x.id]),
  ...Object.entries(FIELDS).map(([k, x]) => [x.n + "书库", x.q, "书库", "/lib/" + k]),
  ...Object.entries(links).flatMap(([k, a]) => a.map((x) => [x[2], x[3] + " · " + x[6], "书库 · " + FIELDS[k].n, "/lib/" + k])),
];
const Out = ({ u, children, ...p }) => <a href={u} target="_blank" rel="noreferrer" {...p}>{children} ↗</a>;
/* 书签样子的竖排封面 */
const Slip = ({ x, D, on }) => {
  const en = /^[\x00-\x7f]/.test(x.t), t = en ? x.t.split(":")[0] : x.t.replace(/（.*）/, "").slice(0, 13);
  return <D to={"/read/" + x.id} title={x.t} className={"b-slip" + (on ? " on" : "") + (en ? " en" : "")}><b>{t}</b><i>{en ? x.by.split(" ").at(-1) : x.by.split("、")[0]}</i></D>;
};

function Paste({ x, done }) {
  const [v, V] = S(""), [m, Msg] = S(""), f = R();
  /* 古登堡的旧文件每行会硬断开，这里接回去 */
  const clean = (s) => {
    const l = s.replace(/\r/g, "").split("\n").map((a) => a.trim()).filter(Boolean), open = l.filter((a) => !/[。！？”’」』：；…—.!?"')]$/.test(a)).length;
    if (l.length < 8 || open / l.length < 0.5) return l.join("\n");
    return l.reduce((r, a) => { const p = r.at(-1); if (p && !/[。！？”」』.!?"]$/.test(p)) r[r.length - 1] = p + (/[a-z,;]$/i.test(p) ? " " : "") + a; else r.push(a); return r; }, []).join("\n");
  };
  const save = () => {
    const t = clean(v);
    if (words(t) < 10) return Msg("内容太短了。");
    if (words(t) > 400000) return Msg("太长了，请只贴要读的章节。");
    if (!put("own", { ...get("own", {}), [x.id]: t })) return Msg("浏览器存不下了，请只贴要读的章节。");
    done();
  };
  return (
    <div className="b-paste">
      <h2>把原文放进来</h2>
      <p>粘贴的文本保存在本机，支持离线阅读和竖排。</p>
      <p><Out u={x.url} className="b-go">去看原文（{x.sn}）</Out></p>
      <textarea aria-label="原文" rows={7} value={v} onChange={(e) => V(e.target.value)} placeholder="粘贴原文，或者选一个 txt 文件" />
      <p className="b-act"><button className="ed-primary" onClick={save}>开始读</button><button onClick={() => f.current.click()}>选 txt 文件</button><input ref={f} hidden type="file" accept=".txt,.md,text/plain" onChange={async (e) => { const a = e.target.files[0]; if (a) V((await a.text()).slice(0, 900000)); e.target.value = ""; }} /><span role="status">{m}</span></p>
    </div>
  );
}

export function Reader({ D, id, image, W }) {
  const [, again] = S(0), user = mine().find((a) => a.id === id), x = user ?? all.find((a) => a.id === id);
  const [look, setLook] = S(() => get("rd", { font: "song", size: 19, v: false })), box = R();
  const body = x ? own(id) ?? x.body : null;
  const set = (k, v) => setLook((o) => { const n = { ...o, [k]: v }; put("rd", n); return n; });
  const paras = M(() => (body ? body.split("\n").filter((a) => a.trim()).map((p) => (p.startsWith("# ") ? { h: p.slice(2) } : { s: p.match(/[^。！？!?.]+[。！？!?.]*[”’」』"')]*|[。！？!?.]+/g) || [p] })) : []), [body]);
  E(() => { if (look.v && box.current) box.current.scrollLeft = 0; }, [look.v, id]);
  if (!x) return <div className="vsite ed-section"><div className="ed-box ed-pad"><h1>没有这一篇</h1><p><D to="/lib">回书库</D></p></div></div>;
  const F = FIELDS[x.f] ?? FIELDS.wen, group = all.filter((a) => a.f === x.f && a.p === x.p && a.id !== id);
  const total = body ? words(body) : 0;
  const art = { shanshuixun: 1, banqiao: 6, yanzhu: 6, huaji: 6, huashanshui: 0, morris: 10 }[id];
  return (
    <div className="vsite ed-reading b-read">
      <article className="ed-box ed-post">
        <div className="ed-path"><D to="/lib">书库</D>　/　<D to={"/lib/" + (x.f ?? "wen")}>{F.n}</D>{x.p ? `　/　${F.parts[x.p - 1]}` : ""}</div>
        <h1>{x.t}</h1>
        <p className="ed-lead">{[x.by, x.era, x.kind, x.from, body && total.toLocaleString("en-US") + " 字"].filter(Boolean).join("　·　")}</p>
        {body ? (
          <>
            <div className="b-bar" role="toolbar" aria-label="阅读设置">
              <span className="seg"><button aria-pressed={!look.v} onClick={() => set("v", false)}>横排</button><button aria-pressed={look.v} onClick={() => set("v", true)}>竖排</button></span>
              <span className="seg">{[["song", "宋"], ["kai", "楷"], ["hei", "黑"]].map(([k, n]) => <button key={k} aria-pressed={look.font === k} onClick={() => set("font", k)}>{n}</button>)}</span>
              <button aria-label="字小一点" onClick={() => set("size", Math.max(15, look.size - 1))}>A−</button>
              <button aria-label="字大一点" onClick={() => set("size", Math.min(30, look.size + 1))}>A＋</button>
            </div>
            <div ref={box} className={`b-body f-${look.font}${look.v ? " v" : ""}`} style={{ fontSize: look.size }}>
              {paras.map((p, i) => p.h ? <h2 key={i}>{p.h}</h2> : (
                <p key={i}>{p.s.join("")}</p>
              ))}
            </div>
            <div className="ed-source">{user ? "你自己导入的文章，只存在这台设备。" : own(id) ? <>你粘贴的原文，只存在这台设备。　<button className="link" onClick={() => { const o = get("own", {}); delete o[id]; put("own", o); again((n) => n + 1); }}>换一份</button></> : x.ck === 2 ? <>文字对照过{x.sn}。　<Out u={x.url}>原书</Out></> : <>按通行本录入，还没有逐字校勘，引用前请核对原书。　<Out u={x.url}>查原书</Out></>}</div>
          </>
        ) : <Paste x={x} done={() => again((n) => n + 1)} />}
      </article>
      <aside>
        {art !== undefined && <section className="ed-box ed-pane"><h3>对着画读</h3><D to={"/art/" + W[art].slug} className="ed-cover"><img src={image(W[art])} alt={W[art].name} /><b>{W[art].maker}《{W[art].name}》</b><small>看局部标注</small></D></section>}
        {x.look?.length > 0 && <section className="ed-box ed-pane b-look"><h3>读的时候看</h3>{x.look.map((l) => <p key={l}>{l}</p>)}</section>}
        {group.length > 0 && <section className="ed-box ed-pane"><h3>{F.parts[x.p - 1]}<D to={"/lib/" + x.f}>全部 ›</D></h3>{group.slice(0, 7).map((a) => <D key={a.id} to={"/read/" + a.id}>{a.t}</D>)}</section>}
        {!user && <p className="ed-quiet b-note">导读由本站整理。</p>}
      </aside>
    </div>
  );
}

function Add({ D }) {
  const [on, On] = S(false), [t, setT] = S(""), [by, setBy] = S(""), [f, setF] = S("wen"), [id] = S(() => "mine" + Date.now().toString(36)), [list, L] = S(mine);
  const save = () => { const n = [{ id, t: t.trim(), by: by.trim(), f, look: [], url: "" }, ...list].slice(0, 200); put("mine", n); location.hash = "read-" + id; };
  return (
    <section className="ed-box ed-pad b-mine">
      <h3>我的文章</h3>
      {list.length > 0 && <div className="b-list">{list.map((a) => <span key={a.id}><D to={"/read/" + a.id}>{a.t}{a.by && "　" + a.by}</D><button aria-label={"删除 " + a.t} onClick={() => { const n = list.filter((b) => b.id !== a.id), o = get("own", {}); delete o[a.id]; put("own", o); put("mine", n); L(n); }}>删除</button></span>)}</div>}
      {!on ? <p>可以导入自己的文章。　<button className="ed-primary" onClick={() => On(true)}>＋ 导入一篇</button></p> : (
        <>
          <p className="b-act"><input aria-label="篇名" placeholder="篇名" maxLength={60} value={t} onChange={(e) => setT(e.target.value)} /><input aria-label="作者" placeholder="作者" maxLength={40} value={by} onChange={(e) => setBy(e.target.value)} /><select aria-label="领域" value={f} onChange={(e) => setF(e.target.value)}>{Object.entries(FIELDS).filter(([k]) => k !== "ji").map(([k, a]) => <option key={k} value={k}>{a.n}</option>)}</select></p>
          {t.trim() ? <Paste x={{ id, url: find(t), sn: "维基文库搜索" }} done={save} /> : <p className="ed-quiet">先写篇名。</p>}
        </>
      )}
    </section>
  );
}

export function Library({ D, id, F: lec }) {
  const f = FIELDS[id] ? id : null;
  if (!f) return <Hall D={D} />;
  return f === "ji" ? <Shelf D={D} /> : <Field key={f} D={D} f={f} lec={lec} />;
}
const Side = ({ D, f }) => (
  <aside className="ed-left"><section className="ed-box ed-menu"><h3>书库</h3>{[["", "全部"], ...Object.entries(FIELDS).map(([k, x]) => [k, x.n])].map(([k, n]) => <D key={k} to={"/lib" + (k && "/" + k)} aria-current={k === (f ?? "") ? "page" : undefined}>{n}<small>{k === "" ? "" : k === "ji" ? shelf.reduce((a, b) => a + b[2].length, 0) : all.filter((x) => x.f === k).length + links[k].length}</small></D>)}</section></aside>
);
const Mark = ({ u }) => (checked.has(u) ? <span className="b-ok" title="2026-12-27 查到过该页或同站页面">✓</span> : null);
const Row = ({ l }) => (
  <div className="b-row">
    <div><h4><Out u={l[5]}>{l[2]}</Out><Mark u={l[5]} /></h4><p>{l[6]}</p></div>
    <small><i>{KIND[l[1]]}</i>{l[4] === "中" ? "中文" : l[4] === "英" ? "英文" : l[4] === "日" ? "日文" : l[4] === "中英" ? "中英" : "多语"}<br />{l[3]}</small>
  </div>
);
function Field({ D, f, lec }) {
  const X = FIELDS[f], [k, K] = S("all"), mineT = all.filter((x) => x.f === f), out = links[f], kinds = [...new Set(out.map((l) => l[1]))];
  const lecture = { wen: "writing", hua: "painting", she: "design", you: "game", ke: "research", shang: "business" }[f], t = lec.find((x) => x.id === lecture);
  return (
    <div className="vsite ed-home b-lib">
      <Side D={D} f={f} />
      <div>
        <section className="ed-box b-head"><h1>{X.n}</h1><p className="b-q">{X.q}</p></section>
        <div className="ed-box b-tabs"><div className="ed-tabs">{[["all", "全部"], ["read", "原著"], ...kinds.map((a) => [a, KIND[a]])].map(([a, n]) => <button key={a} aria-pressed={k === a} onClick={() => K(a)}>{n}</button>)}</div></div>
        {X.parts.map((n, i) => {
          const a = k === "all" || k === "read" ? mineT.filter((x) => x.p === i + 1) : [], b = k === "read" ? [] : out.filter((l) => l[0] === i + 1 && (k === "all" || l[1] === k));
          if (!a.length && !b.length) return null;
          return (
            <section className="ed-box b-part" key={n}>
              <h2><i>{i + 1}</i>{n}</h2>
              {a.length > 0 && <div className="b-shelf">{a.map((x) => <Slip key={x.id} x={x} D={D} on={!!(x.body || own(x.id))} />)}</div>}
              {b.map((l) => <Row key={l[5]} l={l} />)}
            </section>
          );
        })}
        <p className="ed-quiet b-note">深色书签打开就能读全文，浅色书签要先从原站粘贴一次。带 ✓ 的外部链接，2026-12-27 在搜索结果里查到过该页或同站页面；其余凭记忆登记，还没逐个核对。</p>
      </div>
      <aside className="ed-rail">
        <section className="ed-box ed-pane"><h3>先读这几篇</h3>{mineT.slice(0, 6).map((x, i) => <D key={x.id} to={"/read/" + x.id}><em>{i + 1}</em>{x.t.replace(/（.*）/, "")}</D>)}</section>
        {(f === "hua" || f === "she") && <section className="ed-box ed-pane"><h3>看原作</h3><D to="/art">馆藏作品解析，12 件</D><D to="/design">商业设计案例，31 个</D></section>}
        {t && <section className="ed-box ed-pane"><h3>站内讲义</h3><D to={"/topic/" + t.id}>{t.title}</D><D to={"/review/" + t.id}>审稿案例</D><small className="ed-quiet">AI 起草，供对照，不当范文。</small></section>}
      </aside>
    </div>
  );
}
function Shelf({ D }) {
  return (
    <div className="vsite ed-home b-lib two">
      <Side D={D} f="ji" />
      <div>
        <section className="ed-box b-head"><h1>技术书架</h1><p className="b-q">{FIELDS.ji.q}</p></section>
        <section className="ed-box b-tech">{shelf.map(([n, id, l]) => <div key={id}><h3><D to={"/learn/" + id}>{n}</D></h3><ul>{l.map(([t, u]) => <li key={u}><Out u={u}>{t}</Out><Mark u={u} /></li>)}</ul></div>)}</section>
        <p className="ed-quiet b-note">每个方向先放官方或作者本人维护的。课程学到第二阶段再来读，效率最高。</p>
      </div>
    </div>
  );
}
function Hall({ D }) {
  const n = texts.length, m = deck.length;
  return (
    <div className="vsite b-hall">
      <section className="ed-box b-head"><h1>书库</h1><p>收录 {m} 篇作品导读、{outer} 条外部资料。可离线阅读的原文共 {n} 篇。</p></section>
      {Object.entries(FIELDS).map(([k, x]) => (
        <section className="ed-box b-wing" key={k}>
          <div><h2><D to={"/lib/" + k}>{x.n}</D></h2><p>{x.q}</p><small>{k === "ji" ? shelf.length + " 个方向" : `原著 ${all.filter((a) => a.f === k).length}　外部 ${links[k].length}`}</small></div>
          {k === "ji" ? <div className="b-chips">{shelf.slice(0, 14).map(([a]) => <D key={a} to="/lib/ji">{a}</D>)}</div> : <div className="b-shelf">{all.filter((a) => a.f === k).slice(0, 11).map((a) => <Slip key={a.id} x={a} D={D} on={!!(a.body || own(a.id))} />)}</div>}
        </section>
      ))}
      <Add D={D} />
    </div>
  );
}

/* 首页的一段：左边是画，右边是竖排书签 */
export function LandingShelf({ D }) {
  return (
    <section className="l-lib">
      <D to="/art/moon" className="p"><img src={window.__ART[44638]} alt="马远《月下赏梅图》" loading="lazy" /></D>
      <div>
        <h2>看高手怎么做取舍</h2>
          <p>{all.length} 篇作品导读 · {outer} 条外部资料</p>
        <div className="b-shelf">{["guxiang", "kongyiji", "shanshuixun", "jiegou", "yuanye", "dama", "huozhi"].map((id) => all.find((a) => a.id === id)).map((x) => <Slip key={x.id} x={x} D={D} on={!!x.body} />)}</div>
        <D to="/lib" className="l-b">进书库</D>
      </div>
    </section>
  );
}