// 持ち物チェック。くり返し使えるリスト。jewel.js の合図（JEWEL_TEST）の間は、ためす端末だけに出す
// 推し活ノートのライブや、カレンダーの予定につなぐと、前の日と当日に、ホームで声をかける
// 配信する人のホームは画面に映ることがあるので、リストや予定の名前は出さない。忘れ物の回数は数えない
// ひな形（PK_T）と、記録の形をそろえる pkNorm は、先に読みこむ tooldata.js にある
// つないだ予定の、つぎの日。終わっていれば past、消えていれば null
function pkPlan(S,to,t){const[k,id]=String(to||'').split(':');
  if(k==='l'){const d=S.osday.find(x=>x.id===id&&x.k==='live');if(!d)return null;const at=osNext(d,t),name=d.n||'ライブ';return at?{at,name,left:osGap(t,at)}:{past:true,name}}
  if(k==='r'){const r=S.reminders.find(x=>x.id===id&&x.repeat!=='daily');if(!r)return null;let at=r.at.slice(0,10);const g=osGap(at,t);if(g>0){if(r.repeat!=='weekly')return{past:true,name:r.title};const d=new Date(Date.parse(t)+(7-g%7)%7*864e5);at=d.toISOString().slice(0,10)}return{at,name:r.title,left:osGap(t,at)}}
  return null}
// えらべる予定。近い順
const pkPlans=(S,t)=>[...S.osday.filter(d=>d.k==='live').map(d=>'l:'+d.id),...S.reminders.filter(r=>r.repeat!=='daily'&&!r.done).map(r=>'r:'+r.id)].map(to=>({to,...pkPlan(S,to,t)})).filter(x=>x.at).sort((a,b)=>a.at.localeCompare(b.at));
const pkLeft=p=>p.items.filter(i=>!i.on).length;
// 前の日と当日だけ。ぜんぶチェックしたか、「準備OK」を押したら出さない
const pkSoon=(S,t)=>S.packs.map(p=>({p,...pkPlan(S,p.to,t)})).filter(x=>x.at&&x.left<=1&&x.p.ok!==x.at&&x.p.items.length&&pkLeft(x.p)).sort((a,b)=>a.left-b.left);
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  if(!jwOn())return;
  Object.assign(P,{bag:'<path d="M5 8.5h14l1 12H4ZM8.5 11V7a3.5 3.5 0 0 1 7 0v4"/>',inn:'<path d="M3 19V6M3 15.5h18V19M21 15.5V12a3 3 0 0 0-3-3h-7v6.5"/><circle cx="7" cy="11.500" r="1.8"/>'});
  const by=id=>S.packs.find(p=>p.id===id),now=()=>dayKey(),MAX=30,when=x=>x.left?x.left===1?'明日':`あと${x.left}日`:'今日';let cur='';
  const has=p=>p.items.length-pkLeft(p);
  function sheet(keep){cur='';const t=now();open(top_('持ち物チェック')+guide(pkSoon(S,t).length?'もうすぐだね。持ち物、いっしょに見よう！':S.packs.length?'どこに行く？リストをえらんでね':'お出かけの持ち物、いっしょに用意しよう','nod')
      +(S.packs.length?`<div class="pckl">${S.packs.map(p=>{const x=pkPlan(S,p.to,t);return`<button class="pckr${x?.left<=1?' sn':''}" data-a="pckone:${p.id}">${ic(p.ic)}<span><strong>${esc(p.name)}</strong>${x?.at?`<small>${when(x)}・${esc(x.name)}</small>`:x?.past?'<small>おかえり！</small>':''}</span><em><b>${has(p)}</b>/${p.items.length}</em></button>`}).join('')}</div>`:'')
      +(S.packs.length<MAX?S.packs.length?`<button class="btn wide" data-a="pcknew">${ic('plus')}リストをつくる</button>`:temp():'')+'<p class="sub">チェックは、あとでまとめてはずせます。同じリストを、何回でも使えます。</p>',{keep})}
  const temp=()=>`<h2>どのリストから始める？</h2><div class="pckt">${PK_T.map((x,i)=>`<button data-a="pckmk:${i}">${ic(x[0])}<b>${x[1]}</b><small>${x[2].length}こ</small></button>`).join('')}<button data-a="pckmk:">${ic('pen')}<b>自分でつくる</b><small>からっぽから</small></button></div><p class="sub">中身は、あとから好きに変えられます。</p>`;
  function one(id,keep){const p=by(id);if(!p)return sheet();cur=id;const x=pkPlan(S,p.to,now()),n=has(p),N=p.items.length;
    open(top_(esc(p.name))+(x?.past?`<div class="pcka"><p>${esc(x.name)}、おかえり！<br>つぎのために、チェックをはずしておく？</p><button class="btn pri wide" data-a="pckback:${id}">はずして、つぎにそなえる</button></div>`:'')
      +`<button class="pckw" data-a="pcklink:${id}">${ic('cal')}<span>${x?.at?`<small>${dJ(x.at)}・${when(x)}</small><strong>${esc(x.name)}</strong>`:'<strong>いつ持っていく？</strong><small>予定をえらぶと、前の日に声をかけます</small>'}</span>${ic('next')}</button>`
      +(N?`<div class="pckb"><p aria-live="polite"><b>${n}</b> / ${N}こ 用意できたよ</p><i><s style="width:${n/N*100}%"></s></i></div><div class="pcki">${p.items.map(i=>`<button data-a="pcktg:${id}:${i.id}" aria-pressed="${i.on}"><i>${i.on?ic('tick'):''}</i><span>${esc(i.t)}</span></button>`).join('')}</div>`:'<p class="empty">まだ、なにも入っていないよ。下から足してね。</p>')
      +`<form data-f="pckadd" data-id="${id}" class="pckf"><label class="field"><input name="t" maxlength="30" required autocomplete="off" aria-label="足す持ち物" placeholder="例：酔い止め"></label><button class="btn">${ic('plus')}足す</button></form>`
      +(x?.at&&x.left<=1&&n<N?p.ok===x.at?'<p class="sub" style="text-align:center">準備OKにしてあるよ。いってらっしゃい！</p>':`<button class="btn pri wide" data-a="pckok:${id}">これで準備OK</button>`:'')
      +(n?`<button class="btn wide" data-a="pckoff:${id}">チェックをぜんぶはずす</button>`:'')+`<div class="two"><button class="btn" data-a="pcked:${id}">${ic('pen')}なおす</button><button class="btn bad" data-a="ask:pack:${id}">消す</button></div><button class="btn wide" data-a="packs">リストの一覧へ</button>`,{keep})}
  const back=()=>cur&&by(cur)?one(cur,1):sheet(1);
  // 前の日と、当日の声かけ
  window.pkHome=()=>{const L=pkSoon(S,now());if(!L.length)return'';const x=L[0],d=x.left?'明日':'今日',me=window.useLife?.();return`<button class="note" data-a="${L.length>1?'packs':'pckone:'+x.p.id}">${ic('bag')}<div>${me?`<small>${d}は「${esc(x.name)}」</small>`:''}<strong>${me?'':d+'の'}持ち物、<span class="nb">見とく？</span></strong></div>${ic('next')}</button>`};
  window.pkDay=d=>S.packs.filter(p=>{const x=pkPlan(S,p.to,d<now()?now():d);return x?.at===d}).map(p=>`<button class="note" data-a="pckone:${p.id}">${ic('bag')}<div><small>持ち物リスト</small><strong>${esc(p.name)}</strong></div>${ic('next')}</button>`).join('');
  const G=TOOLS.find(g=>g[1].some(t=>t[0]==='habits')),tool=['packs','bag','持ち物',()=>pkSoon(S,now()).length];G?G[1].push(tool):TOOLS.push(['毎日のこと',[tool]]);NAMES.pack=['packs','持ち物リスト',()=>sheet()];
  Object.assign(A,{packs(){sheet()},pckone(id){one(id)},pcknew(){open(top_('リストをつくる')+temp())},
    pckmk(i){if(S.packs.length>=MAX)return;const x=PK_T[i],p={id:uid(),name:x?x[1]:'わたしのリスト',ic:x?x[0]:'bag',items:(x?x[2]:[]).map(t=>({id:uid(),t,on:false})),to:'',ok:''};S.packs.push(p);save();render(1);x?one(p.id):edit(p.id)},
    pcktg(id,k){const p=by(id),i=p?.items.find(x=>x.id===k);if(!i)return;i.on=!i.on;const r=i.on?gain({key:'pack:'+now(),coins:JW.pack}):null,all=i.on&&!pkLeft(p);save();render(1);one(id,1);$(`[data-a="pcktg:${id}:${k}"]`)?.focus({preventScroll:true});
      if(r?.coins)reward(r,all?'準備ばっちり！いってらっしゃい':'用意、いい調子だね！');else if(all)toast('準備ばっちり！','気をつけて、いってらっしゃい','spin')},
    pckoff(id){const p=by(id);if(!p)return;const was=p.items.filter(i=>i.on).length;p.items.forEach(i=>i.on=false);p.ok='';save();render(1);one(id);toast('チェックをはずしたよ',was?'また、つぎのお出かけで使えるね':'','nod')},
    pckback(id){const p=by(id);if(!p)return;p.to='';A.pckoff(id)},
    pckok(id){const p=by(id),x=p&&pkPlan(S,p.to,now());if(!x?.at)return;p.ok=x.at;save();render(1);one(id);toast('準備OK！','気をつけて、いってらっしゃい','spin')},
    pcklink(id){const p=by(id),L=pkPlans(S,now()).slice(0,40);if(!p)return;const r=(v,a,b)=>`<button class="pckr" data-a="pckto:${id}:${v}" aria-pressed="${p.to===v||!v&&!pkPlan(S,p.to,now())?.at}">${ic(v[0]==='l'?'ticket':v?'cal':'x')}<span><strong>${a}</strong>${b?`<small>${b}</small>`:''}</span></button>`;
      open(top_('いつ持っていく？')+`<p>予定をえらぶと、前の日と当日に、ホームで声をかけます。</p><div class="pckl">${L.map(x=>r(x.to,esc(x.name),`${dJ(x.at)}・${when(x)}`)).join('')}${r('','予定をえらばない','')}</div>${L.length?'':'<p class="sub">えらべる予定が、まだありません。カレンダーに予定を入れるか、推し活ノートにライブを入れると、ここに出ます。</p>'}<button class="btn wide" data-a="addrem">${ic('plus')}予定をいれる</button><button class="btn wide" data-a="pckone:${id}">もどる</button>`)},
    pckto(id,k,v){const p=by(id);if(!p)return;p.to=k&&typeof v==='string'?k+':'+v:'';p.ok='';save();render(1);one(id);if(p.to)toast('覚えたよ！','前の日に、声をかけるね','nod')},
    pcked(id){edit(id)}});
  function edit(id){const p=by(id);if(!p)return;open(top_('リストをなおす')+`<form data-f="pack" data-id="${id}" style="display:grid;gap:14px">${F('リストの名前','title',p.name,'maxlength="20" required autocomplete="off"')}<b>アイコン</b><div class="habi">${PK_IC.map(i=>`<label><input type="radio" name="ic" value="${i}" aria-label="${i}" ${p.ic===i?'checked':''}>${ic(i)}</label>`).join('')}</div><label class="field">持ち物（1行に1つ）<textarea name="items" rows="10" placeholder="スマホ&#10;お財布&#10;ハンカチ">${esc(p.items.map(i=>i.t).join('\n'))}</textarea></label><p class="sub">60こまで入ります。行を入れかえると、ならび順も変わります。</p><button class="btn pri wide">ほぞんする</button></form>`)}
  document.addEventListener('submit',e=>{const f=e.target,p=by(f.dataset.id);if(!p)return;
    if(f.dataset.f==='pckadd'){const t=f.t.value.trim().slice(0,30);if(!t)return;if(p.items.length>=60)return toast('60こまで入るよ','使わないものを消すと、足せるよ','tilt');p.items.push({id:uid(),t,on:false});p.ok='';save();render(1);one(p.id,1);$('.pckf input')?.focus({preventScroll:true})}
    if(f.dataset.f==='pack'){const name=f.title.value.trim();if(!name)return;const old=[...p.items];p.name=name.slice(0,20);p.ic=f.ic.value||'bag';p.items=pkLines(f.items.value).map(t=>{const i=old.findIndex(x=>x.t===t);return i<0?{id:uid(),t,on:false}:old.splice(i,1)[0]});save();render(1);one(p.id);toast('ほぞんしたよ','','nod')}});
  if(S.ready)render(1)
})();
if(typeof module!=='undefined')module.exports={pkPlan,pkPlans,pkSoon};
