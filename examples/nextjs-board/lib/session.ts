// session.ts 签名的登录凭证。用户能看到内容，但改一个字就会验证失败
import { createHmac, timingSafeEqual } from 'node:crypto';
 
const sign = (text: string, secret: string) => createHmac('sha256', secret).update(text).digest('base64url');
 
export function seal(name: string, secret: string, expires: number): string {
  const body = Buffer.from(JSON.stringify({ name, expires })).toString('base64url');
  return `${body}.${sign(body, secret)}`;
}
 
/** 验证通过返回名字，否则返回 null。过期时间写在签名里面，用户没法自己延长。 */
export function open(token: string | undefined, secret: string, now = Date.now()): string | null {
  const [body, mac] = token?.split('.') ?? [];
  if (!body || !mac) return null;
  const want = Buffer.from(sign(body, secret)), got = Buffer.from(mac);
  // 逐字比较会因为耗时不同而泄露信息，所以用固定时间的比较
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  const { name, expires } = JSON.parse(Buffer.from(body, 'base64url').toString());
  return expires > now ? name : null;
}
