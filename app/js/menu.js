// 新しいメニューとホームのボタン、「遊ぶ」の画面、公式からのお知らせ（中身は data/notice.js）
const NT_KIND={new:'あたらしい',fix:'なおしました',info:'お知らせ'},NT_DAYS=30,NT_FROM='20270101'; // NT_FROM：お知らせの画面ができた日。それより前の分は、まだ読んでいない数に入れない
const ntDay=id=>`${id.slice(0,4)}-${id.slice(4,6)}-${id.slice(6,8)}`;
// 今日までに出ているお知らせ。まだ読んでいない物は、30日以内の分だけを数える
const ntList=(day=dayKey())=>(window.NOTICES||[]).filter(n=>ntDay(n[0])<=day).sort((a,b)=>a[0]<b[0]?1:-1);
const ntNew=(s,day=dayKey())=>{const d=new Date(day+'T12:00');d.setDate(d.getDate()-NT_DAYS);const from=dayKey(d);return ntList(day).filter(n=>n[0]>(s.ntc||NT_FROM)&&ntDay(n[0])>=from)};
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  Object.assign(P,{game:'<path d="M8 7h8a5.5 5.5 0 0 1 5.4 6.5l-.5 2.7a2.6 2.6 0 0 1-4.6 1.1L14.8 15H9.2l-1.5 2.3a2.6 2.6 0 0 1-4.6-1.1l-.5-2.7A5.5 5.5 0 0 1 8 7ZM8 9.5V13M6.2 11.3h3.6M15.5 10v.01M17.5 12.5v.01"/>',pal:'<path d="M5 10 4.5 4 9 6.5a10 10 0 0 1 6 0L19.5 4 19 10a7.5 7.5 0 1 1-14 0ZM9.5 12.5v.01M14.5 12.5v.01M10.5 16q1.5 1.2 3 0"/>',horn:'<path d="M4 10v4h3l8 4.5v-13L7 10ZM7 14l1.5 5.5H11L9.8 15.5M18.5 9.5a3.5 3.5 0 0 1 0 5"/>'});
  const B=n=>n?`<span class="badge">${n}</span>`:'',sc=(a,i,n,b,l)=>`<button class="sc" data-a="${a}"${l?` aria-label="${l}"`:''}>${ic(i)}${n}${B(b)}</button>`,mate=()=>tab==='dress'||tab==='zukan';
  // 下のメニュー
  window.mnNav=()=>{const N=S.owned.filter(i=>!S.seen.includes(i)&&i!=='outfit-salopette').length;
    return[['go:home','home','ホーム',tab==='home'],['go:tools','grid','ツール',tab==='tools'],['go:play','game','遊ぶ',tab==='play'],['go:dress','pal','相棒',mate(),N],['room','sofa','お部屋',false]].map(([a,i,n,on,b])=>`<button data-a="${a}"${on?' aria-current="page"':''}>${ic(i)}${n}${B(b)}</button>`).join('')};
  // ホームの、相棒のまわりのボタン
  window.mnHome=due=>{const n=ntNew(S).length;return`<div class="scs l">${sc('notice','horn','お知らせ',n,n?`公式からのお知らせ。まだ読んでいないものが${n}件`:'公式からのお知らせ')}${sc('dues','bell','リマインド',due)}${sc('cal','cal','予定')}</div><div class="scs r">${window.room3Btn?.()||''}${sc('closet','cap','ガチャ')}</div>`};
  // 「相棒」の中の切りかえ
  window.mnMate=()=>{const k=tab==='dress'?'dress':zt;return`<div class="chips mnm">${[['go:dress','着せ替え',k==='dress'],['mnz:comp','相棒をかえる',k==='comp'],['mnz:item','アイテム',k==='item'],['road','記録',false]].map(([a,n,on])=>`<button data-a="${a}" aria-pressed="${on}"${a==='road'?' aria-label="成長の記録"':''}>${n}</button>`).join('')}</div>`};
  // ---- 遊ぶ
  const game=(a,pic,n,d,s)=>`<button class="mng" data-a="${a}"><span class="mnp">${pic}</span><span><strong>${n}</strong><small>${d}</small><em>${s}</em></span></button>`;
  window.mnPlay=()=>{const R=KT_RECIPES.filter(r=>S.ledger['rc:'+r[0]]).length,k=S.koro,j=jwSum(jwAll(S)),last=S.dish[0]&&ktCook(S.dish[0].k);
    return`<div class="page">${guide(pick(['なにして遊ぶ？','いっしょに遊ぼう！','ちょっと、ひと休みしよっか']))}
    <h2>ミニゲーム</h2><div class="mngs">${game('kitchen',ktDish(last||ktCook('pancake.cream-ichigo.mint')),'キッチン','材料をえらんで料理をつくって、差し入れしよう',S.dish.length?`ひらめき ${R}/${KT_RECIPES.length}`:'はじめてみよう')}${game('koro',[9,6,3].map(krSvg).join(''),'ころころおやつ','同じおやつをくっつけて、大きくしよう',k?.game?'つづきから遊べます':k?.best?`じぶんの記録 ${k.best}てん`:'はじめてみよう')}</div>
    <h2>相棒とすごす</h2><div class="tiles">${TILE('talk','chat','おはなし')}${TILE('jwhome','heart','なでる')}${TILE('focus','desk','いっしょに<br>作業',S.fc?'!':'')}</div>
    <h2>あつめる</h2><div class="tiles">${TILE('closet','cap','ガチャ')}${TILE('jewels','star','ジュエルを<br>ためる',j?'!':'')}${TILE('ktzukan','book','料理図鑑')}</div></div>`};
  // ---- 公式からのお知らせ。ひらいたら、読んだことにする
  const shop_=b=>/^https:\/\/irodori-recipe\.booth\.pm\/items\/\d+$/.test(b?.[1]||''); // お店へのリンクは、彩レシピのBOOTHだけ
  const act_=a=>{const[k,v]=a.split(':');return k==='room'||typeof A[k]==='function'?[k,v]:null};
  function notice(){const L=ntList(),N=new Set(ntNew(S).map(n=>n[0]));if(L[0]&&L[0][0]>(S.ntc||'')){S.ntc=L[0][0];save();if(tab==='home')render(1)}
    open(top_('お知らせ')+(L.length?L.map((n,i)=>`<details class="card ntc"${i<1||n[5]?' open':''}><summary><span><i class="k-${n[1]}">${NT_KIND[n[1]]}</i><time>${+n[0].slice(4,6)}/${+n[0].slice(6,8)}</time>${N.has(n[0])?'<b>NEW</b>':''}</span><strong>${esc(n[2])}</strong></summary>${n[5]?`<img class="ntp" src="${n[5]}" alt="" width="600" height="600" loading="lazy">`:''}${n[3].map(t=>`<p>${esc(t)}</p>`).join('')}${shop_(n[4])?`<a class="btn wide" href="${n[4][1]}" target="_blank" rel="noopener">${esc(n[4][0])}${ic('next')}</a>`:n[4]&&act_(n[4][1])?`<button class="btn wide" data-a="ntgo:${n[0]}">${esc(n[4][0])}${ic('next')}</button>`:''}</details>`).join(''):guide('いまは、お知らせはないよ','nod')))}
  Object.assign(A,{notice(){notice()},ntgo(id){const n=ntList().find(x=>x[0]===id),t=n?.[4]&&act_(n[4][1]);if(!t)return;close();A[t[0]](t[1])},mnz(k){zt=k;tab='zukan';render()},
    // 3Dのホームなら大きいお部屋、絵本のホームなら模様がえの画面をひらく
    room(){if(window.room3Home?.())A.room3();else if(roomOn())A.moyou();else if(room3On())A.room3()}});
  $('#nav').classList.add('n5');if(S.ready)render(1);
})();
if(typeof module!=='undefined')module.exports={ntList,ntNew,ntDay};
