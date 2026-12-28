import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const J=f=>fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8'),src=J('tools.js'),part=src.match(/const plOf=[\s\S]*?(?=async function bgPlay)/)[0];
const mk=()=>new Function(`const S={bgm:[],pls:[],plon:'',shuf:false},BG={id:''};${part};return{S,BG,bgTurn,bgList}`)();
const ids=n=>Array.from({length:n},(_,i)=>'t'+i),fill=(m,n)=>m.S.bgm=ids(n).map(id=>({id,file:'f'+id}));
const step=(m,d)=>m.BG.id=m.bgTurn(d);
test('ふつうの順番。最後まで行くと、はじめに戻る',()=>{const m=mk();fill(m,3);assert.deepEqual([step(m),step(m),step(m),step(m),step(m,-1)],['t0','t1','t2','t0','t2'])});
test('プレイリストは、えらんだ曲だけを、えらんだ順番で流す',()=>{const m=mk();fill(m,5);m.S.pls=[{id:'p',ids:['t4','t1','none','t2']}];m.S.plon='p';assert.deepEqual([step(m),step(m),step(m),step(m)],['t4','t1','t2','t4']);m.BG.id='t0';assert.equal(m.bgTurn(1),'t4')});
test('シャッフルは、1周で全部の曲が1回ずつ。周のかわり目でも同じ曲が続かない',()=>{for(let r=0;r<300;r++){const m=mk(),n=2+r%7;fill(m,n);m.S.shuf=true;let last='';for(let k=0;k<4;k++){const s=Array.from({length:n},()=>step(m));assert.equal(new Set(s).size,n);assert.notEqual(s[0],last);last=s.at(-1)}}});
test('シャッフルの途中で曲を押しても、その周で同じ曲は出ない',()=>{for(let r=0;r<300;r++){const m=mk();fill(m,6);m.S.shuf=true;const s=[step(m),step(m)],x=ids(6).find(i=>!s.includes(i));m.BG.id=x;s.push(x);for(let k=0;k<3;k++)s.push(step(m));assert.equal(new Set(s).size,6)}});
test('シャッフルの「まえの曲」は、流れた順にもどる',()=>{const m=mk();fill(m,5);m.S.shuf=true;const a=step(m),b=step(m);step(m);assert.equal(step(m,-1),b);assert.equal(step(m,-1),a);assert.equal(step(m,-1),a)});
test('1曲だけ・0曲・途中で曲がふえたとき',()=>{const m=mk();m.S.shuf=true;assert.equal(m.bgTurn(1),'');fill(m,1);assert.equal(step(m),'t0');assert.equal(step(m),'t0');fill(m,4);const s=[m.BG.id,step(m),step(m),step(m)];assert.equal(new Set(s).size,4)});
test('使っていない人の記録は、前の版と同じに数える',()=>{const s=J('sync.js');for(const k of['if(!c.pls.length)delete c.pls','if(!c.plon)delete c.plon','if(!c.shuf)delete c.shuf'])assert.ok(s.includes(k),k)});
test('YouTubeのリンクから動画の番号をとり出す。サムネは、使う人がオンにしたときだけ',async()=>{const s=src,yt=/yt=(u=>\/.*?\/i\.test\(u\))/.exec(s)[1],f=new Function(`const yt=${yt};${/const ytId=.*$/m.exec(s)[0]}return ytId`)();
  for(const u of['https://www.youtube.com/watch?v=abcdefghi-_','https://m.youtube.com/watch?list=x&v=abcdefghi-_&t=3','https://youtu.be/abcdefghi-_?si=1','https://youtube.com/shorts/abcdefghi-_','https://www.youtube.com/live/abcdefghi-_?a','https://music.youtube.com/watch?v=abcdefghi-_'])assert.equal(f(u),'abcdefghi-_',u);
  for(const u of['https://www.youtube.com/@name','https://youtube.com/playlist?list=PLabcdefghijk','https://example.com/watch?v=abcdefghi-_','https://youtu.be/short',''])assert.equal(f(u),'',u);assert.match(s,/v=S\.ytj&&!x\.file/)});
test('BGMの分け方と検索で、ほんとうに曲がしぼられる',()=>{const body=src.match(/const bgRows=\(\)=>(\(plOf\(\)\?bgList\(\):S\.bgm\)\.filter\(.*?\))\.map\(/)[1],
  bgm=[{id:'a',title:'Asa',artist:'',kind:'bgm',fav:true},{id:'b',title:'Yoru',artist:'Kumo',kind:'kara',fav:false},{id:'c',title:'Hiru',artist:'',kind:'bgm',fav:false}],
  run=(k,q,pl)=>new Function('plOf','bgList','S','bgQ','return '+body)(()=>pl,()=>bgm.slice(1),{bgm},{k,q}).map(x=>x.id).join('');
  assert.equal(run('all',''),'abc');assert.equal(run('bgm',''),'ac');assert.equal(run('kara',''),'b');assert.equal(run('fav',''),'a');assert.equal(run('all','kumo'),'b');assert.equal(run('bgm','hi'),'c');assert.equal(run('kara','asa',true),'bc')});
test('曲の種類は、押すたびにBGMとカラオケが入れかわる',()=>{const body=J('tools2.js').match(/bgkind\(id\)\{(.*?)\},/)[1],x={id:'a',title:'Asa',kind:'bgm'},n=[];
  const f=new Function('id','byId','save','$','bgRows','jacketFill','toast',body),go=()=>f('a',()=>x,()=>n.push('save'),()=>({}),()=>'',()=>{},t=>n.push(t));go();assert.equal(x.kind,'kara');go();assert.equal(x.kind,'bgm');assert.deepEqual(n,['save','カラオケに変えたよ','save','BGMに変えたよ'])});
