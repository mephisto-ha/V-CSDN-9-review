'use client'; // 需要显示提交状态和错误，所以是客户端组件。整个项目里只有两个
import { useActionState } from 'react';
import { publish } from '@/app/actions';
 
export function PostForm() {
  const [state, action, pending] = useActionState(publish, {});
  return (
    <form action={action}>
      <p><label>标题 <input name="title" required maxLength={80} defaultValue={state.title} /></label></p>
      <p><label>正文 <textarea name="body" required maxLength={2000} rows={4} defaultValue={state.body} /></label></p>
      <button disabled={pending}>{pending ? '正在发布' : '发布'}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
