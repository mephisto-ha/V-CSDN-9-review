// posts.ts 帖子的读取和写入。页面和操作都通过它，不直接写 SQL
import { cacheLife, cacheTag } from 'next/cache';
import { db } from './db';
 
export type Post = { id: number; author: string; title: string; body: string; created: string };
 
/** 所有人看到的都一样，所以可以缓存。发帖后用标签让它失效。 */
export async function listPosts(): Promise<Post[]> {
  'use cache';
  cacheLife('minutes');
  cacheTag('posts');
  return db().prepare('select * from posts order by id desc limit 50').all().map((r) => ({ ...r }) as Post);
}
 
export async function getPost(id: number): Promise<Post | null> {
  'use cache';
  cacheLife('hours');
  cacheTag('posts', `post-${id}`); // 参数会自动成为缓存的一部分，每篇各存一份
  const row = db().prepare('select * from posts where id = ?').get(id);
  return row ? ({ ...row } as Post) : null;
}
 
export function insertPost(author: string, title: string, body: string): number {
  return Number(db().prepare('insert into posts(author, title, body) values (?, ?, ?)').run(author, title, body).lastInsertRowid);
}
 
/** 条件里带上作者：不是自己的帖子，一行也删不掉。返回是否真的删了。 */
export function deletePost(id: number, author: string): boolean {
  return db().prepare('delete from posts where id = ? and author = ?').run(id, author).changes === 1;
}
