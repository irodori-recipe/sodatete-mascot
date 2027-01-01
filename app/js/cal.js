// カレンダー。配信予定・イベント・リマインド・ランクの計画・禁止期間を1か月で見る。データは持たず、それぞれの記録から組み立てる
let CV={ym:'',sel:''};
const CCOL=['#F59AB8','#7FB8F0','#8FCFA0','#F2B45A','#B79BE0'];
const calDays=ym=>{const a=ym+'-01',lead=(dWd(a)-S.calw+7)%7,s=dAdd(a,-lead),n=new Date(+ym.slice(0,4),+ym.slice(5),0).getDate();return Array.from({length:Math.ceil((lead+n)/7)*7},(_,i)=>dAdd(s,i))};
const calSt=d=>S.streams.filter(s=>{const k=s.at.slice(0,10);return k===d||!s.done&&s.weekly&&k<d&&dGap(k,d)%7===0}).map(s=>({...s,later:s.at.slice(0,10)!==d})).sort((a,b)=>a.at.slice(11).localeCompare(b.at.slice(11)));
const calRe=d=>S.reminders.filter(r=>{const k=r.at.slice(0,10);return!r.done&&(k===d||k<d&&(r.repeat==='daily'||r.repeat==='weekly'&&dGap(k,d)%7===0))});
const calDue=d=>S.groups.filter(g=>g.due===d);
// 期間のある予定。段は、週ごとに上からつめる
function calBars(days){const L=[...S.events.map(e=>({from:e.from,to:e.to,name:e.name,id:e.id,k:'ev'})),...(window.vwBars?.()||[]).map(v=>({...v,k:'vw'}))].filter(b=>b.to>=days[0]&&b.from<=days.at(-1)).sort((a,b)=>a.from.localeCompare(b.from)||b.to.localeCompare(a.to));return L.map((b,i)=>({...b,col:b.k==='vw'?'#C9787A':CCOL[i%CCOL.length]}))}
function calMonth(){const D=calDays(CV.ym),t=dayKey(),B=calBars(D),R=ut(1)&&window.rkMonth?.(D[0],D.at(-1))||{},M=window.mdDays?.(D[0],D.at(-1))||{},out=[];
  for(let w=0;w<D.length;w+=7){const W=D.slice(w,w+7),end=[],b=B.filter(x=>x.to>=W[0]&&x.from<=W[6]).map(x=>{let k=end.findIndex(e=>e<x.from);if(k<0)k=end.length;end[k]=x.to;return{...x,lane:k}}),show=b.filter(x=>x.lane<3),n=show.length?Math.max(...show.map(x=>x.lane))+1:0,h=W.some(d=>R[d]?.ev&&R[d].ev!=='yet')||b.length>show.length?70:W.some(d=>R[d]?.v)?50:44,hm=W.some(d=>M[d])?h===44?60:h+28:h;
    out.push(`<div class="cw" style="grid-template-rows:${hm}px ${'18px '.repeat(n)}4px">${W.map((d,i)=>{const s=calSt(d),r=calRe(d).filter(x=>x.repeat!=='daily'),g=calDue(d),o=R[d],more=b.filter(x=>x.lane>2&&x.from<=d&&x.to>=d).length,lab=[dJ(d),s.length&&`配信${s.length}件`,o?.v&&`ランク${RVN[o.v]}`,(r.length||g.length)&&'お知らせあり',M[d]&&`気分：${mdName(M[d])}`].filter(Boolean).join('、');
      return`<button class="cd ${d.slice(0,7)===CV.ym?'':'out'} ${d===t?'now':''} wd${dWd(d)}" style="grid-column:${i+1}" data-a="calsel:${d}" aria-pressed="${d===CV.sel}" aria-label="${lab}"><span><b>${+d.slice(8)}</b>${s.length?`<i class="${s.every(x=>x.done)?'dn':s.every(x=>x.later)?'lt':''}">${ic('mic')}</i>`:''}${r.length||g.length?`<i class="be">${ic(g.length?'gift':'bell')}</i>`:''}</span>${M[d]?mdFace(M[d],S.comp,1):''}${o?.v?`<em class="cs v${o.v} ${o.sure?'':'pl'}">${o.v==='s'?RVN.s:o.v==='0'?'休み':'+'+o.v}</em>`:''}${o?.ev&&o.ev!=='yet'?`<em class="ce ${o.ev}">${o.ev==='keep'?(o.next||'')+'キープ':'→'+o.next}</em>`:''}${more?`<small>ほか${more}</small>`:''}</button>`}).join('')}${show.map(x=>{const a=Math.max(0,dGap(W[0],x.from)),z=Math.min(6,dGap(W[0],x.to));return`<i class="cb_ ${x.from>=W[0]?'st':''} ${x.to<=W[6]?'en':''}" style="grid-column:${a+1}/${z+2};grid-row:${x.lane+2};--c:${x.col}">${esc(x.name)}</i>`}).join('')}</div>`)}
  return out.join('')}
function calDay(){const d=CV.sel,s=calSt(d),r=calRe(d),g=calDue(d),E=S.events.filter(e=>e.from<=d&&e.to>=d),V=(window.vwBars?.()||[]).filter(v=>v.from<=d&&v.to>=d),o=ut(1)&&window.rkOn?.()&&rkMonth(d,d)[d],n=s.length+r.length+g.length+E.length+V.length;
  return`<h2>${dJ(d)}${d===dayKey()?'・今日':''}</h2>`
  +(o&&!o.old?`<div class="card"><div class="row bgr"><strong>${o.rank}・ここまで合計${o.sc}</strong>${window.rkTag(o.ev==='yet'?null:o)}</div>${rkBtns(d,'c')}</div>`:o?.old?`<div class="card"><p>ランクの記録：${o.rank||''}${o.v?`　${RVN[o.v]}`:''} ${window.rkTag(o)}</p></div>`:'')
  +s.map(x=>`<button class="note" data-a="${x.done?'reflect':'editstream:'+x.id}">${ic('mic')}<div><small>${x.at.slice(11)}${x.weekly?'・毎週':''}${x.done?'・おわり':''}</small><strong>${esc(x.title)}</strong></div>${ic('next')}</button>`).join('')
  +E.map(e=>{const p=e.days.find(x=>x.d===d)?.t;return`<button class="note" data-a="evopen:${e.id}">${ic('flag')}<div><small>イベント ${D8(e.from)}〜${D8(e.to)}</small><strong>${esc(e.name)}</strong>${p?`<small>${esc(p)}</small>`:''}</div>${ic('next')}</button>`}).join('')
  +V.map(v=>`<button class="note" data-a="vows">${ic('ban')}<div><small>${dJ(v.to)} 23:59まで</small><strong>${esc(v.name)}</strong></div>${ic('next')}</button>`).join('')
  +r.map(x=>`<button class="note" data-a="dues">${ic('bell')}<div><small>${x.at.slice(11)}${{daily:'・毎日',weekly:'・毎週',none:''}[x.repeat]}</small><strong>${esc(x.title)}</strong></div>${ic('next')}</button>`).join('')
  +g.map(x=>`<button class="note" data-a="gifts">${ic('gift')}<div><small>お渡しの予定日</small><strong>${esc(x.name)}</strong></div>${ic('next')}</button>`).join('')
  +(window.mdDay?.(d)||'')+(n?'':'<p class="sub">この日の予定はまだありません。</p>')+`<div class="two">${ut(`<button class="btn sm" data-a="caladd:st">${ic('plus')}配信予定</button><button class="btn sm" data-a="caladd:re">${ic('plus')}リマインド</button>`,`<button class="btn sm pri" data-a="caladd:re">${ic('plus')}予定をいれる</button><button class="btn sm" data-a="dues">予定の一覧</button>`)}</div>`}
function calSheet(keep){const t=dayKey();if(!CV.ym){CV.ym=t.slice(0,7);CV.sel=t}const[y,m]=CV.ym.split('-').map(Number);
  open(tp('カレンダー')+`<div class="calh"><button class="rnd" data-a="calgo:-1" aria-label="前の月">${ic('back')}</button><strong aria-live="polite">${y}年${m}月</strong><button class="rnd" data-a="calgo:1" aria-label="次の月">${ic('next')}</button>${CV.ym===t.slice(0,7)?'':'<button class="btn sm" data-a="calgo:0">今日</button>'}</div>
  <div class="cal"><div class="cwh">${Array.from({length:7},(_,i)=>(i+S.calw)%7).map(i=>`<b class="wd${i}">${WD[i]}</b>`).join('')}</div>${calMonth()}</div><div class="cnts" id="cday">${calDay()}</div>
  <div class="two"${ut('',' hidden')}><button class="btn sm" data-a="streams">配信予定の一覧</button><button class="btn sm" data-a="rank">${window.rkOn?.()?'ランク管理':'ランク管理をはじめる'}</button><button class="btn sm" data-a="events">イベント週</button><button class="btn sm" data-a="vows">禁止・筋トレ</button></div>
  <details><summary>週のはじまり・しるしの見かた</summary>${chips('calw',[['0','日曜から'],['1','月曜から'],['2','火曜から']],String(S.calw))}<div class="cleg"><span><i class="cg">${ic('mic')}</i>配信</span><span><i class="cg">${ic('bell')}</i>リマインド</span><span><i class="cg">${ic('gift')}</i>お渡し</span><span><em class="cs v2">+2</em>とれた点</span><span><em class="cs v2 pl">+2</em>計画の点</span></div></details>`,{keep,cls:'calw'})}
// ホームの小さなお知らせ。ランクと、つづいている禁止・筋トレ
function homeNow(){const L=[];if(window.rkOn?.()){const n=rkNow(S.rank,dayKey());L.push(`<button data-a="rank"><b>${n.o.rank}</b>${n.keep?`キープまで +${n.keep}`:`アップまで +${n.up}`}<small>${n.left>0?`あと${n.left}日`:rkLast()}</small></button>`)}
  for(const v of window.vwOpen?.()||[])L.push(`<button data-a="vows"><b>${esc(vwName(v))}</b>${vwLine(v)}</button>`);return L.length?`<div class="hnow">${L.join('')}</div>`:''}
Object.assign(A,{
  cal(){CV={ym:'',sel:''};calSheet()},calsel(d){const o=d.slice(0,7)!==CV.ym;CV.sel=d;if(o)CV.ym=d.slice(0,7);calSheet(1);document.querySelector(`[data-a="calsel:${d}"]`)?.focus({preventScroll:true})},
  calgo(n){n=+n;const t=dayKey();if(!n)CV={ym:t.slice(0,7),sel:t};else{const[y,m]=CV.ym.split('-').map(Number),d=new Date(y,m-1+n,1);CV.ym=dayKey(d).slice(0,7);CV.sel=CV.ym===t.slice(0,7)?t:CV.ym+'-01'}calSheet(1)},
  calw(n){S.calw=+n;save();calSheet(1)},
  caladd(k){if(k==='st'){S.draft['st-new']={...(S.draft['st-new']||{}),at:CV.sel+'T21:00'};save();streamForm()}else{S.draft.rem={...(S.draft.rem||{}),at:CV.sel+'T12:00'};save();remForm()}}
});
render(1);
