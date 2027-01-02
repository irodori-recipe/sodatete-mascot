// 別の端末と情報をそろえる。使う人自身のGoogleドライブの、このアプリ専用の場所（appDataFolder）に保存する。
// DRIVE_ID は Google Cloud で作る「クライアントID」（公開してよいもの）。site.config.json の drive_id が空のあいだは、画面に何も出さず、Googleにもつながない。
// 保存のしかた：上書きはしない。保存のたびに「記録の一覧」(state) を新しく1つ足し、いちばん新しいものを正とする。画像や音は中身の指紋(sha256)を名前にして、1度だけ送る。
// 端末ごとに別々に進んでいたら、勝手に選ばず、本人にたずねる。選ばなかったほうの記録も、前の保存(side)として残す
if(typeof A!=='undefined')(()=>{
if(!window.DRIVE_ID)return;
// おためし中（drive_test）は、「このアプリについて」のアプリ名を5回つづけて押した端末にだけ出す
if(window.DRIVE_TEST){const TK='sodatete-sync-test';let on=false,n=0,t=0;try{on=localStorage.getItem(TK)==='1'}catch{}
  document.addEventListener('click',e=>{if(!e.target.closest?.('[data-syt]'))return;const x=Date.now();n=x-t<900?n+1:1;t=x;if(n<5)return;try{if(on)localStorage.removeItem(TK);else localStorage.setItem(TK,'1')}catch{}location.reload()});if(!on)return}
const ID=window.DRIVE_ID,SCOPE='https://www.googleapis.com/auth/drive.appdata',API='https://www.googleapis.com/',MK='sodatete-sync',KEEPSIDE=3,DAYS=7,NEW=3,{STORES,okType,revive}=window.MOVE;
P.cloud='<path d="M7 18.500a4.500 4.500 0 0 1-.500-9 5.500 5.500 0 0 1 10.600-1A4.800 4.800 0 0 1 17 18.500Z"/>';
const DEV=/iPad/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)?'iPad':/iPhone/.test(navigator.userAgent)?'iPhone':/Android/.test(navigator.userAgent)?'Android':'パソコン';
// この端末だけの覚え書き。on:つなぐ設定 / tok,till:Googleの許可（1時間ほどで切れる） / base:さいごにそろえた保存 / sig:そのときの記録のしるし / ch:そのあと変わった画像など
let M;const load=()=>{try{M={on:false,ch:{},...JSON.parse(localStorage.getItem(MK)||'{}')}}catch{M={on:false,ch:{}}}};load();
const keep=()=>{try{localStorage.setItem(MK,JSON.stringify(M))}catch(e){console.warn(e)}};
let st='',msg='',busy=false,again=false,hold=false,timer=0,head=null,seen=0,sheet='',shown='';
const live_=()=>!!M.tok&&Date.now()<M.till;

// ---- Googleとのやりとり
const HOME=()=>location.origin+location.pathname.replace(/[^/]*$/,'');
function connect(){const v=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');M.ask={v,at:Date.now()};keep();
  const q=new URLSearchParams({client_id:ID,redirect_uri:HOME(),response_type:'token',scope:SCOPE,state:v,include_granted_scopes:'false'});if(M.mail)q.set('login_hint',M.mail);
  (window.driveGo||(u=>location.assign(u)))('https://accounts.google.com/o/oauth2/v2/auth?'+q)}
// Googleの画面から戻ってきたとき。自分がお願いした分だけを受けとり、URLからはすぐに消す
function returned(){const h=new URLSearchParams(location.hash.slice(1));if(!h.has('state')||!(h.has('access_token')||h.has('error')))return'';
  history.replaceState(null,'',location.pathname);const a=M.ask;delete M.ask;keep();
  if(!a||a.v!==h.get('state')||Date.now()-a.at>36e5)return'この画面では受けとれませんでした。いつものアプリをひらいて、もう一度つないでください';
  if(h.get('error'))return h.get('error')==='access_denied'?'Googleの画面で中止しました。記録はそのままです':'Googleにつながりませんでした。もう一度ためしてください';
  if(!(h.get('scope')||'').split(' ').includes(SCOPE))return'保存の許可がなかったので、つないでいません。もう一度つないで、許可のチェックを入れてください';
  M.tok=h.get('access_token');M.till=Date.now()+(Math.max(120,+h.get('expires_in')||3600)-60)*1e3;M.on=true;keep();return'ok'}
class Need extends PackError{}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function call(path,o={},n=0){if(!live_())throw new Need('Googleに、もう一度つないでください');
  const r=await fetch(API+path,{...o,cache:'no-store',headers:{Authorization:'Bearer '+M.tok,...o.headers}});if(r.ok)return r;
  if(r.status===401){delete M.tok;keep();throw new Need('Googleに、もう一度つないでください')}
  const e=await r.json().catch(()=>null),w=e?.error?.errors?.[0]?.reason||'';
  if((r.status===429||r.status>=500||/ratelimit/i.test(w))&&n<4){await wait(600*2**n+Math.random()*400);return call(path,o,n+1)}
  throw Object.assign(new PackError(w==='storageQuotaExceeded'?'Googleドライブの空きが足りないみたいです':`Googleドライブとのやりとりが、うまくいきませんでした（${r.status}）`),{status:r.status})}
const FL='id,name,size,createdTime,appProperties';
async function files(q){const out=[];let t='';do{const j=await(await call('drive/v3/files?'+new URLSearchParams({spaces:'appDataFolder',pageSize:'1000',orderBy:'createdTime desc',fields:`nextPageToken,files(${FL})`,...(q?{q}:{}),...(t?{pageToken:t}:{})}))).json();out.push(...j.files);t=j.nextPageToken}while(t);return out.sort((a,b)=>b.createdTime.localeCompare(a.createdTime))}
const states=()=>files("name = 'state'"),fetchBlob=async id=>(await call(`drive/v3/files/${id}?alt=media`)).blob(),del=id=>call('drive/v3/files/'+id,{method:'DELETE'}).catch(e=>{if(e.status!==404)throw e});
async function put(name,blob,appProperties){const meta={name,parents:['appDataFolder'],...(appProperties?{appProperties}:{})},ty=blob.type||'application/octet-stream';
  if(blob.size>4*MB){const r=await call(`upload/drive/v3/files?uploadType=resumable&fields=${FL}`,{method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':ty},body:JSON.stringify(meta)}),to=r.headers.get('location')||'';if(!to.startsWith(API))throw new PackError('Googleドライブに保存できませんでした');return(await call(to.slice(API.length),{method:'PUT',headers:{'Content-Type':ty},body:blob})).json()}
  const b='sodamasu'+uid();return(await call(`upload/drive/v3/files?uploadType=multipart&fields=${FL}`,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body:new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${b}\r\nContent-Type: ${ty}\r\n\r\n`,blob,`\r\n--${b}--`])})).json()}

// ---- 記録のしるし。毎日のコインや季節の服のように、ひらくだけで変わるものは「進んだ」と数えない
const stable=o=>Array.isArray(o)?'['+o.map(stable).join()+']':o&&typeof o==='object'?'{'+Object.keys(o).sort().map(k=>JSON.stringify(k)+':'+stable(o[k])).join()+'}':JSON.stringify(o)??'null';
function sign(s){const c=normalize(JSON.parse(JSON.stringify(s))),L=c.ledger;for(const k in L)if(k==='first'||/^(login|pet):/.test(k)){c.coins-=k==='first'?100:k[0]==='p'?10:25;delete L[k]}
  if(!c.fc)delete c.fc;if(!c.dish.length)delete c.dish;delete c.ntc;if(c.use==='live')delete c.use;if(!c.habits.length)delete c.habits;for(const k of['oshi','osday','oslog','osgoal','subs','packs'])if(!c[k].length&&!(c[k]>0))delete c[k];if(c.koro)delete c.koro.game;if(!c.koro?.best&&!c.koro?.max)delete c.koro;
  c.owned=c.owned.filter(id=>!['level','season'].includes(item(id)?.how)).sort();delete c.seen;delete c.draft;if(!c.kake)delete c.kake;if(!c.rsoff.length)delete c.rsoff;if(!c.favs.length)delete c.favs;if(!c.room3)delete c.room3;if(!c.furn.length)delete c.furn;if(!Object.keys(c.deco).length)delete c.deco;if(!Object.keys(c.hat3||{}).length)delete c.hat3;for(const x of c.bgm)if(!x.img)delete x.img;if(!c.pls.length)delete c.pls;if(!c.plon)delete c.plon;if(!c.shuf)delete c.shuf;if(!c.ytj)delete c.ytj;if(!c.vo)delete c.vo;if(c.voi)delete c.voi;if(c.vol.vo===80)delete c.vol.vo;if(!c.drvf)delete c.drvf;if(!c.rank2)delete c.rank2;const u=new TextEncoder().encode(stable(c));return crc32(u).toString(36)+'-'+u.length}
const dirty=()=>M.sig!==sign(S)||Object.keys(M.ch).length>0;

// ---- 画像などの一覧。前の一覧を覚えておき、変わったものだけ調べ直す
const KV=(()=>{let p;const con=()=>p??=new Promise((ok,ng)=>{const r=indexedDB.open(MK,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>{p=null;ng(r.error)}}),tx=async(m,f)=>{const d=await con();return new Promise((ok,ng)=>{const t=d.transaction('kv',m),q=f(t.objectStore('kv'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>ng(t.error)})};return{get:k=>tx('readonly',s=>s.get(k)),set:(k,v)=>tx('readwrite',s=>s.put(v,k)),del:k=>tx('readwrite',s=>s.delete(k))}})();
const sha=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await b.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function flat(o,out){if(o instanceof Blob){const h=await sha(o);out.set(h,o);return{$b:[h,o.size,o.type]}}if(o instanceof ArrayBuffer){const b=new Blob([o]),h=await sha(b);out.set(h,b);return{$a:[h,b.size]}}
  if(Array.isArray(o)){const r=[];for(const x of o)r.push(await flat(x,out));return r}if(o&&typeof o==='object'){const r={};for(const[k,v]of Object.entries(o))r[k]=await flat(v,out);return r}return o}
const refs=(o,m=new Map())=>{if(o&&typeof o==='object'){const r=o.$b||o.$a;if(r)m.set(r[0],r[1]);else for(const v of Object.values(o))refs(v,m)}return m};
async function snapshot(){if(DB.mem)throw new PackError('この開き方では保存できません。SafariかChromeで開いてください');const old=(M.base&&await KV.get('db').catch(()=>null))||{},ch={...M.ch},db={},have=new Map();
  for(const s of STORES){const o=new Map((old[s]||[]).map(r=>[r.id,r])),L=[];for(const r of await DB.all(s))L.push(o.has(r.id)&&!ch[s+':'+r.id]?o.get(r.id):await flat(r,have));if(DB.mem)throw new PackError('端末の中の画像を読めませんでした');db[s]=L}
  return{db,ch,have,s:JSON.parse(JSON.stringify(S))}}
// 画像や音が変わったことを覚えておく
const mark=(...ks)=>{if(!M.on||hold)return;for(const k of ks)M.ch[k]=(M.ch[k]||0)+1;M.chg=Date.now();keep();later()};
const raw={...DB};
DB.put=async(s,v)=>{mark(s+':'+v.id);const r=await raw.put(s,v);mark(s+':'+v.id);return r};DB.del=async(s,id)=>{mark(s+':'+id);const r=await raw.del(s,id);mark(s+':'+id);return r};
DB.addAll=async(a,p)=>{const k=[...a.map(x=>'assets:'+x.id),...(p?['packs:'+p.id]:[])];mark(...k);const r=await raw.addAll(a,p);mark(...k);return r};DB.delAll=async(ids,p)=>{const k=[...ids.map(x=>'assets:'+x),...(p?['packs:'+p]:[])];mark(...k);const r=await raw.delAll(ids,p);mark(...k);return r};
window.onSaved=()=>{if(!M.on||hold)return;later()};

// ---- 送る・受けとる
const counts=(s,db)=>({l:levelOf(s.xp),x:s.xp,c:s.coins,s:s.streams.length,n:STORES.reduce((a,k)=>a+db[k].length,0)});
async function each(L,n,f){let i=0,err;await Promise.all(Array.from({length:n},async()=>{while(i<L.length&&!err)try{await f(L[i++])}catch(e){err=e}}));if(err)throw err}
let kn=null;const known=async()=>kn&&Date.now()-kn.at<6e5?kn.set:(kn={at:Date.now(),set:new Set((await files("name contains 'b-'")).map(f=>f.name.slice(2)))}).set;
async function push(name='state'){const z=await snapshot(),sg=sign(z.s),all=refs(z.db),there=await known(),miss=[...all.keys()].filter(h=>!there.has(h));
  if(miss.some(h=>!z.have.has(h)))for(const s of STORES)for(const r of z.db[s])if([...refs(r).keys()].some(h=>miss.includes(h)&&!z.have.has(h))){const x=await raw.get(s,r.id);if(x)await flat(x,z.have)}
  let n=0;await each(miss,4,async h=>{const b=z.have.get(h);if(!b)throw new PackError('画像の用意ができませんでした。もう一度ためしてください');await put('b-'+h,b);there.add(h);tell(`画像などを保存しています…（${++n}/${miss.length}）`)});
  const k=uid(),props=Object.fromEntries(Object.entries({...counts(z.s,z.db),d:DEV,k,p:M.base?.id||'',t:M.chg||Date.now()}).map(([k,v])=>[k,String(v)])),body=new Blob([JSON.stringify({v:1,app:'sodamasu',at:Date.now(),s:z.s,db:z.db})],{type:'application/json'});
  if(name!=='state')return put(name,body,props);
  // 送っている途中で画面を閉じても、次にひらいたとき「自分の保存」だと分かるように、さきに目じるしを残す
  await KV.set('pend',z.db);M.pend={k,sig:sg,ch:z.ch,par:M.base?.id||''};keep();return settle(await put(name,body,props))}
async function settle(f){const p=M.pend,db=await KV.get('pend');await KV.set('db',db);M.base={id:f.id,at:f.createdTime};M.sig=p.sig;M.last=Date.now();for(const k in p.ch)if(M.ch[k]===p.ch[k])delete M.ch[k];delete M.pend;keep();
  // ちょうど同じときに、別の端末も保存していなかったかを確かめる
  const L=await states(),twin=L.find(x=>x.id!==f.id&&(x.appProperties?.p||'')===p.par);if(twin){head=twin;return'twin'}
  await tidy(L).catch(e=>console.warn(e));return f}
// 古い保存を片づける。新しい3つと、日ごとの最後の1つを7日分のこす。のこっている保存が使っている画像は消さない
const stay=L=>{const d=new Set();return L.filter((f,i)=>{const k=dayKey(new Date(f.createdTime)),first=!d.has(k)&&d.size<DAYS;d.add(k);return i<NEW||first})};
async function tidy(L){const side=(await files("name = 'side'")),live=[...stay(L),...side.slice(0,KEEPSIDE)],old=[...L,...side].filter(f=>!live.includes(f));for(const f of old)await del(f.id);if(Date.now()-(M.tidy||0)<864e5)return;
  const use=new Set();for(const f of live)for(const h of refs((await read(f)).db).keys())use.add(h);
  for(const f of await files("name contains 'b-'"))if(!use.has(f.name.slice(2))&&Date.now()-new Date(f.createdTime)>1728e5)await del(f.id);M.tidy=Date.now();keep()}
const bad=()=>{throw new PackError('ドライブの保存を読みとれませんでした。この端末の記録はそのままです')};
async function read(f){let j;try{j=JSON.parse(await(await fetchBlob(f.id)).text())}catch(e){if(e instanceof PackError)throw e;if(e instanceof TypeError)throw e;bad()}
  if(j?.v!==1||j.app!=='sodamasu'||j.s?.v!==1||typeof j.s.xp!=='number')bad();const db={};for(const s of STORES)db[s]=list(j.db?.[s]).map(r=>{if(typeof r.id!=='string'||!r.id||r.id.length>120)bad();return r});return{s:j.s,db,at:j.at}}
// 端末の中を、その保存と同じにする。both:true のときは、この端末にしかない素材や作品ものこす
async function apply(f,{base=M.base&&M.base.at>f.createdTime?{id:M.base.id,createdTime:M.base.at}:f,both=false,mine=false,say=f.appProperties?.d||'ドライブ'}={}){const j=await read(f),z=await snapshot(),same=new Map(STORES.flatMap(s=>z.db[s].map(r=>[s+':'+r.id,stable(r)])));
  const S2=normalize(mine?z.s:j.s),other=normalize(mine?j.s:z.s);
  if(both){S2.owned=[...new Set([...S2.owned,...other.owned])];S2.favs=[...new Set([...S2.favs,...other.favs])];for(const m of other.mine)if(!S2.mine.some(x=>x.id===m.id)&&mineCap([...S2.mine,m]).length>S2.mine.length)S2.mine.push(m)}
  const drawn=id=>S2.mine.some(m=>id.startsWith(m.id+'-')),extra=(s,id)=>s!=='files'||drawn(id),ids=Object.fromEntries(STORES.map(s=>[s,new Set(j.db[s].map(r=>r.id))]));
  const add=STORES.flatMap(s=>j.db[s].filter(r=>mine?!same.has(s+':'+r.id)&&extra(s,r.id):same.get(s+':'+r.id)!==stable(r)).map(r=>[s,r])),drop=mine?[]:STORES.flatMap(s=>z.db[s].filter(r=>!ids[s].has(r.id)&&!(both&&extra(s,r.id))).map(r=>[s,r.id]));
  const want=refs(add.map(x=>x[1])),got=new Map(),at=new Map((want.size?await files("name contains 'b-'"):[]).map(f=>[f.name.slice(2),f.id]));let n=0;
  await each([...want.keys()],4,async h=>{if(!at.has(h))bad();const b=await fetchBlob(at.get(h));if(await sha(b)!==h)bad();got.set(h,b);tell(`画像などを受けとっています…（${++n}/${want.size}）`)});
  const recs=[];for(const[s,r]of add){const o=revive(r,'',(x,isBlob)=>{const b=got.get(x[0]);if(!b||(isBlob&&!okType(x[2])))bad();return isBlob?b.slice(0,b.size,x[2]):{$buf:b}});for(const k in o)if(o[k]?.$buf)o[k]=await o[k].$buf.arrayBuffer();recs.push([s,o])}
  // ここまでで全部そろってから、端末の中を書きかえる
  hold=true;try{await KV.del('db');for(const[s,r]of recs)await raw.put(s,r);for(const[s,id]of drop)await raw.del(s,id);if(DB.mem)throw new PackError('この開き方では保存できません。SafariかChromeで開いてください');
    S=S2;save();if(!saveOK)throw new PackError('端末の空き容量が足りないみたいです');
    if(mine||both||base!==f)M.sig='';else{await KV.set('db',j.db);M.sig=sign(S)}M.ch={};M.base={id:base.id,at:base.createdTime};M.last=Date.now();M.chg=Date.now();delete M.pend;M.say=both?'':say;keep()}catch(e){hold=false;throw e}
  location.reload();await new Promise(()=>{})}

// ---- いつそろえるか
const idle=()=>!S.ready||(tab==='home'&&!$('.ov')&&$('#studio').hidden&&!window.room3Full&&!BG.on),later=()=>{clearTimeout(timer);timer=setTimeout(()=>sync(),3500);if(st==='ok'&&dirty())set('wait')};
function tell(t){msg=t;const e=$('#sys');if(e)e.textContent=t}
function set(s,m=''){st=s;msg=m;draw()}
function draw(){const e=$('#sync');if(e)e.innerHTML=body();const c=$('#syc');if(c)c.innerHTML=card();if(S.ready&&tab==='home'&&!$('.ov')&&$('#studio').hidden){if(shown!==noteIn())render(1)}}
async function sync(show){if(!M.on)return;if(busy){again=true;return}clearTimeout(timer);if(!live_())return set('need');if(st==='choose'&&!show)return;busy=true;
  try{const L=await states();head=L[0];seen=Date.now();
    if(!head){if(M.base&&Date.now()-new Date(M.base.at)>12e4){off();set('');toast('つなぐのをやめたよ','ドライブの保存が消されていました。この端末の記録はそのままです','nod');return}
      if(!S.ready){off();set('');toast('まだ保存がないみたい','さきに、いつもの端末でつないでね','tilt');return}set('save');if(await push()==='twin')return choose()}
    else if(M.pend&&head.appProperties?.k===M.pend.k){if(await settle(head)==='twin')return choose();again=true}
    else if(M.base&&(head.id===M.base.id||head.createdTime<=M.base.at)){if(dirty()){set('save');if(await push()==='twin')return choose()}}
    else if(!S.ready||(M.base&&!dirty())){if(!idle()&&!show)return set('ready');set('load');open(`<div class="fit" style="width:150px">${mascot()}</div><h2>${esc(head.appProperties?.d||'別の端末')}の続きを受けとっています</h2><p class="sub" id="sys" data-load role="status">すこし待ってね</p>`,{mid:1});await apply(head)}
    else return choose();
    set('ok')}
  catch(e){console.warn(e);const box=$('#sys[data-load]');if(e instanceof Need)set('need');else if(e instanceof TypeError)set('off');else set('bad',e instanceof PackError?e.message:'うまくいきませんでした');if(box){close();if(!S.ready)onboard(1);toast('そろえられませんでした',st==='off'?'電波のよいところで、もう一度ためしてください':msg||'もう一度つないでね','shake')}}
  finally{busy=false;if(again){again=false;later()}}}
function choose(){set('choose');if(idle()||sheet)A.sychoose()}
function off(){M={on:false,ch:{},...(M.mail?{mail:M.mail}:{})};keep();KV.del('db').catch(()=>{})}

// ---- 画面
const hm=t=>{const d=new Date(+t);return`${dayKey(d)===dayKey()?'きょう':`${d.getMonth()+1}/${d.getDate()}`} ${d.getHours()}:${p2(d.getMinutes())}`},mask=m=>m?.replace(/^(.{2})[^@]*/,'$1…')||'';
const SAY={ok:()=>['そろっているよ',`さいごの保存：${hm(M.last)}`],wait:()=>['もうすぐ保存するよ','「そろっているよ」になってから、別の端末をひらいてね'],save:()=>['保存しているよ',msg||'すこし待ってね'],load:()=>['受けとっているよ',msg||'すこし待ってね'],need:()=>['もう一度つなごう','Googleとのつながりが切れました'],off:()=>['電波がないみたい','つながったら、自動で保存します'],ready:()=>['別の端末の続きがあるよ',`${head?.appProperties?.d||'別の端末'}で保存した記録です`],choose:()=>['どちらの記録を使う？','端末ごとに別々に進んでいます'],bad:()=>['保存できませんでした',msg]};
const now=()=>SAY[st]?.()||['確認しているよ','すこし待ってね'];
const ACT={need:['sygo','つなぐ'],ready:['sytake','受けとる'],choose:['sychoose','えらぶ'],bad:['synow','もう一度']};
const noteIn=()=>{if(!M.on||!ACT[st])return'';const[a,b]=now();return`<button class="note" data-a="${ACT[st][0]}">${ic('cloud')}<div><strong>${a}</strong><small>${esc(b)}</small></div><span class="btn sm pri" aria-hidden="true">${ACT[st][1]}</span></button>`};
window.syNote=()=>shown=noteIn();
window.syStart=()=>`<button class="btn wide" data-a="sync">${ic('cloud')}Googleドライブから続きをはじめる</button>`;
const card=()=>`<h2>別の端末と情報をそろえる</h2>${M.on?`<p>${ic('cloud')}<b>${now()[0]}</b><br><span class="sub">${esc(now()[1])}</span></p>`:'<p class="sub">自分のGoogleドライブに保存して、スマホでもタブレットでもパソコンでも、続きから使えるようにします。</p>'}<button class="btn ${M.on?'':'pri'}" data-a="sync">${M.on?'くわしく見る':'くわしく見る・つなぐ'}</button>`;
window.syOn=()=>M.on;
window.syCard=()=>`<div class="card" id="syc">${card()}</div>`;
const body=()=>M.on?`<div class="card" style="text-align:center;justify-items:center">${ic('cloud')}<h2>${now()[0]}</h2><p class="sub" id="sys" role="status">${esc(now()[1])}</p>${ACT[st]?`<button class="btn pri wide" data-a="${ACT[st][0]}">${ACT[st][1]}</button>`:`<button class="btn wide" data-a="synow" ${['save','load'].includes(st)?'disabled':''}>いますぐそろえる</button>`}${M.mail?`<p class="sub">つないでいるアカウント：${esc(mask(M.mail))}</p>`:''}</div>
  <div class="card"><h2>いくつかの端末で使うコツ</h2><p>1. ひらいたとき「つなぐ」が出ていたら押す<br>2. 使いおわったら「そろっているよ」を見てから閉じる</p><p class="sub">Googleとのつながりは、1時間ほどで切れます。そのあとの記録も端末にのこるので、もう一度つなぐと保存されます。</p></div>
  <button class="btn wide" data-a="syold" ${live_()?'':'disabled'}>前の保存から戻す</button><button class="btn wide" data-a="syoff">この端末では、つなぐのをやめる</button><button class="btn bad wide" data-a="sywipe" ${live_()?'':'disabled'}>ドライブの保存をぜんぶ消す</button>`
 :`<div class="card"><h2>こんなことができるよ</h2><p>この端末で進めた続きを、ほかのスマホやタブレット、パソコンでもそのまま使えます。予定やグロウジュエルも、画像や音も、いっしょにそろいます。</p><button class="btn pri wide" data-a="sygo">${ic('cloud')}Googleにつなぐ</button><p class="sub">Googleの画面にうつります。許可すると、このアプリに戻ってきます。</p></div>
  <div class="card"><h2>つなぐ前に読んでね</h2><p>保存する場所は、<b>あなた自身のGoogleドライブ</b>の中の、このアプリ専用の場所です。このアプリの作者には見えません。</p><p>ドライブにあるほかのファイルを、このアプリが見たり変えたりすることはできません。</p><p>予定やふりかえり、リスナーさんの名前、登録した画像や音も保存されます。ほかの人と一緒に使っているアカウントには、つながないでください。</p><p class="sub">つながなくても、アプリはこれまでどおり使えます。保存した分だけ、ドライブの容量を使います。</p>${LK('privacy/','プライバシーポリシー')}</div>`;
const side=(t,a,n,b)=>`<div class="card"><h2>${esc(t)}</h2><p><b>Lv${esc(a.l)}</b>（${esc(a.x)} XP）・グロウジュエル ${esc(a.c)}<br>配信予定 ${esc(a.s)}件・画像や作品など ${esc(a.n)}件<br><span class="sub">さいごに使った日：${hm(a.t)}</span></p><button class="btn pri wide" data-a="sypick:${n}">${b}</button></div>`;
Object.assign(A,{
  sync(){sheet='main';const t='別の端末と情報をそろえる';open((S.ready?top_(t):`<h1>${t}</h1>`)+`<div id="sync" style="display:grid;gap:14px">${body()}</div>${S.ready?'':'<button class="btn wide" data-a="mvback">さいしょの画面にもどる</button>'}`,S.ready?{}:{mid:1})},
  sygo(){if(!navigator.onLine)return toast('電波がないみたい','つながるところで、もう一度押してね','tilt');save();connect()},
  synow(){sync(1)},sytake(){close();sync(1)},
  async sychoose(){if(!head)return sync(1);let z;try{z=await DBcount()}catch(e){return oops(e)}
    open(top_('どちらの記録を使う？')+guide('端末ごとに、別々に進んでいたみたい')+side(`この端末（${DEV}）`,{...z,t:M.chg||Date.now()},'here','この端末の記録を使う')+side(`ドライブ（${head.appProperties?.d||'別の端末'}）`,head.appProperties||{},'drive','ドライブの記録を使う')+`<p class="sub" id="sys" role="status">えらばなかったほうの記録も「前の保存から戻す」にしばらくのこります。素材・作品・服・オリジナル相棒は、どちらの分も使えるようにまとめます。</p>`)},
  async sypick(k){if(busy)return;busy=true;const f=head;open(`<div class="fit" style="width:150px">${mascot()}</div><h2>記録をまとめています</h2><p class="sub" id="sys" role="status">この画面のまま、すこし待ってね</p>`,{mid:1});
    try{const top=(await states())[0];if(top&&top.id!==f.id&&top.id!==M.base?.id){head=top;busy=false;set('choose');A.sychoose();return toast('別の端末が先に進んだよ','新しい内容で、もう一度えらんでね','nod')}
      if(k==='drive'){await push('side');await apply(f,{both:true})}else await apply(f,{both:true,mine:true})}catch(e){busy=false;set(e instanceof Need?'need':'choose');close();oops(e instanceof TypeError?new PackError('電波のよいところで、もう一度ためしてください'):e,'まとめられませんでした')}},
  async syold(){if(busy)return toast('いま保存しているよ','おわってから、もう一度押してね','tilt');try{const L=await files("name = 'state' or name = 'side'");open(top_('前の保存から戻す')+guide('いつの記録に戻す？')+(L.filter(f=>f.id!==M.base?.id).map(f=>{const a=f.appProperties||{};return`<button class="note" data-a="syback:${f.id}">${ic('redo')}<div><strong>${hm(new Date(f.createdTime))}・${esc(a.d||'')}</strong><small>Lv${esc(a.l)}・グロウジュエル ${esc(a.c)}・画像など ${esc(a.n)}件${f.name==='side'?'・えらばなかった記録':''}</small></div>${ic('next')}</button>`}).join('')||'<p class="sub">まだ、前の保存はありません。</p>')+`<p class="sub">新しいもの${NEW}つと、日ごとの最後の保存が${DAYS}日分のこります。</p>`)}catch(e){if(e instanceof Need)set('need');oops(e,'読みこめませんでした')}},
  syback(id){open(top_('この記録に戻す？')+`<div class="card"><p>この端末の記録と画像が、えらんだ保存の内容に置きかわります。ほかの端末も、次にひらいたときに同じ内容になります。</p><p class="sub">いまの記録も、前の保存としてのこします。</p><div class="two"><button class="btn" data-a="syold">やめる</button><button class="btn pri" data-a="sydo:${id}">戻す</button></div></div>`)},
  async sydo(id){if(busy)return;busy=true;open(`<div class="fit" style="width:150px">${mascot()}</div><h2>記録を戻しています</h2><p class="sub" id="sys" role="status">この画面のまま、すこし待ってね</p>`,{mid:1});
    try{const L=await files("name = 'state' or name = 'side'"),f=L.find(x=>x.id===id),h=L.find(x=>x.name==='state');if(!f)bad();if(h.id!==M.base?.id||dirty())await push('side');await apply(f,{base:{...h},say:'old'})}catch(e){busy=false;if(e instanceof Need)set('need');close();oops(e,'戻せませんでした')}},
  syoff(){open(top_('つなぐのをやめる？')+`<div class="card"><p>この端末の記録も、ドライブの保存も、そのままのこります。これからの記録は、この端末の中だけに保存されます。</p><div class="two"><button class="btn" data-a="sync">もどる</button><button class="btn pri" data-a="syoffgo">やめる</button></div></div>`)},
  syoffgo(){if(busy)return toast('いま保存しているよ','おわってから、もう一度押してね','tilt');off();delete M.mail;keep();set('');A.sync();toast('つなぐのをやめたよ','記録は、この端末にのこっています','nod')},
  sywipe(){open(top_('ドライブの保存を消す？')+`<div class="card"><p>ドライブにある、このアプリの保存と前の保存を、ぜんぶ消します。元には戻せません。</p><p>この端末の記録はのこります。ほかの端末にまだ保存していない記録があるときは、さきにそちらを確認してください。</p><div class="two"><button class="btn" data-a="sync">もどる</button><button class="btn bad" data-a="sywipego">消す</button></div></div>`)},
  async sywipego(){if(busy)return toast('いま保存しているよ','おわってから、もう一度押してね','tilt');busy=true;try{open(top_('ドライブの保存を消す')+'<p class="sub" id="sys" role="status">消しています…</p>');const L=await files();let n=0;await each(L.sort((a,b)=>(b.name==='state')-(a.name==='state')),4,async f=>{await del(f.id);tell(`消しています…（${++n}/${L.length}）`)});off();set('');A.sync();toast('ドライブの保存を消したよ','記録は、この端末にのこっています','nod')}catch(e){if(e instanceof Need)set('need');A.sync();oops(e,'ぜんぶは消せませんでした')}finally{busy=false}}
});
const DBcount=async()=>counts(S,Object.fromEntries(await Promise.all(STORES.map(async s=>[s,await raw.all(s)]))));
const cl=close;close=function(){sheet='';cl();if(!M.on)return;if(st==='ready')later();draw()};

// ---- はじまり
const back=returned();
if(!S.ready)onboard(1); // さいしょの画面に「続きをはじめる」を足す
if(M.say!==undefined){const d=M.say;delete M.say;keep();setTimeout(()=>toast('おかえり！',d==='old'?'えらんだ記録に戻したよ':d?`${d}の続きから、いっしょにやろう`:'ふたつの記録を、ひとつにまとめたよ'),700)}
if(back&&back!=='ok')setTimeout(()=>toast('つながっていないよ',back,'tilt'),500);
if(back==='ok')(async()=>{try{const j=await(await call('drive/v3/about?fields=user(emailAddress)')).json();const m=str(j.user?.emailAddress,120);if(m){if(M.mail&&M.mail!==m){for(const k of['base','sig','pend'])delete M[k];M.ch={};await KV.del('db').catch(()=>{})}M.mail=m;keep()}}catch(e){console.warn(e)}if(!M.base){rewards.length=0;A.sync()}await sync(1);if(M.base&&st==='ok'&&!$('#sync'))toast('つながったよ','記録は、自動でそろうよ','nod')})();else if(M.on)sync();
document.addEventListener('visibilitychange',()=>{if(!M.on)return;if(document.hidden){if(live_()&&dirty())sync()}else{load();if(Date.now()-seen>8e3)sync()}});
addEventListener('online',()=>sync());setInterval(()=>{if(M.on&&!document.hidden&&(st==='off'||live_()||st!=='need'))sync()},6e4);
})();
