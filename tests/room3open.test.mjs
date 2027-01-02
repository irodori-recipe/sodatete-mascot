import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const rd=f=>fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8'),Z=rd('roomzip.js'),R=rd('room3.js');
test('お部屋の3Dは、1つにつき1回だけ読みこむ。読みこみ中にもう一度たのまれたら、終わるまで待つ',async()=>{
  const a=Z.indexOf('const once3='),b=Z.indexOf('// もらった相棒の頭',a),f=new Function('W3','RMZ','toast',Z.slice(a,b)+';return roomThemes');
  let n=0,done=false;const z={ver:5,src:{},model:{arrayBuffer:async()=>1}},L={theme:async()=>{n++;await new Promise(r=>setTimeout(r,30));done=true}},go=f({},{aqua:z},()=>{});
  const one=go(L,{wall:'aqua-wall'},[]);await go(L,{sofa:'aqua-sofa'},[]);assert.ok(done,'2回目も、読みこみが終わってからもどる');await one;assert.equal(n,1);
  z.ver=6;await go(L,{sofa:'aqua-sofa'},[]);assert.equal(n,2)}); // 読み直したセットは、もう一度読みこむ
test('大きくひらいたお部屋は、片づけのタイマーで消えない',()=>{
  assert.match(R,/room3\(\)\{[^\n]*clearTimeout\(bye\);full\(true\)/);assert.match(R,/bye=setTimeout\(\(\)=>\{if\(!room3Full\)drop\(\)\}/)});
