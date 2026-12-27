import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const r=f=>fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8');
const D=new Function(r('tooldata.js').match(/^const DEBUT=.*$/m)[0]+r('tooldata.js').match(/^const DEBUT_P=.*$/m)[0]+';return[DEBUT,DEBUT_P]')();
const dbId=new Function('DEBUT','return '+r('tools.js').match(/dbId=(\(c,n,i\)=>\{.*\});/)[1])(D[0]);
test('デビュー前準備：Palmu用も同じ5つの分類で、番号が重ならない',()=>{assert.deepEqual(D[1].map(c=>c[0]),D[0].map(c=>c[0]));for(const L of D){const ids=L.flatMap(c=>c[2].map((n,i)=>dbId(c,n,i)));assert.equal(new Set(ids).size,ids.length)}});
test('デビュー前準備：IRIAMの番号は前と同じ。同じ項目はチェックを引きつぐ',()=>{for(const c of D[0])c[2].forEach((n,i)=>assert.equal(dbId(c,n,i),c[0]+'-'+i));assert.equal(dbId(D[1][4],'初配信の日の決定',1),'plan-1');assert.match(dbId(D[1][0],D[1][0][2][2],2),/^p-/)});
test('デビュー前準備：Palmu用にIRIAMだけの話を入れない',()=>{assert.ok(!/IRIAM|バナイベ|立ち絵/.test(JSON.stringify(D[1])))});
