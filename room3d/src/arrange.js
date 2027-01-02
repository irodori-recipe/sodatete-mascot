// もようがえ：家具をつかんで動かす・回す・しまう・もどす・覚えておく
import {Raycaster,Vector2,Vector3,Matrix4,Ray,Plane,Box3,Mesh,PlaneGeometry,MeshBasicMaterial,CanvasTexture,DoubleSide} from 'three';
import {plan,NAME,WALL,FLAT,LOW,ON,OPT,CEIL,HIGH,side} from './plan.js';
const {abs,hypot,PI,round,max,min}=Math,AWAY=-500; // しまった家具は、うんと下へ（灯りの数が変わると描き直しで止まるので、消さない）
const TURN=PI/4;
// ベッドが入る前の、はじめの置き場所。ここから動かしていない家具は、今のはじめの場所へうつす
const WAS={sofa:[-.50,0,-2.10,0],shelf:[-3.37,0,-.35,PI/2],window:[-.50,1.25,-2.7,0],frame:[-3.6,1.75,1.05,PI/2],lamp:[1.10,0,-2.25,0],plant:[-2.88,0,-2.10,.4],mobile:[-2.35,2.62,-2.7,0]};
// box = {load(), save(記録)→保存できたか}
export function arrange(rm,size,box){
  // size.fix＝動かせない物（2階の階段）、size.all＝置ける物の名前ぜんぶ（2階は、えらんだ時にはじめて作る）、size.opt＝はじめはしまってある物
  const it=rm.it,FIX=size.fix||[],K=(size.all||Object.keys(it)).filter(k=>!ON[k]&&!FIX.includes(k)),LATER=k=>size.opt?size.opt.includes(k):OPT[k],need=k=>{if(it[k]||!rm.make)return;rm.make(k);pl=plan(it,size)},first=Object.fromEntries(K.map(k=>[k,[...size.place[k]]]));let pl=plan(it,size),cut=()=>false; // cut(i)＝その面の壁を、いましまっているか
  let P=structuredClone(first),last=structuredClone(first),out=new Set,back=[],fwd=[];const later=()=>new Set(K.filter(k=>LATER(k)));out=later();
  const copy=()=>JSON.stringify({p:P,last,out:[...out]});
  const here=()=>Object.fromEntries([...FIX.map(k=>[k,size.place[k]]),...K.filter(k=>!out.has(k)).map(k=>[k,P[k]])]);
  // ラグの上に置いたら、ラグの厚みだけ上げる
  const lift=(k,p)=>CEIL[k]?pl.high(p[2]):WALL[k]||k==='rug'||out.has('rug')?p[1]:pl.over('rug',P.rug,p[0],p[2])||k==='nook'&&pl.cross(pl.spin(pl.flat.nook,p),pl.spin(pl.flat.rug,P.rug))?.027:0;
  const set=(k,p,up=0)=>{const g=it[k];if(!g)return;g.position.set(p[0],p[1]+up,p[2]);g.rotation.y=p[3];if(k==='table'){const s=it.snack;s.position.set(p[0],p[1]+up+.61,p[2]);s.rotation.y=p[3]+.5}};
  const apply=()=>{for(const k of K)if(!out.has(k))need(k);for(const k of K){if(out.has(k))set(k,[0,AWAY,0,0]);else{if(!WALL[k])P[k][1]=lift(k,P[k]);set(k,P[k])}}};
  let fresh=[];const load=s=>{const d=JSON.parse(s),good=a=>Array.isArray(a)&&a.length===4&&a.every(v=>Number.isFinite(v)&&abs(v)<20);out=new Set((d.out??[]).filter(k=>K.includes(k)));fresh=[];for(const k of K){if(!out.has(k)&&good(d.p?.[k]))need(k);if(!good(d.p?.[k])&&!out.has(k)&&(LATER(k)||!WALL[k]&&!FLAT[k]))fresh.push(k);{const q=good(d.p?.[k])?d.p[k]:[...first[k]];P[k]=pl.box[k]?pl.keep(k,q):q}last[k]=good(d.last?.[k])?d.last[k]:[...P[k]]}
    for(const k of fresh)out.add(k);apply()};let news=[];
  // あとから増えた家具：ほかの家具の前をふさがない所をさがして、壁ぎわから順に置く。なければ「しまった家具」に入れておく。lost()＝めめが行けない所の数
  const settle=lost=>{const some=fresh.length>0;news=fresh.filter(k=>OPT[k]);fresh=fresh.filter(k=>!OPT[k]);const add=[...fresh];if(fresh.includes('bed')){const n=lost(),b=copy(),c=check().length;const U=Object.keys(WAS).filter(k=>!out.has(k)&&WAS[k].every((v,i)=>abs(v-P[k][i])<.03));let fit=true;U.forEach(k=>out.add(k));for(const k of['bed',...U]){const q=pl.near(k,first[k],ok(k),.6);if(!q){fit=false;break}P[k]=last[k]=q;out.delete(k)}apply();if(fit&&check().length<=c&&lost()<=n)fresh=fresh.filter(k=>k!=='bed');else{const f=fresh;load(b);fresh=f}}
    for(const k of fresh){const n=lost(),W=size.W/2,D=size.D/2,b=pl.box[k],L=[first[k]];
      for(let x=-W+.7;x<W;x+=.5)L.push([x,0,-D-b.min.z+.03,0]);for(let z=-D+.7;z<D;z+=.5)L.push([-W-b.min.z+.03,0,z,PI/2]);
      for(const p of L){const q=pl.near(k,p,ok(k),.25);if(!q)continue;out.delete(k);P[k]=last[k]=q;apply();if(lost()<=n)break;out.add(k);apply()}}
    fresh=[];lost();if(some)save();return add.filter(k=>out.has(k)).map(k=>NAME[k])}; // 置けなかった家具の名前
  let saved=true;const save=()=>{saved=box.save(JSON.parse(copy()))!==false};
  const ok=(k,m)=>p=>{const H=here();if(pl.hit(k,p,H,m?{chair:1}:{}))return false;if(!m)return true;const c=seat(p,m);return pl.inside('chair',c)&&!pl.hit('chair',c,{...H,desk:p})};
  try{const s=box.load();if(s)load(JSON.stringify(s))}catch{P=structuredClone(first);out=later()}
  apply();
  const did=b=>{if(b===copy())return false;back.push(b);if(back.length>60)back.shift();fwd=[];save();return true};
  const step=(a,b)=>{if(!a.length)return false;b.push(copy());load(a.pop());save();return true};
  // いすが机に入っている時は、机といっしょに動く
  const mate=k=>{if(k!=='desk'||out.has('chair'))return null;const g=it.desk.position,c=it.chair.position,r=P.desk[3],dx=c.x-g.x,dz=c.z-g.z,u=dx*Math.cos(r)-dz*Math.sin(r),v=dx*Math.sin(r)+dz*Math.cos(r);return abs(u)<.45&&v>.40&&v<.95?{u,v,r:P.chair[3]-r}:null};
  const seat=(p,m)=>[p[0]+m.u*Math.cos(p[3])+m.v*Math.sin(p[3]),0,p[2]-m.u*Math.sin(p[3])+m.v*Math.cos(p[3]),p[3]+m.r];
  const place=(k,p,m)=>{const q=pl.near(k,p,ok(k,m));if(!q)return false;P[k]=q;if(m)P.chair=seat(q,m);return true};
  // ---- えらんだ家具の足もとの色 ----
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='rgba(255,255,255,.42)';x.beginPath();x.roundRect(5,5,118,118,18);x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.stroke();
  const mark=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:new CanvasTexture(c),transparent:true,depthWrite:false,toneMapped:false,opacity:.9,side:DoubleSide}));mark.visible=false;mark.renderOrder=4;rm.g.add(mark);
  // 天井の家具は、まっすぐ下の床にも印を出す（上から見ても、どこの真上か分かるように）
  const drip=mark.clone();drip.material=mark.material.clone();drip.material.opacity=.42;drip.material.depthTest=false;rm.g.add(drip);
  const show=(k,p,good)=>{mark.visible=!!k;drip.visible=!!CEIL[k];if(!k)return;const q=pl.box[k],w=q.max.x-q.min.x+.14,d=WALL[k]?q.max.y-q.min.y+.14:q.max.z-q.min.z+.14,cx=(q.min.x+q.max.x)/2,cz=(q.min.z+q.max.z)/2,cy=(q.min.y+q.max.y)/2;mark.scale.set(w,d,1);mark.material.color.set(good?0x6fae45:0xe0533d);const C=Math.cos(p[3]),S=Math.sin(p[3]);
    if(WALL[k]){mark.rotation.set(0,p[3],0);mark.position.set(p[0]+cx*C+.012*S,p[1]+cy,p[2]-cx*S+.012*C)}else{mark.rotation.set(-PI/2,0,p[3]);mark.position.set(p[0]+cx*C+cz*S,CEIL[k]?pl.high(p[2])-.015:FLAT[k]?.04:.034,p[2]-cx*S+cz*C);if(CEIL[k]){drip.scale.copy(mark.scale);drip.rotation.copy(mark.rotation);drip.position.copy(mark.position).setY(.045);drip.material.color.copy(mark.material.color)}}};
  // ---- どの家具を押したか ----
  const ray=new Raycaster,m4=new Matrix4,r2=new Ray,bb=new Box3,v=new Vector3;
  const aim=(mx,my,cam)=>{ray.setFromCamera(new Vector2(mx,my),cam);return ray};
  const pick=(mx,my,cam)=>{aim(mx,my,cam);const list=[...K.filter(k=>!out.has(k)),...FIX],look=ks=>{let b=1e9,w=null,pt=null;for(const k of ks){const h=ray.intersectObjects(k==='table'?[it.table,it.snack]:[it[k]],true).find(h=>!h.object.material.transparent);if(h&&h.distance<b){b=h.distance;w=k;pt=h.point.clone()}}return w&&{k:w,at:pt,d:b}};
    const a=look(list.filter(k=>!FLAT[k]));if(a&&!LOW[a.k])return a;
    // 細い物・小さい物は、まわりを少し広めに
    let b=a,q=a?.d??1e9;if(!a||LOW[a.k])for(const k of list){if(LOW[k]||WALL[k]&&cut(side(P[k][3]))||FIX.includes(k))continue;m4.copy(it[k].matrixWorld).invert();r2.copy(ray.ray).applyMatrix4(m4);if(r2.intersectBox(bb.copy(pl.box[k]).expandByScalar(.05),v)){const d=v.applyMatrix4(it[k].matrixWorld).distanceTo(ray.ray.origin);if(d<q){q=d;b={k,at:v.clone(),d}}}}
    return b??look(list.filter(k=>FLAT[k]))};
  // ---- 動かす ----
  let drag=null;const pln=new Plane,hit=new Vector3,W=size.W,D=size.D;
  const grab=h=>{const p=P[h.k];drag={k:h.k,b:copy(),m:mate(h.k),o:[...p],p:[...p],y:h.at.y,dx:p[0]-h.at.x,dy:p[1]-h.at.y,dz:p[2]-h.at.z,w:side(p[3]),good:true};if(WALL[h.k])drag.dep=max(0,[h.at.z+D/2,h.at.x+W/2,D/2-h.at.z,W/2-h.at.x][drag.w])};
  const IN=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0]];
  const move=(mx,my,cam)=>{const g=drag;if(!g)return;aim(mx,my,cam);let p=[...g.p];
    if(WALL[g.k]){ // 見えている壁のうち、指の先にある面
      let w=-1,b=null,q=1e9;for(let i=0;i<4;i++){if(cut(i)||pl.lean&&!(i&1))continue;const a=ray.ray.intersectPlane(pln.set(v.set(...IN[i]),(i&1?W:D)/2-g.dep),hit);if(!a||ray.ray.direction.dot(pln.normal)>=0)continue;const d=a.distanceTo(ray.ray.origin);if(d<q){q=d;w=i;b=a.clone()}}
      if(w<0)return;if(w!==g.w){g.w=w;g.dx=g.dz=0}p=w&1?[w===1?-W/2:W/2,b.y+g.dy,b.z+g.dz,w===1?PI/2:-PI/2]:[b.x+g.dx,b.y+g.dy,w?D/2:-D/2,w?PI:0];
      for(const i of[0,1,2])p[i]=round(p[i]*20)/20}
    else{if(!ray.ray.intersectPlane(pln.set(v.set(0,1,0),-g.y),hit))return;p=[round((hit.x+g.dx)*20)/20,0,round((hit.z+g.dz)*20)/20,p[3]]}
    g.p=pl.keep(g.k,p);g.good=ok(g.k,g.m)(g.p);if(!WALL[g.k])g.p[1]=lift(g.k,g.p);set(g.k,g.p,WALL[g.k]||CEIL[g.k]?0:.07);if(g.m)set('chair',seat(g.p,g.m),.07);show(g.k,g.p,g.good)};
  const drop=(cancel)=>{const g=drag;drag=null;if(!g)return null;const fit=!cancel&&place(g.k,g.p,g.m);apply();show(g.k,P[g.k],true);return{k:g.k,moved:fit&&did(g.b),slid:fit&&hypot(P[g.k][0]-g.p[0],P[g.k][2]-g.p[2],WALL[g.k]?P[g.k][1]-g.p[1]:0)>.02,full:!cancel&&!fit}};
  const spin=(k,s=1)=>{if(WALL[k])return null;const b=copy(),m=mate(k),r0=P[k][3];for(let i=1;i<8;i++){const p=[...P[k]];p[3]=(r0+s*i*TURN)%(2*PI);const q=pl.near(k,p,ok(k,m),i<2?.8:.3);if(q){P[k]=q;if(m)P.chair=seat(q,m);apply();did(b);show(k,P[k],true);return true}}return false};
  const nudge=(k,dx,dy)=>{const b=copy(),m=mate(k),p=[...P[k]],s=.1;if(WALL[k]){p[1]+=dy*s;const i=side(p[3]);p[i&1?2:0]+=(i===1||i===2?-1:1)*dx*s}else{p[0]+=dx*s;p[2]-=dy*s}const q=pl.keep(k,p);if(!ok(k,m)(q))return false;P[k]=q;if(m)P.chair=seat(q,m);apply();show(k,P[k],true);return did(b)};
  const stow=k=>{const b=copy();last[k]=[...P[k]];out.add(k);apply();show(null);did(b)};
  // しまった家具を出す：前の場所、だめなら真ん中の近く
  // 階段は壁ぎわのきまった場所へ。じゃまになる家具は、かわりにしまう（gone に名前が入る）
  let gone=[];
  const climb=k=>{const b=copy();for(const p of[last[k],first[k]]){const q=pl.keep(k,p);if(ok(k)(q)){P[k]=q;out.delete(k);apply();return did(b)}}const q=pl.keep(k,first[k]);let n;while((n=pl.hit(k,q,here()))&&K.includes(n)){last[n]=[...P[n]];out.add(n);gone.push(NAME[n])}P[k]=q;out.delete(k);apply();return did(b)};
  const fetch=k=>{gone=[];need(k);if(k==='steps')return climb(k);const b=copy();out.delete(k);for(const p of[last[k],first[k],WALL[k]?first[k]:[0,0,.9,first[k][3]]]){const q=pl.near(k,p,ok(k),p===last[k]?.6:4);if(q){P[k]=q;apply();did(b);return true}}out.add(k);return false};
  // まとめて出す（戻す時も1回で戻る）。めめが行けない所をふやさない場所をさがす。置けなかった家具の名前を返す
  const fill=(ks,lost)=>{gone=[];const b=copy(),no=[],W=size.W/2,D=size.D/2;let n=lost();
    for(const k of ks){if(!K.includes(k)||!out.has(k))continue;need(k);const x=pl.box[k],L=[[last[k],.6],[first[k],.6]];
      if(WALL[k])L.push([first[k],4]);else{for(let i=-W+.5;i<W;i+=.5)L.push([[i,0,-D-x.min.z+.03,0],.25]);for(let i=-D+.5;i<D;i+=.5)L.push([[-W-x.min.z+.03,0,i,PI/2],.25]);for(let i=-W+.6;i<W;i+=.6)for(let j=-D+.6;j<D;j+=.6)L.push([[i,0,j,first[k][3]],.2])}
      let fit=false;for(const[p,r]of L){const q=pl.near(k,p,ok(k),r);if(!q)continue;const was=P[k];out.delete(k);P[k]=q;apply();const m=lost();if(m<=n){n=m;fit=true;break}out.add(k);P[k]=was;apply()}
      if(!fit)no.push(NAME[k])}
    lost();did(b);return no};
  const reset=()=>{const b=copy();P=structuredClone(first);last=structuredClone(first);out=later();apply();return did(b)};
  // くらしの配置：家電を出して、かわりに本棚などをしまう
  const life=()=>{const b=copy(),s=size.life;P=structuredClone(first);for(const k in s.place)P[k]=[...s.place[k]];last=structuredClone(P);out=new Set(s.out);apply();return did(b)};
  // 家具が入れかわったあと：形を測り直して、ぶつかる時だけ近くへずらす
  const renew=ks=>{pl=plan(it,size);for(const k of ks){if(!K.includes(k)||out.has(k))continue;P[k]=pl.keep(k,P[k]);if(!ok(k)(P[k]))P[k]=pl.near(k,P[k],ok(k),4)||P[k]}apply();save()};
  // 決まりをぜんぶ守れているか（確認用）
  const check=()=>{const H=here(),bad=[];for(const k in H){if(FIX.includes(k))continue;if(!pl.inside(k,H[k]))bad.push(k+' はみ出し');const n=pl.hit(k,H[k],H);if(n&&k<n)bad.push(k+'×'+n)}return bad};
  return{get pl(){return pl},renew,fill,fix:k=>FIX.includes(k),get gone(){return gone},set cut(f){cut=f},K,NAME,settle,get P(){return FIX.length?{...P,...Object.fromEntries(FIX.map(k=>[k,size.place[k]]))}:P},has:k=>{const q=ON[k]??k;return!!it[q]&&!out.has(q)},get out(){return K.filter(k=>out.has(k))},get saved(){return saved},get drag(){return drag},pick,grab,move,drop,spin,nudge,stow,fetch,reset,life,get news(){return news},show,check,apply,load,copy,undo:()=>step(back,fwd),redo:()=>step(fwd,back),get canUndo(){return back.length>0},get canRedo(){return fwd.length>0},first};
}
