// まるごと控え。記録と、端末の中の画像・音・作品を1つのファイルにまとめて、別の場所や端末へ移す
// 形：目じるし(10) + 目次の長さ(4) + 目次(JSON) + 画像などの中身を順番に並べたもの
if(typeof A!=='undefined')(()=>{
const MAGIC='SODAMASU1\n',STORES=['assets','works','packs','addons','files'],HEADMAX=40*MB;let made=null,busy=false;
// 人が自由に書く文字の項目。それ以外（番号や種類など、画面の部品にそのまま使う文字）からは、画面をこわす記号をぬく
const FREEKEY=new Set(['name','title','text','license']),plain=v=>v.replace(/[<>"'`&]/g,'');
function flat(o,parts){if(o instanceof Blob){parts.push(o);return{$b:[parts.length-1,o.size,o.type]}}if(o instanceof ArrayBuffer){const b=new Blob([o]);parts.push(b);return{$a:[parts.length-1,b.size]}}
  if(Array.isArray(o))return o.map(x=>flat(x,parts));if(o&&typeof o==='object')return Object.fromEntries(Object.entries(o).map(([k,v])=>[k,flat(v,parts)]));return o}
async function pack_(){const parts=[],db={};for(const s of STORES)db[s]=(await DB.all(s)).map(r=>flat(r,parts));
  const head=new TextEncoder().encode(JSON.stringify({v:1,at:Date.now(),s:S,db,sizes:parts.map(b=>b.size)})),n=new DataView(new ArrayBuffer(4));n.setUint32(0,head.length,true);
  return{blob:new Blob([MAGIC,n.buffer,head,...parts],{type:'application/octet-stream'}),count:db.assets.length+db.works.length+db.files.length+db.addons.length}}
const okType=t=>/^(|(image\/(png|jpeg|webp|gif)|audio\/[\w.+-]+|video\/[\w.+-]+|application\/(octet-stream|x-sodatete-voice))(;.*)?)$/i.test(t);
// 目次の形から、記録の形へ戻す。take は、画像などの中身を取り出す役
const revive=(o,k,take)=>{if(Array.isArray(o))return o.map(x=>revive(x,k,take));if(o&&typeof o==='object'){const r=o.$b||o.$a;if(r)return take(r,!!o.$b);
    const n={};for(const[a,v]of Object.entries(o)){if(a==='__proto__')continue;n[plain(a)]=revive(v,a,take)}return n}
  return typeof o==='string'&&!FREEKEY.has(k)?plain(o):o};
window.MOVE={STORES,okType,revive};
const broken=()=>{throw new PackError('控えのファイルが途中で切れているか、こわれています。もう一度つくってみてください')};
async function unpack(file){if(await file.slice(0,10).text()!==MAGIC)throw new PackError('「まるごと控え」のファイルではないようです');
  const hb=await file.slice(10,14).arrayBuffer();if(hb.byteLength<4)broken();const len=new DataView(hb).getUint32(0,true);if(len>HEADMAX||14+len>file.size)broken();
  let j;try{j=JSON.parse(await file.slice(14,14+len).text())}catch{broken()}
  if(j?.v!==1||j.s?.v!==1||typeof j.s.xp!=='number'||!Array.isArray(j.sizes)||!j.sizes.every(x=>Number.isSafeInteger(x)&&x>=0))broken();
  const at=[];let q=14+len;for(const z of j.sizes){at.push(q);q+=z}if(q!==file.size)broken();
  const take=(r,isBlob)=>{const i=r[0];if(!Number.isInteger(i)||!(i in at)||(isBlob&&!okType(r[2])))broken();const b=file.slice(at[i],at[i]+j.sizes[i],isBlob?r[2]:'');return isBlob?b:{$buf:b}},back=(o,k)=>revive(o,k,take);
  const db={};for(const s of STORES)db[s]=list(j.db?.[s]).map(r=>{if(typeof r.id!=='string'||!r.id||r.id.length>120)broken();return back(r,'')});
  return{s:j.s,at:j.at,db}}
async function restore(d,step){let n=0;const all=STORES.reduce((a,s)=>a+d.db[s].length,0);
  for(const s of STORES)for(const r of d.db[s]){for(const k in r)if(r[k]?.$buf)r[k]=await r[k].$buf.arrayBuffer();
    await DB.put(s,r);if(DB.mem)throw new PackError('この開き方では画像を保存できません。SafariかChromeで開いてください');step?.(++n,all)}
  S=normalize(d.s);save();if(!saveOK)throw new PackError('記録を保存できませんでした。端末の空き容量を確かめてください')}
const mbs=n=>n<MB?Math.max(1,Math.round(n/1024))+'KB':(n/MB).toFixed(1)+'MB';
const mvTop=t=>S.ready?top_(t):`<h1>${t}</h1>`,mvEnd=()=>S.ready?'':'<button class="btn wide" data-a="mvback">さいしょの画面にもどる</button>';
const pickBtn=t=>`<label class="btn pri wide">${ic('plus')}${t}<input class="vh" type="file" data-mvf></label>`;
// 置き場所が変わる前のお知らせ。site.config.json の moving が true のときだけ、ホームに出る
window.mvNote=()=>window.MOVING?`<button class="note" data-a="mvabout">${ic('bell')}<div><strong>アプリの引っ越しのお知らせ</strong><small>先に控えを保存しておいてください</small></div>${ic('next')}</button>`:'';
Object.assign(A,{
  mvabout(){open(top_('引っ越しのお知らせ')+guide('新しいおうちでも、いっしょだよ！')+`<div class="card"><p>もうすぐ、このアプリの置き場所（URL）が変わります。記録は自動では移らないので、「まるごと控え」を保存してください。</p><ol style="margin:0;padding-left:1.4em;display:grid;gap:6px"><li>下のボタンで控えをつくり、ファイルを保存する</li><li>引っ越しのあと、彩レシピの商品ページにある新しいURLをひらく</li><li>「控えから戻す」で、保存したファイルを選ぶ</li></ol><button class="btn pri wide" data-a="mvout">まるごと控えをつくる</button></div>`)},
  async mvout(){if(busy)return;busy=true;open(top_('まるごと控え')+guide('いま、まとめているよ。ちょっと待ってね')+'<p class="sub" role="status">画像が多いと、少し時間がかかります。</p>');
    try{made=await pack_();open(top_('まるごと控え')+guide('できたよ！なくさないところに保存してね','jump')+`<div class="card"><h2>${mbs(made.blob.size)}</h2><p>記録と、画像・音・作品など${made.count}件が入っています。</p><button class="btn pri wide" data-a="mvsave">${ic('save')}ファイルを保存する</button><p class="sub">iPhone・iPadは「“ファイル”に保存」を選んでください。Androidは「ダウンロード」に入ります。予定や、リスナーさんの名前も入っています。人には渡さないでください。</p></div>`)}
    catch(e){oops(e,'控えをつくれませんでした')}finally{busy=false}},
  async mvsave(){if(made&&await saveBlob(made.blob,`そだマス控え_${dayKey()}.sodamas`))toast('控えを保存したよ','新しい場所で「控えから戻す」を選んでね','nod')},
  mvin(){open(mvTop('まるごと控えから戻す')+guide('おかえり！ファイルを選んでね')+`<div class="card"><p>「そだマス控え_日付.sodamas」という名前のファイルを選んでください。</p>${pickBtn('控えのファイルを選ぶ')}<p class="sub">いまの記録は、控えの内容に置きかわります。画像や作品は消えずに、控えの分が足されます。</p></div>`+mvEnd(),S.ready?{}:{mid:1})},
  mvback(){onboard(1)},
  async mvgo(){const d=made?.d;if(!d||busy)return;busy=true;const say=$('#mvs');
    try{await restore(d,(n,a)=>{if(say)say.textContent=`${a}件中 ${n}件`});toast('おかえり！','記録も画像も、もとどおりだよ','jump');setTimeout(()=>location.reload(),900)}catch(e){busy=false;oops(e,'戻せませんでした')}}
});
document.addEventListener('change',async e=>{const i=e.target.closest?.("[data-mvf]");if(!i)return;const f=i.files[0];i.value='';if(!f)return;
  try{const d=await unpack(f);made={d};const n=STORES.reduce((a,s)=>a+d.db[s].length,0),c=normalize(d.s);
    open(mvTop('この控えに戻す？')+`<div class="card"><h2>${esc(c.user||'なまえなし')} さんの控え</h2><p>Lv${levelOf(c.xp)}・画像や作品など${n}件${d.at?`・${esc(dayKey(new Date(d.at)))}につくったもの`:''}</p><button class="btn pri wide" data-a="mvgo">この控えに戻す</button><p class="sub" id="mvs" role="status">いまの記録は、この内容に置きかわります。</p></div>`+mvEnd(),S.ready?{}:{mid:1})}
  catch(x){oops(x,'読みこめませんでした')}});
})();
