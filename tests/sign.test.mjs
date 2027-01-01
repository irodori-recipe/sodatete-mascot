import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
// 端末をそろえる機能の「記録のしるし」。新しい項目を足した時に、中身が同じ記録のしるしが変わると、使っている人みんなの記録が「変わった」扱いになってしまう。
// 下のしるしは、2027-01-01 に公開していた版（b51d85d）で出した値。変わった時は、値を書きかえずに、sync.js の sign() で、はじめの値のままの項目を外す
const rd=f=>fs.readFileSync(new URL('../app/'+f,import.meta.url),'utf8');
function load(read=rd){const c={localStorage:{getItem:()=>null,setItem(){}},console,TextEncoder};c.window=c;vm.createContext(c);const s=read('js/sync.js'),m=s.match(/const stable[\s\S]*?\+'-'\+u\.length\}/);assert.ok(m,'sign がみつからない');
  vm.runInContext(['js/data.js','data/companions.js','data/events.js','data/news.js','data/furniture.js','js/tooldata.js','js/core.js'].map(read).join('\n')+'\n'+'const crc32=u=>{let r=-1;for(const b of u){r^=b;for(let i=0;i<8;i++)r=r>>>1^(r&1?0xEDB88320:0)}return(r^-1)>>>0};\n'+m[0]+'\n;globalThis.T={sign,normalize,FRESH}',c);return c.T}
const OLD={v:1,ready:true,user:'テスト',comp:'jolly-green',mname:'みどり',persona:'ottori',xp:345,coins:120,ledger:{first:1,'login:2026-12-26':1},owned:['outfit-salopette'],equip:{outfit:'outfit-salopette',head:'',acc:''},streams:[{id:'aaaa1',title:'おしゃべり枠',at:'2026-12-27T21:00',weekly:true}],reminders:[{id:'bbbb1',title:'収録',at:'2026-12-28T10:00',repeat:'none'}],reflections:[{id:'cccc1',date:'2026-12-26',title:'',hi:'たのしかった',next:'',fol:12}]};
const T=load(),G=['l82kbq-3215','u5fopo-2868'];
test('記録のしるし：公開していた版と、同じ記録なら同じしるしになる',()=>{assert.equal(T.sign(OLD),G[0]);assert.equal(T.sign({v:1,xp:0}),G[1])});
test('記録のしるし：使い方・予定・日記をかえた時は「変わった」と数え、ひらいただけでは数えない',()=>{const a=T.sign(OLD);assert.notEqual(T.sign({...OLD,use:'life'}),a);assert.equal(T.sign({...OLD,use:'live'}),a);assert.notEqual(T.sign({...OLD,mname:'べつ'}),a);assert.equal(T.sign({...OLD,ntc:'20261231a'}),a)});
