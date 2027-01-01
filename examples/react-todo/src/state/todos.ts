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
