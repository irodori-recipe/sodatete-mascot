import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const rd=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('はじめからいる相棒は、みんな3Dの体を持っている',()=>{const c={};c.window=c;vm.createContext(c);vm.runInContext(rd('app/data/companions.js'),c);const s=rd('room3d/src/kinds.js'),k=[...s.slice(s.indexOf('export const KINDS'),s.indexOf('\n};')).matchAll(/'([a-z]+-[a-z]+)':\{/g)].map(m=>m[1]);assert.deepEqual(k.sort(),Object.keys(c.COMPANION_GEO).sort());
  const b=rd('app/room3d/room3d.js');for(const i of k)assert.ok(b.includes(i),i+'：room3d.js を作り直す')});
