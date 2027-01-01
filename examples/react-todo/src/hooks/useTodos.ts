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
