// 用 litemall 原仓库的两条库存 SQL 在 SQLite 里做变异试验，回答“StockTest 能发现哪些错误”。
// 运行：node tools/stock-mutation.mjs     输出写入 stock-mutation.json，供 eng.18 展示。
// 说明：原项目用 MySQL 和 MyBatis。这里只把 now() 换成 SQLite 写法，其余语句逐字取自 GoodsProductMapper.xml，不代表跑过原项目。
import { DatabaseSync } from "node:sqlite";
import { readFileSync, writeFileSync } from "node:fs";
const pages = JSON.parse(readFileSync(new URL("../inside8.json", import.meta.url))).pages;
const xml = pages["mall/litemall-db/src/main/resources/org/linlinjava/litemall/db/dao/GoodsProductMapper.xml"].data;
const sql = Object.fromEntries([...xml.matchAll(/<update id="(\w+)"[^>]*>([\s\S]*?)<\/update>/g)].map(([, k, v]) => [k, v.replace(/#\{(\w+),[^}]*\}/g, ":$1").replace("now()", "datetime('now')").replace(/\s+/g, " ").trim()]));
const mutants = [
  ["原始语句", sql],
  ["加库存写成减", { ...sql, addStock: sql.addStock.replace("number + :num", "number - :num") }],
  ["加库存漏了条件，所有商品都加", { ...sql, addStock: sql.addStock.replace(" where id = :id", "") }],
  ["加库存固定加 1", { ...sql, addStock: sql.addStock.replace(":num", "1") }],
  ["减库存去掉余量检查，可以减成负数", { ...sql, reduceStock: sql.reduceStock.replace(" and number >= :num", "") }],
];
function run(set, strict) {
  const db = new DatabaseSync(":memory:"); db.exec("create table litemall_goods_product (id integer primary key, number integer, update_time text); insert into litemall_goods_product values (1, 100, ''), (2, 7, '')");
  const go = (k, id, num) => { const s = db.prepare(set[k]); const names = [...set[k].matchAll(/:(\w+)/g)].map((m) => m[1]); return s.run(Object.fromEntries(Object.entries({ id, num }).filter(([n]) => names.includes(n)))).changes; };
  const stock = (id) => db.prepare("select number from litemall_goods_product where id = ?").get(id).number, fail = [];
  const is = (name, a, b) => { if (a !== b) fail.push(`${name}：应为 ${b}，实际 ${a}`); };
  try {
    go("reduceStock", 1, 10); if (strict) { is("减 10 后商品 1", stock(1), 90); is("商品 2 不受影响", stock(2), 7); is("库存不足时影响行数", Number(go("reduceStock", 2, 8)), 0); is("库存不足时余量不变", stock(2), 7); }
    const before = stock(1); go("addStock", 1, 10); if (strict) { is("加 10 后商品 1", stock(1), before + 10); is("加库存不影响商品 2", stock(2), 7); is("商品不存在时影响行数", Number(go("addStock", 99, 10)), 0); }
  } catch (e) { fail.push("语句报错 " + e.message); }
  return fail;
}
const rows = mutants.map(([name, set]) => ({ name, original: run(set, false), strict: run(set, true) }));
writeFileSync(new URL("../stock-mutation.json", import.meta.url), JSON.stringify({ at: new Date().toISOString().slice(0, 10), engine: "SQLite " + new DatabaseSync(":memory:").prepare("select sqlite_version() v").get().v, sql, rows }, null, 1));
for (const r of rows) console.log(r.name, "| 原测试：", r.original.length ? "失败" : "通过", "| 加断言：", r.strict.length ? "失败 " + r.strict.join("；") : "通过");
