import test from 'node:test';import assert from 'node:assert/strict';import {readFile,readdir} from 'node:fs/promises';
const J=f=>readFile(new URL('../app/'+f,import.meta.url),'utf8');
// 画面の部品は1つの場所をみんなで使う。if{ } の中に書いた function も外へ出ていき、同じ名前だと、あとから読みこんだほうに上書きされる
test('ちがうファイルで、同じ名前の関数や部品をつくっていない',async()=>{const src=[...(await J('index.html')).matchAll(/<script src="(js\/[^"]+)"/g)].map(m=>m[1]),own={},bad=[];assert.ok(src.length>20);
  for(const f of src){const s=await J(f),wrap=/^(?:if\([^\n]*typeof A!=='undefined'\))?\(\(\)=>\{$/m.exec(s)?.index??1/0;
    for(const m of s.matchAll(/^(?:(?: {2})?(?:async )?function\*? ?|(?:const|let) )([\w$]+)/gm)){if(m.index>wrap)continue;if(own[m[1]]&&own[m[1]]!==f)bad.push(`${m[1]}：${own[m[1]]} と ${f}`);own[m[1]]??=f}}
  assert.ok(own.bgForm&&own.reportForm&&own.giftsSheet);assert.deepEqual(bad,[])});

test('いつも後ろにあるホーム画面の名札(id)が、上にひらく画面と重ならない',async()=>{const ids=s=>new Set([...s.matchAll(/\bid="([a-z][\w-]*)"/gi)].map(m=>m[1])),back=new Set([...ids(await J('index.html')),...ids(await J('js/home.js'))]),bad=[];assert.ok(back.has('clk'));
  for(const f of (await readdir(new URL('../app/js/',import.meta.url))).filter(f=>f.endsWith('.js')&&f!=='home.js'))for(const i of ids(await J('js/'+f)))if(back.has(i))bad.push(i+'：'+f);assert.deepEqual(bad,[])});
