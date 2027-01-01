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
