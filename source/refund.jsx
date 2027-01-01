// litemall 退款：按 AdminOrderService.refund 的语句顺序推演。规则逐条对应源码行号，不是运行原项目。
import tests from "./stock-mutation.json";
const React = window.React, { useState, useMemo } = React;
const J = 5, SQL = 10, T = 11, WX = 7, UTIL = 6; // 页签序号，原件页签只追加不调整
const FAULTS = [
  ["none", "全部顺利", ""],
  ["refuse", "微信明确拒绝", "返回码不是 SUCCESS，第 133–140 行直接返回失败"],
  ["timeout", "请求超时，没收到结果", "第 129 行捕获异常后返回“退款失败”，但微信可能已经受理"],
  ["lock", "改状态时订单刚被别人改过", "第 151 行更新到 0 行，抛出异常，整个方法回滚"],
  ["stock", "商品规格已被删除", "第 160 行加库存影响 0 行，抛出异常，整个方法回滚"],
];
const START = { money: 0, status: 202, stock: 90, coupon: "已使用" };
// 原实现：先调微信，再在同一个事务里改状态、加库存、退券
function original(s, fault, n) {
  const log = [], db = { ...s }, add = (l, t, bad) => log.push([l, t, bad]);
  if (s.status !== 202) { add(113, "订单状态是 " + s.status + "，不是 202，直接拒绝", false); return { s, log, msg: "订单不能确认收货" }; }
  add(113, "状态是 202，继续");
  if (fault === "refuse") { add(128, "调用微信退款，被拒绝"); add(133, "返回“订单退款失败”，数据库没有改动"); return { s, log, msg: "订单退款失败" }; }
  const again = s.money > 0, money = 100; // 同一退款单号只退一笔
  add(120, "退款单号固定为 refund_ 加订单号" + (again ? "，与上次相同，微信不会再退第二笔" : ""));
  if (fault === "timeout" && n === 1) { add(128, "微信已受理，但响应没有回来", true); add(129, "代码当作失败返回。钱已退出，后台却提示失败", true); return { s: { ...s, money }, log, msg: "订单退款失败" }; }
  add(128, "微信返回成功，100 元退给用户");
  db.status = 203;
  if (fault === "lock" && n === 1) { add(144, "准备把状态改为 203"); add(151, "乐观锁更新 0 行，抛出异常", true); add(92, "@Transactional 回滚数据库。已经发出的退款不会回滚", true); return { s: { ...s, money }, log, msg: "系统内部错误" }; }
  add(144, "状态改为 203，写入退款单号和时间");
  if (fault === "stock") { add(160, "加库存影响 0 行，抛出异常", true); add(92, "@Transactional 回滚，203 也退回 202。再点一次仍会走到这里", true); return { s: { ...s, money }, log, msg: "系统内部错误" }; }
  db.stock += 10; db.coupon = "可使用"; add(160, "库存加 10"); add(169, "优惠券恢复为可使用"); add(181, "返回成功");
  return { s: { ...db, money }, log, msg: "成功" };
}
// 修改方案：先落一条退款记录，以查询或通知结果为准；库存恢复单独执行，以退款单号去重
function revised(s, fault, n) {
  const log = [], add = (t, bad) => log.push(["", t, bad]), r = { ...s, paper: s.paper || "处理中" };
  if (s.status === 203) { add("退款单已完成，重复操作不产生任何变化"); return { s, log, msg: "已退款" }; }
  add(s.paper ? "找到已有退款单，状态“" + s.paper + "”" : "在独立事务里写入退款单，状态“处理中”，退款单号唯一");
  if (fault === "refuse") { add("微信拒绝，退款单标为“失败”并记下原因，订单仍是 202"); return { s: { ...r, paper: "失败" }, log, msg: "微信拒绝，原因已记录" }; }
  r.money = 100;
  if (fault === "timeout" && n === 1) { add("没有收到结果，退款单保持“处理中”，由查询任务或微信通知确认"); return { s: r, log, msg: "处理中，等待确认" }; }
  add(s.money ? "按同一退款单号查询，微信返回已成功" : "微信返回成功"); r.paper = "成功"; r.status = 203;
  if (fault === "lock" && n === 1) add("订单被别人改过，重新读取后再改状态，退款单结果不丢");
  add("订单改为 203");
  if (fault === "stock") { add("库存恢复失败，单独记为待处理并提醒人工，不影响退款状态", true); r.todo = "库存 10 件待人工处理"; }
  else if (!s.restored) { r.stock += 10; r.restored = true; r.coupon = "可使用"; add("以退款单号去重，库存加 10，优惠券恢复"); }
  return { s: r, log, msg: "成功" };
}

export function Refund({ go, save, keep }) {
  const [fault, pick] = useState("stock"), [plan, use] = useState("original"), [n, click] = useState(1), [msg, say] = useState(""), [own, fill] = useState({ name: "我的商城", pay: "微信支付", hours: "24", who: "财务与仓库负责人" });
  const r = useMemo(() => { let s = START; const rounds = []; for (let i = 1; i <= n; i++) { const o = (plan === "original" ? original : revised)(s, fault, i); rounds.push(o); s = o.s; } return { rounds, s }; }, [fault, plan, n]);
  const s = r.s, paid = s.money > 0, wrong = (paid && s.status !== 203) || (s.status === 203 && s.stock !== 100 && !s.todo), f = FAULTS.find((x) => x[0] === fault);
  const choose = (k) => { pick(k); click(1); };
  const text = `# 退款改动说明：${own.name}\n\n## 需求\n\n${own.pay}退款结果没有确认之前，不向用户或后台显示“失败”。钱、订单状态、库存三者最终一致，任何一步失败都能查到停在哪里。\n\n## 依据\n\n- litemall 提交 a1ef964a，AdminOrderService.java 第 92–182 行：先调用微信退款，再在同一事务内改状态和加库存。\n- 第 120 行：退款单号由订单号固定生成。微信参数说明写明同一退款单号多次请求只退一笔。\n- 推演的故障：${f[1]}。原实现的结果：已退款 ${original(START, fault, 1).s.money} 元，订单状态 ${original(START, fault, 1).s.status}，库存 ${original(START, fault, 1).s.stock}。\n\n## 不能改的地方\n\n- 退款单号生成规则不变，否则重试可能退两笔。\n- 202 与 203 的含义不变，小程序和后台页面都在使用。\n\n## 改法\n\n1. 新增退款单表，退款单号设唯一约束，先写“处理中”再调用接口。\n2. 超时按“处理中”处理，用查询接口或退款通知确认结果。\n3. 库存恢复单独执行，以退款单号去重。失败时进入待处理清单，通知${own.who}，${own.hours} 小时内处理。\n\n代价：多一张表、一个查询任务和一份待处理清单，需要有人看。订单量很小、可以每天人工对账时，可以沿用原注释建议的做法，在微信商户平台退款后再到后台改状态。\n\n## 验收\n\n${FAULTS.map(([k, t], i) => `${i + 1}. ${t}：${(() => { const a = revised(START, k, 1), b = revised(a.s, k, 2); return `第一次操作后 已退 ${a.s.money} 元、状态 ${a.s.status}、库存 ${a.s.stock}；重复操作后 已退 ${b.s.money} 元、状态 ${b.s.status}、库存 ${b.s.stock}${b.s.todo ? "，" + b.s.todo : ""}`; })()}。`).join("\n")}\n\n## 现有测试缺什么\n\n${tests.rows.filter((x) => x.strict.length).map((x) => `- ${x.name}：原 StockTest 通过，加断言后失败（${x.strict[0]}）。`).join("\n")}\n\n## 回退\n\n新表只增不改旧表。回退代码后旧流程照常工作，“处理中”的退款单需要先逐笔查询确认，再关闭新流程。\n`;
  const L = (l, t) => l ? <button onClick={() => go(J, l)}>L{l}</button> : <i>改</i>;
  return <div className="rf9">
    <h3>退款已经发出，后面一步失败了会怎样</h3>
    <p>选一种故障，看钱、订单和库存停在哪里。订单实付 100 元，含 10 件商品，退款前库存 90 件，订单处于 202（已申请退款）。</p>
    <div className="rf9-pick">{FAULTS.map(([k, t, d]) => <button key={k} aria-pressed={k === fault} onClick={() => choose(k)}><b>{t}</b><small>{d || "每一步都成功"}</small></button>)}</div>
    <div className="e8-tools"><button aria-pressed={plan === "original"} onClick={() => { use("original"); click(1); }}>仓库里的实现</button><button aria-pressed={plan === "revised"} onClick={() => { use("revised"); click(1); }}>改为先记退款单</button><button className="go9" disabled={n >= 3} onClick={() => click(n + 1)}>管理员再点一次退款</button>{n > 1 && <button onClick={() => click(1)}>回到第一次</button>}</div>
    <div className={"rf9-now" + (wrong ? " bad" : "")}>{[["微信已退", s.money + " 元"], ["订单状态", s.status + (s.status === 203 ? " 已退款" : " 退款中")], ["库存", s.stock + " 件"], ["优惠券", s.coupon], ...(plan === "revised" && s.paper ? [["退款单", s.paper]] : [])].map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}
      <p role="status">{wrong ? "钱已经退了，系统里却还是退款中。" + (n > 1 && fault === "stock" && plan === "original" ? "重复点击没有用，每次都在加库存这一步回滚。" : plan === "original" && n === 1 ? "可以试试再点一次退款。" : "") : s.todo ? "退款已完成，" + s.todo + "。" : s.status === 203 ? "三者一致。" : "没有退款，也没有改动数据。"}</p></div>
    {r.rounds.map((o, i) => <ol key={i} className="rf9-log"><li><b>第 {i + 1} 次点击　后台提示“{o.msg}”</b></li>{o.log.map(([l, t, bad], j) => <li key={j} className={bad ? "bad" : ""}>{L(l)}{t}</li>)}</ol>)}
    <small>按源码语句顺序推演，没有运行 litemall 或微信接口。重复退款的结论依据是“同一退款单号多次请求只退一笔”，见<button onClick={() => go(WX)}>微信参数说明</button>。</small>
    <h3>现有测试能发现哪些错误</h3>
    <p>把原仓库的两条库存 SQL 故意改错，再分别用原来的 StockTest 和补上断言的版本各跑一遍。</p>
    <div className="e8-table"><table><thead><tr><th>改动</th><th>原 StockTest</th><th>补上断言后</th></tr></thead><tbody>{tests.rows.map((x) => <tr key={x.name}><td>{x.name}</td><td>{x.original.length ? "失败" : "通过"}</td><td>{x.strict.length ? <span className="bad9">失败　{x.strict[0]}</span> : "通过"}</td></tr>)}</tbody></table></div>
    <p>四种错误原测试一个都没发现，因为<button className="link" onClick={() => go(T, 23)}>第 23 行</button>和<button className="link" onClick={() => go(T, 30)}>第 30 行</button>只调用方法，没有检查库存变成多少。即使补上断言，它仍然不涉及微信、订单状态和事务回滚，所以上面五种故障都不在覆盖范围内。</p>
    <small>{tests.at} 在 {tests.engine} 里运行，语句取自<button onClick={() => go(SQL)}>GoodsProductMapper.xml</button>，只替换了取当前时间的写法。没有启动原项目的 MySQL 和 Spring。脚本在仓库 source/tools/stock-mutation.mjs。</small>
    <h3>带走一份改动说明</h3>
    <div className="fm9">{[["name", "项目名"], ["pay", "支付渠道"], ["hours", "待处理时限（小时）"], ["who", "通知对象"]].map(([k, t]) => <label key={k}>{t}<input value={own[k]} onChange={(e) => fill({ ...own, [k]: e.target.value })} /></label>)}</div>
    <div className="e8-tools"><button className="go9" onClick={() => save(own.name.replace(/[\\/:*?"<>|]/g, "_") + "-退款改动说明.md", text)}>下载改动说明</button><button onClick={() => keep(text, own.name + " 退款改动说明", { name: "litemall a1ef964a", url: "https://github.com/linlinjava/litemall", license: "MIT", at: "eng.18" }).then(() => say("已存入私人知识库"), () => say("没有保存成功"))}>存入私人知识库</button><small role="status">{msg}</small></div>
    <details><summary>预览全文</summary><pre className="pre9">{text}</pre></details></div>;
}
