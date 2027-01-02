// グロウジュエルのため方：なでる・ふりかえり・作業タイマー・通算の来店・実績・あいことば
// 受け取ったしるしは、ぜんぶ S.ledger に残す。減ったり、受け取れなくなったりするものは作らない
const JW={pet:10,diary:20,oshi:15,pack:15,focus:25,more:10,unit:25,days:7,week:100};
// 実績。[番号, アイコン, 名前, 数え方の単位, [[目標, ジュエル]…]]
const JW_TR=[
  ['ref','pen','ふりかえりを書いた日','日',[[1,30],[10,100],[30,200],[50,300],[100,500]]],
  ['work','clock','作業タイマーの合計','時間',[[1,50],[10,150],[30,300],[50,400],[100,600]]],
  ['pet','heart','相棒をなでた日','日',[[7,50],[30,150],[100,300]]],
  ['habit','stamp','習慣のスタンプを押した日','日',[[7,50],[30,150],[100,300]]],
  ['osk','oshi','推し活を書いた日','日',[[7,50],[30,150],[100,300]]],
  ['lv','star','相棒のレベル','',[[5,50],[10,100],[20,150],[30,200],[50,300],[100,1000]]],
  ['furn','sofa','ガチャで集めた家具','こ',[[5,50],[15,150],[30,300]]],
  ['wear','shirt','ガチャで集めた服','こ',[[5,50],[20,150],[50,300]]],
  ['deco','home','模様がえで置いた家具','こ',[[1,30],[5,50]]],
  ['live','mic','配信・ふりかえりの日','日',[[10,100],[30,200],[100,500]]],
  ['cook','pot','キッチンで作った料理','品',[[1,30],[10,100],[50,200],[100,400]]],
  ['rc','book','ひらめきレシピ','こ',[[5,100],[15,200],[30,500]]],
  ['koro','koro','ころころおやつで遊んだ回数','回',[[1,30],[10,100],[50,200]]],
  ['mcake','koro','ホールケーキを作った数','こ',[[1,100],[5,200],[20,300]]],
  ['give','gift','お渡しした返礼品','こ',[[1,30],[10,100],[50,300],[100,500]]]];
const jwDays=(s,k)=>Object.keys(s.ledger).filter(x=>x.startsWith(k+':')&&s.ledger[x]).length;
function jwCount(s,k){return k==='ref'||k==='pet'||k==='rc'||k==='habit'||k==='osk'?jwDays(s,k):k==='cook'||k==='koro'||k==='mcake'?s.ledger[k]||0:k==='live'?jwDays(s,'stream'):k==='work'?Math.floor((s.ledger.focus||0)/60):k==='lv'?levelOf(s.xp):k==='furn'?s.furn.length:k==='wear'?s.owned.filter(id=>ITEMS.some(i=>i.id===id&&i.how==='gacha')).length:k==='deco'?Object.values(s.deco).filter(v=>v!=='off').length:k==='give'?s.gives.filter(g=>g.done).length:0}
// いま受け取れるもの {key, coins}
const jwWeeks=s=>Array.from({length:Math.floor(jwDays(s,'login')/JW.days)},(_,i)=>({key:'days:'+(i+1)*JW.days,coins:JW.week})).filter(x=>!s.ledger[x.key]);
const jwTier=(s,t)=>{const n=jwCount(s,t[0]);return t[4].filter(([g])=>n>=g).map(([g,c])=>({key:`tr:${t[0]}:${g}`,coins:c})).filter(x=>!s.ledger[x.key])};
const jwAll=s=>[...lvUps(s),...jwWeeks(s),...JW_TR.flatMap(t=>jwTier(s,t))],jwSum=L=>L.reduce((a,x)=>a+x.coins,0);
// 作業の時間を足して、25分ごとのジュエルを数える。とちゅうの分は、つぎに持ちこす
function jwWork(min){const L=S.ledger;L.focus=(L.focus||0)+Math.max(0,Math.floor(min));const n=Math.floor(L.focus/JW.unit)-(L.focusp||0);if(n<=0)return gain({});L.focusp=(L.focusp||0)+n;
  const a=gain({key:'work:'+dayKey(),coins:JW.focus});return merge(a,gain({coins:(n-(a.coins?1:0))*JW.more}))}
// あいことば。答えは置かずに、たしかめ用のしるし（SHA-256）だけを data/words.js に置く。ひらがなとカタカナ、空白のちがいは気にしない
const jwNorm=t=>String(t).normalize('NFKC').toLowerCase().replace(/[\s!?、。・「」#ー〜~-]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const jwHash=async(id,t)=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+':'+jwNorm(t))))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function jwWord(t,day=dayKey()){for(const w of window.WORDS||[])if(w.h.includes(await jwHash(w.id,t)))return day<w.from?null:{...w,late:day>w.to,had:!!S.ledger['word:'+w.id]};return null}
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  Object.assign(P,{star:'<path d="m12 3 2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17.1 6.4 20.2l1.2-6.3L3 9.6l6.3-.8Z"/>',cup:'<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4ZM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3v2.5M12.5 3v2.5"/>',desk:'<path d="M3 10h18M5 10v9M19 10v9M8 10V5h8v5"/>'});
  const J=n=>`${coin}<b>${n}</b>`,done=k=>!!S.ledger[k+':'+dayKey()];
  // ---- ため方の画面
  const day=(ok,i,n,sub,c,a='')=>`<${a?`button data-a="${a}"`:'div'} class="jwr${ok?' ok':''}">${ic(ok?'tick':i)}<span><strong>${n}</strong>${sub?`<small>${sub}</small>`:''}</span><em>${ok?'もらったよ':'+'+c}</em></${a?'button':'div'}>`;
  function jewels(keep){const L=jwAll(S),d=jwDays(S,'login'),left=JW.days-d%JW.days,w=jwWeeks(S),m=(S.ledger.focus||0)%JW.unit;
    open(top_('ジュエルをためる')+`<div class="jwh">${coin}<b>${S.coins}</b><span>100こで、ガチャを1回まわせます</span></div>
    ${L.length?`<button class="btn pri wide" data-a="jwget">${coin} ${jwSum(L)}こ、まとめて受け取る</button>`:''}
    ${lvUps(S).length?`<div class="card"><h2>レベルアップのごほうび</h2><div class="row bgr"><p class="sub">レベルが1上がるごとに +${LV_JEWEL[0]}、称号がふえるレベルは +${LV_JEWEL[1]}。<br>これまでに上がったぶんも、受け取れます。</p><button class="btn pri sm" style="white-space:nowrap;flex:none" data-a="jwget:lvup">${J(jwSum(lvUps(S)))} 受け取る</button></div></div>`:''}
    <div class="card"><h2>今日のぶん</h2><div class="jwl">${day(done('login'),'home','アプリをひらく','',25)}${day(done('pet'),'heart',`${esc(nm())}をなでる`,'ホームで、相棒をさわってね',JW.pet,done('pet')?'':'jwhome')}${day(done('diary'),'pen',ut('ふりかえりを書く','日記を書く'),'ひとことでも大丈夫',JW.diary,'reflect')}${day(done('work'),'clock','作業タイマーで25分','勉強や家事、作業のおともに',JW.focus,'focus')}${day(done('habit'),'stamp','習慣のスタンプを押す','自分で決めた習慣を、ひとつできたら',25,'habits')}${day(done('osk'),'oshi','推し活を書く','見た・聴いただけでも大丈夫',JW.oshi,'oshi')}${day(done('pack'),'bag','持ち物をチェックする','リストの1つめで、もらえるよ',JW.pack,'packs')}${day(done('cook'),'pot','キッチンで料理をつくる',`${esc(nm())}に差し入れてね`,10,'kitchen')}${day(done('koro'),'koro','ころころおやつで遊ぶ','15こ以上落とした回',10,'koro')}${day(done('stream'),ut('mic','pen'),ut('配信をする・ふりかえりを書く','日記を書いたおまけ'),ut('どちらかで、1日1回','日記と一緒に受け取れます'),50)}${day(done('prep'),'cal',ut('配信の予定や準備をする','予定をいれる'),'',25,ut('streams','addrem'))}</div><p class="sub">日付が変わると、また受け取れます。</p></div>
    <div class="card"><h2>もっとためたい日は</h2><p>作業タイマーは、<b>25分ごとに +${JW.more}</b>。何回でも受け取れます。</p><button class="btn wide" data-a="focus">${ic('clock')}作業タイマーをひらく</button><p>キッチンの料理は、2品目が +5、3品目からは +2。<b>ひらめきレシピ</b>を見つけると、さらに +10。</p><button class="btn wide" data-a="kitchen">${ic('pot')}キッチンをひらく</button><p>ころころおやつは、2回目が +5、3回目からは +2。大きいおやつを<b>はじめて作る</b>と +10。</p><button class="btn wide" data-a="koro">${ic('koro')}ころころおやつをひらく</button></div>
    <div class="card"><h2>通算の来店</h2><p><b class="jwn">${d}</b>日 来てくれました</p><i class="bar jwb"><i style="width:${(d%JW.days)/JW.days*100}%"></i></i><div class="row bgr"><p class="sub">${JW.days}日ごとに +${JW.week}。あと${left}日<br>お休みしても、日数は減りません。</p>${w.length?`<button class="btn pri sm" data-a="jwget:days">${J(jwSum(w))} 受け取る</button>`:''}</div></div>
    <div class="card"><h2>実績</h2><p class="sub">いままでの記録も、ぜんぶ数えています。</p><div class="jwt">${JW_TR.filter(t=>ut(1)||t[0]!=='give'||jwCount(S,'give')).map(t=>{const n=jwCount(S,t[0]),g=jwTier(S,t),nx=t[4].find(([x])=>n<x),u=t[3];return`<div class="jwtr">${ic(t[1])}<div><strong>${ut(t[2],t[2].replace('ふりかえりを','日記を').replace('配信・ふりかえり','日記・配信'))}</strong><div class="jws" role="img" aria-label="${t[4].length}段のうち${t[4].filter(([x])=>n>=x).length}段まで達成">${t[4].map(([x])=>`<i class="${S.ledger[`tr:${t[0]}:${x}`]?'got':n>=x?'can':''}"></i>`).join('')}</div><small>${nx?`${n}/${nx[0]}${u}　つぎは +${nx[1]}`:`${n}${u}　ぜんぶ達成！`}</small></div>${g.length?`<button class="btn pri sm" data-a="jwget:${t[0]}" aria-label="${t[2]}のジュエルを受け取る">${J(jwSum(g))}</button>`:''}</div>`}).join('')}</div></div>
    <form class="card" data-f="jword"><h2>あいことば</h2><p class="sub">彩レシピのお知らせに出ている「あいことば」を入れると、ジュエルをもらえます。</p>${F('あいことば','w','','maxlength="40" autocomplete="off" required')}<button class="btn wide">受け取る</button></form>
    <p class="sub">グロウジュエルは、アプリの中だけで使えます。お金はかかりません。</p>`,{keep,cls:'jw'})}
  // ガチャの画面に出す入口
  window.jwCard=()=>{const n=jwSum(jwAll(S));return`<button class="note jwin" data-a="jewels">${coin}<div><strong>ジュエルをためる</strong><small>${n?`いま ${n}こ受け取れるよ`:'今日のぶん・実績・あいことば'}</small></div>${ic('next')}</button>`};
  window.jwPet=()=>{const r=gain({key:'pet:'+dayKey(),coins:JW.pet});if(r.coins)reward(r,'なでてくれて、ありがとう！')};
  window.jwDiary=()=>gain({key:'diary:'+dayKey(),coins:JW.diary});

  // ---- 作業タイマー。終わりの時刻を覚えるので、とじている間も進む
  const LEN=[[25,'25分'],[50,'50分'],[15,'15分']],fleft=()=>S.fc?S.fc.end?Math.max(0,S.fc.end-Date.now()):S.fc.left:0,says=['いっしょに、がんばろうね','その調子、その調子','ここにいるからね','すごい、集中してるね','ひと息ついてもいいよ'];
  let len=25,loop=0,lock=null,line='',since=0;
  const scene=c=>`<div class="fcs ${c}"><div class="fcm" id="fcm">${mascot({cls:c==='fin'?'happy':''})}</div><svg viewBox="0 0 320 120" aria-hidden="true"><g stroke="#5b2b3a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M46 44V2M34 44h24" fill="none"/><path d="M26 8 40-22h22L76 8Z" fill="#ffd95e"/><rect x="6" y="44" width="308" height="20" rx="8" fill="#e0aa72"/><path d="M26 64v54M294 64v54" stroke-width="12" stroke="#c48a55"/><path d="M118 42q20-12 42 0 22-12 42 0V22q-20-10-42 2-22-12-42-2Z" fill="#fff"/><path d="M160 24v18M128 27q12-5 22 0M170 27q12-5 22 0" fill="none" stroke-width="2.5"/><g class="fcp"><path d="m196 30 24-26 8 7-24 26-10 3Z" fill="var(--ac)"/></g><path d="M252 18h32v18q0 8-8 8h-16q-8 0-8-8ZM284 24h6q7 0 7 7t-7 7h-6" fill="#fff"/><path class="fcv" d="M262 10q-5-6 0-12M273 10q-5-6 0-12" fill="none" stroke-width="3" opacity=".5"/></g></svg></div>`;
  function focus(keep){const f=S.fc,t=S.ledger.focus||0,m=t%JW.unit;
    if(!f){return open(top_('作業タイマー')+scene('')+`<p class="fcl">${esc(nm())}も、となりで作業するよ</p><div class="opt fco" role="group" aria-label="作業の長さ">${[...LEN].sort((a,b)=>a[0]-b[0]).map(([n,l])=>`<button class="btn sm${n===len?' pri':''}" data-a="fclen:${n}" aria-pressed="${n===len}">${l}</button>`).join('')}</div><button class="btn pri wide" data-a="fcgo">${ic('play')}はじめる</button><div class="card"><div class="row bgr"><strong>つぎのジュエルまで</strong><span>あと${JW.unit-m}分</span></div><i class="bar jwb"><i style="width:${m/JW.unit*100}%"></i></i><p class="sub">25分ごとに +${JW.more}。その日のはじめの25分は +${JW.focus}です。とちゅうで終わっても、作業した時間は残ります。</p><p class="sub">これまでの合計　${Math.floor(t/60)}時間${t%60}分</p></div><p class="sub">画面を消したり、ほかのアプリを使ったりしても、時間は進みます。終わりの音は、アプリをひらいている時だけ鳴ります。</p>`,{keep,cls:'fcw'})}
    const rest=f.m==='rest';open(top_(rest?'ひと休み':'作業タイマー')+scene(rest?'rest':f.end?'run':'')+`<p class="fcl" id="fcl" aria-live="polite">${esc(rest?'のびをして、お水をひとくち':f.end?line||says[0]:'ちょっと止めているよ')}</p><b class="fct" data-fct role="timer">${tmClock(fleft())}</b><i class="bar jwb"><i data-fcb style="width:${100-fleft()/f.sec/10}%"></i></i><div class="two"><button class="btn${f.end?'':' pri'}" data-a="fcstop">${ic(f.end?'pause':'play')}${f.end?'止める':'つづける'}</button><button class="btn" data-a="fcend">${rest?'終わる':'ここまで'}</button></div><p class="sub">この画面をとじても、時間は進みます。</p>`,{keep,cls:'fcw'})}
  const shown=()=>!!$('.sheet.fcw');
  async function wake(){try{if(S.fc?.end&&shown()&&!lock&&!document.hidden){lock=await navigator.wakeLock?.request('screen');lock?.addEventListener('release',()=>lock=null)}else if(lock&&!shown()){lock.release().catch(()=>{});lock=null}}catch{lock=null}}
  function fin(all){const f=S.fc;if(!f)return;const min=(f.sec-(all?0:fleft()/1000))/60,late=all&&f.end&&Date.now()-f.end>6e4,was=shown();S.fc=null;if(f.m==='rest'){save();if(all&&!late&&!document.hidden)tmSound('syn:pon');if(was)focus();if(all)toast('休けい、おわり！','また、はじめようか','hop2');render(1);return}
    const r=jwWork(min+.001),n=Math.floor(min+.001);save();if(all&&!late&&!document.hidden)tmSound('syn:fan');render(1);
    if(was){open(top_('おつかれさま！')+scene('fin')+`<p class="fcl">${n?`${n}分、がんばったね！`:'また、いっしょにやろうね'}</p>${r.coins?`<p class="jwg">${coin}<b>+${r.coins}</b></p>`:`<p class="sub">つぎのジュエルまで、あと${JW.unit-S.ledger.focus%JW.unit}分</p>`}<div class="two"><button class="btn" data-a="fcrest">${ic('cup')}5分休む</button><button class="btn pri" data-a="fcgo">${ic('play')}もう1回</button></div><button class="btn wide" data-a="jewels">ジュエルをためる画面へ</button>`,{cls:'fcw'});hud();if(all)burst(innerWidth/2,innerHeight*.35,14)}
    else if(r.coins)reward(r,`${n}分の作業、おつかれさま！`);else if(all)toast('おつかれさま！',`${n}分、がんばったね`,'jump')}
  const begin=(m,min)=>{ac();const sec=min*60;S.fc={m,sec,end:Date.now()+sec*1000,left:sec*1000};line=says[0];since=Date.now();save();focus();run();wake();render(1)};
  function beat(){const f=S.fc;if(!f?.end){clearInterval(loop);loop=0;return wake()}const l=f.end-Date.now();if(l<=0)return fin(true);
    for(const e of document.querySelectorAll('[data-fct]')){const t=tmClock(l);if(e.textContent!==t)e.textContent=t}for(const e of document.querySelectorAll('[data-fcb]'))e.style.width=100-l/f.sec/10+'%';
    if(shown()&&Date.now()-since>45e3){since=Date.now();if(f.m==='work'){line=pick(says.filter(x=>x!==line));const e=$('#fcl');if(e)e.textContent=line}act($('#fcm'),pick(['nod','sway','tilt']))}wake()}
  const run=()=>{if(!loop)loop=setInterval(beat,250)};
  // ホームに出す、作業中のしるし
  window.jwNow=()=>S.fc?`<button class="note" data-a="focus" data-fcn>${ic(S.fc.m==='rest'?'cup':'clock')}<div><small>${S.fc.m==='rest'?'ひと休み中':S.fc.end?'作業中':'作業を止めています'}</small><strong data-fct>${tmClock(fleft())}</strong></div>${ic('next')}</button>`:'';
  TOOLS[0][1].push(['focus','desk','作業タイマー',()=>S.fc?'!':'']);
  Object.assign(A,{jewels(){jewels()},focus(){focus()},jwhome(){close();tab='home';render();toast(nm()+'をなでてみて','さわると、よろこぶよ','sway')},
    jwget(k){const L=!k?jwAll(S):k==='lvup'?lvUps(S):k==='days'?jwWeeks(S):jwTier(S,JW_TR.find(t=>t[0]===k));if(!L.length)return;const r=merge(...L.map(gain));jewels(1);reward(r,k==='days'?'いつも来てくれて、ありがとう！':'がんばったぶん、うけとってね！');burst(innerWidth/2,innerHeight*.4,16)},
    fclen(n){len=+n;focus(1)},fcgo(){begin('work',len)},fcrest(){begin('rest',5)},
    fcstop(){const f=S.fc;if(!f)return focus();if(f.end){f.left=fleft();f.end=0}else{f.end=Date.now()+f.left;run()}save();focus(1);wake()},fcend(){fin(false)}});
  document.addEventListener('submit',async e=>{const f=e.target;if(f.dataset.f!=='jword')return;const t=f.w.value;if(!jwNorm(t))return toast('あいことばを入れてね','','tilt');
    let w;try{w=await jwWord(t)}catch{return toast('たしかめられませんでした','アプリを開き直して、もう一度ためしてください','shake')}
    if(!w)return toast('ちがうみたい…','文字を、もう一度たしかめてね','tilt');if(w.had)return toast('もう受け取っているよ','つぎのあいことばを、お楽しみに','nod');if(w.late)return toast('受付がおわったあいことばだよ','あたらしいあいことばを、さがしてみてね','tilt');
    const r=gain({key:'word:'+w.id,coins:w.n});if(!r.coins)return;jewels(1);reward(r,'あいことば、せいかい！');burst(innerWidth/2,innerHeight*.4,16)});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.fc?.end){beat();if(S.fc?.end)run()}});
  if(S.fc?.end){since=Date.now();run()}if(S.ready)render(1);
})();
if(typeof module!=='undefined')module.exports={jwNorm};
