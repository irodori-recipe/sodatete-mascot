// 公式ページとRSSから、見出し・日付・リンクだけを集めて .news/news.js をつくる。本文と画像は集めない
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';

const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const ENT={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',hellip:'…',ldquo:'“',rdquo:'”',lsquo:'‘',rsquo:'’',ndash:'–',mdash:'—'};
const chr=n=>{try{return String.fromCodePoint(n)}catch{return''}};
export const text=s=>{s=String(s||'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<\/?[a-z][^>]*>/gi,'');
  return s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi,(m,h,d,n)=>h?chr(parseInt(h,16)):d?chr(+d):ENT[n]??m).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g,' ').replace(/\s+/g,' ').trim().slice(0,140)};
export const jst=d=>{const t=new Date(d);return isNaN(t)?'':new Date(+t+324e5).toISOString().slice(0,10)};
const RULE=[['IRIAM公式',/IRIAM/],['VTuber・Vライバー',/VTuber|Vライバー|VSinger|ホロライブ|にじさんじ|ぶいすぽ/i],['配信・SNS',/YouTube|Twitch|TikTok|ツイキャス|ライブ配信|生配信|配信者|ストリーマー|ショート動画|OBS/i],['声・音楽',/ASMR|声優|新曲|楽曲|歌ってみた|カラオケ|ボイス|アルバム|MV|ワンマン|ソロライブ/i],['ゲーム',/ゲーム|Steam|Switch|PlayStation|PS5|Xbox|ストリートファイター|ポケモン|原神|スターレイル/i],['アニメ・マンガ・小説',/アニメ|漫画|マンガ|小説|コミック/],['推し活',/グッズ|ぬいぐるみ|コラボカフェ|一番くじ|カプセルトイ|フィギュア|アクスタ/],['創作・デザイン',/イラスト|Live2D|VRoid|Blender|動画編集|フォント|ペイント|クリスタ|Photoshop|CLIP STUDIO/i],['機材・ガジェット',/マイク(?!ロ)|イヤホン|ヘッドホン|ヘッドセット|スマートグラス|オーディオインターフェース|iPhone|iPad|Android/],['食べ物・飲み物',/スイーツ|コンビニ|カフェ(?!イン)|激辛|お菓子/],['季節・お出かけ',/クリスマス|正月|ハロウィン|バレンタイン|イルミネーション|お祭り/],['社会・科学',/AI(?![a-z])|宇宙|科学/]];
export const genres=(t,base)=>[...new Set([...base,...RULE.filter(([g,r])=>g!=='IRIAM公式'&&r.test(t)).map(r=>r[0])])].slice(0,3);
const SKIP=/死去|逝去|訃報|死亡|殺人|自殺|逮捕|性的暴行|わいせつ|R-?18|アダルト|成人向け|お買い得|\bPR\b|【PR】|\[PR\]/i;
const inHost=(u,h)=>u.protocol==='https:'&&(u.hostname===h||u.hostname.endsWith('.'+h));
export function rss(xml,s){const out=[];for(const[,k,b]of xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/g)){
  const t=n=>b.match(new RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)</${n}>`))?.[1],link=k==='entry'?b.match(/<link\b(?![^>]*rel="(?!alternate))[^>]*href="([^"]+)"/)?.[1]:t('link');
  out.push({title:text(t('title')),url:text(link),date:jst(text(t('pubDate')||t('dc:date')||t('published')||t('updated')))})}return clean(out,s,s.host)}
export function iriam(html,s){const out=[],p=html.split(/<div id="block-[^"]*" class="notion-collection-card /).slice(1);for(const c of p){
  const a=c.match(/<a\b[^>]*href="(\/[^"]*)"[^>]*notion-collection-card__anchor[^>]*>([\s\S]*?)<\/a>/),d=text(c.replace(/></g,'> <')).length?c.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/):null;
  if(a)out.push({title:text(a[2]),url:'https://info.iriam.com'+a[1],date:d?`${d[1]}-${d[2].padStart(2,'0')}-${d[3].padStart(2,'0')}`:''})}return clean(out,s,'info.iriam.com')}
function clean(l,s,host){const need=s.need&&new RegExp(s.need),seen=new Set(),out=[];for(const x of l){let u;try{u=new URL(x.url)}catch{continue}
  if(!inHost(u,host)||!x.title||!x.date||SKIP.test(x.title)||need&&!need.test(x.title)||seen.has(u.href))continue;const g=genres(x.title,s.genres);if(!g.length)continue;seen.add(u.href);out.push([x.title,s.name,u.href,g,x.date,''])}return out}
export const fresh=(l,s,today)=>{const from=jst(+new Date(today+'T00:00:00+09:00')-(s.days||7)*864e5);return l.filter(n=>n[4]>=from&&n[4]<=today).sort((a,b)=>b[4].localeCompare(a[4])).slice(0,s.max||15)};
export const parseNews=js=>{const m=js.match(/window\.NEWS=(\{[\s\S]*\});?\s*$/);const o=JSON.parse(m[1].replace(/^\{at:/,'{"at":').replace(/,items:/,',"items":'));return Array.isArray(o.items)?o:null};
export const dump=n=>`// 自動で集めたニュース（見出し・日付・リンクだけ） [見出し, 出どころ, URL, [ジャンル], 日付 YYYY-MM-DD, 短い説明]\nwindow.NEWS=${JSON.stringify(n).replace(/</g,'\\u003c')};\n`;
async function get(u){let e;for(let i=0;i<3;i++){try{const r=await fetch(u,{headers:{'user-agent':'sodatete-mascot-news/1.0'},signal:AbortSignal.timeout(20000)});if(!r.ok)throw new Error('HTTP '+r.status);return await r.text()}catch(x){e=x;await new Promise(r=>setTimeout(r,1500*(i+1)))}}throw e}

async function main(){
  const {sources}=JSON.parse(await readFile(path.join(root,'feeds.json'),'utf8')),on=sources.filter(s=>s.on),now=new Date(),today=jst(now);
  let old={items:[]};try{const c=JSON.parse(await readFile(path.join(root,'site.config.json'),'utf8'));old=parseNews(await get(c.site_url+'/data/news.js'))||old}catch(e){console.log('前回の分はありません：'+e.message)}
  const ok=new Set(),bad=[],got=await Promise.all(on.map(async s=>{try{const raw=(s.type==='iriam'?iriam:rss)(await get(encodeURI(s.url)),s);if(!raw.length&&s.type==='iriam')throw new Error('お知らせが1件も読み取れません。ページの形が変わった可能性があります');console.log(`${s.name}：${raw.length}件`);return fresh(raw,s,today)}catch(e){bad.push(s);console.log(`::warning::${s.name} を集められませんでした（${e.message}）`);return[]}}));
  for(const s of bad)got.push(fresh(old.items.filter(n=>Array.isArray(n)&&n[1]===s.name),s,today));
  const seen=new Set(),items=got.flat().filter(n=>!seen.has(n[2])&&seen.add(n[2])).sort((a,b)=>b[4].localeCompare(a[4]));
  if(!items.length)return console.log('::warning::1件も集まらなかったので、入れ替えません');
  await mkdir(path.join(root,'.news'),{recursive:true});await writeFile(path.join(root,'.news','news.js'),dump({at:bad.length===on.length?old.at||today:new Date(+now+324e5).toISOString().slice(0,16).replace('T',' '),src:[...new Set(on.map(s=>s.name))],items}));console.log(`合計 ${items.length}件`)}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)await main();
