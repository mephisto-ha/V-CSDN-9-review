// types.ts 全项目共用的类型。先定数据长什么样，再写其他代码
 
export type Todo = { id: string; text: string; done: boolean };
export type Filter = 'all' | 'active' | 'done';
 
/** 存取数据的约定。界面只依赖这个约定，不关心数据到底存在哪里。 */
export interface TodoApi {
  load(): Promise<Todo[]>;
  save(todos: Todo[]): Promise<void>;
}
