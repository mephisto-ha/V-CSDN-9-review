import assert from 'node:assert/strict';
import { test } from 'node:test';
import { open, seal } from './session.ts';
 
const KEY = 'test-secret', LATER = Date.now() + 1000;
 
test('正常往返', () => assert.equal(open(seal('林晓', KEY, LATER), KEY), '林晓'));
test('过期、改动、换密钥、空值都不通过', () => {
  const t = seal('林晓', KEY, LATER), fake = Buffer.from(JSON.stringify({ name: '管理员', expires: LATER })).toString('base64url');
  assert.equal(open(seal('林晓', KEY, 1), KEY), null);
  assert.equal(open(`${fake}.${t.split('.')[1]}`, KEY), null);
  assert.equal(open(t, 'other'), null);
  assert.equal(open(undefined, KEY), null);
  assert.equal(open('乱写的', KEY), null);
});
