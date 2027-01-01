// db.ts 数据库连接。用 Node 自带的 SQLite，不用另外安装
import { DatabaseSync } from 'node:sqlite';
 
/** 开发时每次改代码都会重新加载模块。把连接挂在 globalThis 上，才不会越开越多。 */
const store = globalThis as { __db?: DatabaseSync };
 
export function db() {
  if (!store.__db) {
    const d = new DatabaseSync(process.env.DB_PATH ?? 'board.db');
    d.exec(`
      pragma journal_mode = wal;
      pragma busy_timeout = 3000;
      create table if not exists posts(
        id      integer primary key,
        author  text not null,
        title   text not null check (length(title) between 1 and 80),
        body    text not null check (length(body) between 1 and 2000),
        created text not null default (datetime('now'))
      );
    `);
    store.__db = d;
  }
  return store.__db;
}
