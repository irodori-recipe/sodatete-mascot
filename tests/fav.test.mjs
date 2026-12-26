import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const r=f=>fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8');
test('お気に入りは、前の版の記録とくらべても「変わった」と数えず、両方のこすときは合わせる',()=>{const s=r('sync.js');assert.ok(s.includes('if(!c.favs.length)delete c.favs'));assert.ok(s.includes('S2.favs=[...new Set([...S2.favs,...other.favs])]'))});
test('お気に入りの番号は、形の合うものだけを1回ずつ読みこむ',()=>{const line=/s\.favs=.*;/.exec(r('core.js'))[0],run=v=>new Function('r','s',line+'return s.favs')({favs:v},{});assert.deepEqual(run(['outfit-a','outfit-a',3,'"><x','k1']),['outfit-a','k1']);assert.deepEqual(run('x'),[]);assert.deepEqual(run(undefined),[])});
