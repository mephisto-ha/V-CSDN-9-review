# React 待办清单

- 课号：js.31、webdev.24
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-js.31
- 来源：V-CSDN 整理
- 许可：站内整理，原文未列出处

---

小到一眼能看完，但结构和大项目一样。重点看业务规则怎样脱离 React 单独测试。

## 一、怎么运行

```bash
npm install
npm run dev
npm test
npm run build
```

验证情况：6 项测试、类型检查和生产构建通过。

## 二、项目架构

```
main.tsx ──选定存储──> App ──> components（只负责显示）
                        │
                     useTodos（唯一有副作用的地方）
                     ├──> state/todos.ts（纯规则）
                     └──> TodoApi 接口 <── localApi
```

数据只朝一个方向走：用户点击 → 发出一个动作 → `reducer` 算出新状态 → 界面重新显示。要查一个错误，沿这条线逐段看就行。

文件怎么分，看“会不会一起变”。换后端只动 `api`，改规则只动 `state`，改样子只动 `components`。

## 三、每个文件负责什么

建议按这个顺序读。

| 文件 | 作用 |
| --- | --- |
| `src/types.ts` | 数据的形状，先读它 |
| `src/state/todos.ts` | 全部业务规则，纯函数 |
| `src/hooks/useTodos.ts` | 把规则接到 React 和存储 |
| `src/api/localApi.ts` | 存取数据的一种实现 |
| `src/App.tsx` | 组装页面 |
| `src/components/AddForm.tsx` | 输入框 |
| `src/components/TodoItem.tsx` | 单条待办 |
| `src/main.tsx` | 入口，决定用哪种存储 |
| `src/app.test.tsx` | 规则测试和界面测试 |
| `index.html` | 页面外壳 |
| `package.json` | 依赖和命令 |
| `tsconfig.json` | 类型检查配置 |
| `vite.config.ts` | 开发服务器和测试配置 |

## 四、为什么这样分

- 规则是普通函数，测试几毫秒就能跑完，也不需要模拟点击

- `App` 从参数里接收存储，测试时传一个假的进去就行

- 完成数量、筛选结果都是算出来的，不存进状态，永远不会对不上

## 五、常见报错怎么查

| 报错或现象 | 原因 | 先查什么 |
| --- | --- | --- |
| Too many re-renders | 渲染过程中直接改了状态 | onClick 是不是写成了 onClick={fn()} |
| Cannot read properties of undefined | 数据还没回来就使用 | 有没有处理 loading 状态 |
| Each child in a list should have a unique key | 列表缺少 key | 用数据自己的编号，不要用序号 |
| 刷新后数据清空 | 读取完成前就把初始的空清单存了回去 | 保存前有没有判断状态是 ready |
| 开发时副作用执行两次 | 严格模式故意的，用来暴露没有清理的副作用 | 清理函数有没有写 |

## 六、扩展设计

每做完一条就跑一遍测试。

1. 加上编辑功能，先想清楚“正在编辑哪一条”的状态该放在哪里

2. 写一个 `httpApi.ts` 连接后端，要求其他文件一行都不改

3. 加撤销功能，提示：把历史状态也放进 reducer

## 七、交给 AI 的提示词

```
我想加“撤销”。先只看 src/state/todos.ts，说明状态要怎么改、每种动作该不该记入历史，给出 reducer 的测试用例。确认后再写实现，不要动组件。
```

## src/types.ts

数据的形状，先读它

````
// types.ts 全项目共用的类型。先定数据长什么样，再写其他代码

export type Todo = { id: string; text: string; done: boolean };
export type Filter = 'all' | 'active' | 'done';

/** 存取数据的约定。界面只依赖这个约定，不关心数据到底存在哪里。 */
export interface TodoApi {
  load(): Promise<Todo[]>;
  save(todos: Todo[]): Promise<void>;
}
````

## src/state/todos.ts

全部业务规则，纯函数

````
// todos.ts 全部业务规则。只有普通函数，没有 React，所以测试起来又快又简单
import type { Filter, Todo } from '../types';

export type State = { status: 'loading' | 'ready' | 'error'; todos: Todo[] };

/** 能发生的事情一共就这些。TypeScript 会检查有没有漏处理。 */
export type Action =
  | { type: 'loaded'; todos: Todo[] }
  | { type: 'failed' }
  | { type: 'added'; id: string; text: string }
  | { type: 'toggled'; id: string }
  | { type: 'removed'; id: string }
  | { type: 'cleared' };

export const initial: State = { status: 'loading', todos: [] };

/** 给出旧状态和发生的事，返回新状态。不修改旧的，也不做网络请求，同样的输入永远得到同样的结果。 */
export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'loaded':
      return { status: 'ready', todos: action.todos };
    case 'failed':
      return { ...state, status: 'error' };
    case 'added': {
      const text = action.text.trim();
      if (!text) return state; // 返回同一个对象，React 就知道不必重新渲染
      return { ...state, todos: [...state.todos, { id: action.id, text, done: false }] };
    }
    case 'toggled':
      return { ...state, todos: state.todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)) };
    case 'removed':
      return { ...state, todos: state.todos.filter((t) => t.id !== action.id) };
    case 'cleared':
      return { ...state, todos: state.todos.filter((t) => !t.done) };
  }
}

// 下面两个是“算出来的数据”，不放进状态里，因此永远不会和清单对不上
export const visible = (todos: Todo[], filter: Filter) =>
  filter === 'all' ? todos : todos.filter((t) => t.done === (filter === 'done'));
export const remaining = (todos: Todo[]) => todos.filter((t) => !t.done).length;
````

## src/hooks/useTodos.ts

把规则接到 React 和存储

````
// useTodos.ts 把纯逻辑接到 React 和存储上。副作用集中在这一个文件
import { useCallback, useEffect, useReducer, useRef } from 'react';
import { initial, reducer } from '../state/todos';
import type { TodoApi } from '../types';

export function useTodos(api: TodoApi) {
  const [state, dispatch] = useReducer(reducer, initial);
  const loaded = useRef(state.todos);

  useEffect(() => {
    let live = true; // 组件已经卸载时，不再更新状态
    api.load().then(
      (todos) => {
        if (!live) return;
        loaded.current = todos;
        dispatch({ type: 'loaded', todos });
      },
      () => live && dispatch({ type: 'failed' }),
    );
    return () => { live = false; };
  }, [api]);

  useEffect(() => {
    // 刚读出来的不用存回去。少了这个判断，读取失败时会把空清单写进存储，用户的数据就没了
    if (state.status !== 'ready' || state.todos === loaded.current) return;
    api.save(state.todos).catch(() => dispatch({ type: 'failed' }));
  }, [api, state]);

  const add = useCallback((text: string) => dispatch({ type: 'added', id: crypto.randomUUID(), text }), []);
  const toggle = useCallback((id: string) => dispatch({ type: 'toggled', id }), []);
  const remove = useCallback((id: string) => dispatch({ type: 'removed', id }), []);
  const clear = useCallback(() => dispatch({ type: 'cleared' }), []);
  return { ...state, add, toggle, remove, clear };
}
````

## src/api/localApi.ts

存取数据的一种实现

````
// localApi.ts 用浏览器本地存储实现 TodoApi。以后换成服务器，只要再写一个实现
import type { Todo, TodoApi } from '../types';

const KEY = 'todos';

/** 存储里的内容可能被用户改过，也可能是旧版本留下的，读出来必须检查，不能直接相信。 */
function isTodo(x: unknown): x is Todo {
  const t = x as Todo;
  return typeof t === 'object' && t !== null && typeof t.id === 'string' && typeof t.text === 'string' && typeof t.done === 'boolean';
}

export const localApi: TodoApi = {
  async load() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? data.filter(isTodo) : [];
  },
  async save(todos) {
    localStorage.setItem(KEY, JSON.stringify(todos));
  },
};
````

## src/App.tsx

组装页面

````
// App.tsx 组装页面。从上到下就能读懂整个界面有什么
import { useState } from 'react';
import { AddForm } from './components/AddForm';
import { TodoItem } from './components/TodoItem';
import { useTodos } from './hooks/useTodos';
import { remaining, visible } from './state/todos';
import type { Filter, TodoApi } from './types';

const FILTERS: Record<Filter, string> = { all: '全部', active: '未完成', done: '已完成' };

export function App({ api }: { api: TodoApi }) {
  const { status, todos, add, toggle, remove, clear } = useTodos(api);
  const [filter, setFilter] = useState<Filter>('all');

  if (status === 'loading') return <p>正在读取……</p>;
  const list = visible(todos, filter);
  return (
    <main>
      <h1>待办清单</h1>
      {status === 'error' && <p role="alert">读取或保存失败，现在的改动可能不会保留。</p>}
      <AddForm onAdd={add} />
      <div role="group" aria-label="筛选">
        {(Object.keys(FILTERS) as Filter[]).map((f) => (
          <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{FILTERS[f]}</button>
        ))}
      </div>
      {list.length ? (
        <ul>{list.map((t) => <TodoItem key={t.id} todo={t} onToggle={toggle} onRemove={remove} />)}</ul>
      ) : (
        <p>{todos.length ? '这个分类下没有内容' : '还没有待办，先添加一条'}</p>
      )}
      <p>还剩 {remaining(todos)} 条 {todos.some((t) => t.done) && <button onClick={clear}>清除已完成</button>}</p>
    </main>
  );
}
````

## src/components/AddForm.tsx

输入框

````
// AddForm.tsx 输入框。正在输入的文字只有它自己关心，所以状态留在这里，不往上放
import { useState, type FormEvent } from 'react';

export function AddForm({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault(); // 阻止浏览器刷新页面
    onAdd(text);
    setText('');
  };
  return (
    <form onSubmit={submit}>
      <label>
        新的待办 <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <button disabled={!text.trim()}>添加</button>
    </form>
  );
}
````

## src/components/TodoItem.tsx

单条待办

````
// TodoItem.tsx 单条待办。memo 让没有变化的行不重新渲染，清单很长时才看得出差别
import { memo } from 'react';
import type { Todo } from '../types';

type Props = { todo: Todo; onToggle: (id: string) => void; onRemove: (id: string) => void };

export const TodoItem = memo(function TodoItem({ todo, onToggle, onRemove }: Props) {
  return (
    <li>
      <label style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        {todo.text}
      </label>
      {/* 只写“删除”的话，读屏软件用户分不清是删哪一条 */}
      <button aria-label={`删除 ${todo.text}`} onClick={() => onRemove(todo.id)}>删除</button>
    </li>
  );
});
````

## src/main.tsx

入口，决定用哪种存储

````
// main.tsx 入口。在这里决定用哪种存储，再传给界面
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { localApi } from './api/localApi';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<StrictMode><App api={localApi} /></StrictMode>);
````

## src/app.test.tsx

规则测试和界面测试

````
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { localApi } from './api/localApi';
import { App } from './App';
import { initial, reducer, remaining, visible } from './state/todos';
import type { Todo, TodoApi } from './types';

const A: Todo = { id: 'a', text: '买菜', done: false };
const B: Todo = { id: 'b', text: '写作业', done: true };
const fake = (todos: Todo[]): TodoApi => ({ load: async () => todos, save: vi.fn(async () => {}) });
afterEach(cleanup);

describe('规则（不需要 React）', () => {
  const s = { status: 'ready' as const, todos: [A, B] };
  test('不修改旧状态', () => {
    const before = structuredClone(s);
    reducer(s, { type: 'toggled', id: 'a' });
    expect(s).toEqual(before);
  });
  test('空白内容不添加', () => expect(reducer(s, { type: 'added', id: 'c', text: '  ' })).toBe(s));
  test('筛选和计数', () => {
    expect(visible(s.todos, 'done')).toEqual([B]);
    expect(remaining(s.todos)).toBe(1);
    expect(reducer(s, { type: 'cleared' }).todos).toEqual([A]);
    expect(reducer(initial, { type: 'loaded', todos: [A] }).status).toBe('ready');
  });
});

describe('界面（像用户一样操作）', () => {
  test('添加、完成、筛选、删除', async () => {
    const api = fake([]), u = userEvent.setup();
    render(<App api={api} />);
    await screen.findByText('还没有待办，先添加一条');
    expect(api.save).not.toHaveBeenCalled(); // 只是打开页面，不应该写存储
    await u.type(screen.getByLabelText('新的待办'), '买菜{Enter}');
    await u.click(screen.getByLabelText('买菜'));
    expect(screen.getByText(/还剩 0 条/)).toBeTruthy();
    await u.click(screen.getByRole('button', { name: '未完成' }));
    expect(screen.getByText('这个分类下没有内容')).toBeTruthy();
    await u.click(screen.getByRole('button', { name: '全部' }));
    await u.click(screen.getByRole('button', { name: '删除 买菜' }));
    expect(api.save).toHaveBeenLastCalledWith([]);
  });
  test('读取失败时不会把空清单存回去', async () => {
    const api: TodoApi = { load: () => Promise.reject(new Error('坏了')), save: vi.fn(async () => {}) };
    render(<App api={api} />);
    await screen.findByRole('alert');
    expect(api.save).not.toHaveBeenCalled();
  });
});

test('本地存储里的坏数据会被过滤', async () => {
  localStorage.setItem('todos', JSON.stringify([A, { id: 1 }, null]));
  expect(await localApi.load()).toEqual([A]);
});
````

## index.html

页面外壳

````
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>待办清单</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
````

## package.json

依赖和命令

````
{
  "name": "react-todo",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  },
  "dependencies": { "react": "19.3.1", "react-dom": "19.3.1" },
  "devDependencies": {
    "@testing-library/dom": "^10.4.0",
    "@testing-library/react": "16.3.3",
    "@testing-library/user-event": "^14.6.0",
    "@types/node": "^26.0.0",
    "@types/react": "19.3.3",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.3.1",
    "jsdom": "31.0.1",
    "typescript": "5.9.3",
    "vite": "8.4.2",
    "vitest": "5.1.2"
  }
}
````

## tsconfig.json

类型检查配置

````
{
  "compilerOptions": {
    "target": "ES2022", "lib": ["ES2022", "DOM", "DOM.Iterable"], "module": "ESNext", "moduleResolution": "bundler",
    "jsx": "react-jsx", "strict": true, "noUncheckedIndexedAccess": true, "noEmit": true, "skipLibCheck": true, "types": ["vite/client"]
  },
  "include": ["src", "vite.config.ts"]
}
````

## vite.config.ts

开发服务器和测试配置

````
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({ plugins: [react()], test: { environment: 'jsdom' } });
````
