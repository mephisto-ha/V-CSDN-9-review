# Next.js 渲染与缓存：use cache、Suspense 和数据更新

- 课号：webdev.22
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-webdev.22
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

本文按启用了 Cache Components 的新模型来写，新建的项目默认就是这样。网上很多教程讲的是旧模型，里面 `export const dynamic`、`revalidate` 这些写法不要混用。

## 一、服务端组件和客户端组件

App Router 里组件默认在服务器运行。只有需要交互的部分才标记为客户端组件。

| 需要什么 | 用哪种 |
| --- | --- |
| 查数据库、读密钥、处理大量数据 | 服务端组件 |
| 点击、输入、`useState`、浏览器接口 | 客户端组件，文件开头写 `'use client'` |

把客户端组件放在尽量靠末端的位置。整个页面都标成客户端，就失去了大部分好处。

```tsx
// app/products/[id]/page.tsx  服务端组件
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  return (
    <main>
      <h1>{product.name}</h1>
      <AddToCart id={product.id} />  {/* 只有这个按钮是客户端组件 */}
    </main>
  );
}
```

## 二、一张表判断每块内容怎么处理

| 内容 | 例子 | 做法 |
| --- | --- | --- |
| 不变的 | 关于我们、导航 | 什么都不用做，会提前生成 |
| 大家看到的一样，偶尔变 | 商品列表、文章 | `'use cache'` 加缓存时长 |
| 每个人不同，或必须最新 | 购物车、库存、账户 | 不缓存，用 `Suspense` 包起来 |

同一个页面可以三种都有。先立刻显示能提前生成的部分，其余的算好后再补上。

## 三、开启和使用缓存

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};
export default nextConfig;
```

```ts
// app/lib/products.ts
import { cacheLife, cacheTag } from 'next/cache';

export async function getProducts(category: string) {
  'use cache';
  cacheLife('hours');
  cacheTag('products');
  return db.query('select * from products where category = $1', [category]);
}
```

参数会自动成为缓存的一部分，不同分类各存一份。

常用的缓存时长：

| 名称 | 多久重新获取一次 | 最长保留 |
| --- | --- | --- |
| `minutes` | 1 分钟 | 1 小时 |
| `hours` | 1 小时 | 1 天 |
| `days` | 1 天 | 1 周 |
| `max` | 30 天 | 1 年 |

## 四、必须最新的内容：Suspense

```tsx
import { Suspense } from 'react';

export default function Page() {
  return (
    <>
      <h1>我的账户</h1>
      <Suspense fallback={<p>正在读取余额……</p>}>
        <Balance />
      </Suspense>
    </>
  );
}
```

占位内容会随页面立刻送到，余额算好后再填进来。没有用 `Suspense` 包住，又没有缓存，开发时会提示这部分阻塞了整个页面。

## 五、改了数据怎么刷新

```ts
'use server';
import { updateTag } from 'next/cache';

export async function renameProduct(id: string, name: string) {
  const user = await requireAdmin();        // 每个服务端操作都要自己检查权限
  await db.query('update products set name = $1 where id = $2', [name, id]);
  updateTag('products');                    // 让用户马上看到自己的修改
}
```

- `updateTag`：在服务端操作里用，改完立刻看到新内容

- `revalidateTag('products', 'max')`：先给旧的，后台再更新，适合晚一点也没关系的内容

服务端操作本质上是公开的接口，任何人都可以直接请求。页面上藏起按钮不算保护，函数里必须检查权限。

## 六、常见问题

**`middleware.ts` 去哪了？** 从 Next.js 16 起改名为 Proxy，功能相同。它适合做跳转和改请求头，不要把它当成唯一的权限检查。

**报 hydration 不一致？** 服务器和浏览器算出的内容不同。常见原因是用了当前时间、随机数、窗口宽度或语言设置。

**环境变量在浏览器里是空的？** 只有以 `NEXT_PUBLIC_` 开头的会发到浏览器。也正因为这样，密钥绝不能用这个开头。

**一定要用 Next.js 吗？** 内部工具、不需要被搜索到的单页应用，用 Vite 加 React 更轻。

## 七、交给 AI 的提示词

```
这个项目使用 Next.js App Router，已启用 cacheComponents。
请先列出这个页面的每块内容，判断属于“不变、大家相同、因人而异或必须最新”，
说明各用什么方式处理、缓存多久、什么操作会让它失效。
我确认后再写代码。不要使用旧模型的 dynamic 和 revalidate 导出。
```

## 来源

- Next.js 官方文档（App Router）　https://nextjs.org/docs/app　MIT　用于：Cache Components、缓存时长、按标签更新、Proxy，核对自 2026-12-24 的文档
