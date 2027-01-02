// 3Dのお部屋の画面。アプリからは Room3D.open(host) で開き、返ってきた close() で片づける
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Raycaster,Vector2,Vector3,Plane,Box3} from 'three';
import {stage} from './stage.js';
import {mate} from './meme.js';
import {room,SIZE,SLOT,wearOf,addTheme,addWear,addMate,kindOf,craft,scrap} from './room.js';
import {yard,keeper,acts,seasonOf} from './yard.js';
import {bath,acts as soak} from './bath.js';
import {loft,acts as attic,OWNS} from './loft.js';
import {den,acts as denActs,GOODS} from './den.js';
import {air} from './air.js';
export {addTheme as theme,addWear as wear,addMate as mate};
export {fit,body} from './fit.js';
import {foot} from './pose.js';
import {life} from './life.js';
import {arrange} from './arrange.js';
import {HTML,icon,GO} from './html.js';
import {catalog} from './list.js';
import {NAME,WALL,side as face,CEIL} from './plan.js';
import {morning} from './sun.js';
import {panel} from './panel.js';
import {SHAPE,backs,develop} from './photo.js';
// host.subs = {loft,den}：2階とサブルームの、家具のテーマ・置き場所・色。それぞれ {deco(), load, save, fin(), paint}
// host = {name, mini:ホームの中に小さく入れるか, load, save, close, quiet():絵をかくのを休むか, poke():なでた時, photo(canvas):撮った写真をわたす}
export function open(root,host){
const NM=host.name||'めめ';
root.innerHTML=HTML(NM,host.grow);root.classList.add('n');
const $=q=>root.querySelector(q.replace('#','#r3-')),$$=q=>[...root.querySelectorAll(q)],cv=$('canvas'),say=$('#say'),body=root;
const stop=new AbortController,on=(k,f,first)=>window.addEventListener(k,f,{signal:stop.signal,capture:!!first});let dead=false;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let Z=SIZE.home;
let S;
try{S=stage(cv)}catch(e){console.warn(e);$('#msg').textContent='この端末では、3Dを表示できませんでした。';$('#home').onclick=()=>host.close();return{ok:false,mini(){},close(){root.replaceChildren()}}}
const M=mate(host.mate,{line:1,kind:kindOf(host.mate)});let rm=room(true,['home'],host.deco,()=>wake?.(),host.fin?structuredClone(host.fin):null);const FT=foot(),c=new OrbitControls(S.c,cv),st={time:(h=>h<5||h>=19?'night':h<10?'morn':h<16?'day':'eve')(new Date().getHours()),cam:'all'};
M.line.forEach(l=>{l.visible=false});const WR=wearOf(M);WR.dress(host.wear||[]);
// 頭の飾り・帽子の位置。[高さ, 前後, 大きさ%]。相棒と飾りの組ごとに覚える（host.hat があるときだけ）
const hats=()=>host.hat?M.B.head.children.filter(m=>/^head-/.test(m.userData.of||'')):[],hatFix=()=>{const L=hats(),v=L.length?host.hat.get():[0,0,100],k=v[2]/100;for(const m of L){const p=m.userData.p0??=m.position.clone(),s=m.userData.s0??=m.scale.clone();m.position.set(p.x*k,.56+(p.y-.56)*k+v[0]*.02,p.z*k+v[1]*.02);m.scale.copy(s).multiplyScalar(k)}return L.length};
S.s.add(M.g,rm.g,FT);
Object.assign(c,{enablePan:false,enableDamping:true,dampingFactor:.12,minDistance:2.4,maxDistance:60,minPolarAngle:.35,maxPolarAngle:1.53,rotateSpeed:.85});
// pan＝2本指で、見る場所を自分で決めている間。めめを追いかけるのをやめる
let pan=false,seenAz=9;const wrap=(a,b)=>{const d=(b-a)%(2*Math.PI);return d>Math.PI?d-2*Math.PI:d<-Math.PI?d+2*Math.PI:d},swing=(a,b,k)=>a+wrap(a,b)*k;
const opt={size:Z,night:0,auto:!calm,say(text,act,ph){say.textContent=NM+'：'+text;$$('[data-act]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.act===act));if(ph==='do'&&st.cam==='near'&&!held&&!gaze&&!pan)go=goal(side(act))}};
let zm=0;const cam=v=>{st.cam=v;zm=v==='near'?1:0;pan=false};
let fw=0,small=!!host.mini,turned=false,sv=0,W=0,H=0,till=0,last=0,fr=0,go=null,held=false,sun=0;
opt.pj=()=>WR.on.includes('std:outfit-roomwear');opt.lap=()=>WR.lap;opt.motes=host.grow?.mote;opt.place='home';opt.portal=()=>{jump=true};opt.stay=()=>photo||!!gaze||edit||calm;let jump=false,ar=arrange(rm,Z,host),L=life(M,rm,FT,opt,ar);const home={rm,ar,L},kept=ar.settle(()=>{L.survey();return L.lost().length}),dawn=morning(rm);let lamp=rm.it.lamp.userData.light;
const wake=()=>{till=performance.now()+3000},mix=(a,b,k)=>a+(b-a)*k;
// 影は、動いた分だけ作り直す。ランプの影は重いので、めめが落ち着いた時だけ
S.r.shadowMap.autoUpdate=false;S.k.shadow.autoUpdate=lamp.shadow.autoUpdate=false;
const shade=(day,lit)=>{if(day)S.k.shadow.needsUpdate=true;if(lit)lamp.shadow.needsUpdate=dawn.light.shadow.needsUpdate=true;S.r.shadowMap.needsUpdate=true};
// 家具の向きが変わったら、見る向きもいっしょに変える
const A0={sofa:.12,tea:0,desk:-Math.PI/2,nook:.65,flowers:0,trophy:Math.PI,stars:Math.PI-.55,shelf:Math.PI*1.5,sun:Math.PI,sleep:0,fridge:Math.PI,kitchen:Math.PI,tv:Math.PI*1.5,washer:Math.PI,door:Math.PI,out:Math.PI,steps:Math.PI/2};
// 2階では、家具の向きをかえた分だけ、見る向きもかえる
const tilt=a=>{const k=L.NEED[a],p=k&&rm.size?.place?.[k];return p?rm.it[k].rotation.y-p[3]:0};
const side=a=>{if(a==='out')return c.getAzimuthalAngle();if(rm.az?.[a])return rm.az[a]+tilt(a);const b=L.A[a].az;if(!(a in A0)||!L.spot)return b+tilt(a);return b+(a==='tea'?0:wrap(A0[a],L.spot.r))};
// 写真では、指で動かした位置を覚えて、めめが動いてもその構図のままついていく（離したあとの余韻も入れる）
const off=new Vector3;let photo=false,loose=0;const free=()=>photo&&st.cam==='near'&&!go&&(held||performance.now()<loose);
const goal=(az,stay)=>{
  if(zm<=0)return{t:[0,mid(),0],az:stay?c.getAzimuthalAngle():Math.PI/4,el:.47,d:far()};
  return{follow:true,t:look(),az:az??c.getAzimuthalAngle(),el:mix(.47,.27,Math.min(1,zm)),d:dist(zm)};
};
// 寄りぐあい zm：0＝お部屋の全体、1＝めめの近く、それより上＝もっと近く。寄るほど、まんなかがお部屋からめめへうつる
const far=()=>{const a=S.c.aspect,k=.2126,w=(Z.W+Z.D+(rm.rim||0))/9.6;return photo?Math.max(4.15*w/(k*a),3.75/k):Math.max((small?3.75:3.95)*w/(k*a),(3+(w-1)*3.6)/k)},close1=()=>Math.max(1.55/(.2126*S.c.aspect),1.6/.2126),dist=z=>far()*(close1()/far())**z;
// 全体を見る時のまん中の高さ。2階は、床の下もあるので少し下
const mid=()=>rm.mid??1.05;
const look=()=>{const p=eye(),e=Math.min(1,zm*1.25);return[p[0]*e,mix(mid(),p[1]+Math.max(0,zm-1)*.22,e),p[2]*e]};
const eye=()=>{if(L.lying){const q=L.at(L.NEED[L.act],0,.80,-.12);return[q.x+off.x,q.y+off.y,q.z+off.z]}return stood()},stood=()=>[M.g.position.x+off.x,.72+Math.min(.45,Math.max(0,M.g.position.y))*.8+off.y,M.g.position.z+off.z];
const apply=g=>{
  c.target.set(...g.t);
  S.c.position.set(g.t[0]+Math.sin(g.az)*Math.cos(g.el)*g.d,g.t[1]+Math.sin(g.el)*g.d,g.t[2]+Math.cos(g.az)*Math.cos(g.el)*g.d);
};
const now=()=>({t:c.target.toArray(),az:c.getAzimuthalAngle(),el:Math.PI/2-c.getPolarAngle(),d:S.c.position.distanceTo(c.target)});
const light=()=>{
  const m=opt.morn=st.time==='morn';opt.night={morn:0,day:0,eve:.4,night:1}[st.time];
  const yd=opt.place==='yard';dawn.on(m&&opt.place==='home');S.mood(true,m?-1:opt.night,true);if(yd)S.out(st.time,rm.season==='winter');S.k.shadow.autoUpdate=false;rm.night(m?-1:opt.night);waft();
  body.classList.remove('morn','eve','night');if(st.time!=='day')body.classList.add(st.time);
  L.bake();shade(true,true);wake();if(photo)paper();
};
const marks=()=>{$$('[data-k]').forEach(b=>b.setAttribute('aria-pressed',st[b.dataset.k]===b.dataset.v));host.zoomed?.(zm>.5);const all=zm<=.05,b=$('#cam');if(b.dataset.v!==''+all){b.dataset.v=all;b.innerHTML=icon(all?'zin':'zout')+`<span>${all?'近く':'全体'}</span>`;b.setAttribute('aria-label',all?NM+'の近くで見る':'お部屋の全体を見る')}};
// 大きくひらいたお部屋：2本指で、大きさと位置をいっしょに変える。指の下にある物は、指の下のまま（パソコンは、ホイールと右ボタン）
// ホームの中の小さなお部屋では、寄るほどめめがまんなかに来る
const free2=()=>!small&&!photo&&!gaze,mine=()=>small&&!photo&&!gaze,grip=()=>{c.enableZoom=photo||gaze},C0=new Vector3(0,1.05,0),RT=new Vector3,UP=new Vector3;
const zoom=(z,z0,el)=>{zm=Math.max(0,Math.min(1.5,z));if(zm<.04)zm=0;st.cam=zm>.5?'near':'all';go=null;turned=true;const n=now();apply({t:look(),az:n.az,el:Math.max(.08,Math.min(1.05,el-.2*(Math.min(1,zm)-Math.min(1,z0)))),d:dist(zm)});c.update();marks();wake()};
const slide=(x0,y0,x1,y1,k)=>{const q=cv.getBoundingClientRect(),n=now(),d=Math.max(2.6,Math.min(far()*1.06,n.d/k)),u=2*.2126/q.height,X=q.left+q.width/2,Y=q.top+q.height/2,t=new Vector3(...n.t);
  go=null;pan=turned=true;S.c.updateMatrixWorld();RT.setFromMatrixColumn(S.c.matrixWorld,0);UP.setFromMatrixColumn(S.c.matrixWorld,1);t.addScaledVector(RT,((x0-X)*n.d-(x1-X)*d)*u).addScaledVector(UP,((Y-y0)*n.d-(Y-y1)*d)*u);
  // 引いていくと、だんだんお部屋のまんなかへもどる
  if(k<1){const w=Math.max(0,Math.min(1,(d/far()-.7)/.28));t.lerp(C0,w*Math.min(1,(1-k)*8))}
  t.set(Math.max(-Z.W/2,Math.min(Z.W/2,t.x)),Math.max(.05,Math.min(2.8,t.y)),Math.max(-Z.D/2,Math.min(Z.D/2,t.z)));apply({t:t.toArray(),az:n.az,el:n.el,d});c.update();
  zm=Math.max(0,Math.min(1.5,Math.log(d/far())/Math.log(close1()/far())));if(zm<.04)zm=0;st.cam=zm>.5?'near':'all';marks();wake()};
// pinned＝2本指で動かしている間。1本目の指の「回す」がいっしょに働かないように、指がぜんぶ離れるまで止めておく
let pin=null,pinned=false;const two=e=>{const[a,b]=e.touches;return{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,g:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1}};
cv.addEventListener('touchstart',e=>{if(e.touches.length!==2||!mine()&&!free2()||ar.drag){pin=null;return}e.preventDefault();pinned=true;c.enableRotate=false;go=null;pin={...two(e),z:zm,el:now().el}},{passive:false});
cv.addEventListener('touchmove',e=>{if(!pin||e.touches.length!==2||ar.drag)return;e.preventDefault();held=true;const p=two(e);if(small)return zoom(pin.z+Math.log(p.g/pin.g)/Math.log(far()/close1())*1.15,pin.z,pin.el);slide(pin.x,pin.y,p.x,p.y,p.g/pin.g);Object.assign(pin,p)},{passive:false});
for(const k of['touchend','touchcancel'])cv.addEventListener(k,e=>{if(pin){pin=null;held=false;wake()}if(pinned&&!e.touches.length){pinned=false;c.enableRotate=true}});
cv.addEventListener('gesturestart',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{const f=free2();if(!f&&(!mine()||!e.ctrlKey))return;e.preventDefault();const d=Math.max(-60,Math.min(60,e.deltaY*(e.deltaMode?16:1)))*(e.ctrlKey?.012:.0022);f?slide(e.clientX,e.clientY,e.clientX,e.clientY,Math.exp(-d*1.1)):zoom(zm-d,zm,now().el)},{passive:false});
let rb=null;cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&free2()&&(e.button===2||e.button===1)){e.preventDefault();rb={x:e.clientX,y:e.clientY,id:e.pointerId}}});
on('pointermove',e=>{if(rb&&e.pointerId===rb.id){slide(rb.x,rb.y,e.clientX,e.clientY,1);rb.x=e.clientX;rb.y=e.clientY}});for(const k of['pointerup','pointercancel'])on(k,e=>{if(rb?.id===e.pointerId)rb=null});
// 手前に来た壁をしまう。壁にかけた家具もいっしょに。低い所から見上げた時だけ、天井を出す
const hs=[1,1,0,0],shut=[false,false,true,true],cutaway=dt=>{const p=S.c.position,o=[-p.z-Z.D/2,-p.x-Z.W/2,p.z-Z.D/2,p.x-Z.W/2],W4=rm.walls;let run=false;
  for(let i=0;i<4;i++){if(o[i]>.12)shut[i]=true;else if(o[i]<-.02)shut[i]=false;const t=shut[i]?0:1;if(hs[i]!==t){hs[i]=calm||!fr?t:Math.max(0,Math.min(1,hs[i]+Math.sign(t-hs[i])*dt*5));run=true}const e=hs[i]*hs[i]*(3-2*hs[i]);W4[i].visible=e>.01;W4[i].scale.y=Math.max(.01,e)}
  opt.place==='yard'?S.fill(0,0):S.fill(hs[3],hs[2]);rm.top.visible=p.y<2.86;for(const k in WALL){const g=rm.it[k];if(!g)continue;const v=hs[face(g.rotation.y)]<.55;if(g.userData.off!==v){g.userData.off=v;g.traverse(m=>{if(m.isMesh||m.isPoints||m.isSprite)m.layers.set(v?1:0)})}}
  if(run)till=Math.max(till,performance.now()+200)};
ar.cut=i=>shut[i];
// ---- お庭・お風呂との行き来 ----
// 見えている場所だけを描く。ほかの場所は、はじめて行く時に作る
let season=host.season||seasonOf(),going=false,mist=null;const made=new Map,MAKE={yard:[yard,acts],bath:[bath,soak],loft:[loft,attic],den:[den,denActs]},sub=()=>host.subs?.[opt.place];
// 相棒が自分でサブルームへ行くのは、模様がえをしたあとだけ
opt.den=()=>!!host.subs?.den?.load();
const visit=k=>{const[f,A]=MAKE[k],up=host.subs?.[k],look=home.rm.paint?.fin.look,y=craft(t=>f(t,{season,gift:host.grow?.yard,deco:up?up.deco():home.rm.deco,hand:home.rm.hand,fin:up&&{...(look&&{look}),p:structuredClone(up.fin()?.p||{})}}),look),a=up?arrange(y,y.size,up):keeper(y);a.cut=i=>shut[i];S.s.add(y.g);for(let i=0;i<240;i++)y.sway(i*.1);opt.size=y.size;const L=life(M,y,FT,opt,a,A(y));opt.size=SIZE.home;const q={rm:y,ar:a,L};made.set(k,q);return q};
const wipe=()=>{made.forEach(q=>{q.rm.paint?.end();scrap(q.rm.g)});made.clear()},called=opt.called=k=>host.subs?.[k]?.name?.()||'',named=k=>called(k)||NM+'の'+GO.find(g=>g[0]===k)[1];
// 舞うもの：えらんだ物。えらんでいない時のお庭は、季節の物
let airNow=host.air||'';const waft=()=>{const k=calm?'':airNow||(opt.place==='yard'?{spring:'petal',autumn:'leaf',winter:'snow',summer:opt.night===1?'fly':''}[season]:'');if(mist?.k!==k){mist?.end();mist=air(k,Z);if(mist)S.s.add(mist.g)}mist?.night(Math.max(0,opt.night))};
const swap=(to,at)=>{if(to===opt.place&&!at)return;const from=opt.place;L.leave();const q=to==='home'?home:made.get(to)||visit(to);home.rm.g.visible=to==='home';made.forEach((v,k)=>{v.rm.g.visible=to===k});({rm,ar,L}=q);opt.place=to;opt.dest=opt.watch=null;Z=to==='home'?SIZE.home:rm.size;const away=to!=='home';lamp=away?rm.lamp:rm.it.lamp.userData.light;
  // 2階からもどった時は、階段の下へ（階段がなければ、お部屋のまん中）
  const st2=!away&&from==='loft'&&ar.has('steps')&&rm.it.steps,v2=st2&&L.at('steps',st2.userData.gate.x0-.34,0,0),G=rm.gate||v2&&[v2.x,v2.z,st2.rotation.y-Math.PI/2],d=G?{x:G[0],z:G[1]}:from!=='loft'&&ar.has('door')&&L.at('door',.1,0,away?.72:1.0),me=rm.size?.me||Z.me;L.look(c.getAzimuthalAngle());L.enter(...(at||(d?[d.x,d.z]:me)),at?undefined:G?G[2]:d?rm.it.door.rotation.y:undefined);
  host.list?.place?.(to);body.classList.toggle('away',away);for(const k in MAKE)body.classList.toggle(k,to===k);$('#title').textContent=named(to);head();$$('[data-go]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===to));
  C0.y=mid();off.set(0,0,0);cam('all');marks();menu(false);draw();light();airs();if(fr){turned=false;go=null;apply(goal(undefined,true));c.update()}say.textContent=NM+'：'+L.A.rest.say();if(d&&!at)L.go('rest',new Vector3(...{home:[.2,0,.9],yard:[-.55,0,.35],bath:[-1.10,0,.50],loft:[1.05,0,.10],den:[.15,0,.60]}[to]));rm.hello?.();wake()};
const travel=async to=>{if(going||edit||photo||gaze||to===opt.place)return;going=true;const f=(a,b)=>calm||!fr?null:cv.animate([{opacity:a},{opacity:b}],{duration:240,easing:'ease',fill:'forwards'}).finished.catch(()=>{});await f(1,0);if(!dead){swap(to);if(!calm&&fr)await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await f(0,1);cv.getAnimations().forEach(a=>a.cancel())}going=false};
// 自分でつけた名前を、「移動」のボタンにも出す
const signs=()=>$$('[data-go]').forEach(b=>{b.lastChild.textContent=called(b.dataset.go)||GO.find(g=>g[0]===b.dataset.go)[1]});signs();
// 長い名前の時は、題の文字を少し小さくして、切れないようにする
const head=()=>{const h=$('#title'),r=document.createRange();h.style.fontSize='';if(small)return;r.selectNodeContents(h);for(let s=parseFloat(getComputedStyle(h).fontSize)||0;s>15&&r.getBoundingClientRect().width>h.clientWidth-16;)h.style.fontSize=(s-=1)+'px'};
const fit=()=>{
  const w=cv.clientWidth,h=cv.clientHeight;
  if(!w||!h)return false;
  if(w!==W||h!==H){W=w;H=h;head();S.r.setPixelRatio(Math.min(devicePixelRatio||1,2));S.r.setSize(w,h,false);S.c.aspect=w/h;S.c.updateProjectionMatrix();const f=far();if(!fr||!turned){apply(gaze?shot(0):goal(undefined,zm<=0&&!!fr&&!small));go=null}else if(fw&&!small&&!photo&&!gaze){const n=now();apply({...n,d:n.d*f/fw});if(go)go.d*=f/fw}fw=f;if(photo)paper();wake()}
  return true;
};
let sway=0;
function tick(t){
  if(dead)return;
  requestAnimationFrame(tick);
  if(document.hidden||S.r.getContext().isContextLost()||fr&&host.quiet?.())return;
  if(t-last<(go||held||pin||t<till?14:31))return;
  const dt=Math.min(.06,(t-last)/1000);
  last=t;
  if(!fit())return;
  if(photo){opt.eye=S.c.position;if(free()){off.set(0,0,0);off.fromArray(eye()).negate().add(c.target)}}
  const e=L.step(calm&&L.phase==='do'&&L.act!=='out'&&L.act!=='steps'?0:dt);if(jump){jump=false;travel(opt.dest||(opt.place==='home'?'yard':'home'))}WR.step({bed:L.lying&&L.NEED[L.act]==='bed',bath:opt.place==='bath',busy:Object.values(rm.hand).some(h=>h.visible),night:opt.night,t:sway});
  if(!calm){rm.sway(sway+=dt);if(opt.place==='home')dawn.drift(sway);mist?.step(sway,S.c)}
  if(ar.drag&&moved){moved=false;rm.it[ar.drag.k].userData.push?.(.16);if(ar.drag.k!=='rug'&&!WALL[ar.drag.k]&&!CEIL[ar.drag.k]){if(t-sv>110){sv=t;L.survey();L.dodge()}else moved=true}shade(true,(opt.night&&ar.drag.k==='lamp'||opt.morn&&ar.drag.k==='window')&&fr%5===0)}
  // めめの影：動いている間は毎回、じっとしている時は時々
  if(e.moved||++sun>4){shade(true,false);sun=0}
  if(e.bake&&(opt.night||opt.morn)){const w=e.bake==='with';M.body.castShadow=w;shade(true,true);baked=true}
  if(gaze)direct(dt,t);
  if(go){
    const k=calm?1:1-Math.exp(-dt*7),n=now();
    if(go.follow)go.t=look();
    const q={t:n.t.map((v,i)=>mix(v,go.t[i],k)),az:swing(n.az,go.az,k),el:mix(n.el,go.el,k),d:mix(n.d,go.d,k)};
    apply(q);if(Math.abs(n.d-go.d)<.02&&Math.abs(wrap(n.az,go.az))<.004)go=null;
    till=t+300;
  }else if(zm>0&&!gaze&&!pan&&!free()){const k=1-Math.exp(-dt*5),p=look(),d=p.map((v,i)=>(v-c.target.getComponent(i))*k);const v=new Vector3(...d);c.target.add(v);S.c.position.add(v)}
  if(photo){c.target.clamp(LO,HI)}
  c.update();cutaway(dt);{const a=c.getAzimuthalAngle();if(!held&&!go&&!gaze&&Math.abs(wrap(a,seenAz))<.002&&!(opt.freeze&&hatSet)){if(Math.abs(wrap(a,L.cam))>.05)L.look(a);if(opt.freeze)hatSet=true}seenAz=a}
book?.step(dt);
  S.r.render(S.s,S.c);
  if(baked){M.body.castShadow=true;shade(true,false);baked=false}
  if(!fr++){$('#msg').hidden=true;root.dataset.ready='1'}
}
let baked=false;
// 押した物を見つける：めめ → なでる、家具 → そこへ行く、床 → そこまで歩く
const ray=new Raycaster,mouse=new Vector2,hit=new Vector3,floor=new Plane(new Vector3(0,1,0),0),mb=new Box3;
function tap(x,y){
  if(gaze)return peek();
  const r=cv.getBoundingClientRect();mouse.set((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2);ray.setFromCamera(mouse,S.c);
  const p=M.g.position,q=(b)=>ray.ray.intersectBox(b,hit)?hit.distanceTo(S.c.position):1e9;
  if(L.lying){const v=L.at(L.NEED[L.act],0,.85,-.1);mb.min.copy(v).addScalar(-.42);mb.max.copy(v).addScalar(.42)}else{mb.min.set(p.x-.36,p.y,p.z-.36);mb.max.set(p.x+.36,p.y+1.3,p.z+.36)}
  let best=q(mb),who='meme';
  const h=ar.pick(mouse.x,mouse.y,S.c);if(h&&(h.k!=='rug'||opt.place!=='home')&&h.d<best){best=h.d;who=h.k}
  if(who==='meme'&&best<1e9){host.poke?.();if(!small&&!photo)menu(true);return L.poke()}menu(false);
  if(photo&&who!=='sofa'&&ph.pose&&ph.pose!=='look')setPose('look');
  if(CEIL[who]){rm.it[who].userData.push(1);const p=ar.P[who];wake();return L.go('rest',new Vector3(p[0],0,p[2]+.35))}
  if(who!=='meme'){const a=L.OWN[who];if(a&&ar.has(L.NEED[a]??who))return L.go(a);const p=ar.P[who];return L.go('rest',new Vector3(p[0]+Math.sin(p[3])*.9,0,p[2]+Math.cos(p[3])*.9))}
  if(!ray.ray.intersectPlane(floor,hit)||Math.abs(hit.x)>Z.W/2||Math.abs(hit.z)>Z.D/2)return;
  L.go('rest',hit.clone().setY(0));
}
let dn=null;
cv.addEventListener('pointerdown',e=>{dn=dn||edit?{no:1}:{x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId}});
on('pointerup',e=>{const d=dn;dn=null;if(d&&!d.no&&e.pointerId===d.id&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<9&&e.timeStamp-d.t<450)tap(e.clientX,e.clientY)});
on('pointercancel',()=>{dn=null});
c.addEventListener('start',()=>{turned=true;rest=performance.now()+9000;go=null;held=true;wake()});
c.addEventListener('end',()=>{held=false;loose=performance.now()+700;rest=performance.now()+9000;wake()});
$$('[data-k]').forEach(b=>{b.onclick=()=>{const k=b.dataset.k;if(k==='time')st.time=b.dataset.v;else cam(b.dataset.v);marks();if(k==='time'){light();times(false)}else off.set(0,0,0),turned=false,go=goal(L.phase==='do'?side(L.act):undefined)}});
$$('[data-act]').forEach(b=>{b.onclick=()=>L.go(b.dataset.act)});
// 時間のボタンと、めめを押した時に出る「おねがい」
const times=(v,f)=>{if(v){skies(false);gos(false)}$('#times').hidden=!v;$('#clock').setAttribute('aria-expanded',v);if(f)$(v?'#times button':'#clock').focus({preventScroll:true})};$('#clock').onclick=()=>times($('#times').hidden);
let meT=0;const menu=v=>{$('#me').hidden=!v;clearTimeout(meT);if(v)meT=setTimeout(()=>menu(false),6000)};$('#me').addEventListener('click',()=>menu(true));
$('#cam').onclick=()=>{cam(zm<=.05?'near':'all');marks();off.set(0,0,0);turned=false;go=goal(L.phase==='do'?side(L.act):undefined,true)};
cv.addEventListener('pointerdown',()=>{times(false);skies(false);gos(false)});
// けしき：お庭の季節と、舞うもの
const skies=v=>{if(v){times(false);gos(false)}$('#airs').hidden=!v;$('#sky').setAttribute('aria-expanded',v)},airs=()=>{$$('[data-sea]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sea===season));$$('[data-air]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.air===airNow));$('#sky').hidden=opt.place==='home'&&!host.grow?.air?.length};$('#sky').onclick=()=>skies($('#airs').hidden);
$$('[data-air]').forEach(b=>{b.onclick=()=>{airNow=b.dataset.air;waft();airs();host.blow?.(airNow);wake()}});
$$('[data-sea]').forEach(b=>{b.onclick=()=>{if(b.dataset.sea===season)return;season=b.dataset.sea;const p=M.g.position,q=[p.x,p.z];const at=opt.place;if(at==='home')wipe();else{L.leave();wipe();swap(at,q)}airs()}});
const gos=v=>{if(v){times(false);skies(false)}$('#goto').hidden=!v;$('#out').setAttribute('aria-expanded',v)};$('#out').onclick=()=>gos($('#goto').hidden);
$$('[data-go]').forEach(b=>{b.onclick=()=>{const to=b.dataset.go;gos(false);if(to===opt.place)return;opt.dest=to;const a=to==='loft'&&opt.place==='home'?'steps':'out';if(!ar.has(L.NEED[a])||!L.go(a))travel(to)}});
const au=$('#auto');au.onclick=()=>{opt.auto=!opt.auto;au.setAttribute('aria-pressed',opt.auto)};au.setAttribute('aria-pressed',opt.auto);
// 絵をかく部品が途切れた時（メモリが足りない・ほかのアプリへ行っていた、など）。自分で戻らなければ、お部屋をひらき直す
let lostT=0;const lost=e=>{e.preventDefault();clearTimeout(lostT);const wait=()=>{lostT=setTimeout(()=>{if(dead)return;if(document.hidden)return wait();host.redo?.()},2500)};wait()};cv.addEventListener('webglcontextlost',lost);
cv.addEventListener('webglcontextrestored',()=>{clearTimeout(lostT);S.env();S.k.shadow.map?.dispose();S.k.shadow.map=null;for(const l of[lamp,dawn.light]){l.shadow.map?.dispose();l.shadow.map=null}L.bake();shade(true,true);W=0;wake()});


// ---- 眺める画面：ボタンを全部かくして、カメラがゆっくり動く ----
let hintT=0,gaze=false,rest=0,cut=0,gt=0,bye=0,keepAuto=true;
const back=$('#back');
const CUT=26; // 1つの見え方の長さ（秒）
// 0 めめのそば → 1 お部屋の中ほど → 2 全体、をくり返す
const shot=(dt)=>{gt+=dt;const n=Math.floor(gt/CUT)%3,s=Math.sin(gt*.11),a=S.c.aspect,k=.2126,all=(()=>{const w=(Z.W+Z.D+(rm.rim||0))/9.6;return Math.max(3.75*w/(k*a),(3+(w-1)*3.6)/k)})(),p=eye();
  if(n===0){const b=L.phase==='do'?side(L.act):Math.PI/4;return{t:p,az:b+s*.16,el:.22+Math.sin(gt*.07)*.04,d:Math.max(1.7/(k*a),1.75/k)}}
  if(n===1)return{t:[p[0]*.55,1.0,p[2]*.55],az:Math.PI/4+s*.42,el:.34,d:all*.56};
  return{t:[0,mid(),0],az:Math.PI/4+s*.30,el:.47+Math.sin(gt*.07)*.05,d:all*1.04}};
const direct=(dt,t)=>{if(held||t<rest||calm)return;const g=shot(dt),n=now(),k=1-Math.exp(-dt*1.1);apply({t:n.t.map((v,i)=>mix(v,g.t[i],k)),az:swing(n.az,g.az,k),el:mix(n.el,g.el,k),d:mix(n.d,g.d,k)});c.update()};
const peek=()=>{back.classList.add('on');clearTimeout(bye);bye=setTimeout(()=>back.classList.remove('on'),3500)};
const watch=on=>{gaze=on;grip();body.classList.toggle('gaze',on);go=null;turned=false;rest=0;gt=0;
  if(on){L.look(Math.PI/4);keepAuto=opt.auto;opt.auto=!calm;$('#hint').hidden=false;hintT=setTimeout(()=>{$('#hint').hidden=true},4000);peek();back.focus({preventScroll:true})}
  else{opt.auto=keepAuto;cam('all');marks();back.classList.remove('on');clearTimeout(bye);go=goal();$('#look').focus({preventScroll:true})}wake()};
$('#look').onclick=()=>watch(true);back.onclick=()=>watch(false);
on('keydown',e=>{if(!gaze)return;if(e.key==='Escape'){e.preventDefault();watch(false)}else peek()});
on('mousemove',e=>{if(gaze&&Math.abs(e.movementX)+Math.abs(e.movementY)>3)peek()});

// ---- もようがえ ----
let dye=null,book=null,edit=false,tabNow='lay',sel=null,moved=false,note=0,seen=null;
const st0=$('.st'),pop=$('#pop'),bag=$('#bag'),tip=$('#tip'),fingers=new Set;let grab=null;
const HELP='つかんで動かす。押すと、えらべます。';
// 画面の下に、少しの間だけ出るお知らせ
const tell=(t,keep)=>{tip.textContent=t;tip.classList.add('on');clearTimeout(note);note=setTimeout(()=>tip.classList.remove('on'),keep?9000:4200)};
const JP={sofa:'ソファ',tea:'お茶のテーブル',desk:'配信デスク',nook:'絵本コーナー',flowers:'お花の木箱',trophy:'トロフィー棚',stars:'星のモビール',shelf:'本棚',sun:'窓',sleep:'ベッド',fridge:'冷蔵庫',kitchen:'キッチン',tv:'テレビ',washer:'洗濯機',door:'扉',steps:'階段',scope:'望遠鏡',gaze:'ごろごろマット',horse:'木馬',trunk:'宝箱',train:'汽車'},upOn=()=>!!sub();
// 出した時のお知らせ。階段のように、かわりにしまった家具がある時は、それも伝える
const got=k=>ar.gone?.length?ar.gone.join('と')+'をしまって、'+NAME[k]+'を置きました。「もどす」で戻せます。':NAME[k]+'を出しました';
const draw=()=>{
  $('#life').hidden=!Z.life;$('#call').hidden=!(opt.place==='den'&&sub()?.rename);
  $('#undo').disabled=!ar.canUndo;$('#redo').disabled=!ar.canRedo;
  bag.replaceChildren();const o=ar.out.filter(k=>rm.it[k]||!Z.opt?.includes(k)),l=document.createElement('span');l.textContent=o.length?'しまった家具':'しまった家具はありません';bag.append(l);
  for(const k of o){const b=document.createElement('button');b.textContent=NAME[k]+'を出す';b.dataset.fetch=k;b.onclick=()=>{if(ar.fetch(k)){after();choose(k);see(k);tell(got(k))}else tell('置ける場所がありません。ほかの家具を動かしてみてください。')};bag.append(b)}
  $$('[data-act]').forEach(b=>{const n=L.NEED[b.dataset.act];b.hidden=!L.A[b.dataset.act]||!!n&&!ar.has(n)});
};
// 配置が変わったあと：道と影を作り直して、めめが行けない所があれば知らせる
const after=()=>{L.survey();L.dodge();L.bake();shade(true,true);wake();draw();if(opt.night)rm.night(opt.night);marks()};
const blocked=()=>{const l=L.lost();return l.length?NM+'が行けない所：'+[...new Set(l.map(k=>k==='out'?opt.place==='loft'?'階段':'扉':JP[k]).filter(Boolean))].join('、'):''};
const choose=k=>{sel=k;opt.watch=k?rm.it[k].position:null;pop.hidden=!k;bag.hidden=!!k;if(k){$('#name').textContent=NAME[k];const fx=!!ar.fix?.(k);$('#turn').hidden=!!WALL[k]||fx;$('#stow').hidden=$('#swap').hidden=fx;if(!host.list)$('#swap').hidden=true;$('#dye').hidden=!rm.paint?.has(k);ar.show(k,ar.P[k],true);if(edit&&tabNow==='list'){const c=shelfOf(k);if(!fx)book.cat===c&&c[1]==='-'?book.redraw():book.open(c)}}else ar.show(null);if(edit&&tabNow==='dye')dye.open(k&&rm.paint.has(k)?k:'walls');wake()};
// 壁の家具が見える向きへ、カメラを回す
const see=k=>{if(!WALL[k]||!ar.has(k))return;const a=[0,Math.PI/2,Math.PI,-Math.PI/2][face(ar.P[k][3])],n=now(),d=wrap(a,n.az);if(Math.abs(d)>1.05)go={...n,az:a+Math.sign(d)*.8}};
// 2Dのお部屋にない家具の、一覧の種類（扉と吊るす家具・家電）
const MORE=[['x-hang','扉・階段・吊るす',['door','steps','pendant','chandelier','planter']],['x-home','家電',['fridge','kitchen','tv','washer']]],
  // 2階の一覧。「屋根裏」は2階だけの家具、「いす・机・小物」は1階ではじめから置いてある物
  MUP=[['x-loft','屋根裏',OWNS.filter(k=>k!=='shelf')],['x-etc','いす・机・小物',['desk','chair','stool','stool2','nook','yarn','flowers','chest']],['x-hang','吊るす',['pendant','chandelier','planter']],MORE[1]],MDEN=[['x-hang','扉・吊るす',['door','pendant','chandelier','planter']],MUP[1],['x-loft','2階の家具',GOODS],MORE[1]],more=()=>upOn()?opt.place==='den'?MDEN:MUP:MORE,shelfOf=k=>more().find(m=>m[0]!=='x-etc'&&m[2].includes(k))?.[0]||SLOT[k]||k;
const bring=k=>{if(ar.has(k))return true;if(!ar.fetch(k)){tell('置ける場所がありません。ほかの家具を動かしてみてください。');return false}after();return true};
// テーマの家具のうち、まだ置いていない物。大きい物から順に置く（いろどりの小物は、あと）
const missing=()=>['rug','sofa','shelf','table','stool','lamp','plant','nook','trophy','frame','mobile'].filter(k=>ar.K.includes(k)&&!ar.has(k));
const fillAll=()=>{const n=missing().length,no=ar.fill(missing(),()=>{L.survey();return L.lost().length});after();book?.redraw();tell(no.length===n?'置ける場所がありません。ほかの家具を動かしてみてください。':`家具を${n-no.length}こ置きました。`+(no.length?`「${no.join('」「')}」は、場所がなくて置けませんでした。`:'')+'「レイアウト」の「もどす」で戻せます。',true)};
// 一覧でえらんだ家具を、お部屋に置く
const choice=async(slot,id)=>{const d=await host.list.put(slot,id);if(dead)return;remake(d);const k=slot==='out'?'window':slot==='cushion'?'nook':slot==='snack'?'table':slot;if(ar.K.includes(k)){if(!ar.has(k)&&ar.fetch(k))after();if(ar.has(k)){choose(k);see(k)}}else choose(null);book.redraw();if(!ar.saved)tell('この端末には保存できませんでした。')};
// 下の箱の中身：レイアウト・家具の一覧・色と素材
const tab=t=>{tabNow=t;if(t!=='lay')tip.classList.remove('on');root.dataset.tab=edit?t:'';$$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===t));if(edit&&t==='list')book.open(sel?shelfOf(sel):undefined);else book?.close();if(edit&&t==='dye')dye.open(sel&&rm.paint.has(sel)?sel:'walls');else dye?.close();wake()};
// ---- お部屋の名前（サブルーム）。下のキーボードにかくれないように、画面の上に出す ----
const naming=v=>{const f=$('#nm'),i=$('#nmi'),was=!f.hidden;f.hidden=!v;if(v){i.value=called('den');i.placeholder='例：'+NM+'の水族館';i.focus();i.select()}else if(was&&edit)$('#call').focus({preventScroll:true})};
$('#call').onclick=()=>naming(true);$('#nmx').onclick=()=>naming(false);$('#nm').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();naming(false)}});
$('#nm').onsubmit=e=>{e.preventDefault();const ok=sub()?.rename($('#nmi').value);naming(false);$('#title').textContent=named(opt.place);head();signs();say.textContent=NM+'：'+L.A.rest.say();tell(ok===false?'この端末には、保存できませんでした。':called('den')?'「'+called('den')+'」にしました':'はじめの名前にもどしました')};
const mode=(on,t='lay')=>{naming(false);
  if(on&&opt.place!=='home'&&!upOn())swap('home');
  edit=on;grip();menu(false);times(false);body.classList.toggle('edit',on);grab=null;if(on){$('#msg').hidden=true;opt.hold=opt.auto;opt.auto=false;L.go('rest');cam('all');marks();turned=false;go=goal(undefined,true);tab(t);if(t==='lay')tell(HELP);say.textContent=NM+'：模様がえを見ています'}
  else{const t=seen;tab('lay');choose(null);opt.auto=opt.hold;tip.classList.remove('on');after();const a=t&&ar.has(t)&&L.OWN[t];
    if(!(a&&L.go(a)))say.textContent=NM+'：'+L.A.rest.say();const m=blocked();if(m)tell(m)}
  seen=null;draw();wake();(on?$(`[data-tab=${t}]`):$('#edit')).focus({preventScroll:true})};
$$('[data-tab]').forEach(b=>{b.onclick=()=>tab(b.dataset.tab)});
// 家具・壁・床を、ひらいたまま入れかえる
// 2階とサブルームの、家具の入れかえ。壁紙と床がかわる時は、その場所を作り直す
const redo2=deco=>{if(!edit)L.go('rest');const ch=rm.swap(deco);if(!ch){const p=M.g.position,a=[p.x,p.z],k=opt.place,q=made.get(k);L.leave();q.rm.paint?.end();scrap(q.rm.g);made.delete(k);({rm,ar,L}=visit(k));rm.g.visible=true;lamp=rm.lamp;lamp.shadow.autoUpdate=false;ar.renew(ar.K.filter(k=>ar.has(k)));L.enter(...a);L.go('rest');light();after();return}if(!ch.length)return;ar.renew(ch);after();if(sel)ar.show(sel,ar.P[sel],true)};
const remake=(deco,look)=>{if(upOn()&&look===undefined)return redo2(deco);if(opt.place!=='home')swap('home');wipe();if(!edit)L.go('rest');dawn.out();const ch=rm.swap(deco,look);dawn.into();if(!ch.length){dawn.on(!!opt.morn);return}lamp=rm.it.lamp.userData.light;lamp.shadow.autoUpdate=false;L.grip();ar.renew(ch);rm.night(opt.morn?-1:opt.night);dawn.on(!!opt.morn);after();if(sel)ar.show(sel,ar.P[sel],true)};
const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2]};
// 家具の上から始めた指は家具を動かす。何もない所なら、お部屋を回す。2本指は大きさ
st0.addEventListener('pointerdown',e=>{if(!edit||e.target!==cv||e.button)return;fingers.add(e.pointerId);if(fingers.size>1){if(!ar.drag)grab=null;return}
  const h=ar.pick(...xy(e),S.c);grab=h?{h,x:e.clientX,y:e.clientY,id:e.pointerId}:{x:e.clientX,y:e.clientY,id:e.pointerId};if(h&&!ar.fix?.(h.k))c.enableRotate=false},true);
on('pointermove',e=>{if(!grab||e.pointerId!==grab.id)return;const d=Math.hypot(e.clientX-grab.x,e.clientY-grab.y);
  if(grab.h&&!ar.drag&&d>7&&!ar.fix?.(grab.h.k)){c.enabled=false;go=null;ar.grab(grab.h);sel=grab.h.k;opt.watch=rm.it[sel].position}
  if(ar.drag){ar.move(...xy(e),S.c);moved=true;wake();cv.style.cursor='grabbing'}else if(d>7)grab.far=true});
const up=(e,cancel)=>{fingers.delete(e.pointerId);if(!edit){if(!fingers.size){c.enabled=true;c.enableRotate=!pinned}return}
  if(ar.drag&&grab&&e.pointerId===grab.id){const r=ar.drop(cancel);seen=r.moved?r.k:seen;after();choose(r.k);const m=blocked();
    if(cancel)tell('もとの場所にもどしました');else if(r.full)tell('そこには置けないので、もとの場所にもどしました。');else if(m)tell(m);else if(r.slid)tell('ほかの家具と重ならない所に置きました。');if(!ar.saved)tell('この端末には保存できませんでした。');grab=null}
  else if(grab&&e.pointerId===grab.id){if(!grab.far&&!cancel)choose(grab.h?grab.h.k===sel?null:grab.h.k:null);grab=null}
  if(!fingers.size){c.enabled=true;c.enableRotate=!pinned;cv.style.cursor=''}};
on('pointerup',e=>up(e,false));on('pointercancel',e=>up(e,true));
$('#edit').onclick=()=>mode(true);$('#swap').onclick=()=>tab('list');$('#dye').onclick=()=>tab('dye');$('#done').onclick=()=>mode(false);
const turnIt=()=>{if(!sel||WALL[sel]||ar.fix?.(sel))return;if(ar.spin(sel)){seen=sel;after();const m=blocked();if(m)tell(m)}else tell('ここだと回せません。広い所へ動かしてください。')};
const stowIt=()=>{if(!sel||ar.fix?.(sel))return;const k=sel;ar.stow(k);choose(null);after();tell(NAME[k]+'をしまいました')};
$('#turn').onclick=turnIt;$('#stow').onclick=stowIt;
const hist=f=>{if(!f())return;const k=sel;choose(null);after();if(k&&ar.has(k))choose(k)};
$('#undo').onclick=()=>hist(ar.undo);$('#redo').onclick=()=>hist(ar.redo);$('#reset').onclick=()=>{hist(ar.reset);tell('はじめの配置にしました。「もどす」で戻せます。')};$('#life').onclick=()=>{hist(ar.life);tell('家電を置いて、本棚などをしまいました。')};
// パソコンのキー
on('keydown',e=>{if(!edit)return;const k=e.key,z=(e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z';
  if(z){e.preventDefault();return hist(e.shiftKey?ar.redo:ar.undo)}if(k==='Escape'){if(host.quiet?.())return;e.preventDefault();return sel?choose(null):mode(false)}if(!sel||ar.fix?.(sel)||e.target.closest?.('button'))return;
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[k];if(d){e.preventDefault();if(!WALL[sel])for(let q=((Math.round((now().az-Math.PI/4)/(Math.PI/2))%4)+4)%4;q--;)[d[0],d[1]]=[-d[1],d[0]];if(ar.nudge(sel,...d)){seen=sel;after()}}else if(k==='r')turnIt();else if(k==='Delete')stowIt()});
draw();
// ---- 色と素材（host.fin をわたされた時だけ） ----
// いまいる場所の色をかえる
dye=rm.paint&&panel(root,new Proxy({},{get:(_,k)=>rm.paint[k]}),{name:k=>k==='walls'?called(opt.place)||GO.find(g=>g[0]===opt.place)[1]:NAME[k],looks:()=>opt.place==='home',save:()=>(sub()||host).paint(rm.paint.fin),redo:v=>{remake(rm.deco,v);host.paint(rm.paint.fin)},done(){rm.night(opt.morn?-1:opt.night);shade(true,true);wake()},quick:wake,aim(r){if(r==='ceil'){cam('all');marks();go={t:[0,1.35,0],az:now().az,el:.05,d:far()}}else if(now().el<.1)go=goal(undefined,true)}});
if(!dye)$('[data-tab=dye]').hidden=true;
// ---- 家具の一覧（host.list をわたされた時だけ） ----
if(host.list){book=catalog(root,S,cv,{list:host.list,calm,rest:()=>missing().length,all:fillAll,get more(){return more()},tag:()=>upOn()?opt.place:'',cats:L=>opt.place==='loft'?L.filter(c=>!['window','out','mobile'].includes(c[0])):L,own:(k,any)=>upOn()?rm.own(k,any):null,name:k=>NAME[k],has:k=>ar.has(k),tip:k=>k==="set"&&upOn()?missing().length?'テーマをえらぶと、壁と床、いま置いてある家具がかわります。':'壁と床、いま置いてある家具が、このテーマにかわります。':'',here:k=>{const q={out:'window',cushion:'nook',snack:'table'}[k]||k;return!upOn()||!ar.K.includes(q)||ar.has(q)},sel:()=>sel,deco:()=>rm.deco,
  put(k){const was=ar.has(k);if(bring(k)){choose(k);see(k);if(!was&&ar.gone?.length)tell(got(k))}book.redraw();if(!ar.saved)tell('この端末には保存できませんでした。')},fin:()=>rm.paint?.fin,look:k=>{const n=k==='out'?'window':k;if(WALL[n])see(n)},
  pick:choice})}
else{$('#pick').hidden=$('#swap').hidden=$('[data-tab=list]').hidden=true}

// ---- 写真：いま見えているまま撮る。絵をかく所を写真の形にしておくので、ずれない ----
const LO=new Vector3(-4,0,-3.4),HI=new Vector3(4,3,3.4),ph={shape:'sq',pose:'',bg:'room',name:false};let wasAuto=true,shooting=false;
const words=()=>{const d=new Date;return[named(opt.place),[d.getFullYear(),d.getMonth()+1,d.getDate()].join('.')]};
const paper=()=>{const[b,ink]=backs(ph.bg,st.time,opt.place);cv.style.background=b?`linear-gradient(${b[0]} 50%,${b[1]})`:'repeating-conic-gradient(#fff 0 25%,#dcd6cf 0 50%) 0 0/20px 20px';
  const e=$('#cap'),h=Math.min(cv.clientWidth,cv.clientHeight),r=cv.parentNode;e.hidden=!ph.name;if(ph.name){const w=words();e.children[0].textContent=w[0];e.children[1].textContent=w[1];e.style.cssText=`left:${cv.offsetLeft+h*.045}px;bottom:${r.clientHeight-cv.offsetTop-cv.clientHeight+h*.04}px;font-size:${h*.045}px;color:${ink[0]};text-shadow:0 0 .35em ${ink[1]},0 0 .12em ${ink[1]}`}};
const pmarks=()=>{$$('[data-p]').forEach(b=>b.setAttribute('aria-pressed',ph[b.dataset.p]===b.dataset.v));$('#name1').setAttribute('aria-pressed',ph.name)};
const setPose=v=>{ph.pose=opt.pose=v;opt.auto=wasAuto&&!v;if(v&&v!=='look'&&L.act!=='rest'&&!(L.act==='sofa'&&L.phase==='do'))L.go('rest');pmarks();wake()};
const camera=on=>{if(edit)return;photo=on;if(!on){body.classList.remove('hatm');opt.freeze=false}off.set(0,0,0);body.classList.toggle('photo',on);c.enablePan=on;c.minDistance=on?2.6:2.4;turned=false;go=null;cam('all');grip();
  if(on){wasAuto=opt.auto;Object.assign(ph,{pose:'',bg:'room',name:false});cv.style.setProperty('--ra',SHAPE[ph.shape][0]/SHAPE[ph.shape][1]);$('#pt').textContent=matchMedia('(pointer:coarse)').matches?'指1本で回す、2本で大きさと位置':'ドラッグで回す、ホイールで大きさ、右ボタンで位置';pmarks()}
  else{opt.pose='';opt.auto=wasAuto;opt.eye=null;cv.style.background='';$('#cap').hidden=true}
  marks();W=0;wake();(on?$('#shot'):$('#photo')).focus({preventScroll:true})};
$$('[data-p]').forEach(b=>{b.onclick=()=>{const k=b.dataset.p,v=b.dataset.v;if(k==='pose')return setPose(v);ph[k]=v;if(k==='shape')cv.style.setProperty('--ra',SHAPE[v][0]/SHAPE[v][1]);else paper();pmarks();wake()}});
$('#name1').onclick=()=>{ph.name=!ph.name;pmarks();paper()};
let hatSet=false;const hatShow=()=>{$('#hatb').hidden=!hatFix()},hatMarks=v=>$$('[data-hat]').forEach(e=>{const i=+e.dataset.hat;e.value=v[i];e.nextElementSibling.textContent=i===2?v[i]+'%':(v[i]>0?'+':'')+v[i]}),hatPut=v=>{host.hat.set(v);hatMarks(v);hatFix();shade(true,true);wake()};
$('#hatb').onclick=()=>{camera(true);if(!photo)return;body.classList.add('hatm');hatMarks(host.hat.get());$('[data-k="cam"][data-v="near"]').click();opt.auto=false;opt.freeze=true;hatSet=false;if(L.act!=='rest')L.go('rest');$('#hatx').focus({preventScroll:true})};$('#hatx').onclick=()=>camera(false);
$$('[data-hat]').forEach(e=>{e.oninput=()=>{const v=[...host.hat.get()];v[+e.dataset.hat]=+e.value;hatPut(v)};e.onchange=()=>host.hat.keep()});
$('#hat0').onclick=()=>{hatPut([0,0,100]);host.hat.keep()};hatShow();
$('#photo').onclick=()=>camera(true);$('#px').onclick=()=>camera(false);
$('#shot').onclick=async()=>{if(shooting||!fr||S.r.getContext().isContextLost())return;shooting=true;
  try{const[w,h]=SHAPE[ph.shape];L.wink();const pic=develop(S,w,h,...backs(ph.bg,st.time,opt.place),ph.name?words():null);
    S.r.setPixelRatio(Math.min(devicePixelRatio||1,2));S.r.setSize(W,H,false);S.c.aspect=W/H;S.c.updateProjectionMatrix();S.r.render(S.s,S.c);
    if(!calm){$('#flash').animate([{opacity:.9},{opacity:0}],300);await new Promise(r=>setTimeout(r,260))}
    if(!dead)await host.photo?.(pic)}catch(e){console.warn(e);$('#pt').textContent='うまく撮れませんでした。もう一度ためしてください。'}finally{shooting=false}};
on('keydown',e=>{if(e.key!=='Escape'||e.defaultPrevented||host.quiet?.())return;if(photo){e.preventDefault();return camera(false)}if(!small&&!edit&&!gaze)host.close()},true); // 投稿の画面が閉じるより先に見る（いっしょに閉じてしまわないように）
$('#home').onclick=()=>host.close();
say.textContent=NM+'：'+L.A.rest.say();marks();$$('[data-go]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go==='home'));airs();light();if(kept.length)tell('新しい家具「'+kept.join('・')+'」がふえました。置く所が足りないので「しまった家具」に入れてあります。「レイアウト」から出せます。',true);else if(host.hint)tell(host.hint,true);if(ar.news.length)tell('新しい家具が使えるようになりました：'+ar.news.map(k=>NAME[k]).join('・')+'。「家具の一覧」の「'+MORE.filter(m=>m[2].some(k=>ar.news.includes(k))).map(m=>m[1]).join('」「')+'」から置けます。',true);
requestAnimationFrame(tick);
// 閉じる時は、絵をかく道具をぜんぶ返す（ほかの配信アプリのじゃまをしないように）
const close=()=>{if(dead)return;dead=true;home.rm.paint?.end();made.forEach(q=>q.rm.paint?.end());stop.abort();clearTimeout(lostT);mist?.end();book?.end();clearTimeout(meT);clearTimeout(note);clearTimeout(bye);clearTimeout(hintT);c.dispose();cv.removeEventListener('webglcontextlost',lost);S.s.traverse(o=>{o.geometry?.dispose();o.shadow?.dispose?.()});S.s.environment?.dispose();S.r.dispose();S.r.forceContextLoss();root.replaceChildren();root.className='';delete root.dataset.ready};
// 小さく（ホームの中）と、画面いっぱいの切りかえ。同じお部屋を使いつづける
const mini=on=>{small=on;if(edit)mode(false);if(gaze)watch(false);if(photo)camera(false);menu(false);times(false);skies(false);tip.classList.remove('on');body.classList.toggle('r3s',on);cam('all');grip();marks();turned=false;W=0;wake()};
mini(small);
$('#pick').onclick=()=>mode(true,'list');
return{ok:true,mini,close,list(){if(!small&&book&&!edit)mode(true,'list')},set(k){if(!book||small)return;if(!edit||tabNow!=='list')edit?tab('list'):mode(true,'list');choose(null);book.open('set');return choice('set',k)},redeco(d){if(!upOn())remake(d);book?.redraw()},get tab(){return edit?tabNow:''},get pan(){return pan},shut,talk(s){L.talk(s);wake()},dress(l){WR.dress(l);hatShow();wake();shade(true,true)},get wear(){return WR.on},near(on=zm<=.5){cam(on?'near':'all');turned=false;off.set(0,0,0);go=goal(L.phase==='do'?side(L.act):undefined);marks();wake();return on},get zoom(){return zm},get book(){return book},get L(){return L},get ar(){return ar},get rm(){return rm},get place(){return opt.place},travel,cam:now,at(k){const v=L.bx[k].getCenter(new Vector3).project(S.c),r=cv.getBoundingClientRect();return[r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},me(){const v=new Vector3(...eye());v.project(S.c);const r=cv.getBoundingClientRect();return[r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},get edit(){return edit},get gaze(){return gaze},get photo(){return photo}}
}
