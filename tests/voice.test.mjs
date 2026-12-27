import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const r=f=>fs.readFileSync(new URL('../app/js/'+f,import.meta.url),'utf8');
test('相棒の声は、最初はオフ。配信モード中は鳴らさない',()=>{assert.match(r('tooldata.js'),/vo:false,voi:true,vol:/);assert.match(r('tooldata.js'),/s\.vo=r\.vo===true/);const v=r('voice.js');assert.match(v,/voSay=\(t,auto\)=>\{[^}]*!S\.vo\|\|!m\|\|live/);assert.match(v,/async vohello\(\)\{[^}]*if\(live\)return/);assert.match(r('app.js'),/function liveSheet\(\)\{window\.voStop/)});
test('AIで作った声だと、むかえる前と設定で伝える',()=>{assert.match(r('mine.js'),/AIで作った声も入っています/);assert.equal((r('voice.js').match(/\$\{AIV\}/g)||[]).length,2)});
test('使っていない人の記録は、前の版と同じに数える',()=>{assert.match(r('sync.js'),/if\(!c\.vo\)delete c\.vo;if\(c\.voi\)delete c\.voi;if\(c\.vol\.vo===80\)delete c\.vol\.vo/)});
test('ホームのひとりごとも声に出す。声の途中では、つぎの言葉に変えない',()=>{const a=r('app.js');assert.match(a,/beat%4===0&&!window\.voBusy/);assert.match(a,/speak\(chat\(\)\);window\.voSay\?\.\(say,1\)/);assert.match(r('tools2.js'),/speak\(fill\(h\)\);window\.voSay/);assert.match(r('voice.js'),/!S\.voi/)});
