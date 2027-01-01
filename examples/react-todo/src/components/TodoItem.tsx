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
