import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const all=fs.readdirSync(new URL('../app/js/',import.meta.url)).map(f=>[f,fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8')]);
const src=all.find(x=>x[0]==='tools.js')[1],fn=src.match(/async function giveFile[\s\S]*?\n(?=async function saveBlob)/)[0];
async function run({apple=false,type='application/octet-stream',size=10,fail=''}){const log=[],nav={canShare:()=>true,share:async()=>{log.push('共有');if(fail)throw Object.assign(new Error,{name:fail})}},doc={createElement:()=>({click(){log.push('ダウンロード')},remove(){}}),body:{append(){}}},B={type,size};
  const f=new Function('navigator','document','isApple','MB','File','URL','matchMedia','setTimeout','console',fn+';return giveFile')(nav,doc,apple,1048576,class{},{createObjectURL:()=>'x'},()=>({matches:true}),()=>{},{warn(){}});try{await f(B,'a')}catch(e){log.push(e.name)}return log.join('→')}
test('Androidの控え・ZIPは、共有を使わずダウンロードする',async()=>{assert.equal(await run({}),'ダウンロード');assert.equal(await run({type:'application/zip'}),'ダウンロード');assert.equal(await run({type:'image/vnd.adobe.photoshop'}),'ダウンロード')});
test('画像は共有。大きすぎる画像はダウンロード',async()=>{assert.equal(await run({type:'image/png'}),'共有');assert.equal(await run({type:'image/png',size:60*1048576}),'ダウンロード')});
test('iPhone・iPadは今までどおり共有',async()=>assert.equal(await run({apple:true}),'共有'));
test('共有できなければダウンロード。自分でやめたときは何もしない',async()=>{assert.equal(await run({type:'image/png',fail:'NotAllowedError'}),'共有→ダウンロード');assert.equal(await run({apple:true,fail:'NotAllowedError'}),'共有→ダウンロード');assert.equal(await run({apple:true,fail:'AbortError'}),'共有→AbortError')});
test('ファイルの保存で、共有を直接よぶ所がほかにない',()=>assert.deepEqual(all.filter(([f,s])=>/navigator\.share\(\{files:\[/.test(s)).map(x=>x[0]),['tools.js']));
