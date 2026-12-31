import test from 'node:test';
import assert from 'node:assert';
import {readFileSync} from 'node:fs';

test('相棒を直して保存した後は、書き直した絵を表示に使う', () => {
  const s = readFileSync(new URL('../app/js/tools2.js', import.meta.url), 'utf8');
  assert.match(s, /await putFile\(im\[k\],k,`\$\{id\}-\$\{k\}`\);im\[k\]=await getFile\(`\$\{id\}-\$\{k\}`\)/);
});
