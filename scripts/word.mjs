// あいことばの「しるし」をつくる。答えは公開リポジトリに書かないので、出てきた1行だけを app/data/words.js に足す
// 使い方：node scripts/word.mjs 番号 はじまり おわり ジュエル 答え [書き方ちがいの答え…]
import {createHash} from 'node:crypto';import {readFileSync} from 'node:fs';
const norm=new Function(readFileSync(new URL('../app/js/jewel.js',import.meta.url),'utf8')+';return jwNorm')();
const[id,from,to,n,...ans]=process.argv.slice(2);
if(!/^[a-z0-9]{2,12}$/.test(id||'')||![from,to].every(d=>/^\d{4}-\d\d-\d\d$/.test(d||''))||from>to||!(+n>0)||!ans.some(a=>norm(a)))throw new Error('番号 はじまり おわり ジュエル 答え の順に入れてください');
console.log('  '+JSON.stringify({id,n:+n,from,to,h:[...new Set(ans.map(a=>createHash('sha256').update(id+':'+norm(a)).digest('hex')))]})+',');
