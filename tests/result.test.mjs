import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const js=fs.readFileSync(new URL('../app/js/result.js',import.meta.url),'utf8'),core=fs.readFileSync(new URL('../app/js/core.js',import.meta.url),'utf8'),sync=fs.readFileSync(new URL('../app/js/sync.js',import.meta.url),'utf8');
test('月間リザルトの「見せる項目」は、保存の形とそろっている',()=>{const a=[...js.match(/RS_VAL=(\[\[.*?\]\])/)[1].matchAll(/\['(\w+)'/g)].map(m=>m[1]),b=[...core.match(/s\.rsoff=\[(.*?)\]/)[1].matchAll(/'(\w+)'/g)].map(m=>m[1]);assert.deepEqual(a,['bd','pt','time','com','view']);assert.deepEqual(a,b)});
test('かくす項目がない人の「記録のしるし」は、前と変わらない',()=>assert.match(sync,/if\(!c\.rsoff\.length\)delete c\.rsoff/));
test('枠の絵がそろっている',()=>{for(const n of['snow','aut','hal','aut2','hal2','mask','t1','t2','t3','t4'])assert.ok(fs.existsSync(new URL(`../app/img/free/res-${n}.webp`,import.meta.url)),n)});
