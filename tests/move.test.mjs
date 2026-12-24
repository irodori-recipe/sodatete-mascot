import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
const J=f=>readFile(new URL('../'+f,import.meta.url),'utf8');
// 控えは、端末の中の保存場所をぜんぶふくむ。あとから保存場所を足したときに、控えに入れ忘れないようにする
test('まるごと控えに、端末の中の保存場所がぜんぶ入っている',async()=>{const pick=(s,r)=>JSON.parse(s.match(r)[1].replaceAll("'",'"')).sort();
  assert.deepEqual(pick(await J('app/js/move.js'),/STORES=(\[[^\]]+\])/),pick(await J('app/js/pack.js'),/for\(const s of(\[[^\]]+\])\)if\(!r\.result/))});
