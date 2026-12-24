// タイマー。終わりの時刻を覚えておくので、ほかの画面を見ていても、読み直しても、時間はずれない
Object.assign(P,{clock:'<circle cx="12" cy="13.500" r="8"/><path d="M12 9v4.500l3 2M9.500 2.500h5M12 2.500v3"/>',redo:'<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400L4.500 9M4.500 4v5h5"/>'});
const MAXT=12,TMQ=[[30,'30秒'],[60,'1分'],[180,'3分'],[300,'5分'],[600,'10分']];let tmLoop=0,tmLock=null,tmHit={};
const tmBy=id=>S.tms.find(t=>t.id===id),tmLeft=t=>t.end?Math.max(0,t.end-Date.now()):t.left;
const tmClock=ms=>{const s=Math.ceil(ms/1000),h=Math.floor(s/3600);return(h?h+':'+p2(Math.floor(s/60)%60):Math.floor(s/60))+':'+p2(s%60)};
const tmLen=s=>[[3600,'時間'],[60,'分'],[1,'秒']].map(([n,u])=>{const v=Math.floor(s/n);s%=n;return v?v+u:''}).join('');
const tmState=t=>t.end?'run':t.left<=0?'fin':t.left<t.sec*1000?'pause':'stop';
const tmBtns=t=>{const s=tmState(t);return`${s==='fin'?'':`<button class="btn sm ${s==='run'?'':'pri'}" data-a="tmgo:${t.id}">${ic(s==='run'?'pause':'play')}${s==='run'?'止める':s==='pause'?'つづける':'スタート'}</button>`}${s==='stop'?'':`<button class="btn sm ${s==='fin'?'pri':''}" data-a="tmre:${t.id}">${ic('redo')}${s==='fin'?'もう1回':'はじめから'}</button>`}<button class="btn sm" data-a="tmadd:${t.id}:30">+30秒</button>`};
const tmRow=t=>`<div class="tm ${tmState(t)}"><button class="cn" data-a="tmedit:${t.id}" aria-label="${esc(t.name)}の設定">${esc(t.name)}${ic('pen')}</button><button class="tmv" data-a="tmbig:${t.id}" aria-label="${esc(t.name)}を大きくうつす"><b data-tm="${t.id}">${tmClock(tmLeft(t))}</b>${ic('big')}</button><i class="bar"><i data-tmb="${t.id}" style="width:${tmLeft(t)/t.sec/10}%"></i></i><div class="row">${tmBtns(t)}</div></div>`;
const tmQuick=()=>`<div class="tmq">${TMQ.map(([s,n])=>`<button class="btn sm" data-a="tmq:${s}">${n}</button>`).join('')}</div>`;
// 一覧と配信モードの両方に出す
const tmList=k=>k==='live'?`<div class="row bgr"><strong>タイマー</strong><button class="btn sm" data-a="timers">一覧</button></div>${tmQuick()}${S.tms.filter(t=>tmState(t)!=='stop').map(tmRow).join('')}`:S.tms.map(tmRow).join('');
const liveTm=()=>`<div class="card lv2" data-tml="live">${tmList('live')}</div>`;
function tmDraw(){for(const e of document.querySelectorAll('[data-tml]'))e.innerHTML=tmList(e.dataset.tml);const b=$('[data-tmbig]');if(b)tmBig(b.dataset.tmbig)}
function timersSheet(keep){open(tp('タイマー')+guide('何秒はかる？押したらすぐ始まるよ','hop2')+`<strong>すぐに始める</strong>${tmQuick()}<div class="cnts" data-tml="list">${tmList('list')}</div>${S.tms.length<MAXT?`<button class="btn wide" data-a="tmnew">${ic('plus')}時間や音をえらんでつくる</button>`:''}<p class="sub">画面を消したり、ほかのアプリに切りかえたりしているあいだは、終わりの音が鳴らないことがあります。時間はそのまま進んでいて、戻ったときにお知らせします。</p>`,{keep})}
const tmSnds=()=>[['','音なし'],...Object.entries(SYN).map(([k,n])=>['syn:'+k,n]),...S.se.filter(p=>p?.file).map(p=>['file:'+p.file,p.name+'（登録した音）'])];
function tmForm(id){const t=tmBy(id),s=t?.sec||180;open(tp(id?'タイマーをなおす':'タイマーをつくる','timers')+FORM('t-tm',`${F('名前','name',t?.name||'','maxlength="20" placeholder="例：語尾にゃんタイム" required')}<b>時間</b><div class="tm3">${[['h','時間',Math.floor(s/3600),23],['m','分',Math.floor(s/60)%60,59],['s','秒',s%60,59]].map(([k,n,v,x])=>`<label class="field"><input name="${k}" type="number" inputmode="numeric" min="0" max="${x}" value="${v}">${n}</label>`).join('')}</div>${SEL('終わりの音','snd',tmSnds(),t?t.snd:'syn:fan')}<button type="button" class="btn sm" data-a="tmtry">${ic('play')}音をためす</button><label class="chk"><input type="checkbox" name="cnt" ${!t||t.cnt?'checked':''}>最後の3秒も音で知らせる</label><button class="btn pri wide">${id?'保存する':'できた！'}</button>`,id||'')+(id?`<button class="btn sm bad" data-a="ask:timer:${id}">このタイマーを消す</button>`:''))}
function tmBig(id){const t=tmBy(id);if(!t)return timersSheet();full(`<div class="tmf ${tmState(t)}" data-tmbig="${id}"><h1>${esc(t.name)}</h1><b data-tm="${id}" style="--w:${tmClock(Math.max(tmLeft(t),t.sec*1000)).length}">${tmClock(tmLeft(t))}</b><i class="bar"><i data-tmb="${id}" style="width:${tmLeft(t)/t.sec/10}%"></i></i><p aria-live="polite">${tmState(t)==='fin'?'おわり！':''}</p><div class="row">${tmBtns(t)}</div></div>`,live?'live':'timers');tmWake()}
async function tmWake(){try{if($('[data-tmbig]')&&!tmLock&&!document.hidden){tmLock=await navigator.wakeLock?.request('screen');tmLock?.addEventListener('release',()=>tmLock=null)}}catch{tmLock=null}}
function tmSound(v){const i=v.indexOf(':'),k=v.slice(0,i),x=v.slice(i+1);if(k==='syn')playSe({syn:x});else if(k==='file')playSe(S.se.some(p=>p?.file===x)?{file:x}:{syn:'fan'})}
function tmTick(){const now=Date.now();let on=false,re=false;
  for(const t of S.tms){if(!t.end)continue;const l=t.end-now;
    if(l<=0){t.end=0;t.left=0;re=true;delete tmHit[t.id];tmSound(t.snd);toast('おわり！',t.name+(l<-5000?'（さっき終わったよ）':''),'jump');continue}
    on=true;const n=Math.ceil(l/1000);if(t.cnt&&n<=3&&tmHit[t.id]!==n){tmHit[t.id]=n;if(t.sec>5&&!document.hidden)playSe({syn:'pon'})}
    for(const e of document.querySelectorAll(`[data-tm="${t.id}"]`)){const s=tmClock(l);if(e.textContent!==s)e.textContent=s}for(const e of document.querySelectorAll(`[data-tmb="${t.id}"]`))e.style.width=l/t.sec/10+'%'}
  if(re){save();tmDraw();if($('[data-tmbig]'))burst(innerWidth/2,innerHeight*.4,14)}
  if(!$('[data-tmbig]')&&tmLock){tmLock.release().catch(()=>{});tmLock=null}
  if(!on){clearInterval(tmLoop);tmLoop=0}}
const tmRun=()=>{if(!tmLoop)tmLoop=setInterval(tmTick,150)};
function tmStart(t){ac();if(tmLeft(t)<=0)t.left=t.sec*1000;t.end=Date.now()+t.left;delete tmHit[t.id];save();tmRun()}
Object.assign(A,{
  timers(){timersSheet()},tmnew(){tmForm()},tmedit(id){tmForm(id)},tmbig(id){tmBig(id)},tmtry(){const v=$('[data-f=t-tm]').snd.value;seStop();if(v)tmSound(v)},
  tmq(s){s=+s;const name=TMQ.find(q=>q[0]===s)[1];let t=S.tms.find(t=>t.sec===s&&t.name===name&&tmState(t)!=='run');if(!t){if(S.tms.length>=MAXT)return toast(`タイマーは${MAXT}個までだよ`,'使わないものを消してね','tilt');t={id:uid(),name,sec:s,end:0,left:s*1000,snd:'syn:fan',cnt:true};S.tms.push(t)}t.left=s*1000;tmStart(t);tmDraw()},
  tmgo(id){const t=tmBy(id);if(t.end){t.left=tmLeft(t);t.end=0;save()}else tmStart(t);tmDraw()},
  tmre(id){const t=tmBy(id),go=tmState(t)==='fin';t.end=0;t.left=t.sec*1000;seStop();if(go)tmStart(t);save();tmDraw()},
  tmadd(id,s){const t=tmBy(id),n=Math.min(tmLeft(t)+s*1000,864e5);if(tmState(t)==='fin'){seStop();t.left=n;tmStart(t);return tmDraw()}if(t.end)t.end=Date.now()+n;else t.left=n;delete tmHit[id];save();tmDraw()}
});
NAMES.timer=['tms','タイマー',()=>timersSheet()];
document.addEventListener('submit',e=>{const f=e.target,id=f.dataset.id;if(f.dataset.f!=='t-tm')return;const v=Object.fromEntries(new FormData(f)),name=v.name.trim();if(!name)return;const g=(k,x)=>Math.max(0,Math.min(x,Math.floor(+v[k])||0)),sec=g('h',23)*3600+g('m',59)*60+g('s',59);if(!sec)return toast('時間を入れてね','1秒から、はかれるよ','tilt');
  const t=tmBy(id),o={name:name.slice(0,20),snd:v.snd,cnt:!!v.cnt};if(t){Object.assign(t,o);if(t.sec!==sec)Object.assign(t,{sec,end:0,left:sec*1000})}else S.tms.push({id:uid(),...o,sec,end:0,left:sec*1000});save();timersSheet();toast(t?'なおしたよ':'タイマーができたよ！','',t?'nod':'jump')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(S.tms.some(t=>t.end)){tmTick();tmRun()}tmWake()}});
if(S.tms.some(t=>t.end))tmRun();
