// お知らせ画像のデザイン。同梱の見た目、元からの「定番」テンプレ、読みこんだテンプレ素材の3つを、同じ組み方で使う
const LOOKS=[['deco','みずたま'],['girly','フリル'],['cool','クール'],['pop','ポップ'],['simple','シンプル'],['night','よる']];
const TONES=[['wine','ワインレッド','#D95160'],['pink','ピンク','#EE91BC'],['purple','紫','#9B77C8'],['indigo','藍','#6A5BC0'],['blue','青','#506EBB'],['teal','水色','#44B5B4'],['green','ミントグリーン','#54A77F'],['forest','濃い緑','#5B9A4A'],['lime','黄緑','#A3C65A'],['yellow','黄色','#E7C84B'],['orange','オレンジ','#D9824B'],['gray','グレー','#777777']];
// 置き場所の決まり。[横,縦,はば,高さ]。title と body は、テンプレ素材を作るときの型紙と同じ
const PLATE={x45:[1200,1350,{title:[60,36,1080,200],body:[64,276,1081,1024],thumb:[98,314,542,543],head:[640,314,474,234],goal:[640,548,474,309],list:[100,880,1005,400]}],
  ohayo:[1200,1600,{title:[60,45,1080,230],body:[64,310,1072,1240],thumb:[98,346,542,543],head:[640,346,462,234],goal:[640,580,462,309],list:[100,925,1000,590]}],
  xsq:[1200,1200,{title:[60,30,1080,175],body:[60,232,1080,920],thumb:[92,264,500,500],head:[592,264,516,216],goal:[592,480,516,284],list:[96,790,1008,330]}],
  xwide:[1920,1080,{title:[70,35,1780,180],body:[70,240,1780,790],thumb:[108,280,710,710],head:[818,280,994,250],goal:[818,530,994,190],list:[850,745,940,245]}]};
const plate=w=>PLATE[w.fmt][2];
// 色みを保ったまま、明るさだけを変える
function tone(hex,l,k=1){const[r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;let h=0,s=d?d/(1-Math.abs(M+m-1)):0;if(d)h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;s=Math.min(1,s*k);const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs(h%2-1)),q=l-c/2;return'#'+[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][Math.floor(h)%6].map(v=>Math.round((v+q)*255).toString(16).padStart(2,'0')).join('')}
const spin=(l,r)=>(l.r=r,l);
// かざりのリボン。ハート2つと、まる1つで作る
function bow(P,x,y,s,f,k){for(const d of[-1,1]){P(spin(Bx('box',x+d*s*.16-s*.08,y+s*.02,s*.16,s*.36,{rad:.3,fill:k,stroke:'#ffffff',sw:s*.03}),-d*28));P(spin(Bx('heart',x+d*s*.3-s*.25,y-s*.27,s*.5,s*.54,{fill:f,stroke:'#ffffff',sw:s*.035}),d*90))}P(Bx('circle',x-s*.11,y-s*.11,s*.22,s*.22,{fill:k,stroke:'#ffffff',sw:s*.03}))}
function lookOf(style,h){
  const lt=parseInt(h.slice(1,3),16)>210&&parseInt(h.slice(3,5),16)>180,ttl=(o={})=>({font:4,fill:tone(h,.64),fill2:tone(h,.42),stroke:'#ffffff',q:.14,sh:tone(h,.16)+'73',...o}),base={ttl:ttl(),ink:'#2f2d35',mute:'#77737d',end:'#5d5964',big:tone(h,.24),big2:tone(h,.36),sub:[tone(h,.26),'#ffffff'],head:tone(h,.4),head2:tone(h,.24),line:tone(h,.4),bar:null,edge:''};
  if(style==='deco')return{...base,ttl:ttl({fill:tone(h,.66,.85),fill2:tone(h,.42,.65)}),head:tone(h,.41,.62),head2:tone(h,.23,.75),sub:[tone(h,.25,.75),'#ffffff'],bg:{t:'solid',a:tone(h,lt?.77:.7,lt?1.25:.85),b:tone(h,lt?.77:.7,lt?1.25:.85),p:'dot'},back:(P,W,H)=>P(spin(Bx('circle',-W*.45,-H*.42,W*1.35,H*.82,{fill:tone(h,.43,.6),lock:true}),-9)),body:(P,x,y,w,H,u)=>P(Bx('box',x,y,w,H,{rad:.07,fill:'#ffffff',op:.52,lock:true})),bar:['#ffffff',.86],edge:'#ffffff'};
  if(style==='girly')return{...base,ttl:ttl({fill:tone(h,.64),fill2:tone(h,.52,.82),sh:tone(h,.74)}),bg:{t:'solid',a:tone(h,.88),b:tone(h,.88),p:'check'},body:(P,x,y,w,H,u)=>{P(Bx('lace',x-14*u,y-14*u,w+28*u,H+28*u,{fill:'#ffffff',stroke:tone(h,.76),sw:5*u,lock:true}),Bx('box',x+12*u,y+12*u,w-24*u,H-24*u,{rad:.05,fill:tone(h,.975),stroke:tone(h,.8),sw:4*u,lock:true}))},over:(P,x,y,w,H,u)=>{for(const i of[0,1])bow(P,x+(i?w-8*u:8*u),y-8*u,92*u,tone(h,.72),tone(h,.6))},head:tone(h,.5,.72),head2:tone(h,.37,.72),sub:[tone(h,.37,.72),'#ffffff'],line:tone(h,.76),in:16};
  if(style==='cool')return{...base,ttl:ttl({font:7,fill:'#ffffff',fill2:tone(h,.76),stroke:tone(h,.13),q:.1,sh:tone(h,.55)}),bg:{t:'grad',a:tone(h,.1),b:tone(h,.27),p:''},back:(P,W,H,u)=>{for(const[x,z,o]of[[.12,150,.5],[.24,34,.8],[.82,230,.35],[.96,46,.8]])P(spin(Bx('box',W*x-z*u/2,-H*.35,z*u,H*1.7,{rad:0,fill:tone(h,.5),op:o,lock:true}),24))},body:(P,x,y,w,H,u)=>P(Bx('box',x,y,w,H,{rad:.03,fill:'#0d0f16',op:.8,lock:true}),Bx('box',x+9*u,y+9*u,w-18*u,3*u,{rad:0,fill:tone(h,.62),lock:true}),Bx('box',x+9*u,y+H-12*u,w-18*u,3*u,{rad:0,fill:tone(h,.62),lock:true})),ink:'#ffffff',mute:'#b9bcc8',end:'#e2e4ec',big:'#ffffff',big2:tone(h,.8),sub:[tone(h,.82),tone(h,.14)],head:tone(h,.32),head2:tone(h,.18),line:tone(h,.62),bar:['#ffffff',.1]};
  const n=style==='night',s=style==='simple';return{...base,ttl:{font:4,fill:s?mixK(h,.66):'#ffffff',stroke:s?'#ffffff':mixK(h,n?.4:.6),q:.12},bg:theme0(h,style).bg,body:(P,x,y,w,H,u)=>P(Bx('box',x,y,w,H,{rad:.08,fill:'#fffdfa',stroke:mixK(h,.66),sw:7*u,lock:true})),big:mixK(h,.5),big2:mixK(h,.66),sub:[n?mixK(h,.3):mixK(h,.66),'#ffffff'],head:mixK(h,.45),head2:mixK(h,.66),line:mixK(h,.45)}
}
// ---- 読みこんだテンプレ素材。ファイル名は「TP-商品番号_大きさ.png」。文字のない絵を1枚入れれば、どのお知らせにも使える
const FK={today:'TODAY',gacha:'GACHA',plan:'PLAN',live:'LIVE',week:'WEEK'};
const tplAll=()=>[...assets.values()].filter(a=>a.product?.startsWith('TP-')&&a.product!=='TP-S000');
const tplSets=()=>{const m=new Map();for(const a of tplAll())if(a.role==='BG'){const s=m.get(a.product)||{id:a.product,at:0,L:[]};s.L.push(a);s.at=Math.max(s.at,a.at||0);m.set(a.product,s)}return[...m.values()].sort((a,b)=>b.at-a.at)};
const tplFor=(role='BG',fmt=io.fmt)=>tplAll().filter(a=>'tp:'+a.product===io.style&&a.role===role&&near(a,fmt)&&(!a.v||a.v===FK[io.kind])).sort((a,b)=>!!b.v-!!a.v||(b.color===io.color)-(a.color===io.color)||b.w-a.w)[0]||null;
const isTp=()=>io.style.startsWith('tp:'),isOrig=()=>io.kind==='today'&&io.style==='orig';
// パネルの明るさを見て、読みやすい文字の色を決める
const GEO=new Map();
// テンプレの絵から、パネルの場所と、かざりをよけて使える四角をさがす。見つからなければ型紙の場所を使う
async function tplGeo(a,w){const[W,H,D]=PLATE[w.fmt],key=a.id+w.fmt;if(GEO.has(key))return GEO.get(key);const n=200,d=await pix(a.blob,n),at=(i,j)=>(j*n+i)*4,md=v=>v.sort((x,y)=>x-y)[v.length>>1],col=[0,1,2].map(k=>{const v=[];for(let j=85;j<130;j+=5)for(let i=60;i<141;i+=8)v.push(d[at(i,j)+k]);return md(v)}),In=new Uint8Array(n*n),st=[];
  const ok=(i,j)=>{const p=at(i,j);return Math.abs(d[p]-col[0])+Math.abs(d[p+1]-col[1])+Math.abs(d[p+2]-col[2])<48},go=(i,j)=>{if(i>=0&&j>=0&&i<n&&j<n&&!In[j*n+i]&&ok(i,j)){In[j*n+i]=1;st.push(i,j)}};for(let j=85;j<130;j+=5)for(let i=60;i<141;i+=8)go(i,j);while(st.length){const j=st.pop(),i=st.pop();go(i+1,j);go(i-1,j);go(i,j+1);go(i,j-1)}
  const run=(f,s)=>{let t=100;while(t+s>=0&&t+s<n&&f(t+s))t+=s;return t},E=(s,v)=>md([80,85,90,95,100,105,110,115,120].map(q=>run(t=>In[v?t*n+q:q*n+t],s))),x0=E(-1),x1=E(1),y0=E(-1,1),y1=E(1,1),bw=x1-x0,bh=y1-y0;let G={...D};
  if(bw>n*.5&&bh>n*.4&&(bw<n-6||bh<n-6)){const I=new Int32Array((n+1)*(n+1));for(let j=0;j<n;j++)for(let i=0,s=0;i<n;i++){s+=!In[j*n+i];I[(j+1)*(n+1)+i+1]=I[j*(n+1)+i+1]+s}const bad=(l,t,r,b)=>I[b*(n+1)+r]-I[t*(n+1)+r]-I[b*(n+1)+l]+I[t*(n+1)+l];let best=null,X=Math.round(bw*.3),Y=Math.round(bh*.32);
    for(let t=y0+1;t<=y0+Y;t+=2)for(let b=y1;b>=y1-Y;b-=2)for(let l=x0+1;l<=x0+X;l+=2)for(let r=x1;r>=x1-X;r-=2){const S=(r-l)*(b-t)*(1-Math.abs(l+r-n)/n*.5);if((!best||S>best[0])&&bad(l,t,r,b)<=(r-l)*(b-t)*.002)best=[S,l,t,r,b]}
    if(best){const[,l,t,r,b]=best,sx=W/n,sy=H/n,g=W*.008,B=[l*sx+g,t*sy+g,(r-l)*sx-g*2,(b-t)*sy-g*2],hh=Math.max(4,Math.ceil(.062*n*(H>W?.75:1.1)));let q=100,z=100;const fr=i=>!bad(i,y0+2,i+1,y0+2+hh);while(q>x0&&fr(q-1))q--;while(z<x1&&fr(z))z++;
      const M=k=>{const[x,y,Q,Z]=D[k],[bx,by,bq,bz]=D.body;return[B[0]+(x-bx)/bq*B[2],B[1]+(y-by)/bz*B[3],Q/bq*B[2],Z/bz*B[3]]},top=y0*sy;G={title:top>H*.085?[W*.11,H*.012,W*.78,top-H*.024]:D.title,body:B,thumb:M('thumb'),head:M('head'),goal:M('goal'),list:M('list'),top:z-q>n*.3?[q*sx+g,top+H*.008,(z-q)*sx-g*2]:null,geo:1}}}
  if(G.geo)thumbSq(G,w.fmt==='xwide');
  GEO.set(key,G);return G}
// サムネの枠は、いつも正方形にする。のこりの幅と高さは、時間と文章の場所にまわす
function thumbSq(G,wide){const[x,y,a,b]=G.thumb,L=G.list,s=wide?Math.min(a,b):Math.min(a,b+L[3]*.22),d=a-s,h=s-b;G.thumb=[x,y,s,s];for(const k of wide?['head','goal','list']:['head','goal']){G[k][0]-=d;G[k][2]+=d}
  if(!wide){const r=s/b;G.head[3]*=r;G.goal[1]=y+G.head[3];G.goal[3]*=r;L[1]+=h;L[3]-=h}}
async function tplLook(a,w,G){const n=60,d=await pix(a.blob,n),[W,H]=PLATE[w.fmt],[x,y,q,z]=G.body;let s=0,c=0;for(let j=Math.round(y/H*n)+2;j<(y+z)/H*n-2;j++)for(let i=Math.round(x/W*n)+2;i<(x+q)/W*n-2;i++){const p=(j*n+i)*4;s+=d[p]*.3+d[p+1]*.59+d[p+2]*.11;c++}
  const dark=s/c<120,L=lookOf(dark?'cool':'deco',COLORS[io.color][1]);return{...L,ttl:lookOf('deco',COLORS[io.color][1]).ttl,bar:dark?['#000000',.38]:L.bar,bg:{t:'solid',a:'#ffffff',b:'#ffffff'},back:null,body:null,over:null}}
async function grab(src){const b=await fetch(src).then(r=>{if(!r.ok)throw 0;return r.blob()}).catch(async()=>{const i=new Image;i.src=src;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);return new Promise(r=>c.toBlob(r,'image/webp',.92))});return b}
async function origArt(k){const g='TP-S000|'+k,o=[...assets.values()].find(a=>a.group===g);if(o)return o;const a={product:'TP-S000',color:'',word:'',slot:'',v:'TODAY',group:g,role:'BG',name:'予定テンプレ '+TONES.find(t=>t[0]===k)[1],w:1200,h:1350,blob:await grab(`img/plan/${k}.webp`)};await register([a],null);return assets.get(a.id)}
async function lookNow(w){const a=isTp()?tplFor():null;const G=a?await tplGeo(a,w):plate(w);return a?{tp:a,G,L:await tplLook(a,w,G)}:{tp:null,G,L:lookOf(LOOKS.some(l=>l[0]===io.style)?io.style:'deco',COLORS[io.color][1])}}
const fnt=d=>io.font===''?d:+io.font;
const TT=(t,box,size,L,o={})=>{const{q,...s}=L.ttl;return Tx(t,...box,size,{...s,font:fnt(s.font),sw:size*q,...o})};
// ---- ステッカー。じゃまになりにくい、ふちの所に散らす。あとから動かせる
const stkIds=o=>(o.stk||[]).filter(id=>assets.has(id));
function stickOn(w,ids,seam,busy,pics){if(!ids.length)return;const S=Math.min(w.w,w.h),R=[[1,seam,.17,10],[0,1,.17,-10],[1,1,.17,8],[0,seam,.17,-8],[1,.6,.13,12],[0,.62,.13,-12]].filter((r,i)=>!busy||i!==2),
  no=w.layers.filter(l=>l.kind==='text'||(l.role==='CHAR'||pics&&l.role==='ART')&&ready.has(l.a)).map(ink).concat(w.layers.filter(l=>l.kind==='shape'&&l.rad===.45&&l.w<w.w*.3).map(l=>[l.x-l.w/2,l.y-l.h/2,l.x+l.w/2,l.y+l.h/2])); // 文字と札と立ち絵には、かぶせない
  ids.slice(0,R.length).forEach((id,i)=>{const a=assets.get(id),l=placed(a,w),[sx,sy,z,r]=R[i],m=S*.012,edge=sy===1;let best=null;
    for(const q of[1,.85,.7,.58,.48])for(const out of[.05,.2,.32])for(const dy of edge?[0]:[0,-.03,.03,-.06,.06]){const k=S*z*q/Math.max(a.w,a.h),W=a.w*k,H=a.h*k,x=sx?w.w-W*(.5-out):W*(.5-out),y=edge?w.h-H*(.5-out*.6):w.h*(sy+dy),hit=no.reduce((s,b)=>s+Math.max(0,Math.min(x+W/2+m,b[2])-Math.max(x-W/2-m,b[0]))*Math.max(0,Math.min(y+H/2+m,b[3])-Math.max(y-H/2-m,b[1])),0)/(W*H);
      if(!best||hit<best.hit-.004)best={hit,W,H,x,y}}
    Object.assign(l,{w:best.W,h:best.H,x:best.x,y:best.y,r,lock:false});w.layers.push(l)})}
const stkPick=(o,act)=>`<h2>ステッカー（6つまで）</h2><div class="hs">${file('img',ic('plus')+'追加','as addc','data-role="DEC"')}${[...assets.values()].filter(a=>a.role==='DEC').sort((a,b)=>stkIds(o).includes(b.id)-stkIds(o).includes(a.id)||b.at-a.at).slice(0,60).map(a=>`<button class="as" data-a="${act}:${a.id}" aria-pressed="${stkIds(o).includes(a.id)}"><img alt="" loading="lazy" src="${url(a)}">${esc(a.name)}</button>`).join('')}</div><p class="sub">背景がすけている小さな絵を、ふちに散らします。「こまかく直す」で好きな場所へ動かせます。</p>`;
const stkFlip=(o,id)=>{const L=stkIds(o);if(L.includes(id))o.stk=L.filter(x=>x!==id);else if(L.length>5)return toast('ステッカーは6つまで','どれかをはずしてから選んでね','tilt');else o.stk=[...L,id];return 1};
// ---- 今日の予定
async function todayWork(){
  const o=isOrig(),w=newWork(o?'x45':io.fmt,`予定 ${io.today_date||io.today_name}`.trim()),W=w.w,H=w.h,u=Math.min(W,H)/1000,wide=w.fmt==='xwide',P=(...x)=>w.layers.push(...x),th=TONES.find(t=>t[0]===io.tone),ch=assets.get(io.char),art=assets.get(io.td_img),goal=io.today_goal,{L,tp,G}=o?{L:lookOf('deco',th[2]),tp:null,G:plate(w)}:await lookNow(w);
  await loadFor([io.today_title,io.today_when,io.today_date,io.today_name,io.today_list,'本日の目標+246'].join(''),4,0,5,L.ttl.font,fnt(4));w.bg={...L.bg};const bg=assets.get(io.bg);
  if(o)P({...placed(await origArt(io.tone),w),lock:true});else if(tp)P(placed(tp,w));else if(bg)P(placed(bg,w));else L.back?.(P,W,H,u);
  if(!o){L.body?.(P,...G.body,u);P(TT(io.today_title,G.title,170*u,L,{lines:2}))}
  // 左にサムネ、右に時間と目標。ないものがあれば、のこりを広げる
  const T=G.thumb,box=(x,y,q,z,c)=>P(Bx('box',x,y,q,z,{rad:o?0:.12,fill:c,lock:true})),frame=o||!!art;let[hx,hy,hw,hh]=G.head,[gx,gy,gw,gh]=G.goal;
  if(!frame){hw+=hx-T[0];gw+=hx-T[0];hx=gx=T[0];if(!goal)hh=Math.min(hh+gh,hh*1.6)}else if(!goal)hh+=gh;
  if(!o){if(goal)P(Bx('box',hx,hy,hw,hh+gh,{rad:.08,fill:L.head2,lock:true}));box(hx,hy,hw,hh,L.head);if(art)P(Bx('box',...T,{rad:.09,lock:true}))}
  if(art){const p=W*(o?.0185:.017),[x,y,q,z]=[T[0]+p,T[1]+p,T[2]-p*2,T[3]-p*2],l=placed(art,w),k=Math[io.td_fit==='all'?'min':'max'](q/art.w,z/art.h)*io.td_z;Object.assign(l,{role:'ART',w:art.w*k,h:art.h*k,x:x+q/2+io.td_x*q,y:y+z/2+io.td_y*z,box:[x,y,x+q,y+z],lock:false});P(l)}
  const pd=W*(wide?.02:.027),ix=hx+pd,iw=hw-pd*2,D=[[io.today_date,.62,46],[io.today_when,1.05,92],[io.today_name,1.25,86]].filter(r=>r[0]),sum=D.reduce((s,r)=>s+r[1],0),ih=hh*.88,al=frame?'left':'center',f=fnt(o?3:4);let y=hy+hh*.06;
  for(const[t,r,z]of D){const h=ih*r/Math.max(sum,2);P(Tx(t,ix,y+(ih-ih*sum/Math.max(sum,2))/2,iw,h,z*u*1.2*(frame?1:1.15),{font:f,fill:'#ffffff',align:al,lines:t===io.today_name?2:1}));y+=h}
  if(goal){const s=Math.min(gh*1.02,gw*.6),lx=gx+pd,row=gw>gh*2.4,tw=row?gw*.45:gw-pd-s,cx=row?gx+gw*.66:gx+gw-s*.52;P(Tx(row?'本日の目標':'本日の\n目標',lx,gy,row?Math.min(tw,cx-s*.42-lx):tw,gh,66*u*1.2,{font:f,fill:'#ffffff',align:row?'right':'left'}));flame(P,cx,gy+gh*.48,s*.92,'+'+goal)}
  const li=[...G.list];if(!frame){li[2]+=li[0]-T[0]-pd*.6;li[0]=T[0]+pd*.6}if(!frame&&!goal){const d=li[1]-(hy+hh+H*.025);li[1]-=d;li[3]+=d}if(ch)li[2]*=wide?.72:.66;
  if(io.today_list.trim()){const t=io.today_list.trim(),q=.12,s=56*u*1.2,l=Tx(t,...li,s,{font:fnt(o?3:0),fill:o?tone(th[2],.16):L.ink,stroke:L.edge||'#ffffff',sw:o||L.edge?s*q:0,align:'left',lines:t.split('\n').length+6});l.y=li[1]+textBox(l).h/2;P(l)}
  if(ch){const l=placed(ch,w),r=G.list[0]+G.list[2];P(l);await need(w);putChar(w,l,{crop:'full',pos:'c',size:io.size,win:{x:li[0]+li[2]+W*.01,y:Math.min(li[1],H*.68),w:r-li[0]-li[2],h:H*.985-Math.min(li[1],H*.68)}})}
  if(!o)L.over?.(P,...G.body,u);const fg=tp&&tplFor('FG');if(fg)P(placed(fg,w));stickOn(w,stkIds(io),(G.body[1]-H*.01)/H,!!ch);return w}
// 目標の炎。図形なので、色も大きさもあとから変えられる
function flame(P,x,y,s,t){const b=(k,dy,o)=>Bx('flame',x-s*k*.42,y-s*k/2+s*dy,s*k*.84,s*k,o);P(b(1,0,{fill:'#ff9a3c',fill2:'#e02a26',stroke:'#ffffff',sw:s*.055}),b(.52,.2,{fill:'#ffb52e',fill2:'#ffd95a'}),Tx(t,x-s*.55,y-s*.03,s*1.1,s*.52,s*.46,{font:4,fill:'#ff7a1c',fill2:'#c21f2c',stroke:'#ffffff',sw:s*.042,sh:'#5a101a66'}))}
const dayPlans=i=>{const k=dayKey(weekDay(i));return upcoming().filter(s=>s.at.slice(0,10)===k||s.weekly&&s.at.slice(0,10)<k&&new Date(s.at).getDay()===weekDay(i).getDay()).sort((x,y)=>x.at.slice(11).localeCompare(y.at.slice(11)))};
const goSave=()=>{S.draft.look=Object.fromEntries(['color','style','font','tone','today_goal','fmt'].map(k=>[k,String(io[k])]));save()};
const dayJa=d=>`${d.getMonth()+1}月${d.getDate()}日（${WD[d.getDay()]}）`;
function planFill(s){const d=new Date(s.at);if(s.weekly)while(+d<Date.now()-36e5*6)d.setDate(d.getDate()+7);Object.assign(io,{kind:'today',sid:s.id,today_when:`${d.getHours()}:${p2(d.getMinutes())}〜`,today_date:dayJa(d),today_name:s.title});io.today_title=dayKey(d)===dayKey()?'今日の配信予定':'配信予定'}
async function artFrom(k){const[t,id]=[k.slice(0,2),k.slice(3)];let blob,name;if(t==='al'){const a=S.album.find(x=>x.id===id);blob=a&&await getFile(a.file);name=a?.title}else{const w=works.find(x=>x.id===id);if(w){const q=Math.min(1,1400/Math.max(w.w,w.h));blob=await bake(w,Math.round(w.w*q),Math.round(w.h*q));name=w.name}}
  if(!blob)throw new PackError('画像が見つかりません');const b=await createImageBitmap(blob),a={product:'',color:'',word:'',slot:'',group:'',role:'ART',name:name||'サムネ',w:b.width,h:b.height,blob:new Blob([await blob.arrayBuffer()],{type:blob.type})};b.close();await register([a],null);io.td_img=a.id;io.td_src=k;io.td_z=1;io.td_x=io.td_y=0}
function vToday(){const s=upcoming().slice(0,8),ps=(k,img,n)=>`<button class="as" data-a="tdart:${k}" aria-pressed="${io.td_src===k}">${img}${esc(n)}</button>`,own=[...assets.values()].filter(a=>a.role==='ART'&&!a.product).reverse().slice(0,20);
  return`${s.length?`<b>登録した予定から入れる</b>${CH('tdplan',s.map(x=>[x.id,esc(fmt(x.at)+' '+x.title)]),io.sid)}`:''}${isOrig()?'':IN('タイトル','today_title',io.today_title,'maxlength="30" placeholder="例：今日の配信予定"')}${IN('開始時刻','today_when',io.today_when,'maxlength="20" placeholder="例：21:00〜"')}${IN('日付（なくてもOK）','today_date',io.today_date,'maxlength="20" placeholder="例：12月25日（金）"')}${IN('枠の名前','today_name',io.today_name,'maxlength="40" placeholder="例：雑談枠"')}
  <b>本日の目標（ランクスコア）</b>${CH('tdgoal',[['','なし'],['2','+2'],['4','+4'],['6','+6']],io.today_goal)}${iTA('自由な文章（なくてもOK）','today_list','どんな配信にするか、来てほしい人へのひとことなど',4)}
  <h2>サムネ（なくてもOK）</h2><div class="hs">${file('img',ic('plus')+'追加','as addc','data-role="ART"')}${own.map(a=>`<button class="as" data-a="tdown:${a.id}" aria-pressed="${io.td_img===a.id}"><img alt="" loading="lazy" src="${url(a)}">${esc(a.name)}</button>`).join('')}${works.filter(w=>w.fmt==='thumb').slice(0,20).map(w=>ps('wk:'+w.id,thumb(w),w.name)).join('')}${[...S.album].reverse().slice(0,20).map(a=>ps('al:'+a.id,FI(a.file),a.title)).join('')}</div>
  ${io.td_img?`<div class="chips"><button data-a="tdoff">サムネをはずす</button></div><b>サムネの収め方</b>${CH('tdfit',[['fill','枠いっぱい'],['all','全体を収める']],io.td_fit)}${IR('大きさ','td_z',.5,2.5,io.td_z)}${IR('よこの位置','td_x',-.5,.5,io.td_x)}${IR('たての位置','td_y',-.5,.5,io.td_y)}`:''}`}
Object.assign(A,{
  async tdgo(id){const s=S.streams.find(x=>x.id===id);close();await A.studio();if(st.hidden||!s)return;io??=iNew();planFill(s);io.td_img=io.td_src='';if(s.thumb)try{await artFrom('al:'+s.thumb)}catch(e){console.warn(e)}vInfo()},
  async tdplan(id){const s=S.streams.find(x=>x.id===id);if(!s)return;planFill(s);if(s.thumb)try{await artFrom('al:'+s.thumb)}catch(e){console.warn(e)}vInfo()},
  tdgoal(v){setO(io,'today_goal',v,vInfo)},tdfit(v){setO(io,'td_fit',v,vInfo)},tdoff(){io.td_img=io.td_src='';vInfo()},tdown(id){io.td_src='';io.td_z=1;io.td_x=io.td_y=0;setO(io,'td_img',id,vInfo)},async tdart(t,id){try{await artFrom(t+':'+id);vInfo()}catch(e){oops(e)}},
  itone(k){setO(io,'tone',k,vInfo)},ifont(k){setO(io,'font',k,vInfo)},istk(id){if(stkFlip(io,id))vInfo()},ohstk(id){if(stkFlip(oh,id))vOha()},
  iweek(){let n=0;for(let i=0;i<7;i++){const L=dayPlans(i);if(L.length){io['d'+i]=L.map(s=>`${+s.at.slice(11,13)}:${s.at.slice(14,16)} ${s.title}`).join('／').slice(0,60);n++}}vInfo();toast(n?`${n}日ぶん入れたよ`:'この週の予定は、まだないみたい',n?'空いている日はそのままです':'「配信予定」で登録すると、ここから入れられます','nod')}
});
