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
