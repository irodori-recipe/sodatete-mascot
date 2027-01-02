// 家具の一覧。1つずつ3Dで描いた絵をならべ、いま置いている物はゆっくり回す。お部屋の絵をかく道具をそのまま使うので、重い道具は増えない
import {Group,PerspectiveCamera,Box3,Vector3} from 'three';
import {piece,scrap} from './room.js';
const N=208,{sin,cos,hypot,max,min,PI}=Math;
// S＝撮影台、cv＝お部屋の絵、o＝{list:アプリの家具の一覧, fin():色と素材, pick(場所,家具), calm}
export function catalog(root,S,cv,o){
  const A=o.list,box=root.querySelector('#r3-cat'),H=new Group,cam=new PerspectiveCamera(24,1,.1,80),pics=new Map;H.position.y=300;H.visible=false;S.s.add(H);
  let on=false,cat='sofa',Q=[],now=null,job=null,ang=0,gen=0,t0=0;
  const el=(n,p={},...c)=>{const e=document.createElement(n);for(const a in p)a in e?e[a]=p[a]:e.setAttribute(a,p[a]);e.append(...c);return e};
  // 形に合わせて、回してもはみ出さない所にカメラを置く
  const more=k=>o.more?.find(m=>m[0]===k),decoOf=(s,i)=>o.more?.some(m=>m[2].includes(s))?o.deco()||{}:A.deco(s,i);
  const load=q=>{const p=piece(q.slot,decoOf(q.slot,q.id),o.fin()?.look,o.fin(),!q.id?o.own?.(q.slot,1):more(cat)?o.own?.(q.slot):null),b=new Box3,m=new Box3;p.g.updateMatrixWorld(true);p.g.traverse(e=>{if(!e.isMesh||e.material.transparent||!e.visible||e.parent.visible===false)return;e.geometry.boundingBox??e.geometry.computeBoundingBox();b.union(m.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld))});
    const c=b.getCenter(new Vector3),s=b.getSize(new Vector3);p.g.position.sub(c);p.r=p.turn?hypot(s.x,s.z)/2:max(s.x,s.z)*.62;const el=q.slot==='rug'?.8:.32;p.d=max(s.y/2*cos(el)+p.r*sin(el),p.r)/.2126*1.07+p.r*.5;p.el=el;p.t=performance.now();return p};
  // 絵や布の画像が、読みこみ終わっているか
  const ready=p=>{if(performance.now()-p.t>4000)return true;let ok=true;p.g.traverse(e=>{const m=e.material;if(m?.map&&!m.map.image)ok=false});return ok};
  const snap=(p,c,a)=>{H.add(p.g);H.visible=true;H.rotation.y=p.turn?a:sin(a)*.34;const az=p.turn?.5:PI/4;cam.position.set(sin(az)*cos(p.el)*p.d,300+sin(p.el)*p.d,cos(az)*cos(p.el)*p.d);cam.lookAt(0,300,0);
    const r=S.r,k=r.getPixelRatio(),n=min(N,cv.width,cv.height),x=c.getContext('2d');r.setScissorTest(true);r.setViewport(0,0,n/k,n/k);r.setScissor(0,0,n/k,n/k);S.noon(()=>r.render(S.s,cam));r.setScissorTest(false);r.setViewport(0,0,cv.width/k,cv.height/k);
    x.clearRect(0,0,N,N);x.drawImage(cv,0,cv.height-n,n,n,0,0,N,N);H.visible=false;p.g.removeFromParent()};
  const drop=()=>{if(now){scrap(now.p.g);now=null}if(job?.p)scrap(job.p.g);job=null},key=(s,i)=>(o.tag?.()||'')+s+'|'+i+'|'+JSON.stringify(decoOf(s,i));
  async function draw(focus){const g=++gen,X=more(cat),L=X?X[2].map(k=>({id:k,name:o.name(k),own:true,on:o.has(k),spin:k===o.sel()})):A.items(cat).map(i=>{const on=i.on&&o.here?.(cat)!==false;return{...i,on,spin:on}}),old=document.activeElement?.dataset?.id,keep=box.querySelector('.rtiles'),left=keep?.scrollLeft||0,top=keep?.scrollTop||0,chips=box.querySelector('.rcats')?.scrollLeft||0;drop();Q=[];
    const note=L.find(i=>i.on)?.note;
    // 買った家具を読みこむ入口は、持っている物のすぐうしろに入れる
    const plus=T=>{if(cat==='set'&&A.zip){const n=L.findIndex(i=>!i.own);T.splice(n<0?T.length:n,0,el('button',{className:'rtile radd',onclick:A.zip[1]},el('b',{},'＋'),el('span',{},A.zip[0])))}return T};
    box.replaceChildren(el('div',{className:'rcats',role:'group','aria-label':'家具の種類'},...[...(o.cats?.(A.cats)||A.cats),...(o.more||[])].map(([k,n])=>{const b=el('button',{onclick:()=>{cat=k;o.look?.(k);draw(true)}},n);b.dataset.id='k-'+k;b.setAttribute('aria-pressed',k===cat);return b})),
      el('div',{className:'rtiles',role:'group','aria-label':'家具'},...plus(L.map(i=>{const c=el('canvas',{width:N,height:N}),b=el('button',{className:'rtile'+(i.own?'':' lock'),onclick:()=>X?o.put(i.id):i.own?o.pick(cat,i.id):A.get(i.pack)},c,el('span',{},i.name),...(i.own?[]:[el('small',{},i.hint||'ガチャでもらえる')]));b.dataset.id='i-'+i.id;if(i.own)b.setAttribute('aria-pressed',!!i.on);const slot=X?i.id:cat,q={slot,id:i.id,c,on:i.spin,k:key(slot,i.id)};const had=pics.get(q.k);if(had){c.getContext('2d').drawImage(had,0,0);c.dataset.ok=1}if(!had||i.spin)Q.push(q);return b}))),
      ...(cat==='set'&&o.rest?.()?[el('button',{className:'rall',onclick:()=>o.all()},`まだ置いていない家具 ${o.rest()}こを、ぜんぶ置く`)]:[]),
      el('p',{className:'rnote'},note?'いっしょに変わる家具：'+note:X?'押すと、お部屋に出します。しまう時は「レイアウト」から。':o.tip?.(cat)||A.tip||''));
    Q.sort((a,b)=>!!b.on-!!a.on);
    const T=box.querySelector('.rtiles'),C=box.querySelector('.rcats');if(focus){const b=T.querySelector('[aria-pressed=true]');if(b){T.scrollLeft=b.offsetLeft-T.offsetLeft-60;T.scrollTop=b.offsetTop-T.offsetTop-40}const k=C.querySelector('[aria-pressed=true]');C.scrollLeft=k?k.offsetLeft-C.offsetLeft-90:0}else{T.scrollLeft=left;T.scrollTop=top;C.scrollLeft=chips}
    if(old)box.querySelector(`[data-id="${CSS.escape(old)}"]`)?.focus({preventScroll:true});
    const wait=Q;Q=[];for(const q of wait){await A.load(decoOf(q.slot,q.id));if(g!==gen||!on)return;Q.push(q)}}
  return{get on(){return on},get cat(){return cat},get idle(){return on&&!Q.length&&!job&&!box.querySelector('.rtile canvas:not([data-ok])')},get busy(){return on&&(Q.length>0||!!job||!!now)},
    open(k){if(on&&(!k||k===cat))return;on=true;if(k)cat=k;draw(true)},close(){if(!on)return;on=false;gen++;Q=[];drop();box.replaceChildren()},redraw(){if(on)draw()},
    // 1コマごとに1つだけ描く（画面が止まらないように）
    step(dt){if(!on)return;if(job){if(ready(job.p)){const q=job;snap(q.p,q.c,q.p.turn?.1:0);const s=document.createElement('canvas');s.width=s.height=N;s.getContext('2d').drawImage(q.c,0,0);pics.set(q.k,s);q.c.dataset.ok=1;if(q.on){ang=q.p.turn?.1:0;now=q}else scrap(q.p.g);job=null}}
      else if(Q.length){job=Q.shift();job.p=load(job);return}
      if(now&&!o.calm){ang+=dt*(now.p.turn?.75:.6);if((t0+=dt)>.03){t0=0;snap(now.p,now.c,ang)}}},
    end(){drop();pics.clear()}}}
