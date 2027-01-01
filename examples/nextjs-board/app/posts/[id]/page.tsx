// 帖子详情。文件夹名里的 [id] 对应网址里会变的部分
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { remove } from '@/app/actions';
import { getPost } from '@/lib/posts';
import { currentUser } from '@/lib/user';
 
type Props = { params: Promise<{ id: string }> }; // params 是异步的，要先 await
 
async function load(params: Props['params']) {
  const { id } = await params;
  const post = /^\d{1,15}$/.test(id) ? await getPost(Number(id)) : null;
  if (!post) notFound();
  return post;
}
 
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await load(params)).title };
}
 
async function DeleteButton({ id, author }: { id: number; author: string }) {
  if ((await currentUser()) !== author) return null; // 只是界面上不显示，真正的检查在 remove 里
  return <form action={remove.bind(null, id)}><button>删除</button></form>;
}
 
async function Detail({ params }: Props) {
  const p = await load(params);
  return (
    <article>
      <h1>{p.title}</h1>
      <p>{p.author}，{p.created}（UTC）</p>
      <p style={{ whiteSpace: 'pre-wrap' }}>{p.body}</p>{/* React 会自动转义，用户写的标签只会显示成文字 */}
      <Suspense fallback={null}><DeleteButton id={p.id} author={p.author} /></Suspense>
    </article>
  );
}
 
export default function Page(props: Props) {
  return (
    <main>
      <p><Link href="/">返回</Link></p>
      <Suspense fallback={<p>正在读取……</p>}><Detail {...props} /></Suspense>
    </main>
  );
}
