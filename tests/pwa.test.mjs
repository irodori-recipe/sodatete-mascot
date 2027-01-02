import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
// スマホの上下の帯の色。画面のはじめの背景色とそろえておく（ちがう色だと、帯だけ目立つ）
test('ホーム画面アプリの帯の色が、画面の背景色とそろっている',async()=>{
  const m=JSON.parse(await readFile('pwa/manifest.webmanifest','utf8')),bg=(await readFile('app/css/app.css','utf8')).match(/:root\{--bg:(#[0-9A-F]{6})/i)[1],b=await readFile('scripts/build.mjs','utf8');
  assert.equal(m.theme_color,bg);assert.equal(m.background_color,bg);assert.ok(b.includes(`<meta name="theme-color" content="${bg}">`));
});
// いま合図の中でためしているのは NEXT_TEST（next.js）だけ。全員に出す時は、合図と next.js を外して、ここの見張りにも足す
test('公開ずみの機能に、ためし用の合図が残っていない',async()=>{const{readdir,readFile}=await import('node:fs/promises'),d=new URL('../app/js/',import.meta.url);let s=await readFile(new URL('../site.config.json',import.meta.url),'utf8')+await readFile(new URL('../scripts/build.mjs',import.meta.url),'utf8');for(const f of await readdir(d))s+=await readFile(new URL(f,d),'utf8');assert.doesNotMatch(s,/(DYE|ROOM_UI|JEWEL)_TEST|(dye|room_ui|jewel)_test|jwOn/)});
