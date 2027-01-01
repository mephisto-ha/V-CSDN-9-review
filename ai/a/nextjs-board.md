# Next.js 留言板

- 课号：ts.21、webdev.25
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-ts.21
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

用新的缓存模型，把“大家看到的一样”和“因人而异”放在同一个页面里，并演示服务端操作的权限检查。

## 一、怎么运行

```bash
npm install
cp .env.example .env.local  # 填写 SESSION_SECRET
npm run dev
npm test
npm run build && npm start
```

验证情况：构建通过，并用浏览器走完登录、发帖、越权访问和删除。

## 二、项目架构

| 目录 | 放什么 | 运行在哪里 |
| --- | --- | --- |
| `app/` | 网址对应的页面和服务端操作 | 服务器 |
| `components/` | 可复用的界面 | 默认服务器，标了 use client 的在浏览器 |
| `lib/` | 数据库、会话、业务读写 | 只在服务器 |

首页的处理方式：

```
首页
├── 帖子列表      'use cache'，大家一样，提前生成
└── UserPanel     读 Cookie，因人而异，包在 Suspense 里请求时再算
```

构建结果里首页显示为 Partial Prerender，说明静态部分会立刻送到，个人部分随后补上。发帖后 `updateTag('posts')` 让列表缓存失效。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `next.config.ts` | 打开新的缓存模型 |
| `app/layout.tsx` | 所有页面共用的外壳 |
| `app/page.tsx` | 首页，缓存内容和个人内容并存 |
| `app/posts/[id]/page.tsx` | 帖子详情和标题 |
| `app/actions.ts` | 登录、发帖、删帖的服务端操作 |
| `lib/posts.ts` | 帖子的读写和缓存标签 |
| `lib/user.ts` | 从 Cookie 取当前用户 |
| `lib/session.ts` | 签名和验证，不依赖框架 |
| `lib/db.ts` | 数据库连接和建表 |
| `components/UserPanel.tsx` | 登录后看到的面板 |
| `components/LoginForm.tsx` | 登录表单 |
| `components/PostForm.tsx` | 发帖表单 |
| `lib/session.test.ts` | 签名的测试 |
| `package.json` | 依赖和命令 |
| `tsconfig.json` | 类型检查配置 |
| `.env.example` | 环境变量样例 |

## 四、为什么这样分

- 只有两个表单是客户端组件，其余都在服务器运行，发到浏览器的代码很少

- 权限在 `actions.ts` 和 SQL 条件里检查。界面上藏起删除按钮只是为了好看，不算保护

- `session.ts` 不导入 Next.js，所以能用 Node 自带的测试工具直接测

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| blocking-route 或 Uncached data was accessed outside of Suspense | 读了 Cookie 或数据库却没有缓存也没有包 Suspense | 是哪个组件，按提示包起来或加 use cache |
| Hydration failed | 服务器和浏览器算出的内容不同 | 有没有用当前时间、随机数、window |
| 发帖后列表没有更新 | 缓存没有失效 | updateTag 的标签和 cacheTag 是否一致 |
| redirect 之后代码仍在 catch 里报错 | redirect 靠抛异常实现 | 不要把它放进 try |
| 找不到帖子却返回 200 | 页面已经开始流式发送，状态码改不了 | 需要准确的 404 时，在发送前先检查 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 加上评论，想清楚评论的缓存标签该怎么设

2. 把登录换成真正的账号密码，密码用 Argon2 保存

3. 给发帖加频率限制

## 七、交给 AI 的提示词

```
读一遍 app/page.tsx 和 lib/posts.ts，用自己的话说明首页哪些内容被缓存、多久失效、什么操作会让它立刻失效。然后指出如果把 currentUser 放进缓存函数会发生什么。
```

## next.config.ts

打开新的缓存模型

````
import type { NextConfig } from 'next';

// 新的缓存模型：默认不缓存，需要缓存的地方自己写 'use cache'
const config: NextConfig = { cacheComponents: true, partialPrefetching: true };
export default config;
````

## app/layout.tsx

所有页面共用的外壳

````
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = { title: { default: '留言板', template: '%s - 留言板' } };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="zh-CN"><body style={{ maxWidth: 640, margin: '32px auto', padding: '0 16px', lineHeight: 1.7 }}>{children}</body></html>;
}
````

## app/page.tsx

首页，缓存内容和个人内容并存

````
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
````

## app/posts/[id]/page.tsx

帖子详情和标题

````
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
````

## app/actions.ts

登录、发帖、删帖的服务端操作

````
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
````

## lib/posts.ts

帖子的读写和缓存标签

````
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
````

## lib/user.ts

从 Cookie 取当前用户

````
// user.ts 从 Cookie 里取出当前用户。读 Cookie 只能在请求时进行，所以用到它的组件要包在 Suspense 里
import { cookies } from 'next/headers';
import { open, seal } from './session';

const NAME = 'session', DAY = 86_400;

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error('请设置至少 32 位的 SESSION_SECRET'); // 不给默认值，避免带着弱密钥上线
  return s;
}

export async function currentUser(): Promise<string | null> {
  return open((await cookies()).get(NAME)?.value, secret());
}

export async function startSession(name: string) {
  (await cookies()).set(NAME, seal(name, secret(), Date.now() + 7 * DAY * 1000), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 7 * DAY, path: '/',
  });
}

export async function endSession() {
  (await cookies()).delete(NAME);
}
````

## lib/session.ts

签名和验证，不依赖框架

````
// session.ts 签名的登录凭证。用户能看到内容，但改一个字就会验证失败
import { createHmac, timingSafeEqual } from 'node:crypto';

const sign = (text: string, secret: string) => createHmac('sha256', secret).update(text).digest('base64url');

export function seal(name: string, secret: string, expires: number): string {
  const body = Buffer.from(JSON.stringify({ name, expires })).toString('base64url');
  return `${body}.${sign(body, secret)}`;
}

/** 验证通过返回名字，否则返回 null。过期时间写在签名里面，用户没法自己延长。 */
export function open(token: string | undefined, secret: string, now = Date.now()): string | null {
  const [body, mac] = token?.split('.') ?? [];
  if (!body || !mac) return null;
  const want = Buffer.from(sign(body, secret)), got = Buffer.from(mac);
  // 逐字比较会因为耗时不同而泄露信息，所以用固定时间的比较
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  const { name, expires } = JSON.parse(Buffer.from(body, 'base64url').toString());
  return expires > now ? name : null;
}
````

## lib/db.ts

数据库连接和建表

````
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
````

## components/UserPanel.tsx

登录后看到的面板

````
// UserPanel.tsx 因人而异的部分。它是异步的服务端组件，直接在里面读 Cookie
import { logout } from '@/app/actions';
import { currentUser } from '@/lib/user';
import { LoginForm } from './LoginForm';
import { PostForm } from './PostForm';

export async function UserPanel() {
  const user = await currentUser();
  if (!user) return <LoginForm />;
  return (
    <>
      <form action={logout}>你好，{user} <button>退出</button></form>
      <PostForm />
    </>
  );
}
````

## components/LoginForm.tsx

登录表单

````
'use client';
import { useActionState } from 'react';
import { login } from '@/app/actions';

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action}>
      <label>名字 <input name="name" required minLength={2} maxLength={20} /></label>
      <button disabled={pending}>{pending ? '正在登录' : '登录'}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
````

## components/PostForm.tsx

发帖表单

````
'use client'; // 需要显示提交状态和错误，所以是客户端组件。整个项目里只有两个
import { useActionState } from 'react';
import { publish } from '@/app/actions';

export function PostForm() {
  const [state, action, pending] = useActionState(publish, {});
  return (
    <form action={action}>
      <p><label>标题 <input name="title" required maxLength={80} defaultValue={state.title} /></label></p>
      <p><label>正文 <textarea name="body" required maxLength={2000} rows={4} defaultValue={state.body} /></label></p>
      <button disabled={pending}>{pending ? '正在发布' : '发布'}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
````

## lib/session.test.ts

签名的测试

````
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { open, seal } from './session.ts';

const KEY = 'test-secret', LATER = Date.now() + 1000;

test('正常往返', () => assert.equal(open(seal('林晓', KEY, LATER), KEY), '林晓'));
test('过期、改动、换密钥、空值都不通过', () => {
  const t = seal('林晓', KEY, LATER), fake = Buffer.from(JSON.stringify({ name: '管理员', expires: LATER })).toString('base64url');
  assert.equal(open(seal('林晓', KEY, 1), KEY), null);
  assert.equal(open(`${fake}.${t.split('.')[1]}`, KEY), null);
  assert.equal(open(t, 'other'), null);
  assert.equal(open(undefined, KEY), null);
  assert.equal(open('乱写的', KEY), null);
});
````

## package.json

依赖和命令

````
{
  "name": "nextjs-board",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "node --experimental-strip-types --test lib/session.test.ts"
  },
  "dependencies": { "next": "16.5.1", "react": "19.3.1", "react-dom": "19.3.1" },
  "devDependencies": { "@types/node": "^26.0.0", "@types/react": "19.3.3", "@types/react-dom": "19.3.0", "typescript": "5.9.3" }
}
````

## tsconfig.json

类型检查配置

````
{
  "compilerOptions": {
    "target": "ES2022", "lib": ["dom", "dom.iterable", "esnext"], "strict": true, "noEmit": true, "skipLibCheck": true,
    "module": "esnext", "moduleResolution": "bundler", "resolveJsonModule": true, "isolatedModules": true, "esModuleInterop": true,
    "allowImportingTsExtensions": true, "jsx": "react-jsx", "incremental": true, "plugins": [{ "name": "next" }], "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
````

## .env.example

环境变量样例

````
# 复制成 .env.local。生成：openssl rand -base64 48
SESSION_SECRET=
DB_PATH=board.db
````
