import {Directory7, sourceRows7} from "./originals7";
export {Preview7,Track7,Related7,Reading7} from "./originals7";
import "./extra.js";
import { Wait as Loading, three, part, routeNeeds, prefetch } from "./data.js";
export { three, part, routeNeeds, prefetch };
// 离线包超过 Cloudflare 单文件 25 MiB 上限，只放在 GitHub Pages
export const offlineUrl = (/\.github\.io$|^localhost$/.test(location.hostname) ? "" : site.static) + "offline.html";
import site from "./site.json";
export { Backup } from "./store.js";
export { AccountChip } from "./account.jsx";
export { Clip } from "./knowledge.jsx";
import { Login } from "./account.jsx";
import { Knowledge } from "./knowledge.jsx";
import { Flows } from "./flows.jsx";
import { Drift } from "./paper.jsx";
import { saveFile } from "./store.js";
import { Library, Reader, LandingShelf as Shelf0, libIndex, fieldOf, FIELDS } from "./lib";
import { Eyes, EyeWall, DIRS, dirsOf, eyesIndex } from "./eyes";
import { Studio, Kit, studioIndex } from "./studio";
import { features as F } from "./features";
import { designs, papers } from "./catalog";
import { repos } from "./opensource";
import { works as W } from "./readings";
import { Bench } from "./bench";
const React = window.React,
  { useState: S, useEffect: E } = React;
// 路由需要的正文还没到时先占位，读到后由外层重新渲染
export function Gate({ need, done }) {
  return <Loading tall key={need.key} deps={[need.key]} ready={need.ready} load={need.load}>{() => <Ready done={done} />}</Loading>;
}
function Ready({ done }) { E(() => { done(); }, []); return null; }
const AX = [
  "前景遮挡与尺度参照",
  "留白中的视线与月色",
  "剪影和画外空间",
  "白色织物的冷暖反光",
  "桥面斜线与雨丝方向",
  "远近景的笔触密度",
  "双鸟的呼应与间距",
  "肩颈的轮廓与重心",
  "海浪的运动方向",
  "彩纸、文字与轮廓",
  "连续纹样的疏密变化",
  "对称与枝叶的走向",
];
const image = (w) => window.__ART[w.id],
  link = (a) => (a.kind === "example" ? "/x/" : "/a/") + a.id;
const A = ({ url, children }) => (
  <a href={url} rel="noreferrer" target="_blank">
    {children} ↗
  </a>
);
const areas = {
  write: [0],
  art: [2, 1, 0],
  ui: [1],
  app: [3],
  film: [1, 2],
  sci: [4],
  plan: [6],
  biz: [5, 6],
  anim: [1, 2],
  game: [3],
  unity: [3],
  ue: [3],
  research: [4],
  career: [6],
  eng: [6],
  webdev: [1],
  aiapp: [4, 6],
};
const shortcuts = [
  ["/art", "馆藏作品解析"],
  ["/design", "商业设计案例"],
  ["/oss", "开源项目"],
  ["/top", "学生论文"],
  ["/job", "岗位参考"],
];
export function Strip({ id, D }) {
  let f = id ? areas[id]?.map((i) => F[i]) : F;
  if (!f) return null;
  return (
    <section className="vsite ed-box ed-strip">
      <h3>进阶专栏</h3>
      <div>
        {f.map((t) => (
          <D to={"/topic/" + t.id} key={t.id}>
            {id ? t.title : t.cat}
          </D>
        ))}
        {(!id || ["art", "ui", "film", "anim"].includes(id)) && (
          <>
            <D to="/art">馆藏作品解析</D>
            <D to="/design">商业设计案例</D>
          </>
        )}
        {id === "research" && <D to="/lab">实验数据与代码</D>}
        {(!id || id === "career") && <D to="/job">岗位参考</D>}
      </div>
    </section>
  );
}
const more = [
  [
    "/art/wave",
    "葛饰北斋《神奈川冲浪里》",
    "浪尖内侧的浅色空间决定了浪头的动势。原图上的三处标注分别讨论弧线、相似形与船身的暖色。",
    "馆藏解析",
    0,
  ],
  [
    "/art/shower",
    "歌川广重《大桥安宅骤雨》",
    "桥面与远岸的倾斜方向不同。两层雨丝穿过画面，把远处的船、行人和岸线置于同一次骤雨里。",
    "馆藏解析",
    4,
  ],
  [
    "/art/divan",
    "劳特累克《日本沙龙》",
    "台上表演者的头部消失在纸面以外。前景的观众、栏杆和乐器说明了这张海报选择的视点。",
    "海报设计",
    2,
  ],
  [
    "/art/pitcher",
    "维米尔《持水壶的年轻女子》",
    "画面上方的头巾靠蓝灰色转折表现体积。沿窗框和手臂可以追踪光线怎样进入室内。",
    "馆藏解析",
    3,
  ],
  [
    "/art/cypress",
    "梵高《麦田与柏树》",
    "树冠、天空与麦田使用了不同方向的笔触。远山的细窄色带把卷曲的云层和起伏的麦田分开。",
    "馆藏解析",
    5,
  ],
  [
    "/art/garden",
    "威廉·莫里斯《花园》",
    "织物图案中的花叶覆盖了整个表面。追踪重复单元的边缘可以看到设计者怎样分配疏密。",
    "图案设计",
    10,
  ],
];
const ft = (i) => [
  "/topic/" + F[i].id,
  F[i].title,
  F[i].summary,
  F[i].cat,
  F[i].art,
];
const pp = (i) => [
  "/paper/" + papers[i].slug,
  papers[i].name + " · " + papers[i].title,
  papers[i].analysis,
  papers[i].venue,
];
function Pane({ title, rows, D, number, all }) {
  return (
    <section className="ed-box ed-pane">
      <h3>
        {title}
        {all && <D to={all}>全部 ›</D>}
      </h3>
      {rows.map(([to, t], i) => (
        <D to={to} key={to}>
          {number && <em>{i + 1}</em>}
          {t}
        </D>
      ))}
    </section>
  );
}
function Rail({ D }) {
  return (
    <aside className="ed-rail">
      <section className="ed-box ed-pane">
        <h3>
          作品解析<D to="/art">全部 ›</D>
        </h3>
        <D className="ed-cover" to="/art/shower">
          <img src={image(W[4])} alt={W[4].name} />
          <b>歌川广重《大桥安宅骤雨》</b>
          <small>版画　·　构图与动势</small>
        </D>
      </section>
      <Pane
        title="项目索引"
        D={D}
        all="/x"
        rows={[
          ["/x/three-viewer", "Three.js 台灯模型"],
          ["/x/fastapi-shop", "FastAPI 库存与下单"],
          ["/x/esp32-station", "ESP32 温度站"],
          ["/x/nextjs-board", "Next.js 留言板"],
          ["/x/canvas-game", "Canvas 平台跳跃"],
        ]}
        number
      />
      <Pane
        title="学生论文"
        D={D}
        all="/top"
        rows={[1, 4, 5, 2].map((i) => [pp(i)[0], papers[i].title])}
      />
    </aside>
  );
}
function ListRow({ D, row: [to, t, s, cat, i] }) {
  return (
    <D className="ed-row" to={to}>
      <div>
        <h2>{t}</h2>
        <p>{s}</p>
        <small>
          {cat}　·　
          {to.startsWith("/art")
            ? "作品标注"
            : to.startsWith("/paper")
              ? "论文导读"
              : to.startsWith("/topic")
                ? "进阶专栏"
                : to.startsWith("/review")
                  ? "修改依据"
                  : "技术文章"}
        </small>
      </div>
      {i != null && <img src={image(W[i])} alt={W[i].name} />}
    </D>
  );
}
const icons = [
  "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z",
  "M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
  "M3 3h18v18H3z M8 3v18 M8 10h13",
  "M4 20l5-1L21 7l-4-4L5 15z M14 6l4 4",
  "M6 7h12q3 0 4 11-1 4-6-2H8q-5 6-6 2Q3 7 6 7z M6 12h4m-2-2v4m7-1h.3m2.5-2h.2",
  "M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8",
  "M4 4v16h17M8 15l4-5 3 2 6-7",
  "M3 7h18v13H3z M8 7V4h8v3M3 12q9 5 18 0M12 13v3",
];
function Home({ D, data, feed }) {
  const [cat, C] = S("全部"),
    [q, Q] = S(""),
    [limit, L] = S(12);
  const ar = data.articles
    .filter(
      (a) =>
        a.kind === "tutorial" &&
        !["drawing-gap", "writing-gap", "no-ai", "rebuild-method"].includes(
          a.id,
        ),
    )
    .map((a) => [
      link(a),
      a.title,
      a.summary,
      data.columns.find((c) => c.id === a.column).name,
    ]);
  let first = [
    ft(2),
    ft(3),
    ft(1),
    ft(4),
    ft(0),
    ft(5),
    ft(6),
    ...artRows,
    ...ar,
  ];
  const tags = ["全部", "进阶专栏", "作品解析", "论文导读", "技术文章"];
  const match = (r) =>
    [
      true,
      r[0].startsWith("/topic/"),
      r[0].startsWith("/art/"),
      r[0].startsWith("/paper/"),
      r[0].startsWith("/a/"),
    ][tags.indexOf(cat)] &&
    r.slice(1, 4).join(" ").toLowerCase().includes(q.trim().toLowerCase());
  const res = first.filter(match);
  return (
    <div className="vsite ed-home">
      <aside className="ed-left">
        <section className="ed-box ed-menu">
          <h3>专栏分类</h3>
          {[
            ["/now", "全部专题"],
            ...F.map((t) => ["/topic/" + t.id, t.cat]),
          ].map(([to, t], i) => (
            <D key={to} to={to}>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d={icons[i]} />
              </svg>
              {t}
            </D>
          ))}
        </section>
        <Pane D={D} title="常用索引" rows={shortcuts} />
        <Pane
          D={D}
          title="技术分类"
          all="/c"
          rows={data.columns.slice(2, 9).map((t) => ["/c/" + t.id, t.name])}
        />
      </aside>
      <div>
        <div className="ed-box ed-stream">
          {feed && (
            <div className="ed-bar">
              <h2>文章浏览</h2>
              <input
                type="search"
                placeholder="筛选作者、主题或文章"
                value={q}
                onChange={(e) => Q(e.target.value)}
              />
            </div>
          )}
          <div className="ed-tabs">
            {tags.map((t, i) => (
              <button
                key={t}
                aria-pressed={cat === t}
                onClick={() => {
                  C(t);
                  L(12);
                }}
              >
                {!i && !feed ? "推荐" : t}
              </button>
            ))}
          </div>
          {res.slice(0, limit).map((r) => (
            <ListRow key={r[0]} D={D} row={r} />
          ))}
          {!res.length && <p className="ed-pad">没有符合条件的文章。</p>}
          {res.length > limit && (
            <button className="ed-more" onClick={() => L(limit + 15)}>
              查看更多文章
            </button>
          )}
        </div>
      </div>
      <Rail D={D} />
    </div>
  );
}
function Section({
  title,
  sub,
  D,
  children,
  back = "/now",
  label = "进阶专栏",
}) {
  return (
    <div className="vsite ed-section">
      <div className="ed-box ed-intro">
        <div>
          <D to="/">首页</D>　/　<D to={back}>{label}</D>
        </div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </div>
  );
}
function Topic({ D, f }) {
  return (
    <div className="vsite ed-reading">
      <article className="ed-box ed-post">
        <div className="ed-path">
          <D to="/now">进阶专栏</D>　/　{f.cat}
        </div>
        <h1>{f.title}</h1>
        <p className="ed-lead">{f.summary}</p>
        {f.art != null && (
          <D className="ed-figure" to={f.related[0]}>
            <img src={image(W[f.art])} alt={W[f.art].name} />
            <small>
              {W[f.art].maker}《{W[f.art].name}》　查看构图标注 ›
            </small>
          </D>
        )}
        {f.sections.map(([h, ...p], i) => (
          <section id={"ed" + i} key={i}>
            <h2>{h}</h2>
            {p.map((x) => (
              <p key={x}>{x}</p>
            ))}
            {i === 0 && f.id === "research" && (
              <table>
                <thead>
                  <tr>
                    <th>生成依据</th>
                    <th>旧库运行</th>
                    <th>新库运行</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>旧版文档</td>
                    <td>原环境基线</td>
                    <td>向前迁移</td>
                  </tr>
                  <tr>
                    <td>新版文档</td>
                    <td>向后兼容</td>
                    <td>目标环境基线</td>
                  </tr>
                </tbody>
              </table>
            )}
            {i === 1 && f.id === "business" && (
              <table>
                <tbody>
                  <tr>
                    <th>档位</th>
                    <th>期初</th>
                    <th>期末</th>
                    <th>期末月收入</th>
                  </tr>
                  <tr>
                    <td>100 元</td>
                    <td>80 户</td>
                    <td>85 户</td>
                    <td>8,500 元</td>
                  </tr>
                  <tr>
                    <td>600 元</td>
                    <td>20 户</td>
                    <td>5 户</td>
                    <td>3,000 元</td>
                  </tr>
                </tbody>
              </table>
            )}
          </section>
        ))}
        <section className="ed-audit" id="ed3">
          <h2>{f.audit[0]}</h2>
          <p>{f.audit[1]}</p>
          <p>{f.audit[2]}</p>
        </section>
        <div className="ed-source">
          审稿案例　<D to={"/review/" + f.id}>{decisions[F.indexOf(f)][0]} ›</D>
        </div>
        <div className="ed-source">
          参考资料　<A url={f.source[1]}>{f.source[0]}</A>
        </div>
      </article>
      <aside>
        <section className="ed-box ed-pane">
          <h3>文章目录</h3>
          {[...f.sections, f.audit].map(([h], i) => (
            <button
              key={h}
              onClick={() => document.getElementById("ed" + i).scrollIntoView()}
            >
              {h}
            </button>
          ))}
        </section>
        <Pane
          title="关联资料"
          rows={[
            ["/review/" + f.id, decisions[F.indexOf(f)][0]],
            f.related,
            f.next,
          ]}
          D={D}
        />
        <Pane
          D={D}
          title="进阶专栏"
          rows={F.filter((x) => x !== f).map((x) => [
            "/topic/" + x.id,
            x.title,
          ])}
        />
      </aside>
    </div>
  );
}
function Art({ D, id }) {
  const ix = W.findIndex((w) => w.slug === id?.split(".")[0]),
    w = W[ix];
  const pic = React.useRef(),
    [mark, markAt] = S(null);
  const [sel, U] = S(-1),
    [gray, G] = S(false),
    [scale, T] = S(false),
    [lines, L] = S(false);
  if (!w)
    return (
      <Section
        D={D}
        title="馆藏作品解析"
        sub="大都会艺术博物馆开放馆藏 · 12 件原作 · 36 处局部标注"
      >
        <div className="ed-box ed-strip">
          <D to="/topic/painting">绘画专栏</D>
          <D to="/topic/design">艺术设计专栏</D>
          <D to="/design">商业设计案例</D>
        </div>
        <div className="ed-works">
          {W.map((w, i) => (
            <D className="ed-box" key={w.id} to={"/art/" + w.slug}>
              <img src={image(w)} alt={w.alt} />
              <small>
                {w.maker} · {w.year}
              </small>
              <h2>{w.name}</h2>
              <p>{AX[i]}</p>
            </D>
          ))}
        </div>
      </Section>
    );

  return (
    <Section
      D={D}
      back="/art"
      label="馆藏作品解析"
      title={w.name + " · " + AX[ix]}
      sub={[w.maker, w.year, w.type].join("　")}
    >
      <div className="ed-box ed-study">
        <div>
          <div className="ed-tabs">
            <button aria-pressed={!gray} onClick={() => G(false)}>
              原色
            </button>
            <button aria-pressed={gray} onClick={() => G(true)}>
              灰度
            </button>
            <button aria-pressed={lines} onClick={() => L(!lines)}>
              构图线
            </button>
            <button aria-pressed={scale} onClick={() => T(!scale)}>
              {scale ? "适应窗口" : "放大原图"}
            </button>
          </div>
          <div className="ed-mat">
            <div
              className={"ed-print" + (scale ? " ed-zoom" : "")}
              style={{
                width: scale ? "155%" : "min(100%, " + w.ratio * 68 + "vh)",
              }}
            >
              <img
                ref={pic}
                onClick={(e) => {
                  const el = e.currentTarget,
                    r = el.getBoundingClientRect();
                  markAt(
                    readPatch(
                      el,
                      ((e.clientX - r.left) * 100) / r.width,
                      ((e.clientY - r.top) * 100) / r.height,
                    ),
                  );
                }}
                src={image(w)}
                alt={w.alt}
                style={{
                  cursor: "crosshair",
                  filter: gray ? "grayscale(1)" : "none",
                }}
              />
              {lines && (
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  {w.points.map(
                    (a, k) =>
                      (sel === -1 || sel === k) && (
                        <path
                          vectorEffect="non-scaling-stroke"
                          d={a[2]}
                          key={k}
                        />
                      ),
                  )}
                </svg>
              )}
              {lines &&
                w.points.map(([x, y], k) => (
                  <button
                    key={k}
                    className={k === sel ? "chosen" : ""}
                    onClick={() => U(k)}
                    style={{ left: x + "%", top: y + "%" }}
                  >
                    {k + 1}
                  </button>
                ))}
              {mark && (
                <i
                  className="v-cross"
                  style={{ left: mark.x + "%", top: mark.y + "%" }}
                />
              )}
            </div>
          </div>
          <Tones pic={pic} mark={mark} setMark={markAt} work={w} />
        </div>
        <aside>
          <h3>画面分析</h3>
          <p>{w.palette}</p>
          {w.points.map((a, k) => (
            <div key={k}>
              <button
                className="ed-caption"
                aria-pressed={sel === k}
                onClick={() => {
                  U(sel === k ? -1 : k);
                  L(sel !== k);
                }}
              >
                {k + 1}. {a[3]}
              </button>
              <p>{a[4]}</p>
            </div>
          ))}
          <A url={"https://www.metmuseum.org/art/collection/search/" + w.id}>
            The Met · 原始馆藏记录
          </A>
        </aside>
      </div>
      <div className="ed-box ed-strip">
        <h3>关联作品</h3>
        {[1, 4, 7]
          .map((a) => W[(a + ix) % W.length])
          .map((x) => (
            <D key={x.slug} to={"/art/" + x.slug}>
              {x.name}
            </D>
          ))}
        <D to="/art">全部原作</D>
      </div>
    </Section>
  );
}
export { F };

function Table({ D, kind, id }) {
  const art = kind === "design",
    items = art ? designs : repos;
  const [q, Q] = S(
      items.find((a) => (art ? a.slug === id : a.repo.split("/")[1] === id))
        ?.name || "",
    ),
    [cat, C] = S("全部");

  const list = items.filter(
    (a) =>
      (cat === "全部" || cat === a.group) &&
      Object.values(a).join(" ").toLowerCase().includes(q.toLowerCase().trim()),
  );
  return (
    <Section
      D={D}
      title={art ? "商业设计案例" : "开源项目"}
      sub={
        art
          ? "31 项商业委托 · 设计团队的原始图版需联网查看。下方的版面分析与审稿建议由本站整理。"
          : "40 个开源项目 · 小型工程与成熟产品的功能分析。仓库中的源码、构建方式和许可随项目更新。"
      }
      back={art ? "/art" : "/x"}
      label={art ? "馆藏作品解析" : "范例工程"}
    >
      <div className="ed-box ed-catalog">
        <div className="ed-bar">
          <div className="ed-tabs">
            {["全部", ...new Set(items.map((a) => a.group))].map((t) => (
              <button key={t} aria-pressed={cat === t} onClick={() => C(t)}>
                {t}
              </button>
            ))}
          </div>
          <input
            aria-label="筛选项目"
            type="search"
            placeholder="筛选项目"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        </div>
        {!list.length && <p className="ed-pad">没有匹配的项目。</p>}
        {list.map((a, i) => (
          <section key={a.name} className="ed-item">
            <div>
              <small>
                {String(items.indexOf(a) + 1).padStart(2, "0")}　{a.group}
              </small>
              <h2>{a.name}</h2>
              <small>{a.firm || a.repo}</small>
            </div>
            <div>
              {art ? (
                <>
                  <p>{a.analysis}</p>
                  <p className="ed-quiet">{a.review}</p>
                </>
              ) : (
                <>
                  <h4>{a.area}</h4>
                  <p>{a.note}</p>
                </>
              )}
            </div>
            <A url={a.url}>{art ? "设计原案" : "源码仓库"}</A>
          </section>
        ))}
      </div>
    </Section>
  );
}
function Papers({ D, id }) {
  const t = papers.find((a) => a.slug === id);
  if (!t)
    return (
      <Section
        D={D}
        title="学生论文选读"
        sub="7 篇会议论文 · 作者身份以校方报道为准。各篇包含研究问题、原始资料和可独立验证的局部问题。"
        back="/x"
        label="范例工程"
      >
        <div className="ed-strip ed-box">
          <D to="/topic/research">科研专栏</D>
          <D to="/lab">研究数据与代码</D>
        </div>
        <div className="ed-box ed-catalog">
          {papers.map((a, i) => (
            <D key={a.slug} to={"/paper/" + a.slug} className="ed-item">
              <div>
                <small>{a.venue}</small>
                <h2>{a.name}</h2>
                <small>{a.student}</small>
              </div>
              <div>
                <h4>{a.title}</h4>
                <p>{a.analysis}</p>
              </div>
              <b>查看导读 ›</b>
            </D>
          ))}
        </div>
      </Section>
    );
  const ix = papers.indexOf(t);
  return (
    <Section
      D={D}
      title={t.name + " · " + t.title}
      sub={t.venue + "　/　第一作者　" + t.student}
      back="/top"
      label="学生论文"
    >
      <article className="ed-box ed-post">
        <h2>研究问题</h2>
        <p>{t.analysis}</p>
        <div className="ed-source">
          <A url={t.url}>论文或作者项目页</A>　<A url={t.school}>校方报道</A>　
          {t.repo && (
            <A url={t.repo}>
              {t.slug === "cluecart" ? "项目主页" : "论文代码（未附许可）"}
            </A>
          )}
        </div>
        {t.slug === "codesync" && <Drift save={saveFile} D={D} />}
        <h2>可单独验证的部分</h2>
        <p>{t.review}</p>
        <p className="ed-quiet">
          这里给出的是本站拟定的局部验证方案。完整实验设置与结果请查阅论文。
        </p>
        <h2>分析时的注意事项</h2>
        <p>{t.audit}</p>
        <D
          to={
            [
              "/topic/research",
              "/topic/game",
              "/topic/research",
              "/topic/research",
              "/topic/painting",
              "/topic/design",
              "/topic/research",
            ][ix]
          }
        >
          关联专栏 ›
        </D>
      </article>
      <Pane
        D={D}
        rows={papers
          .filter((p) => t !== p)
          .map((p) => ["/paper/" + p.slug, p.name + " · " + p.title])}
        title="其他论文"
      />
    </Section>
  );
}
const roles = [
  [
    "检索问答的引用与权限",
    "给出检索片段、原文位置和无结果时的行为。抽查回答中每项事实能否回到原文。",
    "/x/agent-cli",
  ],
  [
    "模型评测与误差归因",
    "记录版本、数据划分、基线和失败样本。同一组输入上解释指标变化的来源。",
    "/paper/codesync",
  ],
  [
    "批处理与推理延迟",
    "在同一硬件配置下报告吞吐与尾延迟。说明预热、批大小和峰值内存的影响。",
    "/learn/mlsys",
  ],
  [
    "列表筛选与异步更新",
    "保留加载、空数据、失败重试与键盘操作的界面。快速连续筛选时检查旧响应是否覆盖新结果。",
    "/x/react-todo",
  ],
  [
    "订单一致性与库存扣减",
    "展示数据库约束、并发测试和错误返回。重复提交应当有可核验的写入记录。",
    "/x/fastapi-shop",
  ],
  [
    "移动端离线缓存",
    "说明弱网、切后台和进程重启后数据的去向。将未同步修改与服务端版本分开显示。",
    "/learn/app",
  ],
  [
    "传感器采样与状态机",
    "保留引脚配置、串口输出与阈值两侧的读数。区分程序行为和器件精度。",
    "/sim",
  ],
  [
    "访问控制与日志审查",
    "按账号角色列出允许的操作。保留拒绝记录并检查日志中是否泄露个人信息。",
    "/learn/sec",
  ],
  [
    "关卡机制与输入反馈",
    "将录像时间点对应到输入、碰撞和状态切换。说明帧率变化如何影响操作。",
    "/x/canvas-game",
  ],
  [
    "分镜与镜头连续性",
    "列出角色视线、动作方向和光源。对照分镜和成片解释剪接点的变化。",
    "/art",
  ],
  [
    "产品范围与成本核算",
    "写明客户群、服务期、成本口径和退出条件。交付明细表以及一份可复查的敏感性分析。",
    "/topic/business",
  ],
];
function Jobs({ D, data }) {
  return (
    <Section
      D={D}
      title="岗位与工程参考"
      sub="按工作内容查阅技术资料和作品说明。"
      back="/learn"
      label="课程"
    >
      <div className="ed-box ed-catalog">
        {data.roles.map((r, i) => (
          <section key={r.id} className="ed-item">
            <div>
              <h2>{r.n}</h2>
              <small>{roles[i][0]}</small>
            </div>
            <div>
              <p>{roles[i][1]}</p>
              <div className="ed-inline">
                {r.must
                  .map((s) => s.split(":")[0])
                  .map((k) => (
                    <D key={k} to={"/learn/" + k}>
                      {data.course.tracks.find((a) => a.id === k)?.n}
                    </D>
                  ))}
              </div>
            </div>
            <D to={roles[i][2]}>关联资料 ›</D>
          </section>
        ))}
      </div>
    </Section>
  );
}
function Samples({ D, data }) {
  return (
    <Section
      D={D}
      title="范例工程"
      sub="14 个多文件工程。详情包含文件目录、带注释的源码与运行说明。"
      back="/oss"
      label="开源项目"
    >
      <div className="ed-box ed-strip">
        <D to="/top">学生论文</D>
        <D to="/oss">开源项目</D>
        <D to="/design">商业设计案例</D>
        <D to="/c/cases">开源项目拆解</D>
      </div>
      <div className="ed-box ed-catalog">
        {data.articles
          .filter((a) => a.kind === "example")
          .map((a) => {
            const files = window.__D.articles[a.id].files;
            return (
              <D className="ed-item" to={link(a)} key={a.id}>
                <div>
                  <small>
                    {a.id} · {files.length} 个文件
                  </small>
                  <h2>{a.title}</h2>
                </div>
                <div>
                  <b>{files[0].path}</b>
                  <p>{files[0].note}</p>
                  <small>
                    {files
                      .slice(1, 4)
                      .map((f) => f.path)
                      .join("　")}
                  </small>
                </div>
                <b>源码与说明 ›</b>
              </D>
            );
          })}
      </div>
    </Section>
  );
}
export const index = () =>
  [
    ...libIndex(), ...eyesIndex(), ...studioIndex(), ...sourceRows7(),
    ...F.map((f) => [f.title, f.summary, f.cat, "/topic/" + f.id]),
    ...F.map((f, k) => [
      decisions[k][0],
      decisions[k][1],
      f.cat + " · 审稿案例",
      "/review/" + f.id,
    ]),
    ...W.map((w, i) => [
      w.name,
      w.maker + " · " + AX[i],
      "艺术审美",
      "/art/" + w.slug,
    ]),
    ...papers.map((p) => [
      p.name,
      p.title + " " + p.student,
      p.venue,
      "/paper/" + p.slug,
    ]),
    ...designs.map((d) => [
      d.name,
      d.firm + " · " + d.analysis,
      "商业设计",
      "/design/" + d.slug,
    ]),
    ...repos.map((a) => [
      a.name,
      a.note,
      "开源项目",
      "/oss/" + a.repo.split("/")[1],
    ]),
    ...shortcuts.map(([to, t]) => [t, "专题目录", "索引", to]),
    ["知识库", "精选 私人 公共 企业 资料 检索 登录 账号", "工具", "/kb"],
    ["企业工作流", "检索 起草 核对 审批 归档 自动化", "工具", "/flow"],
    ["AI 访问", "MCP llms.txt 令牌 接口 Claude", "工具", "/kb/ai"],
    [
      "固件仿真台",
      "Arduino Uno ATmega328P AVR8js Three.js 接线",
      "仿真台",
      "/sim",
    ],
  ].map(([title, sub, tag, to]) => ({
    title,
    sub,
    tag,
    to,
    hay: [title, sub, tag].join(" ").toLowerCase(),
    w: 5,
  }));
const aliases = {
  "writing-gap": 0,
  "drawing-gap": 2,
  "no-ai": 6,
  "rebuild-method": 4,
};
export const handles = (o, r) => o==="sources" ||
  [
    "lib", "read", "eyes", "kit", "kb", "flow", "login",
    "columns",
    "feed",
    "now",
    "review",
    "topic",
    "job",
    "work",
    "studio",
    "career",
    "art",
    "top",
    "paper",
    "oss",
    "design",
    "code",
  ].includes(o) ||
  (["x", "sim", "lab"].includes(o) && !r) ||
  (o === "a" && Object.hasOwn(aliases, r));
export function Page(props) {
  const { route: o, id, D } = props;
  if (o === "sources") return <Directory7 D={D} id={id}/>;
  if (o === "sim") return <Bench {...props} />;
  if (o === "kb") return <Knowledge {...props} />;
  if (o === "flow") return <Flows {...props} />;
  if (o === "login") return <Login {...props} />;
  if (o === "lib") return <Library {...props} F={F} />;
  if (o === "eyes") return <Eyes D={D} id={id} />;
  if (o === "studio") return <Studio D={D} id={id} />;
  if (o === "kit") return <Kit D={D} id={id} />;
  if (o === "read") return <Reader {...props} image={image} W={W} />;
  if (o === "art") return <Art {...props} />;
  if (["work", "career", "job"].includes(o))
    return <Jobs {...props} />;
  if (o === "feed") return <Feed {...props} />;
  if (o === "review")
    return <Comparison D={D} i={F.findIndex((f) => f.id === id)} />;
  if (o === "lab") return <Experiments {...props} />;
  if (["top", "paper"].includes(o)) return <Papers {...props} />;
  if (["x", "code"].includes(o)) return <Samples {...props} />;
  if (o === "oss" || o === "design") return <Table {...props} kind={o} />;
  if (o === "a") return <Topic D={D} f={F[aliases[id]]} />;
  if (o === "topic" && !id) return <Page {...props} route="now"/>;
  if (o === "topic")
    return <Topic D={D} f={F.find((a) => a.id === id) || F[0]} />;
  if (o === "now")
    return (
      <Section
        D={D}
        title="制作与审稿"
        sub="七个领域的制作决策、原始材料、改稿记录与验证方法。"
        label="课程"
        back="/learn"
      >
        <div className="ed-box ed-stream">
          {F.map((a, i) => (
            <section className="ed-pair" key={i}>
              <ListRow D={D} row={ft(i)} />
              <D to={"/review/" + a.id}>审稿案例　{decisions[i][0]} ›</D>
            </section>
          ))}
        </div>
      </Section>
    );
  return <Home {...props} feed={o === "feed"} />;
}

import { decisions } from "./cases";
function Comparison({ D, i }) {
  let f = F[i] || F[0],
    a = decisions[i] || decisions[0];
  return (
    <div className="vsite ed-reading">
      <article className="ed-box ed-post">
        <div className="ed-path">
          <D to="/now">进阶专栏</D>　/　<D to={"/topic/" + f.id}>{f.cat}</D>
          　/　审稿案例
        </div>
        <h1>{a[0]}</h1>
        <p className="ed-lead">
          {a[1]}　·　{f.id === "painting" ? "馆藏数字图分析" : "示例情境"}
        </p>
        <p>{a[2]}</p>
        {f.id === "painting" && (
          <D className="ed-figure" to="/art/pitcher">
            <img alt={W[3].name} src={image(W[3])} />
            <small>维米尔《持水壶的年轻女子》　查看馆藏标注 ›</small>
          </D>
        )}
        <h2>待审方案</h2>
        <blockquote>{a[3]}</blockquote>
        <p>{a[4]}</p>
        <h2>修改依据与处理方式</h2>
        <p>{a[5]}</p>
        <h2>修改范围与复核</h2>
        <p>{a[6]}</p>
        <h2>适用范围</h2>
        <p>{a[7]}</p>
        <div className="ed-source">
          相关资料　<D to={a[8]}>{a[9]}</D>　
          <A url={f.source[1]}>{f.source[0]}</A>
        </div>
      </article>
      <aside>
        <Pane
          D={D}
          rows={[[a[8], a[9]], ["/topic/" + f.id, f.title], f.next]}
          title={f.cat + "专栏"}
        />
        <Pane
          D={D}
          title="其他审稿案例"
          rows={F.map((t, k) => ["/review/" + t.id, decisions[k][0]]).filter(
            (_, k) => i !== k,
          )}
        />
      </aside>
    </div>
  );
}
const artRows = W.map((w, i) => [
  "/art/" + w.slug,
  w.maker + "《" + w.name + "》",
  w.palette,
  "馆藏作品",
  i,
]);
function Feed({ D, data }) {
  const [q, Q] = S(""),
    [cat, C] = S("全部"),
    [n, N] = S(16);
  const h = F.map((t, i) => ft(i)),
    a = F.map((t, i) => [
      "/review/" + t.id,
      decisions[i][0],
      decisions[i][2],
      t.cat + " · 审稿案例",
    ]),
    b = papers.map((_, i) => pp(i));
  const other = data.articles
    .filter((t) => t.kind === "case")
    .map((t) => ["/a/" + t.id, t.title, t.summary, "开源拆解"]);
  const all = {
    全部: Array.from({ length: 12 }, (_, k) => [
      a[k],
      artRows[k],
      b[k],
      h[k],
      other[k],
    ])
      .flat()
      .filter(Boolean),
    审稿案例: a,
    作品解析: artRows,
    论文导读: b,
    进阶专栏: h,
    开源拆解: other,
  };
  const rows = all[cat].filter((r) =>
    r.slice(1, 4).join(" ").toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <div className="vsite ed-reading">
      <div className="ed-box ed-stream">
        <div className="ed-bar">
          <h2>文章浏览</h2>
          <input
            aria-label="筛选文章"
            type="search"
            value={q}
            onChange={(e) => Q(e.target.value)}
            placeholder="作者、主题或文章"
          />
        </div>
        <div className="ed-tabs">
          {Object.keys(all).map((t) => (
            <button
              aria-pressed={cat === t}
              key={t}
              onClick={() => {
                C(t);
                N(16);
              }}
            >
              {t}
            </button>
          ))}
        </div>
        {rows.slice(0, n).map((r) => (
          <ListRow key={r[0]} D={D} row={r} />
        ))}
        {rows.length > n && (
          <button className="ed-more" onClick={() => N(n + 16)}>
            更多文章
          </button>
        )}
        {!rows.length && <p className="ed-pad">没有符合条件的文章。</p>}
      </div>
      <aside>
        <Pane title="文献与作品" D={D} rows={shortcuts} />
        <Pane
          title="专题索引"
          D={D}
          rows={F.map((t) => ["/topic/" + t.id, t.cat + " · " + t.title])}
        />
      </aside>
    </div>
  );
}
function Experiments({ data, D }) {
  return (
    <Section
      D={D}
      title="研究数据与代码"
      sub="原站收录的 20 组计算实验。图表与结果沿用原始资料。"
      back="/top"
      label="学生论文"
    >
      <div className="ed-box ed-stream">
        {data.labs.map((t) => (
          <D to={"/lab/" + t.id} key={t.id} className="ed-row">
            <div>
              <h2>{t.t}</h2>
              <p>{t.lim}</p>
              <small>
                {t.f}　·　{t.file}
              </small>
            </div>
            <img
              src={window.__SHOTS["lab_" + t.id]}
              style={{ objectFit: "contain" }}
              alt={t.t}
            />
          </D>
        ))}
      </div>
    </Section>
  );
}

function readPatch(img, x, y) {
  const c = document.createElement("canvas");
  c.width = c.height = 7;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  const px = Math.max(
    0,
    Math.min(
      img.naturalWidth - 7,
      Math.round((x * img.naturalWidth) / 100) - 3,
    ),
  );
  const py = Math.max(
    0,
    Math.min(
      img.naturalHeight - 7,
      Math.round((y * img.naturalHeight) / 100) - 3,
    ),
  );
  ctx.drawImage(img, px, py, 7, 7, 0, 0, 7, 7);
  const data = ctx.getImageData(0, 0, 7, 7).data,
    acc = [0, 0, 0];
  for (let i = 0; i < data.length; i += 4)
    for (let j = 0; j < 3; j++) acc[j] += data[i + j];
  const color =
    "#" +
    acc
      .map((n) =>
        Math.round(n / 49)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
      .toUpperCase();
  return { x, y, color };
}
function Tones({ pic, work, setMark, mark }) {
  const [colors, C] = S([]);
  E(() => {
    let el = pic.current;
    const load = () => C(work.points.map(([x, y]) => readPatch(el, x, y)));
    if (el.complete && el.naturalWidth) load();
    else el.addEventListener("load", load);
    return () => el.removeEventListener("load", load);
  }, [work]);
  return (
    <div className="v-tones">
      <div>
        <b>原图取色</b>
        {colors.map((s, i) => (
          <button
            key={i}
            aria-label={"标注 " + (i + 1) + " 的颜色"}
            onClick={() => setMark(s)}
          >
            <i style={{ background: s.color }} />
            {s.color}
          </button>
        ))}
      </div>
      {mark ? (
        <div>
          <i style={{ background: mark.color }} />
          <strong>{mark.color}</strong>
          <small>
            横向 {mark.x.toFixed(1)}%　纵向 {mark.y.toFixed(1)}%
          </small>
          <button onClick={() => setMark(null)}>清除</button>
        </div>
      ) : null}
      <small>
        色样取自三个标注点。点击画面可查看任意位置的原色。数值为馆藏数字图上 7 ×
        7 像素的平均值。
      </small>
    </div>
  );
}

// Canvas fallback for devices without a WebGL context. Reuse the original sampled scenes.
export function SoftLanding({ scene, items, shot, sample }) {
  const canvas = React.useRef(null),
    target = React.useRef(scene);
  target.current = scene;
  const [still, setStill] = S(false);
  E(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    if (!ctx) {
      setStill(true);
      return;
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = innerWidth < 760 ? 5900 : 11000;
    const seeds = Float32Array.from({ length: count }, () => Math.random());
    let raf = 0,
      closed = false,
      then = 0,
      from = 1,
      to = 0,
      mix = reduced ? 1 : 0,
      px = 0,
      py = 0,
      tx = 0,
      ty = 0,
      force = 0,
      hover = false,
      redraw = true;
    const resize = () => {
      el.width = el.clientWidth;
      el.height = el.clientHeight;
      redraw = true;
    };
    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(el);
    resize();
    const move = (event) => {
      const box = el.getBoundingClientRect();
      tx = ((event.clientX - box.left) / box.width) * 2 - 1;
      ty = 1 - (2 * (event.clientY - box.top)) / box.height;
      hover = event.pointerType === "mouse" && Math.abs(ty) < 1;
    };
    if (!reduced)
      window.addEventListener("pointermove", move, { passive: true });
    Promise.all(items.map((item) => sample(shot(item.img), item.key, count)))
      .then((frames) => {
        if (closed) return;
        function draw(ms) {
          raf = requestAnimationFrame(draw);
          const dt = ms - then;
          if (
            dt < 32 ||
            document.hidden ||
            el.getBoundingClientRect().bottom < 0
          )
            return;
          if (reduced && !redraw && to === target.current) return;
          if (mix >= 1 && target.current !== to) {
            from = to;
            to = target.current;
            mix = 0;
          }
          then = ms;
          redraw = false;
          mix = reduced ? 1 : Math.min(1, mix + Math.min(dt, 76) / 1900);
          px += (tx - px) * 0.16;
          py += (ty - py) * 0.16;
          force += ((hover ? 1 : 0) - force) * 0.18;
          const A = frames[from],
            B = frames[to],
            w = el.width,
            h = el.height,
            k = h * 0.5,
            asp = w / h,
            cx = w * (asp > 1.25 ? 0.7 : 0.5),
            t = reduced ? 0 : ms * 0.001;
          ctx.clearRect(0, 0, w, h);
          for (let i = 0; i < count; i++) {
            const j = 6 * i,
              r = seeds[i],
              z = Math.min(1, Math.max(0, mix * 1.7 - r * 0.7)),
              f = z * z * (3 - 2 * z),
              b = 1 - f;
            const s = Math.sin(Math.PI * f),
              g = r * 6.283 + t * 0.25;
            let x = A[j] * b + B[j] * f,
              y = A[j + 1] * b + B[j + 1] * f,
              depth = A[j + 2] * b + B[j + 2] * f;
            const amp = s * (0.16 + 0.5 * r);
            x += Math.cos(g + y * 3) * amp;
            y += Math.sin(g * 1.3 + x * 3) * amp;
            depth +=
              s * (r - 0.5) * 1.6 + Math.sin(t * 0.6 + x * 2.2 + r * 6) * 0.02;
            const scale = 2.1 / (2.1 - depth + px * x * 0.22 - py * y * 0.16);
            let u = cx + (x + depth * px * 0.22) * scale * k,
              v = k - (y - depth * py * 0.16) * scale * k;
            const dx = u - ((px + 1) * w) / 2,
              dy = v - (1 - py) * k,
              d = Math.hypot(dx, dy) + 0.01,
              away = (force * 0.16 * k * Math.exp((-9 * d * d) / (k * k))) / d;
            u += dx * away;
            v += dy * away;
            const size = Math.max(1, (h / 119) * scale * (1 + s * 0.85));
            if (u < -size || u > w + size || v < -size || v > h + size)
              continue;
            ctx.fillStyle =
              "rgb(" +
              Math.round((A[j + 3] * b + B[j + 3] * f) * 255) +
              "," +
              Math.round((A[j + 4] * b + B[j + 4] * f) * 255) +
              "," +
              Math.round((A[j + 5] * b + B[j + 5] * f) * 255) +
              ")";
            ctx.globalAlpha = 0.96 - 0.35 * s;
            ctx.beginPath();
            ctx.arc(u, v, size * 0.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        raf = requestAnimationFrame(draw);
      })
      .catch(() => {
        if (!closed) setStill(true);
      });
    return () => {
      closed = true;
      resizeObs.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return still ? (
    <img
      className="l-still"
      src={shot(items[scene].img)}
      alt={items[scene].cap}
    />
  ) : (
    <canvas ref={canvas} className="dust soft-render" aria-hidden="true" />
  );
}

export const LandingShelf = (p) => <><EyeWall {...p} /><Shelf0 {...p} /></>;
