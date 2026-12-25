import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
const J=f=>readFile(new URL('../'+f,import.meta.url),'utf8');
test('ドライブの保存は、使う人の専用の場所だけにさわる',async()=>{const s=await J('app/js/sync.js');
  assert.deepEqual([...new Set(s.match(/googleapis\.com\/auth\/[\w.]+/g))],['googleapis.com/auth/drive.appdata']);assert.match(s,/parents:\['appDataFolder'\]/);assert.match(s,/spaces:'appDataFolder'/);assert.doesNotMatch(s,/permissions\?/)});
test('drive_id が空のあいだは、ドライブの部品は何もしない',async()=>{const s=await J('app/js/sync.js');assert.match(s,/^if\(typeof A!=='undefined'\)\(\(\)=>\{\nif\(!window\.DRIVE_ID\)return;$/m);
  assert.equal((await J('app/index.html')).includes('DRIVE_ID'),false);assert.match(await J('scripts/build.mjs'),/cfg\.drive_id\?/)});
test('クライアントの秘密の鍵を置いていない',async()=>{for(const f of['app/js/sync.js','site.config.json'])assert.doesNotMatch(await J(f),/GOCSPX|client_secret/)});
test('プライバシーポリシーは別のページとしてひらき、説明書の目じるしはそろっている',async()=>{const p=await J('app/privacy/index.html');assert.match(p,/drive\.appdata/);assert.doesNotMatch(p,/@gmail/);assert.match(await J('pwa/sw.js'),/\['guide','privacy'\]/);
  const g=await J('app/guide/index.html');for(const k of['sync','nosync'])assert.equal(g.split(`<!--${k}:-->`).length,g.split(`<!--:${k}-->`).length);assert.match(g,/<!--sync:--><article class="wide" id="sync">/)});
