# React 状态设计：五条原则和不需要 useEffect 的场景

- 课号：webdev.21
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-webdev.21
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、一句话理解 React

界面是由数据算出来的。你不去改页面，只改数据，React 负责算出新的页面。所以写 React 最重要的问题不是“怎么更新界面”，而是“最少需要哪几个数据”。

## 二、设计状态的五条原则

### 1. 总是一起变的，放在一起

```jsx
const [x, setX] = useState(0);
const [y, setY] = useState(0);
// 改成
const [pos, setPos] = useState({ x: 0, y: 0 });
```

### 2. 不要让状态可能自相矛盾

```jsx
// 有可能同时为 true，这种情况没有意义
const [isSending, setIsSending] = useState(false);
const [isSent, setIsSent] = useState(false);

// 改成一个状态，只有三种可能
const [status, setStatus] = useState('typing'); // 'typing' | 'sending' | 'sent'
```

### 3. 能算出来的，不要存

```jsx
const [items, setItems] = useState([]);
const total = items.reduce((s, i) => s + i.price, 0); // 直接算，永远不会不一致
```

### 4. 同一份数据不要存两遍

选中的条目存编号，不要存整个对象。否则列表里改了名字，选中的那份还是旧的。

```jsx
const [selectedId, setSelectedId] = useState(null);
const selected = items.find((i) => i.id === selectedId);
```

### 5. 不要嵌套太深

很深的结构改起来又长又容易错。改成平铺的表，用编号互相引用。

## 三、状态应该放在哪里

| 情况 | 放在哪里 |
| --- | --- |
| 只有一个组件用 | 组件自己 |
| 两个组件都要用 | 它们最近的共同上级 |
| 很多层都要用，变化少，如主题 | Context |
| 要能分享、能后退，如筛选条件 | 网址参数 |
| 来自服务器的数据 | 专门的请求库，或框架的数据加载方式 |

从上往下选，能用前面的就不用后面的。不要一开始就引入全局状态库。

## 四、哪些 useEffect 应该删掉

`useEffect` 只用来和 React 以外的东西同步，比如订阅事件、操作画布、连接 WebSocket。AI 很喜欢滥用它，下面几种都不需要。

**根据数据算另一份数据**

```jsx
// 多余：会多渲染一次，还可能不一致
useEffect(() => { setFullName(first + last); }, [first, last]);

// 直接算
const fullName = first + last;
```

计算真的很慢时，用 `useMemo`，也不用 `useEffect`。

**响应用户操作**

```jsx
// 不好：提交变成了间接触发，刷新或返回时可能再发一次
useEffect(() => { if (submitted) post('/api/order'); }, [submitted]);

// 好：点击时直接做
async function handleSubmit() { await post('/api/order'); }
```

**切换对象时清空状态**

```jsx
// 换一个用户就重新开始，用 key 最简单
<ProfileForm key={userId} userId={userId} />
```

**通知上级**：在同一个事件处理函数里，同时更新自己和调用上级传来的函数，不要等副作用。

## 五、完整案例：一个可靠的数据列表

需求：输入关键词搜索商品，能选中一个，能看到加载中、没有结果和出错。

先数状态。很多人会写六个：关键词、结果、加载中、出错、是否为空、选中的商品。按五条原则删减后只剩三个：

- 是否为空，可以由结果算出来

- 加载中、出错、有结果互相排斥，合成一个

- 选中的商品只存编号

```jsx
import { useEffect, useState } from 'react';

export function ProductSearch({ search }) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [state, setState] = useState({ status: 'idle', items: [] });

  useEffect(() => {
    if (!query.trim()) { setState({ status: 'idle', items: [] }); return; }
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      setState((s) => ({ ...s, status: 'loading' }));
      try {
        const items = await search(query, ctrl.signal);
        setState({ status: 'done', items });
      } catch (e) {
        if (!ctrl.signal.aborted) setState({ status: 'error', items: [] });
      }
    }, 300);
    return () => { clearTimeout(timer); ctrl.abort(); };   // 新的输入会取消旧的请求
  }, [query, search]);

  const { status, items } = state;
  const selected = items.find((i) => i.id === selectedId);

  return (
    <section>
      <label>搜索商品 <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <p role="status">
        {status === 'loading' && '正在搜索……'}
        {status === 'error' && '没有搜索成功，请重试'}
        {status === 'done' && items.length === 0 && '没有找到，换个词试试'}
      </p>
      <ul>{items.map((i) => (
        <li key={i.id}><button aria-pressed={i.id === selectedId} onClick={() => setSelectedId(i.id)}>{i.name}</button></li>
      ))}</ul>
      {selected && <p>已选：{selected.name}</p>}
    </section>
  );
}
```

这里的 `useEffect` 是合理的，因为它在和 React 以外的网络同步。返回的清理函数同时解决了两件事：用户还在打字时不发请求；旧请求晚到时不会盖住新结果。

正式项目里，缓存、重试、去重这些事建议交给 TanStack Query 这类库，不要每个组件都手写一遍。

## 六、常见问题排查

| 现象 | 常见原因 |
| --- | --- |
| 改了数据界面没变 | 直接修改了原数组或对象，应该创建新的 |
| 无限刷新 | 副作用的依赖里有每次都新建的对象或函数 |
| 开发时请求发了两次 | 严格模式故意多跑一次，用来暴露没有清理的副作用 |
| 列表项内容串位 | `key` 用了序号，应该用稳定的编号 |
| 拿到的是旧值 | 一次事件里的状态是快照，用 `setCount(c => c + 1)` 这种写法 |

## 七、交给 AI 的提示词

```
检查这个组件的状态设计，先不要改代码：
1. 列出所有状态，标出哪些可以由别的数据算出来
2. 标出可能自相矛盾的组合
3. 对每个 useEffect，说明它在和 React 以外的什么东西同步；说不出来的列为可删除
给出最少状态的方案，我确认后再改。
```

## 来源

- React 官方文档 Learn　https://react.dev/learn　CC BY 4.0　用于：状态结构五原则与避免不必要副作用
