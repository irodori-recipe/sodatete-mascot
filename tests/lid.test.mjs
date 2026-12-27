import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const w={};new Function('window',fs.readFileSync(new URL('../app/data/companions.js',import.meta.url),'utf8'))(w);
test('動物の相棒には、全員まぶたの絵がある',()=>{for(const c in w.COMPANION_GEO)assert.ok(fs.existsSync(new URL(`../app/img/lid-${c}.webp`,import.meta.url)),c)});
