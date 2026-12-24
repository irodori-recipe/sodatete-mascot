import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
// スマホの上下の帯の色。画面のはじめの背景色とそろえておく（ちがう色だと、帯だけ目立つ）
test('ホーム画面アプリの帯の色が、画面の背景色とそろっている',async()=>{
  const m=JSON.parse(await readFile('pwa/manifest.webmanifest','utf8')),bg=(await readFile('app/css/app.css','utf8')).match(/:root\{--bg:(#[0-9A-F]{6})/i)[1],b=await readFile('scripts/build.mjs','utf8');
  assert.equal(m.theme_color,bg);assert.equal(m.background_color,bg);assert.ok(b.includes(`<meta name="theme-color" content="${bg}">`));
});
