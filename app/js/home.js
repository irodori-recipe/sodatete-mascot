// ホームの日付・時計・天気・今日の話題
const THRU=(y,w,n,m)=>{const d=new Date(y,m-1,1);return 1+(w-d.getDay()+7)%7+(n-1)*7};
// 春分・秋分は年で動く（2000〜2099年で使える計算）
const eqx=(y,a)=>Math.floor(a+.242194*(y-1980)-Math.floor((y-1980)/4));
// 年によって日が変わる記念日
function movDays(k){const[y,m,d]=k.split('-').map(Number),o=[];const on=(M,D,...x)=>{if(m===M&&d===D)o.push(x)};
  on(1,THRU(y,1,2,1),'成人の日','🎉','20歳のころの自分に、ひとこと言うなら？');on(5,THRU(y,0,2,5),'母の日','🌹','お母さんとの思い出を教えて！');on(6,THRU(y,0,3,6),'父の日','👔','お父さんのちょっと面白い話、ある？');on(7,THRU(y,1,3,7),'海の日','🌊','海といえば、なにを思い出す？');on(9,THRU(y,1,3,9),'敬老の日','🍵','おじいちゃん、おばあちゃんに教わったことは？');on(10,THRU(y,1,2,10),'スポーツの日','🏅','最近、体を動かした？');
  on(2,y%4===1?2:3,'節分','👹','豆まき、する？恵方巻き、食べる？'); // 2021〜2057年は、うるう年の翌年だけ2月2日
  on(3,eqx(y,20.8431),'春分の日','🌸','春になったら、したいことは？');on(9,eqx(y,23.2488),'秋分の日','🍁','秋といえば、食欲？読書？それとも？');return o}
const dayTopics=k=>[...movDays(k),...(window.DAYS?.[k.slice(5).replace('-','')]||'').split('\n').filter(Boolean).map(l=>l.split('|'))];
const ohaText=(t,tag)=>`おはV！今日は${t[1]}『${t[0]}』${t[1]}\n${t[2]}\n${tag}`;
// 気象庁の天気コード。100番台は晴れ、200は曇り、300は雨、400は雪。うしろの文は気象庁の発表そのまま
const wxKind=c=>({1:'sun',2:'cloud',3:'rain',4:'snow'}[String(c)[0]]||'');
function wxPick(J,office,cls,day){const s=J?.[0]?.timeSeries?.[0],a=s?.areas?.find(x=>x.area.code===cls);if(!a)return null;let i=s.timeDefines.findIndex(t=>t.slice(0,10)===day);if(i<0)return null;return{code:a.weatherCodes[i],text:(a.weathers?.[i]||'').replace(/[\s　]+/g,' ')}}
function wxTemp(P_){const k=Object.keys(P_||{}).sort().reverse();for(const t of k){const v=P_[t]?.temp;if(Array.isArray(v)&&v[0]!==null&&v[1]===0)return{t,v:v[0]}}return null}
if(typeof window!=='undefined'&&typeof A!=='undefined'){
  Object.assign(P,{cloud:'<path d="M7 19a4.500 4.500 0 0 1-.4-9A6 6 0 0 1 18 10.500a4.300 4.300 0 0 1-.5 8.500Z"/>',rain:'<path d="M7 15a4.300 4.300 0 0 1-.4-8.600A6 6 0 0 1 18 7a4 4 0 0 1-.5 8M8 18.500 7 21.500M12.500 18.500l-1 3M17 18.500l-1 3"/>',snow:'<path d="M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200 3.800 16.800M9.500 4 12 6.200 14.500 4M9.500 20l2.500-2.200 2.500 2.200"/>'});
  const JM='https://www.jma.go.jp/bosai/',WXK='sodatete-wx',WX=()=>{try{return JSON.parse(localStorage.getItem(WXK))||{}}catch{return{}}},jget=async(u,f='json')=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(JM+u,{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw new Error(r.status);return await r[f]()}finally{clearTimeout(t)}};
  let wxBusy=false;
  async function wxLoad(force){const w=S.wx;if(!w.on||!w.cls||wxBusy)return;const c=WX(),now=Date.now(),key=[w.office,w.cls,w.st].join();if(!force&&c.key===key&&now-c.at<18e5)return;wxBusy=true;try{const J=await jget(`forecast/data/forecast/${w.office}.json`),f=wxPick(J,w.office,w.cls,dayKey());let T=null;
      if(w.st)try{const L=new Date((await jget('amedas/data/latest_time.txt','text')).trim());for(const b of[0,3]){const d=new Date(L-b*36e5),h=p2(Math.floor(d.getHours()/3)*3);T=wxTemp(await jget(`amedas/data/point/${w.st}/${dayKey(d).replaceAll('-','')}_${h}.json`).catch(()=>null));if(T)break}}catch(e){console.warn(e)}
      if(f||T)localStorage.setItem(WXK,JSON.stringify({key,at:now,day:dayKey(),f,T:T?.v??null}))}catch(e){console.warn('天気を取れませんでした',e)}finally{wxBusy=false;wxDraw()}}
  // 3時間より古い天気は出さない。取れないときも、ホームはそのまま使える
  const wxNow=()=>{const w=S.wx,c=WX();return w.on&&c.key===[w.office,w.cls,w.st].join()&&c.day===dayKey()&&Date.now()-c.at<108e5?c:null};
  const wxHtml=()=>{const c=wxNow();if(!c)return'';const k=c.f&&wxKind(c.f.code);return`<button class="wx" data-a="wxin" aria-label="今日の天気：${esc(c.f?.text||'')}${c.T!==null?`、いま${c.T}度`:''}">${k?ic(k):''}${c.T!==null?`<b>${Math.round(c.T)}℃</b>`:''}</button>`};
  const wxDraw=()=>{const e=$('#wxs');if(e)e.innerHTML=wxHtml()};
  const clk=()=>{const d=new Date();return`${p2(d.getHours())}:${p2(d.getMinutes())}`};
  window.homeTop=()=>`<div class="rst"><button class="dt" data-a="cal" aria-label="カレンダーをひらく"><small>${dJ(dayKey())}</small><b id="clk">${clk()}</b></button><span id="wxs">${wxHtml()}</span></div>`;
  window.homeTopic=()=>{const L=dayTopics(dayKey());if(!L.length)return'';const t=L[0];return`<div class="tpc"><button class="tpn" data-a="oha"><small>今日は</small><strong>${esc(t[0])}</strong>${ic('next')}</button>${ut(`<button class="btn pri sm" data-a="ohacopy">${ic('copy')}おはV文</button>`,'')}</div>`};
  const otag=()=>S.ohat||'#おはようVtuber';let oN=0,oD='';
  function ohaSheet(keep){const k=dayKey();if(oD!==k){oD=k;oN=0}const L=dayTopics(k),t=L[oN];if(!t)return;if(ut(0,1))return open(tp('今日は何の日')+guide(`今日は「${t[0]}」だって！`,'jump')+(L.length>1?`<div class="chips wrap">${L.map((x,i)=>`<button data-a="ohan:${i}" aria-pressed="${i===oN}">${x[1]} ${esc(x[0])}</button>`).join('')}</div>`:'')+`<div class="card" style="text-align:center"><p style="font-size:44px;line-height:1.2">${t[1]}</p><strong style="font-size:20px">${esc(t[2])}</strong></div><button class="btn pri wide" data-a="reflect">${ic('pen')}日記に書く</button>`,{keep});open(tp('今日の話題')+guide(`今日は「${t[0]}」だって！`,'jump')+(L.length>1?`<div class="chips wrap">${L.map((x,i)=>`<button data-a="ohan:${i}" aria-pressed="${i===oN}">${x[1]} ${esc(x[0])}</button>`).join('')}</div>`:'')+`<label class="field">おはV文<textarea id="oht" maxlength="500" style="min-height:130px">${esc(ohaText(t,otag()))}</textarea></label><button class="btn pri wide" data-a="ohacopy:1">${ic('copy')}おはV文をコピー</button><button class="btn wide" data-a="ohax">${ic('share')}この文でXをひらく</button><div class="two"><button class="btn sm" data-a="ohaimg">${ic('img')}おはV画像</button><button class="btn sm" data-a="topics">${ic('chat')}話題カード</button></div><details><summary>いつも付けるタグ</summary><label class="field">タグ<input id="ohg" maxlength="80" value="${esc(otag())}"></label></details>`,{keep})}
  const pin1=()=>{const f=$('#oht');return f?f.value:ohaText(dayTopics(dayKey())[0],otag())};
  Object.assign(A,{oha(){oN=0;ohaSheet()},ohan(i){oN=+i;ohaSheet(1)},ohacopy(){copyText(pin1(),'おはV文をコピーしたよ')},ohax(){goX(pin1())},
    async ohaimg(){close();await A.studio();if(!st.hidden)A.soha()},
    wxin(){const c=wxNow();open(tp('今日の天気')+(c?`<div class="card" style="text-align:center"><p class="wxb">${c.f?ic(wxKind(c.f.code)):''}${c.T!==null?`<b>${c.T}℃</b>`:''}</p><p>${esc(c.f?.text||'')}</p><p class="sub">${fmt(localDT(new Date(c.at)))}に確認${c.T!==null?'。気温は、近くの観測所のいちばん新しい値です':''}</p></div>`:'<p>いまは天気を取れていません。</p>')+wxCredit+'<button class="btn wide" data-a="settings">地域を変える（設定）</button>')},
    async wxoff(){S.wx.on=false;save();settings(1);render(1)}});
  const wxCredit=`<p class="sub">出典：<a href="https://www.jma.go.jp/bosai/forecast/" target="_blank" rel="noopener">気象庁ホームページ</a>（天気予報とアメダスの気温を、見やすく表示しています）</p>`;
  // 地域を自分でえらんだ人だけ、天気を取りに行く。位置情報は使わない
  const OFF=window.WXOFF||[];
  window.wxCard=()=>{const w=S.wx;return`<div class="card" id="wxc"><h2>ホームの天気</h2><p class="sub">地域をえらぶと、ホームに今日の天気と気温が出ます。位置情報は使いません。</p><label class="field">地域<select data-wx="office"><option value="">表示しない</option>${OFF.map(([c,n])=>`<option value="${c}" ${w.on&&w.office===c?'selected':''}>${n}</option>`).join('')}</select></label><div id="wxa">${w.on&&w.areas.length>1?`<label class="field">くわしい場所<select data-wx="area">${w.areas.map((a,i)=>`<option value="${i}" ${a.cls===w.cls&&a.st===w.st?'selected':''}>${esc(a.name)}</option>`).join('')}</select></label>`:''}</div>${w.on?wxCredit:''}</div>`};
  const wxAreas=(J,M,office)=>{const s=J[0].timeSeries,A1=s[0].areas,A3=s.find(x=>x.areas[0]?.temps)?.areas||[],nm=c=>A3.find(a=>a.area.code===c)?.area.name,L=[];for(const a of A1){const sts=(M[office]||[]).find(x=>x.class10===a.area.code)?.amedas||[];const h=sts.filter(c=>nm(c));if(h.length)for(const c of h)L.push({cls:a.area.code,st:c,name:`${a.area.name}（${nm(c)}）`});else L.push({cls:a.area.code,st:'',name:a.area.name})}return L};
  document.addEventListener('change',async e=>{const k=e.target.dataset?.wx;if(!k)return;const v=e.target.value;if(k==='area'){const a=S.wx.areas[+v];Object.assign(S.wx,{cls:a.cls,st:a.st});save();render(1);return wxLoad(1)}
    if(!v){S.wx.on=false;save();render(1);$('#wxc').outerHTML=wxCard();return}$('#wxa').innerHTML='<p class="sub">地域を確認しています…</p>';
    try{const[J,M]=await Promise.all([jget(`forecast/data/forecast/${v}.json`),jget('forecast/const/forecast_area.json')]),L=wxAreas(J,M,v);if(!L.length)throw new Error('地域がありません');S.wx={on:true,office:v,cls:L[0].cls,st:L[0].st,areas:L};save();await wxLoad(1);render(1);if($('#wxc'))$('#wxc').outerHTML=wxCard();toast('ホームに天気が出るよ','','nod')}catch(x){console.warn(x);if($('#wxa'))$('#wxa').innerHTML='<p class="sub" role="alert">いまは天気を取れませんでした。少しあとで、もう一度えらんでください。</p>'}});
  document.addEventListener('input',e=>{if(e.target.id==='ohg'){const o=otag(),n=e.target.value.trim().slice(0,80);S.ohat=n;save();const t=$('#oht');if(t&&t.value.endsWith(o))t.value=t.value.slice(0,-o.length)+otag()}});
  // ---- 時計。日付が変わったら、ホームを描き直す
  let hd=dayKey();setInterval(()=>{const c=$('#clk');if(c&&c.textContent!==clk())c.textContent=clk();if(hd!==dayKey()){hd=dayKey();if(tab==='home'&&!$('#layer').firstChild){say='';render(1)}}if(!document.hidden)wxLoad()},1e4);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){wxLoad();if(tab==='home'&&!$('#layer').firstChild)render(1)}});
  window.topicTalk=()=>{const t=dayTopics(dayKey())[0];return t?`今日は「${t[0]}」だって！`:''};
  if(Math.random()<.5&&topicTalk())say=topicTalk();
  wxLoad();render(1);
}
if(typeof module!=='undefined')Object.assign(module.exports,{movDays,ohaText,wxPick,wxTemp,wxKind});
