// 画像スタジオのペンと消しゴム。線は点の並びで持つので、大きくしても荒れず、元に戻せる
Object.assign(P,{brush:'<path d="M14.500 5.500 18.500 9.500 8.500 19.500 3.500 20.500 4.500 15.500Z"/><path d="m12.500 7.500 4 4M14.500 5.500l1.500-1.500a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3l-1.500 1.500"/>',erase:'<path d="m9 20-5-5a2 2 0 0 1 0-3l8-8a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3l-8 8ZM8 8l8 8M9 20h11"/>'});
(()=>{
  // 種類：[名前, はじめの太さ（短い辺に対する%）, 絵が線の太さの何倍まで広がるか]
  const PENS={pen:['まるペン',1.6,.5],fude:['ふでペン',2.4,.7],marker:['マーカー',5,.75],crayon:['クレヨン',3,.75],edge:['フチつき',2,.95],neon:['ネオン',1.4,2.2],kira:['キラキラ',4,1.7],rainbow:['にじ',2.4,.5]},
    ERS={er:['くっきり',5],erf:['ふんわり',9]},
    COL=[['#3a2a33','黒'],['#ffffff','白'],['#ff6fa3','ピンク'],['#f0494f','赤'],['#ff9d3d','オレンジ'],['#ffd23f','黄色'],['#57c785','緑'],['#45bfe6','水色'],['#5b78f0','青'],['#a874ee','むらさき']],MAXP=9000,MAXL=90000;
  const set={mode:'pen',pen:'pen',er:'er',c:'#ff6fa3',w:{}},Z={z:1,x:0,y:0};let live=null,fresh=false,hint=0,at_=null,g=null;const pts=new Map(),cache=new Map();
  const kind=()=>set.mode==='pen'?set.pen:set.er,pct=()=>set.w[kind()]??(PENS[kind()]||ERS[kind()])[1],wide=()=>Math.min(W.w,W.h)*pct()/100,isEr=s=>s.k==='er'||s.k==='erf';
  const rnd=s=>()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  // ---- 線の描き方。同じ線は、いつ・どの大きさで描いても同じ形になる
  function trace(c,p){c.moveTo(p[0],p[1]);if(p.length<4)return c.lineTo(p[0]+.01,p[1]);for(let i=3;i<p.length-3;i+=3)c.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+3])/2,(p[i+1]+p[i+4])/2);const n=p.length;c.lineTo(p[n-3],p[n-2])}
  const line=(c,s,w,col,a=1)=>join(c,[s],()=>w,()=>col,a);
  // 太さと色が同じ線は、1つの形としてまとめてぬる。重なった所が、こくなったり切れたりしない
  function join(c,L,w,col,a=1){c.save();c.globalAlpha*=a;for(let i=0;i<L.length;){const W_=w(L[i]),C=col(L[i]);c.beginPath();do trace(c,L[i++].p);while(i<L.length&&w(L[i])===W_&&col(L[i])===C);c.lineWidth=W_;c.strokeStyle=C;c.stroke()}c.restore()}
  // なめらかな曲線の上を、step ごとに進んだ点
  function walk(p,step,f){let x=p[0],y=p[1],pr=p[2],left=0,len=0;f(x,y,pr,0,x,y);const go=(X,Y,R)=>{const d=Math.hypot(X-x,Y-y);if(!d)return;let t=step-left;while(t<=d){const k=t/d;f(x+(X-x)*k,y+(Y-y)*k,pr+(R-pr)*k,len+t);t+=step}left=d-(t-step);len+=d;x=X;y=Y;pr=R};
    let ax=x,ay=y,ar=pr;for(let i=3;i<p.length;i+=3){const last=i+3>=p.length,mx=last?p[i]:(p[i]+p[i+3])/2,my=last?p[i+1]:(p[i+1]+p[i+4])/2,mr=last?p[i+2]:(p[i+2]+p[i+5])/2;for(let q=1;q<=6;q++){const t=q/6,u=1-t;go(u*u*ax+2*u*t*p[i]+t*t*mx,u*u*ay+2*u*t*p[i+1]+t*t*my,ar+(mr-ar)*t)}ax=mx;ay=my;ar=mr}return len}
  const grain=new Map();
  function chalk(c,col,w){if(!grain.has(col)){const n=128,k=document.createElement('canvas');k.width=k.height=n;const x=k.getContext('2d'),r=rnd(7);x.fillStyle=col;for(let y=0;y<n;y+=2)for(let i=0;i<n;i+=2){const v=r();x.globalAlpha=v<.2?.06:v<.42?.5:.95;x.fillRect(i,y,2,2)}if(grain.size>12)grain.clear();grain.set(col,k)}
    const p=c.createPattern(grain.get(col),'repeat');p.setTransform(new DOMMatrix().scale(Math.max(.2,w*.022)));return p}
  // つづけて描いた線を、まとめて1つの絵にするもの。外がわから順に、ぜんぶの線を描いていく。文字の線が重なっても、つながって見える
  const GLOW=[...Array(12)].map((_,i)=>[4.2-i*.26,.018+i*.0085]);let bow;
  // にじの色は、線ごとではなく場所で決める。だから、重なった所の色がそろう
  const rain=(c,s)=>{if(!bow){bow=document.createElement('canvas');bow.width=360;bow.height=4;const x=bow.getContext('2d');for(let h=0;h<360;h++){x.fillStyle=`hsl(${h},88%,68%)`;x.fillRect(h,0,1,4)}}const p=c.createPattern(bow,'repeat');p.setTransform(new DOMMatrix().rotate(28).scale(s.w*18/360).translate(s.s%360,0));return p};
  const RUN={edge:(c,L)=>{join(c,L,s=>s.w*1.9,s=>s.c.toLowerCase()==='#ffffff'?'#3a2a33':'#ffffff');join(c,L,s=>s.w,s=>s.c)},
    neon:(c,L)=>{for(const[k,a]of GLOW)join(c,L,s=>s.w*k,s=>s.c,a);join(c,L,s=>s.w*1.15,s=>s.c);join(c,L,s=>s.w*.55,()=>'#ffffff')},
    rainbow:(c,L)=>{const p=rain(c,L[0]);join(c,L,s=>s.w,()=>p)}};
  const ONE={pen:(c,s)=>line(c,s,s.w,s.c),
    marker:(c,s)=>{c.save();c.lineCap='square';line(c,s,s.w,s.c,.5);c.restore()},
    crayon:(c,s)=>{const r=rnd(s.s);c.save();for(let k=0;k<3;k++){const q=s.p.slice();for(let i=0;i<q.length;i+=3){q[i]+=(r()-.5)*s.w*.24;q[i+1]+=(r()-.5)*s.w*.24}line(c,{p:q},s.w*(.92-k*.2),chalk(c,s.c,s.w),k?.6:.85)}c.restore()},
    fude:(c,s)=>{c.save();c.fillStyle=s.c;const st=Math.max(s.w*.05,.4),L=walk(s.p,1e9,()=>{});if(!L){c.beginPath();c.arc(s.p[0],s.p[1],s.w*.4,0,7);c.fill()}else{const t=Math.min(s.w*2.2,L*.4);c.beginPath();walk(s.p,st,(x,y,pr,d)=>{const k=Math.min(1,.3+.7*d/t,s.on?1:.08+.92*(L-d)/t),R=Math.max(.05,s.w*.62*pr*k);c.moveTo(x+R,y);c.arc(x,y,R,0,7)});c.fill()}c.restore()},
    kira:(c,s)=>{const r=rnd(s.s);c.save();walk(s.p,s.w*.42,(x,y)=>{const a=r()*6.28,d=s.w*.62*r(),X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d,b=r(),z=s.w*(.24+.72*r()*r()),t=(r()-.5)*.5;c.fillStyle=b<.3?'#ffffff':s.c;c.globalAlpha=b<.3?.95:.75+.25*r();c.beginPath();if(b>.82)c.arc(X,Y,z*.28,0,7);else for(let i=0;i<4;i++){const e=t+i*Math.PI/2;c[i?'lineTo':'moveTo'](X+Math.cos(e)*z,Y+Math.sin(e)*z);const f=e+Math.PI/4;c.lineTo(X+Math.cos(f)*z*.26,Y+Math.sin(f)*z*.26)}c.closePath();c.fill()});c.restore()},
    er:(c,s)=>{c.save();c.globalCompositeOperation='destination-out';line(c,s,s.w,'#000');c.restore()},
    erf:(c,s)=>{c.save();c.globalCompositeOperation='destination-out';for(const[k,a]of[[1,.1],[.86,.14],[.72,.2],[.58,.3],[.44,.6],[.3,1]])line(c,s,s.w*k,'#000',a);c.restore()}};
  function strokes(c,L){c.lineCap=c.lineJoin='round';for(let i=0;i<L.length;){const t=RUN[L[i].k];if(!t){ONE[L[i].k]?.(c,L[i]);i++;continue}let j=i;while(j<L.length&&L[j].k===L[i].k)j++;t(c,L.slice(i,j));i=j}}
  // 描いたもの（draw）は、線の座標のうち v=[中心x,中心y,はば,高さ] の範囲が、l.w×l.h の大きさで置かれる。画像の消した跡（er）は、画像のはばを1000とした座標
  const into=(x,l)=>{if(l.flip)x.scale(-1,1);if(l.kind==='draw'){const k=l.w/l.v[2];x.scale(k,k);x.translate(-l.v[0],-l.v[1])}else x.scale(l.w/1000,l.w/1000)};
  let scr;
  window.penBody=(c,l)=>{const o=scr??=document.createElement('canvas'),cv=c.canvas,x=o.getContext('2d'),m=c.getTransform();o.width=cv.width;o.height=cv.height;x.imageSmoothingQuality='high';x.setTransform(m);
    const on=live&&live.id===l.id&&(cv.id==='cv'||cv===mskC),add=on?[live.s]:[];
    if(l.kind==='image'){const b=ready.get(l.a);x.save();if(l.flip)x.scale(-1,1);if(b)x.drawImage(b,-l.w/2,-l.h/2,l.w,l.h);x.restore();into(x,l);strokes(x,[...l.er||[],...add])}
    else{let L=l.D;if(cv.id==='cv'&&pane==='pen'&&L.length>4){ // 描いている間は、もう描いた線を絵にしておく
        let n=L.length;const k=L[n-1].k;if(RUN[k])while(n&&L[n-1].k===k)n--;const key=[m.a,m.b,m.c,m.d,m.e,m.f,cv.width,l.v,l.w,l.flip].join(),ids=L.slice(0,n).map(s=>s.i);let e=cache.get(l.id);
        if(!e||e.key!==key||e.ids.length>n||e.ids.some((v,i)=>v!==ids[i])||n>e.ids.length&&e.ids.length&&RUN[L[e.ids.length-1].k]&&L[e.ids.length].k===L[e.ids.length-1].k){const q=e?.c||document.createElement('canvas');q.width=cv.width;q.height=cv.height;e={key,ids:[],c:q};cache.set(l.id,e);while(cache.size>2)cache.delete(cache.keys().next().value)}
        if(n>e.ids.length){const t=e.c.getContext('2d');t.setTransform(m);into(t,l);strokes(t,L.slice(e.ids.length,n));e.ids=ids}
        x.setTransform(1,0,0,1,0,0);x.drawImage(e.c,0,0);x.setTransform(m);L=L.slice(n)}
      into(x,l);strokes(x,[...L,...add])}
    c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(o,0,0);c.restore()};
  window.penLive=l=>live?.id===l.id?isEr(live.s)?'er':'pen':'';
  // ---- 座標。画面の点を、その素材の中の点へ
  const inner=(l,p)=>{const t=-l.r*Math.PI/180,dx=p.x-l.x,dy=p.y-l.y;let x=dx*Math.cos(t)-dy*Math.sin(t),y=dx*Math.sin(t)+dy*Math.cos(t);if(l.flip)x=-x;const k=l.kind==='draw'?l.w/l.v[2]:l.w/1000;return l.kind==='draw'?[x/k+l.v[0],y/k+l.v[1],k]:[x/k,y/k,k]};
  function fit(l){ // 描いた線がぴったり入る大きさにする。見た目の場所は動かさない
    let a=1e9,b=1e9,p=-1e9,q=-1e9;for(const s of l.D)if(!isEr(s)){const m=s.w*PENS[s.k][2]+2;for(let i=0;i<s.p.length;i+=3){a=Math.min(a,s.p[i]-m);p=Math.max(p,s.p[i]+m);b=Math.min(b,s.p[i+1]-m);q=Math.max(q,s.p[i+1]+m)}}if(p<a)return;
    const k=l.w/l.v[2],v=[(a+p)/2,(b+q)/2,p-a,q-b],t=l.r*Math.PI/180,x=(v[0]-l.v[0])*k*(l.flip?-1:1),y=(v[1]-l.v[1])*k;l.x+=x*Math.cos(t)-y*Math.sin(t);l.y+=x*Math.sin(t)+y*Math.cos(t);l.v=v;l.w=v[2]*k;l.h=v[3]*k}
  const near=(L,x,y,m)=>L.some(s=>{const r=(s.w/2+m)**2,p=s.p;for(let i=0;i<p.length;i+=3){const j=Math.min(i+3,p.length-3),dx=p[j]-p[i],dy=p[j+1]-p[i+1],u=dx*dx+dy*dy,t=u?Math.max(0,Math.min(1,((x-p[i])*dx+(y-p[i+1])*dy)/u)):0;if((x-p[i]-dx*t)**2+(y-p[i+1]-dy*t)**2<r)return true}return false});
  // 指が、絵のある所にあたったか
  window.penHit=(l,p)=>{const[x,y,k]=inner(l,p);return l.kind==='draw'?near(l.D.filter(s=>!isEr(s)),x,y,Math.min(W.w,W.h)*.02/k):!near((l.er||[]).filter(s=>s.k==='er'),x,y,0)};
  // ---- どこに描くか、どれを消すか
  const can=()=>zOrder(W).reverse().filter(l=>!l.hide&&(l.kind==='draw'||l.kind==='image'&&ready.has(l.a))),target=()=>{const L=can(),l=lay();return L.includes(l)?l:L.find(l=>l.kind==='draw')};
  const page=()=>{const l=lay(),t=W.layers.filter(x=>!x.hide).at(-1),ok=l=>l?.kind==='draw'&&!l.hide&&l.D.reduce((n,s)=>n+s.p.length,0)<MAXL;return fresh?null:ok(l)?l:ok(t)?t:null};
  function begin(e,p){let l,now=set.mode==='er';if(now){l=target();if(!l)return toast('消すものをえらんでね','下の「消すもの」から、ひとつえらべます','nod')}
    else{l=page();if(!l){l={id:uid(),kind:'draw',role:'DEC',name:'らくがき',D:[],v:[W.w/2,W.h/2,W.w,W.h],x:W.w/2,y:W.h/2,w:W.w,h:W.h,r:0,flip:false,op:1,lock:false,hide:false};if(W.fmt==='ring')l.pop=1}}
    const[x,y,k]=inner(l,p),pr=e.pointerType==='pen'?Math.max(.15,e.pressure*1.5):.85;live={id:l.id,l,add:!W.layers.includes(l),pid:e.pointerId,t:e.timeStamp,x,y,pr,s:{i:uid(),k:kind(),...(!now&&{c:set.c}),w:+(wide()/k).toFixed(2),s:Math.random()*1e6|0,p:[+x.toFixed(1),+y.toFixed(1),+pr.toFixed(2)],on:1}};
    if(live.add){W.layers.push(l);live.pushed=1}at_=p;draw2()}
  function go(e,p){const L=live,[X,Y,k]=inner(L.l,p),x=L.x+(X-L.x)*.65,y=L.y+(Y-L.y)*.65,d=Math.hypot(x-L.x,y-L.y),u=Math.min(W.w,W.h)/k;at_=p;if(d<u*.0022/Z.z)return;
    if(e.pointerType==='pen')L.pr+=(Math.max(.15,Math.min(1.5,e.pressure*1.5))-L.pr)*.5;else{const v=d/u/Math.max(4,e.timeStamp-L.t);L.pr+=(Math.max(.4,Math.min(1.1,1.1-v*170))-L.pr)*.25}
    L.x=x;L.y=y;L.t=e.timeStamp;L.s.p.push(+x.toFixed(1),+y.toFixed(1),+L.pr.toFixed(2));if(L.s.p.length>MAXP){end(p);begin(e,p)}}
  function drop(){if(live?.pushed)W.layers=W.layers.filter(l=>l!==live.l);live=null;at_=null}
  function end(p){const L=live,l=L.l,s=L.s;if(p){const[x,y]=inner(l,p);if(Math.hypot(x-L.x,y-L.y)>s.w*.05)s.p.push(+x.toFixed(1),+y.toFixed(1),+L.pr.toFixed(2))}delete s.on;drop();
    push();if(l.kind==='draw'){if(!W.layers.includes(l))W.layers.push(l);l.D=[...l.D,s];fit(l)}else l.er=[...l.er||[],s];const was=sel;sel=l.id;fresh=false;draw2();dirty();if(was!==sel||set.mode==='er'&&l.er?.length===1)panel()}
  // ---- 指とペンの動き。1本で描く、2本で画面を大きくする
  const show=()=>{const c=$('#cv');if(!c)return;const b=c.offsetWidth,h=c.offsetHeight,q=(Z.z-1)/2;Z.x=Math.max(-b*q-b*.2*(Z.z>1),Math.min(b*q+b*.2*(Z.z>1),Z.x));Z.y=Math.max(-h*q-h*.2*(Z.z>1),Math.min(h*q+h*.2*(Z.z>1),Z.y));c.style.transform=Z.z>1?`translate(${Z.x}px,${Z.y}px) scale(${Z.z})`:'';const r=$('#pnz');if(r)r.hidden=Z.z<=1};
  const zoom=(z,cx,cy)=>{const c=$('#cv').parentElement.getBoundingClientRect(),X=cx-c.left-c.width/2,Y=cy-c.top-c.height/2,n=Math.max(1,Math.min(6,z)),k=n/Z.z;Z.x=X-(X-Z.x)*k;Z.y=Y-(Y-Z.y)*k;Z.z=n;if(n===1)Z.x=Z.y=0;show()};
  window.penZ=()=>Z.z;
  window.penReset=()=>{drop();pts.clear();g=null;Z.z=1;Z.x=Z.y=0;show()};
  window.penEv=(t,e,at,bx)=>{
    if(t==='down'){if(e.button>0)return;try{bx.setPointerCapture(e.pointerId)}catch{}if(live&&live.pen&&e.pointerType!=='pen')return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(e.pointerType==='pen'){drop();g=null;pts.clear();pts.set(e.pointerId,{x:e.clientX,y:e.clientY});begin(e,at(e));if(live)live.pen=1;return}
      if(pts.size===1)begin(e,at(e));else if(pts.size===2){drop();const[a,b]=[...pts.values()];g={d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:Z.z};draw2()}return}
    if(t==='move'){if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(g&&pts.size>1){const[a,b]=[...pts.values()],x=(a.x+b.x)/2,y=(a.y+b.y)/2;Z.x+=x-g.x;Z.y+=y-g.y;g.x=x;g.y=y;zoom(g.z*Math.hypot(a.x-b.x,a.y-b.y)/Math.max(1,g.d),x,y);return}
      if(live?.pid===e.pointerId){const L=e.getCoalescedEvents?.();for(const q of L?.length?L:[e])if(live)go(q,at(q));draw2()}return}
    if(!pts.delete(e.pointerId))return;if(live?.pid===e.pointerId){if(t==='cancel'){drop();draw2()}else end(at(e))}if(g&&pts.size<2){g=null;draw2()}if(t==='up'&&pts.size)for(const k of pts.keys())if(k!==e.pointerId)pts.set(k,pts.get(k))};
  window.penWheel=e=>{e.preventDefault();zoom(Z.z*(e.deltaY<0?1.15:1/1.15),e.clientX,e.clientY);draw2()};
  // 編集画面にだけ出す目じるし（できあがりには入らない）
  window.penMark=line=>{if(at_&&live&&isEr(live.s))line(()=>line.c.arc(at_.x,at_.y,wide()/2,0,7));else if(hint)line(()=>line.c.arc(W.w/2,W.h/2,wide()/2,0,7))};
  window.penFrame=()=>set.mode==='er'&&!live;
  // ---- 下のパネル
  const sample=(k,c,w,h)=>{const d=Math.min(devicePixelRatio||1,2),q=document.createElement('canvas');q.width=w*d;q.height=h*d;const x=q.getContext('2d');x.scale(d,d);const p=[];for(let i=0;i<=16;i++)p.push(w*.16+w*.68*i/16,h/2+Math.sin(i/16*6.28)*h*.17,.65+.4*Math.sin(i/16*3.14));strokes(x,[{k,c,w:{marker:10,kira:12,crayon:7,fude:8,neon:3.6,edge:5}[k]||5,s:210,p}]);return q.toDataURL()};
  const pics=new Map(),pic=k=>{const id=k+set.c;if(!pics.has(id)){if(pics.size>80)pics.clear();pics.set(id,sample(k,set.c,72,36))}return pics.get(id)};
  window.pPen=()=>{const pen=set.mode==='pen',l=target(),L=can(),size=`<label class="rg"><span>太さ</span><input type="range" data-pen="w" min="0.3" max="${pen?12:30}" step="0.1" value="${pct()}"></label>`;
    return`<div class="two pnm"><button class="btn sm" data-a="penmode:pen" aria-pressed="${pen}">${ic('brush')}ペン</button><button class="btn sm" data-a="penmode:er" aria-pressed="${!pen}">${ic('erase')}消しゴム</button></div>
    ${pen?`<div class="pks">${Object.entries(PENS).map(([k,[n]])=>`<button data-a="penkind:${k}" aria-pressed="${set.pen===k}"><img alt="" src="${pic(k)}">${n}</button>`).join('')}</div>${size}${set.pen==='rainbow'?'':`<div class="dots">${COL.map(([c,n])=>`<button data-a="pencol:${c}" aria-pressed="${set.c===c}" aria-label="${n}" title="${n}" style="--c:${c}"></button>`).join('')}</div><label class="cp">すきな色<input type="color" data-pen="c" value="${set.c}"></label>`}`
    :`<b>消すもの</b>${L.length?`<div class="chips">${L.map(x=>`<button data-a="pentg:${x.id}" aria-pressed="${x===l}">${esc((x.kind==='draw'?x.name:lname(x)).slice(0,14))}</button>`).join('')}</div>`:'<p class="sub">ペンで描いた線や、置いた画像を消せます。まだ何もありません。</p>'}<div class="chips">${Object.entries(ERS).map(([k,[n]])=>`<button data-a="penkind:${k}" aria-pressed="${set.er===k}">${n}</button>`).join('')}</div>${size}`}
    ${pen?`<button class="btn sm wide" data-a="pennew" aria-pressed="${fresh}">${ic('plus')}べつの重なりに描く</button>`:l?.er?.length?`<button class="btn sm wide" data-a="penback">${ic('undo')}この画像の、消したところを戻す</button>`:''}
    <button class="btn sm wide" id="pnz" data-a="penzoom" ${Z.z>1?'':'hidden'}>画面をもとの大きさに戻す</button>
    <p class="sub">${pen?'1本の指で描けます。2本の指で広げると、画面が大きくなって、こまかい所も描けます。描いたものは「重なり」に入り、「調整」で動かしたり、ふちやかげをつけたりできます。':'選んだものだけが消えます。文字や図形は消しゴムでは消せないので、「重なり」から選んで「調整」の「消す」を押してください。もとの素材は、そのまま残っています。'}</p>`};
  st.addEventListener('input',e=>{const k=e.target.dataset.pen;if(!k)return;if(k==='c'){set.c=e.target.value;return}set.w[kind()]=+e.target.value;clearTimeout(hint);hint=setTimeout(()=>{hint=0;draw2()},900);draw2()});
  st.addEventListener('change',e=>{if(e.target.dataset.pen==='c')panel()});
  Object.assign(A,{penmode(m){set.mode=m;if(m==='er'){const l=target();if(l)sel=l.id}panel();draw2()},penkind(k){set[PENS[k]?'pen':'er']=k;panel()},pencol(c){set.c=c;panel()},pentg(id){sel=id;panel();draw2()},pennew(){fresh=!fresh;panel()},penback(){change(()=>{delete lay()?.er})},penzoom(){Z.z=1;Z.x=Z.y=0;show();draw2()}});
})();
