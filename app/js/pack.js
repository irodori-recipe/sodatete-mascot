// 彩レシピなどの素材パックを読み解く。manifest.json があればそれを、なければファイル名の決まりを使う
const COLORS={RD:['レッド','#D95160'],PK:['ピンク','#EE91BC'],OR:['オレンジ','#EF9B52'],YL:['イエロー','#E7C84B'],LM:['ライム','#A3C65A'],GN:['グリーン','#54A77F'],TQ:['ターコイズ','#44B5B4'],LB:['ライトブルー','#83C5ED'],BL:['ブルー','#506EBB'],PU:['パープル','#9B77C8'],WH:['ホワイト','#EAE7E3'],BK:['ブラック','#353640']};
const ROLES={CHAR:'立ち絵',BG:'背景',FG:'前景',TX:'文字',TAG:'タグ',DEC:'かざり',PAT:'もよう',BASE:'土台',RING:'リング',LOGO:'ロゴ',ART:'1枚絵',OTHER:'その他'};
const PRODUCTS={'TH-S001':'ポップ・ステッカー 背景・前景','TX-S001':'配信ジャンル文字','TX-S002':'歓迎・状況タグ'},TPNAME={'TP-C016_A':['お正月 かわいい','RD'],'TP-C016_B':['お正月 かっこいい','OR'],'ST-C016_A':['お正月ステッカー','RD']};
const WORDS={W0001:'雑談',W0002:'歌枠',W0003:'作業枠',W0004:'ざつだん',W0005:'ゆる雑',W0006:'歌雑',W0007:'深夜雑談',W0008:'ラジオ',W0009:'ゆるラジ',W0010:'朝活',W0011:'セリフ枠',W0012:'朗読',W0013:'ASMR',W0014:'寝かしつけ',W0015:'寝落ち枠',W0016:'初配信',W0017:'パネル開け',W0023:'初見◎',W0024:'ROM◎',W0025:'寝落ち◎',W0027:'スタ職求む',W0029:'初見歓迎',W0033:'作業のお供に',W0034:'聞き専◎',W0035:'推し不在◎',W0036:'まったり',X0001:'クリスマス雑談',X0002:'お正月雑談'};
// 季節テーマの素材。色の決まっていないファイルは、テーマの色として扱う
const SEASONS={'TH-C023_A':['あったか王道ノエル サムネ素材','RD'],'RW-C023_A':['あったか王道ノエル 返礼品','RD'],'TH-C023_B':['スイートキャンディ・クリスマス サムネ素材','PK'],'RW-C023_B':['スイートキャンディ・クリスマス 返礼品','PK'],'TH-C016_A':['お正月 サムネ素材','RD'],'RW-C016_A':['お正月 返礼品','RD']};
const VARIANT={TX:'＋タイトル',TX_TAG3:'＋タイトル＋タグ',ICON:'アイコンリング',IRIAM_HEADER:'IRIAMヘッダー',X_HEADER:'Xヘッダー',PHONE_WALLPAPER:'スマホ壁紙',DIGITAL_CHEKI:'デジタルチェキ',BROMIDE:'ブロマイド'};
const TAGWORD={ROM:'W0024',SHOKEN:'W0023',OSHIFUZAI:'W0035'};
const TKIND={TODAY:'今日の予定',GACHA:'ガチャの景品',PLAN:'企画の説明',LIVE:'配信のお知らせ',WEEK:'1週間の予定'};
const pname=p=>PRODUCTS[p]||TPNAME[p]?.[0]||(/^(TP|ST)-/.test(p)?(SEASONS['TH'+p.slice(2)]?.[0].replace(' サムネ素材',' ')||'')+(p[0]==='T'?'お知らせテンプレ':'ステッカー')+(SEASONS['TH'+p.slice(2)]?'':' '+p.slice(3)):'')||(/^OHAYO_\d{8}/.test(p)?`${+p.slice(10,12)}/${+p.slice(12,14)}のおはV`:'')||(Object.hasOwn(SEASONS,p)?SEASONS[p][0]:p);
// タグが文字にかぶらない数。[A標準3段, B大型2段]
const TAGMAX={W0007:[2,1],W0014:[2,2],W0017:[2,2]};
const base=p=>p.split('/').pop();
function parseName(path){
  // おはV素材。例：OHAYO_20261223_EVEEVE_FG_675x900 / _FG_NOTEXT_ / _SET_
  const o=/^(OHAYO_\d{8}_[A-Z0-9]+(?:_(?!BG_|FG_|SET_|SAMPLE_|MODEL_)[A-Z0-9]+)*)_(BG|FG_NOTEXT|FG|SET)_\d+x\d+/.exec(base(path));if(o){const r=o[2]==='SET'?'BG':o[2].slice(0,2),v=o[2]==='SET'?'SET':o[2]==='FG_NOTEXT'?'NOTEXT':'';return{product:o[1],color:'',word:'',role:r,slot:'',v,group:[o[1],r,v].join('|'),name:pname(o[1])+' '+(v==='SET'?'完成形':ROLES[r]+(v?'（文字なし）':''))}}
  // お知らせテンプレ。例：TP-C023_A_1920x1080 / TP-S001_PK_TODAY_BG_1200x1350
  const q=/^(TP-(?:C\d{3}_[A-Z]|S\d{3}))(?:_([A-Z]{2}))??(?:_(TODAY|GACHA|PLAN|LIVE|WEEK))?(?:_(BG|FG))?_(\d+)x(\d+)\.\w+$/.exec(base(path));if(q){const c=q[2]&&q[2] in COLORS?q[2]:'',r=q[4]||'BG',v=q[3]||'';return{product:q[1],color:c,word:'',role:r,slot:'',v,group:[q[1],r,v,(q[5]/q[6]).toFixed(2)].join('|'),name:[pname(q[1]),TKIND[v],r==='FG'?'前景':'',c&&COLORS[c][0]].filter(Boolean).join(' ')}}
  // ステッカー。例：ST-C023_A_01_ベル.png
  const k=/^(ST-(?:C\d{3}_[A-Z]|S\d{3}))_(.+?)(?:_\d+(?:x\d+)?)?\.\w+$/.exec(base(path));if(k&&!/PREVIEW|CATALOG|LISTING|SAMPLE|GUIDE/i.test(k[2]))return{product:k[1],color:'',word:'',role:'DEC',slot:'',group:k[1]+'|'+k[2],name:k[2].replace(/^\d+_/,'').replace(/_/g,' ').slice(0,30)||'ステッカー'};
  const f=base(path).replace(/\.(png|jpe?g|webp)$/i,''),product=/^[A-Z]{2}-(?:C\d{3}_[A-Z](?=_)|[A-Z]{1,2}\d{3})/.exec(f)?.[0];if(!product||/PREVIEW|CATALOG|LISTING|SAMPLE|GUIDE|COLORS/i.test(f))return null;
  const t=f.slice(product.length).split('_').filter(Boolean),color=t.find(x=>x in COLORS),word=t.find(x=>/^W\d{4}$/.test(x))||'';
  if(Object.hasOwn(SEASONS,product)){ // 例：TH-C023_A_RD_FG_TX_1026 / RW-C023_B_02_IRIAM_HEADER_BG_2250x960
    const r=t.find(x=>x in ROLES&&x!=='CHAR'&&x!=='OTHER');if(!r)return null;const v=t.filter(x=>x!==r&&x!==color&&!/^\d+(x\d+)?$/.test(x)).join('_'),wd=r==='TX'?(product==='TH-C016_A'?'X0002':'X0001'):r==='TAG'?TAGWORD[v]||'':'',sz=/_(\d+)x(\d+)$/.exec(f);
    return{product,color:color||SEASONS[product][1],word:wd,role:r,slot:'',v:wd?'':v,group:[product,r,wd,v,sz?(sz[1]/sz[2]).toFixed(1):''].join('|'),name:wd?WORDS[wd]:product[0]==='R'?(VARIANT[v]||v)+(r==='RING'?'':' '+ROLES[r])+(v==='PHONE_WALLPAPER'?` ${sz[1]}×${sz[2]}`:''):ROLES[r]+(VARIANT[v]||(r==='FG'?'（文字なし）':v))}}
  const role=t.find(x=>x in ROLES&&x!=='CHAR'&&x!=='OTHER')||(product.startsWith('TX')&&word?'TX':'');if(!color||!role)return null;
  const s=/TAG_([A-Z])_SLOT0?(\d)/.exec(f),slot=s?s[1]+s[2]:'';
  return{product,color,word,role,slot,group:[product,role,word,slot].join('|'),name:[WORDS[word]||PRODUCTS[product]||product,word?'':ROLES[role],COLORS[color][0]].filter(Boolean).join(' ')};
}
const bad=m=>{throw new PackError('連動データに問題があり、登録を中止しました：'+m)};
function parseManifest(m,root,names){
  if(!m||typeof m!=='object')bad('形式が正しくありません');
  if(m.schemaVersion!=='1.0')return null; // 知らない版は、手動で選ぶ画面へ
  const product=str(m.productId,60)||bad('商品IDがありません'),list=[],ids=new Set(),paths=new Set(),sizes=new Set();
  if(!Array.isArray(m.assets)||!m.assets.length||m.assets.length>LIMIT.files)bad('素材の一覧がありません');
  const add=(a,f,id,color,grp)=>{const path=str(f.path,300),full=(root+path).normalize('NFC');
    if(!path||/^\/|\.\.|\\|^[a-z]+:/i.test(path)||!names.has(full))bad(`「${path||id}」が見つかりません`);if(paths.has(full))bad(`「${path}」が重なっています`);paths.add(full);
    if(!(a.role in ROLES))bad(`「${path}」の種類がわかりません`);if(color&&!(color in COLORS))bad(`「${path}」の色番号がわかりません`);
    if(!Number.isInteger(f.width)||!Number.isInteger(f.height))bad(`「${path}」の大きさがありません`);
    const n=parseName(path),group=n?.group||[product,a.formatId||m.formatId||'',grp].join('|'),dup=[group,color,f.width,f.height].join('|');if(sizes.has(dup))bad(`「${path}」と同じ役割の素材があります`);sizes.add(dup);
    list.push({path:full,w:f.width,h:f.height,product,color:color||'',role:a.role,word:str(a.wordId,20)||n?.word||'',slot:n?.slot||'',group,name:str(a.name||a.label,60)||n?.name||base(path)})};
  for(const a of m.assets){const id=str(a?.id||a?.assetId,120);if(!id||ids.has(id))bad('素材のIDがないか、重なっています');ids.add(id);
    if(Array.isArray(a.resolutionVariants))for(const f of a.resolutionVariants)add(a,f,id,a.colorId||m.colorId,a.variantGroup||a.role+'-'+id.split('_').pop());
    else add(a,a,id,a.colorId,str(a.variantGroup,120)||bad('素材のまとまりがありません'))}
  const c=m.characterSlot||m.templates?.[0]?.characterSlot,q=c?.placement;let char=null;
  if(q&&typeof q==='object'){const[w,h]=[q.w??q.width,q.h??q.height];if([q.x,q.y,w,h].every(Number.isFinite)&&w>0&&h>0&&w<=4&&h<=4)char='width' in q?{x:q.x+w/2,y:q.y+h/2,w,h}:{x:q.x,y:q.y,w,h}}
  return{product,title:str(m.title||m.productName,60)||PRODUCTS[product]||product,version:str(m.version||m.packageVersion,20),license:m.licensePath?root+m.licensePath:'',char,list};
}
async function openPack(file){
  const z=await readZip(file),names=new Set(z.entries.map(e=>e.name)),by=new Map(z.entries.map(e=>[e.name,e])),ad=z.entries.find(e=>base(e.name)==='addon.json'),addon=ad?await parseAddon(z,ad):null,imgs=z.entries.filter(e=>/\.(png|jpe?g|webp)$/i.test(e.name)&&!addon?.files.includes(e.name)),mf=z.entries.filter(e=>base(e.name)==='manifest.json'),mt=z.entries.find(e=>base(e.name)==='companion.json');
  if(mt)return{mate:{...await parseMate(z,mt),wear:addon},assets:[],license:''};
  if(mf.length>1)throw new PackError('連動データが2つ以上入っているため、読み込みを中止しました');
  if(addon&&!imgs.length)return{addon,title:addon.name,assets:[],license:''};
  let info=null;
  if(mf[0]){if(mf[0].us>LIMIT.text)bad('大きすぎます');let j;try{j=JSON.parse(new TextDecoder().decode(await z.read(mf[0])))}catch(e){if(e instanceof PackError)throw e;bad('読み取れませんでした')}info=parseManifest(j,mf[0].name.slice(0,-13),names)}
  if(!info){const list=imgs.flatMap(e=>{const n=parseName(e.name);return n?[{path:e.name,...n}]:[]});
    if(list.length){const ps=[...new Set(list.map(x=>x.product))];info={product:ps.join('+'),title:Object.keys(PRODUCTS).every(p=>ps.includes(p))?'ポップ・ステッカー コンプリートセット':ps.map(pname).join('・'),version:/_v(\d[\d.]*)/.exec(file.name)?.[1].replace(/\.$/,'')||'',license:'',char:null,list}}}
  const terms=info?.license&&by.get(info.license)||z.entries.find(e=>/(terms|規約)[^/]*\.txt$/i.test(e.name));let license='';
  if(terms&&terms.us<=LIMIT.text)license=new TextDecoder().decode(await z.read(terms));
  if(info){ // 同じ素材の大きさ違いは、いちばん大きいものだけ残す
    const best=new Map();
    for(const x of info.list){const u=await z.read(by.get(x.path)),s=sniff(u);if(!s)throw new PackError(`「${base(x.path)}」は画像として読めません`);
      if(!s.w)Object.assign(s,await dims(u,s.mime));if(x.w&&(x.w!==s.w||x.h!==s.h))bad(`「${base(x.path)}」の大きさが一覧と違います`);checkSize(s,x.path);
      const k=x.group+'|'+x.color,b=best.get(k);if(!b||s.w*s.h>b.w*b.h)best.set(k,{...x,w:s.w,h:s.h,blob:new Blob([u],{type:s.mime})})}
    return{...info,addon,license,assets:[...best.values()],skipped:imgs.length-info.list.length};
  }
  if(!imgs.length)throw new PackError('ZIPの中に使える画像（PNG・JPEG・WebP）がありませんでした');
  const loose=[];for(const e of imgs){const u=await z.read(e),s=sniff(u);if(!s)continue;if(!s.w)Object.assign(s,await dims(u,s.mime));checkSize(s,e.name);loose.push({name:base(e.name).replace(/\.\w+$/,''),w:s.w,h:s.h,blob:new Blob([u],{type:s.mime}),role:guessRole(e.name)})}
  return{product:'',title:file.name.replace(/\.zip$/i,''),version:'',license,char:null,loose,addon};
}
function guessRole(p){for(const[r,x]of[['BG',/背景|(^|[_\/-])bg/i],['FG',/前景|フレーム|枠|(^|[_\/-])fg|frame/i],['RING',/リング|ring/i],['LOGO',/ロゴ|logo/i],['TAG',/タグ|tag/i],['TX',/文字|text/i],['CHAR',/立ち絵|キャラ|chara/i]])if(x.test(p))return r;return'OTHER'}
const checkSize=(s,p)=>{if(!(s.w>0&&s.h>0)||s.w>LIMIT.side||s.h>LIMIT.side||s.w*s.h>LIMIT.px)throw new PackError(`「${base(p)}」が大きすぎます（1辺4096pxまで）`)};
async function dims(u,mime){try{const b=await createImageBitmap(new Blob([u],{type:mime})),r={w:b.width,h:b.height};b.close();return r}catch{throw new PackError('画像がこわれているようです')}}
// ---- 端末の中の保存場所
// Safariは、保存した画像を上書きすると、先に読み出しておいた画像が読めなくなる。保存の前に中身を写しとっておく
async function solid(v){for(const o of[v,...(Array.isArray(v.items)?v.items:[]),...(v.room?.img?[v.room,v.room.img]:[]),...(v.model?[v.model]:[])])for(const k in o)if(o[k]instanceof Blob)o[k]=new Blob([await o[k].arrayBuffer()],{type:o[k].type});return v}
const DB=(()=>{let p;const con=()=>p??=new Promise((ok,ng)=>{const r=indexedDB.open('sodatete-studio',3);r.onupgradeneeded=()=>{for(const s of['assets','works','packs','addons','files'])if(!r.result.objectStoreNames.contains(s))r.result.createObjectStore(s,{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>{p=null;ng(r.error)}});
  const tx=async(ss,m,f)=>{if(DB.mem)return[];let d;try{d=await con()}catch(e){console.warn(e);DB.mem=true;return[]}return new Promise((ok,ng)=>{const t=d.transaction(ss,m);let q;try{q=f(t)}catch(e){return ng(e)}t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>ng(t.error||new Error('保存できませんでした'))})};
  return{get:(s,id)=>tx(s,'readonly',t=>t.objectStore(s).get(id)),all:s=>tx(s,'readonly',t=>t.objectStore(s).getAll()),put:async(s,v)=>{if(!DB.mem)await solid(v);return tx(s,'readwrite',t=>t.objectStore(s).put(v))},del:(s,id)=>tx(s,'readwrite',t=>t.objectStore(s).delete(id)),
    addAll:(assets,pack)=>tx(['assets','packs'],'readwrite',t=>{for(const a of assets)t.objectStore('assets').put(a);if(pack)t.objectStore('packs').put(pack)}),
    delAll:(ids,pack)=>tx(['assets','packs'],'readwrite',t=>{for(const i of ids)t.objectStore('assets').delete(i);if(pack)t.objectStore('packs').delete(pack)})}})();
async function assetId(blob,key){const h=new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()));return[...h.slice(0,12)].map(x=>x.toString(16).padStart(2,'0')).join('')+crc32(new TextEncoder().encode(key)).toString(16).padStart(8,'0')}
