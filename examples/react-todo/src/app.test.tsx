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
