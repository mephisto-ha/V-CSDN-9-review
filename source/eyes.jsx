import a from "./eyes/a.txt";
import b from "./eyes/b.txt";
import c from "./eyes/c.txt";
const React = window.React, { useState: S, useMemo: M, useEffect: E } = React;
const get = (k, d) => { try { return JSON.parse(localStorage.getItem("vckb:" + k)) ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem("vckb:" + k, JSON.stringify(v)); } catch {} };

export const DIRS = (a + "\n" + b + "\n" + c).split(/^# /m).slice(1).map((s) => {
  const l = s.trim().split("\n"), [id, n] = l[0].split("|"), d = { id, n, ask: [], arch: "", items: [] };
  for (const x of l.slice(1)) {
    if (x.startsWith("ask: ")) d.ask = x.slice(5).split("|");
    else if (x.startsWith("arch: ")) d.arch = x.slice(6);
    else if (x.startsWith("- ")) { const [t, u, why, need] = x.slice(2).split("|"); d.items.push({ k: id + "/" + t, d: id, t, u, why, need: need.split("、") }); }
  }
  return d;
});
const all = DIRS.flatMap((d) => d.items), byId = Object.fromEntries(DIRS.map((d) => [d.id, d]));
/* 课程方向对应哪几个眼界方向 */
export const dirsOf = { c: ["sys", "hw"], cpp: ["sys", "game"], python: ["ml", "backend"], js: ["web", "viz"], ts: ["web", "ui"], rust: ["sys", "cli"], java: ["backend", "db"], linux: ["cli", "sys"], sec: ["sec"], webdev: ["web", "ui"], db: ["db", "viz"], hw: ["hw"], ml: ["ml"], aiapp: ["ai"], anim: ["film"], game: ["game"], art: ["graphic"], eng: ["cli", "backend"], csbase: ["sys"], research: ["sci", "viz"], career: ["biz", "ui"], biz: ["biz"], mathai: ["ml", "viz"], dl: ["ml"], llm: ["ai", "ml"], mlsys: ["ml", "sys"], pyweb: ["backend"], app: ["mobile", "ui"], unity: ["game"], ue: ["game"], ui: ["ui", "graphic"], film: ["film"], sci: ["sci"], write: ["graphic"], vibe: ["ai", "web"] };
/* 一项技术该学哪门课 */
const LEARN = [[/Rust/, "rust", "Rust"], [/C\+\+|CUDA|Metal|SIMD|GPU/, "cpp", "C++"], [/^C$|内核|虚拟|系统调用|编译|字节码|分配器/, "csbase", "计算机基础"], [/SQL|数据库|索引|分片|列存|键值|日志复制|存储/, "db", "数据库"], [/TypeScript|React|Next|Svelte|Astro|JS|Canvas|WebGL|SVG|D3|Three|CSS|HTML|PWA|滚动|浏览器|MDX|Deck/i, "webdev", "网页开发"], [/PyTorch|训练|注意力|扩散|对比学习|微分|计算图|检测/, "dl", "深度学习"], [/提示|智能体|检索|模型|向量|上下文|转写|评测/, "llm", "大语言模型"], [/STM32|ESP32|AVR|传感|步进|电机|PID|LoRa|射频|固件|双核|机器视觉/, "hw", "单片机"], [/^Go|终端|shell|Docker|容器|KVM|SSH|WireGuard/, "linux", "Linux"], [/加密|密钥|协议$|沙箱|漏洞|权限/, "sec", "网络安全"], [/Python|FastAPI|队列|接口|幂等|限流|事务|推送|实时|同步|支付/, "pyweb", "后端"], [/手势|原生|Swift|小组件|触感|灵动岛/, "app", "移动应用"], [/关卡|物理引擎|对象池|着色器|像素|随机种子|数值|状态机/, "game", "游戏"], [/动画|定格|分镜|帧|剪接|构图|镜头/, "anim", "动画"], [/网格|字体|版式|标志|排版|图标|色彩|留白|规范/, "art", "平面与绘画"], [/增长|订阅|会员|供应链|定价|用户分层|推荐|游戏化/, "biz", "商业"]];
const learn = (n) => LEARN.find(([re]) => re.test(n));

function useWant() {
  const [w, W] = S(() => get("want", []));
  const set = (n) => { W(n); put("want", n); };
  return [w, (k) => set(w.includes(k) ? w.filter((x) => x !== k) : [...w, k]), () => set([])];
}
const Out = ({ u, children }) => <a href={u} target="_blank" rel="noreferrer">{children} ↗</a>;
const Bar = ({ D, w, clear }) => w.length ? <div className="e-bar" role="status"><b>已选 {w.length} 个</b><button onClick={clear}>清空</button><D to="/kit/plan">拼成方案</D></div> : null;
const Card = ({ x, on, flip, tag, dir }) => (
  <article className={"e-card" + (on ? " on" : "")}>
    <h3><Out u={x.u}>{x.t}</Out>{dir && <small>{byId[x.d].n}</small>}</h3>
    <p>{x.why}。</p>
    <div>{x.need.map((n) => <button key={n} onClick={() => tag(n)}>{n}</button>)}</div>
    <button className="want" aria-pressed={on} onClick={flip}>{on ? "✓ 已选" : "想要这个"}</button>
  </article>
);
const Side = ({ D, id }) => <aside className="ed-left"><section className="ed-box ed-menu"><h3>眼界库</h3><D to="/eyes" aria-current={!id ? "page" : undefined}>全部</D>{DIRS.map((d) => <D key={d.id} to={"/eyes/" + d.id} aria-current={d.id === id ? "page" : undefined}>{d.n}<small>{d.items.length}</small></D>)}</section></aside>;

export function Eyes({ D, id }) {
  const [w, flip, clear] = useWant(), [q, Q] = S("");
  E(() => Q(""), [id]);
  const d = byId[id], s = q.trim().toLowerCase();
  const hit = s ? all.filter((x) => (x.t + x.why + x.need.join(" ")).toLowerCase().includes(s)) : d ? d.items : [];
  const tag = (n) => { const many = all.filter((x) => x.need.join(" ").includes(n)).length > 1; Q(many || n.length < 3 || !/^[\u4e00-\u9fa5]/.test(n) ? n : n.slice(0, 2)); scrollTo(0, 0); };
  return (
    <div className="vsite ed-home b-lib two">
      <Side D={D} id={d?.id} />
      <div>
        <section className="ed-box b-head e-head">
          <h1>{d ? d.n : "眼界库"}</h1>
          <p>{d ? "本方向收录的作品，以及不用 AI 时各自需要的技术。" : `${DIRS.length} 个方向，${all.length} 个作品。每条写明具体的处理方式，以及不用 AI 时需要的技术。勾选后可以合成一份需求。网址和说明凭记忆整理，还没有逐个核对。`}</p>
          <input type="search" value={q} onChange={(e) => Q(e.target.value)} placeholder="搜作品、效果或技术，例如：WebGL、离线、留白" aria-label="搜索眼界库" />
        </section>
        {s ? (
          <><p className="ed-quiet b-note">“{q}”找到 {hit.length} 个。<button className="link" onClick={() => Q("")}>清除</button></p><div className="e-grid">{hit.map((x) => <Card key={x.k} x={x} dir on={w.includes(x.k)} flip={() => flip(x.k)} tag={tag} />)}</div></>
        ) : d ? (
          <>
            <section className="ed-box e-frame"><div><h2>先想清楚</h2><ol>{d.ask.map((x) => <li key={x}>{x}</li>)}</ol></div><div><h2>不用 AI 时怎么搭</h2><p>{d.arch}</p></div></section>
            <div className="e-grid">{hit.map((x) => <Card key={x.k} x={x} on={w.includes(x.k)} flip={() => flip(x.k)} tag={tag} />)}</div>
          </>
        ) : (
          <div className="e-dirs">{DIRS.map((x) => <D key={x.id} to={"/eyes/" + x.id} className="ed-box"><h2>{x.n}<small>{x.items.length}</small></h2><p>{x.items.slice(0, 7).map((i) => i.t).join("　")}</p></D>)}</div>
        )}
        <p className="ed-quiet b-note">网址和说明凭记忆整理，还没有逐个打开核对，发现打不开的可以直接搜名字。</p>
      </div>
      <Bar D={D} w={w} clear={clear} />
    </div>
  );
}

export function Plan({ D }) {
  const [w, flip, clear] = useWant();
  const items = w.map((k) => all.find((x) => x.k === k)).filter(Boolean), dirs = [...new Set(items.map((x) => x.d))].map((i) => byId[i]);
  const [f, F] = S(() => get("planform", { what: "", who: "", done: "", not: "", a: {} })), [tab, T] = S("ai"), [msg, Msg] = S("");
  const set = (k, v) => F((o) => { const n = { ...o, [k]: v }; put("planform", n); return n; });
  const need = M(() => { const m = new Map(); items.forEach((x) => x.need.forEach((n) => m.set(n, [...(m.get(n) ?? []), x.t]))); return [...m].sort((p, q) => q[1].length - p[1].length); }, [w]);
  const course = [...new Map(need.map(([n]) => learn(n)).filter(Boolean).map(([, id, n]) => [id, n]))];
  if (!items.length) return <div className="vsite ed-section"><div className="ed-box ed-pad"><h1>拼方案</h1><p>还没有选作品。先去<D to="/eyes">眼界库</D>挑三到五个想要的效果。</p></div></div>;
  const asks = dirs.flatMap((d) => d.ask.map((x) => [d.n, x])), ans = asks.filter(([, x]) => f.a[x]?.trim());
  const blank = (v, t) => v.trim() || `【待定：${t}】`;
  const ai = `我要做：${blank(f.what, "一句话说清做什么")}
给谁用：${blank(f.who, "具体的一类人，在什么场合用")}
怎样算做成：${blank(f.done, "能测出来的标准")}
这次不做：${blank(f.not, "明确划掉的功能")}

参考这些作品的具体做法（只学做法，不要照抄外观、名称和素材）：
${items.map((x, i) => `${i + 1}. ${x.t}：${x.why}`).join("\n")}
${ans.length ? `\n已经想清楚的：\n${ans.map(([, x]) => `- ${x}\n  ${f.a[x].trim()}`).join("\n")}\n` : ""}
按这个顺序来，每一步等我同意再继续：
1. 用自己的话复述需求，列出你不确定的地方，最多问我五个问题
2. 从上面的做法里挑出第一版必须有的两样，其余排到后面，说明理由
3. 给两种技术方案，比较开发时间、费用和以后换掉的难度。现成的服务能用就用
4. 画出模块和数据怎么流动，指出最容易出错的地方
5. 写验收清单，每条都要能当场试出来
6. 从最小能用的一版开始写，一次只做一件事，做完告诉我怎么验证`;
  const manual = `${blank(f.what, "一句话说清做什么")}
给谁用：${blank(f.who, "具体的一类人")}
怎样算做成：${blank(f.done, "能测出来的标准")}

一、架构
${dirs.map((d) => `【${d.n}】${d.arch}`).join("\n")}

二、要用到的技术（括号里是谁用了它）
${need.map(([n, l]) => `- ${n}（${l.join("、")}）`).join("\n")}

三、先学这几门
${course.map(([, n]) => "- " + n).join("\n")}

四、动手顺序
1. 用现成服务或手工先跑通一遍，确认真有人要
2. 只做主线：一个用户从进来到拿到结果
3. 补齐空、加载、出错三种状态
4. 再加上最想要的那一个效果，单独成块，坏了不影响主线
5. 测速度、测断网、找三个人试用
6. 上线，留好日志和退回上一版的办法`;
  const text = tab === "ai" ? ai : manual;
  return (
    <div className="vsite ed-home b-lib two e-plan">
      <aside className="ed-left"><section className="ed-box ed-pane"><h3>选中的作品<button className="link" onClick={clear}>清空</button></h3>{items.map((x) => <p key={x.k}><b>{x.t}</b><button aria-label={"移除 " + x.t} onClick={() => flip(x.k)}>×</button><small>{x.why}</small></p>)}<D to="/eyes">再挑几个 ›</D></section></aside>
      <div>
        <section className="ed-box b-head"><h1>拼方案</h1><p>按勾选的效果生成需求说明和技术清单。</p></section>
        <section className="ed-box ed-pad e-form">
          {[["what", "要做什么", "给社区跑团做一个晒路线的页面"], ["who", "给谁用，在什么场合", "跑完步站在路边的人，单手拿手机"], ["done", "怎样算做成了", "三个没用过的人，一分钟内都能发出一条"], ["not", "这次不做什么", "不做私信，不做排行榜"]].map(([k, n, p]) => <label key={k}><b>{n}</b><input value={f[k]} placeholder={"例如：" + p} onChange={(e) => set(k, e.target.value)} /></label>)}
        </section>
        <section className="ed-box ed-pad e-form"><h2>开工前要回答的问题</h2>{asks.map(([d, x]) => <label key={d + x}><b>{x}<small>{d}</small></b><input value={f.a[x] ?? ""} onChange={(e) => set("a", { ...f.a, [x]: e.target.value })} /></label>)}<p className="ed-quiet">没有填写的项目会列为待确认。</p></section>
        <section className="ed-box ed-pad">
          <h2>要用到的技术</h2>
          <div className="e-need">{need.map(([n, l]) => <span key={n} title={l.join("、")}>{n}{l.length > 1 && <i>{l.length}</i>}</span>)}</div>
          {course.length > 0 && <p>站内可以先学：{course.map(([id, n]) => <D key={id} to={"/learn/" + id}>{n}</D>)}</p>}
        </section>
        <section className="ed-box e-out">
          <div className="ed-tabs">{[["ai", "交给 AI 的需求"], ["man", "不用 AI 的方案"]].map(([k, n]) => <button key={k} aria-pressed={tab === k} onClick={() => T(k)}>{n}</button>)}<span role="status">{msg}</span><button className="cp" onClick={() => navigator.clipboard?.writeText(text).then(() => { Msg("已复制"); setTimeout(() => Msg(""), 1500); }, () => Msg("复制失败，请手动选中"))}>复制</button></div>
          <pre>{text}</pre>
        </section>
      </div>
    </div>
  );
}
export const eyesIndex = () => [
  ...all.map((x) => [x.t, x.why + " · " + x.need.join("、"), "眼界库 · " + byId[x.d].n, "/eyes/" + x.d]),
  ...DIRS.map((d) => [d.n, d.ask.join(" "), "眼界库", "/eyes/" + d.id]),
];
export const eyesCount = [DIRS.length, all.length];

/* 首页：一面作品名字墙，指到哪个就说它妙在哪 */
export function EyeWall({ D }) {
  const list = M(() => DIRS.flatMap((d) => [0, 5, 11].map((i) => d.items[i])).sort((p, q) => ((p.t.length * 7 + p.t.charCodeAt(0)) % 17) - ((q.t.length * 7 + q.t.charCodeAt(0)) % 17)), []), [on, On] = S(list[3]);
  return (
    <section className="l-eye">
      <h2>眼界库作品</h2>
      <p className="tip"><b>{on.t}</b>{on.why}。不用 AI 的话要：{on.need.join("、")}。</p>
      <div className="wall" onMouseLeave={() => {}}>{list.map((x, i) => <D key={x.k} to={"/eyes/" + x.d} className={"w" + (i % 5) + (on === x ? " on" : "")} onMouseEnter={() => On(x)} onFocus={() => On(x)}>{x.t.replace(/（.*）/, "")}</D>)}</div>
      <div className="go"><D to="/eyes" className="l-b">看全部 {all.length} 个</D><D to="/studio" className="l-b line2">进工作室</D></div>
    </section>
  );
}
