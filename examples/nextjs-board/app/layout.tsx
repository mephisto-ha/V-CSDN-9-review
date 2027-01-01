import type { Metadata } from 'next';
import type { ReactNode } from 'react';
 
export const metadata: Metadata = { title: { default: '留言板', template: '%s - 留言板' } };
 
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="zh-CN"><body style={{ maxWidth: 640, margin: '32px auto', padding: '0 16px', lineHeight: 1.7 }}>{children}</body></html>;
}
