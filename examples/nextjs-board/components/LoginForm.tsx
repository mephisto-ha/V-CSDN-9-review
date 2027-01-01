'use client';
import { useActionState } from 'react';
import { login } from '@/app/actions';
 
export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action}>
      <label>名字 <input name="name" required minLength={2} maxLength={20} /></label>
      <button disabled={pending}>{pending ? '正在登录' : '登录'}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
