import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const rd=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),src=rd('app/js/room.js');
const make=(win={},flag=null,sl='day',md='light')=>new Function('window','localStorage','slot','mode',src+';return{WOOD,roomOn,roomWood}')(win,{getItem:()=>flag},()=>sl,()=>md);
const levels=new Set(eval(rd('app/js/data.js').match(/window\.ROOM=(\[.*?\]\]);/s)[1]).map(r=>r[0]));
test('家具の絵がそろっていて、縦横の比がくずれない',()=>{for(const[k,,,,w,h]of make().WOOD){const b=fs.readFileSync(new URL(`../app/img/room/wood-${k}.webp`,import.meta.url));assert.equal(b.toString('latin1',8,12),'WEBP');assert.equal(b.toString('latin1',12,16),'VP8X');
  const W=b.readUIntLE(24,3)+1,H=b.readUIntLE(27,3)+1;assert.ok(Math.abs(W/H-w/h)/(W/H)<.02,k)}});
test('成長の記録に書いてあるレベルで、家具が出る',()=>{const R=make();for(const[k,n]of R.WOOD){if(n>1)assert.ok(levels.has(n),k);assert.ok(R.roomWood(n).includes(`wood-${k}.webp`),k);if(n>1)assert.ok(!R.roomWood(n-1).includes(`wood-${k}.webp`),k)}});
test('ためしている間は、合図のある端末だけに出す',()=>{assert.equal(make({ROOM_TEST:true}).roomOn(),false);assert.equal(make({ROOM_TEST:true},'1').roomOn(),true);assert.equal(make({}).roomOn(),true)});
test('夜は暗い空、ダークは少し暗くする',()=>{assert.ok(make({},null,'late').roomWood(1).includes('#28356b'));assert.ok(!make().roomWood(1).includes('brightness'));assert.ok(make({},null,'day','dark').roomWood(1).includes('brightness'))});
