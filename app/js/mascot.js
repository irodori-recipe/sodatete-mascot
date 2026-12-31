// 相棒の描画と動き。座標は元画像の1200×1200が基準
const pc=v=>(v/12).toFixed(3)+'%';
// 左手の位置（服の絵の横幅・高さを1としたとき）。書いていない服は HAND_DEF
const HAND_DEF=[.046,.442],HAND_AT={christmas:[.048,.5],salopette:[.1,.468],radio:[.07,.53],stadium:[.033,.484],stage:[.056,.421],summer:[.065,.414],idol:[.056,.392],magical:[.047,.388],knight:[.049,.465]};
// 手に持つ物：[幅, かたむき, 絵のまんなかから見た持ち手の位置（幅を1としたとき）]
const GRIP={mic:[165,38,.26,.36],penlight:[78,-14,0,1.2],bouquet:[180,-8,0,.56],gold:[205,-6,0,.36],dango:[145,24,.36,.56],magnifier:[165,8,.32,.55],'gift-c016-newyear-sensu':[225,-10,0,.17]};
// 手足まで描いてある服（pure）は、下の体を首もとだけにする。えりの横やわきのすき間に、体の色が出ないように。ねこと犬は、しっぽも残す
const neckOnly=(g,comp)=>{const l=pc(g.cx-75),r=pc(g.cx+75),y=pc(g.neck+60),t=pc(g.cx+(/^dog-(b.o|c)/.test(comp)?178:168));return`;clip-path:polygon(${l} 0%,${r} 0%,${r} ${y}${/^(cat|dog)/.test(comp)?`,${t} ${y},${t} 0%,100% 0%,100% 84%,${t} 84%,${t} ${y}`:''},${l} ${y})`};
const wornBox=(g,q)=>{const top=g.neck-(q.full?45:40),h=(q.full?1130:1098)-top,w=Math.min(h*q.ratio*(q.full?.95:1.18),590);return{top,h,w}};
function handBox(i,g,q,geo){
  let x,y;if(q?.full){const b=wornBox(g,q),[fx,fy]=HAND_AT[geo]||HAND_DEF;x=g.cx-b.w/2+fx*b.w;y=b.top+fy*b.h}else{const k=Math.min((1138-g.neck)*1.278,590)/590;x=g.cx-232*k;y=g.neck+178*k}
  const G=i.grip||GRIP[i.id.slice(4)];if(!G)return[x+45,y-10,210,-6];const[w,r,ox,oy]=G,a=r*Math.PI/180;return[x-(ox*Math.cos(a)-oy*Math.sin(a))*w,y-(ox*Math.sin(a)+oy*Math.cos(a))*w,w,r]}
// 目の高さから頭のてっぺんまで（kを1としたとき）。書いていない相棒は327
const TOPS={'cat-black':312,'dog-black':304,'hamster-white':318,'rabbit-gray':318,'jolly-green':340,'sheep-gray':367,'sheep-pink':424,'sheep-white':398,'iromaru-rainbow':307};
// オリジナル相棒は、頭のてっぺん（crown）と頭の幅（sz）に合わせて帽子やヘッドホンを動かす。nkは、服を着たときに頭がずれる分
function itemBox(i,g,q,geo,comp=''){
  if(i.pos==='hand')return handBox(i,g,q,geo);
  const b=itemBase(i,g,comp);if(g.crown===undefined)return b;let[x,y,w,r]=b;
  if(HEADPOS.includes(i.pos)&&i.pos!=='eyes'){const c=g.eyes[0][1]-327*(g.eyes[1][0]-g.eyes[0][0])/262;x=g.cx+(x-g.cx)*g.sz;y=g.crown+(y-c)*g.sz;w*=g.sz}
  if(i.pos==='eyes'){x=g.cx+g.ex+(x-g.cx)*g.ew;w*=g.ew}
  return[x,q?y:y-g.nk,w,r]}
// まるメガネは、レンズのまんなかが絵の中心より少し右にあるので、その分だけ左に置く
function itemBase(i,g,comp){
  const [e1,e2]=g.eyes,d=e2[0]-e1[0],k=d/262,ey=e1[1],c=g.cx,n=g.neck;
  // お正月の特典。鏡もちは頭のてっぺんに置き、ひつじ帽は頭の幅に合わせて深くかぶる
  if(i.id==='head-gift-c016-newyear-kagami')return[c,ey-(TOPS[comp]||327)*k+58*k-114*k,225*k,0];
  if(i.id==='head-gift-c016-newyear-hitsuji')return[c,ey-232*k,785*k,0];
  // その相棒の髪飾り。at は、頭のてっぺんからの位置と幅
  if(i.at)return[c+i.at[0]*k,ey+(i.at[1]-(TOPS[comp]||327))*k,i.at[2]*k,0];
  const P={side:[c+185*k,ey-215*k,270*k,18],mini:/^iromaru/.test(comp)?[c+185*k,ey-215*k,270*k,18]:[c+220*k,ey-284*k,270*k,22],eyes:[c-d*.025,ey+4,d*2.56,0],top:[c,ey-285*k,250*k,0],hat:[c-10,ey-235*k,560*k,-4],phones:/^dog-(b.o|c)/.test(comp)?[c,ey-60*k,910*k,0]:/^sheep/.test(comp)?[c,ey-72*k,860*k,0]:/^ham/.test(comp)?[c,ey-72*k,835*k,0]:[c,ey-72*k,785*k,0],pin:i.ratio>1.3?[c-180*k,ey-190*k,250*k,-10]:[c-195*k,ey-190*k,165*k,-14],
    neck:[c,n+28,262,0],tie:[c,n+42,170,0],muffler:[c+6,n+90,300,0],pass:[c,n+150,170,0]}[i.pos];
  return P;
}
const HEADPOS=['side','mini','eyes','top','hat','phones','pin','set'];
function itemImg(i,g,q,geo,comp){const[x,y,w,r]=itemBox(i,g,q,geo,comp);return `<img alt=""${i.id==='head-gift-c016-newyear-kagami'?' class="tall"':''} src="${itemSrc(i)}" style="left:${pc(x)};top:${pc(y)};width:${pc(w)};transform:translate(-50%,-50%) rotate(${r}deg)${i.id==='head-glasses'?';clip-path:inset(0 7.1% 0 9%)':''}">`}
const itemSrc=i=>i.src||`img/item-${i.id}.webp`;
// 服から出ている手を、相棒の肌の色に合わせる
const TINT=new Map();
function handSrc(geo,comp){const k=geo+'-'+comp;if(HANDS[k])return HANDS[k];const b=TINT.get(geo);if(!b)return'';
  const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const x=c.getContext('2d');x.drawImage(b,0,0);x.globalCompositeOperation='multiply';x.fillStyle=COMPANION_GEO[comp].skin;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(b,0,0);return HANDS[k]=c.toDataURL()}
// まぶたは、目を消してほっぺの色をつないだ絵（lid-）。下の丸は、絵が届く前のかわり。黒猫は、目の絵が少し低い所にある
function mascot({comp=S.comp,equip=S.equip,cls=''}={}){
  if(!COMPANION_GEO[comp])return `<div class="m ${cls}"></div>`; // オリジナル相棒の絵を読みこみ中
  const my=MYIMG[comp],cimg=k=>my?my[k]:`img/${k}-${comp}.webp`;
  const g=COMPANION_GEO[comp],of=equip.outfit&&item(equip.outfit),hd=equip.head&&item(equip.head),ac=equip.acc&&item(equip.acc),q=of&&OUTFIT_GEO[of.geo];
  let body;
  if(q){const{top,h:H,w}=wornBox(g,q),st=`left:${pc(g.cx-w/2)};top:${pc(top)};width:${pc(w)};height:${pc(H)}`;
    body=`${my?.back?`<img alt="" src="${my.back}" style="${myBox(my,1)}">`:''}<img alt="" src="${cimg(q.full?'torso':g.under||'body')}" style="left:${pc(g.cx*.2)};top:0;width:80%;height:100%${of.pure&&q.full?neckOnly(g,comp):q.full?`;clip-path:polygon(0% 0%,100% 0%,${/^(cat|dog)/.test(comp)?`100% 84%,${pc(g.cx+(/^dog-(b.o|c)/.test(comp)?178:168))} 84%,${pc(g.cx+(/^dog-(b.o|c)/.test(comp)?178:168))} 79%`:'100% 79%'},0% 79%)`:''}"><img alt="" src="${of.src||`img/worn-${of.geo}.webp`}" style="${st}">${q.skin?`<img alt="" src="${handSrc(of.geo,comp)}" style="${st}">`:''}`}
  else if(my)body=`<img alt="" src="${my.full}" style="${myBox(my)}">`;
  else body=`<img alt="" src="${cimg('body')}" style="left:0;top:0;width:100%;height:100%">`;
  const line=g.dark?'#f6e9ea':'#3a2518',R=v=>Math.round(v*8/15)*15/8,eye=(up)=>g.eyes.map(([x,y],i)=>[x,y+(comp==='cat-black'?20:0),i,y]).map(([x,y,i,y0])=>`<ellipse cx="${x}" cy="${y0}" rx="29" ry="47" fill="${g.skin}"/>${my?'':`<svg x="${R(x-42)}" y="${R(y0-70)}" width="${R(x+42)-R(x-42)}" height="${R(y0+70)-R(y0-70)}" viewBox="${i} 0 1 1" preserveAspectRatio="none"><image href="img/lid-${comp}.webp" width="2" height="1" preserveAspectRatio="none"/></svg>`}<path d="M${x-27} ${y+(up?12:0)}Q${x} ${y+(up?-32:26)} ${x+27} ${y+(up?12:0)}" fill="none" stroke="${line}" stroke-width="10" stroke-linecap="round"/>`).join('');
  const o=`transform-origin:${pc(g.cx)} ${pc(g.neck-30)}`;
  return `<div class="m ${cls}${my&&!q?' whole':''}"><div class="mv"><div class="mi" style="left:${pc(600-g.cx)}"><div class="mb">${body}${ac&&!HEADPOS.includes(ac.pos)&&ac.pos!=='hand'?itemImg(ac,g,q,of?.geo,comp):''}<div class="mh" style="${o}">${my?(q?`<img alt="" src="${my.front||my.full}" style="${myBox(my,1,!my.front)}">`:''):`<img alt="" src="${cimg('head')}" style="left:0;top:0;width:100%;height:100%"><svg viewBox="0 0 1200 1200" aria-hidden="true"><g class="blink">${eye(false)}</g><g class="smile">${eye(true)}</g></svg>`}${hd?itemImg(hd,g,q,of?.geo,comp):''}${ac&&HEADPOS.includes(ac.pos)?itemImg(ac,g,q,of?.geo,comp):''}</div>${ac&&ac.pos==='hand'?itemImg(ac,g,q,of?.geo,comp):''}</div></div></div></div>`;
}
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const MOVES={
  jump:[[{transform:'none'},{transform:'scale(1.08,.88)',offset:.18},{transform:'translateY(-17%) scale(.95,1.07)',offset:.45},{transform:'scale(1.07,.9)',offset:.75},{transform:'none'}],620],
  hop2:[[{transform:'none'},{transform:'translateY(-9%)',offset:.2},{transform:'scale(1.04,.94)',offset:.4},{transform:'translateY(-9%)',offset:.62},{transform:'scale(1.04,.94)',offset:.84},{transform:'none'}],800],
  spin:[[{transform:'none'},{transform:'translateY(-10%) rotateY(180deg)',offset:.5},{transform:'rotateY(360deg)'}],800],
  sway:[[{transform:'none'},{transform:'rotate(-5deg)',offset:.2},{transform:'rotate(5deg)',offset:.5},{transform:'rotate(-4deg)',offset:.8},{transform:'none'}],1500],
  stretch:[[{transform:'none'},{transform:'scale(.94,1.08)',offset:.4},{transform:'scale(.94,1.08)',offset:.65},{transform:'none'}],1400],
  laugh:[[...Array(17)].map((_,i)=>({transform:i%16?`translateY(${i%2?-1.6:.6}%) rotate(${i%4<2?-1.2:1.2}deg)`:'none'})),1900],
  walk:[[{transform:'none'},{transform:'translate(-9%,-3%) rotate(-3deg)',offset:.12},{transform:'translate(-18%) rotate(2deg)',offset:.25},{transform:'translate(-18%)',offset:.42},{transform:'translate(-6%,-3%) rotate(3deg)',offset:.55},{transform:'translate(14%) rotate(-2deg)',offset:.7},{transform:'translate(14%)',offset:.82},{transform:'translate(6%,-3%)',offset:.92},{transform:'none'}],4200]};
const HEADS={tilt:[[{transform:'none'},{transform:'rotate(-8deg)',offset:.3},{transform:'rotate(-8deg)',offset:.7},{transform:'none'}],1500],nod:[[{transform:'none'},{transform:'translateY(2.2%)',offset:.25},{transform:'none',offset:.5},{transform:'translateY(2.2%)',offset:.75},{transform:'none'}],700],shake:[[{transform:'none'},{transform:'rotate(6deg)',offset:.25},{transform:'rotate(-6deg)',offset:.6},{transform:'none'}],900]};
function act(root,name,happy){
  const m=root?.querySelector('.m'); if(!m?.firstChild)return;
  if(happy){m.classList.add('happy');clearTimeout(m._t);m._t=setTimeout(()=>m.classList.remove('happy'),1700)}
  if(calm.matches)return;
  const mv=MOVES[name],h=HEADS[name],el=m.querySelector(mv||m.matches('.whole')?'.mv':'.mh'),[k,duration]=mv||h;
  el.getAnimations().forEach(a=>a instanceof CSSAnimation||a.cancel()); el.animate(k,{duration,easing:'ease-in-out'});
}
