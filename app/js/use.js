// 使い方の切りかえ（ライバー／くらし／のんびり）。記録は1つのままで、ホームとツールに出す物と、ことばを変える。jewel.js の合図（JEWEL_TEST）の間は、ためす端末だけに出す
// [番号, アイコン, 名前, 説明]
const USE=[['live','mic','ライバー','配信する人に。配信の準備から、ふりかえりまで'],['life','cal','くらし','予定や日記、作業の時間を、相棒といっしょに'],['easy','heart','のんびり','相棒と遊んで、お部屋をかざって、ゆっくりと']];
// 配信をしない人には合わない、相棒のせりふ。のこりのせりふは、そのまま使う
const USE_NG=/配信|夜の部|準備、すすめ|のど、うるおして|「こんばんは」だけ|ネタになる|武器|いい声も|歌う日|澄んだ声|どんな声を|夜会|上映|大舞台/;
const USE_ADD={genki:{evening:['今日もおつかれさま！どんな一日だった？','夜だー！あったかいもの、のんじゃお！']}};
const useLines=(l,p)=>Object.fromEntries(Object.entries(l).map(([k,a])=>{const o=[...a.filter(t=>!USE_NG.test(t)),...(USE_ADD[p]?.[k]||[])];return[k,o.length?o:a]}));
// このあとの予定。リマインドと配信予定を、近い順にならべる
const usePlans=(s,now=new Date())=>[...s.reminders.map(x=>({...x,go:'dues'})),...s.streams.map(x=>({...x,go:'streams'}))].filter(x=>!x.done&&new Date(x.at)>now).sort((a,b)=>a.at.localeCompare(b.at));
// ツールに出す道具。ここにない物は「ほかの道具」に入る
const USE_TOOLS={life:[['毎日のこと',['cal','dues','reflect','habits','focus','timers','subs','packs','news']],['たのしむ',['oshi','bgm','studio','wheels','cnts','topics']]],easy:[['毎日のこと',['cal','dues','reflect','timers']],['たのしむ',['oshi','bgm','studio']]]};
function useSplit(T,u){const all=T.flatMap(g=>g[1]),pick_=USE_TOOLS[u].map(([h,L])=>[h,L.map(k=>all.find(t=>t[0]===k)).filter(Boolean)]),on=new Set(USE_TOOLS[u].flatMap(g=>g[1]));return{main:pick_,rest:T.map(([h,L])=>[h,L.filter(t=>!on.has(t[0]))]).filter(g=>g[1].length)}}
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  if(!jwOn())return;
  const life=window.useLife=()=>S.use!=='live';let more=false;
  const memo={};window.useL=()=>life()?memo[pers()]??=useLines(LINES[pers()],pers()):null;
  window.useName=t=>life()&&t[0]==='reflect'?'日記':t[2];
  window.usePins=()=>life()?USE_TOOLS[S.use].flatMap(g=>g[1]).slice(0,6):null;
  // ---- ホーム
  const note=(a,i,s,t,d='')=>`<button class="note" data-a="${a}">${ic(i)}<div>${s?`<small>${s}</small>`:''}<strong>${esc(t)}</strong>${d?`<small>${d}</small>`:''}</div>${ic('next')}</button>`;
  const todo=()=>{const k=dayKey(),L=[['pet','jwhome','heart',`${nm()}をなでてみよう`],['cook','kitchen','pot','キッチンで、なにか作ってみよう'],['koro','koro','koro','ころころおやつで遊ぼう']],n=+k.slice(8)%3;
    return[...L.slice(n),...L.slice(0,n)].find(x=>!S.ledger[x[0]+':'+k])||['','room','sofa','お部屋を模様がえしよう']};
  window.useHome=()=>{if(!life())return null;const d=dueList(),p=usePlans(S)[0],t=S.use==='easy'&&todo(),b=(a,i,n,x='')=>`<button class="btn${x}" data-a="${a}">${ic(i)}${n}</button>`;
    return{card:(d.length?note('dues','bell','時間になったよ',d[0].name,d.length>1?`ほかに${d.length-1}件`:''):t?note(t[1],t[2],'今日の遊び',t[3]):p?note(p.go,'cal',`つぎの予定まで あと${left(p.at)}`,p.title,fmt(p.at)):`<button class="note" data-a="addrem">${ic('cal')}<div><strong>予定をいれてみよう</strong><small>時間になったら<span class="nb">${esc(nm())}が</span>声をかけるよ</small></div>${ic('plus')}</button>`)+(S.use==='life'&&window.hbHome?.()||''),
      two:(S.use==='life'?b('focus','clock','作業タイマー',' pri'):b('go:play','game','遊ぶ',' pri'))+b('reflect','pen','日記')}};
  // ---- ツール。ほかの道具は、ボタンを押すとひらく
  window.useTools=(T,tile,all)=>{if(!life())return null;const{main,rest}=useSplit(T,S.use),H=g=>g.map(([h,L])=>`<h2>${h}</h2><div class="tiles">${L.map(tile).join('')}</div>`).join('');
    return H(main)+(all?H(rest):`<button class="btn wide" data-a="usemore" aria-expanded="${more}">${more?'ほかの道具をしまう':'ほかの道具を見る'}</button>${more?H(rest):''}`)};
  // ---- 設定と、はじめての画面
  const pickr=(u,x)=>USE.map(([k,i,n,d])=>x(k,`${ic(i)}<span><strong>${n}</strong><small>${phr(d)}</small></span>`,u===k)).join('');
  window.useCard=()=>`<div class="card"><h2>使い方</h2><div class="usl">${pickr(S.use,(k,h,on)=>`<button data-a="use:${k}" aria-pressed="${on}">${h}</button>`)}</div><p class="sub">ホームとツールに出るものと、相棒のことばが変わります。記録はそのまま残るので、いつでも変えられます。</p></div>`;
  window.useOb=()=>`<b>どんなふうに使う？</b><div class="usl">${pickr(S.use,(k,h,on)=>`<label><input type="radio" name="use" value="${k}" ${on?'checked':''}>${h}</label>`)}</div><p class="sub">あとから、設定で変えられます。</p>`;
  const names=()=>{NAMES.reflection[1]=life()?'日記':'ふりかえり'};
  // はじめての人が、くらし・のんびりをえらんだ時は、相棒が話すニュースから、VTuberの話題を外しておく（ニュースの画面で、いつでも入れられる）
  window.useStart=u=>{if(!USE.some(x=>x[0]===u))return;S.use=u;const g=S.gen['VTuber・Vライバー'];if(life()&&g)g.h=false;names()};
  Object.assign(A,{use(k){if(S.use===k)return;S.use=k;more=false;say='';names();save();render(1);settings(1);$(`[data-a="use:${k}"]`)?.focus({preventScroll:true});toast(`「${USE.find(x=>x[0]===k)[2]}」にしたよ`,'いままでの記録は、そのまま残っているよ','nod')},
    usemore(){more=!more;render(1);$('[data-a=usemore]')?.focus({preventScroll:true})}});
  names();if(S.ready){if(life()&&!dueList().length)say='';render(1)}else if($('.pickm'))onboard()
})();
if(typeof module!=='undefined')module.exports={useLines,usePlans,useSplit};
