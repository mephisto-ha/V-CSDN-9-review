'use server';
// actions.ts 服务端操作。它们本质上是公开的接口，任何人都能直接请求，
// 所以每个函数都要自己检查登录和输入，不能指望界面上藏起了按钮
import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { deletePost, insertPost } from '@/lib/posts';
import { currentUser, endSession, startSession } from '@/lib/user';
 
export type FormState = { error?: string; title?: string; body?: string };
const text = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
 
export async function login(_: FormState, form: FormData): Promise<FormState> {
  const name = text(form, 'name');
  if (name.length < 2 || name.length > 20) return { error: '名字要 2 到 20 个字' };
  await startSession(name); // 示例只要名字。正式项目要在这里验证密码或接入登录服务
  redirect('/');
}
 
export async function logout() {
  await endSession();
  redirect('/');
}
 
export async function publish(_: FormState, form: FormData): Promise<FormState> {
  const user = await currentUser(), title = text(form, 'title'), body = text(form, 'body');
  if (!user) return { error: '登录已过期，请重新登录', title, body };
  if (!title || title.length > 80) return { error: '标题要 1 到 80 个字', title, body }; // 带回已填内容，不让用户重写
  if (!body || body.length > 2000) return { error: '正文要 1 到 2000 个字', title, body };
  const id = insertPost(user, title, body);
  updateTag('posts');       // 让首页的缓存立刻失效，发完就能看到自己的帖子
  redirect(`/posts/${id}`); // redirect 靠抛出特殊异常实现，不要放进 try 里
}
 
export async function remove(id: number) {
  const user = await currentUser();
  if (!user || !Number.isInteger(id) || !deletePost(id, user)) throw new Error('不能删除这篇帖子');
  updateTag('posts');
  redirect('/');
}
