import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFile} from 'node:fs/promises';
const J=f=>readFile(new URL('../app/'+f,import.meta.url),'utf8');
const c=vm.createContext({module:{exports:{}},P:{},localStorage:{getItem:()=>null,setItem(){}}});
vm.runInContext([await J('js/data.js'),await J('data/companions.js'),await J('data/hands.js'),(await J('data/events.js')).replaceAll('window.','globalThis.'),(await J('data/news.js')).replaceAll('window.','globalThis.'),await J('js/tooldata.js'),await J('js/core.js'),await J('js/rank.js'),await J('js/vow.js')].join('\n').replaceAll('window.','globalThis.')+';globalThis.T={normalize,rkSim,rkNow,rkMix,dAdd,dGap,vwTotal,vwEnd,vwState,vwLeft}',c);
const {normalize,rkSim,rkNow,rkMix,dAdd,dGap,vwTotal,vwEnd,vwState,vwLeft}=c.T,j=x=>JSON.parse(JSON.stringify(x));
const R=(o={})=>({date:'2026-03-31',rank:'C3',left:1,need:18,pass:3,days:{},...o});
test('「あと○日」は公式ヘルプの使用例どおり',()=>{
  let s=rkSim(R(),'2026-04-10','2026-03-31');assert.equal(s['2026-03-31'].end,'2026-04-01');assert.ok(s['2026-04-01'].ev);assert.equal(s['2026-04-02'].end,'2026-04-08');
  s=rkSim(R({days:{'2026-03-31':{p:'s'}}}),'2026-04-10','2026-03-31');assert.equal(dGap('2026-03-31',s['2026-03-31'].end),2);assert.ok(s['2026-04-02'].ev);
  s=rkSim(R({days:{'2026-04-01':{p:'s'}}}),'2026-04-10','2026-03-31');assert.equal(dGap('2026-04-01',s['2026-04-01'].end),1);
  s=rkSim(R({days:{'2026-04-02':{p:'s'}}}),'2026-04-20','2026-03-31');assert.ok(s['2026-04-01'].ev);assert.equal(dGap('2026-04-02',s['2026-04-02'].end),7)});
const wk=(v,o={})=>rkSim(R({date:'2026-12-01',left:6,days:Object.fromEntries(v.map((x,i)=>[dAdd('2026-12-01',i),{a:x}])),...o}),'2026-12-20','2026-12-20');
test('18でその日にアップ、12でキープ、11でダウン',()=>{
  let s=wk(['6','6','6','1']);assert.equal(s['2026-12-03'].ev,'up');assert.equal(s['2026-12-04'].rank,'C4');assert.equal(s['2026-12-04'].sc,1);assert.equal(s['2026-12-04'].end,'2026-12-10');
  s=wk(['2','2','2','2','2','1','1']);assert.equal(s['2026-12-07'].ev,'keep');assert.equal(s['2026-12-08'].rank,'C3');assert.equal(s['2026-12-08'].sc0,0);
  s=wk(['2','2','2','2','1','1','1']);assert.equal(s['2026-12-07'].ev,'down');assert.equal(s['2026-12-08'].rank,'C2');
  s=wk(['0','0','0','0','0','0','0'],{rank:'D'});assert.equal(s['2026-12-07'].ev,'keep');assert.equal(s['2026-12-08'].rank,'D');
  s=wk(['6','6','6'],{rank:'S3'});assert.equal(s['2026-12-04'].rank,'S3')});
test('決まっていない日があるうちは、ダウンと言わない',()=>{const s=rkSim(R({date:'2026-12-01',left:6}),'2026-12-20','2026-12-01');assert.equal(s['2026-12-07'].ev,'yet');assert.equal(s['2026-12-08'].rank,'C3')});
test('途中からでも、いまの画面の数字から計算できる',()=>{const n=rkNow(R({date:'2026-12-24',left:3,need:8,days:{'2026-12-25':{p:'2'}}}),'2026-12-24');assert.deepEqual([n.now,n.keep,n.up,n.left,n.last,n.total,n.open],[10,2,8,3,'2026-12-27',12,3])});
test('月曜のスキップパスは、前の週に配信した時だけ・10枚まで',()=>{let s=wk(['1']);assert.equal(s['2026-12-07'].pass,4);s=wk(['0','0','0','0','0','0','0','0']);assert.equal(s['2026-12-07'].pass,3);s=wk(['1'],{pass:10});assert.equal(s['2026-12-07'].pass,10)});
test('組み合わせの案は、かならず目標にとどき、日数も合う',()=>{for(let n=1;n<=17;n++)for(let need=1;need<=18;need++){const M=j(rkMix(need,n));if(need>n*6){assert.equal(M.length,0);continue}assert.ok(M.length);for(const m of M){assert.equal(m.vals.length,n);assert.ok(m.vals.reduce((a,b)=>a+ +b,0)>=need);assert.equal(m.s,m.vals.reduce((a,b)=>a+ +b,0))}}});
test('禁止は日付で区切り、ギフトでのびて、上限で止まる',()=>{const v={kind:'ban',n:3,per:1,base:0,cap:5,from:'2026-12-25',did:0};assert.equal(vwEnd(v),'2026-12-27');assert.equal(vwState(v,'2026-12-24'),'soon');assert.equal(vwLeft(v,'2026-12-24'),3);assert.equal(vwLeft(v,'2026-12-25'),3);assert.equal(vwLeft(v,'2026-12-27'),1);assert.equal(vwState(v,'2026-12-28'),'fin');assert.equal(vwTotal({...v,n:99}),5);
  const w={kind:'work',n:4,per:10,base:5,cap:'',did:20};assert.equal(vwLeft(w,'2026-12-24'),25);assert.equal(vwState({...w,did:45},'2026-12-24'),'fin')});
test('古い記録・こわれた記録も読める',()=>{let s=j(normalize({v:1,xp:5}));assert.deepEqual([s.tms,s.vows,s.calw,s.rank.on,s.rank.days],[[],[],0,false,{}]);
  s=j(normalize({tms:[{id:'tm001',name:'x',sec:-4,snd:'javascript:1'}],rank:{on:true,date:'2026-12-24',rank:'Z',need:99,days:{'2026-12-24':{p:'9',a:'4',b2:'8',ev:'x'},bad:{a:'1'},'2026-12-25':{p:'z'}}},vows:[{kind:'ban',per:0,cap:''}],calw:9}));
  assert.deepEqual([s.tms[0].sec,s.tms[0].snd,s.rank.rank,s.rank.need,s.rank.days],[1,'syn:fan','D',18,{'2026-12-24':{a:'4'}}]);assert.deepEqual([s.vows[0].per,s.vows[0].cap,s.calw],[1,'',2]);assert.deepEqual(j(normalize(s)),s)});

const P=(v,o={})=>wk(v,{app:'palmu',...o});
test('Palmu：14段階、スキップカードは週2枚',()=>{let s=P(['6','6','6'],{rank:'C3'});assert.equal(s['2026-12-04'].rank,'B1');s=P(['6','6','6'],{rank:'S'});assert.equal(s['2026-12-04'].rank,'SS');s=P(['6','6','6'],{rank:'A3'});assert.equal(s['2026-12-04'].rank,'A4');s=P(['1'],{pass:3});assert.equal(s['2026-12-07'].pass,5);s=P(['1'],{pass:9});assert.equal(s['2026-12-07'].pass,10)});
test('Palmu：ダウンした次の期間はアップしない。キープのあとは戻れる（公式ヘルプの例）',()=>{
  const s=P(['1','1','1','1','1','1','1', '6','6','6','6','1','1','1', '6','6','6'],{rank:'B3'});
  assert.equal(s['2026-12-07'].ev,'down');assert.equal(s['2026-12-10'].ev,undefined);assert.equal(s['2026-12-10'].lock,true);assert.equal(s['2026-12-14'].ev,'keep');assert.equal(s['2026-12-14'].next,'B2');assert.equal(s['2026-12-17'].ev,'up');assert.equal(s['2026-12-17'].next,'B3')});
test('Palmu：C1からDに下がったときは、すぐアップできる',()=>{const s=P(['1','1','1','1','1','1','1','6','6','6'],{rank:'C1'});assert.equal(s['2026-12-08'].rank,'D');assert.equal(s['2026-12-10'].ev,'up')});
test('Palmu：保存しても残り、IRIAMの記録も消えない',()=>{const s=j(normalize({rank:{app:'palmu',on:true,date:'2026-12-27',rank:'SS',lock:true,dm:90,days:{'2026-12-27':{m:75}}},rank2:{on:true,date:'2026-12-01',rank:'C4',days:{'2026-12-01':{a:'2'}}}}));assert.deepEqual([s.rank.rank,s.rank.lock,s.rank.dm,s.rank.days['2026-12-27'].m,s.rank2.rank,s.rank2.days['2026-12-01'].a],['SS',true,90,75,'C4','2']);const o=j(normalize({}));assert.equal(o.rank2,null);assert.ok(!('app' in o.rank))});
test('レポートは、どのアプリの記録かを保存する',()=>{const s=j(normalize({reports:[{date:'2027-01-01',rank:'SS',pt:200000,app:'palmu'},{date:'2027-01-01',rank:'C5',pt:10}]}));assert.deepEqual(s.reports.map(r=>[r.rank,r.app]),[['SS','palmu'],['C5',undefined]])});
