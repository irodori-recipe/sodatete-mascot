// 月間リザルト。IRIAMのライバーレポートのスクショに、窓のあいた枠を重ねる。スクショがなくても、数字を入れて作れる
// 窓の場所は、もとの絵の639×900での [横,縦,はば,高さ]。画像はその2倍で作る
const RS_W=1278,RS_H=1800,RS_WIN=[[228,18,179,42],[262,141,114,94],[59,263,520,123],[429,481,189,50],[429,570,190,50],[429,659,191,50],[429,748,191,51],[429,837,192,43]].map(b=>b.map(v=>v*2)),
  RS_BASE=[['snow','雪景色',[12,1,2]],['aut','もみじ',[11]],['hal','ハロウィン',[10]],['col','いろ'],['img','すきな背景']],RS_TX=[['t1','クラシック'],['t2','まるっこい'],['t3','レトロ'],['t4','スピード'],['','なし']],
  RS_VAL=[['bd','バッジ数','例：78'],['pt','応援ポイント','例：1338488'],['time','配信時間','例：49:07:34'],['com','コメント','例：22317'],['view','視聴人数','例：257']],RS_STAR=['#58a6e6','#5b78d6','#8a5bd6','#d668b4','#e0524f'];
// Palmuのライバーレポート。窓の場所は、もとの絵の950×1780での値。画像はその1.5倍で作る
const RS_PAL={p:'p',w:1425,h:2670,mask:'res-pmask',win:[[349,60,254,74],[383,299,180,111],[78,495,792,243],[693,859,229,57],[693,972,229,57],[691,1089,229,57],[691,1207,229,57],[691,1322,229,57],[691,1438,229,57],[690,1552,229,57],[691,1658,229,57]].map(b=>b.map(v=>v*1.5)),line:[1416,.12304],top:.2853,
    val:[['bd','ファンバッジ数','例：158'],['pt','ライブスコア','例：2926177'],['time','配信時間','例：118:26:24'],['com','コメント','例：144309'],['like','スーパーライク','例：4755'],['view','視聴人数','例：581'],['comn','コメント人数','例：408'],['folt','フォロワー','例：1314']]},
  RS_IRI={p:'',w:RS_W,h:RS_H,mask:'res-mask',win:RS_WIN,line:[923,178/RS_W],top:.209,val:RS_VAL},RL=()=>rkP()?RS_PAL:RS_IRI,RS_KEYS=[...new Set([...RS_VAL,...RS_PAL.val].map(v=>v[0]))];
let rs=null;
const rsNew=()=>{const d=new Date();if(d.getDate()<20)d.setDate(0);const ym=dayKey(d).slice(0,7),m=+ym.slice(5);return{app:RL().p,ed:[],ds:{on:1,c:'',op:.95,b:12,d:5,a:60},mode:'shot',shot:'',z:1,x:0,y:0,see:false,base:RS_BASE.find(b=>b[2]?.includes(m))?.[0]||'col',color:'PK',bg:'',tx:'t3',char:'',size:1,cx:.22,ym,rank:'',...Object.fromEntries([1,2,3,4,5].map(i=>['s'+i,''])),...Object.fromEntries(RS_KEYS.map(k=>[k,'']))}};
const rsNum=v=>/^\d{1,12}$/.test(v=String(v||'').trim().replace(/,/g,''))?(+v).toLocaleString('ja-JP'):v,rsYm=()=>/^\d{4}-\d{2}$/.test(rs.ym)?`${+rs.ym.slice(0,4)}年${+rs.ym.slice(5)}月`:'';
const rsStars=()=>[1,2,3,4,5].map(i=>String(rs['s'+i]).trim()),rsTotal=()=>{const L=rsStars();return L.some(Boolean)&&L.every(v=>/^\d*$/.test(v))?String(L.reduce((a,v)=>a+ +v,0)):''};
// 見せない項目は、窓をふさいで、項目の名前も消す。k='mask'は窓、k='tx'は文字を切りぬくためのもの
const rsHid=k=>S.rsoff.includes(k),rsOff=()=>RL().val.map(v=>v[0]).filter(rsHid);
function rsMask(k){const O=rsOff(),{p,w:RS_W,h:RS_H,win,mask,val}=RL(),src=()=>frArt(mask,'リザルトの窓','BASE',{w:RS_W,h:RS_H});if(!O.length)return k==='mask'?src():null;const key='res-'+p+k+'-'+O.join('.');
  if(!frMem.has(key))frMem.set(key,(async off=>{const c=document.createElement('canvas');c.width=RS_W;c.height=RS_H;const x=c.getContext('2d');x.fillStyle='#fff';if(k==='tx')x.fillRect(0,0,RS_W,RS_H);else{const b=await createImageBitmap((await src()).blob);x.drawImage(b,0,0,RS_W,RS_H);b.close()}
    val.forEach(([v],i)=>{if(!off.includes(v))return;const[a,y,w,h]=win[i+3];k==='tx'?x.clearRect(0,p?y-7:y,RS_W,h+(p?14:6)):x.fillRect(a-10,y-10,w+20,h+20)});
    const a={product:'TP-S000',color:'',word:'',slot:'',v:'FREE',group:'TP-S000|free-'+key,role:'BASE',name:k==='tx'?'リザルトの文字の形':'リザルトの窓',w:RS_W,h:RS_H,blob:await new Promise((r,n)=>c.toBlob(b=>b?r(b):n(new Error('mask'))))};a.id=await assetId(a.blob,a.group);return a})(O).catch(e=>{frMem.delete(key);throw e}));return frMem.get(key)}
async function resWork(keep,see){
  const{p:pal,w:RS_W,h:RS_H,win:RS_WIN,val}=RL(),w=newWork('free',rs.mode==='num'&&rsYm()?rsYm()+'のリザルト':'月間リザルト',[RS_W,RS_H]),art=(n,name)=>frArt('res-'+n,name,'BASE',{w:RS_W,h:RS_H}),M=await rsMask('mask'),use=[M],P=(...l)=>w.layers.push(...l),full=a=>({...placed(a,w),x:RS_W/2,y:RS_H/2,w:RS_W,h:RS_H,lock:true}),cut=l=>Object.assign(l,{mask:M.id,mk:[RS_W,RS_H]},see?{op:l.op*.45}:{});
  w.bg={t:'solid',a:'#ffffff',b:'#ffffff'};const shot=rs.mode==='shot'&&assets.get(rs.shot),bg=assets.get(rs.bg),ch=assets.get(rs.char);
  if(shot){const z=RS_W*rs.z;P({...placed(shot,w),role:'ART',w:z,h:z*shot.h/shot.w,x:RS_W*(.5+rs.x),y:RS_H*(.5+rs.y),lock:false})}
  if(rs.mode==='num'){await loadFor('0123456789年月日,:時間分ABCDS★'+val.map(v=>rs[v[0]]).join('')+rsStars().join(''),0);const T=(t,i,z,o={})=>{const[x,y,a,b]=RS_WIN[i];if(t)P(Tx(t,x+16,y,a-32,b,z,{font:0,fill:'#4a4850',...o}))},[x,y,a,b]=RS_WIN[2],c=a/5,q=pal?1.4:1;
    T(rsYm(),0,54);T(rs.rank,1,140,{fill:'#d9629f'});rsStars().forEach((v,i)=>{P(Bx('star',x+c*i+c/2-52*q,y+26*q,104*q,104*q,{fill:RS_STAR[i]}),Tx(String(i+1),x+c*i+c/2-30*q,y+44*q,60*q,76*q,46*q,{font:0,fill:'#ffffff'}),Tx(rsNum(v)||'0',x+c*i+10,y+146*q,c-20,80*q,58*q,{font:0,fill:'#4a4850'}))});
    val.forEach(([k],i)=>rsHid(k)||T(k==='bd'?rsNum(rs.bd)||rsNum(rsTotal()):rsNum(rs[k]),i+3,58,{align:'right'}))}
  // 枠。窓のところは切りぬいて、下の数字を見せる
  const own={snow:'雪景色',aut:'もみじ',hal:'ハロウィン'}[rs.base];if(own&&pal){const n='res-'+rs.base+(rs.base==='snow'?'':'2'),a=await frArt(n,'リザルト '+own,'BASE',{w:1278,h:1800}),W1=RS_H*.71;use.push(a);P(cut({...placed(a,w),x:W1/2-W1*{snow:.045,aut:.1,hal:.12}[rs.base],y:RS_H/2,w:W1,h:RS_H,lock:true}))}
  else if(own){const open=rs.base!=='snow'&&!rsOff().length,a=await art(rs.base+(rs.base==='snow'||open?'':'2'),'リザルト '+own);use.push(a);P(open?Object.assign(full(a),see?{op:.45}:{}):cut(full(a)))}
  else if(rs.base==='img'&&bg)P(cut(placed(bg,w)));
  else{const c=COLORS[rs.color][1];P(cut(Bx('box',0,0,RS_W,RS_H,{rad:0,fill:mixW(c,.12),fill2:mixW(c,.42),lock:true})));[[90,470,210],[1130,130,300],[640,1010,260],[130,1330,330],[840,1620,240],[330,150,150],[1190,820,170]].map(([x,y,d])=>[x*RS_W/1278,y*RS_H/1800,d*RS_W/1278]).forEach(([x,y,d])=>P(cut(Bx('circle',x-d/2,y-d/2,d,d,{fill:'#ffffff',op:.2,lock:true}))))}
  const ground=[...w.layers];
  if(!see){
    if(pal){const a=await art('pin','窓のかげ'),m=await rsMask('tx');use.push(a);if(m)use.push(m);P(Object.assign(full(a),m?{mask:m.id,mk:[RS_W,RS_H]}:{}))}
    if(ch){const l=placed(ch,w);await need({layers:[l]});Object.assign(l,{x:0,y:0});const[a,b,p,q]=ink(l),z0=Math.min(RS_H*(pal?.5:.57)/(q-b),RS_W*((q-b)/(p-a)<1.7?pal?.46:.42:.66)/(p-a)),z=z0*rs.size,top=RS_H-(q-b)*Math.min(z,z0);P(cut(Object.assign(l,{w:l.w*z,h:l.h*z,x:RS_W*rs.cx-(a+p)/2*z,y:top-b*z})))}
    if(rs.tx){const a=await art(pal?rs.tx.replace('t','p'):rs.tx,'リザルトの文字'),m=await rsMask('tx'),l=Object.assign(full(a),{role:'TX'},m?{mask:m.id,mk:[RS_W,RS_H]}:{});use.push(a);if(m)use.push(m);
      if(pal){if(rs.ed.length)l.ed=rs.ed.map(e=>({...e}));const{on,...D}=rs.ds;if(on){let c=D.c;if(!c){const g={...w,layers:ground};await frUse(use);await need(g);c=rs.auto=shadeFrom(l,g)||'#3a1f3d';const i=$('#wzs [data-x=dsc]');if(i)i.value=c}l.ds={...D,c}}}
      P(l)}}
  await frUse(use,keep);return w}
// ---- 画面
function vRes(){view='res';W=null;if(rs?.app!==RL().p)rs=rsNew();const val=RL().val;for(const k of['shot','char','bg'])if(!assets.has(rs[k]))rs[k]='';const y=$('#wzs')?.scrollTop||0,S_=assets.get(rs.shot),shot=rs.mode==='shot',bgs=[...assets.values()].filter(a=>a.role==='BG'&&!a.v).reverse().slice(0,40),R=(t,k,a,b,v,s)=>`<label class="rg"><span>${t}</span><input type="range" data-i="${k}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`,has=rpS().some(r=>r.date.startsWith(rs.ym))||S.badges.some(b=>b.ym===rs.ym);
  if(!S_)rs.see=false;
  st.innerHTML=`<div class="ed">${head('月間リザルト')}<div class="cvw"><img id="rp" class="${shot&&S_?'drag':''}" alt="できあがりの見本" ${prevKey==='res'?`src="${rwU}"`:'hidden'}></div><div id="wzs">
  <h2>数字の入れ方</h2>${CH('rsmode',[['shot','スクショを重ねる'],['num','自分で入れる']],rs.mode)}
  ${shot?`<label class="btn wide ${S_?'':'pri'}">${ic('img')}${S_?'スクショを入れかえる':'ライバーレポートのスクショをえらぶ'}<input class="vh" type="file" accept="image/png,image/jpeg,image/webp" data-rsshot="1"></label>${S_?`<div class="card">${R('大きさ','z',.5,2.5,rs.z,.005)}${R('左右','x',-.6,.6,rs.x,.002)}${R('上下','y',-1.2,1.2,rs.y,.002)}<button class="btn wide" data-a="rssee" aria-pressed="${rs.see}">${ic(rs.see?'eye':'hide')}${rs.see?'枠をもとにもどす':'枠をすかして合わせる'}</button><button class="btn wide" data-a="rsfit">${ic('wand')}位置を自動で合わせる</button><p class="sub">見本を指で動かしても、位置を変えられます。2本の指で、大きさも変わります。</p></div>`:`<p class="sub">${rkP()?'Palmuの「ライバーレポート」で「月」を開いて、月とランクからフォロワーまでが':'IRIAMの「ライバーレポート」を開いて、月とランクから視聴人数までが'}写るようにスクショしてください。位置は自動で合わせます。</p>`}`
  :`<label class="btn wide pri">${ic('wand')}<span>スクショから数字を読み取る</span><input class="vh" type="file" accept="image/png,image/jpeg,image/webp" data-rsocr="1"></label><p class="sub">「ライバーレポート」のスクショをえらぶと、数字が入ります。読み取りはこの端末の中だけで行います。</p>${IN('月','ym',rs.ym,'type="month"')}${has?`<button class="btn wide" data-a="rsrep">${ic('chart')}「レポート」の記録から入れる</button>`:''}<b>最高ランク</b><div class="wr">${rkL().map(r=>`<button data-a="rsrank:${r}" aria-pressed="${rs.rank===r}">${r}</button>`).join('')}</div><b>バッジの数（★1〜★5）</b><div class="rs5">${[1,2,3,4,5].map(i=>`<label class="field">★${i}<input data-i="s${i}" inputmode="numeric" maxlength="6" value="${esc(rs['s'+i])}" placeholder="0"></label>`).join('')}</div><button class="btn wide" data-a="rsbadge">${ic('chart')}この月のバッジの数を記録する</button>${val.filter(v=>!rsHid(v[0])).map(([k,t,p])=>IN(t+(k==='bd'?'（空らんなら自動で合計）':''),k,rs[k],`maxlength="14" ${k==='time'?'':'inputmode="numeric"'} placeholder="${p}"`)).join('')}`}
  <h2>見せる項目</h2><div class="chips wrap">${val.map(([k,t])=>`<button data-a="rshide:${k}" aria-pressed="${!rsHid(k)}">${ic(rsHid(k)?'hide':'eye')}${t}</button>`).join('')}</div><p class="sub">押すと、見せる・見せないを切りかえられます。見せない項目は、画像に入りません。</p>
  <h2>枠のデザイン</h2><div class="hs">${RS_BASE.map(([k,t])=>`<button class="as" data-a="rsbase:${k}" aria-pressed="${rs.base===k}">${k==='col'?`<i class="rsc" style="--c:${COLORS[rs.color][1]}"></i>`:k==='img'?`<i class="rsc no">${ic('img')}</i>`:`<img class="rsi" alt="" src="${frSrc('res-'+k)}">`}${t}</button>`).join('')}</div>
  ${rs.base==='col'?dots(new Set(Object.keys(COLORS).filter(c=>c!=='WH')),rs.color,'rscol'):''}${rs.base==='img'?`<div class="hs">${file('img',ic('plus')+'追加','as addc','data-role="BG"')}${bgs.map(a=>`<button class="as" data-a="rsbg:${a.id}" aria-pressed="${rs.bg===a.id}"><img alt="" loading="lazy" src="${url(a)}">${esc(a.name)}</button>`).join('')}</div><p class="sub">どんな画像でも、数字の窓は自動であきます。</p>`:''}
  <h2>文字の形</h2>${CH('rstx',RS_TX,rs.tx)}${rkP()&&rs.tx?rsFx():''}
  <h2>立ち絵（なくてもOK）</h2>${pickChars(rs.char,'rschar','rsbuddy')}${rs.char?R('大きさ','size',.4,2.6,rs.size,.01)+R('左右','cx',0,1,rs.cx,.005):''}${srcLink('result')}</div><div class="wzb"><button class="btn" data-a="rsedit">こまかく直す</button><button class="btn pri" data-a="rsok">これで完成！</button></div></div>`;$('#wzs').scrollTop=y;rsPrev();rsDrag()}
// 文字のふちとかげ。かげの色は、えらぶまで背景に合わせて変わる
const rsFx=()=>pFx({ed:rs.ed,ds:rs.ds.on?{...rs.ds,c:rs.ds.c||rs.auto||'#3a1f3d'}:null},950).replace(/data-e=/g,'data-x=').replace(/data-a="(sedgex|sedge|sshadec|sshade)/g,'data-a="r$1').replace('data-a="rsshadec"',`data-a="rsshadec" aria-pressed="${!rs.ds.c}"`).replace('背景になじむ色にする','背景に合わせた色');
st.addEventListener('input',e=>{const k=e.target.dataset.x,v=e.target.value;if(!k||view!=='res')return;if(k.startsWith('ed'))rs.ed[+k[2]][k[3]]=k[3]==='c'?v:+v;else{const q=k.slice(2);rs.ds[q]=q==='c'?v:+v;if(q==='c')$('[data-a=rsshadec]').setAttribute('aria-pressed',false)}rsPrev(60)});
const rsPrev=(wait=0)=>livePrev(()=>resWork(0,rs.see),'res',wait);
function rsDrag(){const c=$('#rp'),bx=c?.parentElement,T=new Map();let g=null;if(!c?.classList.contains('drag'))return;
  const mid=()=>{const p=[...T.values()];return p.length<2?{x:p[0][0],y:p[0][1],d:0}:{x:(p[0][0]+p[1][0])/2,y:(p[0][1]+p[1][1])/2,d:Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])}},start=()=>g=T.size?{...mid(),ox:rs.x,oy:rs.y,oz:rs.z}:null,lim=(v,a)=>Math.max(-a,Math.min(a,v));
  bx.onpointerdown=e=>{e.preventDefault();bx.setPointerCapture(e.pointerId);T.set(e.pointerId,[e.clientX,e.clientY]);start()};
  bx.onpointermove=e=>{if(!T.has(e.pointerId)||!g)return;T.set(e.pointerId,[e.clientX,e.clientY]);const r=c.getBoundingClientRect(),m=mid();
    // 2本指のときは、指のまんなかを中心に大きくする
    const z=g.d&&m.d?Math.max(.5,Math.min(2.5,g.oz*m.d/g.d)):g.oz,k=z/g.oz,px=(g.x-r.left)/r.width-.5,py=(g.y-r.top)/r.height-.5;rs.z=z;rs.x=lim(px-(px-g.ox)*k+(m.x-g.x)/r.width,.6);rs.y=lim(py-(py-g.oy)*k+(m.y-g.y)/r.height,1.2);
    for(const q of['x','y','z']){const i=$(`#wzs [data-i=${q}]`);if(i)i.value=rs[q]}rsPrev(16)};
  bx.onpointerup=bx.onpointercancel=e=>{T.delete(e.pointerId);start()}}
// 数字の行を分ける線は、同じ間かくでならぶ。その5本を右はしで見つけて、窓に合わせる。[横はばを1としたときの、1本めの高さ, 間かく]
function rsLines(b){const w=900,h=Math.round(b.height*w/b.width),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0,w,h);const d=x.getImageData(872,0,22,h).data,m=[],L=[];
  for(let y=0;y<h;y++){let s=0;for(let i=0;i<22;i++)s+=d[(y*22+i)*4+1];m.push(s/22)}
  for(let y=4;y<h-4;y++){const o=(m[y-4]+m[y+4])/2;if(o-m[y]>7&&m[y]<=m[y-1]&&m[y]<m[y+1])L.push(y)}
  if(rkP()){for(const a of L.reverse())for(const n of L){const p=n-a;if(p<w*.08||p>w*.18)continue;const t=[2,3,4].map(i=>L.find(y=>Math.abs(y-a-p*i)<=p*.06));if(t.every(Boolean))return[a/w,(t[2]-a)/4/w]}return null}
  for(const a of L)for(const n of L){const p=n-a;if(p<w*.05||p>w*.22)continue;const t=[2,3,4].map(i=>L.find(y=>Math.abs(y-a-p*i)<=p*.08));if(t.every(Boolean)&&L.some(y=>a-y>p*.2&&a-y<p*.5))return[a/w,(t[2]-a)/4/w]}
  return null}
function rsFit(b){const{w:RS_W,h:RS_H,line,top}=RL(),f=rsLines(b),r=b.height/b.width*RS_W,z=f?line[1]/f[1]:1,ok=!!f&&z>.7&&z<1.3;Object.assign(rs,ok?{z,x:-(z-1)/4,y:(line[0]-f[0]*RS_W*z+r*z/2)/RS_H-.5}:{z:1,x:0,y:r>RS_H*1.12?(r/2-top*RS_W)/RS_H-.5:0});return ok}
const rsSaid=ok=>ok?toast('ぴったり合わせたよ','ずれていたら、指で動かしてね','jump'):toast('位置を合わせてね','見本を指で動かすと、数字が窓に入るよ','tilt');
async function rsShot(f){let b=await createImageBitmap(f);const fit=rsFit(b);const k=Math.min(1,2600/Math.max(b.width,b.height)),w=Math.round(b.width*k),h=Math.round(b.height*k);let blob=f;if(k<1){const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,0,0,w,h);blob=await new Promise(r=>c.toBlob(r,'image/webp',.95))}b.close();
  const a={product:'',color:'',word:'',slot:'',group:'',role:'OTHER',name:'ライバーレポートのスクショ',w,h,blob:new Blob([await blob.arrayBuffer()],{type:blob.type})};await register([a],null);rs.shot=a.id;rs.see=false;return fit}
st.addEventListener('input',e=>{const k=e.target.dataset.i;if(!k||view!=='res')return;rs[k]=e.target.type==='range'?+e.target.value:e.target.value;rsPrev(e.target.type==='range'?30:150)});
st.addEventListener('change',async e=>{if(view!=='res')return;if(e.target.dataset.i==='ym'){if(!e.target.value)rs.ym=rsNew().ym;return vRes()}if(!('rsshot' in e.target.dataset))return;const f=e.target.files[0];e.target.value='';if(f)try{const ok=await rsShot(f);vRes();rsSaid(ok)}catch(x){oops(x,'画像を読めませんでした')}});
const rsSet=(k,v)=>{rs[k]=v;vRes()},rsReady=()=>rs.mode==='num'||assets.has(rs.shot)?1:toast('スクショを入れてね','「自分で入れる」なら、スクショなしでも作れるよ','tilt');
Object.assign(A,{
  sres(){vRes()},async resgo(){close();await A.studio();if(!st.hidden)vRes()},rsmode(v){rsSet('mode',v)},async rsfit(){try{const b=await bmp(rs.shot),ok=rsFit(b);vRes();rsSaid(ok)}catch(e){oops(e)}},rssee(){rsSet('see',!rs.see)},rsrank(r){rsSet('rank',rs.rank===r?'':r)},rsedge(){rs.ed.push({c:EDC[rs.ed.length],w:9});vRes()},rsedgex(i){rs.ed.splice(+i,1);vRes()},rsshade(){rs.ds.on=rs.ds.on?0:1;vRes()},rsshadec(){rs.ds.c='';vRes()},rshide(k){S.rsoff=RS_KEYS.filter(v=>(v===k)!==rsHid(v));save();vRes()},rsbase(k){rsSet('base',k)},rscol(c){rsSet('color',c)},rsbg(id){rsSet('bg',id)},rstx(k){rsSet('tx',k||'')},rschar(id){rsSet('char',rs.char===id?'':id)},
  async rsbuddy(){try{rsSet('char',(await buddy()).id)}catch(e){oops(e)}},
  rsrep(){const L=rpS().filter(r=>r.date.startsWith(rs.ym)),sum=k=>L.some(r=>r[k]!=='')?L.reduce((a,r)=>a+(+r[k]||0),0):'',m=sum('min'),top=Math.max(...L.map(r=>rkL().indexOf(r.rank)));if(sum('pt')!=='')rs.pt=String(sum('pt'));if(sum('com')!=='')rs.com=String(sum('com'));if(rkP()&&sum('like')!=='')rs.like=String(sum('like'));if(m!=='')rs.time=`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;if(top>=0)rs.rank=rkL()[top];const b=S.badges.find(b=>b.ym===rs.ym);if(b){b.s.forEach((v,i)=>{if(v!=='')rs['s'+(i+1)]=String(v)});const n=bgSum(b);if(n!=='')rs.bd=String(n)}vRes();toast(L.length?`${L.length}日ぶんの記録を入れたよ`:'バッジの記録を入れたよ',(b?'':'バッジと')+(rkP()?'人数とフォロワーは、自分で入れてね':'視聴人数は、自分で入れてね'),'nod')},
  rsbadge(){const L=rsStars(),n=v=>/^\d+$/.test(v=String(v||'').replace(/,/g,'').trim())?+v:'';st.hidden=true;bgOpen({ym:rs.ym,star:L.some(Boolean)?L.map(n):null,bd:n(rs.bd)})},
  rsedit(){if(rsReady())editNow(()=>resWork(1))},rsok(){if(rsReady())doneNow(()=>resWork(1))}
});
