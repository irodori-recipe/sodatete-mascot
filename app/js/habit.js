// 習慣チェック。できた日に、相棒のお顔のスタンプを押す。連続の日数や、できなかった日は数えない。増えていく数だけを見せる
// jewel.js の合図（JEWEL_TEST）の間は、ためす端末だけに出す
const hbOn=(h,day)=>!h.days.length||h.days.includes(new Date(day+'T12:00').getDay());
const hbCount=(h,ym)=>h.log.filter(d=>d.startsWith(ym)).length;
const hbDays=h=>h.days.length?[1,2,3,4,5,6,0].filter(d=>h.days.includes(d)).map(d=>WD[d]).join('・'):'毎日';
// スタンプを押す・はがす。押した日を返す。先の日には押せない
function hbStamp(h,day,today=dayKey()){if(day>today)return null;const on=!h.log.includes(day);h.log=on?[...h.log,day].sort():h.log.filter(d=>d!==day);return on}
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  if(!jwOn())return;
  Object.assign(P,{stamp:'<path d="M9.5 12.5C10 9 8 8.5 8 6.5a4 4 0 0 1 8 0c0 2-2 2.5-1.5 6M5 12.5h14v4.5H5ZM5 20.5h14"/>',pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 0 0-7-7l-10 10a4.95 4.95 0 0 0 7 7ZM8.5 8.5l7 7"/>',drop:'<path d="M12 3q6.5 7.5 6.5 11.5a6.5 6.5 0 0 1-13 0Q5.5 10.5 12 3Z"/>',stretch:'<circle cx="12" cy="5" r="2.2"/><path d="M4 7.5 12 10l8-2.5M12 10v5M12 15l-4 6M12 15l4 6"/>',tooth:'<path d="M12 6Q8 3 5.5 5.5C3 8.5 6 11 6.5 15q.5 5.5 2.5 5.5 1.5 0 1.7-4 .3-2 1.3-2t1.3 2q.2 4 1.7 4 2 0 2.5-5.5C18 11 21 8.5 18.5 5.5 16 3 12 6 12 6Z"/>',walk:'<circle cx="13" cy="4.5" r="2"/><path d="m12.5 9-2 5.5 3.5 2.5.5 4.5M10.5 14.5 7 21M12.5 9 8.5 11l-1 3M12.5 9l3 3 3 .5"/>',broom:'<path d="M12 3v8M7.5 11h9l2 9.5h-13ZM9.5 20.5l.5-4M14.5 20.5l-.5-4"/>'});
  const by=id=>S.habits.find(h=>h.id===id),MAX=20;let HV={ym:'',id:''};
  const face=()=>mdFace(5),near=()=>mdFace(5,S.comp,1),btn=(h,d,c)=>{const on=h.log.includes(d);return`<button class="${c}" data-a="hbt:${h.id}:${d}" aria-pressed="${on}" aria-label="${esc(h.name)}、${d===dayKey()?'今日':dJ(d)}のスタンプ">${on?face():ic('stamp')}</button>`};
  const row=h=>`<div class="hab"><button class="habn" data-a="hbo:${h.id}">${ic(h.ic)}<span><strong>${esc(h.name)}</strong><small>${hbDays(h)}・今月 ${hbCount(h,dayKey().slice(0,7))}回</small></span>${ic('next')}</button>${btn(h,dayKey(),'habs')}</div>`;
  const form=h=>`<form data-f="habit" data-id="${h?.id||''}" style="display:grid;gap:14px">${h?'':`<div class="chips wrap">${[['pill','薬をのむ'],['drop','お水をのむ'],['stretch','ストレッチ'],['tooth','歯みがき'],['walk','散歩'],['broom','片づけ'],['moon','早めに寝る'],['book','読書'],...(S.use==='live'?[['mic','ボイトレ']]:[])].map(([i,n])=>`<button type="button" data-a="hbq:${i}:${n}">${n}</button>`).join('')}</div>`}${F('どんな習慣？','title',h?.name||'','maxlength="20" placeholder="例：ストレッチ" required')}<b>アイコン</b><div class="habi">${HB_IC.map(i=>`<label><input type="radio" name="ic" value="${i}" aria-label="${i}" ${(h?.ic||'star')===i?'checked':''}>${ic(i)}</label>`).join('')}</div><b>いつ？</b><div class="habw">${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" name="d" value="${d}" ${h?.days.includes(d)?'checked':''}>${WD[d]}</label>`).join('')}</div><p class="sub">曜日をえらばなければ、毎日になります。</p><button class="btn pri wide">${h?'なおす':'この習慣をはじめる'}</button></form>`;
  function sheet(keep){const t=dayKey(),T=S.habits.filter(h=>hbOn(h,t)),O=S.habits.filter(h=>!hbOn(h,t));HV.id='';
    open(top_('習慣')+guide(S.habits.length?'できたら、スタンプを押してね。ひとつでも、えらい！':'毎日のちょっとしたことを、いっしょに続けてみよう','nod')
      +(T.length?`<h2>今日の習慣</h2><div class="habl">${T.map(row).join('')}</div>`:'')+(O.length?`<h2>ほかの曜日の習慣</h2><div class="habl">${O.map(row).join('')}</div>`:'')
      +(S.habits.length<MAX?`<button class="btn ${S.habits.length?'':'pri '}wide" data-a="hbnew">${ic('plus')}習慣をふやす</button>`:'')+'<p class="sub">押せない日があっても大丈夫。いままでのスタンプは、なくなりません。</p>',{keep,cls:'habsh'})}
  function one(id,keep){const h=by(id);if(!h)return sheet();const t=dayKey();HV={id,ym:HV.id===id&&HV.ym||t.slice(0,7)};const[y,m]=HV.ym.split('-').map(Number);
    open(top_(esc(h.name))+`<div class="habc"><div><small>${m}月</small><b>${hbCount(h,HV.ym)}</b>回</div><div><small>これまで</small><b>${h.log.length}</b>回</div></div>
      <div class="calh"><button class="rnd" data-a="hbm:-1" aria-label="前の月">${ic('back')}</button><strong aria-live="polite">${y}年${m}月</strong><button class="rnd" data-a="hbm:1" aria-label="次の月" ${HV.ym>=t.slice(0,7)?'disabled':''}>${ic('next')}</button></div>
      <div class="habg">${Array.from({length:7},(_,i)=>(i+S.calw)%7).map(i=>`<b class="wd${i}">${WD[i]}</b>`).join('')}${calDays(HV.ym).map(d=>d.slice(0,7)!==HV.ym?'<i></i>':`<button data-a="hbt:${id}:${d}" aria-pressed="${h.log.includes(d)}" aria-label="${dJ(d)}のスタンプ" ${d>t?'disabled':''} class="${d===t?'now':''}">${h.log.includes(d)?near():''}<span>${+d.slice(8)}</span></button>`).join('')}</div>
      <p class="sub">押しわすれた日は、日付を押すとスタンプを足せます。</p><div class="two"><button class="btn" data-a="hbed:${id}">${ic('pen')}なおす</button><button class="btn bad" data-a="ask:habit:${id}">消す</button></div><button class="btn wide" data-a="habits">習慣の一覧へ</button>`,{keep})}
  // くらしのホームに出す、今日の習慣
  window.hbHome=()=>{const t=dayKey(),L=S.habits.filter(h=>hbOn(h,t));return L.length?`<div class="habh" role="group" aria-label="今日の習慣">${L.map(h=>{const on=h.log.includes(t);return`<button data-a="hbt:${h.id}:${t}" aria-pressed="${on}">${on?near():ic(h.ic)}${esc(h.name)}</button>`}).join('')}</div>`:''};
  TOOLS.push(['毎日のこと',[['habits','stamp','習慣']]]);NAMES.habit=['habits','習慣',()=>sheet()];
  Object.assign(A,{habits(){sheet()},hbo(id){one(id)},hbnew(){open(top_('習慣をふやす')+form())},hbed(id){open(top_('習慣をなおす')+form(by(id)))},
    hbm(n){const[y,m]=HV.ym.split('-').map(Number),k=dayKey(new Date(y,m-1+ +n,1)).slice(0,7);if(k>dayKey().slice(0,7))return;HV.ym=k;one(HV.id,1)},
    hbq(i,n){const f=$('[data-f=habit]');f.title.value=n;f.querySelector(`[name=ic][value=${i}]`).checked=true},
    hbt(id,d,e){const h=by(id),sc=$('.habh')?.scrollLeft,sh=$('.sheet');if(!h)return;const on=hbStamp(h,d);if(on===null)return;const r=on?gain({key:'habit:'+dayKey(),coins:25}):null;save();render(1);if($('.habh'))$('.habh').scrollLeft=sc||0;if(sh)HV.id?one(HV.id,1):sheet(1);
      document.querySelector(`${sh?'.sheet ':''}[data-a="hbt:${id}:${d}"]`)?.focus({preventScroll:true});if(!on)return;burst(e.clientX||innerWidth/2,e.clientY||innerHeight/2,8);
      const t=dayKey(),T=S.habits.filter(x=>hbOn(x,t));if(r.coins)reward(r,`「${h.name}」できたね！`);else if(d===t&&T.length>1&&T.every(x=>x.log.includes(t)))toast('ぜんぶ押せたね！','今日もおつかれさま','spin')}});
  document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.f!=='habit')return;const name=f.title.value.trim();if(!name)return;const o={name:name.slice(0,20),ic:f.ic.value||'star',days:[...f.querySelectorAll('[name=d]:checked')].map(x=>+x.value).sort()};if(o.days.length===7)o.days=[];const h=by(f.dataset.id);
    if(h)Object.assign(h,o);else if(S.habits.length<MAX)S.habits.push({id:uid(),...o,log:[]});save();render(1);h?one(h.id):sheet();toast(h?'なおしたよ':'いっしょに続けようね',h?'':'できたら、スタンプを押してね','nod')});
})();
if(typeof module!=='undefined')module.exports={hbOn,hbCount,hbStamp};
