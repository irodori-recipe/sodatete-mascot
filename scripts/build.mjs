// app/ と pwa/ から、公開する dist/ をつくる。つくるときに外部の部品は使わない
import {cp,rm,readFile,writeFile,readdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),dist=path.join(root,'dist');
const cfg=JSON.parse(await readFile(path.join(root,'site.config.json'),'utf8')),url=cfg.site_url.replace(/\/$/,'');
await rm(dist,{recursive:true,force:true});
await cp(path.join(root,'app'),dist,{recursive:true});
await cp(path.join(root,'pwa'),dist,{recursive:true});
try{await cp(path.join(root,'.news','news.js'),path.join(dist,'data','news.js'))}catch{console.log('集めたニュースがないため、app/data/news.js を使います')}

const title='そだててマスコット！',desc='配信のおしごとをするたびに、相棒が育つ。ライバーさんのための、無料のおしごとサポートアプリです。配信予定、リマインダー、サムネづくり、効果音、返礼品の管理まで、相棒といっしょに。';
let html=await readFile(path.join(dist,'index.html'),'utf8');
if(cfg.drive_id&&!/^[\w-]+\.apps\.googleusercontent\.com$/.test(cfg.drive_id))throw new Error('site.config.json の drive_id の形が正しくありません');
const once=(a,b)=>{if(html.split(a).length!==2)throw new Error('index.html の置きかえ場所が見つかりません: '+a);html=html.replace(a,()=>b)};
html=html.replace(/<meta name="claude:search"[^>]*>\n?/,'');
once('<title>そだててマスコット！ 試作版</title>',`<title>${title}｜ライバーのおしごとサポート</title>
<meta name="description" content="${desc}">${cfg.launched?'':'\n<meta name="robots" content="noindex">'}
<link rel="canonical" href="${url}/">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}/"><meta property="og:image" content="${url}/icons/ogp.png"><meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="theme-color" content="#FAF5EC"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="そだマス">`);
once('</body>','<script src="pwa.js"></script></body>');
once('<body>','<body><noscript><p style="padding:24px">このアプリを使うには、ブラウザの設定でJavaScriptをオンにしてください。</p></noscript>');
once('<link rel="stylesheet" href="https://fonts','<link rel="stylesheet" crossorigin href="https://fonts');
once('</head>',`<link rel="stylesheet" href="pwa.css">${cfg.moving?'<script>window.MOVING=true</script>':''}${cfg.app_test?'<script>window.APP_TEST=true</script>':''}${cfg.link_test?'<script>window.LINK_TEST=true</script>':''}${cfg.room_test?'<script>window.ROOM_TEST=true</script>':''}${cfg.room3_test?'<script>window.ROOM3_TEST=true</script>':''}${cfg.dye_test?'<script>window.DYE_TEST=true</script>':''}${cfg.room_ui_test?'<script>window.ROOM_UI_TEST=true</script>':''}${cfg.jewel_test?'<script>window.JEWEL_TEST=true</script>':''}${cfg.drive_id?`<script>window.DRIVE_ID=${JSON.stringify(cfg.drive_id)}${cfg.drive_test?';window.DRIVE_TEST=true':''}</script>`:''}</head>`);
await writeFile(path.join(dist,'index.html'),html);
// 説明書の検索よけも、お披露目（launched）に合わせて外す
const gp=path.join(dist,'guide','index.html'),NO='<meta name="robots" content="noindex">';let gh=await readFile(gp,'utf8');
if(gh.split(NO).length!==2)throw new Error('説明書の検索よけの場所が見つかりません');
if(cfg.launched)gh=gh.replace(NO,`<link rel="canonical" href="${url}/guide/">`);
// 「別の端末と情報をそろえる」の説明は、みんなが使えるようになってから出す
const cut=(s,k)=>s.replace(new RegExp(`<!--${k}:-->[^]*?<!--:${k}-->`,'g'),''),sync=!!cfg.drive_id&&!cfg.drive_test,link=!!cfg.drive_id&&!cfg.link_test,show=s=>cut(cut(cut(s,sync?'nosync':'sync'),cfg.app_test?'apps':'noapps'),link?'nolink':'link').replace(/<!--:?(no)?(sync|apps|link):?-->/g,'');gh=show(gh);await writeFile(gp,gh);
const vp=path.join(dist,'privacy','index.html');let vh=await readFile(vp,'utf8');if(vh.split(NO).length!==2)throw new Error('プライバシーポリシーの検索よけの場所が見つかりません');vh=show(vh);if(cfg.launched)vh=vh.replace(NO,`<link rel="canonical" href="${url}/privacy/">`);await writeFile(vp,vh);

// オフライン用の一覧。ニュースとイベントはいつも新しいものを取りに行くので、版の計算に入れない
const walk=async d=>(await Promise.all((await readdir(d,{withFileTypes:true})).map(e=>e.isDirectory()?walk(path.join(d,e.name)):path.join(d,e.name)))).flat();
// img/free（無料デザイン）と vendor（スクショの読み取り）、room3d（3Dのお部屋）、ガチャの家具は重いので、はじめに全部は入れず、使ったときに端末へ残す
const LIVE=['data/news.js','data/events.js','data/words.js','data/notice.js'],SKIP=['sw.js','icons/ogp.png','img/mannequin.psd'];
const files=(await walk(dist)).map(f=>path.relative(dist,f).split(path.sep).join('/')).sort(),h=createHash('sha256');
for(const f of files)if(!LIVE.includes(f)&&f!=='sw.js')h.update(f).update(await readFile(path.join(dist,f)));
h.update(await readFile(path.join(root,'pwa','sw.js')));
const ver=h.digest('hex').slice(0,12),list=files.filter(f=>!SKIP.includes(f)&&!f.startsWith('img/free/')&&!f.startsWith('vendor/')&&!f.startsWith('room3d/')&&!/^img\/room\/(?!wood-|floor-wood)/.test(f)&&!f.startsWith('guide/')&&!f.startsWith('privacy/')).map(f=>f==='index.html'?'./':f);
let sw=await readFile(path.join(dist,'sw.js'),'utf8');sw=sw.replace('__VERSION__',ver).replace("'__FILES__'",JSON.stringify(list));await writeFile(path.join(dist,'sw.js'),sw);
await writeFile(path.join(dist,'.nojekyll'),'');
let n=0;for(const f of files)n+=(await stat(path.join(dist,f))).size;
// 参照しているのに存在しないファイルがあれば止める
for(const[,r]of html.matchAll(/(?:src|href)="(?!https?:|#)([^"]+)"/g))await stat(path.join(dist,r));
console.log(`生成しました：${files.length}ファイル ${(n/1048576).toFixed(1)}MB 版 ${ver}${cfg.launched?'':'（検索よけ中）'}`);
