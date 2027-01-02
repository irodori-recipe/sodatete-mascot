// 画像スタジオ。座標は書き出しと同じピクセル、位置は中心
Object.assign(P,{radio:'<path d="M12 13v8M8 21h8M8.500 16a5 5 0 1 1 7 0M5.500 19a9 9 0 1 1 13 0"/><circle cx="12" cy="12" r="1.500"/>',img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',type:'<path d="M5 7V4h14v3M12 4v16M9 20h6"/>',pal:'<path d="M12 3a9 9 0 1 0 0 18c2 0 2-2 1-3s0-3 2-3h2a4 4 0 0 0 4-4c0-5-4-8-9-8Z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="10" r="1"/>',lay:'<path d="m12 3 9 5-9 5-9-5ZM3 12.5l9 5 9-5M3 17l9 5 9-5"/>',tune:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',open:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7-2.6"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',hide:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M20.500 3.500l-17 17"/>',undo:'<path d="M8 5 4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3"/>',redo:'<path d="m16 5 4 4-4 4M20 9H10a6 6 0 0 0 0 12h3"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',save:'<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',box:'<path d="M4 8l8-4 8 4v9l-8 4-8-4ZM4 8l8 4 8-4M12 12v9"/>',wand:'<path d="M4 20 15 9M17 3v4M15 5h4M20 11v3M18.500 12.500h3M9 4v3M7.500 5.500h3"/>',guide:'<circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/><path d="M12 9v6M9 12h6"/>'});
const FMT={thumb:{name:'サムネイル',w:1026,h:1026,out:[[513,513],[1026,1026]],hint:'配信のサムネ・アイコン'},header:{name:'IRIAMヘッダー',w:2250,h:960,out:[[1125,480],[2250,960]],hint:'プロフィールの上の画像'},ring:{name:'アイコンリング',w:1026,h:1026,out:[[513,513],[1000,1000],[1026,1026]],hint:'アイコンをまるく飾る'},xheader:{name:'Xヘッダー',w:3000,h:1000,out:[[1500,500],[3000,1000]],hint:'Xのプロフィールの上の画像'},wall:{name:'スマホ壁紙',w:1440,h:3200,out:[[1440,3200]],hint:'いまのスマホの細長い壁紙'},wallhd:{name:'スマホ壁紙 16:9',w:1080,h:1920,out:[[1080,1920]],hint:'少し短いスマホの壁紙'},cheki:{name:'デジタルチェキ',w:1200,h:1600,out:[[1200,1600]],hint:'サインを書けるチェキ'},brom:{name:'ブロマイド',w:1051,h:1500,out:[[1051,1500]],hint:'L判の写真サイズ'},ohayo:{name:'おはV・X縦長',w:1200,h:1600,out:[[1200,1600],[675,900]],hint:'おはVやXの縦長の投稿'},xwide:{name:'X横長',w:1920,h:1080,out:[[1920,1080],[1280,720],[1200,675]],hint:'Xの横長の投稿・YouTubeのサムネ'},x45:{name:'X少し縦長',w:1200,h:1350,out:[[1200,1350],[1080,1215]],hint:'Xの4:5くらいの投稿'},xsq:{name:'X正方形',w:1200,h:1200,out:[[1200,1200]],hint:'Xの正方形の投稿'},palmubg:{name:'Palmuのラジオ背景',w:1080,h:1920,out:[[1080,1920]],hint:'ラジオ配信の、画面いっぱいの背景'},free:{name:'好きな大きさ',w:1200,h:1200,out:[],hint:'自分で決める'}};
const outs=w=>w.fmt==='free'?[[w.w,w.h]]:FMT[w.fmt].out;
const CHEKI={x:84,y:84,w:1032,h:1190};
const FONTS=[['丸ゴシック','M PLUS Rounded 1c',800],['角ゴシック','Noto Sans JP',900],['明朝','Shippori Mincho B1',800],['デコール','Kaisei Decol',700],['モチポップ','Mochiy Pop One',400],['はちまる','Hachi Maru Pop',400],['ゆうせい','Yusei Magic',400],['デラゴシック','Dela Gothic One',400],['キウイ丸','Kiwi Maru',500],['オールド明朝','Zen Old Mincho',700]];
const ff=l=>{const f=FONTS[l.font]||FONTS[0];return`${f[2]} ${l.size}px "${f[1]}","Hiragino Maru Gothic ProN","Hiragino Kaku Gothic ProN",sans-serif`};
let assets=new Map(),works=[],packs=[],W=null,sel='',pane='add',hist=[],fut=[],guideOn=true,cat='CHAR',libCol='',favOn=false,wz=null,pend=null,bmps=new Map(),urls=new Map(),dl=null,saveT,saveState='',view='home',inWork=false;
const st=$('#studio'),lay=()=>W?.layers.find(l=>l.id===sel),clone=o=>JSON.parse(JSON.stringify(o));
const url=a=>{if(!urls.has(a.id))urls.set(a.id,URL.createObjectURL(a.blob));return urls.get(a.id)};
const oops=(e,t='うまくいきませんでした')=>{console.warn(e);toast(t,e instanceof PackError?e.message:/quota/i.test(e?.name)?'端末の空き容量が足りないようです':'もう一度ためしてください','shake')};
function studioXP(n){const k='studio:'+dayKey(),u=S.ledger[k]||0,x=Math.max(0,Math.min(n,25-u));if(x)S.ledger[k]=u+x;return gain({xp:x})}
const bmp=async id=>{if(!bmps.has(id))bmps.set(id,createImageBitmap(assets.get(id).blob).catch(e=>{bmps.delete(id);throw e}));return bmps.get(id)};
const ready=new Map();
async function need(w){ // 使う画像と書体がそろうまで待つ
  await Promise.all([...w.layers.flatMap(l=>[l.kind==='image'&&l.a,l.mask]).filter(a=>a&&assets.has(a)).map(async a=>ready.set(a,await bmp(a))),...w.layers.filter(l=>l.kind==='text').map(l=>document.fonts.load(ff({...l,size:40}),l.text||'あ').catch(()=>{}))])}
// ---- 描画。プレビューも書き出しも、この1つだけを使う
const mctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
function textBox(l){mctx.font=ff(l);const L=(l.text||' ').split('\n');return{L,w:Math.max(...L.map(t=>mctx.measureText(t).width))+l.sw*2,h:L.length*l.size*1.24+l.sw*2}}
const boxOf=l=>l.kind==='text'?textBox(l):{w:l.w,h:l.h};
function paintBg(c,w){const b=w.bg;if(!b||b.t==='none')return;if(b.t==='grad'){const g=c.createLinearGradient(0,0,w.w,w.h);g.addColorStop(0,b.a);g.addColorStop(1,b.b);c.fillStyle=g}else c.fillStyle=b.a;c.fillRect(0,0,w.w,w.h);if(!b.p)return;
  const u=Math.min(w.w,w.h)/12,dark=[1,3,5].reduce((s,i)=>s+parseInt(b.a.slice(i,i+2),16),0)<330;c.save();c.fillStyle=c.strokeStyle=dark?'#ffffff1f':'#ffffff73';
  if(b.p==='dot')for(let y=0,i=0;y<w.h+u;y+=u*.6,i++)for(let x=i%2*u*.6;x<w.w+u;x+=u*1.2){c.beginPath();c.arc(x,y,u*.13,0,7);c.fill()}
  if(b.p==='stripe'){c.lineWidth=u*.42;for(let x=-w.h;x<w.w+u;x+=u*1.2){c.beginPath();c.moveTo(x,w.h+u);c.lineTo(x+w.h+u*2,-u);c.stroke()}}
  if(b.p==='check')for(let y=0,i=0;y<w.h;y+=u,i++)for(let x=i%2*u;x<w.w;x+=u*2)c.fillRect(x,y,u,u);
  c.restore()}
// 図形。文字の下じきや飾りに使う
const SHAPES={box:'四角',circle:'まる',bubble:'吹き出し',ribbon:'リボン',heart:'ハート',star:'星',lace:'フリル',flame:'ほのお'};
function shapePath(c,l){const w=l.w,h=l.h,x=-w/2,y=-h/2;c.beginPath();
  if(l.shape==='circle')c.ellipse(0,0,w/2,h/2,0,0,7);
  else if(l.shape==='bubble'){const b=h*.83,r=Math.min(w,b)/2*l.rad,k=Math.min(w*.13,b*.4),t=x+Math.max(r,w*.2);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+b,r);c.arcTo(x+w,y+b,x,y+b,r);c.lineTo(Math.min(t+k,x+w-r),y+b);c.lineTo(t-k*.35,y+h);c.lineTo(t,y+b);c.arcTo(x,y+b,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  else if(l.shape==='ribbon'){const k=Math.min(h*.45,w*.2);[[0,0],[w,0],[w-k,h/2],[w,h],[0,h],[k,h/2]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](x+a,y+b));c.closePath()}
  else if(l.shape==='heart'){c.moveTo(0,y+h*.27);c.bezierCurveTo(-w*.1,y-h*.02,x,y-h*.04,x,y+h*.33);c.bezierCurveTo(x,y+h*.62,-w*.14,y+h*.8,0,y+h);c.bezierCurveTo(w*.14,y+h*.8,x+w,y+h*.62,x+w,y+h*.33);c.bezierCurveTo(x+w,y-h*.04,w*.1,y-h*.02,0,y+h*.27);c.closePath()}
  else if(l.shape==='star'){for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?.23:.5;c[i?'lineTo':'moveTo'](Math.cos(a)*r*w,Math.sin(a)*r*h)}c.closePath()}
  else if(l.shape==='lace'){const d=Math.min(w,h)*.045,a=Math.max(3,Math.round((w-d*2)/(d*2))),b=Math.max(3,Math.round((h-d*2)/(d*2))),p=(w-d*2)/a/2,q=(h-d*2)/b/2,X=w/2-d,Y=h/2-d,I=Math.PI;for(let i=0;i<a;i++)c.ellipse(-X+p*(2*i+1),-Y,p,d,0,I,I*2);for(let i=0;i<b;i++)c.ellipse(X,-Y+q*(2*i+1),d,q,0,-I/2,I/2);for(let i=0;i<a;i++)c.ellipse(X-p*(2*i+1),Y,p,d,0,0,I);for(let i=0;i<b;i++)c.ellipse(-X,Y-q*(2*i+1),d,q,0,I/2,I*1.5);c.closePath()}
  else if(l.shape==='flame'){const X=v=>x+w*v,Y=v=>y+h*v;c.moveTo(X(.5),Y(0));c.bezierCurveTo(X(.62),Y(.12),X(.7),Y(.2),X(.71),Y(.33));c.bezierCurveTo(X(.75),Y(.29),X(.77),Y(.22),X(.79),Y(.14));c.bezierCurveTo(X(.9),Y(.27),X(1),Y(.45),X(1),Y(.63));c.bezierCurveTo(X(1),Y(.86),X(.78),Y(1),X(.5),Y(1));c.bezierCurveTo(X(.22),Y(1),X(0),Y(.86),X(0),Y(.63));c.bezierCurveTo(X(0),Y(.48),X(.07),Y(.36),X(.17),Y(.22));c.bezierCurveTo(X(.2),Y(.3),X(.23),Y(.34),X(.28),Y(.37));c.bezierCurveTo(X(.3),Y(.22),X(.4),Y(.12),X(.5),Y(0));c.closePath()}
  else c.roundRect(x,y,w,h,Math.min(w,h)/2*l.rad)}
// by：この高さより下は描かない。box：この四角の外は描かない。立ち絵が、フレームの外へはみ出すのを防ぐ
const two=(c,l,a,b,hard)=>{const g=c.createLinearGradient(0,a,0,b);g.addColorStop(0,l.fill);if(hard){g.addColorStop(.48,l.fill);g.addColorStop(.52,l.fill2)}g.addColorStop(1,l.fill2);return g}; // 上下で2色
// mask：その画像の、すけていない所にだけ描く（リザルトの窓に、立ち絵や背景がかぶらないように）
let mskC;
function paintMask(c,l,cut){const b=ready.get(l.mask),o=mskC??=document.createElement('canvas');o.width=c.canvas.width;o.height=c.canvas.height;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.setTransform(c.getTransform());paintLayer(x,{...l,mask:'',op:1},cut);x.globalCompositeOperation='destination-in';x.drawImage(b,0,0,...l.mk);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=l.op;c.drawImage(o,0,0);c.restore()}
// 素材・図形・文字の中身だけを、いまの原点に描く
function paintBody(c,l){
  if(l.kind==='draw'||l.kind==='image'&&(l.er?.length||penLive(l)))return penBody(c,l);
  if(l.kind==='image'){const b=ready.get(l.a);if(l.flip)c.scale(-1,1);if(b)c.drawImage(b,-l.w/2,-l.h/2,l.w,l.h)}
  else if(l.kind==='shape'){if(l.flip)c.scale(-1,1);shapePath(c,l);c.fillStyle=l.fill2?two(c,l,-l.h/2,l.h/2,0):l.fill;c.fill();if(l.sw){c.lineJoin='round';c.strokeStyle=l.stroke;c.lineWidth=l.sw;c.stroke()}}
  else{const{L,w}=textBox(l);c.font=ff(l);c.textBaseline='middle';c.lineJoin='round';c.textAlign=l.align;const x=l.align==='left'?-w/2+l.sw:l.align==='right'?w/2-l.sw:0;
    for(const k of['sh','stroke','fill'])L.forEach((t,i)=>{const y=(i-(L.length-1)/2)*l.size*1.24;if(k==='sh'){if(l.sh){const o=l.size*.05;c.strokeStyle=l.sh;c.lineWidth=l.sw*2+1;c.strokeText(t,x+o*.6,y+o)}}else if(k==='stroke'){if(l.sw){c.strokeStyle=l.stroke;c.lineWidth=l.sw*2;c.strokeText(t,x,y)}}else{c.fillStyle=l.fill2?two(c,l,y-l.size*.44,y+l.size*.44,1):l.fill;c.fillText(t,x,y)}})}
}
// ふち（ed：内側から順に [{c:色,w:太さ}]、3本まで）。絵の形からの距離を測り、距離ごとに色をぬる。動かすだけなら描き直さない
const fxC=new Map();
function distance(px,w,h){ // 透明でない所からの距離（ピクセル）
  const g=new Float32Array(w*h),n=Math.max(w,h),f=new Float64Array(n),v=new Int32Array(n),z=new Float64Array(n+1),INF=1e12;
  for(let i=0;i<g.length;i++){const a=Math.min(1,Math.max(0,(px[i*4+3]/255-.1)/.8));g[i]=a<=0?INF:a>=.5?0:(.5-a)**2}
  const line=(o,st,n)=>{let any=false;for(let q=0;q<n;q++){f[q]=g[o+q*st];if(f[q]<INF)any=true}if(!any)return;let k=0;v[0]=0;z[0]=-INF;z[1]=INF;
    for(let q=1;q<n;q++){let s;do{const r=v[k];s=(f[q]-f[r]+q*q-r*r)/(2*(q-r))}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=INF}
    for(let q=0,k=0;q<n;q++){while(z[k+1]<q)k++;const r=v[k];g[o+q*st]=f[r]+(q-r)*(q-r)}};
  for(let x=0;x<w;x++)line(x,w,h);for(let y=0;y<h;y++)line(y*w,1,w);
  for(let i=0;i<g.length;i++)g[i]=Math.sqrt(g[i]);return g}
// 白フチつきの素材は、いちばん外側の点が灰色にくすんでいることがある。ふちを足すと線に見えるので、すぐ内側の白に合わせる（k＝素材の1点が、何ピクセル分か。立ち絵には使わない）
function cleanEdge(t,w,h,k){
  const im=t.getImageData(0,0,w,h),p=im.data,src=p.slice(),A=(x,y)=>x<0||y<0||x>=w||y>=h?0:src[(y*w+x)*4+3],K=2*k;let hit=0;
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){if(src[i+3]<8)continue;const R=src[i],G=src[i+1],B=src[i+2],hi=Math.max(R,G,B),lo=Math.min(R,G,B);if(lo>250||lo<100||hi-lo>30)continue;
    let gx=A(x+K,y)-A(x-K,y)+(A(x+K,y+K)-A(x-K,y-K)+A(x+K,y-K)-A(x-K,y+K))/2,gy=A(x,y+K)-A(x,y-K)+(A(x+K,y+K)-A(x-K,y-K)+A(x-K,y+K)-A(x+K,y-K))/2;const g=Math.hypot(gx,gy);if(g<40)continue;gx/=g;gy/=g;
    const at=n=>{const X=Math.round(x+gx*n*k),Y=Math.round(y+gy*n*k);return X<0||Y<0||X>=w||Y>=h?-1:(Y*w+X)*4},o=at(-3);if(o>=0&&src[o+3]>40)continue;
    const n1=at(2),n2=at(3);if([n1,n2].some(n=>n<0||src[n+3]<240||Math.min(src[n],src[n+1],src[n+2])<236))continue;p[i]=src[n2];p[i+1]=src[n2+1];p[i+2]=src[n2+2];hit++}
  if(hit)t.putImageData(im,0,0)}
function edged(l,s){
  const b=boxOf(l),sum=l.ed.reduce((n,e)=>n+e.w,0),m=l.kind==='image'?2:(l.sw||0)+(l.size||0)*.3+2,W0=b.w+(m+sum)*2,H0=b.h+(m+sum)*2,q=Math.min(s,2400/Math.max(W0,H0),Math.sqrt(3e6/(W0*H0))),w=Math.ceil(W0*q),h=Math.ceil(H0*q);
  const {x,y,r,op,ds,ed,pop,by,box,mask,mk,hide,lock,name,...core}=l,dk=JSON.stringify([core,w,h,l.kind==='text'&&document.fonts.check(ff({...l,size:40}),l.text||'あ')]),key=dk+JSON.stringify(ed),id=l.id+':'+w;
  let e=fxC.get(id);if(e?.key===key){fxC.delete(id);fxC.set(id,e);return e}
  const cv=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=c.getContext('2d');t.imageSmoothingQuality='high';return[c,t]},[c,t]=cv(),[c2,t2]=cv();
  t2.save();t2.translate(w/2,h/2);t2.scale(q,q);paintBody(t2,l);t2.restore();
  if(!ed.length){e={key,dk:'',c:c2,w:w/q,h:h/q};fxC.set(id,e);return e}
  if(l.kind==='image'&&l.role!=='CHAR')cleanEdge(t2,w,h,Math.max(1,Math.round(l.w*q/ready.get(l.a).width)));
  const d=e?.dk===dk?e.d:distance(t2.getImageData(0,0,w,h).data,w,h),im=t.createImageData(w,h),o=im.data;let a=0;const E=ed.map(e=>({e:(a+=e.w*q)+.5,c:[1,3,5].map(i=>parseInt(e.c.slice(i,i+2),16))})).reverse(),far=E[0].e;
  for(let i=0,p=0;i<d.length;i++,p+=4){const D=d[i];if(D>=far)continue;let R=E[0].c[0],G=E[0].c[1],B=E[0].c[2];for(let k=1;k<E.length;k++){const v=E[k].e-D;if(v<=0)break;const u=v<1?v:1,c=E[k].c;R+=(c[0]-R)*u;G+=(c[1]-G)*u;B+=(c[2]-B)*u}o[p]=R;o[p+1]=G;o[p+2]=B;o[p+3]=Math.min(1,far-D)*255}
  t.putImageData(im,0,0);t.drawImage(c2,0,0);c2.width=0;
  e={key,dk,d,c,w:w/q,h:h/q};fxC.delete(id);fxC.set(id,e);while(fxC.size>10)fxC.delete(fxC.keys().next().value);return e}
// cut：1=ぜんぶ、0〜1=上からその割合だけ、マイナス=その割合より下だけ
function paintLayer(c,l,cut=1){
  if(l.hide)return;if(l.mask&&ready.has(l.mask))return paintMask(c,l,cut);const m=c.getTransform(),s=Math.hypot(m.a,m.b);let join;c.save();if(l.by&&l.pop!==1){c.beginPath();c.rect(-9e4,-9e4,18e4,9e4+l.by);c.clip()}if(l.box&&(cut===1||cut<0)&&l.pop!==1){const[a,b,p,q]=l.box;c.beginPath();c.rect(a,b,p-a,q-b);c.clip()}c.translate(l.x,l.y);c.rotate(l.r*Math.PI/180);if(cut<1){const y=l.h*(Math.abs(cut)-.5);if(cut>0&&l.ds&&l.op===1){c.save();join=()=>{c.restore();c.beginPath();c.rect(-9e4,y-3/s,18e4,6/s);c.clip();body()}}c.beginPath();cut<0?c.rect(-9e4,l.op===1?y:y-1.5/s,18e4,9e4):c.rect(-9e4,-9e4,18e4,9e4+y);c.clip()}c.globalAlpha=l.op;
  const D=l.ds,fx=l.ed?.length&&(l.kind!=='image'||ready.has(l.a));
  // かげ（ds：{c:色,op:こさ,b:ぼかし,d:きょり,a:向き}）。向きは、素材をかたむけても変わらない
  if(D){const t=D.a*Math.PI/180;c.shadowColor=D.c+Math.round(D.op*255).toString(16).padStart(2,'0');c.shadowBlur=D.b*s;c.shadowOffsetX=Math.cos(t)*D.d*s;c.shadowOffsetY=Math.sin(t)*D.d*s}
  const lv=penLive(l),body=()=>{if((fx||D&&l.kind!=='image')&&lv!=='er'&&!(l.kind==='draw'&&!l.D.length)){const e=edged(fx?l:{...l,ed:[]},s);c.drawImage(e.c,-e.w/2,-e.h/2,e.w,e.h);if(lv)penBody(c,{...l,D:[]})}else paintBody(c,l)};
  body();
  join?.(); // かげがつなぎ目ににじんで線に見えないように、境目の帯だけ、かげなしで重ねる
  c.restore()}
function paintWork(c,w){
  const R=w.w/2,g=w.ring;
  if(w.fmt==='ring'){c.save();c.beginPath();c.arc(R,R,ringClip(w),0,7);c.clip()}
  paintBg(c,w);
  // 前景の手前に出す立ち絵（のせる=全部、とびだす=上のほうだけ）
  const own=w.fmt==='cheki'&&w.frame!==false,fi=w.fmt==='ring'?w.layers.length:Math.max(w.layers.findLastIndex(l=>l.role==='FG'&&!l.hide),own?w.layers.findLastIndex(l=>l.kind==='image'&&['BG','PAT','BASE','ART','CHAR'].includes(l.role)):-1),pops=w.layers.filter((l,i)=>l.pop&&(l.kind==='image'||w.fmt==='ring')&&(i<fi||own&&i===fi)),fr=()=>{if(own){c.save();c.fillStyle='#fffdfa';c.beginPath();c.rect(0,0,w.w,w.h);c.rect(CHEKI.x,CHEKI.y,CHEKI.w,CHEKI.h);c.fill('evenodd');c.restore()}pops.forEach(l=>paintLayer(c,l,l.pop))};
  if(fi<0)fr();w.layers.forEach((l,i)=>{if((w.fmt!=='ring'||l.role!=='RING')&&!(l.pop===1&&pops.includes(l)))paintLayer(c,l,l.ds&&l.pop&&pops.includes(l)?-l.pop:1);if(i===fi)fr()});
  if(w.fmt==='ring'){c.restore();if(g.on){const x=c.createLinearGradient(0,0,w.w,w.h);x.addColorStop(.1,g.a);x.addColorStop(.9,g.b);c.strokeStyle=x;c.lineWidth=R*g.w;c.beginPath();c.arc(R,R,R*(1-g.w/2),0,7);c.stroke()}for(const l of w.layers)if(l.role==='RING')paintLayer(c,l);fr()}
}
// 写真を切りぬく半径。リング素材のときは、真ん中の穴に合わせる
const holeCache=new Map();
function ringClip(w){const R=w.w/2,g=w.ring,l=w.layers.find(l=>l.role==='RING'&&!l.hide&&ready.has(l.a));if(g.on)return R*(1-g.w-g.gap);if(!l)return R;
  if(!holeCache.has(l.a)){const n=240,k=mctx.canvas;k.width=k.height=n;mctx.drawImage(ready.get(l.a),0,0,n,n);const d=mctx.getImageData(0,0,n,n).data,r=[];for(let a=0;a<96;a++){const t=a/96*2*Math.PI;let i=0;while(i<n/2&&d[((n/2+Math.sin(t)*i|0)*n+(n/2+Math.cos(t)*i|0))*4+3]<60)i++;r.push(i/(n/2))}r.sort((x,y)=>x-y);holeCache.set(l.a,r[48]<.2?1:Math.min(1,r[76]+.03))}
  return Math.min(R,holeCache.get(l.a)*l.w/2)}
async function bake(w,ow,oh,type='image/png'){await need(w);const c=document.createElement('canvas');c.width=ow;c.height=oh;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.scale(ow/w.w,oh/w.h);paintWork(x,w);return new Promise((ok,ng)=>c.toBlob(b=>b?ok(b):ng(new Error('画像にできませんでした')),type,.9))}
// ガイド（できあがりの画像には入らない）。k=画面での大きさ。どの形に、何が重なるか
const GUIDES=['thumb','header','ring','xheader','wall','wallhd','brom','palmubg'],hasGuide=f=>GUIDES.includes(f);
function paintGuide(c,w,k){if(!hasGuide(w.fmt))return;const A_=w.w,B_=w.h,f=w.fmt,DK='#0008',ln=q=>{for(const[t,col]of[[4,'#0008'],[2,'#fff']]){c.strokeStyle=col;c.lineWidth=t/k;c.beginPath();q();c.stroke()}},
  tx=(t,x,y,z)=>{c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`700 ${z}px "M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif`;c.fillText(t,x,y)},
  out=(x,y,r)=>{c.fillStyle=DK;c.beginPath();c.rect(0,0,A_,B_);c.arc(x,y,r,0,7);c.fill('evenodd')};
  c.save();
  if(f==='thumb'&&rkP()){out(A_/2,B_/2,A_/2);ln(()=>c.arc(A_/2,B_/2,A_/2-1/k,0,7));tx('丸の外は',A_*.085,B_*.93,A_*.03);tx('見えない',A_*.085,B_*.966,A_*.03)}
  else if(f==='thumb'){const u=A_/900,rr=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x*u,y*u,w*u,h*u,r*u);c.fill()};
    // 上下の帯はXで隠れる範囲、部品はIRIAMの一覧で重なる位置（900px基準）
    c.fillStyle='#0009';c.fillRect(0,0,A_,216*u);c.fillRect(0,685*u,A_,215*u);
    rr(41,41,171,97,24,'#ec5a6d');rr(231,41,343,97,24,'#fff');rr(762,41,95,97,24,'#fff');c.textAlign='center';c.textBaseline='middle';c.font=`600 ${62*u}px sans-serif`;c.fillStyle='#fff';c.fillText('LIVE',126*u,92*u);c.fillStyle='#3b86e0';c.fillText('000,000',402*u,92*u);c.strokeStyle='#e5a14f';c.lineWidth=14*u;c.beginPath();c.arc(809.5*u,90*u,26*u,0,7);c.stroke();
    tx('Xの表示で隠れるところ',A_/2,182*u,30*u);tx('Xの表示で隠れるところ',A_/2,860*u,30*u)}
  // 公式のヘッダーテンプレート（1125×480）で、アイコンが重なる丸：中心(562,314)・半径236
  else if(f==='header'){const y=B_*.655,q=B_*.492;c.fillStyle=DK;c.beginPath();c.arc(A_/2,y,q,0,7);c.fill();ln(()=>c.arc(A_/2,y,q,0,7));tx('アイコンが',A_/2,y-B_*.05,B_*.075);tx('重なるところ',A_/2,y+B_*.05,B_*.075)}
  // リング：アイコンにすると丸の外は切れる。内側の点線は、アイコンの絵が見えるところ
  else if(f==='ring'){out(A_/2,B_/2,A_/2);ln(()=>c.arc(A_/2,B_/2,A_/2-1/k,0,7));const q=ringClip(w);if(q<A_*.495){c.setLineDash([9/k,7/k]);ln(()=>c.arc(A_/2,B_/2,q,0,7));c.setLineDash([])}tx('丸の外は',A_*.085,B_*.93,A_*.03);tx('見えない',A_*.085,B_*.966,A_*.03)}
  // Palmuの公式資料の配信画面で、名前やコメント、ボタンが重なる位置
  else if(f==='palmubg'){c.fillStyle=DK;for(const[x,y,p,q]of[[0,0,1,.19],[.8,.19,.2,.08],[0,.7,.6,.2],[0,.9,1,.1]])c.fillRect(A_*x,B_*y,A_*p,B_*q);tx('名前や一言コメントが重なるところ',A_/2,B_*.1,44);tx('コメントが重なるところ',A_*.3,B_*.8,44);tx('ボタンが重なるところ',A_/2,B_*.95,44)}
  else{c.setLineDash([9/k,7/k]);if(f==='xheader')ln(()=>c.arc(A_*.145,B_,A_*.105,0,7));if(f==='brom')ln(()=>c.rect(35,35,A_-70,B_-70));if(f.startsWith('wall'))ln(()=>{c.rect(A_*.12,B_*.07,A_*.76,B_*.17);c.rect(A_*.06,B_*.9,A_*.88,B_*.07)})}
  c.restore()}
// 目のボタン。形にガイドがあるときだけ出す
const guideB=f=>hasGuide(f)?`<button class="rnd gd" data-a="sguide" aria-label="ガイドの表示" aria-pressed="${guideOn}">${ic(guideOn?'eye':'hide')}</button>`:'';
// かんたん作成の見本に、ガイドを重ねる
let gvW=null;
function gvDraw(w=gvW){gvW=w;const c=$('#gv');if(!c)return;const im=c.previousElementSibling,z=im.hidden?0:im.clientWidth;c.hidden=!(guideOn&&w&&z&&hasGuide(w.fmt));if(c.hidden)return;const d=Math.min(devicePixelRatio||1,2);c.width=Math.round(z*d);c.height=Math.round(im.clientHeight*d);const x=c.getContext('2d');x.scale(c.width/w.w,c.height/w.h);paintGuide(x,w,z/w.w)}
let raf,snap=null;
function draw2(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
  const cv=$('#cv');if(!cv||!W)return;const box=cv.parentElement.getBoundingClientRect(),k=Math.min((box.width-16)/W.w,(box.height-16)/W.h),d0=Math.min(devicePixelRatio||1,2),d=d0*Math.max(1,Math.min(penZ(),2600/(Math.max(W.w,W.h)*k*d0)));
  cv.style.width=W.w*k+'px';cv.style.height=W.h*k+'px';const pw=Math.round(W.w*k*d),ph=Math.round(W.h*k*d);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
  const c=cv.getContext('2d'),s=pw/W.w;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,pw,ph);c.scale(s,s);paintWork(c,W);
  const line=(f,col='#fff')=>{for(const[w,q]of[[4,'#0008'],[2,col]]){c.strokeStyle=q;c.lineWidth=w/k;c.beginPath();f();c.stroke()}};
  if(guideOn)paintGuide(c,W,k);
  if(snap)line(()=>{if(snap.x){c.moveTo(W.w/2,0);c.lineTo(W.w/2,W.h)}if(snap.y){c.moveTo(0,W.h/2);c.lineTo(W.w,W.h/2)}},'#ff6b8f');
  line.c=c;if(pane==='pen')penMark(line);
  const l=lay();if(l&&!l.hide&&(pane!=='pen'||penFrame())){const b=boxOf(l);c.save();c.translate(l.x,l.y);c.rotate(l.r*Math.PI/180);line(()=>c.rect(-b.w/2,-b.h/2,b.w,b.h),'#ff6b8f');c.restore()}
})}
// ---- 保存と元に戻す
// ペンの線は書きかえないので、写しをつくらずに同じものを指す
const shot=()=>({...clone({bg:W.bg,ring:W.ring,frame:W.frame}),layers:W.layers.map(({D,er,...l})=>({...clone(l),...(D&&{D:[...D]}),...(er&&{er:[...er]})}))});
function push(){hist.push(shot());if(hist.length>40)hist.shift();fut=[]}
function dirty(){saveState='…';bar();clearTimeout(saveT);saveT=setTimeout(store,500)}
async function store(){clearTimeout(saveT);if(!W)return;const w=W;w.at=Date.now();try{const k=360/Math.max(w.w,w.h);const old=w.thumb;w.thumb=await bake(w,Math.round(w.w*k),Math.round(w.h*k),'image/webp');if(tu.has(old))URL.revokeObjectURL(tu.get(old));await DB.put('works',{...clone({...w,thumb:0}),thumb:w.thumb});if(!works.includes(w))works.unshift(w);saveState=DB.mem?'閉じると消えます':'保存ずみ'}catch(e){saveState='保存できていません';oops(e,'保存できませんでした')}bar()}
function change(f){push();f();draw2();dirty();panel()}
// ---- 素材を置く
// 立ち絵の最初の位置。いま使っている背景と同じ素材セットに指定があれば、それに合わせる
const slotChar=w=>{const b=w.layers.find(l=>l.role==='BG'),k=b&&assets.get(b.a)?.pack;return k&&packs.find(p=>p.id===k)?.char||{x:.73,y:.585,w:.54,h:.83}};
function placed(a,w){
  const l={id:uid(),kind:'image',a:a.id,role:a.role,name:a.name,x:w.w/2,y:w.h/2,w:a.w,h:a.h,r:0,flip:false,op:1,lock:false,hide:false};let bw=w.w,bh=w.h,k;
  if(['BG','FG','PAT','RING','ART'].includes(a.role)){k=['BG','ART'].includes(a.role)?Math.max(bw/a.w,bh/a.h):Math.min(bw/a.w,bh/a.h)}
  else if(a.product&&a.w===a.h&&['TX','TAG','DEC'].includes(a.role))k=Math.min(bw,bh)/a.w;
  else if(a.role==='CHAR'&&w.fmt==='thumb'){const c=slotChar(w);l.x=c.x*w.w;l.y=c.y*w.h;k=Math.min(c.w*bw/a.w,c.h*bh/a.h)}
  else k=Math.min(bw*(a.role==='CHAR'?.9:.5)/a.w,bh*(a.role==='CHAR'?.95:.5)/a.h);
  l.w=a.w*k;l.h=a.h*k;l.lock=['BG','FG'].includes(a.role);return l}
const ORDER=['BG','PAT','BASE','ART','CHAR','FG','RING','DEC','TX','TAG','LOGO','OTHER'];
function insert(w,l){const o=ORDER.indexOf(l.role);let i=w.layers.length;if(['BG','PAT'].includes(l.role)){i=0;while(i<w.layers.length&&w.layers[i].kind==='image'&&ORDER.indexOf(w.layers[i].role)<=o)i++}else if(l.kind==='image')while(i>0&&w.layers[i-1].kind!=='shape'&&ORDER.indexOf(w.layers[i-1].role)>o)i--;w.layers.splice(i,0,l)}
const newWork=(fmt,name,z)=>({id:uid(),v:1,name:name||'あたらしい'+FMT[fmt].name,fmt,w:z?z[0]:FMT[fmt].w,h:z?z[1]:FMT[fmt].h,bg:fmt==='ring'?{t:'none'}:{t:'grad',a:'#ffe3ea',b:'#d9e6ff'},ring:{on:true,w:.1,gap:.02,a:'#ff8fb5',b:'#8fb8ff'},icon:'center',frame:true,layers:[],at:Date.now()});
// 文字・タグ・立ち絵の顔を、Xの一覧でも隠れない高さ（全体の24〜76%）に収める
const inkCache=new Map();
function ink(l){ // 透明な余白をのぞいた、実際に見えている範囲
  if(l.kind!=='image'){const b=boxOf(l);return[l.x-b.w/2,l.y-b.h/2,l.x+b.w/2,l.y+b.h/2]}
  if(!inkCache.has(l.a)){const c=mctx.canvas,n=200;c.width=c.height=n;mctx.drawImage(ready.get(l.a),0,0,n,n);const d=mctx.getImageData(0,0,n,n).data;let a=n,b=n,p=0,q=0;for(let i=0;i<n*n;i++)if(d[i*4+3]>30){const X=i%n,Y=(i/n)|0;a=Math.min(a,X);p=Math.max(p,X+1);b=Math.min(b,Y);q=Y+1}inkCache.set(l.a,p?[a/n,b/n,p/n,q/n]:[0,0,1,1])}
  let[a,b,p,q]=inkCache.get(l.a);if(l.flip)[a,p]=[1-p,1-a];return[l.x+(a-.5)*l.w,l.y+(b-.5)*l.h,l.x+(p-.5)*l.w,l.y+(q-.5)*l.h]}
async function xSafe(w){
  await need(w);const N=w.w,top=.255*N,bot=.745*N,T=w.layers.filter(l=>!l.hide&&(l.kind==='text'||['TX','TAG'].includes(l.role)&&ready.has(l.a)));
  const G=T.filter(l=>l.role==='TAG'),X=T.filter(l=>l.role==='TX'&&l.kind==='image');if(G.length&&X.length){const d=Math.min(...X.map(l=>ink(l)[1]))-Math.max(...G.map(l=>ink(l)[3]))-.012*N;if(d>0)for(const l of G)l.y+=d}
  if(T.length){const b=T.map(ink),x0=Math.min(...b.map(v=>v[0])),y0=Math.min(...b.map(v=>v[1])),x1=Math.max(...b.map(v=>v[2])),y1=Math.max(...b.map(v=>v[3])),k=Math.min(1.15,(bot-top)/(y1-y0),.92*N/(x1-x0)),nx=Math.max(.035*N,Math.min(x0,.965*N-(x1-x0)*k)),ny=(top+bot-(y1-y0)*k)/2;
    for(const l of T){l.x=nx+(l.x-x0)*k;l.y=ny+(l.y-y0)*k;if(l.kind==='text'){l.size*=k;l.sw*=k}else{l.w*=k;l.h*=k}}}
  for(const l of w.layers)if(l.role==='CHAR'&&l.kind==='image'&&ready.has(l.a)){const k=Math.min(.54*N/l.w,.83*N/l.h);l.w*=k;l.h*=k;l.r=0;l.x=.73*N;const b=ink(l);l.y+=top-b[1]}
}
const siblings=a=>a?.group&&a.color?[...assets.values()].filter(x=>x.group===a.group&&x.color):[];
function recolor(w,col,only){let n=0,miss=0;for(const l of w.layers){if(only&&l.id!==only)continue;const a=assets.get(l.a);if(!a?.color||!a.group)continue;const b=siblings(a).filter(x=>x.color===col).sort((x,y)=>y.at-x.at)[0];if(b){l.a=b.id;l.name=b.name;n++}else miss++}return{n,miss}}
const dots=(cols,cur,act)=>`<div class="dots">${Object.keys(COLORS).filter(c=>cols.has(c)).map(c=>`<button data-a="${act}:${c}" aria-pressed="${cur===c}" aria-label="${COLORS[c][0]}" title="${COLORS[c][0]}" style="--c:${COLORS[c][1]}"></button>`).join('')}</div>`;
// ---- 画面
const bar=()=>{const e=$('#sst');if(e)e.textContent=saveState;for(const[i,a]of[['#ud',hist],['#rd',fut]])if($(i))$(i).disabled=!a.length};
const file=(k,t,c='btn',x='')=>`<label class="${c}">${t}<input class="vh" type="file" data-s="${k}" ${k==='zip'?'accept=".zip,application/zip,application/x-zip-compressed"':'accept="image/png,image/jpeg,image/webp" multiple'} ${x}></label>`;
const head=(t,b='shome',x='')=>`<div class="top"><button class="rnd" data-a="${b}" aria-label="もどる">${ic('back')}</button><h1>${t}</h1>${x}</div>`;
const tu=new WeakMap(),thumb=w=>{if(!w.thumb)return'';if(!tu.has(w.thumb))tu.set(w.thumb,URL.createObjectURL(w.thumb));return`<img alt="" src="${tu.get(w.thumb)}">`};
function vStudio(){view='home';W=null;const own=packs.length;
  st.innerHTML=`<div class="page">${head('画像スタジオ','sexit',`<button class="btn sm" data-a="slib">${ic('box')}素材</button>`)}${guide(own?'きょうはどんな枠にする？色と文字をえらぶだけで作れるよ':'サムネを作ろう！素材ZIPは、そのまま読みこめるよ','nod')}
  <h2>えらぶだけでつくる</h2><div class="big4">${[['swiz','wand','サムネ','配信の表紙に'],['soha','sun','おはV','朝のあいさつ'],['srew','gift','返礼品','チェキ・壁紙'],['sinfo','type','お知らせ','景品・予定']].map(([a,i,t,s],n)=>`<button class="btn ${n?'':'pri'}" data-a="${a}">${ic(i)}<span>${t}<small>${s}</small></span></button>`).join('')}${rkP()?`<button class="btn b1" data-a="srad">${ic('radio')}<span>ラジオ背景<small>配信中の、画面いっぱいの背景</small></span></button>`:''}<button class="btn b1" data-a="sres">${ic('chart')}<span>月間リザルト<small>${rkP()?'1か月の数字を、かわいい1枚に':'IRIAMのライバーレポートを、かわいい1枚に'}</small></span></button></div>
  <h2>自由につくる</h2><div class="tiles t4">${Object.keys(FMT).filter(k=>rkP()||k!=='palmubg').map(k=>`<button class="tile" data-a="${k==='free'?'sfree':'snew:'+k}"><i class="shape ${k}"></i>${{thumb:'サムネ',header:'IRIAM<br>ヘッダー',ring:'リング',xheader:'X<br>ヘッダー',wall:'壁紙',wallhd:'壁紙<br>16:9',cheki:'チェキ',brom:'ブロマイド',ohayo:'おはV<br>X縦長',xwide:'X横長',x45:'X<br>少し縦長',xsq:'X正方形',palmubg:'Palmu<br>ラジオ背景',free:'好きな<br>大きさ'}[k]}</button>`).join('')}</div>
  <div class="card"><h2>素材を入れる</h2><p class="sub">彩レシピの素材は、買ったZIPを選ぶだけ。色や種類を自動で仕分けます。ほかのお店の素材や、自分の立ち絵も使えます。</p>${file('zip',ic('box')+'素材ZIPを読みこむ','btn wide')}${file('img',ic('img')+'立ち絵・画像を追加','btn wide')}</div>
  <h2>つくった作品</h2>${works.length?`<div class="works">${works.map(w=>`<div class="work"><button data-a="sedit:${w.id}" aria-label="${esc(w.name)}をひらく">${thumb(w)}</button><strong>${esc(w.name)}</strong><button class="btn sm" data-a="smenu:${w.id}">操作</button></div>`).join('')}</div>`:'<p class="sub">作品はここに並びます。</p>'}
  <div class="card"><h2>素材のあつかい</h2><p class="sub">画像を重ねて合成するだけのツールです。AI学習やAI生成はしません。画像はこの端末のブラウザの中に保存され、彩レシピには送られません。${window.syOn?'「別の端末と情報をそろえる」をオンにしたときだけ、自分のGoogleドライブにも保存されます。':''}素材を使える範囲は、それぞれの利用規約を確認してください。</p></div></div>`;st.scrollTop=0;setTimeout(()=>act(st.querySelector('.guide'),'nod'),250)}
function vEditor(){view='edit';penReset();
  st.innerHTML=`<div class="ed"><div class="top"><button class="rnd" data-a="sback" aria-label="作品一覧へもどる">${ic('back')}</button><button class="ename" data-a="srename:${W.id}"><strong>${esc(W.name)}</strong><small id="sst">${saveState}</small></button><button class="rnd" id="ud" data-a="sundo" aria-label="元に戻す">${ic('undo')}</button><button class="rnd" id="rd" data-a="sredo" aria-label="やり直す">${ic('redo')}</button><button class="btn pri sm" data-a="sexport">保存</button></div>
  <div class="cvw"><canvas id="cv" tabindex="0" aria-label="${esc(W.name)}の編集画面"></canvas>${guideB(W.fmt)}</div>
  <div class="etabs">${[['add','素材','img'],['text','文字','type'],['pen','ペン','brush'],['color','いろ','pal'],['layers','重なり','lay'],['edit','調整','tune']].map(([k,n,i])=>`<button data-a="span:${k}">${ic(i)}${n}</button>`).join('')}</div><div id="pn"></div></div>`;
  bindCanvas($('#cv'));panel();bar();need(W).then(draw2).catch(e=>oops(e,'読めない素材があります'));draw2()}
const RG=(l,k,min,max,v,step=1)=>`<label class="rg"><span>${l}</span><input type="range" data-e="${k}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
const CP=(l,k,v)=>`<label class="cp">${l}<input type="color" data-e="${k}" value="${v}"></label>`;
function panel(){const p=$('#pn');if(!p)return;if(pane!=='pen'&&penZ()>1)penReset();const y=p.dataset.k===pane?p.scrollTop:0;p.dataset.k=pane;document.querySelectorAll('.etabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='span:'+pane));p.innerHTML={add:pAdd,text:pText,pen:pPen,color:pColor,layers:pLayers,edit:pEdit}[pane]();p.scrollTop=y}
const card=(a,act)=>`<div class="fw"><button class="as" data-a="${act}:${a.id}"><img alt="" loading="lazy" src="${url(a)}">${esc(WORDS[a.word]||a.name)}${a.slot?`<small>${{A:'小・',B:'大・'}[a.slot[0]]||''}${a.slot[1]}段目</small>`:''}</button>${favB(a.id,WORDS[a.word]||a.name)}</div>`;
// お気に入りだけを見るときは、種類も色も分けずにならべる
function favs_(act){const O=Object.keys(ROLES),L=[...assets.values()].filter(a=>S.favs.includes(a.id)).sort((a,b)=>O.indexOf(a.role)-O.indexOf(b.role));return L.length?`<div class="ag">${L.map(a=>card(a,act)).join('')}</div>`:'<p class="sub">素材の右上のハートを押すと、ここに集まります。</p>'}
function pick_(role,act){let L=[...assets.values()].filter(a=>a.role===role);const cols=new Set(L.map(toneOf).filter(Boolean)),own=L.some(a=>!a.color);if(cols.size&&!cols.has(libCol)&&!(own&&libCol==='*'))libCol=own?'*':[...cols][0];if(cols.size&&libCol!=='*')L=L.filter(a=>toneOf(a)?toneOf(a)===libCol:!a.product); // 色のわからない彩レシピの素材は「ぜんぶの色」だけに出す
  const fits=a=>W&&['BG','FG'].includes(role)&&Math.abs(a.w/a.h/(W.w/W.h)-1)<.02?(W.fmt==='ohayo')===!!a.product?.startsWith('OHAYO')?2:1:0; // いま作っている形に合う素材を先に出す
  L.sort((a,b)=>fits(b)-fits(a)||(a.word+a.slot).localeCompare(b.word+b.slot)||b.at-a.at);const n=r=>[...assets.values()].filter(a=>a.role===r).length;
  return`<div class="chips"><button data-a="sfav" aria-pressed="${favOn}">${ic('heart')}お気に入り</button>${Object.entries(ROLES).filter(([r])=>r===role||['CHAR','BG'].includes(r)||n(r)).map(([r,t])=>`<button data-a="scat:${r}" aria-pressed="${!favOn&&r===role}">${t}</button>`).join('')}</div>${favOn?favs_(act):`${cols.size>1||own&&cols.size?(own?`<div class="chips"><button data-a="slcol:*" aria-pressed="${libCol==='*'}">ぜんぶの色</button></div>`:'')+dots(cols,libCol,'slcol'):''}<div class="ag">${L.map(a=>card(a,act)).join('')}</div>`}`}
function pAdd(){return pick_(cat,'sput')+`<div class="row">${cat==='CHAR'&&!isMate()?`<button class="btn sm grow" data-a="sbuddy">${esc(nm())}をのせる</button>`:''}${file('img',ROLES[cat]+'を追加','btn sm grow')}${file('zip','素材ZIP','btn sm grow')}</div>`}
const SHP=()=>`<b>図形を入れる</b><div class="wr">${Object.entries(SHAPES).map(([k,t])=>`<button data-a="sshape:${k}">${t}</button>`).join('')}</div>`;
function pText(){const l=lay();if(l?.kind!=='text')return`<p class="sub">すきな言葉を入れられます。</p><button class="btn pri wide" data-a="stext">${ic('plus')}文字を入れる</button>${W.layers.filter(x=>x.kind==='text').map(x=>`<button class="btn sm wide" data-a="ssel:${x.id}">${esc(x.text.slice(0,20)||'（からっぽ）')}</button>`).join('')}${SHP()}`;
  return`<label class="field">文字<textarea data-e="text" maxlength="200" rows="2">${esc(l.text)}</textarea></label><div class="chips">${FONTS.map((f,i)=>`<button data-a="sfont:${i}" aria-pressed="${l.font===i}" style="font-family:'${f[1]}';font-weight:${f[2]}">${f[0]}</button>`).join('')}</div><div class="row">${CP('文字','fill',l.fill)}${l.fill2?CP('下の色','fill2',l.fill2):''}${CP('フチ','stroke',l.stroke)}<div class="chips">${[['left','左'],['center','中'],['right','右']].map(([k,t])=>`<button data-a="salign:${k}" aria-pressed="${l.align===k}">${t}</button>`).join('')}</div></div>${RG('大きさ','size',20,400,l.size)}${RG('フチの太さ','sw',0,60,l.sw)}<button class="btn sm wide" data-a="stext">${ic('plus')}べつの文字を入れる</button>${SHP()}`}
function pColor(){const cols=new Set(W.layers.flatMap(l=>siblings(assets.get(l.a)).map(a=>a.color))),cur=W.layers.map(l=>assets.get(l.a)?.color).find(Boolean),b=W.bg,g=W.ring;
  return`${cols.size?`<h2>素材の色をまとめて変える</h2>${dots(cols,cur,'srecol')}<p class="sub">立ち絵や、自分で入れた文字はそのままです。</p>`:''}${W.fmt==='ring'?`<h2>リング</h2><label class="chk"><input type="checkbox" data-e="ringon" ${g.on?'checked':''}>2色のリングをつける</label><div class="row">${CP('はじめ','ringa',g.a)}${CP('おわり','ringb',g.b)}</div>${RG('太さ','ringw',.03,.25,g.w,.005)}${RG('すきま','ringgap',0,.1,g.gap,.005)}`:''}
  ${W.fmt==='cheki'?`<label class="chk"><input type="checkbox" data-e="frame" ${W.frame!==false?'checked':''}>白いフチをつける</label>`:''}
  <h2>背景の色</h2><div class="chips">${[['none','透明'],['solid','1色'],['grad','グラデ']].map(([k,t])=>`<button data-a="sbg:${k}" aria-pressed="${b.t===k}">${t}</button>`).join('')}</div>${b.t!=='none'?`<div class="row">${CP(b.t==='grad'?'はじめ':'色','bga',b.a)}${b.t==='grad'?CP('おわり','bgb',b.b):''}</div><b>もよう</b><div class="chips">${[['','なし'],['dot','水玉'],['stripe','ストライプ'],['check','チェック']].map(([k,t])=>`<button data-a="spat:${k}" aria-pressed="${(b.p||'')===k}">${t}</button>`).join('')}</div>`:''}`}
// アイコンリングでの、見えている順番（0=リングの内側、1=リングの素材、2=リングの上）
const zoneOf=l=>l.role==='RING'?1:l.pop?2:0;
const zOrder=w=>w.fmt==='ring'?[0,1,2].flatMap(z=>w.layers.filter(l=>zoneOf(l)===z)):[...w.layers];
function pLayers(){if(!W.layers.length)return'<p class="sub">まだ何も置いていません。「素材」から選んでね。</p>';
  const ring=W.fmt==='ring',Z=zOrder(W).reverse(),row=Z.map(layRow);if(ring&&W.ring.on)row.splice(Z.filter(l=>zoneOf(l)===2).length,0,`<div class="lr rg"><i class="swc" style="background:linear-gradient(135deg,${esc(W.ring.a)},${esc(W.ring.b)})"></i><b>リング</b></div>`);
  return row.join('')+`<p class="sub">${ring?'上にあるものほど手前です。矢印でリングより上へ動かすと、リングの手前に出ます。':'上にあるものほど手前です。'}固定したものは画面でつかめないので、下の素材を動かせます。</p>`}
const lname=l=>{const a=assets.get(l.a);return a&&!a.product?a.name:l.name};
const layRow=l=>`<div class="lr ${l.id===sel?'on':''}"><button class="ln" data-a="ssel:${l.id}">${l.kind==='text'?ic('type'):l.kind==='draw'?ic('brush'):l.kind==='shape'?`<i class="swc" style="background:${esc(l.fill)}"></i>`:assets.has(l.a)?`<img alt="" src="${url(assets.get(l.a))}">`:ic('x')}<span>${esc(l.kind==='text'?l.text.slice(0,16)||'文字':l.kind==='shape'?SHAPES[l.shape]:l.kind==='draw'?l.name:assets.has(l.a)?lname(l):'見つからない素材')}${W.fmt==='ring'&&!['BG','RING'].includes(l.role)?`<small>${{on:'リングの上',pop:'上のほうだけリングの上',in:'リングの内側'}[stackOf(l)]}</small>`:''}</span></button>${[...(W.fmt==='ring'&&l.role==='RING'?[]:[['sord:'+l.id+':1','up','前へ'],['sord:'+l.id+':-1','down','後ろへ']]),['slock:'+l.id,l.lock?'lock':'open',l.lock?'固定をはずす':'固定する'],['sshow:'+l.id,l.hide?'hide':'eye',l.hide?'表示する':'かくす']].map(([a,i,t])=>`<button data-a="${a}" aria-label="${t}" ${i==='lock'||i==='hide'?'class="act"':''}>${ic(i)}</button>`).join('')}</div>`;
// ふちとかげ。背景には出さない
const EDC=['#ffffff','#ff8fb5','#ffffff'],unit=()=>Math.min(W.w,W.h);
// 素材のうしろに見えている色から、同じ色みの暗い色をつくる。うしろが透明なら、もとの色のまま
function shadeFrom(l,W_=W){
  const n=48,k=n/Math.max(W_.w,W_.h),c=document.createElement('canvas');c.width=Math.ceil(W_.w*k);c.height=Math.ceil(W_.h*k);const t=c.getContext('2d',{willReadFrequently:true});t.scale(k,k);paintBg(t,W_);for(const x of W_.layers){if(x.id===l.id)break;paintLayer(t,x)}
  const b=boxOf(l),x0=Math.max(0,Math.floor((l.x-b.w/2)*k)),y0=Math.max(0,Math.floor((l.y-b.h/2)*k)),x1=Math.min(c.width,Math.ceil((l.x+b.w/2)*k)),y1=Math.min(c.height,Math.ceil((l.y+b.h/2)*k));if(x1<=x0||y1<=y0)return'';
  const d=t.getImageData(x0,y0,x1-x0,y1-y0).data,m=[0,0,0];let q=0,al=0;for(let i=0;i<d.length;i+=4){const v=d[i+3]/255,u=v*(.15+(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]))/255);al+=v;q+=u;for(let j=0;j<3;j++)m[j]+=d[i+j]*u}
  if(al<d.length/4*.3)return'';const[R,G,B]=m.map(v=>v/q/255),warm=v=>v>38&&v<72?Math.max(30,v-14):v,hi=Math.max(R,G,B),lo=Math.min(R,G,B),D=hi-lo,L=(hi+lo)/2,S=D?D/(1-Math.abs(2*L-1)):0,h=D?(hi===R?((G-B)/D+6)%6:hi===G?(B-R)/D+2:(R-G)/D+4)*60:0,hu=warm(h),sat=D<.03?S*.5:Math.min(.6,Math.max(.32,S*.8)),li=Math.min(.3,Math.max(.1,L*.42)),a=sat*Math.min(li,1-li),f=n=>{const z=(n+hu/30)%12;return Math.round((li-a*Math.max(-1,Math.min(z-3,9-z,1)))*255).toString(16).padStart(2,'0')};
  return'#'+f(0)+f(8)+f(4)}
function pFx(l,u=unit()){if(l.role==='BG')return'';const D=l.ds,L=l.ed||[];
  return`<div class="fx"><div class="fxh"><b>ふち（3重まで）</b>${L.length<3?`<button class="btn sm" data-a="sedge">${ic('plus')}${L.length?'ふちを重ねる':'ふちをつける'}</button>`:''}</div>${L.map((e,i)=>`<div class="fxr">${CP(L.length>1?i+1+'本目'+(i?i===L.length-1?'（外側）':'':'（内側）'):'色','ed'+i+'c',e.c)}<button class="rnd" data-a="sedgex:${i}" aria-label="${i+1}本目のふちをはずす">${ic('x')}</button>${RG('太さ','ed'+i+'w',1,Math.round(u*.05),e.w,.5)}</div>`).join('')}
  <div class="fxh"><b>かげ</b><button class="btn sm" data-a="sshade" aria-pressed="${!!D}">${D?ic('x')+'はずす':ic('plus')+'かげをつける'}</button></div>${D?`<div class="row">${CP('色','dsc',D.c)}<button class="btn sm grow" data-a="sshadec">背景になじむ色にする</button></div>${RG('かげのこさ','dsop',.05,1,D.op,.05)}${RG('ぼかし','dsb',0,Math.round(u*.08),D.b,.5)}${RG('はなれ具合','dsd',0,Math.round(u*.08),D.d,.5)}${RG('向き','dsa',0,360,D.a,5)}`:''}</div>`}
function pEdit(){const l=lay();if(!l)return(W.fmt==='thumb'&&W.layers.length?`<button class="btn wide" data-a="xlay">${ic('eye')}Xでも見える配置にする</button>`:'')+'<p class="sub">画面の素材をタップすると、大きさや向きを変えられます。背景と前景は最初から固定してあります。「重なり」から選んでください。</p>';
  const a=assets.get(l.a),sib=new Set(siblings(a).map(x=>x.color)),k=l.kind==='text'?0:l.w/W.w*100;
  return`<strong>${esc(l.kind==='text'?l.text.slice(0,20):l.kind==='shape'?SHAPES[l.shape]:lname(l))}${l.lock?'（固定中）':''}</strong>${sib.size>1?dots(sib,a.color,'srecol1'):''}${l.kind==='shape'?`<div class="row">${CP('色','fill',l.fill)}${l.fill2?CP('下の色','fill2',l.fill2):''}${CP('フチ','stroke',l.stroke)}</div>${RG('よこ','bw',2,120,k,.5)}${RG('たて','bh',1,120,l.h/W.h*100,.5)}${RG('フチの太さ','sw',0,60,l.sw)}${['box','bubble'].includes(l.shape)?RG('角のまるみ','rad',0,1,l.rad,.05):''}`:['image','draw'].includes(l.kind)?RG('大きさ','scale',5,300,k,.5):RG('大きさ','size',12,400,l.size)}${RG('かたむき','r',-180,180,l.r)}${RG('こさ','op',.05,1,l.op,.05)}${pFx(l)}
  ${(l.kind==='image'||W.fmt==='ring')&&!['BG','FG','RING'].includes(l.role)&&frontOf(W)?`<b>${W.fmt==='ring'?'リング':'フレーム'}との重ね方</b><div class="chips">${RW_STACK.filter(([k])=>k!=='pop'||l.kind==='image').map(([k,t])=>`<button data-a="sstack:${k}" aria-pressed="${stackOf(l)===k}">${t}</button>`).join('')}</div>${stackOf(l)==='pop'?RG('とびだす所','pop',.05,.99,l.pop,.01):''}`:''}
  <div class="row">${l.kind!=='text'?'<button class="btn sm grow" data-a="sflip">左右反転</button>':''}<button class="btn sm grow" data-a="scenter">まんなかへ</button>${l.kind==='image'?'<button class="btn sm grow" data-a="sfit">画面に合わせる</button>':''}<button class="btn sm grow" data-a="sdup">ふやす</button><button class="btn sm grow" data-a="slock:${l.id}">${l.lock?'固定をはずす':'固定する'}</button><button class="btn sm bad grow" data-a="sdel">消す</button></div>`}
// ---- 指での操作。1本で移動、2本で大きさと向き。絵のまわりの余白から始めても動かせる
function bindCanvas(cv){const bx=cv.parentElement;
  const pts=new Map();let g=null,tap=false;const at=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W.w,y:(e.clientY-r.top)/r.height*W.h}};
  const hit=p=>{for(const l of zOrder(W).reverse()){if(l.lock||l.hide)continue;const b=boxOf(l),t=-l.r*Math.PI/180,dx=p.x-l.x,dy=p.y-l.y;let x=dx*Math.cos(t)-dy*Math.sin(t),y=dx*Math.sin(t)+dy*Math.cos(t);if(Math.abs(x)>b.w/2||Math.abs(y)>b.h/2)continue;if(l.kind==='draw'){if(penHit(l,p))return l;continue}if(l.kind!=='image')return l;if(l.er?.length&&!penHit(l,p))continue;
    const m=ready.get(l.a);if(!m)continue;if(l.flip)x=-x;const c=mctx.canvas;c.width=c.height=9;const s=m.width/l.w,q=24*s;mctx.drawImage(m,(x+l.w/2)*s-q,(y+l.h/2)*s-q,q*2,q*2,0,0,9,9);if(mctx.getImageData(0,0,9,9).data.some((v,i)=>i%4===3&&v>20))return l}return null};
  const start=()=>{const l=lay(),v=[...pts.values()];g=l&&!l.lock?{o:clone(l),v,moved:false}:null};
  bx.onpointerdown=e=>{if(e.target.closest('button'))return;if(pane==='pen')return penEv('down',e,at,bx);bx.setPointerCapture(e.pointerId);const p=at(e);pts.set(e.pointerId,p);if(pts.size===1){const l=hit(p);tap=!l;if(!l){g=null;return}const n=l.id;if(n!==sel){sel=n;if(['edit','text'].includes(pane)||n&&pane!=='layers')pane=n?(l.kind==='text'?'text':'edit'):pane;panel()}}else tap=false;start();draw2()};
  bx.onpointermove=e=>{if(pane==='pen')return penEv('move',e,at,bx);if(!pts.has(e.pointerId))return;pts.set(e.pointerId,at(e));if(!g)return;const l=lay(),v=[...pts.values()],o=g.o;if(!l)return;
    if(!g.moved){if(Math.hypot(v[0].x-g.v[0].x,v[0].y-g.v[0].y)<W.w*.006&&v.length<2)return;push();g.moved=true}
    if(v.length>1&&g.v.length>1){const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),an=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),k=Math.max(.05,d(v[0],v[1])/Math.max(1,d(g.v[0],g.v[1])));
      if(l.kind==='text')l.size=Math.max(12,Math.min(600,o.size*k));else{const q=Math.max(16/Math.min(o.w,o.h),Math.min(k,W.w*6/o.w));l.w=o.w*q;l.h=o.h*q}
      l.r=((o.r+(an(v[0],v[1])-an(g.v[0],g.v[1]))*180/Math.PI+540)%360)-180;if(Math.abs(l.r)<3)l.r=0;l.x=o.x+(v[0].x+v[1].x-g.v[0].x-g.v[1].x)/2;l.y=o.y+(v[0].y+v[1].y-g.v[0].y-g.v[1].y)/2}
    else{l.x=o.x+v[0].x-g.v[0].x;l.y=o.y+v[0].y-g.v[0].y;const t=W.w*.012;snap={x:Math.abs(l.x-W.w/2)<t,y:Math.abs(l.y-W.h/2)<t};if(snap.x)l.x=W.w/2;if(snap.y)l.y=W.h/2}
    l.x=Math.max(-W.w,Math.min(W.w*2,l.x));l.y=Math.max(-W.h,Math.min(W.h*2,l.y));draw2()};
  bx.onpointerup=bx.onpointercancel=e=>{if(pane==='pen')return penEv(e.type==='pointercancel'?'cancel':'up',e,at,bx);if(!pts.delete(e.pointerId))return;const m=g?.moved;snap=null;if(tap&&!pts.size&&sel){sel='';panel()}if(pts.size)start();else g=null;draw2();if(m){dirty();panel()}};
  cv.onwheel=e=>{if(pane==='pen')return penWheel(e);const l=lay();if(!l||l.lock)return;e.preventDefault();const k=e.deltaY<0?1.05:.95;push();if(l.kind==='text')l.size=Math.max(12,Math.min(600,l.size*k));else{l.w*=k;l.h*=k}draw2();dirty()};
  cv.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();return e.shiftKey||/y/i.test(e.key)?A.sredo():A.sundo()}const l=lay(),s=e.shiftKey?20:4,d={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(!l||l.lock)return;if(d){e.preventDefault();push();l.x+=d[0];l.y+=d[1];draw2();dirty()}if(e.key==='Delete')A.sdel()};
}
new ResizeObserver(()=>{draw2();gvDraw()}).observe(st);
// 絵をつくる画面では、2本の指でページごと大きくならないようにする。もう大きくなっているときは、もとに戻せるように止めない
const zoomed=()=>(window.visualViewport?.scale||1)>1.01,noZoom=e=>{if(e.cancelable&&$('#studio:not([hidden]) .ed')&&!$('#layer').firstChild&&!zoomed()&&(e.touches?e.touches.length>1:true))e.preventDefault()};
for(const k of['gesturestart','gesturechange','touchstart','touchmove'])document.addEventListener(k,noZoom,{passive:false});
// 大きくなったまま絵をつくる画面をひらいたら、もとの大きさに戻す
function fitZoom(){const m=$('meta[name=viewport]');if(!m||!zoomed()||/maximum/.test(m.content))return;const c=m.content;m.content=c+',maximum-scale=1';setTimeout(()=>m.content=c,400)}
new MutationObserver(()=>{if($('#studio:not([hidden]) .ed'))fitZoom()}).observe(st,{childList:true});
let touching='';
st.addEventListener('input',e=>{const k=e.target.dataset.e;if(!k||!W)return;if(touching!==k){push();touching=k}const v=e.target.value,l=lay(),n=+v,g=W.ring;
  if(k==='scale'){const q=n/100*W.w/l.w;l.w*=q;l.h*=q}else if(k==='bw')l.w=n/100*W.w;else if(k==='bh')l.h=n/100*W.h;else if(k==='text')l.text=v;else if(['fill','fill2','stroke'].includes(k))l[k]=v;else if(['size','sw','r','op','pop','rad'].includes(k))l[k]=n;
  else if(/^ed\d[cw]$/.test(k)){const e=l.ed[+k[2]];k[3]==='c'?e.c=v:e.w=n}else if(/^ds/.test(k)){const q=k.slice(2);l.ds[q]=q==='c'?v:n}else if(k==='bga')W.bg.a=v;else if(k==='bgb')W.bg.b=v;else if(k==='ringa')g.a=v;else if(k==='ringb')g.b=v;else if(k==='ringw')g.w=n;else if(k==='ringgap')g.gap=n;else if(k==='ringon')g.on=e.target.checked;else if(k==='frame')W.frame=e.target.checked;
  if(k==='text')need(W).then(draw2);draw2();dirty()});
st.addEventListener('change',e=>{if(e.target.dataset.e)touching=''});
// ---- 読みこみ
document.addEventListener('change',async e=>{const k=e.target.dataset?.s;if(!k)return;const fs=[...e.target.files];e.target.value='';if(!fs.length)return;
  if(k==='zip')return zipIn(fs[0]);
  if(k==='img')await addImages(fs,e.target.dataset.role||(view==='edit'?cat:view==='lib'?'AUTO':'CHAR'))});
// ZIPの中身を見分けて、受け取りの画面を出す（「3Dの姿」の画面にZIPを入れた時も、ここに来る）
async function zipIn(f){open(`<div class="fit" id="ld" style="width:150px">${mascot()}</div><h2>中身を見ているよ</h2><p class="sub">${esc(f.name)}</p>`,{mid:1});const t=setInterval(()=>act($('#ld'),'nod'),900);
    try{await loadStudio();pend=await openPack(f);pend.file=f.name;await packSheet()}catch(x){close();oops(x,'読みこめませんでした')}finally{clearInterval(t)}}
// iPadの写真などの、長い英数字だけの名前は、役割の名前に置きかえる
const okName=(n,role)=>/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(n)||!n?ROLES[role]||'画像':n.slice(0,40);
async function addImages(fs,role){const auto=role==='AUTO';if(auto)role='OTHER';let add=[],ng=0,oha=null;
  for(const f of fs.slice(0,60))try{let b=await createImageBitmap(f),blob=f;const k=Math.min(1,LIMIT.side/Math.max(b.width,b.height),Math.sqrt(LIMIT.px/(b.width*b.height)));let w=b.width,h=b.height;
    if(k<1||f.size>LIMIT.image){w=Math.floor(w*k);h=Math.floor(h*k);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(b,0,0,w,h);blob=await new Promise(r=>c.toBlob(r,'image/webp',.92))}b.close();
    const n=parseName(f.name)||{product:'',color:'',word:'',slot:'',group:'',role,name:''},a={...n,w,h,blob:new Blob([await blob.arrayBuffer()],{type:blob.type})};if(!a.product){const nm0=f.name.replace(/\.\w+$/,'');if(role!=='OHA')try{const g=await sortArt(a,nm0);a.tone=g.tone;if(auto)a.role=g.role}catch(x){console.warn(x)}a.name=okName(nm0,a.role)}add.push(a)}catch(x){console.warn(x);ng++}
  if(role==='OHA')try{oha=await ohaSort(add);add=oha.list}catch(x){return oops(x,'読みこめませんでした')}
  try{const r=await register(add,null);if(!r.length&&add.length&&!['edit','wiz','rew','oha','info','res','rad'].includes(view))toast('もう入っているよ','同じ画像は登録ずみです','nod');else if(r.length){if(auto){cat=r[0].role;libCol='*'}reward(studioXP(2),auto?`${r.length}枚を仕分けたよ（${tally(r)}）`:`${r.length}枚の素材が入ったよ`)}}catch(x){return oops(x,'保存できませんでした')}
  if(ng)toast(`${ng}枚は読めませんでした`,'PNG・JPEG・WebPの画像を選んでください','shake');
  const last=[...assets.values()].at(-1);if(view==='rad'){const a=assets.get(add[0]?.id);if(a?.role==='CHAR')rb.char=a.id;else if(a?.role==='BG')rb.bg=a.id;vRad()}else if(view==='res'){const a=assets.get(add[0]?.id);if(a?.role==='CHAR')rs.char=a.id;else if(a?.role==='BG')rs.bg=a.id;vRes()}else if(view==='oha'){if(role==='BG'&&assets.has(add[0]?.id))oh.bg=add[0].id;else if(oha){if(oha.set)oh.set=oha.set;if(oha.char)oh.char=oha.char.id;oh.seen=Date.now()+99}else if(add.length&&assets.get(add[0].id)?.role==='CHAR')oh.char=add[0].id;else if(add.length&&assets.get(add[0].id)?.role==='DEC')oh.stk=[...new Set([...stkIds(oh),...add.map(a=>a.id)])].slice(0,6);vOha()}else if(view==='info'){const a0=assets.get(add[0]?.id);if(a0?.role==='CHAR')io.char=a0.id;else if(a0?.role==='ART')Object.assign(io,{td_img:a0.id,td_src:'',td_z:1,td_x:0,td_y:0});else if(a0?.role==='DEC')io.stk=[...new Set([...stkIds(io),...add.map(a=>a.id)])].slice(0,6);vInfo()}else if(add.length&&view==='rew'){if(assets.get(add[0].id)?.role==='CHAR')rw.char=add[0].id;vRew()}else if(add.length&&view==='wiz'){const a=add[0].id;if(assets.get(a)?.role==='CHAR')wz.char=a;vWiz()}else if(view==='edit'){if(add.length===1&&last)await A.sput(add[0].id);panel()}else if(view==='lib')vLib();else if(view==='home')vStudio()}
async function register(list,pack){favOn=false;const nw=[];for(const a of list){a.id=await assetId(a.blob,a.group||a.name);if(!assets.has(a.id)&&!nw.some(x=>x.id===a.id)){a.at=Date.now()+nw.length;a.pack=pack?.id||'';nw.push(a)}}
  await DB.addAll(nw,pack);for(const a of nw)assets.set(a.id,a);if(pack&&!packs.some(p=>p.id===pack.id))packs.push(pack);navigator.storage?.persist?.().catch(()=>{});return nw}
async function packSheet(){const p=pend;
  // 大きくひらいた3Dのお部屋で、お部屋ではない物を読みこんだ時は、お部屋を出てから見せる
  if(window.room3Full&&!p.addon?.room)A.room3x();
  if(p.mate){pend=null;return mateSheet(p.mate)}
  if(p.addon&&!p.loose&&!p.assets.length){close();pend=null;return takeGift(p)}
  if(p.loose){p.on=new Set();p.role='AUTO';return looseSheet()}
  const cols=new Set(p.assets.map(a=>a.color).filter(Boolean)),by={};for(const a of p.assets)by[a.role]=(by[a.role]||0)+1;const mb=p.assets.reduce((n,a)=>n+a.blob.size,0)/MB,s=[];for(const r of['BG','FG','TX','TAG'])s.push(...p.assets.filter(a=>a.role===r).slice(0,r==='TX'?3:r==='TAG'?2:1));p.pv=(s.length?s:p.assets).slice(0,4).map(a=>URL.createObjectURL(a.blob));
  open(top_('素材が見つかったよ')+guide('ぜんぶ仕分けておいたよ！これで登録する？','jump')+`<div class="card"><h2>${esc(p.title)}</h2><div class="pv">${p.pv.map(u=>`<img alt="" src="${u}">`).join('')}</div>${cols.size?`<div class="dots" aria-label="${[...cols].map(c=>COLORS[c][0]).join('、')}">${[...cols].map(c=>`<i style="--c:${COLORS[c][1]}"></i>`).join('')}</div>`:''}<p>${Object.entries(by).map(([r,n])=>`${ROLES[r]} ${n}枚`).join('・')}<br><span class="sub">${mb<1?'1MB未満':'約'+Math.round(mb)+'MB'}・サイズ違いは大きい方を使います</span></p>${p.license?`<details><summary>利用規約を読む</summary><div class="lic">${esc(p.license)}</div></details>`:''}</div>${p.addon?giftRow(p):''}<button class="btn pri wide" data-a="spackok">${p.assets.length}枚を登録する${p.addon?'・特典を受け取る':''}</button>`);act($('.sheet .guide'),'jump',1)}
function looseSheet(){const p=pend;p.pv??=p.loose.map(a=>URL.createObjectURL(a.blob));
  open(top_('使う画像をえらんでね')+`<p class="sub">仕分けの情報が入っていないZIPでした。素材として使うものだけ選んでください。</p><div class="chips">${[['AUTO','おまかせ'],...Object.entries(ROLES)].map(([r,t])=>`<button data-a="slrole:${r}" aria-pressed="${p.role===r}">${t}</button>`).join('')}</div><div class="ag">${p.loose.map((a,i)=>`<button class="as" data-a="slpick:${i}" aria-pressed="${p.on.has(i)}"><img alt="" loading="lazy" src="${p.pv[i]}">${esc(a.name)}</button>`).join('')}</div><button class="btn pri wide" data-a="spackok" style="position:sticky;bottom:0" ${p.on.size?'':'disabled'}>${p.on.size}枚を${p.role==='AUTO'?'おまかせで仕分けて':`「${ROLES[p.role]}」で`}登録</button>`,{keep:1})}
function vLib(){view='lib';W=null;st.innerHTML=`<div class="page">${head('素材ボックス')}<div class="two">${file('zip','素材ZIP')}${file('img','画像を追加')}</div><p class="sub">画像は、種類と色をおまかせで仕分けます。</p>${pick_(cat,'sasset')}${[...assets.values()].some(a=>ownArt(a)&&!(a.pick&&a.tone))?`<button class="btn wide" data-a="sosort">自分の素材を、おまかせで仕分ける</button>`:''}${packs.length?`<h2>読みこんだ素材セット</h2>${packs.map(p=>`<div class="note"><div><strong>${esc(p.title)}</strong><small>${[...assets.values()].filter(a=>a.pack===p.id).length}枚${p.version?'・v'+esc(p.version):''}</small></div>${p.license?`<button class="btn sm" data-a="slic:${p.id}">規約</button>`:''}<button class="rnd del" data-a="spdel:${p.id}" aria-label="${esc(p.title)}を消す">${ic('trash')}</button></div>`).join('')}`:''}</div>`}
// ---- かんたんサムネ：色・文字・タグ・立ち絵を選ぶだけ
const themed=p=>Object.hasOwn(SEASONS,p);
const having=(role,col)=>[...assets.values()].filter(a=>a.role===role&&a.product&&a.product!=='TP-S000'&&!a.product.startsWith('RW')&&!a.v&&a.color===col&&(role==='BG'||role==='FG'||(themed(wz.set)?a.product===wz.set:!themed(a.product))));
function wizCols(){return new Set([...assets.values()].filter(a=>a.product&&a.product!=='TP-S000'&&!a.product.startsWith('RW')&&['BG','FG','TX','TAG'].includes(a.role)&&a.color).map(a=>a.color))}
function wizTags(){if(themed(wz.set))return{max:3,list:having('TAG',wz.color).filter(a=>wz.tags.includes(a.word))};const[a,b]=TAGMAX[wz.word]||[3,2],T=having('TAG',wz.color),n=wz.tags.length,set=n<=b&&T.some(x=>x.slot==='B1')?'B':'A';return{max:a,list:wz.tags.map((w,i)=>T.find(x=>x.word===w&&x.slot===set+(i+1))).filter(Boolean)}}
function wizWork(){const w=newWork('thumb',(WORDS[wz.word]||'あたらしい')+'サムネ'),c=wz.color,bg=having('BG',c).filter(a=>a.product===wz.set)[0],fg=having('FG',c).filter(a=>a.product===wz.set)[0],tx=having('TX',c).find(a=>a.word===wz.word),ch=assets.get(wz.char);for(const a of[bg,ch,fg,tx,...wizTags().list])if(a)w.layers.push(placed(a,w));return w}
async function wizMade(keep){if(wz.free)return frWork(keep);const w=wizWork();if(wz.x)await xSafe(w);return w}
// 同梱の無料デザイン。背景→立ち絵→前景の順に重ねるだけ。ch=立ち絵の [中心の横,はば,高さ]（下はサムネの下にそろえる）
const FREE={night:{n:'深夜雑談',ch:[.63,.66,.86]},morning:{n:'朝活雑談',ch:[.63,.66,.86],ot:'「RomOK・初見歓迎」のタグ',opt:[['','タグあり'],['2','タグなし']]},last:{n:'ラスラン',ch:[.5,.6,.88],cols:['bl','rd','or','yl','lm','gn','lb','pu','pk','mix']},
  // one=前景は色ごとに分かれていない。m=その月は、いちばん前に出す
  hallo:{n:'ハロウィン雑談',ch:[.72,.62,.88],cols:['or','pu'],one:1,m:10,ot:'かぼちゃのタグ',opt:[['','3つ'],['2','初見◎とROM◎'],['0','なし']]}},
  FR_COLS=[['rd','赤','#ff6470'],['or','オレンジ','#ffa64d'],['yl','黄','#ffe27a'],['lm','黄緑','#b9ee5c'],['gn','緑','#4fe07a'],['lb','水色','#4fe6f2'],['bl','青','#6f83ff'],['pu','紫','#b06bff'],['pk','ピンク','#ff7fd8'],['mix','カラフル','#ffffff']],
  // 配布元のポストのURL。入っているものだけ、画面にリンクが出る
  SRC_URL={night:'',morning:'',last:'',hallo:'',result:'',give:'',week:''};
const srcLink=k=>{if(!(k in SRC_URL))return'';const u=safeURL(SRC_URL[k]);return`<p class="sub">素材提供：月鈴兎萌${u?`<br><a href="${esc(u)}" target="_blank" rel="noopener">このデザインの配布元を見る</a>`:''}</p>`};
const frCol=k=>wz.fcol[k]||FREE[k].cols[0],frFile=(k,r)=>{const f=FREE[k],fg=r==='fg';return k+(f.cols&&!(fg&&f.one)?'-'+frCol(k):'')+'-'+r+(fg&&f.opt?wz.fopt[k]||'':'')},frKeys=()=>{const m=new Date().getMonth()+1;return Object.keys(FREE).sort((a,b)=>(FREE[b].m===m)-(FREE[a].m===m))},frSrc=n=>`img/free/${n}.webp`,frMem=new Map();
// 見本のあいだは素材ボックスに入れず、作品にするとき（keep）に、使った分だけ入れる
function frArt(n,name,role,o){if(!frMem.has(n))frMem.set(n,(async()=>{const a={product:'TP-S000',color:'',word:'',slot:'',v:'FREE',group:'TP-S000|free-'+n,role,name,w:900,h:900,...o,blob:await grab(frSrc(n))};a.id=await assetId(a.blob,a.group);return a})().catch(e=>{frMem.delete(n);throw e}));return frMem.get(n)}
const frUse=async(L,keep)=>{if(keep)await register(L.map(a=>({...a})),null);for(const a of L)if(!ready.has(a.id))ready.set(a.id,await createImageBitmap(a.blob))};
async function frWork(keep){const k=wz.free,f=FREE[k],c=f.cols?' '+FR_COLS.find(x=>x[0]===frCol(k))[1]:'',w=newWork('thumb',f.n+'サムネ'),ch=assets.get(wz.char),A2=await Promise.all([frArt(frFile(k,'bg'),f.n+c+'（背景）','BG'),frArt(frFile(k,'fg'),f.n+c+'（前景）','FG')]);
  await frUse(A2,keep);
  w.layers.push(placed(A2[0],w));
  if(ch){const l=placed(ch,w),[x,bw,bh]=f.ch;w.layers.push(l);await need(w);Object.assign(l,{x:0,y:0});const[a,b,p,q]=ink(l),z0=Math.min(bw*w.w/(p-a),bh*w.h/(q-b)),z=z0*((q-b)/(p-a)>1.8?[1,1.7,2.6]:[1,1.25,1.55])[wz.zoom],top=w.h-(q-b)*z0;Object.assign(l,{w:l.w*z,h:l.h*z,x:x*w.w-(a+p)/2*z,y:Math.max(.07*w.h,top-(z-z0)*(q-b)*.25)-b*z})}
  w.layers.push(placed(A2[1],w));return w}
function vWiz(){view='wiz';const cols=wizCols(),own=cols.size>0;wz??={x:false,color:'',set:'',char:'',word:'',tags:[],free:own?'':'night',fcol:{},fopt:{},zoom:0};if(!own&&!wz.free)wz.free='night';
  if(own&&!cols.has(wz.color))wz.color=[...cols][0];const sets=[...new Set(having('BG',wz.color).map(a=>a.product))];if(!sets.includes(wz.set))wz.set=sets[0]||'';if(!assets.has(wz.char))wz.char='';
  const chars=[...assets.values()].filter(a=>a.role==='CHAR').reverse(),y=$('#wzs')?.scrollTop||0,hx=$('#wzd')?.scrollLeft||0,mine=having('BG',wz.color)[0],F=FREE[wz.free];let look='',more='';
  if(F){look=F.cols?`<h2>いろ</h2><div class="dots">${FR_COLS.filter(x=>F.cols.includes(x[0])).map(([k,n,c])=>`<button class="${k}" data-a="wfcol:${k}" aria-pressed="${frCol(wz.free)===k}" aria-label="${n}" title="${n}" style="--c:${c}"></button>`).join('')}</div>`:'';if(F.opt)look+=`<h2>${F.ot}</h2><div class="chips">${F.opt.map(([k,n])=>`<button data-a="wfopt:${k}" aria-pressed="${(wz.fopt[wz.free]||'')===k}">${n}</button>`).join('')}</div>`;more=srcLink(wz.free)}
  else{const tx=having('TX',wz.color).sort((a,b)=>a.word.localeCompare(b.word)),tw=[...new Set(having('TAG',wz.color).map(a=>a.word))].sort();if(!tx.some(a=>a.word===wz.word))wz.word='';wz.tags=wz.tags.filter(t=>tw.includes(t)).slice(0,wizTags().max);const lack=[['TX','文字',tx],['TAG','タグ',tw]].filter(([k,,l])=>!l.length&&[...assets.values()].some(a=>a.role===k&&a.product)).map(x=>x[1]),mx=wizTags().max;
    look=`<div class="chips"><button data-a="wx:" aria-pressed="${!wz.x}">ふつうの配置</button><button data-a="wx:1" aria-pressed="${wz.x}">Xでも見える配置</button></div><h2>いろ</h2>${dots(cols,wz.color,'wcol')}${sets.length>1?`<h2>背景セット</h2><div class="chips">${sets.map(s=>`<button data-a="wset:${s}" aria-pressed="${wz.set===s}">${esc(pname(s).replace(' サムネ素材',''))}</button>`).join('')}</div>`:''}`;
    more=`${tx.length?`<h2>枠の文字</h2><div class="wr">${tx.map(a=>`<button data-a="wword:${a.word}" aria-pressed="${wz.word===a.word}">${esc(WORDS[a.word]||a.name)}</button>`).join('')}</div>`:''}${tw.length?`<h2>タグ（${mx}つまで）</h2><div class="wr">${tw.map(t=>`<button data-a="wtag:${t}" aria-pressed="${wz.tags.includes(t)}">${esc(WORDS[t]||t)}</button>`).join('')}</div>`:''}${lack.length?`<p class="sub">${COLORS[wz.color][0]}の${lack.join('と')}は、まだ素材ボックスにありません。</p>`:''}`}
  st.innerHTML=`<div class="ed">${head('かんたんサムネ')}<div class="cvw"><div class="wpb"><img id="wp" alt="できあがりの見本"><canvas id="gv" hidden></canvas></div>${guideB('thumb')}</div><div id="wzs"><h2>デザイン</h2><div class="hs" id="wzd">${own?`<button class="as" data-a="wfree:" aria-pressed="${!F}">${mine?`<img alt="" src="${url(mine)}">`:''}読みこんだ素材</button>`:''}${frKeys().map(k=>`<button class="as" data-a="wfree:${k}" aria-pressed="${wz.free===k}"><span class="fz"><img alt="" src="${frSrc(frFile(k,'bg'))}"><img alt="" src="${frSrc(frFile(k,'fg'))}"></span>${FREE[k].n}</button>`).join('')}${file('zip',ic('box')+'素材ZIP','as addc')}</div>${look}
  <h2>立ち絵</h2><div class="hs">${file('img',ic('plus')+'追加','as addc','data-role="CHAR"')}${isMate()?'':`<button class="as" data-a="wbuddy">${mascot()}${esc(nm())}</button>`}${chars.map(a=>`<button class="as" data-a="wchar:${a.id}" aria-pressed="${wz.char===a.id}"><img alt="" loading="lazy" src="${url(a)}">${esc(a.name)}</button>`).join('')}</div>${F&&wz.char?`<div class="chips">${['ぜんたい','大きめ','アップ'].map((n,k)=>`<button data-a="wzoom:${k}" aria-pressed="${wz.zoom===k}">${n}</button>`).join('')}</div>`:''}${more}</div><div class="wzb"><button class="btn" data-a="wedit">こまかく直す</button><button class="btn pri" data-a="wdone">これで完成！</button></div></div>`;$('#wzs').scrollTop=y;$('#wzd').scrollLeft=hx;gvDraw({fmt:'thumb',w:1026,h:1026});
  const me=vWiz.n=(vWiz.n||0)+1;wizMade().then(w=>bake(w,513,513)).then(b=>{if(me!==vWiz.n||!$('#wp'))return;URL.revokeObjectURL(vWiz.u);$('#wp').src=vWiz.u=URL.createObjectURL(b)}).catch(e=>{if(me===vWiz.n)oops(e,'見本を作れませんでした')})}
// いまの服を着た相棒を1枚の画像にする
async function buddy(){
  if(isMate())throw new PackError('もらった相棒は、立ち絵のかわりには使えません');
  const box=document.createElement('div');box.innerHTML=mascot();const N=1200,U=200,HT=N+U,c=document.createElement('canvas');c.width=N;c.height=HT; // 頭より高い小物が切れないように、上に余白をとる
  const x=c.getContext('2d'),v=(s,b=N)=>parseFloat(s)/100*b,shift=v(box.querySelector('.mi').style.left);
  for(const im of box.querySelectorAll('img')){const s=im.style,b=await createImageBitmap(await(await fetch(im.getAttribute('src'))).blob()).catch(async()=>{const i=new Image;i.src=im.src;await i.decode();return i}),w=v(s.width),h=s.height?v(s.height):w*(b.height/b.width),r=/rotate\((-?[\d.]+)/.exec(s.transform);x.save();x.translate(shift+v(s.left),U+v(s.top));if(r)x.rotate(+r[1]*Math.PI/180);const cl=[...s.clipPath.matchAll(/([\d.]+)% ([\d.]+)%/g)];if(cl.length){x.beginPath();for(const m of cl)x.lineTo(m[1]/100*w,m[2]/100*h);x.closePath();x.clip()}x.drawImage(b,r?-w/2:0,r?-h/2:0,w,h);x.restore()}
  const d=x.getImageData(0,0,N,HT).data;let a=N,b=HT,p=0,q=0;for(let i=0;i<N*HT;i++)if(d[i*4+3]>8){const X=i%N,Y=(i/N)|0;a=Math.min(a,X);p=Math.max(p,X);b=Math.min(b,Y);q=Y}
  const o=document.createElement('canvas');o.width=p-a+1;o.height=q-b+1;o.getContext('2d').drawImage(c,-a,-b);const blob=await new Promise(r=>o.toBlob(r)),A_={product:'',color:'',word:'',slot:'',group:'',role:'CHAR',pal:S.comp,name:nm(),w:o.width,h:o.height,blob};await register([A_],null);return assets.get(A_.id)}
async function exportSheet(w){open(top_('画像を保存')+`<div class="chips">${outs(w).map(([a,b],i)=>`<button data-a="sout:${i}" aria-pressed="${i===0}">${a}×${b}</button>`).join('')}</div><div id="ex"></div>`);exportSheet.w=w;await A.sout(0)}
const outName=(w,s)=>`${w.name.replace(/[\\/:*?"<>|\x00-\x1f]/g,'_')}_${s[0]}x${s[1]}.png`;
async function loadStudio(){if(A.studio.on)return;const[a,w,p]=await Promise.all(['assets','works','packs'].map(DB.all));for(const x of a)x.name=okName(x.name,x.role);assets=new Map(a.map(x=>[x.id,x]));works=w.sort((x,y)=>y.at-x.at);packs=p;A.studio.on=1;
  const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+FONTS.map(f=>`family=${f[1].replace(/ /g,'+')}:wght@${f[2]}`).join('&')+'&display=swap';document.head.append(l);window.claude?.use?.('downloads').then(d=>dl=d).catch(()=>{})}
const backView=(back,role)=>{if(st.hidden)render(1);else if(back==='edit'){if(role)cat=role;pane='add';panel()}else if(back==='lib')vLib();else if(back==='wiz')vWiz();else if(back==='rew')vRew();else if(back==='oha')vOha();else if(back==='info')vInfo();else if(back==='res')vRes();else if(back==='rad')vRad();else vStudio()};
const giftRow=p=>`<div class="card"><h2>おまけの特典も入っているよ</h2><div class="gf">${p.addon.items.map(i=>`<div class="as"><img alt="" src="${(i.u??=URL.createObjectURL(i.blob))}">${esc(i.name)}</div>`).join('')}</div>${p.addon.room&&roomOn()?`<p>お部屋のセット「${esc(p.addon.room.name)}」も入っています</p>`:''}</div>`;
async function takeGift(p,only){const{its,nw,room}=await getGift(p.addon),i=its[0],rk=room&&roomOn()?p.addon.room.key:'';p.addon.items.forEach(i=>URL.revokeObjectURL(i.u));
  // お部屋のセットが入っていたら、お部屋の見本を見せて、まとめて置けるようにする
  if(rk){if(only)close();open(`<h1>お部屋のセットGET！</h1>${rmzPic(rk)}<h2>${esc(p.addon.room.name)}</h2><p>模様がえで、いつでもえらべます。${its.length?`<br>服と小物も${its.length}点、きせかえに入りました。`:''}</p><div class="two"><button class="btn" data-a="close">しまっておく</button><button class="btn pri" data-a="rmzgo:${rk}">お部屋に置く</button></div>`,{mid:1,cls:'reward'});return burst(innerWidth/2,innerHeight*.4,30)}
  if(!nw.length){if(only)close();if(room)return toast('受け取ったよ','お部屋のセットを、しまっておいたよ','nod');return toast('もう受け取っているよ','きせかえの画面でいつでも着られるよ','nod')}
  open(`<h1>${only?'衣装':'特典'}GET！</h1><div class="fit">${mascot({cls:'happy',equip:{...S.equip,...Object.fromEntries((only?its:[i]).map(i=>[i.slot,i.id]))}})}</div><h2>${its.length>3?`${esc(p.addon.name)}<br>${its.length}点`:its.map(i=>esc(i.name)).join('<br>')}</h2><p>${only?'どの相棒にも着せられるよ':'素材のお迎え、ありがとう！'}</p><div class="two"><button class="btn" data-a="close">しまっておく</button><button class="btn pri" data-a="gwear:${(only?its:[i]).map(i=>i.id)}">このまま着る</button></div>`,{mid:1,cls:'reward'});act($('.sheet'),'spin',1);burst(innerWidth/2,innerHeight*.4,16)}
// 素材ボックスで、いま並んでいる順のつぎの素材（自分で入れた画像だけ）
const nextA=id=>{const L=[...st.querySelectorAll('[data-a^="sasset:"]')].map(e=>e.dataset.a.slice(7)).filter(x=>!assets.get(x)?.product);return L[L.indexOf(id)+1]};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.id==='an'){e.preventDefault();$('[data-a^="saname:"]')?.click()}});
Object.assign(A,{
  gwear(id){if(!st.hidden){if(view==='edit')store();A.sexit()}const L=id.split(',');for(const x of L.slice(1)){S.equip[item(x).slot]=x;if(!S.seen.includes(x))S.seen.push(x)}A.wearget(L[0])},
  async studio(){st.hidden=false;for(const e of['#hud','#view','#nav'])$(e).hidden=true;
    if(!A.studio.on)st.innerHTML='<p class="page">ひらいています…</p>';try{await loadStudio()}catch(e){A.sexit();return oops(e,'スタジオを開けませんでした')}
    vStudio();if(DB.mem)toast('いまは保存できない設定だよ','このブラウザでは、閉じると素材と作品が消えます。画像は作り終えたら保存してください','tilt')},
  sexit(){st.hidden=true;st.innerHTML='';for(const e of['#hud','#view','#nav'])$(e).hidden=false;render(1)},shome(){vStudio()},slib(){vLib()},
  async sback(){await store();bmps.clear();ready.clear();vStudio()},
  snew(f,z){if($('.ov'))close();guideOn=true;W=newWork(f,'',Array.isArray(z)?z:0);sel='';hist=[];fut=[];pane=f==='ring'?'color':'add';cat='CHAR';vEditor();store();reward(studioXP(2),'どんな作品になるかな？')},
  sedit(id){W=works.find(x=>x.id===id);sel='';hist=[];fut=[];guideOn=true;saveState='保存ずみ';pane='add';vEditor()},
  smenu(id){const w=works.find(x=>x.id===id);open(top_(esc(w.name))+`<div class="pv one">${thumb(w)}</div><button class="btn pri wide" data-a="smopen:${id}">編集する</button><button class="btn wide" data-a="smout:${id}">画像を保存</button><button class="btn wide" data-a="scopy:${id}">コピーしてもう1つ作る</button><button class="btn wide" data-a="srename:${id}">名前を変える</button><button class="btn wide bad" data-a="swdel:${id}">消す</button>`)},
  smopen(id){close();A.sedit(id)},smout(id){exportSheet(works.find(x=>x.id===id))},
  async scopy(id){const o=works.find(x=>x.id===id),w={...clone({...o,thumb:0}),id:uid(),name:o.name+' のコピー',at:Date.now(),thumb:o.thumb};try{await DB.put('works',w);works.unshift(w);close();vStudio();toast('コピーしたよ','文字や色だけ変えても楽しいね','hop2')}catch(e){oops(e)}},
  srename(id){const w=works.find(x=>x.id===id)||W;open(top_('作品の名前')+F('名前','wname',w.name,'maxlength="40" id="wn"')+`<button class="btn pri wide" data-a="srenok:${id}">決定</button>`)},
  async srenok(id){const w=works.find(x=>x.id===id)||W,n=$('#wn').value.trim();if(n)w.name=n;try{await DB.put('works',w)}catch(e){return oops(e)}close();view==='edit'?vEditor():vStudio()},
  swdel(id){const w=works.find(x=>x.id===id);open(`<h2>作品を消しますか？</h2><p>${esc(w.name)}</p><p class="sub">元に戻せません。使った素材は残ります。</p><div class="two"><button class="btn" data-a="close">やめる</button><button class="btn bad" data-a="swdelok:${id}">消す</button></div>`,{mid:1})},
  async swdelok(id){try{await DB.del('works',id);works=works.filter(w=>w.id!==id);close();vStudio()}catch(e){oops(e)}},
  span(k){pane=k;panel();draw2()},sfav(){favOn=true;view==='lib'?vLib():panel()},scat(r){cat=r;favOn=false;view==='lib'?vLib():panel()},slcol(c){libCol=c;view==='lib'?vLib():panel()},
  async sput(id){const a=assets.get(id);try{ready.set(id,await bmp(id))}catch(e){return oops(e,'この素材は読めません')}const l=placed(a,W);if(W.fmt==='ring'&&['DEC','TX','TAG','LOGO'].includes(a.role))l.pop=1;change(()=>{if(a.role==='RING'&&W.fmt==='ring')W.ring.on=false;if(a.role==='FG')W.frame=false;if(a.role==='CHAR'&&FMT[W.fmt]&&(RW_F.includes(W.fmt)||W.fmt==='ohayo')&&(W.fmt==='ring'||W.fmt==='cheki'||frontOf(W)))putChar(W,l,{size:1,crop:W.fmt.startsWith('wall')?'full':'bust',pos:W.fmt.endsWith('header')?'r':'c',cut:.5});const same=a.group&&W.layers.findIndex(x=>assets.get(x.a)?.group===a.group),bg=a.role==='BG'?W.layers.findIndex(x=>x.role==='BG'):-1,i=same>=0&&a.group?same:bg;if(i>=0)W.layers[i]=l;else insert(W,l);sel=l.lock?'':l.id})},
  async sbuddy(){try{A.sput((await buddy()).id)}catch(e){oops(e)}},
  stext(){change(()=>{const l={id:uid(),kind:'text',role:'TX',text:'ここに文字',font:0,size:Math.round(Math.min(W.h*.11,W.w*.14)),fill:'#ffffff',stroke:'#e85d8a',sw:Math.round(W.h*.014),align:'center',x:W.w/2,y:W.h*.75,r:0,op:1,lock:false,hide:false};if(W.fmt==='ring')l.pop=1;W.layers.push(l);sel=l.id;pane='text'});need(W).then(draw2);const t=$('[data-e=text]');t.focus({preventScroll:true});t.select()},
  sfont(i){change(()=>lay().font=+i);need(W).then(draw2)},salign(k){change(()=>lay().align=k)},
  ssel(id){sel=id;const l=lay();pane=l.kind==='text'?'text':'edit';panel();draw2()},
  sord(id,d){if(W.fmt==='ring'){const Z=zOrder(W),i=Z.findIndex(l=>l.id===id),l=Z[i],n=Z[i+ +d],z=zoneOf(l);
      if(n&&zoneOf(n)===z)return change(()=>{Z.splice(i,1);Z.splice(i+ +d,0,l);W.layers=Z});
      // となりがリングなら、リングをこえて動かす
      if(l.role==='BG'||z!==(d>0?0:2))return;return change(()=>{l.pop=d>0?1:0;W.layers=zOrder({...W,layers:d>0?[l,...Z.filter(x=>x!==l)]:[...Z.filter(x=>x!==l),l]})})}
    const i=W.layers.findIndex(l=>l.id===id),j=i+ +d;if(j<0||j>=W.layers.length)return;change(()=>{const[l]=W.layers.splice(i,1);W.layers.splice(j,0,l)})},
  slock(id){change(()=>{const l=W.layers.find(l=>l.id===id);l.lock=!l.lock})},sshow(id){change(()=>{const l=W.layers.find(l=>l.id===id);l.hide=!l.hide})},
  sedge(){change(()=>{const l=lay(),n=(l.ed??=[]).length;l.ed.push({c:EDC[n],w:Math.max(2,Math.round(unit()*.011))})})},sedgex(i){change(()=>{const l=lay();l.ed.splice(+i,1);if(!l.ed.length)delete l.ed})},
  sshade(){change(()=>{const l=lay(),u=unit();if(l.ds)delete l.ds;else l.ds={c:shadeFrom(l)||'#3a1f3d',op:.45,b:Math.round(u*.018),d:Math.round(u*.012),a:60}})},
  sshadec(){const c=shadeFrom(lay());if(!c)return toast('うしろが透明みたい','「色」から選んでね','tilt');change(()=>lay().ds.c=c)},
  sflip(){change(()=>{const l=lay();l.flip=!l.flip})},scenter(){change(()=>{const l=lay();l.x=W.w/2;l.y=W.h/2})},sfit(){change(()=>{const l=lay(),k=Math.min(W.w/l.w,W.h/l.h);Object.assign(l,{w:l.w*k,h:l.h*k,x:W.w/2,y:W.h/2,r:0})})},
  sdup(){change(()=>{const l={...clone(lay()),id:uid(),lock:false};l.x+=W.w*.04;l.y+=W.h*.04;W.layers.splice(W.layers.findIndex(x=>x.id===sel)+1,0,l);sel=l.id})},sdel(){if(lay())change(()=>{W.layers=W.layers.filter(l=>l.id!==sel);sel='';pane='layers'})},
  sundo(){if(!hist.length)return;fut.push(shot());Object.assign(W,hist.pop());if(!lay())sel='';need(W).then(draw2);panel();dirty()},sredo(){if(!fut.length)return;hist.push(shot());Object.assign(W,fut.pop());if(!lay())sel='';need(W).then(draw2);panel();dirty()},
  sguide(_,e,el){guideOn=!guideOn;el.setAttribute('aria-pressed',guideOn);el.innerHTML=ic(guideOn?'eye':'hide');draw2();gvDraw()},
  sbg(t){change(()=>W.bg={a:'#ffe3ea',b:'#d9e6ff',...W.bg,t})},
  srecol(c){let r;change(()=>r=recolor(W,c));need(W).then(draw2);if(r.miss)toast('一部はそのままだよ',`${COLORS[c][0]}がない素材は変えていません`,'tilt')},srecol1(c){change(()=>recolor(W,c,sel));need(W).then(draw2)},
  async sexport(){await store();exportSheet(W)},
  async sout(i){const w=exportSheet.w,s=outs(w)[i],box=$('#ex');document.querySelectorAll('[data-a^="sout:"]').forEach((b,j)=>b.setAttribute('aria-pressed',j==i));
    if(w.layers.some(l=>l.kind==='image'&&!l.hide&&!assets.has(l.a)))return box.innerHTML='<p>見つからない素材があります。「重なり」から消すか、素材を入れ直してください。</p>';
    box.innerHTML='<p class="sub">画像にしています…</p>';try{const b=await bake(w,...s);if(!$('#ex'))return;exportSheet.b=b;exportSheet.n=outName(w,s);URL.revokeObjectURL(exportSheet.u);exportSheet.u=URL.createObjectURL(b);
      const canDl=dl||!window.claude;box.innerHTML=`<div class="pv one"><img alt="できあがった画像" src="${exportSheet.u}"></div>${canDl?`<button class="btn pri wide" data-a="sdl">${ic('save')}PNGで保存する</button>`:''}<p class="sub">画像を長押しして保存することもできます。目安の線は入りません。</p>`}catch(e){box.innerHTML='<p>画像にできませんでした。素材を確認して、もう一度ためしてください。</p>';console.warn(e)}},
  async sdl(){try{if(dl)await dl.save({filename:exportSheet.n,data:exportSheet.b});else await giveFile(exportSheet.b,exportSheet.n);
      close();reward(studioXP(5),'すてきな画像ができたね！')}catch(e){if(e?.name==='AbortError'||e?.code==='declined')return;oops(e,'保存できませんでした')}},
  async spackok(_,e,el){const p=pend;el.disabled=true;try{let list=p.assets,pack;
      if(p.loose){list=[...p.on].map(i=>({...p.loose[i],role:p.role==='AUTO'?'OTHER':p.role,product:'',color:'',word:'',slot:'',group:''}));for(const a of list)try{const g=await sortArt(a);a.tone=g.tone;if(p.role==='AUTO')a.role=g.role}catch(x){console.warn(x)}libCol='*'}
      pack={id:uid(),title:p.title,product:p.product,version:p.version,license:p.license,char:p.char,at:Date.now()};
      for(const a of list)a.id=await assetId(a.blob,a.group||a.name);const fresh=list.filter(a=>!assets.has(a.id)).length;
      const n=fresh?await register(list,pack):[];p.pv.forEach(u=>URL.revokeObjectURL(u));pend=null;const back=view;if(back==='wiz'&&wz&&list.some(a=>a.product&&a.color&&!a.product.startsWith('RW')))wz.free='';close();
      backView(back,list[0].role);if(p.addon){if(n.length){studioXP(2);save()}return await takeGift(p)}
      if(!n.length)toast('もう入っているよ','同じ素材は二重に登録しません','nod');else reward(studioXP(2),p.loose&&p.role==='AUTO'?`${n.length}枚を仕分けたよ（${tally(n)}）`:`${n.length}枚の素材が入ったよ！`)}catch(x){el.disabled=false;oops(x,'登録できませんでした')}},
  slrole(r){pend.role=r;looseSheet()},slpick(i){i=+i;pend.on.has(i)?pend.on.delete(i):pend.on.add(i);looseSheet()},
  slic(id){open(top_('利用規約')+`<div class="lic">${esc(packs.find(p=>p.id===id).license)}</div>`)},
  // 名前を変えても、画像の番号（id）は変わらない。使っている作品もそのまま
  async saname(id,go){const a=assets.get(id),n=$('#an')?.value.trim().slice(0,40),nx=go&&nextA(id),old=a.name;if(!n)return toast('名前を入れてね','','tilt');if(n!==old){a.name=n;try{await DB.put('assets',a)}catch(e){a.name=old;return oops(e,'保存できませんでした')}}vLib();
    if(nx){A.sasset(nx);const i=$('#an');i?.focus({preventScroll:true});i?.select()}else{close();toast(go?'最後の素材まで見たよ':'名前を変えたよ',n,'nod')}},
  sasset(id){const a=assets.get(id);open(top_(esc(a.name),`<button class="rnd hbs" data-a="fav:${id}" aria-pressed="${S.favs.includes(id)}" aria-label="${esc(a.name)}をお気に入りにする">${ic('heart')}</button>`)+`<div class="pv one${a.product?'':' low'}"><img alt="" src="${url(a)}"></div><p class="sub">${a.w}×${a.h}px</p>${a.product?'':`${F('名前','aname',a.name,'maxlength="40" id="an" enterkeyhint="done" autocomplete="off"')}<div class="row"><button class="btn pri grow" data-a="saname:${id}">名前を決定</button>${nextA(id)?`<button class="btn grow" data-a="saname:${id}:1">決定してつぎへ</button>`:''}</div><b>種類</b><div class="chips">${Object.entries(ROLES).map(([r,t])=>`<button data-a="sarole:${id}:${r}" aria-pressed="${a.role===r}">${t}</button>`).join('')}</div><b>いろ</b>${dots(new Set(Object.keys(COLORS)),a.tone,'satone:'+id)}`}<button class="btn wide bad" data-a="sadel:${id}">この素材を消す</button>`)},
  async sarole(id,r){const a=assets.get(id),n=$('#an')?.value.trim();a.role=r;a.pick=1;if(n)a.name=n.slice(0,40);try{await DB.put('assets',a);URL.revokeObjectURL(urls.get(id));urls.delete(id)}catch(e){oops(e)}cat=r;vLib();A.sasset(id)},
  sadel(id){delAssets([id],'')},spdel(id){delAssets([...assets.values()].filter(a=>a.pack===id).map(a=>a.id),id)},
  async sdelok(){const{ids,pack}=A.sdelok.q;try{await DB.delAll(ids,pack);for(const i of ids){assets.delete(i);URL.revokeObjectURL(urls.get(i));urls.delete(i)}packs=packs.filter(p=>p.id!==pack);close();vLib()}catch(e){oops(e)}},
  swiz(){guideOn=true;vWiz()},wfree(k){wz.free=k;vWiz()},wfcol(c){wz.fcol[wz.free]=c;vWiz()},wzoom(v){wz.zoom=+v;vWiz()},wfopt(v){wz.fopt[wz.free]=v||'';vWiz()},wcol(c){wz.color=c;vWiz()},wset(s){wz.set=s;vWiz()},wchar(id){wz.char=wz.char===id?'':id;vWiz()},wword(w){wz.word=wz.word===w?'':w;vWiz()},
  wtag(t){if(wz.tags.includes(t))wz.tags=wz.tags.filter(x=>x!==t);else if(wz.tags.length>=wizTags().max)return toast(`タグは${wizTags().max}つまで`,'どれかをはずしてから選んでね','tilt');else wz.tags.push(t);vWiz()},
  async wbuddy(){try{wz.char=(await buddy()).id;vWiz()}catch(e){oops(e)}},
  wx(v){wz.x=!!v;guideOn||=wz.x;vWiz()},async xlay(){await need(W);push();await xSafe(W);if(!guideOn)$('.gd').click();sel='';draw2();dirty();panel();toast('Xでも見える位置にしたよ',rkP()?'':'暗いところは、Xの一覧で隠れる目安です','nod')},
  async wedit(){W=await wizMade(1);sel='';hist=[];fut=[];pane='edit';vEditor();await store();reward(studioXP(2),'ここからは自由にいじってね')},
  async wdone(){const w=W=await wizMade(1);await store();vStudio();studioXP(2);save();exportSheet(w)}
});
function delAssets(ids,pack){const s=new Set(ids),u=works.filter(w=>w.layers.some(l=>s.has(l.a)));if(u.length)return open(top_('まだ使っているよ')+`<p>次の作品で使っているため、消せません。先に作品から外してください。</p><p>${u.slice(0,8).map(w=>esc(w.name)).join('<br>')}</p>`);A.sdelok.q={ids,pack};open(`<h2>素材を消しますか？</h2><p>${ids.length}枚</p><p class="sub">この端末から消えます。元のファイルがあれば、また読みこめます。</p><div class="two"><button class="btn" data-a="close">やめる</button><button class="btn bad" data-a="sdelok">消す</button></div>`,{mid:1})}
addEventListener('pagehide',()=>{if(W&&view==='edit')store()});
