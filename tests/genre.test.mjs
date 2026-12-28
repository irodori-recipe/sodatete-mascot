import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const s=fs.readFileSync(new URL('../app/js/addon.js',import.meta.url),'utf8'),tag=new Function(s.match(/const GTAG=.*/)[0]+s.match(/const giftTag=.*/)[0]+';return giftTag')();
test('ジャンルを書かずに配った特典も、かわいい・かっこいいに分かれる',()=>{const t=(id,tag_='any')=>tag({id,tag:tag_});
  for(const c of['lb','or','pk','pu','rd','tq'])assert.equal(t('outfit-gift-fr-002-poncho-'+c),'cute');
  assert.equal(t('outfit-gift-xmas-candy-coat'),'cute');assert.equal(t('outfit-gift-c016-newyear-shishimai'),'cute');assert.equal(t('outfit-gift-c016-newyear-haori'),'cool');assert.equal(t('acc-gift-c016-newyear-sensu'),'cool');
  assert.equal(t('outfit-gift-xmas-noel-coat'),'any');assert.equal(t('outfit-gift-pop-sticker-hoodie-pk'),'any')});
test('特典に書いてあるジャンルを、いちばん優先する',()=>{assert.equal(tag({id:'outfit-gift-fr-002-poncho-lb',tag:'cool'}),'cool');assert.equal(tag({id:'outfit-gift-new-x',tag:'cute'}),'cute');assert.equal(tag({id:'outfit-gift-new-x'}),'any')});
