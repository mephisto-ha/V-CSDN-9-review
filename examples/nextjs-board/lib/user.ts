// user.ts 从 Cookie 里取出当前用户。读 Cookie 只能在请求时进行，所以用到它的组件要包在 Suspense 里
import { cookies } from 'next/headers';
import { open, seal } from './session';
 
const NAME = 'session', DAY = 86_400;
 
function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error('请设置至少 32 位的 SESSION_SECRET'); // 不给默认值，避免带着弱密钥上线
  return s;
}
 
export async function currentUser(): Promise<string | null> {
  return open((await cookies()).get(NAME)?.value, secret());
}
 
export async function startSession(name: string) {
  (await cookies()).set(NAME, seal(name, secret(), Date.now() + 7 * DAY * 1000), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 7 * DAY, path: '/',
  });
}
 
export async function endSession() {
  (await cookies()).delete(NAME);
}
