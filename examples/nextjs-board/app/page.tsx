// 首页由两种内容组成：帖子列表大家都一样，走缓存；用户面板因人而异，请求时再算
import Link from 'next/link';
import { Suspense } from 'react';
import { UserPanel } from '@/components/UserPanel';
import { listPosts } from '@/lib/posts';
 
export default async function Home() {
  const posts = await listPosts();
  return (
    <main>
      <h1>留言板</h1>
      <Suspense fallback={<p>正在读取登录状态……</p>}><UserPanel /></Suspense>
      <h2>最新帖子</h2>
      {posts.length === 0 && <p>还没有帖子，登录后发第一篇</p>}
      <ul>{posts.map((p) => <li key={p.id}><Link href={`/posts/${p.id}`}>{p.title}</Link>，{p.author}</li>)}</ul>
    </main>
  );
}
