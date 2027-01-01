// サブスク管理。つぎに払う日と、ひと月の金額。jewel.js の合図（JEWEL_TEST）の間は、ためす端末だけに出す
// 金額は、押すまで見せない。ホームには金額を出さず、配信する人のホームには名前も出さない。多い・少ないの評価はしない
// 種類（SB_K・SB_M）と、記録の形をそろえる sbNorm は、先に読みこむ tooldata.js にある
// 払う日。はじめの日から mo か月ごと。31日払いは、31日がない月なら月の終わりの日
const sbAt=(s,k)=>{const[Y,M,D]=s.at.split('-').map(Number),n=M-1+k*s.mo,y=Y+Math.floor(n/12),m=n%12,d=Math.min(D,new Date(y,m+1,0).getDate());return`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`};
function sbNext(s,t){const a=s.at.split('-').map(Number),b=t.split('-').map(Number);let k=Math.max(0,Math.floor(((b[0]-a[0])*12+b[1]-a[1])/s.mo)-1);while(sbAt(s,k)<t)k++;return sbAt(s,k)}
// from から to までに払う日
function sbDays(s,from,to){if(s.off)return[];const o=[];for(let t=sbNext(s,from);t<=to;){o.push(t);const d=new Date(t+'T12:00');d.setDate(d.getDate()+1);t=sbNext(s,`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`)}return o}
const sbTrial=(s,t)=>!!s.tr&&t<s.at;
const sbList=(S,t)=>S.subs.filter(s=>!s.off).map(s=>{const at=sbNext(s,t);return{s,at,left:Math.round((Date.parse(at)-Date.parse(t))/864e5),trial:sbTrial(s,t)}}).sort((a,b)=>a.at.localeCompare(b.at));
const sbMonthly=S=>Math.round(S.subs.filter(s=>!s.off).reduce((a,s)=>a+(s.yen||0)/s.mo,0));
const sbSum=(S,from,to)=>S.subs.reduce((a,s)=>a+(s.yen||0)*sbDays(s,from,to).length,0);
// 3日前から、続けるかどうかをたずねる。「続ける」を押したら、つぎの回まで聞かない
const sbSoon=(S,t)=>sbList(S,t).filter(x=>x.left<=3&&x.s.ok!==x.at);
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  if(!jwOn())return;
  Object.assign(P,{card:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/>',film:'<rect x="3.500" y="4.500" width="17" height="15" rx="2.500"/><path d="M8 4.500v15M16 4.500v15M3.500 9.500H8M3.500 14.500H8M16 9.500h4.500M16 14.500h4.500"/>'.replace(/(\.\d)00/g,'$1'),phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.500h2"/>'.replace('.500','.5')});
  if(!P.eye)P.eye='<path d="M2.5 12q9.5-13 19 0-9.5 13-19 0Z"/><circle cx="12" cy="12" r="3"/>';
  const yen=n=>n.toLocaleString('ja-JP')+'円',by=id=>S.subs.find(s=>s.id===id),now=()=>dayKey(),cyc=s=>SB_M.find(m=>m[0]===s.mo)[1],kind=s=>SB_K.find(k=>k[0]===s.k);let show=false,cur='';
  const mask='<i aria-label="金額は見えないようにしています">・・・</i>',amt=s=>s.yen===''?'':show?yen(s.yen):mask,day_=n=>n?`あと<b>${n}</b>日`:'<b>今日</b>';
  const row=x=>`<button class="sbr${x.left<=3?' sn':''}" data-a="sbone:${x.s.id}">${ic(kind(x.s)[1])}<span><strong>${esc(x.s.name)}</strong><small>${dJ(x.at)}・${x.trial?'<b class="tg">おためし中</b>':cyc(x.s)}${x.s.yen===''?'':`・${amt(x.s)}`}</small></span><em>${day_(x.left)}</em></button>`;
  const ask_=x=>`<div class="sba"><p>${x.trial?`<b>${esc(x.s.name)}</b>の無料おためしが、${x.left?`あと${x.left}日で`:'今日で'}終わるよ。続ける？`:`<b>${esc(x.s.name)}</b>の更新が、${x.left?`あと${x.left}日`:'今日'}だよ。続ける？`}</p><div class="two"><button class="btn" data-a="sbstop:${x.s.id}">やめる</button><button class="btn" data-a="sbkeep:${x.s.id}">続ける</button></div></div>`;
  const eye=`data-a="sbshow"`;
  function sheet(keep){cur='';const t=now(),L=sbList(S,t),O=S.subs.filter(s=>s.off),N=sbSoon(S,t),end=dayKey(new Date(+t.slice(0,4),+t.slice(5,7),0)),inM=L.flatMap(x=>sbDays(x.s,t,end)).length,tr=L.some(x=>x.trial);
    open(top_('サブスク')+guide(N.length?'もうすぐ払う日のものがあるよ。見ておこう！':S.subs.length?'払う日は、いっしょに覚えておくね':'毎月払っているもの、ここにまとめておこう','nod')
      +(N.length?N.map(ask_).join(''):'')
      +(L.length?`<div class="sbm"><div class="row bgr"><span><small>今月は、あと</small>${show?`<b>${yen(sbSum(S,t,end))}</b>`:'<b class="hid">・・・・</b>'}<small>${inM?`払う日は、${inM}回`:'払う日は、もうないよ'}</small></span><button class="btn sm" ${eye} aria-pressed="${show}">${ic('eye')}${show?'かくす':'金額を見る'}</button></div><p>ひと月あたり、だいたい <b>${show?yen(sbMonthly(S)):'・・・'}</b></p>${tr?'<p class="sub">おためし中のものも、有料になった時の金額で入れています。</p>':''}</div><h2>つぎに払う順</h2><div class="sbl">${L.map(row).join('')}</div>`:'')
      +(S.subs.length<100?`<button class="btn ${S.subs.length?'':'pri '}wide" data-a="sbnew">${ic('plus')}サブスクを入れる</button>`:'')
      +(O.length?`<h2>おやすみ中</h2><div class="sbl">${O.map(s=>`<button class="sbr old" data-a="sbone:${s.id}">${ic(kind(s)[1])}<span><strong>${esc(s.name)}</strong><small>また始める時は、ここから</small></span>${ic('next')}</button>`).join('')}</div>`:'')
      +'<p class="sub">ここに入れても、お店やサービスには何も届きません。払う日と金額を、覚えておくためのメモです。</p>',{keep,cls:'sbsh'})}
  function one(id,keep){const s=by(id);if(!s)return sheet();cur=id;const t=now(),x=s.off?null:sbList(S,t).find(q=>q.s===s),N=x&&x.left<=3&&s.ok!==x.at;
    open(top_(esc(s.name))+(N?ask_(x):'')+`<div class="sbc">${ic(kind(s)[1])}${s.off?'<p><b>おやすみ中</b></p>':`<p>${x.trial?'はじめて払う日':'つぎに払う日'}<br><b>${dJ(x.at)}</b>　${x.left?`あと${x.left}日`:'今日'}</p>`}<p>${cyc(s)}${s.yen===''?'':`・${show?`<b>${yen(s.yen)}</b>`:mask}`}</p>${x?.trial?'<p><b class="tg">おためし中</b></p>':''}${s.yen===''?'':`<button class="btn sm" ${eye} aria-pressed="${show}">${ic('eye')}${show?'かくす':'金額を見る'}</button>`}</div>${s.memo?`<div class="card"><h2>メモ</h2><p class="sbme">${esc(s.memo)}</p></div>`:''}
      <div class="two"><button class="btn" data-a="sbed:${id}">${ic('pen')}なおす</button>${s.off?`<button class="btn pri" data-a="sbed:${id}:1">また始める</button>`:`<button class="btn" data-a="sbstop:${id}">おやすみ</button>`}</div><button class="btn bad wide" data-a="ask:subs:${id}">消す</button><button class="btn wide" data-a="subs">サブスクの一覧へ</button>`,{keep})}
  function form(id,re){const s=by(id);open(top_(re?'また始める':s?'サブスクをなおす':'サブスクを入れる')+`<form data-f="subs" data-id="${s?.id||''}" data-re="${re?1:''}" style="display:grid;gap:14px"><b>なんのサブスク？</b><div class="sbk">${SB_K.map(([k,i,n])=>`<label><input type="radio" name="k" value="${k}" ${(s?.k||'movie')===k?'checked':''}>${ic(i)}<span>${n}</span></label>`).join('')}</div>${F('名前','title',s?.name||'','maxlength="24" required autocomplete="off" placeholder="例：推しのファンクラブ"')}
    <div class="two">${F('金額（円）','yen',s?.yen??'','inputmode="numeric" maxlength="9" autocomplete="off" placeholder="空でOK"')}${F('つぎに払う日','at',s&&!re?s.off?'':sbNext(s,now()):'','type="date" required min="2000-01-01" max="2199-12-31"')}</div><b>どのくらいごと？</b><div class="opt">${SB_M.map(([m,n])=>`<label><input type="radio" name="mo" value="${m}" ${(s?.mo||1)===m?'checked':''}>${n}</label>`).join('')}</div>
    <label class="sbt"><input type="checkbox" name="tr" ${s&&!re&&sbTrial(s,now())?'checked':''}><span>いまは無料おためし中<small>上の日付は、はじめてお金がかかる日にしてね</small></span></label><label class="field">メモ（なくてもOK）<textarea name="memo" maxlength="300" rows="2" placeholder="例：やめる時は、アプリの設定から">${esc(s?.memo||'')}</textarea></label><p class="sub">パスワードやカードの番号は、書かないでね。</p><button class="btn pri wide">${re?'また始める':s?'なおす':'入れておく'}</button></form>`)}
  // 配信する人のホームは画面に映ることがあるので、名前は出さない
  window.sbHome=()=>{const L=sbSoon(S,now());if(!L.length)return'';const x=L[0],nm_=window.useLife?.();return`<button class="note" data-a="${L.length>1||!nm_?'subs':'sbone:'+x.s.id}">${ic('card')}<div><small>${x.trial?'無料おためしが':'サブスクの更新が'}、${x.left?`あと${x.left}日`:'今日'}${L.length>1?`（ほかに${L.length-1}件）`:''}</small><strong>${nm_?`${esc(x.s.name)}、<span class="sbw">続ける？</span>`:'続けるか、見ておこう'}</strong></div>${ic('next')}</button>`};
  // カレンダー。今日より前は出さない（金額や日付を直した時に、前の分が変わって見えるため）
  window.sbOn=d=>d<now()?[]:S.subs.filter(s=>!s.off&&sbNext(s,d)===d);
  window.sbDay=d=>window.sbOn(d).map(s=>`<button class="note" data-a="sbone:${s.id}">${ic('card')}<div><small>サブスク・${sbTrial(s,now())&&s.at===d?'おためしが終わって、はじめて払う日':'払う日'}</small><strong>${esc(s.name)}</strong></div>${ic('next')}</button>`).join('');
  const G=TOOLS.find(g=>g[1].some(t=>t[0]==='habits')),tool=['subs','card','サブスク',()=>sbSoon(S,now()).length];G?G[1].push(tool):TOOLS.push(['毎日のこと',[tool]]);NAMES.subs=['subs','サブスクの記録',()=>sheet()];
  Object.assign(A,{subs(){show=false;sheet()},sbone(id){if(!$('.sheet'))show=false;one(id)},sbnew(){form()},sbed(id,re){form(id,re==='1')},sbshow(){show=!show;cur?one(cur,1):sheet(1);$('[data-a=sbshow]')?.focus({preventScroll:true})},
    sbkeep(id){const s=by(id);if(!s)return;s.ok=sbNext(s,now());save();render(1);cur?one(cur,1):sheet(1);toast('うん、続けよう！','つぎの更新の前に、また声をかけるね','nod')},
    sbstop(id){const s=by(id);if(!s)return;open(top_('おやすみにする')+`<div class="card"><p><b>${esc(s.name)}</b>を、おやすみ中にします。払う日のお知らせと、金額の合計から外れます。</p><p class="warn">ここでおやすみにしても、<b>サービスの解約はされません</b>。まだの時は、先にサービスのほうで手続きしてね。</p>${s.memo?`<p class="sub">メモ：${esc(s.memo)}</p>`:''}</div><button class="btn pri wide" data-a="sboff:${id}">手続きしたよ。おやすみにする</button><button class="btn wide" data-a="sbone:${id}">まだ、このままにする</button>`)},
    sboff(id){const s=by(id);if(!s)return;s.off=true;s.tr=false;s.ok='';save();render(1);sheet();toast('おやすみにしたよ','また始めたくなったら、いつでも戻せるよ','nod')}});
  document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.f!=='subs')return;const name=f.title.value.trim();if(!name)return;const n=f.yen.value.normalize('NFKC').replace(/[,円\s¥]/g,'');if(n&&!/^\d{1,9}$/.test(n))return toast('金額は、数字で入れてね','わからなければ、空のままで大丈夫','tilt');
    const at=f.at.value,s=by(f.dataset.id),mo=+f.mo.value,o={name:name.slice(0,24),k:f.k.value,yen:n===''?'':+n,mo,tr:f.tr.checked&&at>now(),memo:f.memo.value.trim(),off:!!s?.off&&!f.dataset.re};
    // 払う日を変えていなければ、はじめの日を残す（31日払いが、短い月のあとでずれないように）
    if(!s||s.off||s.mo!==mo||sbNext(s,now())!==at||s.tr!==o.tr){o.at=at;o.ok=''}
    if(s)Object.assign(s,o);else S.subs.push({id:uid(),...o});save();render(1);s?one(s.id):sheet();toast(f.dataset.re?'おかえり！':s?'なおしたよ':'覚えたよ！',s&&!f.dataset.re?'':'払う日の3日前に、声をかけるね','nod')});
  if(S.ready)render(1)
})();
if(typeof module!=='undefined')module.exports={sbAt,sbNext,sbDays,sbList};
