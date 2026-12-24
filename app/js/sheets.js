// 「返礼品の一覧」と「サムネつきの予定表」。同梱の透過テンプレに、画像と文字を入れて作る。大きさは「X少し縦長」だけ
// 置き場所は、もとの絵の800×900での [横,縦,はば,高さ]
const SH_PILL=[[31,125,226,37],[287,127,225,36],[542,127,225,37],[32,380,226,36],[289,380,225,35],[548,380,225,36],[31,633,226,36],[285,633,225,37],[541,634,226,36]],
  SH_BOX=[[38,167,214,199],[292,167,214,200],[548,167,214,200],[39,420,214,199],[293,420,214,199],[549,420,214,199],[36,673,214,200],[289,674,214,200],[545,674,214,200]],SH_FREE=[284,674,476,201],
  SH_ART={give:[0,118,800,782],week:[0,118,800,782],event:[0,0,270,118],'t-give':[276,30,256,80],'t-week':[306,30,214,80]},SH_T={give:'返礼品一覧',week:'配信予定'},SH_INK='#362f42';
const isSheet=()=>io.kind==='give'||io.kind==='week'&&io.wview==='pic',shLook=()=>LOOKS.some(l=>l[0]===io.style)?io.style:'deco',shKind=()=>io.kind==='give'?'give':'week';
const shPic=k=>assets.get(io.shp[k]),shEv=()=>!!(io.sh_ev.trim()||shPic('ev')),shKeys=()=>shKind()==='give'?SH_BOX.map((_,i)=>'g'+i):[...Array(7)].map((_,i)=>'w'+i);
async function shArt(n){const g='TP-S000|sheet-'+n,o=[...assets.values()].find(a=>a.group===g);if(o)return o;const[,,w,h]=SH_ART[n],a={product:'TP-S000',color:'',word:'',slot:'',v:'SHEET',group:g,role:'BG',name:{give:'返礼品一覧の枠',week:'配信予定の枠',event:'イベントの枠','t-give':'題字 返礼品一覧','t-week':'題字 配信予定'}[n],w:w*1.5,h:h*1.5,blob:await grab(`img/sheet/${n}.webp`)};await register([a],null);return assets.get(a.id)}
async function sheetWork(){
  const kd=shKind(),title=io['sh_t_'+kd].trim(),w=newWork('x45',title||SH_T[kd]),W=w.w,H=w.h,k=W/800,u=1.2,q=b=>b.map(v=>v*k),P=(...x)=>w.layers.push(...x),L=lookOf(shLook(),COLORS[io.color][1]),bg=assets.get(io.bg),ch=assets.get(io.char),ev=shEv(),TF=fnt(4),RF=fnt(0);
  const D=[...Array(7)].map((_,i)=>weekDay(i)),dl=d=>`${d.getMonth()+1}/${d.getDate()}（${wd(d)}）`;
  await loadFor([title,io.sh_ev,io.sh_free,'おやすみ0123456789/（）日月火水木金土',...SH_BOX.map((_,i)=>[io['gl'+i],io['gn'+i],io['d'+i]].join(''))].join(''),TF,RF);
  w.bg={...L.bg};if(bg)P(placed(bg,w));else L.back?.(P,W,H,u);
  // 立ち絵は、札のうしろから顔を出す。頭身のちがいは、絵の縦横の比率で見当をつける
  if(ch){const l=placed(ch,w);P(l);await need(w);Object.assign(l,{x:0,y:0,r:0});const[a,b,c,d]=ink(l),t=(d-b)/(c-a),part=ch.pal?(ch.pal.startsWith('rabbit')?.7:.56):flatFoot(l)&&t<1.9?.44:t>2.4?.22:t>1.9?.32:.56,z=Math.min(114*k/((d-b)*part),(part>.5?190:290)*k/(c-a))*io.size;Object.assign(l,{w:l.w*z,h:l.h*z,x:655*k-(a+c)/2*z,y:5*k-b*z,box:q([525,0,800,125]),lock:false})}
  const put=async(n,dx=0)=>{const a=await shArt(n),[x,y,z,h]=q(SH_ART[n]),l={...placed(a,w),role:'BASE',x:x+z/2+dx*k,y:y+h/2,w:z,h,lock:true};P(l);return l};
  await put(kd);if(ev)await put('event');
  const cx=ev?401:ch?285:400;
  if(title===SH_T[kd]){const l=await put('t-'+kd),z=ev?1:1.35;Object.assign(l,{x:cx*k,y:(ev?70:64)*k,w:l.w*z,h:l.h*z,lock:false})}
  else if(title){const z=ev?246:ch?490:720;P(Tx(title,(cx-z/2)*k,24*k,z*k,88*k,96,{font:TF,fill:SH_INK,stroke:'#ffffff',sw:16,sh:'#00000040',lines:2}))}
  const pic=(a,[x,y,z,h],r=0)=>{const l=placed(a,w),s=Math[io.shfit==='fill'?'max':'min'](z/a.w,h/a.h);Object.assign(l,{role:'ART',w:a.w*s,h:a.h*s,x:x+z/2,y:y+h/2,lock:false});if(io.shfit==='fill')l.box=[x,y,x+z,y+h];P(l)};
  const pill=(t,i,c)=>t&&P(Tx(t,...q([SH_PILL[i][0]+8,SH_PILL[i][1],SH_PILL[i][2]-16,SH_PILL[i][3]]),40,{font:TF,fill:c||SH_INK,stroke:'#ffffff',sw:8}));
  // 画像と文字の両方があれば、文字は下に小さく。片方だけなら、枠いっぱいに使う
  const cell=(b,a,t,off)=>{const[x,y,z,h]=b,p=8;if(a)pic(a,q([x+p,y+p,z-p*2,t?h-p*2-36:h-p*2]));if(t)P(a?Tx(t,...q([x+11,y+h-42,z-22,38]),27,{font:RF,fill:SH_INK,lines:2}):Tx(t,...q([x+14,y+12,z-28,h-24]),off?38:46,{font:RF,fill:off?'#77737d':SH_INK,lines:5}))};
  if(kd==='give')SH_BOX.forEach((b,i)=>{pill(io['gl'+i].trim(),i);cell(b,shPic('g'+i),io['gn'+i].trim())});
  else{D.forEach((d,i)=>{const a=shPic('w'+i),t=(io['d'+i]||'').trim();pill(dl(d),i,d.getDay()===0?'#b8264f':d.getDay()===6?'#275f9e':'');cell(SH_BOX[i],a,t||(a?'':'おやすみ'),!t)});
    const a=shPic('free'),t=io.sh_free.trim(),[x,y,z,h]=SH_FREE;if(a)pic(a,q(t?[x+10,y+10,190,h-20]:[x+10,y+10,z-20,h-20]));if(t)P(Tx(t,...q(a?[x+208,y+10,z-220,h-20]:[x+18,y+12,z-36,h-24]),a?37:58,{font:RF,fill:SH_INK,lines:6}))}
  if(ev){const a=shPic('ev'),t=io.sh_ev.trim();if(a){const f=io.shfit;io.shfit='all';pic(a,q(t?[35,24,219,58]:[35,25,219,83]));io.shfit=f}if(t)P(Tx(t,...q(a?[35,82,219,28]:[37,25,215,83]),a?26:44,{font:RF,fill:SH_INK,stroke:'#ffffff',sw:a?6:9,lines:a?1:3}))}
  stickOn(w,stkIds(io),.12,!!ch,1);return w}
// ---- 画面
const shBtn=(k,t)=>{const a=shPic(k);return`<button class="as shb${a?'':' addc'}" data-a="shslot:${k}" aria-label="${esc(t)}の画像を${a?'変える':'入れる'}">${a?`<img alt="" src="${url(a)}">`:ic('plus')}画像</button>`};
const shAll=t=>`<label class="btn wide">${ic('img')}${t}<input class="vh" type="file" accept="image/png,image/jpeg,image/webp" multiple data-shall="1"></label>`;
const shHead=()=>IN('タイトル','sh_t_'+shKind(),io['sh_t_'+shKind()],`maxlength="20" placeholder="例：${SH_T[shKind()]}"`)+`<div class="shr">${IN('イベント名（なくてもOK）','sh_ev',io.sh_ev,'maxlength="40" placeholder="例：参加中のイベント"')}${shBtn('ev','イベント')}</div>`;
const shFit=()=>Object.keys(io.shp).some(shPic)?`<b>画像の収め方</b>${CH('shfit',[['all','全体を見せる'],['fill','枠いっぱい']],io.shfit)}`:'';
const vGive=()=>shHead()+(S.prizes.length?`<button class="btn wide" data-a="shprz">${ic('gift')}登録した景品から入れる</button>`:'')+shAll('画像を上から順にまとめて入れる')+SH_BOX.map((_,i)=>`<fieldset class="shr"><legend>${i+1}つめ</legend><div>${IN('条件','gl'+i,io['gl'+i],`maxlength="20" placeholder="${['例：3,000pt','例：5,000pt','例：バッジ2個'][i]||''}"`)}${IN('返礼品の名前','gn'+i,io['gn'+i],`maxlength="60" placeholder="${['例：アイコンリング','例：スマホ壁紙','例：お礼ボイス'][i]||''}"`)}</div>${shBtn('g'+i,i+1+'つめ')}</fieldset>`).join('')+'<p class="sub">空いているところは、白い枠のまま残ります。</p>'+shFit()+srcLink('give');
const vWeekPic=()=>shHead()+IN('はじまりの日','from',io.from,'type="date"')+`<button class="btn wide" data-a="iweek">${ic('cal')}登録した予定から入れる</button>`+shAll('サムネを順番にまとめて入れる')+[...Array(7)].map((_,i)=>{const d=weekDay(i),t=`${d.getMonth()+1}/${d.getDate()}（${wd(d)}）`;return`<div class="shr">${IN(t,'d'+i,io['d'+i]||'','maxlength="60" placeholder="例：21:00 雑談"')}${shBtn('w'+i,t)}</div>`}).join('')+`<div class="shr">${iTA('自由な場所（なくてもOK）','sh_free','ひとことや、お休みのお知らせなど',3)}${shBtn('free','自由な場所')}</div><p class="sub">文字も画像もない日は「おやすみ」になります。</p>`+shFit()+srcLink('week');
const shName=k=>k==='ev'?'イベント':k==='free'?'自由な場所':k[0]==='g'?`${+k.slice(1)+1}つめ`:(d=>`${d.getMonth()+1}/${d.getDate()}（${wd(d)}）`)(weekDay(+k.slice(1)));
async function shSet(k,blob,name){const a=await toPic(blob,name||shName(k));if(a)io.shp[k]=a.id}
const shBlob=async(t,id)=>{if(t==='al'){const a=S.album.find(x=>x.id===id);return[a&&await getFile(a.file),a?.title]}const w=works.find(x=>x.id===id),q=w&&Math.min(1,1100/Math.max(w.w,w.h));return[w&&await bake(w,Math.round(w.w*q),Math.round(w.h*q)),w?.name]};
const shPrizes=()=>S.prizes.filter(p=>!io.shz.includes(p.id));
const shFree=()=>SH_BOX.findIndex((_,i)=>!io['gl'+i].trim()&&!io['gn'+i].trim()&&!shPic('g'+i));
const shPrz=keep=>{const n=SH_BOX.filter((_,i)=>io['gl'+i].trim()||io['gn'+i].trim()||shPic('g'+i)).length;open(top_('景品から入れる')+`<p class="sub">押した順に、空いている枠へ入ります。いま ${n}/9</p>${shPrizes().map(p=>`<button class="note" data-a="shprzadd:${p.id}"><b class="rar ${p.rar}">${p.rar}</b><div><strong>${esc(p.name)}</strong><small>${esc(p.kind)}${p.cond?'・'+esc(p.cond):''}</small></div>${ic('plus')}</button>`).join('')||'<p>ぜんぶ入れました！</p>'}<button class="btn pri wide" data-a="close">できた</button>`,{keep})};
Object.assign(A,{
  async givego(){close();await A.studio();if(st.hidden)return;io??=iNew();io.kind='give';vInfo()},
  wview(v){setO(io,'wview',v,vInfo)},shfit(v){setO(io,'shfit',v,vInfo)},shprz(){shPrz()},
  async shprzadd(id){const p=pz(id),i=shFree();if(!p)return;if(i<0)return toast('9つの枠がうまったよ','入れかえるときは、枠の文字と画像を消してね','nod');io.shz.push(id);io['gl'+i]=(p.cond||'').slice(0,20);io['gn'+i]=p.name;
    for(const f of p.files){const b=await getFile(f.id).catch(()=>null);if(b?.type.startsWith('image/'))try{await shSet('g'+i,b,p.name);break}catch(e){console.warn(e)}}vInfo();shPrz(true)},
  shslot(k){const L=[...assets.values()].filter(a=>['OTHER','ART','DEC','CHAR'].includes(a.role)&&!a.v).reverse().slice(0,40),T=k==='ev'?[]:works.filter(w=>w.fmt!=='x45').slice(0,20),B=k==='ev'?[]:[...S.album].reverse().slice(0,20);
    open(top_(esc(shName(k))+'の画像')+`<label class="btn pri wide">${ic('img')}写真や画像をえらぶ<input class="vh" type="file" accept="image/png,image/jpeg,image/webp" data-shone="${k}"></label>${shPic(k)?`<button class="btn wide" data-a="shpick:${k}:">画像をはずす</button>`:''}${T.length||B.length?`<h2>つくった作品・サムネアルバム</h2><div class="ag">${T.map(w=>`<button class="as" data-a="shfrom:${k}:wk:${w.id}">${thumb(w)}${esc(w.name)}</button>`).join('')}${B.map(a=>`<button class="as" data-a="shfrom:${k}:al:${a.id}">${FI(a.file)}${esc(a.title)}</button>`).join('')}</div>`:''}${L.length?`<h2>素材ボックスから</h2><div class="ag">${L.map(a=>`<button class="as" data-a="shpick:${k}:${a.id}"><img alt="" loading="lazy" src="${url(a)}">${esc(a.name)}</button>`).join('')}</div>`:''}`)},
  shpick(k,id){io.shp[k]=id;close();vInfo()},
  async shfrom(k,t,id){try{const[b,n]=await shBlob(t,id);if(!b)throw new PackError('画像が見つかりません');await shSet(k,b,n);close();vInfo()}catch(e){oops(e)}}
});
// 予定から入れるときは、登録したサムネもいっしょに入れる
{const base=A.iweek;A.iweek=async()=>{base();if(!isSheet())return;for(let i=0;i<7;i++){const s=dayPlans(i).find(s=>s.thumb),a=s&&S.album.find(x=>x.id===s.thumb),b=a&&await getFile(a.file).catch(()=>null);if(b)try{await shSet('w'+i,b,a.title)}catch(e){console.warn(e)}}vInfo()}}
document.addEventListener('change',async e=>{const d=e.target.dataset;if(!d||!('shone' in d||'shall' in d))return;const fs=[...e.target.files].slice(0,20);e.target.value='';if(!fs.length)return;const ks='shone' in d?[d.shone]:shKeys().filter(k=>!shPic(k));let ng=0,over=0;
  for(const[i,f]of fs.entries()){if(i>=ks.length){over++;continue}try{await shSet(ks[i],f)}catch(x){console.warn(x);ng++}}
  if('shone' in d)close();vInfo();if(ng)toast(`${ng}枚は読めませんでした`,'PNG・JPEG・WebPの画像を選んでください','shake');else if(over)toast('枠の数より多かったよ',`空いていた${fs.length-over}つの枠に入れました`,'nod')});
