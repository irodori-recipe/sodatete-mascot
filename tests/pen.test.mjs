import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const r=f=>readFileSync(new URL('../app/'+f,import.meta.url),'utf8'),pen=r('js/pen.js'),st=r('js/studio.js');
test('ペンは画像スタジオのあとに読みこむ',()=>{const h=r('index.html');assert.ok(h.indexOf('js/studio.js')<h.indexOf('js/pen.js'))});
test('ペンの種類には、ぜんぶ描き方がある',()=>{const k=[...pen.match(/PENS=\{(.*?)\},\n/s)[1].matchAll(/(\w+):\['/g)].map(m=>m[1]);assert.equal(k.length,8);for(const x of[...k,'er','erf'])assert.match(pen,new RegExp(`[\\s{]${x}:\\(c,[sL]\\)`),x)});
test('消しゴムは、もとの素材を書きかえない',()=>{assert.match(pen,/l\.er=\[\.\.\.l\.er\|\|\[\],s\]/);assert.doesNotMatch(pen,/DB\.put\('assets'|assets\.set/)});
test('元に戻す記録は、ペンの線を写さずに持つ',()=>{assert.match(st,/D:\[\.\.\.D\]/);assert.equal(st.split('shot()').length,4)});
test('説明書にペンの写真がある',()=>{const g=r('guide/index.html');assert.match(g,/id="pen"/);for(const n of['pen','pen2'])assert.match(g,new RegExp(`img/${n}\\.webp`))});
test('フチつき・ネオン・にじは、つづけて描いた線をまとめて描く',()=>{const m=pen.match(/const RUN=\{([\s\S]*?)\};\n/)[1];for(const k of['edge','neon','rainbow'])assert.match(m,new RegExp(k+':\\(c,L\\)'))});
