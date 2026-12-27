import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
const J=f=>readFile(new URL('../'+f,import.meta.url),'utf8');
test('お渡しリンク：使う許可は drive.file だけ。許可は端末に保存しない',async()=>{const s=await J('app/js/drive.js');
  assert.deepEqual([...new Set(s.match(/googleapis\.com\/auth\/[\w.]+/g))],['googleapis.com/auth/drive.file']);assert.match(s,/if\(!window\.DRIVE_ID\)return;/);assert.doesNotMatch(s,/setItem\([^)]*tok/);assert.match(s,/type:'anyone',role:'reader'/)});
test('お渡しリンク：プライバシーポリシーに書いてあり、目じるしがそろっている',async()=>{for(const f of['app/privacy/index.html','app/guide/index.html']){const p=await J(f);for(const k of['link','nolink'])assert.equal(p.split(`<!--${k}:-->`).length,p.split(`<!--:${k}-->`).length)}
  const p=await J('app/privacy/index.html');assert.match(p,/drive\.file/);assert.match(p,/曲のサムネの表示：YouTube/)});
