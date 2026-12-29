import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';
const w={},run=f=>new Function('window',readFileSync(new URL(f,import.meta.url),'utf8'))(w);run('../app/data/events.js');
const tool=readFileSync(new URL('../app/js/tooldata.js',import.meta.url),'utf8'),ranks=n=>JSON.parse(tool.match(new RegExp(`\\b${n}=(\\[[^\\]]*\\])`))[1].replaceAll("'",'"'));
for(const[name,L,S,R]of[['IRIAM',w.EVENTS,w.EVENT_SRC,ranks('RANKS')],['Palmu',w.PEVENTS,w.PEVENT_SRC,ranks('PRANKS')]])test(`${name}の公式イベントの一覧がそろっている`,()=>{
  assert.ok(L.length);const seen=new Set();
  for(const[n,k,from,to,rank,src]of L){assert.ok(n&&['r','a','m','o'].includes(k),n);assert.match(from,/^\d{4}-\d\d-\d\d$/);assert.match(to,/^\d{4}-\d\d-\d\d$/);assert.ok(from<=to,n);assert.ok(S[src],n);
    for(const x of rank?rank.split(','):[]){const[a,b=a]=x.split('～');assert.ok(R.indexOf(a)>=0&&R.indexOf(a)<=R.indexOf(b),n+' '+x)}
    assert.ok(!seen.has(n+from),'同じものが2回: '+n);seen.add(n+from)}
});
test('計画の配信アプリの目印は、読みこみ直しても残る',()=>{assert.ok(tool.includes("...(x.app==='palmu'?{app:'palmu'}:{})"))});
