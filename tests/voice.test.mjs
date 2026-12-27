import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const r=f=>fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8');
test('相棒の声は、最初はオフ。配信モード中は鳴らさない',()=>{assert.match(r('tooldata.js'),/vo:false,vol:/);assert.match(r('tooldata.js'),/s\.vo=r\.vo===true/);const v=r('voice.js');assert.match(v,/voSay=t=>\{[^}]*!S\.vo\|\|!m\|\|live/);assert.match(v,/async vohello\(\)\{[^}]*if\(live\)return/);assert.match(r('app.js'),/function liveSheet\(\)\{window\.voStop/)});
test('AIで作った声だと、むかえる前と設定で伝える',()=>{assert.match(r('mine.js'),/AIで作った声も入っています/);assert.equal((r('voice.js').match(/\$\{AIV\}/g)||[]).length,2)});
test('使っていない人の記録は、前の版と同じに数える',()=>{assert.match(r('sync.js'),/if\(!c\.vo\)delete c\.vo;if\(c\.vol\.vo===80\)delete c\.vol\.vo/)});
