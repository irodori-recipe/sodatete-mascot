// 保存・経験値・コイン・リマインダーの計算（画面には触らない）
const KEY='sodatete-v1';
// 動作チェック用：服・小物・家具を、ぜんぶ持っている扱いにする（隠しの設定を出した端末だけ）。記録の owned・furn とガチャは、本当のまま変えない
const ALLK='sodatete-all-own',ALL=(()=>{try{return !!window.APP_TEST&&localStorage.getItem('sodatete-app-test')==='1'&&localStorage.getItem(ALLK)==='1'}catch{return false}})();
const p2=n=>String(n).padStart(2,'0');
const dayKey=(d=new Date())=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const localDT=d=>`${dayKey(d)}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
// NEXT_TEST の間は、新しいお部屋まわりを、ためす端末（隠しコマンド）だけに出す。記録の形は、どの端末でも同じように残す
const nxOn=()=>{if(typeof window==='undefined'||!window.NEXT_TEST)return true;try{return localStorage.getItem('sodatete-app-test')==='1'}catch{return false}};
// 描いた子は5人まで。もらった相棒は、べつに30人まで
const mineCap=a=>{let n=0,g=0;return a.filter(m=>m.gift===true?g++<30:n++<5)};
const FRESH=()=>({v:1,ready:false,user:'',comp:'jolly-green',mname:'',persona:'genki',status:'active',xp:0,coins:0,kake:0,rsoff:[],favs:[],ledger:{},furn:[],deco:{},hat3:{},owned:['outfit-salopette'],seen:[],equip:{outfit:'outfit-salopette',head:'',acc:''},streams:[],reminders:[],reflections:[],prep:PREP.map(p=>p[0]),mode:'auto',theme:{light:'00',dark:'00'},accent:{},draft:{},mine:[],...TOOL_FRESH()});
const str=(v,n=200)=>typeof v==='string'?v.slice(0,n):'';
const okDT=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v)&&!isNaN(new Date(v));
const num=v=>Number.isFinite(+v)&&+v>=0?Math.floor(+v):0;
const rng=(v,a,b,d=0)=>Number.isFinite(+v)&&v!==null?Math.max(a,Math.min(b,+v)):d;
const list=v=>Array.isArray(v)?v.filter(x=>x&&typeof x==='object'):[];
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const okId=v=>/^[a-z0-9]{4,24}$/.test(v)?v:uid();
// 読み込んだデータを、知っている形だけに整える
// 3Dのお部屋の、家具の置き場所 {v, p:今の場所, last:しまう前の場所, out:しまった家具}。場所は [横, 高さ, 奥行き, 向き]
function room3Norm(r){r=obj(r);const at=o=>Object.fromEntries(Object.entries(obj(o)).filter(([k,v])=>/^[a-z0-9]{2,20}$/.test(k)&&Array.isArray(v)&&v.length===4&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<20)).slice(0,200).map(([k,v])=>[k,v.map(n=>Math.round(n*1e4)/1e4)])),p=at(r.p),fin=finNorm(r.fin),air=/^[a-z]{2,10}$/.test(r.air)?r.air:'',up=room3Up(r.up,at),den=room3Up(r.den,at);
  return Object.keys(p).length||fin||air||up||den?{v:1,...(fin&&{fin}),...(air&&{air}),...(up&&{up}),...(den&&{den}),p,last:at(r.last),out:[...new Set(Array.isArray(r.out)?r.out:[])].filter(k=>typeof k==='string'&&Object.hasOwn(p,k))}:null}
// 2階（up）とサブルーム（den）の模様がえ {p:置き場所, last, out:しまった家具, fin:色と素材, deco:{場所:家具の番号}, name:自分でつけた名前（サブルームだけ、12文字まで）}。さわっていない間は、なし
function room3Up(r,at){r=obj(r);const p=at(r.p),name=typeof r.name==='string'?[...r.name.replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2060-\u2069]/g,' ').replace(/\s+/g,' ').trim()].slice(0,12).join('').trim():'',fin=finNorm(r.fin),deco=Object.fromEntries(Object.entries(obj(r.deco)).filter(([k,v])=>/^[a-z]{2,12}$/.test(k)&&typeof v==='string'&&/^[a-z0-9]{2,20}-[a-z0-9]{2,20}$/.test(v)).slice(0,40));
  return Object.keys(p).length||fin||name||Object.keys(deco).length?{...(name&&{name}),...(fin&&{fin}),...(Object.keys(deco).length&&{deco}),p,last:at(r.last),out:[...new Set(Array.isArray(r.out)?r.out:[])].filter(k=>typeof k==='string'&&Object.hasOwn(p,k))}:null}
// 3Dのお部屋の、色と素材 {look:'real', p:{'家具@テーマ':{部分:'素材:色'}}}
function finNorm(r){r=obj(r);const p={};for(const[k,v]of Object.entries(obj(r.p)).slice(0,300)){if(!/^[a-z0-9]{2,20}@[a-z0-9]{0,24}$/.test(k))continue;const e=Object.entries(obj(v)).filter(([i,c])=>/^[a-z]{2,8}\d?$/.test(i)&&typeof c==='string'&&/^[a-z]{2,12}(-[a-z]{2,12})?(:[0-9a-f]{6})?$/.test(c)).slice(0,8);if(e.length)p[k]=Object.fromEntries(e)}
  return r.look==='real'||Object.keys(p).length?{...(r.look==='real'&&{look:'real'}),p}:null}
// キッチンで作った料理 [{k:組み合わせ, n:回数, at:日付, fav:お気に入り}]
function dishNorm(a){const seen=new Set;return list(a).filter(x=>/^[a-z]{2,10}\.[a-z]{2,10}(-[a-z]{2,10}){0,2}\.[a-z]{2,10}$/.test(x.k)&&!seen.has(x.k)&&seen.add(x.k)).slice(0,260).map(x=>({k:x.k,n:Math.max(1,num(x.n)),at:/^\d{4}-\d\d-\d\d$/.test(x.at)?x.at:'',...(x.fav===true&&{fav:true})}))}
// ころころおやつ {best:いちばんの点, max:いちばん大きく作れたおやつ, game:遊んでいるとちゅうの箱}
function koroNorm(r){r=obj(r);const n=(v,m)=>Number.isInteger(v)&&v>=0&&v<=m?v:0,best=n(r.best,1e7),max=n(r.max,11),g=obj(r.game),ok=v=>Number.isInteger(v)&&v>=1&&v<=11,at=v=>Number.isFinite(v)&&v>=0&&v<=400;
  const p=(Array.isArray(g.p)?g.p:[]).filter(a=>Array.isArray(a)&&ok(a[0])&&at(a[1])&&at(a[2])).slice(0,150).map(a=>[a[0],a[1],a[2]]),game=n(g.d,1e5)&&Array.isArray(g.q)&&ok(g.q[0])&&ok(g.q[1])?{s:n(g.s,1e7),d:g.d,q:[g.q[0],g.q[1]],max:n(g.max,11),cakes:n(g.cakes,999),p}:null;
  return best||max||game?{best,max,...(game&&{game})}:null}
function normalize(r){
  const f=FRESH(),s={...f}; r=obj(r);
  s.ready=!!r.ready; s.user=str(r.user,20); s.mname=str(r.mname,20);
  s.mine=mineCap(list(r.mine).filter(m=>/^my-[a-z0-9]{4,24}$/.test(m.id))).map(m=>({...(m.gift===true&&{gift:true,p:Object.hasOwn(PERSONA,m.p)?m.p:'',...(m.vo===true&&{vo:true})}),id:m.id,name:str(m.name,20)||'オリジナル',mode:m.mode===3?3:1,back:!!m.back,neck:rng(m.neck,-30,30),s:rng(m.s,.4,2,1),dx:rng(m.dx,-30,30),dy:rng(m.dy,-30,30),eye:rng(m.eye,-20,20),top:rng(m.top,-30,30,rng(m.eye,-20,20)),...(m.hs&&{hs:rng(m.hs,.6,1.6,1)}),...(+m.ex&&{ex:rng(m.ex,-10,10)}),...(m.ew&&+m.ew!==1&&{ew:rng(m.ew,.5,1.4,1)}),...(m.dof===true&&{dof:true}),skin:/^#[0-9a-f]{6}$/i.test(m.skin)?m.skin:'#ffebde'}));
  if(COMPANIONS.some(c=>c.id===r.comp)||s.mine.some(m=>m.id===r.comp)) s.comp=r.comp;
  if(Object.hasOwn(PERSONA,r.persona)) s.persona=r.persona;
  s.status=r.status==='debut'?'debut':'active'; s.xp=num(r.xp); s.coins=num(r.coins); s.kake=num(r.kake); s.rsoff=['bd','pt','time','com','view','like','comn','folt','dpt','dtime','dcom','dlike','dfol'].filter(k=>Array.isArray(r.rsoff)&&r.rsoff.includes(k));
  // お気に入り。素材と、服・小物の番号をいっしょに入れておく
  s.favs=[...new Set(Array.isArray(r.favs)?r.favs.filter(x=>typeof x==='string'&&/^[\w-]{1,120}$/.test(x)):[])].slice(-3000);
  s.ledger=Object.fromEntries(Object.entries(obj(r.ledger)).map(([k,v])=>[k,num(v)]));
  const has=id=>ITEMS.some(i=>i.id===id)||/^(outfit|head|acc)-gift-[a-z0-9-]{1,60}$/.test(id);
  s.owned=[...new Set(['outfit-salopette',...(Array.isArray(r.owned)?r.owned.filter(has):[])])];
  s.seen=Array.isArray(r.seen)?r.seen.filter(has):[];
  for(const k of ['outfit','head','acc']){const id=obj(r.equip)[k]; s.equip[k]=(s.owned.includes(id)||ALL&&ITEMS.some(i=>i.id===id))&&id.startsWith(k+'-')?id:'';}
  s.streams=list(r.streams).filter(x=>okDT(x.at)).map(x=>({id:okId(x.id),title:str(x.title,20)||'配信',at:x.at,weekly:!!x.weekly,memo:str(x.memo,500),thumb:str(x.thumb,40),bgm:str(x.bgm,40),done:!!x.done,checks:Array.isArray(x.checks)?x.checks.filter(c=>PREP.some(p=>p[0]===c)):[]}));
  s.reminders=list(r.reminders).filter(x=>okDT(x.at)).map(x=>({id:okId(x.id),title:str(x.title,40)||'リマインド',at:x.at,repeat:['none','daily','weekly'].includes(x.repeat)?x.repeat:'none',done:!!x.done}));
  s.reflections=list(r.reflections).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x.date)).map(x=>({id:okId(x.id),date:x.date,title:str(x.title,40),hi:str(x.hi,1000),next:str(x.next,1000),fol:x.fol===''||x.fol==null?'':num(x.fol),...([1,2,3,4,5].includes(x.md)?{md:x.md}:{}),...([1,2,3].includes(x.sl)?{sl:x.sl}:{})}));
  if(Array.isArray(r.prep)) s.prep=PREP.map(p=>p[0]).filter(p=>r.prep.includes(p));
  if(['auto','light','dark'].includes(r.mode)) s.mode=r.mode;
  for(const m of ['light','dark']) if(THEMES.some(t=>t.mode===m&&t.id===obj(r.theme)[m])) s.theme[m]=r.theme[m];
  for(const [k,v] of Object.entries(obj(r.accent))) if(/^#[0-9a-f]{6}$/i.test(v)) s.accent[k]=v;
  for(const [k,v] of Object.entries(obj(r.draft))) s.draft[k]=Object.fromEntries(Object.entries(obj(v)).map(([a,b])=>[a,typeof b==='boolean'?b:str(b,1000)]));
  toolNormalize(s,r); s.dish=dishNorm(r.dish); s.koro=koroNorm(r.koro); s.habits=hbNorm(r.habits); Object.assign(s,osNorm(r)); s.subs=sbNorm(r.subs); s.packs=pkNorm(r.packs); s.use=['life','easy'].includes(r.use)?r.use:'live'; s.ntc=/^\d{8}[a-z]$/.test(r.ntc)?r.ntc:''; s.room3=room3Norm(r.room3);
  // お部屋の家具（番号）と、模様がえ {置く場所: 家具の番号}
  const fid_=v=>typeof v==='string'&&/^[a-z0-9]{2,20}-[a-z0-9]{2,20}$/.test(v);s.furn=[...new Set(Array.isArray(r.furn)?r.furn.filter(fid_):[])].slice(0,500);
  s.deco=Object.fromEntries(Object.entries(obj(r.deco)).filter(([k,v])=>/^[a-z]{2,12}$/.test(k)&&(v==='off'||fid_(v))).slice(0,40));
  // 3Dの帽子や飾りの位置 {相棒|飾り: [高さ, 前後, 大きさ%]}
  const hn=(v,a,b)=>Math.max(a,Math.min(b,Math.round(v)));s.hat3=Object.fromEntries(Object.entries(obj(r.hat3)).filter(([k,v])=>/^[a-z0-9-]{1,60}\|head-[a-z0-9-]{1,80}$/.test(k)&&Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)).slice(0,200).map(([k,v])=>[k,[hn(v[0],-30,20),hn(v[1],-20,20),hn(v[2],60,130)]]));
  return s;
}
let S,saveOK=true;
// 動作チェックをオフにした時は、オンにする前の服・部屋に戻す（オンにした時に ALLBK へ控える）
const ALLBK='sodatete-all-back';let allBack=false;
try{const r=JSON.parse(localStorage.getItem(KEY)||'{}');if(!ALL){try{const b=JSON.parse(localStorage.getItem(ALLBK)||'null');if(b){r.equip=b.equip;r.deco=b.deco;r.room3=b.room3;allBack=true}}catch{}}S=normalize(r)}catch{S=FRESH()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));saveOK=true}catch{saveOK=false}window.onSaved?.()}
if(allBack){save();if(saveOK)try{localStorage.removeItem(ALLBK)}catch{}}

// ---- レベル（balance.md の曲線）
const ANCHOR=[[1,0],[5,150],[10,450],[20,1400],[50,6000],[100,20000]];
const needXP=lv=>{for(let i=1;i<ANCHOR.length;i++){const[a,x]=ANCHOR[i-1],[b,y]=ANCHOR[i];if(lv<=b)return Math.round(x+(y-x)*((lv-a)/(b-a))**1.3)}return 20000};
const levelOf=xp=>{let l=1;while(l<100&&xp>=needXP(l+1))l++;return l};
const level=()=>levelOf(S.xp);
const stageOf=lv=>STAGES.filter(s=>s[0]<=lv).at(-1)[1];
const owns=id=>ALL||S.owned.includes(id);
const item=id=>ITEMS.find(i=>i.id===id)||window.MYPV?.find(i=>i.id===id);
const unlocksAt=lv=>[...STAGES.filter(s=>s[0]===lv).map(s=>`称号「${s[1]}」`),...ROOM.filter(r=>r[0]===lv).map(r=>r[1]),...ITEMS.filter(i=>i.how==='level'&&i.n===lv).map(i=>i.name),...(nxOn()?GROW:[]).filter(g=>g[0]===lv).map(g=>`${GROW_N[g[1]]}「${g[3]}」`)];
// レベルアップのジュエル。受け取ったしるしは ledger の lvup:レベル。この決まりができる前に上がったぶんは「ジュエルをためる」で受け取る
const lvJewel=lv=>LV_JEWEL[STAGES.some(s=>s[0]===lv)?1:0];
const lvUps=s=>!nxOn()?[]:Array.from({length:levelOf(s.xp)-1},(_,i)=>i+2).filter(l=>!s.ledger['lvup:'+l]).map(l=>({key:'lvup:'+l,coins:lvJewel(l)}));
// 3Dのお部屋で使える、しぐさ・舞うもの・お庭の飾り
const grown=(lv=level())=>{const o={mote:[],air:[],yard:[]};for(const[n,k,id]of nxOn()?GROW:[])if(ALL||n<=lv)o[k].push(id);return o};
const nextUnlock=()=>{for(let l=level()+1;l<=100;l++){const u=unlocksAt(l);if(u.length)return{lv:l,names:u,xp:needXP(l)-S.xp}}return null};
function grantItems(){ // レベルと季節で手に入る服をまとめて受け取る。一度もらったものは消えない
  const lv=level(),m=new Date().getMonth()+1,got=[];
  for(const i of ITEMS) if(!S.owned.includes(i.id)&&((i.how==='level'&&lv>=i.n)||(i.how==='season'&&i.n.includes(m)))){S.owned.push(i.id);got.push(i)}
  return got;
}
// 同じ key では二度と付与しない。cap は1日の上限
function gain({key,xp=0,coins=0}){
  if(key&&S.ledger[key]) return {xp:0,coins:0,up:[]};
  if(key) S.ledger[key]=1;
  const before=level(); S.xp+=xp; S.coins+=coins; const up=[]; for(let l=before+1;l<=level();l++)up.push(l);
  for(const l of up)if(nxOn()&&!S.ledger['lvup:'+l]){S.ledger['lvup:'+l]=1;S.coins+=lvJewel(l);coins+=lvJewel(l)}
  return {xp,coins,up,items:up.length?grantItems():[]};
}
const merge=(...r)=>({xp:r.reduce((a,b)=>a+b.xp,0),coins:r.reduce((a,b)=>a+b.coins,0),up:r.flatMap(x=>x.up),items:r.flatMap(x=>x.items||[])});
function daily(){return merge(gain({key:'first',coins:100}),gain({key:'login:'+dayKey(),coins:25}))}
function drawCloset(pack){return drawFrom(ITEMS.filter(i=>i.how==='gacha'&&i.pack===pack),S.owned)}
const drawFurn=pack=>drawFrom(FURN.filter(i=>i.pack===pack),S.furn);
function drawFrom(pool,own){
  if(S.coins<100||pool.every(i=>own.includes(i.id))) return null;
  const R=RARITY.filter(r=>pool.some(i=>i.r===r[0])); let n=Math.random()*R.reduce((a,r)=>a+r[1],0);
  const t=R.find(r=>(n-=r[1])<0)||R[0],i=pick(pool.filter(i=>i.r===t[0])),dup=own.includes(i.id);
  S.coins-=100; if(dup)S.kake+=t[2]; else own.push(i.id); save(); return {i,dup,n:t[2]};
}
const rarity=i=>RARITY.find(r=>r[0]===i.r);
function tradeCloset(id){const i=item(id),c=i?.how==='gacha'&&rarity(i)[3];if(!c||S.owned.includes(id)||S.kake<c)return null;S.kake-=c;S.owned.push(id);save();return i}
function tradeFurn(id){const i=FURN.find(f=>f.id===id),c=i&&rarity(i)[3];if(!c||S.furn.includes(id)||S.kake<c)return null;S.kake-=c;S.furn.push(id);save();return i}
// ---- 予定とおしらせ
const upcoming=()=>S.streams.filter(s=>!s.done).sort((a,b)=>a.at.localeCompare(b.at));
const nextStream=()=>upcoming().find(s=>new Date(s.at)>new Date());
const waiting=()=>upcoming().filter(s=>new Date(s.at)<=new Date());
const shift=(at,days)=>{const d=new Date(at);d.setDate(d.getDate()+days);return localDT(d)};
function left(at){const m=Math.max(0,Math.round((new Date(at)-new Date())/6e4));if(m<60)return m+'分';if(m<1440)return Math.floor(m/60)+'時間'+(m%60?m%60+'分':'');return Math.floor(m/1440)+'日'}
const WD='日月火水木金土';
const fmt=at=>{const d=new Date(at);return `${d.getMonth()+1}/${d.getDate()}(${WD[d.getDay()]}) ${d.getHours()}:${p2(d.getMinutes())}`};
// いま相棒が声をかけるべきこと。配信予定の準備項目＋自分で作ったリマインド
function dueList(now=new Date()){
  const r=[];
  for(const s of upcoming()){const t=new Date(s.at); if(t<=now)continue;
    for(const[id,name,min,line]of PREP) if(S.prep.includes(id)&&!s.checks.includes(id)&&t-now<=min*6e4) r.push({kind:'prep',id:s.id+':'+id,sid:s.id,step:id,name,sub:`${s.title}・${fmt(s.at)}`,line:line.replace('{t}',s.title).replace('明日は',dayKey(t)===dayKey(now)?'今日は':'明日は'),at:+t-min*6e4});}
  for(const x of S.reminders) if(!x.done&&new Date(x.at)<=now) r.push({kind:'rem',id:x.id,name:x.title,sub:fmt(x.at),line:`「${x.title}」の時間だよ`,at:+new Date(x.at)});
  return r.sort((a,b)=>b.at-a.at);
}
function finishDue(d){
  if(d.kind==='prep'){const s=S.streams.find(x=>x.id===d.sid);if(s&&!s.checks.includes(d.step))s.checks.push(d.step)}
  else{const x=S.reminders.find(x=>x.id===d.id);if(!x)return;if(x.repeat==='none')x.done=true;else{const n=x.repeat==='daily'?1:7;do x.at=shift(x.at,n);while(new Date(x.at)<=new Date())}}
  save();
}
function finishStream(s){
  s.done=true;
  if(s.weekly){let at=s.at;do at=shift(at,7);while(new Date(at)<=new Date());S.streams.push({id:uid(),title:s.title,at,weekly:true,memo:s.memo,thumb:s.thumb,bgm:s.bgm,done:false,checks:[]})}
  const old=S.streams.filter(x=>x.done).sort((a,b)=>b.at.localeCompare(a.at)).slice(30).map(x=>x.id); S.streams=S.streams.filter(x=>!old.includes(x.id));
  return gain({key:'stream:'+dayKey(),coins:50});
}
const calLink=(title,at,min=60)=>{const f=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),a=new Date(at);return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)+'&dates='+f(a)+'/'+f(new Date(+a+min*6e4))};
if(typeof module!=='undefined')module.exports={needXP,levelOf};
