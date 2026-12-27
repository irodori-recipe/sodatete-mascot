// 返礼品づくり。販売素材「返礼品セット」と同じ6種類（壁紙は2サイズ）を、えらぶだけで作る
const RW_F=['ring','header','xheader','wall','wallhd','cheki','brom'],RW_TEXT=['cheki','brom','wall','wallhd'],RW_OUT={ring:2,header:1};
const RW_STACK=[['in','はさむ','フレームの中におさまるよ'],['pop','とびだす','上のほうだけ、フレームの前に出るよ'],['on','のせる','フレームのいちばん前に立つよ']];
let rw=null,rwT,rwN=0,rwU='',rwDone=null;
const near=(a,f)=>Math.abs(a.w/a.h/(FMT[f].w/FMT[f].h)-1)<.02;
const rwSets=()=>{const m=new Map();for(const a of assets.values())if(a.product?.startsWith('RW')&&['BG','FG','RING'].includes(a.role))m.set(a.product,pname(a.product));return[...m]};
const rwPart=(set,f,role)=>set?[...assets.values()].filter(a=>a.product===set&&a.role===role&&near(a,f)).sort((a,b)=>b.w-a.w||b.at-a.at)[0]:null;
const rwHas=(set,f)=>f==='ring'?!!rwPart(set,f,'RING'):!!(rwPart(set,f,'BG')||rwPart(set,f,'FG'));
const rwOpt=f=>rw.o[f]??={size:1,crop:f.startsWith('wall')?'full':'bust',pos:f.endsWith('header')?'r':'c',cut:.5};
const mixW=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+255*k).toString(16).padStart(2,'0')).join('');
const mixK=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)).toString(16).padStart(2,'0')).join('');
// フレームの、すけている窓の範囲。飾りのすき間につられないように、広く空いている行と列だけを数える
const winCache=new Map();
function windowOf(w){
  if(w.fmt==='ring'){const r=ringClip(w);return{x:w.w/2-r,y:w.h/2-r,w:r*2,h:r*2}}
  return holeOf(w)}
function holeOf(w){
  const f=frameOf(w);
  if(!f)return w.fmt==='cheki'&&w.frame!==false?{...CHEKI}:{x:0,y:0,w:w.w,h:w.h};
  if(!winCache.has(f.a)){const n=96,c=mctx.canvas;c.width=c.height=n;mctx.drawImage(ready.get(f.a),0,0,n,n);const d=mctx.getImageData(0,0,n,n).data,seen=new Uint8Array(n*n);let best=[];
    for(let s=0;s<n*n;s++)if(!seen[s]&&d[s*4+3]<40){const q=[s];seen[s]=1;for(let i=0;i<q.length;i++){const p=q[i],x=p%n;for(const[t,ok]of[[p-1,x>0],[p+1,x<n-1],[p-n,p>=n],[p+n,p<n*n-n]])if(ok&&!seen[t]&&d[t*4+3]<40){seen[t]=1;q.push(t)}}if(q.length>best.length)best=q}
    const row=Array(n).fill(0),col=Array(n).fill(0);for(const p of best){row[p/n|0]++;col[p%n]++}const span=a=>{const m=Math.max(...a)*.4,i=a.findIndex(v=>v>=m);return[i/n,(a.findLastIndex(v=>v>=m)+1)/n]};
    const m=new Uint8Array(n*n);for(const p of best)m[p]=1;winCache.set(f.a,{r:best.length>n*n*.04?[...span(col),...span(row)]:[0,1,0,1],m})}
  const[a,b,p,q]=winCache.get(f.a).r;return{x:f.x+(a-.5)*f.w,y:f.y+(p-.5)*f.h,w:(b-a)*f.w,h:(q-p)*f.h}}
const frameOf=w=>w.layers.filter(l=>l.role===(w.fmt==='ring'?'RING':'FG')&&!l.hide&&ready.has(l.a)).at(-1);
// 左右のそのあたりだけで見た、窓の上と下。飾りでふさがっている場所ならnull
function windowAt(w,cx,half){const f=frameOf(w);if(!f)return null;holeOf(w);const n=96,{m}=winCache.get(f.a),at=x=>Math.max(0,Math.min(n-1,Math.floor(((x-f.x)/f.w+.5)*n))),T=[],B=[],a=at(cx-half),b=at(cx+half),mid=L=>L.sort((x,y)=>x-y)[L.length>>1];
  for(let x=a;x<=b;x++){let s=-1,t=0,h=0;for(let y=0;y<=n;y++)if(y<n&&m[y*n+x]){if(s<0)s=y}else if(s>=0){if(y-s>h){h=y-s;t=s}s=-1}if(h>n*.2){T.push(t);B.push(t+h)}}
  if(T.length<(b-a+1)*.6)return null;const t=mid(T)/n,e=mid(B)/n,Y=v=>f.y+(v/n-.5)*f.h;return{y:f.y+(t-.5)*f.h,h:(e-t)*f.h,lo:Y(B[B.length*.15|0]),hi:Y(B[B.length*.9|0])}} // lo=いちばん浅い下、hi=いちばん深い下
// ふちの外がわが透明なフレームは、立ち絵がその外にはみ出さないように囲いを作る
const rimCache=new Map();
function rimOf(w){const f=frameOf(w);if(!f||w.fmt==='ring')return null;
  if(!rimCache.has(f.a)){const n=300,c=mctx.canvas;c.width=c.height=n;mctx.drawImage(ready.get(f.a),0,0,n,n);const d=mctx.getImageData(0,0,n,n).data,side=at=>{const L=[];for(let i=n*.12|0;i<n*.88;i+=3){let k=0;while(k<n*.06&&d[at(i,k)*4+3]<200)k++;L.push(k)}const v=L.sort((a,b)=>a-b)[L.length*.85|0];return v<1||v>=n*.06?0:(v+1.5)/n};
    rimCache.set(f.a,[side((i,k)=>i*n+k),side((i,k)=>k*n+i),side((i,k)=>i*n+n-1-k),side((i,k)=>(n-1-k)*n+i)])}
  const[a,b,p,q]=rimCache.get(f.a);if(!(a||b||p||q))return null;const x=f.x-f.w/2,y=f.y-f.h/2;return[a?x+a*f.w:-9e4,b?y+b*f.h:-9e4,p?x+f.w*(1-p):9e4,q?y+f.h*(1-q):9e4]}
// ヘッダーの立ち位置。えらんでいないときは、フレームの窓に合わせる
function headSpot(w,o){const f=frameOf(w),V=windowOf(w);let cx=w.w*{l:.2,c:.5,r:.8}[o.pos];if(f&&!o.moved){cx=V.x+V.w/2;if(V.w>w.w*.4){const n=96,{m}=winCache.get(f.a),px=x=>Math.round(((x-f.x)/f.w+.5)*n),r=8;let top=-1e9; // 広い窓では、いちばん飾りのない所に立つ
    for(let i=px(V.x)+r;i<=px(V.x+V.w)-5;i++){let s=0;for(let y=0;y<n;y++)for(let x=i-r;x<=i+r;x++)s+=(m[y*n+x]||0)*(y<n*.55?3:1);s-=Math.abs(i-px(V.x+V.w*.72))*2;if(s>top){top=s;cx=f.x+(i/n-.5)*f.w}}}}else if(f&&V.w<w.w*.4&&Math.abs(V.x+V.w/2-cx)<w.w*.12)cx=V.x+V.w/2;
  const half=w.w*.07,A=windowAt(w,cx,half);return{cx,ok:!f||!!A,pos:cx<w.w*.38?'l':cx<w.w*.62?'c':'r',win:f?{x:cx-w.w*.16,w:w.w*.32,y:A?.y??V.y,h:A?.h??V.h}:null}}
// 文字をのせやすい、模様のしずかな場所を、窓の下からさがす。fit(幅,高さ)がいちばん大きくなる四角を返す
const quietSpot=(w,top,fit)=>[120,190].map(n=>quietIn(w,top,fit,n)).reduce((a,b)=>!a||b&&b.s>a.s*1.05?b:a);
function quietIn(w,top,fit,nx){const ny=Math.round(nx*w.h/w.w),c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),u=w.w/nx;c.width=nx;c.height=ny;x.imageSmoothingQuality='high';x.scale(1/u,1/u);for(const l of w.layers)if(['BG','FG'].includes(l.role))paintLayer(x,l);const d=x.getImageData(0,0,nx,ny).data,lm=i=>d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11,dif=(i,j)=>Math.abs(lm(i)-lm(j)),H=Array(nx).fill(0);let best=null;
  for(let y=Math.ceil(top/u);y<ny*.985;y++){for(let i=0;i<nx;i++){const p=y*nx+i;H[i]=i>nx*.04&&i<nx*.96&&d[p*4+3]>200&&dif(p,p+1)<30&&dif(p,p-nx)<30?H[i]+1:0}
    for(let i=0;i<nx;i++){let h=1e3;for(let j=i;j<nx&&H[j]>1;j++){h=Math.min(h,H[j]);const s=fit((j-i+1)*u,(h+.8)*u);const g=s*(1-1.2*Math.abs((i+j+1)/2/nx-.5));if(!best||g>best.g*1.01)best={s,g,x:i*u,y:(y-h+1)*u,w:(j-i+1)*u,h:h*u}}}}
  if(best){const p=(Math.round((best.y+best.h/2)/u)*nx+Math.round((best.x+best.w/2)/u))*4;best.lum=(d[p]*.3+d[p+1]*.59+d[p+2]*.11)/255}return best}
// 腰や胸で切れている絵かどうか。切れ目が窓の中に見えないよう、下まで届かせる
const footCache=new Map();
function flatFoot(l){if(!footCache.has(l.a)){const n=200,c=mctx.canvas,[a,,p,q]=ink({...l,x:0,y:0,flip:false}),at=y=>{let s=0;for(let x=0;x<n;x++)if(d[(y*n+x)*4+3]>120)s++;return s};c.width=c.height=n;mctx.drawImage(ready.get(l.a),0,0,n,n);const d=mctx.getImageData(0,0,n,n).data,e=Math.min(n-1,Math.round((q/l.h+.5)*n)-1),wd=(p-a)/l.w*n,s=at(e-2);footCache.set(l.a,s>wd*.4&&s>at(e-10)*.85)}return footCache.get(l.a)}
function putChar(w,l,o){ // 立ち絵の透明な余白をのぞいて、窓に合わせる
  Object.assign(l,{x:0,y:0,r:0});const[a,b,p,q]=ink(l),iw=p-a,ih=q-b,cutoff=o.crop!=='full'&&flatFoot(l)&&ih/iw<1.9;
  if(o.mini){const k=Math.min(w.h*.42/ih,w.w*.42/iw)*o.size;l.w*=k;l.h*=k;l.x={l:w.w*.02-a*k,c:w.w/2-(a+p)/2*k,r:w.w*.98-p*k}[o.pos];l.y=w.h*.98-q*k;return 1} // リングの上に、ちいさくのせる
  let V=o.win||windowOf(w);const cutFull=o.crop==='full'&&V.hi&&flatFoot(l);if(cutFull)V={...V,h:V.hi-V.y};const tall=ih/iw,part=o.crop==='full'?1:cutoff?.56:tall>1.9?.5:tall>1.45?.68:1;
  let k=Math.min(V.h*(o.crop==='full'?.96:.94)/(ih*part),V.w*(cutoff?1.45:part<1?1.3:cutFull?1.12:1)/iw)*o.size;if(cutoff)k=Math.max(k,V.h*.97/ih);l.w*=k;l.h*=k;
  const cx=o.cx??(w.fmt.endsWith('header')?w.w*{l:.2,c:.5,r:.8}[o.pos]:V.x+V.w*{l:.3,c:.5,r:.7}[o.pos]);l.x=cx-(a+p)/2*k;l.y=part<1||o.crop==='bust'?V.y+V.h*.06-b*k:V.y+V.h*1.01-q*k;
  return Math.max(.05,Math.min(.99,(V.y+V.h*o.cut-(l.y-l.h/2))/l.h))}
const frontOf=w=>w.fmt==='ring'||w.fmt==='cheki'&&w.frame!==false||w.layers.some(l=>l.role==='FG'&&!l.hide);
const stackOf=l=>!l.pop?'in':l.pop===1?'on':'pop';
async function rwWork(f){
  const o=rwOpt(f),set=rwHas(rw.set,f)?rw.set:'',col=set?SEASONS[set]?.[1]||'PK':rw.color,hex=COLORS[col][1],w=newWork(f,(rw.name?rw.name+' ':'')+FMT[f].name);w.ring={...w.ring,a:hex,b:mixW(hex,.45)};
  const mini=f==='ring'&&rw.stack==='on';if(f!=='ring'||rw.char&&!mini)w.bg={t:'grad',a:mixW(hex,.8),b:mixW(hex,.45)};
  for(const r of['BG','FG','RING']){const a=(r==='RING')===(f==='ring')&&rwPart(set,f,r);if(a){w.layers.push(placed(a,w));if(r==='RING')w.ring.on=false;if(r==='FG')w.frame=false}}
  const ch=assets.get(rw.char);let l;if(ch){l=placed(ch,w);insert(w,l)}await need(w);
  if(l){const hd=f.endsWith('header')&&headSpot(w,o),V0=windowOf(w),A0=!hd&&!mini&&(f!=='ring'||rw.stack==='in')&&windowAt(w,V0.x+V0.w/2,f==='ring'?V0.w*.16:w.w*.12),A1=A0&&f.startsWith('wall')&&windowAt(w,w.w/2,w.w*.36),rim=rimOf(w),cut=putChar(w,l,{...o,mini,...(hd?{cx:hd.cx,win:hd.win}:A0?{win:{...V0,y:A0.y,h:f==='ring'?V0.y+V0.h-A0.y:A0.h,hi:A1?.hi}}:{}),pos:mini&&o.pos==='c'&&!o.moved?'r':o.pos});l.pop=rw.stack==='on'?1:rw.stack==='pop'?cut:0;if(rim)l.box=rim;o.spot=hd;
    if(l.pop===1&&!mini&&frameOf(w)&&flatFoot(l)&&ink(l)[3]<w.h*.99){const V=windowAt(w,l.x,w.w*.07)||windowOf(w);l.pop=Math.max(.05,Math.min(.98,(V.y+V.h*.97-(l.y-l.h/2))/l.h))}} // 切れ目だけは、フレームの飾りの後ろにかくす
  if(RW_TEXT.includes(f)&&(rw.name||rw.msg)){const fr=frameOf(w),V=windowOf(w),low=(w.h-V.y-V.h)/w.h,sign=f==='cheki',dark=mixK(hex,.35),big=w.w*.1,sub=w.w*.062,mk=(t,z,x,y,lite)=>({id:uid(),kind:'text',role:'TX',text:t,font:5,size:z,fill:lite?'#ffffff':dark,stroke:lite?mixK(hex,.4):'#ffffff',sw:Math.round(z*(lite?.15:.12)),align:'center',x,y,r:0,op:1,lock:false,hide:false}),wide=(t,z)=>t?textBox(mk(t,z,0,0)).w:0;
    let L=[[rw.name,big],[rw.msg,sub]].filter(x=>x[0]);mctx.font=ff(mk('あ',big,0,0));await document.fonts.load(mctx.font,rw.name+rw.msg).catch(()=>{});
    const put=(L,cx,y,max,lite,k=1)=>{for(const[t,z]of L){const q=z*k*Math.min(1,max/(wide(t,z)*k));w.layers.push(mk(t,q,cx,y+q*.65,lite));y+=q*1.3}},high=L=>L.reduce((n,x)=>n+x[1]*Math.min(1,w.w*.84/wide(...x))*1.3,0);
    if(fr&&f!=='wall'&&f!=='wallhd'&&(sign||!(l?.pop===1&&ink(l)[3]>w.h*.9))){const top=V.y+V.h,W2=Math.max(...L.map(x=>wide(...x))),H2=L.reduce((n,x)=>n+x[1]*1.25,0),z0=L[0][1],m0=big*.72,W1=wide(rw.name,big)+wide(rw.msg,m0)+big*.5,cen=(b,tw)=>Math.max(b.x+tw/2,Math.min(b.x+b.w-tw/2,w.w/2));
      const two=quietSpot(w,top,(a,h)=>Math.min(1,a*.94/W2,h/H2)),row=L.length>1&&quietSpot(w,top,(a,h)=>Math.min(1,a*.94/W1,h/(big*1.15)));
      if(row&&row.s>=.42&&row.s*big>(two?.s||0)*z0){const k=row.s,cx=cen(row,W1*k),y=row.y+row.h/2,a=wide(rw.name,big)*k,b=wide(rw.msg,m0)*k,x=cx-W1*k/2,lite=row.lum<.6;w.layers.push(mk(rw.name,big*k,x+a/2,y,lite),mk(rw.msg,m0*k,x+W1*k-b/2,y,lite));L=[]}
      else if(two&&two.s>=.45){put(L,cen(two,W2*two.s),two.y+two.h/2-L.reduce((n,x)=>n+x[1]*1.3,0)*two.s/2,two.w,two.lum<.6,two.s);L=[]}
      else{const[t,z]=L[0],one=quietSpot(w,top,(a,h)=>Math.min(1,a*.94/wide(t,z),h/(z*1.15)));if(one&&one.s*z>=w.w*.03){put([L[0]],cen(one,wide(t,z)*one.s),one.y+one.h/2-z*one.s*.65,one.w,one.lum<.6,one.s);L=L.slice(1)}}}
    if(L.length){const H=high(L),A=windowAt(w,w.w/2,w.w*.24);if(fr){let b=(A?.lo??V.y+V.h)-w.h*.012;const W=Math.min(w.w*.84,V.w*.94);for(const[t,z]of[...L].reverse()){const x=Tx(t,w.w/2-W/2,0,W,z*2.8,z,{...mk(t,z,0,0,true),lines:2}),n=x.text.split('\n').length,h=x.size*(n*1.24+.06);x.y=b-h/2;b-=h;w.layers.push(x)}} // 窓の下のほうに。長いときは2行に
      else put(L,w.w/2,(sign&&low>.1?(V.y+V.h+w.h)/2:w.h*(sign?.88:f==='brom'?.8:.74))-H/2,w.w*.84,!sign)}}
  return w}
const rwPrev=wait=>{const f=rw.f;livePrev(async()=>{const w=await rwWork(f),s=rwOpt(f).spot;if(s&&rw.f===f){document.querySelectorAll('[data-a^="rwpos:"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='rwpos:'+s.pos));const n=$('#rwhid');if(n)n.hidden=s.ok||rw.stack==='on'}return w},f,wait)};let prevKey='';
function livePrev(mk,key,wait=0){clearTimeout(rwT);const me=++rwN;rwT=setTimeout(async()=>{try{const w=await mk(),k=760/Math.max(w.w,w.h),b=await bake(w,Math.round(w.w*k),Math.round(w.h*k));if(me!==rwN||!$('#rp'))return;URL.revokeObjectURL(rwU);prevKey=key;$('#rp').src=rwU=URL.createObjectURL(b);$('#rp').hidden=false;$('#rp').decode().catch(()=>{}).then(()=>{if(me===rwN)gvDraw(w)})}catch(e){oops(e,'見本を作れませんでした')}},wait)}
function vRew(){
  view='rew';W=null;const sets=rwSets();rw??={f:'cheki',set:sets[0]?.[0]||'',color:'PK',char:'',stack:'in',name:'',msg:'',o:{},seen:sets.length};
  if(rw.set&&!sets.some(s=>s[0]===rw.set))rw.set='';if(sets.length>rw.seen)rw.set=sets.at(-1)[0];rw.seen=sets.length;if(!assets.has(rw.char))rw.char='';
  const f=rw.f,o=rwOpt(f),has=rwHas(rw.set,f),chars=[...assets.values()].filter(a=>a.role==='CHAR').reverse(),y=$('#wzs')?.scrollTop||0,ch=(a,L,v)=>`<div class="chips">${L.map(([k,t])=>`<button data-a="${a}:${k}" aria-pressed="${k===v}">${t}</button>`).join('')}</div>`,rg=(t,k,a,b,v)=>`<label class="rg"><span>${t}</span><input type="range" data-r="${k}" min="${a}" max="${b}" step=".01" value="${v}"></label>`;
  st.innerHTML=`<div class="ed">${head('かんたん返礼品')}<div class="cvw"><div class="gvw"><img id="rp" alt="できあがりの見本" ${rwU&&prevKey===f?`src="${rwU}"`:'hidden'}><canvas id="gv" hidden></canvas></div>${guideB(f)}</div><div id="wzs"><h2>つくるもの</h2><div class="wr">${RW_F.map(k=>`<button data-a="rwf:${k}" aria-pressed="${f===k}">${FMT[k].name}</button>`).join('')}</div>
  <h2>素材セット</h2>${ch('rwset',[...sets.map(([k,n])=>[k,esc(n.replace(/ 返礼品$/,''))]),['','いろだけ']],rw.set)}${rw.set&&!has?`<p class="sub">このセットに「${FMT[f].name}」は入っていないので、いろだけで作ります。</p>`:''}${rw.set&&has?'':dots(new Set(Object.keys(COLORS)),rw.color,'rwcol')}${sets.length?'':`<p class="sub">彩レシピの「返礼品セット」のZIPを読みこむと、背景とフレームがつきます。</p>`}${file('zip',ic('box')+'返礼品セットのZIPを読みこむ','btn sm')}
  <h2>立ち絵・写真</h2><div class="hs">${file('img',ic('plus')+'追加','as addc','data-role="CHAR"')}${isMate()?'':`<button class="as" data-a="rwbuddy">${mascot()}${esc(nm())}</button>`}${chars.map(a=>`<button class="as" data-a="rwchar:${a.id}" aria-pressed="${rw.char===a.id}"><img alt="" loading="lazy" src="${url(a)}">${esc(a.name)}</button>`).join('')}</div>
  ${rw.char?`<h2>重ね方</h2>${ch('rwstack',RW_STACK,rw.stack)}<p class="sub">${f==='ring'&&rw.stack==='on'?'リングのすみに、ちいさく立つよ。まんなかは透明のままなので、リスナーさんのアイコンに重ねてもらえます':RW_STACK.find(s=>s[0]===rw.stack)[2]}</p>${rw.stack==='pop'?rg('とびだす所','cut',.1,1.5,o.cut)+'<p class="sub">右に動かすほど、下のほうまで前に出るよ。窓の下のふちより下まで出せます。</p>':''}<h2>うつり方</h2>${ch('rwcrop',[['bust','アップ'],['full','全身']],o.crop)}${ch('rwpos',[['l','左'],['c','まんなか'],['r','右']],f==='ring'&&rw.stack==='on'&&o.pos==='c'&&!o.moved?'r':o.pos)}<p class="sub" id="rwhid" hidden>ここはフレームの飾りにかくれやすい場所です。ほかの場所か「のせる」にすると、よく見えます。</p>${rg('大きさ','size',.5,2,o.size)}`:''}
  ${RW_TEXT.includes(f)?`<h2>文字（なくてもOK）</h2><label class="field">お名前<input data-r="name" maxlength="20" value="${esc(rw.name)}" placeholder="例：〇〇さんへ"></label><label class="field">ひとこと<input data-r="msg" maxlength="40" value="${esc(rw.msg)}" placeholder="例：いつもありがとう！"></label>`:''}</div>
  <div class="wzb w3"><button class="btn" data-a="rwedit">こまかく直す</button><button class="btn" data-a="rwall">まとめて作る</button><button class="btn pri" data-a="rwok">これで完成！</button></div></div>`;$('#wzs').scrollTop=y;gvDraw(gvW?.fmt===f?gvW:null);rwPrev()}
st.addEventListener('input',e=>{const k=e.target.dataset.r;if(!k||!rw)return;if(k==='name'||k==='msg')rw[k]=e.target.value;else rwOpt(rw.f)[k]=+e.target.value;rwPrev(120)});
function rwAllSheet(){const L=rw.set?RW_F.filter(f=>rwHas(rw.set,f)):RW_F;open(top_('まとめて作る')+guide('おなじ絵とセットで、いっぺんに作っちゃおう！','hop2')+`<div class="card">${RW_F.map(f=>`<label class="chk"><input type="checkbox" name="rwx" value="${f}" ${L.includes(f)?'checked':''}>${FMT[f].name}</label>`).join('')}</div><p class="sub">できあがったものは「つくった作品」に入ります。あとから1つずつ直せます。</p><button class="btn pri wide" data-a="rwallok">作る</button>`)}
Object.assign(A,{
  async rewgo(){close();await A.studio();if(!st.hidden)vRew()},srew(){guideOn=true;vRew()},rwf(k){rw.f=k;vRew()},rwset(s){rw.set=s;vRew()},rwcol(c){rw.color=c;vRew()},rwchar(id){rw.char=rw.char===id?'':id;vRew()},rwstack(k){rw.stack=k;vRew()},rwcrop(k){rwOpt(rw.f).crop=k;vRew()},rwpos(k){Object.assign(rwOpt(rw.f),{pos:k,moved:1});vRew()},
  async rwbuddy(){try{rw.char=(await buddy()).id;vRew()}catch(e){oops(e)}},
  async rwedit(){try{W=await rwWork(rw.f)}catch(e){return oops(e)}sel='';hist=[];fut=[];pane=rw.f==='ring'?'color':'edit';vEditor();await store();reward(studioXP(2),'ここからは自由にいじってね')},
  async rwok(){let w;try{w=W=await rwWork(rw.f)}catch(e){return oops(e)}await store();vStudio();studioXP(2);save();exportSheet(w)},
  rwall(){rwAllSheet()},
  async rwallok(_,e,el){const L=[...document.querySelectorAll('[name=rwx]:checked')].map(c=>c.value);if(!L.length)return toast('ひとつは選んでね','','tilt');el.disabled=true;const out=[];
    try{for(const[i,f]of L.entries()){el.textContent=`作っています… ${i+1}/${L.length}`;const w=await rwWork(f),s=FMT[f].out[RW_OUT[f]||0];W=w;await store();out.push({name:outName(w,s),blob:await bake(w,...s)});W=null}}catch(x){W=null;el.disabled=false;el.textContent='作る';return oops(x,'とちゅうで止まりました')}
    bmps.clear();ready.clear();const own=rw.name;rwDone={out,name:(own?own+' ':'')+'返礼品セット'};vStudio();studioXP(5);save();
    open(top_('できあがり！')+guide(`${out.length}枚できたよ！よろこんでくれるといいね`,'jump')+`<div class="pv">${out.map(x=>`<img alt="${esc(x.name)}" src="${(x.u=URL.createObjectURL(x.blob))}">`).join('')}</div><button class="btn pri wide" data-a="rwzip">${ic('save')}ZIPでまとめて保存</button><button class="btn wide" data-a="rwprize">返礼品の景品に登録する</button><p class="sub">1枚ずつ保存したいときは、「つくった作品」からどうぞ。</p>`)},
  async rwzip(){try{const F=[];for(const x of rwDone.out)F.push({name:x.name,data:new Uint8Array(await x.blob.arrayBuffer())});if(await saveBlob(makeZip(F),rwDone.name+'.zip'))toast('ZIPを保存したよ','','nod')}catch(e){oops(e,'ZIPにできませんでした')}},
  async rwprize(_,e,el){if(rwDone.did)return toast('もう登録してあるよ','返礼品の「景品」で見られるよ','nod');el.disabled=true;try{const files=[];for(const x of rwDone.out)files.push({id:await putFile(x.blob,x.name),name:x.name,size:x.blob.size});S.prizes.push({id:uid(),name:rwDone.name.slice(0,60),kind:'デジタルグッズ',rar:'N',cond:'',memo:'',state:'ready',files});save();rwDone.did=1;el.textContent='景品に登録したよ';toast('景品に登録したよ','ガチャやお渡しで、すぐ使えるよ','jump')}catch(x){el.disabled=false;oops(x,'登録できませんでした')}},
  sstack(k){change(()=>{const l=lay();l.pop=k==='on'?1:k==='pop'?.5:0})}
});
