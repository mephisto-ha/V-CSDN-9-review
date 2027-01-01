import type { NextConfig } from 'next';
 
// 新的缓存模型：默认不缓存，需要缓存的地方自己写 'use cache'
const config: NextConfig = { cacheComponents: true, partialPrefetching: true };
export default config;
