// コミュニティランクの計算と画面。決まりごとはIRIAM公式ヘルプの内容：7日間の合計が18以上でアップ（その日のうちに確定）、12〜17でキープ、0〜11でダウン
// ボーダーのポイントは数分ごとに変わるので、ここでは扱わない
Object.assign(P,{rank:'<path d="M4 20V13h5v7M9.500 20V8h5v12M15 20V4h5v16M2.500 20h19"/>',wand:'<path d="m4 20 10-10M12 4v3M18 10h3M17 5l2-2M8 6l1.500 1.500M16 14l1.500 1.500"/>'});
const RV=['0','1','2','4','6','s'],RVN={0:'休み',1:'+1',2:'+2',4:'+4',6:'+6',get s(){return rkP()?'カード':'スキパ'}},RKUP=18,RKEEP=12;
const dAdd=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return dayKey(d)},dGap=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5),dWd=k=>new Date(k+'T12:00').getDay(),dJ=k=>`${+k.slice(5,7)}/${+k.slice(8)}(${WD[dWd(k)]})`;
// 「あと1日でリセット」は、明日が最後の日。スキップパスの日は点を数えず、最後の日が1日のびる
// Palmuのちがい：ランクの段、スキップカードは週2枚、ダウンした次の期間はアップなし（いちばん下のDへ下がったときは対象外）
// ためし中（app_test）は、「このアプリについて」のアプリ名を5回つづけて押した端末にだけ、配信アプリの切りかえを出す。もう5回で、IRIAMにもどして消す（記録は残る）
const APK='sodatete-app-test',apOn=()=>{if(!window.APP_TEST||rkP())return true;try{return localStorage.getItem(APK)==='1'}catch{return false}},
  apChips=k=>chips(k,[['iriam','IRIAM'],['palmu','Palmu']],rkP()?'palmu':'iriam');
const rkP=r=>(r||S.rank).app==='palmu',rkL=r=>rkP(r)?PRANKS:RANKS,skN=()=>rkP()?'スキップカード':'スキップパス',
  // 数字の意味がちがうので、レポートはアプリごとに分けて見せる
  rpS=()=>S.reports.filter(r=>(r.app==='palmu')===rkP()),PMET={pt:'ライブスコア',view:'視聴人数',fol:'フォロワー増加'},metS=()=>rkP()?[...MET.map(([k,n])=>[k,PMET[k]||n]),['like','スーパーライク']]:MET,DM=300,DD=120;
function rkSim(r,to,today){const RANKS_=rkL(r),pal=rkP(r);let lock=pal&&!!r.lock,i=Math.max(0,RANKS_.indexOf(r.rank)),sc=RKUP-r.need,end=dAdd(r.date,r.left),pass=r.pass,from=r.date,open_=0,lack=0;const out={};
  for(let d=r.date,n=0;d<=to&&n<800;d=dAdd(d,1),n++){const x=r.days[d]||{},v=x.a||x.p||'',o={v,from,rank:RANKS_[i],sure:!!x.a,sc0:sc,...(pal?{lock}:{})};
    if(n&&dWd(d)===1&&[1,2,3,4,5,6,7].some(k=>+(out[dAdd(d,-k)]?.v)>0||+(r.days[dAdd(d,-k)]?.a)>0)){if(pass<10)o.got=1;pass=Math.min(10,pass+(pal?2:1))}
    if(!v)d<today?lack++:open_++;if(v==='s'){end=dAdd(end,1);pass--}else sc+=+v||0;
    Object.assign(o,{sc,end,pass,open:open_,lack});
    if(sc>=RKUP&&!lock||d>=end){let lk=false;if(sc>=RKUP&&!lock){o.ev=i<RANKS_.length-1?'up':'keep';i=Math.min(i+1,RANKS_.length-1)}else if(sc>=RKEEP||!i)o.ev='keep';else if(open_||lack)o.ev='yet';else{o.ev='down';i--;lk=pal&&i>0}
      o.next=RANKS_[i];lock=lk;sc=0;open_=0;lack=0;from=dAdd(d,1);end=dAdd(d,7)}
    out[d]=o}return out}
// 今日をふくむ期間のまとめ。last＝区切りの日、stop＝アップしなかったときの最後の日
function rkNow(r,today){const out=rkSim(r,dAdd(today,60),today),o=out[today];let last=today;while(out[last]&&!out[last].ev)last=dAdd(last,1);const e=out[last],now=r.days[today]?.a?o.sc:o.sc0;return{out,o,last,e,now,from:o.from,stop:e.end,total:e.sc,open:e.open,lack:e.lack,keep:Math.max(0,RKEEP-now),up:Math.max(0,RKUP-now),left:dGap(today,o.end)}}
// あと need 点を days 日でとる組み合わせ。無理の少ない順に、とり方のちがう3つまで
function rkMix(need,n){const cost={0:0,1:.4,2:1,4:2.6,6:5},all=[];if(n<1||need>n*6)return[];need=Math.max(0,need);
  for(let a=0;a<=n;a++)for(let b=0;a+b<=n;b++)for(let c=0;a+b+c<=n;c++)for(let d=0;a+b+c+d<=n;d++){const z=n-a-b-c-d,s=a*6+b*4+c*2+d;if(s>=need)all.push({6:a,4:b,2:c,1:d,0:z,s,max:a?6:b?4:c?2:d?1:0,cost:a*cost[6]+b*cost[4]+c+d*cost[1]})}
  const best=(f)=>[...all].sort(f)[0],soft=all.filter(x=>x.max<=4),R=soft.length?soft:all;
  const L=[['こつこつ型','毎日すこしずつ',best((x,y)=>x.max-y.max||x.cost-y.cost||x.s-y.s)],['お休み型','休む日を多めに',[...R].sort((x,y)=>y[0]-x[0]||x.cost-y.cost||x.s-y.s)[0]],['めりはり型','がんばる日をしぼる',[...all.filter(x=>!x[0])].sort((x,y)=>y[1]-x[1]||x.cost-y.cost||x.s-y.s)[0]]],seen=new Set();
  return L.filter(([, ,x])=>{if(!x)return false;const k=RV.map(v=>x[v]).join();if(seen.has(k))return false;seen.add(k);return true}).map(([name,sub,x])=>({name,sub,s:x.s,vals:[6,4,2,1,0].flatMap(v=>Array(x[v]).fill(String(v)))}))}
if(typeof window!=='undefined'&&typeof A!=='undefined'){
  let RKG='';
  // 最後の日は、IRIAMの画面と同じように「あと5時間」と出す
  window.rkLast=()=>{const d=new Date(),m=1440-d.getHours()*60-d.getMinutes();return m>=60?`あと${Math.floor(m/60)}時間`:`あと${m}分`};
  window.rkOn=()=>S.rank.on;
  const say_=(o)=>o.ev==='up'?`${o.rank}→${o.next}`:o.ev==='keep'?`${o.next}キープ`:o.ev==='down'?`${o.rank}→${o.next}`:'区切り';
  window.rkTag=o=>o?.ev?`<em class="rkt ${o.ev}">${say_(o)}</em>`:'';
  // カレンダーの1か月分。いまの起点より前の日は、記録に残した結果を使う
  window.rkMonth=(a,b)=>{if(!S.rank.on)return{};const t=dayKey(),s=b>=S.rank.date?rkSim(S.rank,b,t):{},m={};for(let d=a;d<=b;d=dAdd(d,1)){const x=S.rank.days[d];if(s[d])m[d]=s[d];else if(x&&(x.a||x.r))m[d]={v:x.a||'',rank:x.r,ev:x.ev||'',next:x.nx,sure:true,old:true}}return m};
  window.rkBtns=(d,back)=>{const x=S.rank.days[d]||{},past=d<dayKey(),v=past?x.a:x.p;return`<div class="rkb" role="group" aria-label="${dJ(d)}の${past?'結果':'計画'}">${RV.map(k=>`<button data-a="rkset:${d}:${k}:${back}" aria-pressed="${v===k}" class="${past&&!x.a&&x.p===k?'was':''}">${RVN[k]}</button>`).join('')}</div>`};
  const verdict=n=>{const e=n.e,o=n.open?`まだ決めていない日が${n.open}日`:'';if(e.ev==='up')return[`${dJ(n.last)}に ${e.next} へアップ！`,'いまの計画どおりにいくと、合計'+n.total,'up'];
    if(n.o.lock&&n.total>=RKEEP)return[`${e.rank}をキープできる計画だよ`,`合計${n.total}・次の期間からアップをめざせます${o?'<br>'+o:''}`,'keep'];
    if(n.o.lock)return[`いまの計画で合計${n.total}`,`キープまで +${RKEEP-n.total}${o?'<br>'+o:''}`,'yet'];
    if(e.rank===rkL().at(-1)&&n.total>=RKUP)return[`${e.rank}をキープ`,`合計${n.total}`,'keep'];
    if(n.total>=RKEEP)return[`${e.rank}をキープできる計画だよ`,`合計${n.total}・アップまで +${RKUP-n.total}${o?'<br>'+o:''}`,'keep'];
    return[`いまの計画で合計${n.total}`,`キープまで +${RKEEP-n.total}・アップまで +${RKUP-n.total}${o?'<br>'+o:''}`,'yet']};
  const rkCard=n=>{const v=verdict(n),pc=x=>Math.min(100,x/RKUP*100);return`<div class="card rkc"><div class="rkh"><b>${n.o.rank}</b><div><strong>${n.now}<small> / 18</small></strong><span>${n.left>0?`あと${n.left}日でリセット`:`${rkLast()}でリセット`}</span></div><div class="rkp"><small>${RVN.s}</small><strong>${Math.max(0,n.o.pass)}<small>枚</small></strong></div></div>
   <div class="rkg" role="img" aria-label="合計${n.now}、計画では${n.total}。12でキープ、18でアップ"><i style="width:${pc(n.total)}%"></i><i style="width:${pc(n.now)}%"></i><u style="left:${pc(RKEEP)}%"></u></div><div class="rkl"><span style="left:${pc(RKEEP)}%">12 キープ</span><span>18 アップ</span></div>
   <div class="rkn"><p>キープまで<b>${n.keep?'+'+n.keep:'たっせい'}</b></p><p>${n.o.lock?'アップは<b>次の期間</b>':`アップまで<b>+${n.up}</b>`}</p></div><div class="rkv ${v[2]}"><strong>${v[0]}</strong><small>${v[1]}</small></div></div>`};
  // Palmuの配信ダイヤ：1つの期間で5時間、1日2時間まで。スキップカードの日は数えない。時間を入れていない日は、レポートの配信時間を使う
  const dMin=d=>S.rank.days[d]?.m??(+rpS().find(r=>r.date===d)?.min||0),hm=m=>`${m>=60||!m?Math.floor(m/60)+'時間':''}${m%60?m%60+'分':''}`,dSkip=d=>{const x=S.rank.days[d]||{};return(x.a||x.p)==='s'};
  window.rkDia=n=>{const t=dayKey(),L=[];let s=n.from===S.rank.date?S.rank.dm||0:0;for(let d=n.from;d<=t;d=dAdd(d,1)){const k=dSkip(d),m=dMin(d);L.push({d,m,k});if(!k)s+=Math.min(DD,m)}const now=Math.min(DM,s),rest=DM-now,used=dSkip(t)?DD:Math.min(DD,dMin(t));
    let room=DD-used;for(let d=dAdd(t,1);d<=n.stop;d=dAdd(d,1))if(!dSkip(d))room+=DD;return{L,now,rest,today:Math.min(rest,DD-used),room}};
  const diaCard=n=>{const D=rkDia(n);return`<div class="card rkd"><h2>配信ダイヤの時間</h2><div class="rkh"><div><strong>${hm(D.now)}<small> / 5時間</small></strong><span>${D.rest?`満額まで あと${hm(D.rest)}`:'満額の時間にとどいたよ！'}</span></div></div><div class="rkg" role="img" aria-label="5時間のうち${hm(D.now)}"><i style="width:0"></i><i style="width:${D.now/DM*100}%"></i></div>
   <p>${D.rest?(D.today?`今日は、あと<b>${hm(D.today)}</b>まで数えられます。`:'今日の分は、もういっぱい。')+(D.room<D.rest?`<br>この期間は、最大${hm(D.now+D.room)}までためられます。`:''):'この期間の分は、もうだいじょうぶ。'}</p>
   <div class="rkm">${D.L.map(x=>`<button data-a="rkmin:${x.d}" ${x.k?'disabled':''}><small>${x.d===dayKey()?'今日':dJ(x.d)}</small><b>${x.k?'対象外':x.m?hm(x.m):'―'}</b></button>`).join('')}</div><p class="sub">日を押すと、配信した時間を入れられます。1日に数えられるのは2時間までです。</p></div>`};
  const PHELP=`<details><summary>Palmuのランクのしくみ</summary><p>7日間のデイリーランクポイントの合計で決まります。18以上になった日の24時にアップ、12〜17はキープ、11以下は1つ下のランクになります。どれかが決まると、合計は0から数え直しです。</p><p>配信した日は+1から。その日のライブスコアによって+2・+4・+6になります。配信しない日は+0です。</p><p><b>ランクが下がったあと</b><br>次の期間は、点がたくさんとれてもアップしません。12以上でキープすると、その次の期間からアップをめざせます。C1からDに下がったときは、すぐにめざせます。</p><p><b>スキップカード</b><br>使うと、その日は数えずに、最後の日が1日のびます。前の週に1日以上配信していると、月曜日に2枚もらえます（10枚まで）。今日の分は23時までに使います。使ったあとの取り消しはできません。</p><p><b>配信ダイヤ</b><br>1つの期間に5時間配信すると、満額になります。数えられるのは1日2時間まで。スキップカードを使った日は入りません。</p><p class="sub">Palmuの公式ヘルプを見てまとめた、非公式の計算です。しくみは変わることがあります。いまの数字は、Palmuの画面で確かめてください。</p>${LK('https://intercom.help/light-inc/ja/articles/9053394','公式ヘルプを見る')}</details>`;
  window.rankSheet=keep=>{const r=S.rank;if(!r.on)return rkForm();const t=dayKey(),n=rkNow(r,t),D=[];for(let d=n.from;d<=n.stop;d=dAdd(d,1))D.push(d);const lack=D.filter(d=>d<t&&!r.days[d]?.a),sameP=lack.filter(d=>r.days[d]?.p);
    open(tp('ランク管理')+guide(n.lack>4?'ひさしぶり！いまの画面の数字に合わせよう':n.e.ev==='up'?'わくわくする計画だね！':'お休みの日も、ちゃんと計画のうちだよ','nod')+rkCard(n)+(rkP()?diaCard(n):'')
    +(n.lack>4?`<button class="btn pri wide" data-a="rkform">いまの画面の数字に合わせる</button>`:'')
    +`<h2>1日ごとの計画</h2>${lack.length?`<p class="sub">終わった日は、とれた点を押すと記録になります。</p>${sameP.length?`<button class="btn sm" data-a="rksame">終わった日は、ぜんぶ計画どおりだった</button>`:''}`:'<p class="sub">日ごとに押すと、合計と結果がすぐ変わります。もう一度押すと取り消せます。</p>'}
    <div class="rkw">${D.map(d=>{const o=n.out[d];return`<div class="rkr ${d===t?'now':''} ${d<t?'past':''}"><b>${+d.slice(5,7)}/${+d.slice(8)}<small>${d===t?'今日':WD[dWd(d)]}</small></b>${rkBtns(d,'r')}${o?.ev&&o.ev!=='yet'?`<span>${rkTag(o)}</span>`:''}</div>`}).join('')}</div>
    <button class="btn pri wide" data-a="rkauto">${ic('wand')}組み合わせを相談する</button>${n.o.pass<0||n.e.pass<0?`<p class="sub">${skN()}が、計画の枚数より足りないみたい。枚数を確かめてね。</p>`:''}
    <div class="two"><button class="btn sm" data-a="cal">${ic('cal')}カレンダー</button><button class="btn sm" data-a="rkform">数字を合わせる</button></div>
    ${rkP()?PHELP:`<details><summary>ランクのしくみ</summary><p>7日間のスコアの合計で決まります。18以上になった日にアップ、12〜17はキープ、11以下は1つ下のランクになります。どれかが決まると、合計は0から数え直しです。</p><p>配信した日は+1から。その日の応援ポイントによって+2・+4・+6になります。配信しない日は+0です。</p><p>スキップパスを使うと、その日は数えずに、最後の日が1日のびます。前の週に1日以上配信していると、月曜日に1枚もらえます（10枚まで）。</p><p class="sub">IRIAMの公式ヘルプを見てまとめた、非公式の計算です。しくみは変わることがあります。いまの数字は、IRIAMの画面で確かめてください。</p>${LK('https://support.iriam.com/hc/ja/articles/900004645266','公式ヘルプを見る')}</details>`}
    <button class="btn sm bad" data-a="rkoff">ランク管理をお休みする</button>`,{keep})};
  window.rkForm=()=>{const r=S.rank,t=dayKey(),n=r.on?rkNow(r,t):null,v=n?{rank:n.o.rank,left:Math.max(0,n.left),need:Math.max(1,18-n.o.sc0),pass:Math.max(0,Math.min(10,n.o.pass))}:{rank:rpS().at(-1)?.rank||'D',left:6,need:18,pass:0},N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>[a+i,f(a+i)]);
    open(tp('いまのランク',r.on?'rank':'')+guide(`${rkP()?'Palmu':'IRIAM'}の画面を見ながら入れてね`,'nod')+(r.on?'':apOn()?apChips('rkapp'):'')+(rkP()?'<p>Palmuのマイページで、自分のランクを押すと出る画面の数字を、そのまま入れてください。「いまの合計」は「○ / 18」の数字です。</p>':`<p>IRIAMのマイページで、自分のランクを押すと出る画面の数字を、そのまま入れてください。</p>`)+FORM('t-rk',`${SEL('いまのランク','rank',rkL(),v.rank)}<div class="two">${SEL('リセットまで','left',N(0,17,x=>x?`あと${x}日`:`${rkLast()}（今日まで）`),v.left)}${rkP()?SEL('いまの合計','need',N(0,17,x=>`${x} / 18${x===17?'（17以上も）':''}`).map(([x,l])=>[18-x,l]),v.need):SEL('ランクアップ','need',N(1,18,x=>`あと +${x}`),v.need)}</div><p class="sub" id="rkend"></p>${rkP()?`<label class="chk"><input type="checkbox" name="lock" ${n?.o.lock?'checked':''}>前の期間でランクが下がった（C1からDは入れない）</label>${SEL('昨日までに数えられた配信時間','dm',Array.from({length:21},(_,i)=>[i*15,i?hm(i*15):'0時間']),n?Math.min(DM,Math.round(Math.max(0,(D=>D.L.reduce((s,x)=>s+(x.d<t&&!x.k?Math.min(DD,x.m):0),n.from===r.date?r.dm||0:0))(rkDia(n)))/15)*15):0)}`:''}${SEL(`持っている${skN()}`,'pass',N(0,10,x=>x+'枚'),v.pass)}<button class="btn pri wide">${r.on?'この数字に合わせる':'ランク管理をはじめる'}</button>`)+(r.on?'<p class="sub">これまでの記録と、この先の計画はそのまま残ります。</p>':''));rkEnd()};
  const rkEnd=()=>{const f=$('[data-f=t-rk]');if(f)$('#rkend').textContent=`最後の日は ${dJ(dAdd(dayKey(),+f.left.value))} です。`};
  const free=n=>{const t=dayKey(),L=[];for(let d=t;d<=n.stop;d=dAdd(d,1))if(!S.rank.days[d]?.a&&(!S.rank.days[d]?.p||RKG==='all'&&S.rank.days[d].p!=='s'))L.push(d);return L};
  // 計画を白紙にした場合の、決まっている分だけの合計
  const fixed=(n,L)=>{let s=0;for(let d=n.from;d<=n.stop;d=dAdd(d,1)){const x=S.rank.days[d]||{};if(!L.includes(d))s+=+(x.a||x.p)||0}return s+(n.from===S.rank.date?18-S.rank.need:0)};
  window.rkAuto=(goal='up',keep)=>{const n=rkNow(S.rank,dayKey()),L=free(n);if(n.o.lock)goal='keep';const T=goal==='up'?RKUP:RKEEP,base=fixed(n,L),need=T-base,M=need>0?rkMix(need,L.length):[];
    open(tp('組み合わせを相談','rank')+guide('むりのない形を、いっしょにさがそう','tilt')+(n.o.lock?'<p class="sub">ランクが下がったすぐあとなので、この期間はキープをめざします。</p>':chips('rkgo',[['keep','キープ'],['up','アップ']],goal))+chips('rkall',[['','決めていない日だけ'],['all','ぜんぶ組み直す']],RKG)
    +`<p>${L.length?`${dJ(L[0])}から${L.length>1?`${dJ(L.at(-1))}までの${L.length}日`:'1日'}で、${need>0?`あと<b>+${need}</b>`:'もうとどいています'}</p>`:'決めていない日がないよ。「ぜんぶ組み直す」を選ぶと、はじめから考えられます。</p>'}`
    +(M.length?M.map((m,i)=>{const P_=spread(L,m.vals);return`<div class="card"><div class="row bgr"><strong>${m.name}<small class="sub" style="display:block">${m.sub}・合計${base+m.s}</small></strong><button class="btn sm pri" data-a="rkuse:${goal}:${i}">これにする</button></div><div class="rkm">${L.map(d=>`<span class="v${P_[d]}"><small>${+d.slice(8)}日(${WD[dWd(d)]})</small><b>${RVN[P_[d]]}</b></span>`).join('')}</div></div>`}).join(''):need>0&&L.length?`<div class="card"><strong>この期間だけだと、とどかないみたい</strong><p>${goal==='up'?'キープを選ぶか、':''}${skN()}で日をのばす方法もあるよ。次の期間でゆっくり、も大丈夫。</p></div>`:'')
    +'<p class="sub">点の大きい日は、配信予定のある日と週末に置いています。あとから日ごとに変えられます。</p>',{keep})};
  // 点の大きい日を、配信予定のある日→週末→早い日の順に置く
  const spread=(L,vals)=>{const has=d=>S.streams.some(s=>!s.done&&(s.at.slice(0,10)===d||s.weekly&&s.at.slice(0,10)<=d&&dWd(s.at.slice(0,10))===dWd(d))),k=d=>(has(d)?0:2)+([0,6].includes(dWd(d))?0:1),o=[...L].sort((a,b)=>k(a)-k(b)||a.localeCompare(b));return Object.fromEntries(o.map((d,i)=>[d,vals[i]]))};
  const back_=b=>b==='c'?calSheet(1):rankSheet(1),clean=d=>{const x=S.rank.days[d];if(x&&!Object.values(x).some(v=>v!==''&&v!=null))delete S.rank.days[d]};
  const rkSwap=a=>{if((a==='palmu')===rkP())return;const o=S.rank;S.rank=S.rank2||{...(a==='palmu'?{app:'palmu',lock:false,dm:0}:{}),on:false,date:'',rank:'D',left:6,need:18,pass:0,days:{}};S.rank2=o;save();render(1)};
  if(window.APP_TEST&&typeof document!=='undefined'){let n=0,t=0;document.addEventListener('click',e=>{if(!e.target.closest?.('[data-syt]'))return;const x=Date.now();n=x-t<900?n+1:1;t=x;if(n<5)return;n=0;const on=apOn();if(on&&rkP()){rkSwap('iriam');save();render()}try{if(on)localStorage.removeItem(APK);else localStorage.setItem(APK,'1')}catch{}toast(on?'配信アプリの切りかえを、しまったよ':'「設定」に、配信アプリの切りかえが出たよ')})}
  Object.assign(A,{
    rank(){rankSheet()},rkform(){rkForm()},
    rkset(d,v,b){const x=S.rank.days[d]??={},past=d<dayKey(),k=past?'a':'p',on=x[k]===v;x[k]=on?'':v;clean(d);const r=past&&!on?gain({key:'rank:'+dayKey(),xp:10}):null;save();back_(b);if(r?.xp)reward(r,'記録、えらい！')},
    rksame(){const n=rkNow(S.rank,dayKey());for(let d=n.from;d<dayKey();d=dAdd(d,1)){const x=S.rank.days[d];if(x?.p&&!x.a)x.a=x.p}const r=gain({key:'rank:'+dayKey(),xp:10});save();rankSheet(1);reward(r,'計画どおり、すごい！')},
    rkauto(){RKG='';const n=rkNow(S.rank,dayKey());rkAuto(n.keep?'keep':'up')},rkgo(g){rkAuto(g,1)},rkall(v){RKG=v||'';rkAuto($('[data-a="rkgo:up"]')?.getAttribute('aria-pressed')==='true'?'up':'keep',1)},
    rkuse(goal,i){const n=rkNow(S.rank,dayKey()),L=free(n),M=rkMix((goal==='up'?RKUP:RKEEP)-fixed(n,L),L.length)[i],P_=spread(L,M.vals);for(const d of L)(S.rank.days[d]??={}).p=P_[d];save();rankSheet();toast('計画に入れたよ','日ごとに変えても大丈夫','jump')},
    rkmin(d){open(tp(dJ(d)+'の配信時間','rank')+`<p>この日に配信した時間を入れてください。何回か配信した日は、合わせた時間です。</p><div class="row">${[30,60,90,120].map(m=>`<button class="btn sm" data-a="rkmset:${d}:${m}">${hm(m)}${m===120?'以上':''}</button>`).join('')}</div>`+FORM('t-rkm',`${F('ぴったりの時間（分）','m',dMin(d)||'','type="number" min="0" max="1440" inputmode="numeric"')}<input type="hidden" name="d" value="${d}"><button class="btn pri wide">この時間にする</button>`)+`<button class="btn sm" data-a="rkmset:${d}:0">時間を消す</button>`)},
    rkmset(d,m){const x=S.rank.days[d]??={};if(+m)x.m=Math.min(1440,Math.round(+m));else if(rpS().find(r=>r.date===d)?.min)x.m=0;else delete x.m;clean(d);save();rankSheet()},
    rkapp(a){rkSwap(a);rkForm()},stapp(a){rkSwap(a);settings(1)},
    rkoff(){open(`<div class="fit" style="width:130px">${mascot()}</div><h2>ランク管理をお休みする？</h2><p>ホームとカレンダーの表示がなくなります。記録は残るので、いつでも戻せます。</p><div class="two"><button class="btn" data-a="rank">やめる</button><button class="btn pri" data-a="rkrest">お休みする</button></div>`,{mid:1})},rkrest(){S.rank.on=false;save();close();render(1);toast('お休みにしたよ','また見たくなったら呼んでね','nod')}
  });
  document.addEventListener('change',e=>{if(e.target.form?.dataset.f==='t-rk')rkEnd()});
  document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.f==='t-rkm'){const v=Object.fromEntries(new FormData(f));A.rkmset(v.d,v.m);return}if(f.dataset.f!=='t-rk')return;const v=Object.fromEntries(new FormData(f)),r=S.rank,t=dayKey(),was=r.on||r.date;
    // 起点を今日に移す。前の期間の結果は、日ごとの記録に残しておく
    if(was&&r.date<t){const o=rkSim(r,dAdd(t,-1),t);for(const d in o){const x=r.days[d]??={};x.r=o[d].rank;if(o[d].ev&&o[d].ev!=='yet'){x.ev=o[d].ev;x.nx=o[d].next}}}
    Object.assign(r,{on:true,date:t,rank:v.rank,left:+v.left,need:+v.need,pass:+v.pass,...(rkP()?{lock:!!v.lock,dm:+v.dm}:{})});save();render(1);rankSheet();toast(was?'合わせたよ':'はじめよう！','',was?'nod':'jump')});
}
if(typeof module!=='undefined')Object.assign(module.exports,{rkSim,rkNow,rkMix,dAdd,dGap});
