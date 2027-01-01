// 画面と操作
const $=s=>document.querySelector(s);
const P={gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',img:'',home:'<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-6h4v6"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>',shirt:'<path d="M8 4 3 7l2 5 2.500-1V20h9v-9L19 12l2-5-5-3c-1 2.500-7 2.500-8 0Z"/>',book:'<path d="M12 6c-2-2-5-2.500-8-2v14c3-.5 6 0 8 2 2-2 5-2.500 8-2V4c-3-.5-6 0-8 2ZM12 6v14"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4ZM10 21h4"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',pen:'<path d="M4 20l1-4L16.500 4.500l3 3L8 19ZM14 7l3 3"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M9 21h6"/>',chat:'<path d="M4 5h16v11H11l-5 4v-4H4Z"/>',cap:'<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M12 3v16M9.500 10v2M14.500 10v2M7 19v2M17 19v2"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',next:'<path d="M9 5l7 7-7 7"/>',heart:'<path d="M12 20C2 13 4 5 9 5c2 0 3 2 3 2s1-2 3-2c5 0 7 8-3 15Z"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',back:'<path d="M15 5l-7 7 7 7"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n].replace(/\.500/g,'.5')}</svg>`;
const coin='<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.2C11.2 2.2 8.9.9 6.4 1.3 7.1 4 9.4 5.6 12 5.2ZM12 5.2C12.8 2.2 15.1.9 17.6 1.3 16.9 4 14.6 5.6 12 5.2Z" fill="#8fd05a" stroke="#4c7a22" stroke-width="1.1" stroke-linejoin="round"/><path d="M6 6.6H18L23 12.4 12 23.2 1 12.4Z" fill="#ffc93c"/><path d="M6 6.6H12L8 12.4H1Z" fill="#fff6cf"/><path d="M12 6.6H18L23 12.4H16Z" fill="#ffd968"/><path d="M8 12.4H16L12 6.6Z" fill="#ffeaa0"/><path d="M1 12.4H8L12 23.2Z" fill="#ffd350"/><path d="M8 12.4H16L12 23.2Z" fill="#ffbd2e"/><path d="M16 12.4H23L12 23.2Z" fill="#e8991a"/><path d="M1 12.4H23M12 6.6 8 12.4 12 23.2 16 12.4Z" fill="none" stroke="#b97a08" stroke-width=".7" stroke-linejoin="round"/><path d="M6 6.6H18L23 12.4 12 23.2 1 12.4Z" fill="none" stroke="#96620a" stroke-width="1.4" stroke-linejoin="round"/></svg>';
let tab='home',say='',filt='all',zt='comp',live=null,topic='',rewards=[],closing=false,seenDue=new Set(),returnTo=null;
const cname=()=>[...S.mine,...COMPANIONS].find(c=>c.id===S.comp)?.name||'相棒';
const nm=()=>S.mine.some(m=>m.id===S.comp)?cname():S.mname||cname();
const you=()=>S.user||'きみ';
const fill=(s,x={})=>s.replace(/\{u\}/g,you()).replace(/\{m\}/g,nm()).replace(/\{t\}/g,x.t||'').replace(/\{r\}/g,x.r||'');
const guest=()=>S.mine.find(m=>m.id===S.comp&&m.gift),pers=()=>guest()?.p||S.persona; // もらった相棒は、その子だけの性格をもつ
const L=()=>window.useL?.()||LINES[pers()];
const ut=(a,b)=>window.useLife?.()?b:a; // 使い方が「ライバー」ならa、「くらし・のんびり」ならb（use.js）
const slot=()=>{const h=new Date().getHours();return h<4?'late':h<11?'morning':h<17?'day':h<23?'evening':'late'};
function chat(){ // 予定に合わせて話す。なければ時間帯か、いつものひとこと
  const w=ut(waiting()[0]),n=ut(0,1)?usePlans(S)[0]:nextStream(),r=Math.random(),o=window.oshSay?.();
  if(o&&r<.5) return o;
  if(w&&r<.6) return fill(pick(L().after),{t:w.title});
  if(r>.86){const t=newsTalk();if(t)return t}
  if(n&&r<.4) return fill(pick(L().next),{t:n.title,r:left(n.at)});
  if(!window.room3Home?.()&&abed())return r<.65?pick(['すー……すー……','むにゃ……','すやぁ……']):fill(L().late.at(-1)); // ベッドで寝ている時は、寝息か、おやすみのことば
  return fill(pick(r<.7?L()[slot()]:L().any));
}
// ---- 色
const mode=()=>S.mode==='auto'?(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')):S.mode;
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)};
const mix=(h,t,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*(1-k)+parseInt(t.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
function paint(){
  const m=mode(),t=THEMES.find(t=>t.mode===m&&t.id===S.theme[m]),ac=S.accent[m+t.id]||t.ac; let st=t.st,bt=t.bt;
  if(ac!==t.ac){st=ac;for(let i=0;i<12&&ratio(st,mix(t.card,ac,.14))<4.6;i++)st=mix(st,m==='dark'?'#ffffff':'#000000',.12)}
  if(ratio(bt,ac)<4.5)bt=ratio('#ffffff',ac)>=4.5?'#ffffff':'#000000';
  const v={bg:t.bg,card:t.card,ink:t.ink,ac,st,bt,w1:t.g[0],w2:t.g[1],w3:t.g[2],fl:t.g[3]},r=document.documentElement;
  for(const k in v)r.style.setProperty('--'+k,v[k]); r.toggleAttribute('data-dark',m==='dark'); r.style.colorScheme=m;
  $('meta[name=theme-color]')?.setAttribute('content',t.bg);
}
// ---- お部屋
function room(lv){
  if(roomOn())return roomWood(lv);
  const nt=['evening','late'].includes(slot()),d=mode()==='dark'||nt,k='stroke="#5b4030" stroke-width="3" stroke-linejoin="round"',has=n=>lv>=n;
  const stars=n=>Array.from({length:n},(_,i)=>`<circle cx="${(i%2?207:153)+(i*17)%40}" cy="${(i%4>1?150:105)+(i*23)%31}" r="${i%3?1.6:2.6}" fill="#ffe9a3"/>`).join('');
  return `<svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M-900 355H1300V480H-900Z" fill="var(--fl)"/><path d="M-900 355H1300" stroke="#0002" stroke-width="5"/>
  <g ${k}><rect x="138" y="90" width="124" height="106" rx="14" fill="#fff"/><rect x="147" y="99" width="106" height="88" rx="8" fill="${nt?'#28356b':'#a9dcf5'}"/></g>${nt?`<circle cx="228" cy="122" r="11" fill="#fff2b8"/>${stars(has(40)?16:5)}`:'<path d="M160 146q4-16 18-10 12-14 24 2 14-2 12 12h-54Z" fill="#fff"/>'+(has(40)?stars(12):'')}<path d="M200 99V187M147 143H253" stroke="#fff" stroke-width="5"/>
  ${has(8)?`<g ${k} transform="rotate(-4 106 130)"><rect x="82" y="98" width="42" height="60" rx="3" fill="#fff"/><path d="m103 108 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" fill="#ff9fb8" stroke-width="2"/></g>`:''}
  ${has(18)?`<g ${k}><rect x="282" y="190" width="72" height="166" rx="5" fill="#b98552"/><path d="M282 242h72M282 296h72"/><path d="M290 241v-36h10v36M302 241v-30h9v30M314 241v-40h12v40M292 295v-32h12v32M306 295v-39h9v39M330 295v-30h10v30" fill="#f7b5c4" stroke-width="2"/></g>`:''}
  ${has(55)?`<g ${k}><path d="M268 96h84v9h-84Z" fill="#b98552"/><path d="M284 70h22v10q-2 10-11 11-9-1-11-11ZM293 91h5v5h-5ZM318 74h20v8q-2 9-10 10-8-1-10-10Z" fill="#ffc93c" stroke-width="2"/></g>`:''}
  ${has(27)?`<g ${k}><rect x="34" y="272" width="126" height="66" rx="24" fill="#f3a5b5"/><rect x="26" y="304" width="142" height="54" rx="18" fill="#f7bcc8"/></g>`:''}
  ${has(2)?`<g ${k}><path d="M306 364v52M364 364v52" stroke-width="8"/><rect x="294" y="352" width="82" height="16" rx="7" fill="#d9a066"/></g>`:''}
  ${has(3)?`<g ${k}>${d?'<circle cx="348" cy="314" r="46" fill="#ffe08a" opacity=".35" stroke="none"/>':''}<path d="M348 352v-32" stroke-width="5"/><path d="m330 322 8-26h20l8 26Z" fill="#ffe08a"/></g>`:''}
  ${has(48)?`<g ${k}><ellipse cx="318" cy="350" rx="17" ry="5" fill="#fff"/><circle cx="313" cy="342" r="7" fill="#d9914a"/><circle cx="324" cy="342" r="7" fill="#f7b5c4"/></g>`:''}
  ${has(12)?`<g ${k}><path d="M56 336q-30-20-24-52 24 10 24 52 0-50 30-56 4 40-30 56Z" fill="#7dbb74"/><path d="M38 334h38l-6 34H44Z" fill="#e79a6c"/></g>`:''}
  ${has(15)?`<ellipse cx="200" cy="430" rx="150" ry="32" fill="var(--ac)" opacity=".38"/><ellipse cx="200" cy="430" rx="128" ry="24" fill="none" stroke="var(--card)" stroke-width="3" stroke-dasharray="8 7"/><g ${k}><rect x="82" y="396" width="52" height="34" rx="15" fill="#c9b3ea"/></g>`:''}
  ${has(85)?`<g ${k}><path d="M120 -40V40M150 -40V64M178 -40V34" stroke-width="2"/><path d="m120 38 4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1ZM150 62l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1ZM178 32l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1Z" fill="#ffd95e" stroke-width="2"/></g>`:''}
  ${has(75)?'<radialGradient id="au"><stop offset=".2" stop-color="#ffe9a3" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient><circle cx="200" cy="330" r="190" fill="url(#au)"/>':''}
  ${has(20)?['80 230','312 150','122 310','276 330','60 390'].map(p=>`<path transform="translate(${p})" d="M0-9 2.500-2.500 9 0 2.500 2.500 0 9-2.500 2.500-9 0-2.500-2.500Z" fill="#ffd95e"/>`).join(''):''}</svg>`.replace(/\.500/g,'.5');
}
// ---- 共通の部品
const lvBar=()=>{const l=level(),a=needXP(l),b=l<100?needXP(l+1):a+1;return l>=100?100:Math.round((S.xp-a)/(b-a)*100)};
function hud(){const u=nextUnlock();
  $('#hud').innerHTML=`<button class="lv" data-a="road" aria-label="レベル${level()}。成長の記録をひらく"><b><small>Lv</small>${level()}</b><span>${esc(nm())}<i class="bar" style="font-style:normal"><i style="width:${lvBar()}%"></i></i>${u?`${esc(u.names[0])}まで ${u.xp} XP`:'伝説の相棒！'}</span></button><button class="coin" data-a="closet" aria-label="グロウジュエル${S.coins}こ。クローゼットガチャをひらく">${coin}${S.coins}</button><button class="rnd" data-a="settings" aria-label="設定">${ic('gear')}</button>`;}
function nav(){if(window.mnNav)return void($('#nav').innerHTML=mnNav());const N=S.owned.filter(i=>!S.seen.includes(i)&&i!=='outfit-salopette').length;
  $('#nav').innerHTML=[['home','ホーム','home'],['tools','ツール','grid'],['dress','着せ替え','shirt'],['zukan','図鑑','book']].map(([k,n,i])=>`<button data-a="go:${k}" ${tab===k?'aria-current="page"':''} style="position:relative">${ic(i)}${n}${k==='dress'&&N?`<span class="badge">${N}</span>`:''}</button>`).join('');}
const guide=(t,mv='tilt')=>`<div class="guide" data-mv="${mv}"><button class="g" data-a="poke" aria-label="${esc(nm())}をなでる">${mascot()}</button><p>${esc(t)}</p></div>`;
function views(){return{home:vHome,tools:vTools,dress:vDress,zukan:vZukan,play:window.mnPlay}[tab]()}
function render(keep){hud();nav();const v=$('#view'),y=v.scrollTop;window.room3Park?.();v.innerHTML=views();window.room3Place?.();v.scrollTop=keep?y:0;const g=v.querySelector('.guide');if(g&&!keep)setTimeout(()=>act(g,g.dataset.mv),250)}
// 読みこみ途中はアイコンがまだないので、ある物だけ出す（home.js が最後にもう一度描く）
// 広い画面だけに出す、このあとの予定と、よく使う道具（css/wide.css で切りかえ）
function homeWide(){const all=TOOLS.flatMap(g=>g[1]),pins=(S.tpins.length?S.tpins:window.usePins?.()||['cal','studio','se','lots','gifts','rank']).map(k=>all.find(t=>t[0]===k)).filter(t=>t&&P[t[1]]),n=nextStream(),L=ut(0,1)?usePlans(S).slice(+(S.use==='life'),3).slice(0,2):upcoming().filter(s=>s!==n&&s.id!==n?.id).slice(0,2);
  return`<div class="hw">${L.length?`<h2>${S.use==='easy'&&ut(0,1)?'これからの予定':'そのあとの予定'}</h2><div class="hwl">${L.map(s=>`<button class="note" data-a="${s.go||'streams'}">${ic('cal')}<div><strong>${esc(s.title)}</strong><small>${fmt(s.at)}</small></div></button>`).join('')}</div>`:''}<h2>よく使う道具</h2><div class="tiles">${pins.map(t=>TILE(t[0],t[1],window.useName?.(t)||t[2],t[3]?.()||'')).join('')}</div></div>`}
function vHome(){
  const n=nextStream(),w=waiting()[0],d=dueList();
  say=say||chat();
  const U=window.useHome?.(),card=U?U.card:w?`<div class="note"><div><small>配信おつかれさま！</small><strong>${esc(w.title)}</strong></div><button class="btn pri sm" data-a="finish:${w.id}">配信したよ</button><button class="btn sm" data-a="skip:${w.id}">お休みした</button></div>`
   :n?`<button class="note${thumbOf(n)?' hasth':''}" data-a="streams">${thumbOf(n)||ic('cal')}<div><small>つぎの配信まで あと${left(n.at)}</small><strong>${esc(n.title)}</strong><small>${fmt(n.at)}</small></div>${ic('next')}</button>`
   :`<button class="note" data-a="addstream">${ic('cal')}<div><strong>つぎの配信を登録しよう</strong><small>準備のタイミングを<span class="nb">${esc(nm())}が</span>お知らせするよ</small></div>${ic('plus')}</button>`;
  const h3=window.room3Home?.();
  return `<div class="home${window.mnHome?' mn':''}"><div class="room${h3?' r3h':''}">${h3?'<div id="r3slot"></div>':room(level())}${window.homeTop?.()||''}${h3?window.room3Top():''}<div class="bub" id="bub"${h3==='visit'?' hidden':''}>${bubIn(say)}</div>
   ${window.mnHome?mnHome(d.length):`<div class="scs l"><button class="sc" data-a="dues">${ic('bell')}おしらせ${d.length?`<span class="badge">${d.length}</span>`:''}</button><button class="sc" data-a="cal">${ic('cal')}予定</button>${window.room3Btn?.()||''}</div>
   <div class="scs r"><button class="sc" data-a="talk">${ic('chat')}おはなし</button><button class="sc" data-a="closet">${ic('cap')}ガチャ</button>${h3?window.room3Big():window.rmBtn?.()||''}</div>`}
   ${h3?'':abed()?roomBed(`<button class="stage lie" data-a="poke" id="stage" aria-label="${esc(nm())}をなでる">${mascot({cls:'sleepy'})}</button>`):`<button class="stage" data-a="poke" id="stage" aria-label="${esc(nm())}をなでる"><span class="shadow"></span>${mascot({cls:slot()==='late'?'sleepy':''})}</button>`}</div>
   <div class="dock">${window.mvNote?.()||''}${window.syNote?.()||''}${ut(window.homeNow?.()||'','')}${window.jwNow?.()||''}${window.oshHome?.()||''}${window.pkHome?.()||''}${window.sbHome?.()||''}${card}${window.homeTopic?.()||''}<div class="two">${U?U.two:`<button class="btn pri" data-a="live">${ic('mic')}配信モード</button><button class="btn" data-a="reflect">${ic('pen')}ふりかえり</button>`}</div>${homeWide()}</div></div>`;
}
const TILE=(a,i,n,b)=>`<button class="tile" data-a="${a}">${ic(i)}${n}${b?`<span class="badge">${b}</span>`:''}</button>`;
// 道具の一覧。[操作, アイコン, 名前, しるしの数]
const TOOLS=[['配信のまえ',[['cal','cal','カレンダー'],['rank','rank','ランク管理'],['streams','mic','配信予定',()=>upcoming().length],['dues','bell','リマインダー',()=>dueList().length],['studio','img','画像スタジオ'],['events','flag','イベント週',()=>evNow().length],['news','news','ニュース'],['debut','rocket','デビュー前<br>準備']]],
  ['配信中',[['live','mic','配信モード'],['se','bolt','効果音'],['bgm','note','BGM・<br>カラオケ'],['topics','chat','話題カード'],['cnts','count','カウンター'],['timers','clock','タイマー']]],
  ['配信のあと',[['reflect','pen','ふりかえり'],['report','chart','レポート'],['result','frame','リザルト'],['album','img','サムネ<wbr>アルバム']]],
  ['企画とお礼',[['lots','cap','配信用ガチャ'],['wheels','wheel','ルーレット'],['panels','panel','パネル開け'],['vows','ban','禁止・<br>筋トレ'],['gifts','gift','返礼品',()=>S.gives.filter(g=>!g.done).length],['songs','song','楽曲申請']]]],MAXPIN=6;
let pinning=false;
function vTools(){const all=TOOLS.flatMap(g=>g[1]),G=window.mnPlay?TOOLS.filter(g=>g[0]!=='相棒とあそぶ'):TOOLS,pins=S.tpins.map(k=>all.find(t=>t[0]===k)).filter(Boolean),N_=t=>window.useName?.(t)||t[2],T=t=>TILE(t[0],t[1],N_(t),t[3]?.()||''),E=t=>{const n=S.tpins.indexOf(t[0])+1;return`<button class="tile pk" data-a="pin:${t[0]}" aria-pressed="${n>0}">${ic(t[1])}${N_(t)}${n?`<span class="badge">${n}</span>`:''}</button>`};
  if(pinning)return`<div class="page"><div class="pinh"><div><strong>ピン留めする道具をえらんでね</strong><small>えらんだ順に${MAXPIN}個まで（いま${pins.length}個）</small></div><button class="btn pri sm" data-a="pinok">できた！</button></div>${window.useTools?.(TOOLS,E,1)||TOOLS.map(([h,L])=>`<h2>${h}</h2><div class="tiles">${L.map(E).join('')}</div>`).join('')}</div>`;
  return`<div class="page">${guide('今日はなにをする？ひとつだけでも、じゅうぶんだよ')}
  <div class="row bgr"><h2>よく使う道具</h2><button class="btn sm" data-a="pinsel">${ic('pin')}${pins.length?'えらび直す':'ピン留めする'}</button></div>${pins.length?`<div class="tiles">${pins.map(T).join('')}</div>`:'<p class="sub">よく使う道具をピン留めすると、ここに並びます。</p>'}
  ${window.useTools?.(G,T)||G.map(([h,L])=>`<h2>${h}</h2><div class="tiles">${L.map(T).join('')}</div>`).join('')}</div>`}
const how=i=>i.how==='level'?`Lv${i.n}でもらえる`:i.how==='season'?`${i.n.join('・')}月にもらえる`:i.how==='gacha'?'ガチャでもらえる':i.how==='gift'?'素材の購入特典':'はじめから';
// お気に入りのハート。はずしたものは、画面を切りかえるまでその場に残す
const favB=(id,n)=>`<button class="hb" data-a="fav:${id}" aria-pressed="${S.favs.includes(id)}" aria-label="${esc(n)}をお気に入りにする">${ic('heart')}</button>`;
function vDress(){
  const f=i=>filt==='all'||(filt==='fav'?owns(i.id)&&S.favs.includes(i.id):['outfit','head','acc'].includes(filt)?i.slot===filt:i.slot==='outfit'&&i.tag===filt);
  const its=ITEMS.filter(f).sort((a,b)=>owns(b.id)-owns(a.id));
  return `<div class="page">${window.mnMate?.()||''}<div class="fitw"><div class="fit" id="fit"><button data-a="poke" style="display:block;width:100%" aria-label="${esc(nm())}をなでる">${mascot()}</button></div><div class="chips">${[['all','すべて'],['fav',ic('heart')+'お気に入り'],['outfit','服'],['head','あたま'],['acc','小物'],['cute','服：かわいい'],['cool','服：かっこいい'],['any','服：どっちでも']].map(([k,n])=>`<button data-a="filt:${k}" aria-pressed="${filt===k}">${n}</button>`).join('')}</div></div>
  <div class="two"><button class="btn sm" data-a="random">おまかせコーデ</button><button class="btn sm" data-a="strip">ぜんぶ外す</button></div>${file('zip',ic('box')+'購入特典を受け取る','btn sm wide')}
  <div class="grid">${its.map(i=>{const own=owns(i.id),on=S.equip[i.slot]===i.id;const b=`<button class="it ${own?'':'lock'}" data-a="${own?'wear':'hint'}:${i.id}" aria-pressed="${on}">${S.owned.includes(i.id)&&!S.seen.includes(i.id)&&i.how!=='base'?'<em>NEW</em>':''}<img alt="" src="${itemSrc(i)}">${esc(i.name)}<small>${own?(on?'着ているよ':TAGS[i.tag]):how(i)}</small></button>`;return own?`<div class="fw">${b}${favB(i.id,i.name)}</div>`:b}).join('')}</div>${filt==='fav'&&!its.length?'<p class="sub">服や小物の右上のハートを押すと、ここに集まります。</p>':''}</div>`;}
function vZukan(){
  const own=ITEMS.filter(i=>owns(i.id)).length;
  return `<div class="page">${window.mnMate?.()||''}${guide(zt==='comp'?`お友だちは全部で${COMPANIONS.length}体。いつでも、だれとでも交代できるよ`:`${window.mnMate?`${ITEMS.length}点のうち、`:'いま'}${own}点${window.mnMate?'あつまったよ':''}。ゆっくり集めようね`)}
  ${window.mnMate?'':`<div class="chips"><button data-a="zt:comp" aria-pressed="${zt==='comp'}">相棒</button><button data-a="zt:item" aria-pressed="${zt==='item'}">アイテム ${own}/${ITEMS.length}</button><button data-a="road" aria-pressed="false">成長の記録</button></div>`}
  ${zt==='comp'?`<h2>オリジナル相棒</h2>${myList()}<h2>動物の相棒</h2><div class="pickm">${COMPANIONS.map(c=>`<button data-a="swap:${c.id}" aria-pressed="${S.comp===c.id}"><img alt="" loading="lazy" src="img/full-${c.id}.webp">${c.name}<br>${c.color}</button>`).join('')}</div>`
  :PACKS.map(p=>`<h2>${p.name}</h2><div class="grid">${p.items.map(i=>`<div class="it ${owns(i.id)?'':'lock'}"><img alt="" src="${itemSrc(i)}">${esc(i.name)}<small>${how(i)}</small></div>`).join('')}</div>`).join('')}</div>`;}
// ---- かぶせる画面
let back=null;
function open(html,{mid,cls='',keep}={}){const y=keep?$('.sheet')?.scrollTop:0;if(!$('#layer').firstChild)back=document.activeElement?.dataset?.a;
  $('#layer').innerHTML=`<div class="ov ${mid?'mid':''}" ${mid?'':'data-a="bg"'}><div class="sheet ${cls}" role="dialog" aria-modal="true" tabindex="-1">${html}</div></div>`;const s=$('.sheet');if(y)s.scrollTop=y;s.focus({preventScroll:true});for(const e of ['#hud','#view','#nav','#studio'])$(e).inert=true}
function close(){$('#layer').innerHTML='';live=null;clearInterval(tick);for(const e of ['#hud','#view','#nav','#studio'])$(e).inert=false;if(rewards.length)return nextReward();if(back){document.querySelector(`[data-a="${CSS.escape(back)}"]`)?.focus({preventScroll:true});back=null}}
const top_=(t,b='')=>`<div class="top"><h1>${t}</h1>${b}<button class="rnd" data-a="close" aria-label="とじる">${ic('x')}</button></div>`;
let tt;
function toast(big,small,mv='jump'){const t=$('#toast');t.innerHTML=`<div><div class="g">${mascot({cls:'happy'})}</div><p><strong>${esc(big)}</strong>${esc(small||'')}</p></div>`;act(t,mv,1);clearTimeout(tt);tt=setTimeout(()=>t.innerHTML='',3200)}
// もらえたものを相棒が渡す。レベルアップは特別な画面
function reward(r,line){
  save();hud();nav();const w=[r.xp&&`+${r.xp} XP`,r.coins&&`グロウジュエル +${r.coins}`].filter(Boolean).join('　');
  if(!r.up.length)toast(w||'できたね！',line||fill(pick(L().done)),pick(['jump','hop2','spin']));
  if(!saveOK)toast('保存できませんでした','ブラウザの空き容量や設定を確認してください','shake');
  if(r.up.length)rewards.push(r); if(rewards.length&&!$('#layer').firstChild)nextReward();
}
function nextReward(){
  const r=rewards.shift(),names=[...new Set(r.up.flatMap(unlocksAt))],l=r.up.at(-1);
  setTimeout(()=>{open(`<h1>レベルアップ！</h1><div class="fit">${mascot({cls:'happy'})}</div><p style="font-size:26px;font-weight:800">Lv ${r.up[0]-1} → Lv ${l}</p>${names.length?`<p><b>あたらしくもらったよ</b><br>${names.map(esc).join('<br>')}</p>`:''}<p>${esc(fill(pick(L().done)))}</p><button class="btn pri wide" data-a="lvok">やったね！</button>`,{mid:1,cls:'reward'});act($('.sheet'),'spin',1);burst(innerWidth/2,innerHeight*.4,16)},500);
}
function burst(x,y,n=5){if(calm.matches)return;for(let i=0;i<n;i++){const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('viewBox','0 0 24 24');e.setAttribute('class','pt');e.innerHTML=P.heart;e.style.left=x-11+'px';e.style.top=y-11+'px';if(i%2)e.style.fill='#ffc93c';document.body.append(e);const a=Math.random()*6.28,d=40+Math.random()*(n>9?170:60);e.animate([{transform:'scale(.3)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-50}px) rotate(${Math.random()*80-40}deg) scale(1.2)`,opacity:0}],{duration:900+Math.random()*400,easing:'ease-out'}).onfinish=()=>e.remove()}}
// ニュースの話をしているときだけ、吹き出しから記事をひらける
// ことばの途中で改行しないように、短い区切りごとにまとめる
const phr=t=>(String(t).match(/[^、。！？…〜]+[、。！？…〜」）]*|[、。！？…〜」）]+/g)||[]).map(x=>x.length<13?`<span class="nb">${esc(x)}</span>`:esc(x)).join('');
const bubIn=t=>{const u=window.newsSaid?.(t)?.u;return u?`<a class="nsa" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}<small>記事をよむ${ic('next')}</small></a>`:phr(t)};
// ノアの笑いのツボ。つつくのをやめると元にもどる。回数は見せない・記録しない
let tsN=0,tsT=0,tsAt=0,tsOut=false;
function tsubo(el){const now=Date.now();if(now-tsAt>4000&&!tsOut)tsN=0;tsAt=now;
  const m=el.querySelector('.m'),laugh=()=>{act(el,'laugh',1);clearTimeout(m._t);m._t=setTimeout(()=>m.classList.remove('happy'),3200)};
  if(!tsOut){tsN=!tsN&&Math.random()<.06?8:tsN+1;const s=TSUBO.filter(x=>x[0]<=tsN).at(-1);if(!s)return speak(fill(pick(L().tap)));if(s[0]===tsN)speak(s[1]);if(tsN<8)return act(el,s[2]);tsOut=true}
  laugh();clearTimeout(tsT);tsT=setTimeout(()=>{tsOut=false;tsN=0;if(tab==='home'&&pers()==='noa'&&!$('.ov')){speak(TSUBO_END);window.voSay?.(TSUBO_END);act($('#stage'),'nod')}},3800)}
function speak(t){say=t;window.room3Now?.talk(Math.min(3.2,.5+String(t).length*.09));const b=$('#bub');if(b){b.innerHTML=bubIn(t);b.style.animation='none';b.offsetWidth;b.style.animation=''}}
// ---- 入力欄。途中の内容は下書きに残す
const F=(l,n,v,x='')=>`<label class="field">${l}<input name="${n}" value="${esc(v)}" ${x}></label>`;
function draft(k,d){return {...d,...(S.draft[k]||{})}}
const soonAt=()=>{const d=new Date();d.setDate(d.getDate()+(d.getHours()>=20?1:0));d.setHours(21,0,0,0);return localDT(d)};
function streamForm(id){const s=S.streams.find(x=>x.id===id),v=draft('st-'+(id||'new'),s||{title:'',at:soonAt(),weekly:false,memo:'',thumb:'',bgm:''});
  open(top_(s?'予定をなおす':'配信予定をつくる')+`<form data-f="stream" data-id="${id||''}" style="display:grid;gap:14px">${F('枠の名前','title',v.title,'maxlength="20" placeholder="例：おしゃべり枠" required')}${F('いつ？','at',v.at,'type="datetime-local" required')}<label class="chk"><input type="checkbox" name="weekly" ${v.weekly?'checked':''}>毎週くりかえす</label>${thField(v.thumb,id||'new')}${pickField('BGM','bgm',S.bgm,v.bgm)}<label class="field">メモ（なくてもOK）<textarea name="memo" maxlength="500">${esc(v.memo)}</textarea></label><p class="sub">告知・サムネ・BGMなどの準備は、${esc(nm())}がちょうどいい時間に声をかけます。</p><button class="btn pri wide">この予定で登録する</button></form>`)}
function streamsSheet(keep){const u=upcoming();
  open(top_('配信予定')+(u.length?u.map(s=>`<div class="card"><div class="note hasth" style="border:0;padding:0;min-height:0">${thumbOf(s)||`<button class="mini addth" data-a="editstream:${s.id}">${ic('img')}サムネ</button>`}<div><small>${fmt(s.at)}${s.weekly?'・毎週':''}</small><strong style="font-size:18px">${esc(s.title)}</strong>${s.memo?`<small>${esc(s.memo)}</small>`:''}</div></div>
   <div>${PREP.filter(p=>S.prep.includes(p[0])).map(p=>`<label class="chk"><input type="checkbox" data-c="prep:${s.id}:${p[0]}" ${s.checks.includes(p[0])?'checked':''}>${p[1]}</label>`).join('')}</div>
   <button class="btn sm wide" data-a="tdgo:${s.id}">${ic('img')}予告の画像をつくる</button><div class="row"><a class="btn sm grow" target="_blank" rel="noopener" href="${esc(calLink(s.title,s.at))}">カレンダーにも入れる</a><button class="btn sm" data-a="editstream:${s.id}">なおす</button><button class="btn sm bad" data-a="ask:stream:${s.id}">消す</button></div></div>`).join(''):`${guide('まだ予定はないよ。決まったら教えてね','nod')}`)+`<button class="btn pri wide" data-a="addstream">${ic('plus')}配信予定をつくる</button>`,{keep})}
function duesSheet(keep){const d=dueList(),r=S.reminders.filter(x=>!x.done&&new Date(x.at)>new Date()).sort((a,b)=>a.at.localeCompare(b.at));
  open(top_(ut(window.mnNav?'リマインダー':'おしらせ','予定とリマインド'))+guide(d.length?'できるものからで大丈夫だよ':'いまのお知らせは、ぜんぶ見たよ','nod')
   +d.map(x=>`<div class="note"><div><strong>${esc(x.name)}</strong><small>${esc(x.sub)}</small></div><button class="btn pri sm" data-a="due:${x.id}">できた</button></div>`).join('')
   +`<h2>${ut('自分でつくったリマインド','これからの予定')}</h2>`+(r.length?r.map(x=>`<div class="note"><div><strong>${esc(x.title)}</strong><small>${fmt(x.at)}${{daily:'・毎日',weekly:'・毎週',none:''}[x.repeat]}</small></div><a class="btn sm" target="_blank" rel="noopener" href="${esc(calLink(x.title,x.at,15))}">カレンダー</a><button class="rnd del" data-a="ask:reminder:${x.id}" aria-label="${esc(x.title)}を消す">${ic('trash')}</button></div>`).join(''):`<p class="sub">${ut('収録日や締め切り','病院の予約や、ゴミの日')}など、おぼえておきたいことを預けられます。</p>`)
   +`<button class="btn pri wide" data-a="addrem">${ic('plus')}${ut('リマインドをつくる','予定をいれる')}</button><details${ut('',' hidden')}><summary style="min-height:44px;font-weight:800">配信まえのお知らせを選ぶ</summary>${PREP.map(p=>`<label class="chk"><input type="checkbox" data-c="pset:${p[0]}" ${S.prep.includes(p[0])?'checked':''}>${p[1]}（${p[2]>=1440?p[2]/1440+'日':p[2]>=60?p[2]/60+'時間':p[2]+'分'}まえ）</label>`).join('')}</details><p class="sub">お知らせはアプリを開いているときに出ます。スマホの通知で受け取りたいものは「カレンダー」から登録できます。</p>`,{keep})}
function remForm(){const v=draft('rem',{title:'',at:localDT(new Date(Date.now()+36e5)),repeat:'none'});
  open(top_(ut('リマインドをつくる','予定をいれる'))+`<form data-f="rem" style="display:grid;gap:14px">${F('なにをおぼえておく？','title',v.title,`maxlength="40" placeholder="例：${ut('セリフの収録','病院の予約')}" required`)}${F('いつ？','at',v.at,'type="datetime-local" required')}<div class="opt">${[['none','1回だけ'],['daily','毎日'],['weekly','毎週']].map(([k,n])=>`<label><input type="radio" name="repeat" value="${k}" ${v.repeat===k?'checked':''}>${n}</label>`).join('')}</div><button class="btn pri wide">${esc(nm())}に預ける</button></form>`)}
function reflectSheet(){const last=S.streams.filter(s=>s.done).sort((a,b)=>b.at.localeCompare(a.at))[0],v=draft('ref',{date:dayKey(),title:ut(last?.title,'')||'',hi:'',next:'',fol:''});
  open(top_(ut('ふりかえり','日記'))+guide(ut('よかったことを、ひとつだけでも聞かせて！','今日は、どんな一日だった？ひとことでもいいよ'),'nod')+`<form data-f="ref" style="display:grid;gap:14px">${ut('',window.mdForm?.(v)||'')}<label class="field">${ut('よかったこと','今日のこと')}<textarea name="hi" maxlength="1000" placeholder="例：${ut('初見さんとたくさん話せた','おいしいパンを見つけた')}">${esc(v.hi)}</textarea></label><label class="field">${ut('次にやってみたいこと','明日やりたいこと（なくてもOK）')}<textarea name="next" maxlength="1000">${esc(v.next)}</textarea></label><div class="two">${F('日付','date',v.date,'type="date" required')}${ut(F('フォロワー数','fol',v.fol,'type="number" min="0" inputmode="numeric" placeholder="なくてもOK"'),F('タイトル','title',v.title,'maxlength="40" placeholder="なくてもOK"'))}</div>${ut(F('枠の名前','title',v.title,'maxlength="40"'),'')}${ut(window.mdForm?.(v)||'','')}<button class="btn pri wide">ほぞんする</button></form>${window.mdForm?`<button class="btn wide" data-a="cal">${ic('cal')}カレンダーで見る</button>`:''}`
   +(S.reflections.length?`<h2>これまでの記録</h2>`+[...S.reflections].reverse().map(r=>`<div class="note">${window.mdTag?.(r)||''}<div><small>${r.date.replaceAll('-','/')}${window.mdSub?.(r)||''}${r.title?'・'+esc(r.title):''}${r.fol!==''?`・フォロワー ${r.fol}`:''}</small>${r.hi?`<strong style="font-weight:700;white-space:pre-line">${esc(r.hi)}</strong>`:''}${r.next?`<small style="white-space:pre-line">つぎは：${esc(r.next)}</small>`:''}${r.hi||r.next?'':'<small>この日もおつかれさま</small>'}</div><button class="rnd del" data-a="ask:reflection:${r.id}" aria-label="この記録を消す">${ic('trash')}</button></div>`).join(''):''))}

let tick;
function liveSheet(){window.voStop?.();const re=live;const n=waiting()[0]||nextStream();live=re||{t:Date.now(),id:n&&new Date(n.at)-new Date()<36e5*3?n.id:'',drink:0};topic=topic||pick(TOPICS);if(!re)liveBgm(S.streams.find(s=>s.id===live.id));
  open(`<div class="top"><h1>配信モード</h1><button class="btn sm" data-a="close">とじる</button></div><div class="lva"><p class="sub">${live.id?esc(S.streams.find(s=>s.id===live.id).title):'配信のおとも'}</p><div style="font-size:44px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums" id="lclk">0:00</div><div class="fit" style="margin:0">${mascot()}</div><p id="lsay" style="font-weight:800;min-height:3em">${esc(fill(pick(L().nervous)))}</p></div>
  <div class="lvb">${livePanel()}</div><div class="lvc"><div class="card" style="width:100%"><small class="sub">こまったときの話題</small><strong id="tp" style="font-size:18px">${esc(topic)}</strong><button class="btn sm" data-a="topic">べつの話題</button></div><button class="btn pri wide" data-a="liveend">配信おわり！</button><p class="sub">30分ごとに水分補給の声かけをします。とじてもBGMはそのまま流れます。</p></div>`,{mid:1,cls:'lvm'});
  clearInterval(tick);tick=setInterval(()=>{if(!live)return;const s=Math.floor((Date.now()-live.t)/1e3);const lc=$('#lclk');if(lc)lc.textContent=(s>=3600?Math.floor(s/3600)+':'+p2(Math.floor(s/60)%60):Math.floor(s/60))+':'+p2(s%60);const k=Math.floor(s/1800);if(k>live.drink){live.drink=k;const m='30分たったよ。お水をひとくち、どうぞ！';if(lc){$('#lsay').textContent=m;act($('.sheet'),'hop2',1)}else toast('お水をひとくち、どうぞ！','30分ごとの声かけだよ','hop2')}else if(lc&&s%40===0&&s)act($('.sheet'),pick(['nod','sway','tilt']))},1000)}
let gp='';
function closet(k){const gs=PACKS.filter(p=>p.gacha),full=p=>p.items.every(i=>S.owned.includes(i.id));gp=gs.some(p=>p.id===k)?k:gp||(gs.findLast(p=>!full(p))||gs.at(-1)).id;const p=gs.find(p=>p.id===gp),pool=ITEMS.filter(i=>i.pack===gp),rest=pool.filter(i=>!S.owned.includes(i.id));
  open(top_('クローゼットガチャ')+(window.rmTab?.('wear')||'')+`<div class="chips">${gs.map(p=>`<button data-a="closet:${p.id}" aria-pressed="${p.id===gp}">${p.name.split(' ').at(-1)}${full(p)?' ✓':''}</button>`).join('')}</div><div class="card" style="text-align:center;justify-items:center"><h2>${p.name}</h2><div class="cap" id="cap"><svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="#5b2b3a" stroke-width="6" stroke-linejoin="round"><path d="M44 180v12M156 180v12" stroke-linecap="round"/><rect x="24" y="22" width="152" height="160" rx="16" fill="#fff3d6"/><path d="M60 22q40-24 80 0Z" fill="var(--ac)"/><path d="M42 48H158" stroke-width="5"/><path d="M62 48v14l-16 14h32L62 62M100 48v14l-16 14h32l-16-14M138 48v14l-16 14h32l-16-14" fill="none" stroke-width="4"/><path d="m100 96 8 18 20 2-15 13 4 20-17-10-17 10 4-20-15-13 20-2Z" fill="#ffd95e" stroke-width="4"/><g class="t"><path d="M24 38q0-16 16-16h60v160H40q-16 0-16-16Z" fill="var(--ac)"/><rect x="40" y="42" width="44" height="50" rx="8" fill="#fff" opacity=".55" stroke-width="4"/><circle cx="86" cy="112" r="5" fill="#fff" stroke-width="4"/></g><g class="b"><path d="M100 22h60q16 0 16 16v128q0 16-16 16h-60Z" fill="var(--ac)"/><rect x="116" y="42" width="44" height="50" rx="8" fill="#fff" opacity=".55" stroke-width="4"/><circle cx="114" cy="112" r="5" fill="#fff" stroke-width="4"/></g></g></svg></div>${rest.length?`<button class="btn pri wide" data-a="draw" id="drawb" ${S.coins<100?'disabled':''}>${coin} 100こでまわす</button><p class="sub">${S.coins<100?`あと${100-S.coins}こでまわせるよ`:`持っているグロウジュエル ${S.coins}こ`}</p>`:'<h2>コンプリート！</h2><p>ぜんぶ集まったよ。おめでとう！<br>あまったかけらは、つぎのガチャでも使えます。</p>'}</div>${window.jwCard?.()||''}
  <div class="card kk"><strong>${kake} いろどりのかけら ${S.kake}こ</strong><p class="sub">もう持っている服が出たら、いろどりのかけらになります。ためると、ほしい服と交換できます。</p></div>
  <div class="grid">${[...pool].sort((a,b)=>b.r-a.r).map(i=>{const own=S.owned.includes(i.id),c=rarity(i)[3],ok=S.kake>=c,t=`${stars(i)}<img alt="" src="${itemSrc(i)}">${i.name}`;return own?`<div class="it">${t}<small>もってる</small></div>`:`<button class="it lock${ok?' can':''}" data-a="trade:${i.id}">${t}<small>${kake} ${ok?'交換できる':`${S.kake}/${c}`}</small></button>`}).join('')}</div>
  <div class="card"><h2>出る確率</h2><ul class="rate">${RARITY.filter(r=>pool.some(i=>i.r===r[0])).reverse().map(r=>`<li>${stars({r:r[0]})}<b>${r[1]}%</b><span>かぶると ${kake} ${r[2]}こ</span></li>`).join('')}</ul><p class="sub">同じレア度の中では、どれも同じ確率で出ます。グロウジュエルは${ut('毎日の来店・配信予定・ふりかえり','毎日の来店や日記、作業タイマー')}でもらえます。お金はかかりません。</p></div>`)}
const kake='<i class="kk_" aria-hidden="true"></i>',stars=i=>`<span class="rr r${i.r}" role="img" aria-label="レア度${i.r}">${'★'.repeat(i.r)}</span>`;
const gotSheet=(i,h,p)=>{open(`<h1>${h}</h1><div class="fit">${mascot({cls:'happy',equip:{...S.equip,[i.slot]:i.id}})}</div>${stars(i)}<h2>${i.name}</h2><p>${p||esc(nm())+'に着せてみたよ'}</p><div class="two"><button class="btn" data-a="closet">${p?'もどる':'しまっておく'}</button><button class="btn pri" data-a="wearget:${i.id}">このまま着る</button></div>`,{mid:1,cls:'reward'});act($('.sheet'),p?'jump':'spin',1);burst(innerWidth/2,innerHeight*.4,p?6:i.r>2?40:16)};
function draw(){const g=drawCloset(gp);if(!g)return;hud();nav();$('#drawb').disabled=true;const c=$('#cap');c.classList.add('shake');
  setTimeout(()=>c.classList.add('open'),calm.matches?0:1300);
  setTimeout(()=>g.dup?gotSheet(g.i,'かけらをGET！',`もう持っている服だったので、<br><b>${kake} いろどりのかけら ${g.n}こ</b>になったよ<br><span class="sub">いま ${S.kake}こ</span>`):gotSheet(g.i,'GET！'),calm.matches?50:1650)}
function tradeSheet(id){const i=item(id),c=rarity(i)[3],d=c-S.kake;open(top_('いろどりのかけらで交換')+`<div class="card" style="text-align:center;justify-items:center"><div class="fit">${mascot({equip:{...S.equip,[i.slot]:i.id}})}</div>${stars(i)}<h2>${i.name}</h2><p>${kake} かけら ${c}こで交換できます<br><span class="sub">持っているかけら ${S.kake}こ${d>0?`・あと${d}こ`:''}</span></p><div class="two" style="width:100%"><button class="btn" data-a="closet">もどる</button><button class="btn pri" data-a="tradeok:${id}" ${d>0?'disabled':''}>交換する</button></div></div>`)}
function road(){const l=level(),u=nextUnlock(),lv=[...new Set([...STAGES,...ROOM].map(x=>x[0]).concat(ITEMS.filter(i=>i.how==='level').map(i=>i.n)))].filter(x=>x>1).sort((a,b)=>a-b);
  open(top_('成長の記録')+`<div class="card"><p class="sub">いまの称号</p><h2>${stageOf(l)}</h2><i class="bar" style="height:14px"><i style="width:${lvBar()}%"></i></i><p>Lv${l}・これまでに ${S.xp} XP${u?`<br>つぎは Lv${u.lv}「${esc(u.names[0])}」まで あと${u.xp} XP`:''}</p></div><ul class="steps">${lv.map(x=>`<li style="${x<=l?'':'opacity:.72'}"><b>Lv${x}</b><span>${unlocksAt(x).map(esc).join('、')}${x<=l?'　✓':''}</span></li>`).join('')}</ul><p class="sub">レベルやお部屋が下がることはありません。お休みしても、そのまま待っています。</p>`)}
function talk(){open(top_(esc(nm())+'とおはなし')+`<div class="fit" id="tk">${mascot()}</div><div class="card" style="text-align:center"><strong id="tl" aria-live="polite" style="font-size:18px;min-height:3em;display:grid;place-content:center">${bubIn(chat())}</strong></div><div class="two">${[['praise','ほめて！'],['nervous','緊張する…'],['pat','なでなで'],['any','ひとこと聞かせて'],['topic','話題ちょうだい']].map(([k,n])=>`<button class="btn" data-a="say:${k}">${n}</button>`).join('')}</div>`)}
function settings(keep){const m=mode(),ts=THEMES.filter(t=>t.mode===m),t=ts.find(t=>t.id===S.theme[m]);
  const rad=(n,o,v)=>`<div class="opt">${o.map(([k,l])=>`<label><input type="radio" name="${n}" data-c="set:${n}" value="${k}" ${v===k?'checked':''}>${l}</label>`).join('')}</div>`;
  open(top_('設定')+`${LK(GUIDE_URL,ic('book')+'つかいかた（説明書）','btn wide')}${window.useCard?.()||''}<div class="card"><h2>なまえ</h2>${F('あなたの呼び名','user',S.user,'maxlength="20" data-c="set:user"')}${S.mine.some(m=>m.id===S.comp)?`<p>相棒：<b>${esc(cname())}</b></p><button class="btn sm" data-a="myedit:${S.comp}">名前や絵を直す</button>`:F('相棒のなまえ','mname',S.mname,`maxlength="20" data-c="set:mname" placeholder="${esc(cname())}"`)}${S.mine.some(m=>!m.gift)?'':'<button class="btn sm" data-a="myedit">描いた子を相棒にする</button>'}<b>相棒のせいかく</b>${rad('persona',Object.entries(PERSONA).slice(0,3),pers())}<span class="sub">Recette ∞ Colorée</span>${rad('persona',Object.entries(PERSONA).slice(3),pers())}${apOn()&&ut(1)?`<b>使っている配信アプリ</b>${apChips('stapp')}<p class="sub">ランク管理やレポートなどが切りかわります。記録はアプリごとに残ります。</p>`:''}${ut(`<b>いまの活動</b>${rad('status',[['debut','デビュー前'],['active','活動中']],S.status)}`,'')}</div>${window.voCard?.()||''}
  <div class="card"><h2>いろ</h2>${rad('mode',[['auto','自動'],['light','ライト'],['dark','ダーク']],S.mode)}<div class="th">${ts.map(x=>`<button data-a="theme:${x.id}" aria-pressed="${x.id===t.id}"><i style="background:linear-gradient(90deg,${x.g.join()})"></i>${x.name}</button>`).join('')}</div><div class="row"><label class="row grow" style="font-weight:800">さし色<input type="color" data-c="accent" value="${S.accent[m+t.id]||t.ac}" style="width:60px;height:46px;border:0;background:none"></label><button class="btn sm" data-a="accreset">もとの色に戻す</button></div></div>
  ${window.wxCard?.()||''}${window.syCard?.()||''}<div class="card"><h2>データの引っ越し</h2><p class="sub">${window.syOn?.()?'記録は、この端末のブラウザと、あなたのGoogleドライブに保存されます。ドライブとつながっていない間に':'記録はこのブラウザの中だけに保存されます。'}閲覧データを消すと一緒に消えるので、ときどき控えをとってください。</p><button class="btn pri" data-a="mvout">まるごと控えをつくる</button><button class="btn" data-a="mvin">まるごと控えから戻す</button><p class="sub">画像や音、作品、オリジナル相棒の絵も、1つのファイルにまとめて移せます。</p><details><summary>文字だけの控え</summary><p class="sub">記録だけを、文字でコピーして残す方法です。画像や音は入りません。</p><button class="btn sm" data-a="export">文字の控えをつくる</button><button class="btn sm" data-a="import">文字の控えから戻す</button></details></div>${window.APP_TEST&&apOn()?`<div class="card"><h2>動作チェック</h2><p class="sub">服、あたま、小物、家具を、ぜんぶ持っている状態でためせます。集めた記録、コイン、ガチャは変わりません。オフにすると、服と部屋は、オンにする前に戻ります。</p><button class="btn wide" data-a="allown" aria-pressed="${ALL}">ぜんぶ持っている状態：${ALL?'オン':'オフ'}</button></div>`:''}`,{keep})}
function onboard(step=1){
  if(step===1)open(`<h1>そだててマスコット！</h1><p>${window.useOb?'毎日のいろいろで':'配信のおしごとをするたびに'}、相棒が育っていくよ。<br>いっしょに過ごす子をえらんでね。</p><div class="pickm" style="width:100%">${COMPANIONS.map(c=>`<button data-a="obpick:${c.id}" aria-pressed="${S.comp===c.id}"><img alt="" src="img/full-${c.id}.webp">${c.name}<br>${c.color}</button>`).join('')}</div><button class="btn pri wide" data-a="ob2" style="position:sticky;bottom:0">この子にする</button><button class="btn wide" data-a="mvin">前の記録を、控えから戻す</button>${window.syStart?.()||''}`,{mid:1});
  else open(`<div class="fit">${mascot({cls:'happy',equip:{}})}</div><h1>はじめまして！</h1><form data-f="ob" style="display:grid;gap:14px;width:100%;text-align:left">${F('あなたの呼び名は？','user',S.user,'maxlength="20" placeholder="あとからでも変えられます"')}${F('わたしの名前は？','mname',S.mname,`maxlength="20" placeholder="${cname()}"`)}<b>どんな子？</b><div class="opt">${Object.entries(PERSONA).slice(0,3).map(([k,n])=>`<label><input type="radio" name="persona" value="${k}" ${S.persona===k?'checked':''}>${n}</label>`).join('')}</div>${window.useOb?.()||''}<div class="obst"><b>いまは？</b><div class="opt"><label><input type="radio" name="status" value="debut">デビュー前</label><label><input type="radio" name="status" value="active" checked>活動中</label></div></div><button class="btn pri wide"${window.useOb?' style="position:sticky;bottom:0"':''}>いっしょにはじめる</button></form>`,{mid:1});
  if(step===2)act($('.sheet'),'jump',1);
}
const NAMES={...TOOL_NAMES,stream:['streams','配信予定',()=>streamsSheet()],reminder:['reminders','リマインド',()=>duesSheet()],reflection:['reflections','ふりかえり',()=>reflectSheet()]};
// ---- 操作
const A={
  go(k){tab=k;pinning=false;say='';render()},close,bg(){close()},road,closet,talk,reflect:reflectSheet,live:liveSheet,settings:()=>settings(),streams:()=>streamsSheet(),dues:()=>duesSheet(),addstream:()=>streamForm(),editstream:streamForm,addrem:remForm,draw,
  poke(_,e,el){const r=el.querySelector('.m').getBoundingClientRect();window.jwPet?.();act(el,pick(el.matches('.lie')?['nod','sway']:['jump','hop2','spin','nod','sway','tilt']),1);burst(e.clientX||r.x+r.width/2,e.clientY||r.y+r.height/3);if(tab==='home'&&el.id==='stage'){poked=Date.now();pers()==='noa'?tsubo(el):speak(fill(pick(L().tap)));window.voSay?.(say)}},
  topics(){topic=pick(TOPICS);open(top_('話題カード')+guide('困ったら、これで話してみて！')+`<div class="card" style="text-align:center"><strong id="tp" style="font-size:22px;min-height:4em;display:grid;place-content:center">${topic}</strong><button class="btn pri" data-a="topic">つぎのカード</button></div>`)},
  topic(){topic=pick(TOPICS.filter(t=>t!==topic));$('#tp').textContent=topic;act($('.sheet'),pick(['nod','tilt']))},
  say(k){const t=$('#tl').textContent=k==='topic'?pick(TOPICS):fill(pick(L()[k]));if(k!=='topic')window.voSay?.(t);act($('#tk'),{praise:'jump',nervous:'nod',pat:'sway'}[k]||pick(['sway','tilt','hop2']),k!=='topic')},
  pinsel(){pinning=true;render()},pinok(){pinning=false;render()},pin(k){const i=S.tpins.indexOf(k);if(i>=0)S.tpins.splice(i,1);else if(S.tpins.length>=MAXPIN)return toast(`ピン留めは${MAXPIN}個までだよ`,'どれかをはずしてから、えらんでね','tilt');else S.tpins.push(k);save();render(1)},
  filt(k){filt=k;render(1);const c=$('.fitw .chips');c.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})},zt(k){zt=k;render(1)},
  fav(id){const on=!S.favs.includes(id);S.favs=on?[...S.favs,id]:S.favs.filter(x=>x!==id);save();for(const e of document.querySelectorAll(`[data-a="fav:${CSS.escape(id)}"]`))e.setAttribute('aria-pressed',on)},
  allown(){try{if(ALL)localStorage.removeItem(ALLK);else{localStorage.setItem(ALLBK,JSON.stringify({equip:S.equip,deco:S.deco,room3:S.room3}));localStorage.setItem(ALLK,'1')}}catch{}location.reload()},
  wear(id){const i=item(id);S.equip[i.slot]=S.equip[i.slot]===id?'':id;if(!S.seen.includes(id))S.seen.push(id);save();render(1);act($('#fit'),pick(['spin','jump']),1)},
  trade:tradeSheet,tradeok(id){const i=tradeCloset(id);if(i){hud();nav();gotSheet(i,'交換したよ！')}},
  hint(id){const i=item(id);if(i.how==='gacha'){closet(i.pack);return}toast(i.name,how(i)+'よ','tilt')},
  strip(){S.equip={outfit:'',head:'',acc:''};save();render(1);act($('#fit'),'shake')},
  random(){for(const s of ['outfit','head','acc']){const o=ITEMS.filter(i=>i.slot===s&&owns(i.id));S.equip[s]=o.length&&(s==='outfit'||Math.random()<.7)?pick(o).id:''}save();render(1);act($('#fit'),'spin',1)},
  wearget(id){const i=item(id);S.equip[i.slot]=id;if(!S.seen.includes(id))S.seen.push(id);save();close();tab='dress';render();act($('#fit'),'jump',1)},
  swap(id){if(id!==S.comp)window.mateWear?.(id);S.comp=id;say='';window.voStop?.();save();render(1);act($('.guide'),'jump',1)},
  obpick(id){S.comp=id;document.querySelectorAll('.pickm button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='obpick:'+id))},ob2(){onboard(2)},
  lvok(){close();render(1)},
  finish(id){const s=S.streams.find(x=>x.id===id);if(!s||s.done)return;const r=finishStream(s);close();render();reward(r,'配信おつかれさま！');reflectSheet()},
  skip(id){const s=S.streams.find(x=>x.id===id);s.done=true;const c=S.coins,l={...S.ledger};finishStream(s);S.coins=c;S.ledger=l;save();render();toast('お休みもだいじ','ゆっくり休んでね','nod')},
  liveend(){const id=live.id;if(id)return A.finish(id);const r=gain({key:'stream:'+dayKey(),coins:50});close();render();reward(r,'配信おつかれさま！');reflectSheet()},
  due(...a){const d=dueList().find(x=>x.id===a.slice(0,-2).join(':'));if(!d)return;finishDue(d);const r=d.kind==='prep'?gain({key:'prep:'+dayKey(),coins:25}):gain({});render(1);duesSheet(1);reward(r)},
  ask(k,id){const[l,n]=NAMES[k],x=S[l].find(x=>x.id===id);open(`<div class="fit" style="width:130px">${mascot()}</div><h2>${n}を消しますか？</h2><p>${esc(x.title||x.name||x.who||x.date||x.ym?.replace('-','/')||'')}</p><p class="sub">消したものは元に戻せません。XPは減りません。</p><div class="two"><button class="btn" data-a="noask:${k}">やめる</button><button class="btn bad" data-a="del:${k}:${id}">消す</button></div>`,{mid:1})},
  noask(k){NAMES[k][2]()},del(k,id){const l=NAMES[k][0],x=S[l].find(x=>x.id===id);S[l]=S[l].filter(x=>x.id!==id);const[,,back,after]=NAMES[k];after?.(x);save();render(1);back()},
  theme(id){S.theme[mode()]=id;save();paint();render(1);settings(1)},accreset(){const m=mode();delete S.accent[m+S.theme[m]];save();paint();settings(1)},
  export(){open(top_('控えをつくる')+`<p>下の文字をぜんぶコピーして、メモアプリなどに貼っておいてください。</p><label class="field">控えの文字<textarea id="bk" readonly style="min-height:200px;font-size:14px">${esc(JSON.stringify(S))}</textarea></label><button class="btn pri wide" data-a="copy">コピーする</button><p class="sub">予定やふりかえりの内容が入っています。人には渡さないでください。登録した画像や音、画像スタジオの素材と作品、パネル開けの絵、オリジナル相棒の絵は、この控えには入りません。画像も残したいときは「まるごと控え」を使ってください。</p>`)},
  async copy(){const t=$('#bk');t.select();try{await navigator.clipboard.writeText(t.value);toast('コピーしたよ','メモアプリに貼っておいてね','nod')}catch{toast('文字を選んだよ','長押しでコピーしてね','tilt')}},
  import(){open(top_('控えから戻す')+`<p>前にコピーした控えの文字を貼ってください。いまの記録は、控えの内容に置きかわります。</p><form data-f="imp" style="display:grid;gap:14px"><label class="field">控えの文字<textarea name="t" required style="min-height:180px;font-size:14px"></textarea></label><button class="btn pri wide">この控えに置きかえる</button></form>`)}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const[k,...a]=el.dataset.a.split(':');if(k==='bg'&&e.target!==el)return;A[k](...(a.length?a:[undefined]),e,el)});
document.addEventListener('keydown',e=>{const o=$('.ov');if(!o)return;if(e.key==='Escape'&&$('[data-a=close]'))close();if(e.key==='Tab'){const f=[...o.querySelectorAll('button,a,input,select,textarea,summary')].filter(x=>!x.disabled);if(e.shiftKey&&(document.activeElement===f[0]||document.activeElement.classList.contains('sheet'))){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
document.addEventListener('change',e=>{const c=e.target.dataset.c;if(!c)return;const[k,a,b]=c.split(':'),v=e.target;
  if(k==='prep'){const s=S.streams.find(x=>x.id===a);s.checks=v.checked?[...s.checks,b]:s.checks.filter(x=>x!==b);const r=v.checked?gain({key:'prep:'+dayKey(),coins:25}):null;save();render(1);if(r)reward(r)}
  if(k==='pset'){S.prep=PREP.map(p=>p[0]).filter(p=>p===a?v.checked:S.prep.includes(p));save();render(1)}
  if(k==='set'){const g=a==='persona'&&guest();if(g)g.p=v.value;else S[a]=v.value.trim?.()??v.value;save();if(a==='mode'){paint();settings(1)}say='';render(1)}
  if(k==='accent'){const m=mode();S.accent[m+S.theme[m]]=v.value;save();paint()}});
const dkey=f=>({stream:'st-'+(f.dataset.id||'new'),rem:'rem',ref:'ref'}[f.dataset.f]||f.dataset.d);
document.addEventListener('input',e=>{const f=e.target.form,k=f&&dkey(f);if(!k)return;const o=Object.fromEntries(new FormData(f));if(f.weekly)o.weekly=f.weekly.checked;S.draft[k]=o;save()});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),k=dkey(f),t=(v.title||'').trim();
  if(k&&f.title&&f.title.required&&!t)return toast('名前を入れてね','空白だけだと登録できません','tilt');
  if(k)delete S.draft[k];
  if(f.dataset.f==='stream'){const id=f.dataset.id,o={title:t.slice(0,20),at:v.at.slice(0,16),weekly:!!v.weekly,memo:v.memo,thumb:v.thumb||'',bgm:v.bgm||''};
    if(id){const s=S.streams.find(x=>x.id===id);if(s.at!==o.at)s.checks=[];Object.assign(s,o);save();render(1);streamsSheet();toast('なおしたよ','',"nod")}
    else{S.streams.push({id:uid(),...o,done:false,checks:[]});const r=merge(gain({xp:5}),gain({key:'prep:'+dayKey(),coins:25}));render();streamsSheet();reward(r,'準備のお知らせはまかせて！')}}
  if(f.dataset.f==='rem'){S.reminders.push({id:uid(),title:t,at:v.at.slice(0,16),repeat:v.repeat,done:false});const r=ut(null,1)&&gain({key:'prep:'+dayKey(),coins:25});save();render(1);duesSheet();if(r?.coins)reward(r,'時間になったら声をかけるね');else toast('あずかったよ','時間になったら声をかけるね','nod')}
  if(f.dataset.f==='ref'){S.reflections.push({id:uid(),date:v.date,title:t,hi:v.hi.trim(),next:v.next.trim(),fol:(v.fol??'')===''?'':num(v.fol),...window.mdRead?.(v)});S.reflections.sort((a,b)=>a.date.localeCompare(b.date));const r=merge(gain({key:'ref:'+dayKey(),xp:10}),...(window.jwDiary?[jwDiary()]:[]),gain({key:'stream:'+dayKey(),coins:50}));close();render();reward(r,'聞かせてくれてありがとう！');window.mdSaid?.(+v.md,r.xp||r.coins)}
  if(f.dataset.f==='ob'){S.user=v.user.trim();S.mname=v.mname.trim();S.persona=v.persona;S.status=v.status;window.useStart?.(v.use);S.ready=true;grantItems();const r=daily();close();say=ut(S.status)==='debut'?'デビューの準備、いっしょにしようね！':'';render();reward(r,'これからよろしくね！')}
  if(f.dataset.f==='imp'){let o;try{o=JSON.parse(v.t)}catch{}if(!o||o.v!==1||typeof o.xp!=='number')return toast('読みこめませんでした','控えの文字が途中で切れていないか確認してください','shake');S=normalize(o);save();paint();close();render();loadMine();toast('おかえり！','控えから戻したよ')}
});
// ---- ひとりでに動く。ホームでは20秒ごとに話しかける
let beat=0,poked=0;
setInterval(()=>{if(document.hidden||!S.ready)return;beat++;
  for(const d of dueList())if(!seenDue.has(d.id+d.at)){seenDue.add(d.id+d.at);if(tab==='home'&&!$('.ov')&&$('#studio').hidden&&!window.room3Full){render(1);speak(d.line)}else toast(d.name,d.line,'hop2');act($('#stage'),'hop2',1);return}
  if($('.ov')||!$('#studio').hidden||window.room3Full)return;const s=$('#stage')||$('#fit')||$('.guide');act(s,pick(['sway','tilt','walk','stretch','nod','hop2','jump'].filter(m=>s?.id==='stage'||m!=='walk')));
  if(tab==='home'&&beat%4===0&&Date.now()-poked>8000&&!window.voBusy?.()&&!(Date.now()-window.newsSaid?.(say)?.at<6e4)){speak(chat());window.voSay?.(say,1)}
},5000);
let day=dayKey();
document.addEventListener('visibilitychange',()=>{if(document.hidden||!S.ready)return;if(day!==dayKey()){day=dayKey();grantItems();const r=daily();if(!$('.ov'))render(1);reward(r,'また会えたね！')}else if(!$('.ov'))render(1)});
new MutationObserver(()=>{paint();if(S.ready&&!$('.ov'))render(1)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{paint();if(!$('.ov'))render(1)});
paint();
if(S.ready){grantItems();const r=daily(),d=dueList();for(const x of d)seenDue.add(x.id+x.at);if(d[0])say=d[0].line;render();if(r.coins)reward(r,'今日も来てくれてありがとう！');else save()}else{render();onboard()}
