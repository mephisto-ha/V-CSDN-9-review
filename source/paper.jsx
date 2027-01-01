import drift from "./version-drift.json";
const React = window.React, { useState } = React;
const silent = (a, b) => a.ok && b.ok && (a.type !== b.type || a.value.replace(/^np\.\w+\((.*)\)$/, "$1") !== b.value.replace(/^np\.\w+\((.*)\)$/, "$1"));
const rows = drift.old.rows.map((o, i) => { const n = drift.new.rows[i]; return { o, n, kind: !n.ok ? "err" : silent(o, n) ? (n.warn.length ? "warn" : "quiet") : "same" }; });
const NAME = { err: "新版报错", warn: "结果变了，有警告", quiet: "结果变了，没有任何提示", same: "没有变化" };
// CodeSync：把论文的问题落到一次真实的两版本对跑
export function Drift({ save, D }) {
  const [f, set] = useState(""), [open, see] = useState(rows.findIndex((r) => r.kind === "quiet")), n = (k) => rows.filter((r) => r.kind === k).length, ver = (v) => `NumPy ${v.numpy}、pandas ${v.pandas}`;
  const csv = "\ufeff调用,旧版类型,旧版结果,新版类型,新版结果,新版警告,分类\r\n" + rows.map(({ o, n, kind }) => [o.code, o.type, o.value, n.type, n.value, n.warn.join(" "), NAME[kind]].map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(",")).join("\r\n");
  return <div className="e8 dw9"><h2>同一段调用，换一个库版本会怎样</h2><p>论文关心的是库升级之后旧写法是否还可靠。下面是本站按这个问题做的一次小试验，{rows.length} 段调用分别在 {ver(drift.old)} 和 {ver(drift.new)} 里各跑一遍，Python 都是 {drift.new.python}。</p>
    <div className="rf9-now">{["err", "warn", "quiet"].map((k) => <div key={k}><small>{NAME[k]}</small><b>{n(k)} 段</b></div>)}<p>报错的 {n("err")} 段容易发现。真正危险的是另外 {n("warn") + n("quiet")} 段：程序照常跑完，结果已经不同。</p></div>
    <div className="e8-tools">{["", "err", "warn", "quiet"].map((k) => <button key={k} aria-pressed={f === k} onClick={() => set(k)}>{k ? NAME[k] : "全部"}</button>)}</div>
    <div className="dr9">{rows.map((r, i) => (!f || r.kind === f) && <section key={i} className={r.kind}><button aria-expanded={open === i} onClick={() => see(open === i ? -1 : i)}><b>{r.o.goal}</b><code>{r.o.key}</code><i>{NAME[r.kind]}</i></button>{open === i && <div><pre>{r.o.code}</pre><div className="two9">{[["旧版", r.o], ["新版", r.n]].map(([t, v]) => <div key={t}><small>{t}　{v.ok ? v.type : "抛出 " + v.type}{v.warn.length ? "　" + v.warn.join("、") : ""}</small><pre className={v.ok ? "" : "bad9"}>{v.value}</pre></div>)}</div></div>}</section>)}</div>
    <p>只把报错改到不报错是不够的。迁移时应当在两个环境里用同一组输入对比返回类型和数值，再决定改写法还是锁定旧版本。</p>
    <div className="e8-tools"><button className="go9" onClick={() => save("版本对比结果.csv", csv, "text/csv;charset=utf-8")}>下载结果表</button><a href="https://github.com/mephisto-ha/V-CSDN-9-review/blob/main/source/tools/version_drift.py" target="_blank" rel="noreferrer">试验脚本 source/tools/version_drift.py ↗</a></div>
    <small>{drift.at} 实际运行。{rows.length} 段由本站挑选，用来展示差异的类型，不能推算比例，也不是论文的数据或结论。</small>
    <h2>论文自己的代码能复现到哪一步</h2><p>代码在 <a href="https://github.com/Lucky-voyage/Code-Sync/tree/c7fc5f0fdf4e4a07fac3cfbbaa134c3c1bda6abd" target="_blank" rel="noreferrer">Lucky-voyage/Code-Sync ↗</a>（提交 c7fc5f0f），包含抓取接口变化、匹配调用和合成数据的脚本。NaturalCC 仓库里的 examples/codesync 只有说明和两张图，没有代码。</p><ul><li>仓库没有许可文件，所以本站不收录代码，只指明位置。想复用需要先联系作者。</li><li>说明里的一键脚本 codesync.sh 不在仓库里，要从 DataProcessor/pipeline.py 进入。</li><li>说明标注“Work in progress”。合成步骤要调用大模型，完整复现需要模型接口和费用。</li><li>数据集放在 Hugging Face 的 LuckyVoyage/CodeSyncBench，本站没有下载核对。</li></ul></div>;
}
