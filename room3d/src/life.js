// めめの暮らし。家具のところまで歩いて（ぶつからない道を探す）、家具ごとの動きをする
import {Vector3,Quaternion,Euler,Box3,Group,Sprite,SpriteMaterial} from 'three';
import {SEAT} from './room.js';
import {TALL} from './pose.js';import {STEP} from './kaden.js';import {LADLE} from './room.js';
const FORE=.16; // 踏み台の上で、お鍋のほうへ寄る長さ
import {texOf} from './real.js';
import {FLAT,WALL,CEIL} from './plan.js';
import {AXIS,FEET} from './bed.js';
const {sin,cos,abs,min,max,PI,hypot,atan2,floor,exp}=Math;
const mix=(a,b,k)=>a+(b-a)*k,ease=t=>{t=max(0,min(1,t));return t*t*(3-2*t)},turn=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
const win=(t,a,b,w=.5)=>ease((t-a)/w)*(1-ease((t-b)/w)); // a〜bの間だけ1

// ar＝もようがえ（arrange.js）。家具の今の場所は、いつも ar から読む
// ext＝その場所だけの動き（お庭の acts）。{A, NEED, OWN, bag} を返す
export function life(M,rm,FT,o,ar,ext){
  const H=1.32,S=H/TALL,{W,D,me}=o.size,it=rm.it,B=M.B,g=M.g;
  const at=(k,x=0,y=0,z=0)=>{it[k].updateMatrixWorld(true);return new Vector3(x,y,z).applyMatrix4(it[k].matrixWorld)};
  g.scale.setScalar(S);g.rotation.order='YXZ'; // ねころぶ時は、向きを決めてから、うしろへたおす
  // ---- 手に持つ物 ----
  const hold=rm.hand,grip=()=>{for(const k in hold){hold[k].scale.setScalar(1/S);hold[k].visible=false;B.chest.add(hold[k])}};grip();
  // f＝お口の近くへ持っていく度合い（0〜1）。頭の大きな子は、お口の場所に合わせて前へ出す（出さないと、顔にうまってしまう）
  const LIP=M.lip||[0,0],put=(k,x,y,z,rx=0,ry=0,rz=0,f=0)=>{hold[k].visible=true;hold[k].position.set(x,y-.80+LIP[0]*f,z+LIP[1]*f);hold[k].rotation.set(rx,ry,rz)};
  // ---- ふわっと出る印（♪ ♥ Z しずく 湯気）----
  const pics={};
  const pic=(k,f)=>pics[k]??=(()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');f(x);return texOf(c)})();
  const text=(s,c)=>x=>{x.font='700 74px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle='#fffaf0';x.lineWidth=12;x.strokeText(s,48,52);x.fillStyle=c;x.fillText(s,48,52)};
  const heart=x=>{x.beginPath();x.moveTo(48,82);x.bezierCurveTo(-6,44,18,6,48,32);x.bezierCurveTo(78,6,102,44,48,82);x.lineJoin='round';x.strokeStyle='#fffaf0';x.lineWidth=10;x.stroke();x.fillStyle='#ef8296';x.fill()};
  const soft=c=>x=>{const q=x.createRadialGradient(48,48,0,48,48,46);q.addColorStop(0,`rgba(${c},.9)`);q.addColorStop(1,`rgba(${c},0)`);x.fillStyle=q;x.fillRect(0,0,96,96)};
  const suds=x=>{const q=x.createRadialGradient(48,48,22,48,48,45);q.addColorStop(0,'rgba(255,255,255,.10)');q.addColorStop(.7,'rgba(206,234,252,.40)');q.addColorStop(.92,'rgba(255,226,246,.95)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,96,96);x.fillStyle='#fff';x.beginPath();x.ellipse(33,31,9,5,-.7,0,7);x.fill()};
  const KIND={note:[()=>pic('note',text('♪','#d9785a')),.24,1.6],zz:[()=>pic('zz',text('z','#7f8fc4')),.22,2.6],heart:[()=>pic('heart',heart),.22,1.5],drop:[()=>pic('drop',soft('150,205,235')),.055,.55],steam:[()=>pic('steam',soft('255,255,255')),.16,1.8],bub:[()=>pic('bub',suds),.10,2.1]};
  const pool=Array.from({length:14},()=>{const s=new Sprite(new SpriteMaterial({transparent:true,depthWrite:false,toneMapped:false}));s.visible=false;s.renderOrder=5;rm.g.add(s);return{s,t:9,n:1}});
  const pop=(kind,p,v)=>{const q=pool.find(e=>!e.s.visible);if(!q)return;const[f,z,n]=KIND[kind];q.s.material.map=f();q.s.material.needsUpdate=true;q.s.scale.setScalar(z);q.z=z;q.s.position.copy(p);q.v=v;q.t=0;q.n=n;q.kind=kind;q.s.visible=true};
  const flyers=dt=>{for(const q of pool)if(q.s.visible){q.t+=dt;const u=q.t/q.n;if(u>=1){q.s.visible=false;continue}
    q.s.position.x+=q.v[0]*dt;q.s.position.y+=q.v[1]*dt;q.s.position.z+=q.v[2]*dt;if(q.kind==='drop')q.v[1]-=3.4*dt;else q.s.scale.setScalar(q.z*(.6+.5*ease(u*3)));q.s.material.opacity=(q.kind==='steam'?.38:1)*min(1,u*6)*(1-ease((u-.6)/.4))}};
  const every=(t,dt,n,off=0)=>floor((t+off)/n)!==floor((t-dt+off)/n);
  const top=(x=0,y=2.5,z=0)=>new Vector3(x,y,z).multiplyScalar(S).applyAxisAngle(new Vector3(0,1,0),g.rotation.y).add(g.position);
  // ---- 道さがし ----
  let adv=0; // 踏み台の上で、立ち位置から前へ出ている長さ
  let foot=new Vector3; // めめが床に立っていた最後の所
  const C=.12,nx=Math.ceil(W/C),nz=Math.ceil(D/C),block=new Uint8Array(nx*nz),box=new Box3,bx={};
  const X=i=>-W/2+(i+.5)*C,Z=j=>-D/2+(j+.5)*C,I=x=>max(0,min(nx-1,floor((x+W/2)/C))),J=z=>max(0,min(nz-1,floor((z+D/2)/C)));
  const solid=[];
  function survey(){
    solid.length=0;rm.g.updateMatrixWorld(true);for(const k in bx)delete bx[k];
    for(const k in it){if(!ar.has(k))continue;bx[k]=ar.pl.box[k].clone().applyMatrix4(it[k].matrixWorld);
      if(k==='snack'||FLAT[k]||WALL[k]||CEIL[k])continue;const q=it[k].position;solid.push({k,p:[q.x,q.y,q.z,it[k].rotation.y],m:bx[k].max.y>.55?.36:.25})}
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)block[j*nx+i]=room(X(i),Z(j))<0?1:0;
  }
  // いちばん近い物までの、あき（マイナスならぶつかる）
  function room(x,z){let d=min(x+W/2-.36,W/2-.28-x,z+D/2-.36,D/2-.26-z);for(const s of solid)d=min(d,ar.pl.gap(s.k,s.p,x,z)-s.m);return d}
  // 今いる所から歩いて行けるマス
  const flood=(x,z)=>{const [a,b]=snap(x,z),f=new Uint8Array(nx*nz),q=[J(b)*nx+I(a)];f[q[0]]=1;while(q.length){const n=q.pop(),i=n%nx,j=floor(n/nx);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=i+u,r=j+v,m=r*nx+p;if(p<0||r<0||p>=nx||r>=nz||f[m]||block[m]===1)continue;f[m]=1;q.push(m)}}return f};
  // 立つ場所の候補から、歩いて行ける所をえらぶ。far＝どのくらいずれてもいいか
  const choose=(list,far=.45,F=flood(foot.x,foot.z))=>{let b=null,s=1e9;list.forEach((c,n)=>{const i=I(c.x),j=J(c.z),ok=room(c.x,c.z)>=0&&[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>F[(j+v)*nx+i+u]);if(ok){if(n*.05<s){s=n*.05;b=c.clone();b.r=c.r}return}
      for(let v=-5;v<=5;v++)for(let u=-5;u<=5;u++){const p=i+u,r=j+v;if(p<0||r<0||p>=nx||r>=nz||!F[r*nx+p])continue;const d=hypot(X(p)-c.x,Z(r)-c.z),e=d*2+n*.05;if(d<=far&&e<s){s=e;b=new Vector3(X(p),0,Z(r));b.r=c.r}}});return b};
  const snap=(x,z)=>{let b=null,q=1e9;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)if(!block[j*nx+i]){const d=hypot(X(i)-x,Z(j)-z);if(d<q){q=d;b=[X(i),Z(j)]}}return room(x,z)>=0||!b?[x,z]:b};
  const clear=(a,b)=>{const n=Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/.05);for(let i=1;i<n;i++)if(room(mix(a[0],b[0],i/n),mix(a[1],b[1],i/n))<-.015)return false;return true};
  function path(a,b){
    a=snap(...a);b=snap(...b);if(clear(a,b))return[a,b];
    const cost=new Float32Array(nx*nz).fill(1e9),from=new Int32Array(nx*nz).fill(-1),s=J(a[1])*nx+I(a[0]),e=J(b[1])*nx+I(b[0]),open=new Set([s]);cost[s]=0;block[s]&&(block[s]=2);
    const h=n=>hypot(n%nx-e%nx,floor(n/nx)-floor(e/nx));
    while(open.size){let c=-1,q=1e9;for(const n of open){const f=cost[n]+h(n);if(f<q){q=f;c=n}}if(c===e)break;open.delete(c);const i=c%nx,j=floor(c/nx);
      for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){if(!u&&!v)continue;const p=i+u,r=j+v;if(p<0||r<0||p>=nx||r>=nz)continue;const n=r*nx+p;if(block[n]===1&&n!==e)continue;if(u&&v&&(block[j*nx+p]===1||block[r*nx+i]===1))continue;const w=cost[c]+hypot(u,v);if(w<cost[n]){cost[n]=w;from[n]=c;open.add(n)}}}
    if(block[s]===2)block[s]=1;if(from[e]<0)return null;
    const L=[b];for(let n=from[e];n>=0&&n!==s;n=from[n])L.unshift([X(n%nx),Z(floor(n/nx))]);L.unshift(a);
    const out=[L[0]];for(let i=0;i<L.length-1;){let j=L.length-1;while(j>i+1&&!clear(L[i],L[j]))j--;out.push(L[j]);i=j}return out;
  }
  const on=(k,x,z)=>ar.has(k)&&ar.pl.over(k,ar.P[k],x,z),ground=(x,z)=>on('nook',x,z)?ar.P.nook[1]+.023:on('rug',x,z)?.031:0;

  // ---- 体の動き ----
  // 腕は「手をどっちへ向けるか」[外, 上, 前] で決める
  const REST=[.298,-.313,.03],q0=new Quaternion,e0=new Euler,d0=[1,-1].map(s=>new Vector3(REST[0]*s,REST[1],REST[2]).normalize()),v0=new Vector3;
  let still=1;
  const wear=(p,k)=>{for(const n of['hip','chest','head','legL','legR'])B[n].quaternion.slerp(q0.setFromEuler(e0.set(...(p[n]??[0,0,0]))),k);
    [['armL',1],['armR',-1]].forEach(([n,s],i)=>{const a=p[n]??REST;B[n].quaternion.slerp(q0.setFromUnitVectors(d0[i],v0.set(a[0]*s,a[1],a[2]).normalize()),k)});};
  const SITLEG=(t,w=.12)=>(w*=o.lap?.()?.5:1,{legL:[-1.42+sin(t*2.2)*w,.16,0],legR:[-1.42-sin(t*2.2)*w,-.16,0]});
  const seatY=h=>h-.25*S;
  const facing=L=>L.map((c,i)=>[abs(turn(cam,c.r))+i*.01,c]).sort((a,b)=>a[0]-b[0]).map(c=>c[1]); // 顔が見える向きを先に
  // 顔：joy＝＞＜の目、gape＝口のひらき（0〜1。きめない時は、その子のふだんの口）、chat＝おしゃべりの残り時間
  let joy=0,gape=null,chat=0;const talk=t=>max(0,sin(t*11)*.55+sin(t*6.3+1)*.35)+.12;
  let cam=PI/4; // お部屋を見ている人のほう（カメラが止まるたびに look で変わる）
  const A={
    sofa:{say:()=>o.night===1?'ソファでうとうとしています':'ソファでひとやすみ中です',dur:14,az:.42,
      spot:()=>({near:[at('sofa',0,0,1.0),at('sofa',-.5,0,1.0),at('sofa',.5,0,1.0),at('sofa',0,0,.86),at('sofa',-.6,0,.86),at('sofa',.6,0,.86)],seat:at('sofa',0,seatY(SEAT),.19),r:it.sofa.rotation.y+.12}),
      pose(t,dt){const n=o.night===1&&t>1.5;if(n){shut=1;if(every(t,dt,1.7))pop('zz',top(.45,2.35,.35),[.10,.26,.05])}
        return n?{...SITLEG(0,0),armL:[.30,-.30,.18],armR:[.30,-.30,.18],head:[.24+sin(t*1.1)*.06,.10,.16+sin(t*.55)*.03],chest:[.05,0,.03]}:(gape=win(t%7,3.2,5.4,.4)*.7||null,{...SITLEG(t,.17),armL:[.34,-.28,.12],armR:[.34,-.28,.12],head:[-.03,sin(t*.6)*.30,sin(t*1.1)*.07],chest:[0,0,sin(t*1.1)*.03]})}},
    tea:{say:()=>'お茶を飲んでいます',dur:16,az:.10,
      // テーブルのそばのいすに座る。なければ、テーブルの横に立って飲む
      spot(){const b=it.table.position,near=facing(['stool2','stool','chair'].filter(k=>ar.has(k)&&hypot(it[k].position.x-b.x,it[k].position.z-b.z)<1.3).map(k=>{const s=it[k].position,r=atan2(b.x-s.x,b.z-s.z);return{seat:new Vector3(s.x,s.y+seatY(k==='chair'?.51:.44),s.z),r,near:[-PI/2,PI/2,-2.2,2.2,PI,-1.2,1.2].map(a=>new Vector3(s.x+sin(r+a)*.70,0,s.z+cos(r+a)*.70))}})).find(c=>choose(c.near,.3));
        if(near)return near;return{r:0,near:facing([.8,-.8,2.4,-2.4,0,PI,1.6,-1.6].map(a=>{const v=new Vector3(b.x+sin(a)*1.0,0,b.z+cos(a)*1.0);v.r=a+PI;return v}))}},
      on(){it.snack.userData.cup.visible=false},off(){it.snack.userData.cup.visible=true;hold.cup.visible=false},
      pose(t,dt){const c=t%5.2,u=win(c,1.6,3.3,.6),y=mix(1.04,1.34,u);put('cup',0,y,mix(.70,.80,u),-.42*win(c,2.1,3.2,.35),PI,0,mix(.5,1,u));if(u<.2&&every(t,dt,.9))pop('steam',top(0,1.35,.72),[.01,.16,0]);
        const j=win(c,3.9,4.8,.3);gape=win(c,1.6,3.3,.3)*.22;if(j>.5){joy=1;gape=.9}return{...(sp.seat?SITLEG(t,.08):{}),armL:[-.12,mix(-.12,.13,u),.42],armR:[-.12,mix(-.12,.13,u),.42],head:[mix(.10,-.10,win(c,2.1,3.2,.35)),0,j*.13*sin(t*7)],chest:[-.02,0,0]}}},
    desk:{say:()=>'配信をがんばっています',dur:20,az:.30,
      // いすが机に入っていれば座る。なければ、立ったまま配信
      spot(){if(!ar.has('chair'))return{near:[at('desk',-.05,0,.76)],r:ar.P.desk[3]+PI};const d=ar.P.desk,c=it.chair.position,u=(c.x-d[0])*cos(d[3])-(c.z-d[2])*sin(d[3]),v=(c.x-d[0])*sin(d[3])+(c.z-d[2])*cos(d[3]);
        if(ar.has('chair')&&abs(u)<.3&&v<.85&&v>.4){const s={near:[at('chair',-.72,0,.22),at('chair',.72,0,.22),at('chair',0,0,.74)],seat:at('chair',0,seatY(.51),0),r:d[3]+PI};if(choose(s.near))return s}return{near:[at('desk',-.05,0,.76)],r:d[3]+PI}},
      on(){this.sit=!!sp.seat;this.b=it.chair.rotation.y;it.desk.userData.live2(.75)},off(){if(this.sit)it.chair.rotation.y=this.b;it.desk.userData.live2(o.night?.5:.25)},
      // 作業して、ときどきいすごとくるっとふり向いて手をふる
      pose(t,dt){const c=t%10,w=win(c,5.4,8.7,.8),a=w*2.2;if(this.sit)it.chair.rotation.y=this.b+a;gape=w>.6?.85:c<.6?0:c%3.4<2.3?talk(t)*.8:0;const L=this.sit?SITLEG(t,.05):{},k=sin(t*13),l=sin(t*13+2);if(w>.95&&every(t,dt,1.1))pop('note',top(-.5,2.6,0),[-.05,.25,.05]);
        return w>.05?{turn:a,...L,armL:[.42,.10+sin(t*9)*.10,.10],armR:[.30,-.28,.16],head:[-.04,0,sin(t*4.5)*.08]}:{turn:a,...L,armL:[-.02,-.10+k*.05,.42],armR:[-.02,-.10+l*.05,.42],head:[.05,sin(t*.8)*.10,sin(t*1.7)*.04],chest:[.08,0,0]}}},
    nook:{say:()=>'絵本を読んでいます',dur:18,az:.62,
      spot:()=>({near:[at('nook',-.42,0,-.80),at('nook',-.24,0,.86),at('nook',-1.05,0,0)],seat:at('nook',-.24,seatY(.21),-.04),r:it.nook.rotation.y+.55}),
      on(){it.nook.userData.book.visible=false},off(){it.nook.userData.book.visible=true;hold.book.visible=false},
      pose(t){gape=t%8.8>6.8?.5:0;const c=t%4.4,p=ease((c-3.5)/.8);put('book',0,1.0,.74,.55);hold.book.userData.page.rotation.z=mix(.22,PI-.22,p);
        return{...SITLEG(t,.05),armL:[-.02,-.10,.42],armR:[-.02,-.10+win(c,3.4,4.1,.25)*.10,.42],head:[.20,mix(-.12,.12,ease(c/3.4))*(1-p),0],chest:[.03,0,0]}}},
    flowers:{say:()=>'お花に水をあげています',dur:13,az:.45,
      spot:()=>({r:0,near:facing([[-.05,-.66,0],[.05,.66,PI],[-.95,0,PI/2],[.95,0,-PI/2]].map(([x,z,r])=>{const v=at('flowers',x,0,z).setY(0);v.r=it.flowers.rotation.y+r;return v}))}),off(){hold.can.visible=false},
      pose(t,dt){const c=t%6,w=win(c,.9,4.6,.5),sw=sin(t*1.3)*.30;put('can',.20,1.08,.66,mix(-.05,.62,w));if(w>.9&&every(t,dt,.07)){hold.can.updateMatrixWorld(true);const p=new Vector3(...hold.can.userData.tip).applyMatrix4(hold.can.matrixWorld);const r=g.rotation.y;pop('drop',p,[sin(r)*.42+(Math.random()-.5)*.12,-.1,cos(r)*.42+(Math.random()-.5)*.12])}
        return{turn:sw*w,armL:[-.10,-.02,.42],armR:[-.18,-.04,.42],head:[.20,0,sin(t*1.3)*.06],chest:[.07*w,0,0]}}},
    trophy:{say:()=>'トロフィーを見て、よろこんでいます',dur:13,az:.60,
      spot:()=>({near:[1.18,1.5,.85].flatMap(z=>[-.05,-.5,.5].map(x=>at('trophy',x,0,z).setY(0))),r:it.trophy.rotation.y+PI}),
      pose(t,dt){const c=t%6.5,w=win(c,2.6,5.9,.5),j=w>.9?abs(sin(t*6)):0;if(w>.6){joy=1;gape=1}else gape=win(c,.8,2.2,.3)*.7;if(w>.95&&every(t,dt,.55))pop('heart',top((Math.random()-.5)*1.6,2.4,.2),[(Math.random()-.5)*.2,.35,.05]);
        return{turn:turn(sp.r,cam)*w,lift:j*.13,armL:[.42,mix(-.28,.13,w),.12],armR:[.42,mix(-.28,.13,w),.12],head:[mix(-.34,-.04,w),0,w*sin(t*6)*.06]}}},
    stars:{say:()=>'お星さまと遊んでいます',dur:14,az:.80,
      spot:()=>({near:[[.25,1.3],[-.25,1.3],[0,1.7],[.6,1.2],[-.6,1.2]].map(([x,z])=>at('mobile',x,0,z).setY(0)),r:it.mobile.rotation.y+PI-.55}),off(){it.mobile.userData.wind=0},
      pose(t,dt){const c=t%5,h=win(c,2.5,4.6,.45),j=win(c,1.5,1.75,.25),u=win(c,1.2,2.2,.3),m=it.mobile.userData;gape=max(j,u*.6,h);if(j>.4)joy=1;m.wind=mix(m.wind,c>1.7&&c<2.1?1:0,1-exp(-dt*(c>1.7&&c<2.1?12:1.1)));
        if(h>.9&&every(t,dt,.9))pop('note',top(.6,2.5,0),[.06,.28,.04]);return{turn:turn(sp.r,cam)*h,lift:j*.24,armL:[.38,mix(-.24,.12,max(u,h)),.26],armR:[.38,mix(-.24,.12,max(u,h)),.26],head:[-.36*(1-h),sin(t*.9)*.12*(1-h),sin(t*3)*.10*h],legL:[j*.4,0,.1*j],legR:[j*.4,0,-.1*j]}}},
    shelf:{say:()=>'本をえらんでいます',dur:14,az:.85,
      spot:()=>({near:[at('shelf',.05,0,.95),at('shelf',-.3,0,.95),at('shelf',.4,0,.95)],r:it.shelf.rotation.y+PI}),off(){hold.book.visible=false},
      pose(t){const w=ease((t-5)/.8);if(w>.4){put('book',0,1.02,.74,.55);hold.book.userData.page.rotation.z=mix(.22,PI-.22,ease(((t%3.6)-2.7)/.8))}
        return w<.5?{turn:turn(sp.r,cam)*w,head:[sin(t*1.2)*.26-.05,sin(t*.8)*.25,0],armL:[.30,-.30,.1],armR:[.02,mix(-.3,.10,win(t,2.6,4.7,.5)),.42]}
          :{turn:turn(sp.r,cam)*w,armL:[-.02,-.10,.42],armR:[-.02,-.10,.42],head:[.20,sin(t*1.1)*.10,sin(t*2)*.03]}}},
    dance:{say:()=>'ごきげんにおどっています',dur:14,get az(){return cam},
      spot:()=>({near:ar.has('rug')?[[0,0],[.6,0],[-.6,0],[0,.5],[0,-.5]].map(([x,z])=>at('rug',x,0,z).setY(0)):[new Vector3(0,0,.4),new Vector3(0,0,1.2),g.position.clone().setY(0)],r:cam}),
      pose(t,dt){const b=t*5.2,s=sin(b),c=t%7,sp=ease((c-5.4)/1.1);if(c>5.3)joy=1;gape=c>5.3?1:.35+.65*abs(cos(b));if(every(t,dt,.8))pop('note',top(s>0?.8:-.8,2.3,.2),[s*.12,.32,0]);
        return{turn:sp*2*PI,live:c>5.4&&c<6.6,side:s*.10,lift:abs(cos(b))*.055,hip:[0,0,s*.10],chest:[0,s*.16,-s*.13],head:[0,0,s*.13],armL:[.42,s*.22-.05,.12],armR:[.42,-s*.22-.05,.12],legL:[max(0,s)*-.35,0,0],legR:[max(0,-s)*-.35,0,0]}}},
    // 窓：朝はのび、昼と夕方は外をながめる、夜はお月さま
    sun:{say:()=>o.morn?'朝日をあびて、のびをしています':o.night===1?'お月さまをながめています':'窓の外をながめています',dur:14,az:.60,
      spot:()=>({near:[1.5,1.9,1.05,2.3].flatMap(z=>[.2,-.5,.8].map(x=>at('window',x,0,z).setY(0))),r:it.window.rotation.y+PI}),
      pose(t,dt){const c=t%7.5,w=win(c,o.morn?1.6:3.6,6.4,.7),u=o.morn?win(c,2.6,5.4,.6):0,s=sin(t*1.5);if(u>.6)shut=1;gape=o.morn?u:w*.6;if(!o.morn&&w>.95&&every(t,dt,1.6))pop(o.night===1?'heart':'note',top(.6,2.5,0),[.05,.28,.04]);
        return{turn:turn(sp.r,cam)*w,lift:u*.045,side:s*.02*u,armL:[mix(.30,.36,u),mix(-.30,.27,u)+s*.015*u,mix(.05,-.04,u)],armR:[mix(.30,.36,u),mix(-.30,.27,u)-s*.015*u,mix(.05,-.04,u)],head:[mix(-.24*(1-w),-.20,u),0,s*.05],chest:[-.07*u,0,s*.05*u]}}},
    // ベッド：ふとんに入って寝る。sp.lie の間は、体があお向けになる
    sleep:{say:()=>o.night===1?'ぐっすりねむっています':o.morn?'もうちょっとだけ、ねむりたいみたいです':'お昼寝をしています',dur:34,az:.50,
      spot:()=>({near:[[1.02,.30],[1.02,.02],[1.02,.62],[-1.02,.30],[-1.02,.62],[.1,1.42],[-.4,1.42],[.5,1.42]].map(([x,z])=>at('bed',x,0,z)),seat:at('bed',0,AXIS,FEET),r:it.bed.rotation.y,lie:1}),
      on(){it.bed.userData.tuck(.01)},off(){it.bed.userData.tuck(0)},
      pose(t,dt){const b=sin(t*1.5);const pj=o.pj?.()?1:0;it.bed.userData.tuck(min(1,.01+t/.5),b,pj);if(!(hi>0)&&t>1)shut=1;if(t>2&&every(t,dt,1.9))pop('zz',at('bed',.24,1.12,-.42),[.12,.26,.05]);return{armL:[.22,pj?-.10:-.36,.06],armR:[.22,pj?-.10:-.36,.06],head:[.62+b*.012,.16+sin(t*.23)*.12,sin(t*.17)*.05]}}},
    // 扉：あけて外をのぞき、手をふって、しめる
    door:{say:()=>o.morn?'朝の空気を入れています':o.night===1?'戸じまりをしています':'だれか来たかな？と、外をのぞいています',dur:15,az:.66,
      spot:()=>({near:[[.20,1.02],[.30,1.10],[.10,1.12],[.24,1.3]].map(([x,z])=>at('door',x,0,z).setY(0)),r:it.door.rotation.y+PI}),off(){it.door.userData.open(0)},
      pose(t,dt){const c=t%9.4,d=win(c,1.1,7.6,.9),r=max(win(c,.3,1.5,.4),win(c,7.1,8.2,.4)),l=win(c,2.3,3.9,.5),w=o.night===1?0:win(c,4.3,6.7,.35);it.door.userData.open(d);if(w>.5)joy=1;gape=w>.3?.75:l*.45;if(w>.95&&every(t,dt,.9))pop(o.morn?'note':'heart',top(.5,2.5,.1),[.06,.3,.04]);
        return{side:sin(t*1.6)*.02*l,armL:[.30,mix(-.30,-.20,l),.10],armR:[mix(mix(.30,.02,r),.42,w),mix(mix(-.30,.04,r),.14+sin(t*9)*.10,w),mix(mix(.05,.42,r),.12,w)],head:[-.05*l,sin(t*1.3)*.30*l,mix(0,.13,w)],chest:[.09*max(r,l),0,0],lift:w>.9?abs(sin(t*6))*.05:0}}},
    // 扉をあけて、ほかの場所へ。行き先は o.dest（きめていない時は、お部屋からはお庭、ほかからはお部屋）
    out:{say:()=>({home:o.place==='yard'?'おうちに入ります':'お部屋にもどります',bath:'お風呂に入りにいきます',yard:'お庭へ出かけます',den:(o.called?.('den')||'サブルーム')+'へ行きます'})[o.dest||(o.place==='home'?'yard':'home')],dur:9,az:.66,
      spot:()=>({near:[[.20,1.02],[.30,1.10],[.10,1.12],[.24,1.3],[0,.9]].map(([x,z])=>at('door',x,0,z).setY(0)),r:it.door.rotation.y+PI}),on(){this.gone=false},off(){it.door.userData.open(0)},
      pose(t){const d=ease((t-.25)/.8);it.door.userData.open(d);if(t>1.15&&!this.gone){this.gone=true;o.portal?.()}return{armL:[.30,-.30,.10],armR:[mix(.30,.02,d),mix(-.30,.04,d),mix(.05,.42,d)],head:[-.04,0,0],chest:[.07*d,0,0]}}},
    // 階段：手をふってから、とことこ上がって2階へ。とちゅうで o.portal（画面が切りかわる）
    steps:{say:()=>'2階へあがります',dur:9,az:.52,
      spot(){const{x0,run}=it.steps.userData.gate;return{near:[[x0-.40,0],[x0-.44,.14],[x0-.40,-.10],[x0-.52,.1],[x0-.30,.34],[x0-.1,.72],[x0+run,.80],[x0+run*2,.82]].map(([x,z])=>at('steps',x,0,z).setY(0)),r:it.steps.rotation.y+PI/2}},
      on(){this.gone=false;this.b=sp.near.clone()},off(){if(this.b)sp.near.copy(this.b)},
      pose(t){const{x0,run,rise,n}=it.steps.userData.gate,w=win(t,.1,1.0,.3),u=max(0,min(n-.01,(t-1.1)/.31)),j=floor(u),e=ease((u-j)*1.35),P=i=>i?at('steps',x0+run*(i-.5),0,.02):this.b,a=P(j),b=P(j+1),up=u>0&&u<n-.1;sp.near.set(mix(a.x,b.x,e),0,mix(a.z,b.z,e));if(u>7&&!this.gone){this.gone=true;o.dest='loft';o.portal?.()}
        return{turn:turn(sp.r,cam)*w*.9,joy:w>.5?1:0,gape:w*.8,base:mix(j,j+1,e)*rise*(u>0),lift:up?sin(PI*(u-j))*.045:0,armL:[mix(.30,.42,w),mix(-.30,.12+sin(t*10)*.10,w),.12],armR:[.34,-.20,.16],legL:[up?sin(u*PI)*.55-.12:0,0,0],legR:[up?-sin(u*PI)*.55-.12:0,0,0],head:[up?-.10:0,0,w*.12],chest:[up?.08:0,0,0]}}},
    // ---- レベルでおぼえる、しぐさ。1回したら、もとにもどる ----
    bow:{once:1,say:()=>'ていねいに、おじぎをしています',dur:3.4,get az(){return cam},spot:()=>A.rest.spot(),pose(t){const u=win(t,.35,2.1,.45);return{joy:t>2.5?1:0,gape:t>2.5?.8:.1,armL:[mix(.298,.10,u),mix(-.313,-.34,u),mix(.03,.24,u)],armR:[mix(.298,.10,u),mix(-.313,-.34,u),mix(.03,.24,u)],chest:[.42*u,0,0],head:[.24*u,0,0],hip:[.16*u,0,0]}}},
    kiss:{once:1,say:()=>'投げキッスをしています',dur:4.2,get az(){return cam},spot:()=>A.rest.spot(),pose(t,dt){const u=win(t,.4,1.3,.35),v=win(t,1.6,3.4,.3);if(v>.5&&every(t,dt,.28)){const r=g.rotation.y;pop('heart',top(.5,2.1,.9),[sin(r)*.55+(Math.random()-.5)*.25,.25,cos(r)*.55+(Math.random()-.5)*.25])}return{joy:v>.4?1:0,gape:mix(0,.5,v),armL:[mix(.298,.14,u),mix(-.313,-.20,u),mix(.03,.34,u)],armR:[mix(mix(.298,-.10,u),.36,v),mix(mix(-.313,.14,u),.04,v),mix(mix(.03,.40,u),.32,v)],head:[-.02,0,.16*v-.08*u],chest:[.05*v,0,-.05*v]}}},
    spin:{once:1,say:()=>'くるくるジャンプをしています',dur:4,get az(){return cam},spot:()=>A.rest.spot(),pose(t,dt){const c=win(t,.2,.6,.25),u=ease((t-.75)/1.5),f=max(0,sin(PI*max(0,min(1,(t-.75)/1.5))));if(f>.2&&every(t,dt,.22))pop('note',top((Math.random()-.5)*1.6,2.0,0),[(Math.random()-.5)*.3,.3,.05]);return{live:u>0&&u<1,turn:u*4*PI,lift:f*.42-c*.02,joy:t>.9?1:0,gape:t>.9?1:.2,armL:[.42,mix(-.20,.16,f),.06],armR:[.42,mix(-.20,.16,f),.06],legL:[-.35*f,0,.12*f],legR:[.25*f,0,-.12*f],head:[-.10*f,0,0]}}},
    hero:{once:1,say:()=>'ヒーローのポーズをきめています',dur:4.6,get az(){return cam},spot:()=>A.rest.spot(),pose(t,dt){const a=win(t,.3,1.2,.3),u=win(t,1.5,4.1,.22);if(t>1.6&&t-dt<=1.6)for(const s of[-1,1])pop('note',top(s*.9,2.4,0),[s*.14,.3,0]);return{gape:u*.7,side:-.05*a,armL:[mix(mix(.298,-.16,a),.26,u),mix(mix(-.313,-.05,a),.34,u),mix(mix(.03,.40,a),.06,u)],armR:[mix(.298,.22,u),mix(-.313,-.30,u),mix(.03,.20,u)],legL:[0,0,.16*u],legR:[0,0,-.16*u],head:[-.12*u,.18*u,0],chest:[-.05*u,-.14*u,0]}}},
    love:{once:1,say:()=>'大すきの気もちを、とどけています',dur:4.6,get az(){return cam},spot:()=>A.rest.spot(),pose(t,dt){const u=win(t,.35,3.9,.45);if(u>.9&&every(t,dt,.34))pop('heart',top((Math.random()-.5)*1.5,2.3+Math.random()*.4,.2),[(Math.random()-.5)*.25,.34,.05]);return{joy:u>.5?1:0,gape:u,side:sin(t*3.4)*.05*u,armL:[mix(.298,-.10,u),mix(-.313,.02+sin(t*6)*.02,u),mix(.03,.42,u)],armR:[mix(.298,-.10,u),mix(-.313,.02+sin(t*6)*.02,u),mix(.03,.42,u)],head:[0,0,sin(t*3.4)*.14*u],chest:[0,0,-sin(t*3.4)*.07*u]}}},
    // 冷蔵庫：扉をあけて、こっそりつまみ食い
    fridge:{say:()=>o.night===1?'こっそり夜食をさがしています':'つまみ食いをしています',dur:19,az:.66,
      spot:()=>({near:[[.16,.98],[.28,1.04],[.02,1.06]].map(([x,z])=>at('fridge',x,0,z).setY(0)),r:it.fridge.rotation.y+PI}),off(){it.fridge.userData.open(0);hold.berry.visible=false},
      pose(t,dt){const c=t%9.6,d=win(c,.5,7.9,.6),r=win(c,1.7,2.7,.4),e=win(c,3.1,7.3,.5),m=win(c,3.7,6.7,.3),n=sin(t*13);gape=m>.3?.12+.6*max(0,n):win(c,3,3.8,.25);if(c>6.8&&c<7.8)joy=1;it.fridge.userData.open(d);hold.berry.visible=false;if(c>2.3&&c<6.6){put('berry',.06,mix(1.00,1.20,m),mix(.74,.66,m),.2,0,.1,m);hold.berry.scale.setScalar((c<4.3?1:c<5.4?.78:.55)/S)}
        if(m>.9&&every(t,dt,1.1))pop('heart',top((Math.random()-.5)*1.2,2.5,.2),[(Math.random()-.5)*.2,.32,.05]);
        return{turn:turn(sp.r,cam)*e,armL:[mix(.20,-.06,max(r,e)),mix(-.32,.02,max(r,e)),mix(.10,.42,max(r,e))],armR:[mix(mix(.30,.02,win(c,.2,1.2,.4)),-.06,e),mix(-.30,.02,max(e,win(c,.2,1.2,.4))),mix(.05,.42,max(e,win(c,.2,1.2,.4)))],head:[mix(.10*d,m*(.03+n*.035),e),mix(sin(t*1.9)*.16*d,win(c,6.9,7.6,.25)*sin(t*9)*.35,e),e*sin(t*3)*.05],chest:[.08*r,0,0]}}},
    // キッチン：お鍋をまぜて、味見をする
    kitchen:{say:()=>o.morn?'朝ごはんを作っています':o.night?'晩ごはんを作っています':'お料理をしています',dur:22,az:1.12,
      spot(){const[x]=it.kitchen.userData.pot;return{near:[[0,.68],[.10,.70],[-.10,.70]].map(([u,z])=>at('kitchen',x+u,0,z).setY(0)),r:it.kitchen.rotation.y+PI}},on(){const k=it.kitchen,q=k.userData.step;k.userData.cook(1);hold.ladle.rotation.order='YXZ';q.visible=true;q.scale.setScalar(.001);k.updateMatrixWorld(true);q.position.copy(k.worldToLocal(sp.near.clone().setY(0)));q.position.y=0;q.position.z-=FORE},off(){it.kitchen.userData.cook(0);it.kitchen.userData.step.visible=false;hold.ladle.visible=false},
      // お鍋は相棒の背より高いので、踏み台に乗って、少し前へ寄る。G＝柄を持つ所、P＝丸い所の行き先（どちらも体から見た場所）
      pose(t,dt){const c=t%11,u=win(c,6.2,8.2,.6),h=win(c,8.3,10.3,.5),a=t*3.4,st=ease(t/.55),V=(s,m,j)=>[0,1,2].map(i=>mix(mix(s[i],m[i],u),j[i],h));gape=max(win(c,6.6,7.7,.25)*.6,h);if(h>.6)joy=1;it.kitchen.userData.stir(-a*.5);it.kitchen.userData.step.scale.setScalar(max(.001,min(1,t/.25)));if(every(t,dt,.45))pop('steam',at('kitchen',it.kitchen.userData.pot[0]+(Math.random()-.5)*.1,it.kitchen.userData.pot[1]+.04,it.kitchen.userData.pot[2]),[.01,.24,0]);
        const G=V([-.37+cos(a)*.03,1.21,.40+sin(a)*.03],[-.50,1.12,.42],M.lip?[-.60,1.14,.36]:[-.62,1.18,.30]),P=V([cos(a)*.10,1.02,.90+sin(a)*.08],[0,1.45+LIP[0],.78+LIP[1]],M.lip?[-.84,1.58,1.0]:[-.70,1.84,.44]),d=[0,1,2].map(i=>P[i]-G[i]),l=hypot(...d);
        put('ladle',P[0]-d[0]/l*LADLE/S,P[1]-d[1]/l*LADLE/S,P[2]-d[2]/l*LADLE/S,-Math.asin(d[1]/l),atan2(d[0],d[2]),0);if(h>.95&&every(t,dt,.8))pop('heart',top((Math.random()-.5)*1.4,2.5,.2),[(Math.random()-.5)*.2,.32,.05]);
        return{base:STEP*st,fore:FORE*st,lift:sin(PI*min(1,t/.55))*.14,turn:turn(sp.r,cam)*max(h,u*.45),armL:[mix(.24,.36,h),mix(-.26,.10,h),.20],armR:[-.33-G[0],G[1]-1.07,G[2]],head:[mix(.16,-.04,max(u,h)),sin(t*.8)*.06,h*sin(t*6)*.08],chest:[0,0,0]}}},
    // テレビ：床にすわって、クッションをだっこして見る
    tv:{say:()=>'テレビを見ています',dur:24,az:.34,
      spot(){const r=it.tv.rotation.y+PI,L=[1.45,1.25,1.7,1.95].flatMap(z=>[0,.3,-.3].map(x=>at('tv',x,0,z).setY(0)));for(const v of L){const n=choose([v],.05);if(n)return{near:[v],seat:new Vector3(n.x,ground(n.x,n.z)+seatY(.02),n.z),r}}return{near:L,r}},
      off(){it.tv.userData.play(null);hold.cushion.visible=false},
      pose(t,dt){const c=t%8,w=win(c,4.6,7.2,.4),n=o.night===1;gape=w>.4?.55+.45*sin(t*12):0;if(w>.6)joy=1;it.tv.userData.play(t);put('cushion',0,.74,.60,-.25);if(w>.9&&every(t,dt,.7))pop('note',top(.6,2.4,.2),[.08,.30,.03]);const sleepy=n&&t%16>9;if(sleepy){shut=1;joy=0;gape=0}
        return{turn:turn(sp.r,cam)*w*.42,...(sp.seat?SITLEG(t,.04):{}),armL:[.10,-.20,.38],armR:[.10,-.20,.38],head:sleepy?[.22+sin(t*1.1)*.06,0,.12]:[-.06+w*sin(t*12)*.035,sin(t*.5)*.08,sin(t*1.2)*.06],chest:[w*sin(t*12)*.02,0,sin(t*1.2)*.03]}}},
    // 洗濯機：くるくる回るのを、いっしょに目で追う
    washer:{say:()=>'お洗濯が回るのを見ています',dur:18,az:-.36,
      spot:()=>({near:[[.42,1.10],[.36,1.14],[-.42,1.06],[.14,.90],[0,.92],[0,1.05]].map(([x,z])=>{const v=at('washer',x,0,z).setY(0);v.r=it.washer.rotation.y+atan2(-x,.24-z);return v}),r:it.washer.rotation.y+PI}),on(){this.a=0},off(){it.washer.userData.spin(0)},
      pose(t,dt){const c=t%9,w=win(c,6,8.4,.5);gape=w>.5?1:.25;this.a+=dt*min(1,t/1.5)*(4+3*sin(t*.35));it.washer.userData.spin(this.a);const q=this.a*.5;if(w>.95&&every(t,dt,.8))pop('note',top(-.5,2.5,0),[-.05,.28,.04]);
        const f=(turn(sp.r,cam)+2*PI)%(2*PI);return{turn:f*mix(.24,1,w),lift:w*abs(sin(t*5))*.06,armL:[mix(.16,.42,w),mix(-.10,.10,w),mix(.36,.12,w)],armR:[mix(.16,.42,w),mix(-.10,.10,w),mix(.36,.12,w)],head:[(1-w)*(.14+sin(q)*.09),(1-w)*(cos(q)*.12-.42),(1-w)*sin(q)*.10+w*sin(t*5)*.08],chest:[.08*(1-w),0,0]}}},
    rest:{say:()=>({yard:'お庭',bath:'お風呂場',loft:'2階',den:o.called?.('den')||'サブルーム'}[o.place]||'お部屋')+'でのんびりしています',dur:5,get az(){return cam},spot:()=>({near:[(sp.seat?sp.near:g.position).clone().setY(0)],r:cam}),
      // もようがえ中は、動いている家具を目で追う
      pose:t=>o.watch?{turn:turn(cam,atan2(o.watch.x-g.position.x,o.watch.z-g.position.z)),head:[max(-.3,min(.18,(.7-o.watch.y)*.22)),0,sin(t*2.2)*.05],armL:REST,armR:REST}:({head:[0,sin(t*.9)*.22,sin(t*1.3)*.05],armL:[.298,-.313,.03],armR:[.298,-.313,.03]})},
  };
  // ---- 進み方：walk 歩く → hop 乗る → do する → down おりる ----
  const NEED={sofa:'sofa',tea:'table',desk:'desk',nook:'nook',flowers:'flowers',trophy:'trophy',stars:'mobile',shelf:'shelf',sun:'window',sleep:'bed',fridge:'fridge',kitchen:'kitchen',tv:'tv',washer:'washer',door:'door',steps:'steps',out:'door'};
  const more=ext?.({B,at,top,pop,every,win,ease,mix,turn,hold,put,SITLEG,seatY,facing,ground,o,S,get sp(){return sp},get cam(){return cam}});if(more){Object.assign(A,more.A);Object.assign(NEED,more.NEED)}
  let act='rest',ph='do',t=0,wt=0,line=[],sp={near:g.position,r:cam},shut=0,hop=null,next=null,hi=0,face=cam,blink=2,extra=0,bake=1;
  g.position.set(me[0],0,me[1]);g.rotation.y=cam;foot=g.position.clone();survey();{const[x,z]=snap(...me);g.position.set(x,0,z);foot.copy(g.position)}sp={near:g.position.clone(),r:cam};
  const log=[];
  // 行き先を決める。行けない時は null
  const find=(name,goal)=>{if(!A[name]||NEED[name]&&!ar.has(NEED[name]))return null;const c=goal?{near:[goal],r:cam}:A[name].spot(),n=choose(c.near,name==='rest'||name==='dance'?9:.45);return n&&{...c,near:n.setY(0),r:n.r??c.r}};
  const calmDown=()=>{act='rest';sp={near:g.position.clone().setY(0),r:cam};ph='do';t=0;bake=1};
  const begin=(name,goal)=>{foot.copy(g.position);const f=find(name,goal),p=f&&path([g.position.x,g.position.z],[f.near.x,f.near.z]);if(!p){log.push('道なし '+name);calmDown();o.say?.(A.rest.say(),act,ph);return}act=name;sp=f;line=p.slice(1);if(!sp.seat)sp.near=new Vector3(p.at(-1)[0],0,p.at(-1)[1]);ph='walk';t=0;bake=1;o.say?.('とことこ歩いています',act,ph)};
  const go=(name,goal)=>{if(ph==='hop'||ph==='down'){next=[name,goal];return true}
    if(!find(name,goal)){o.say?.('そこまで行けないみたいです',act,ph);return false}
    if(ph==='do'){A[act].off?.();if(sp.seat||adv){const b=sp.near,q=snap(b.x,b.z);hop={a:g.position.clone(),b:new Vector3(q[0],ground(...q),q[1]),r0:g.rotation.y,r1:adv?g.rotation.y:atan2(q[0]-g.position.x,q[1]-g.position.z),lie:sp.lie,st:!!adv};ph='down';t=0;bake=1;next=[name,goal];o.say?.('よいしょ',act,ph);return true}}
    begin(name,goal);return true};
  // 家具が来たら、ぴょんとよける
  const lying=()=>!!sp.lie&&ph==='do';
  // 自分で作った3Dの、背中とこしの部品（羽・しっぽ）と、長い髪の先も、ふとんの中へ
  let inBed=null;const tucked=v=>{if(v===inBed)return;inBed=v;for(const b of[B.chest,B.hip])for(const e of b.children)if(e.userData.own)e.visible=!v;M.hair?.lie?.(v?1:0)};
  const dodge=()=>{if(ph==='hop'||ph==='down'||ph==='do'&&sp.seat||(adv?room(sp.near.x,sp.near.z):room(g.position.x,g.position.z))>-.06)return false;const q=snap(g.position.x,g.position.z);if(hypot(q[0]-g.position.x,q[1]-g.position.z)<.03)return false;if(ph==='do')A[act].off?.();hop={a:g.position.clone(),b:new Vector3(q[0],ground(...q),q[1]),r0:g.rotation.y,r1:g.rotation.y};ph='down';t=0;bake=1;next=['rest'];o.say?.('おっとっと',act,ph);return true};
  const poke=()=>{if(!hi)hi=2.2;pop('heart',lying()?at(NEED[act],0,1.25,-.35):top(0,2.7,.2),[0,.3,.05])};
  function start(){ph='do';t=0;bake=1;A[act].on?.();o.say?.(A[act].say(),act,ph)}
  // 写真のポーズ：カメラのほうを見る。床に立っている時は体ごと、家具で何かしている時は顔だけ
  const posed=p=>{const v=o.eye,free=act==='rest'||act==='dance';if(!v)return p;const w=atan2(v.x-g.position.x,v.z-g.position.z),d=hypot(v.x-g.position.x,v.z-g.position.z);p={...p};if(free){p.turn=turn(sp.r,w);p.live=0;p.side=0}
    const y=max(-.8,min(.8,turn(g.rotation.y,w))),up=-min(.32,atan2(v.y-g.position.y-.85,d)*.55);shut=0;joy=o.pose==='cheer'&&(free||act==='sofa')?1:0;gape=o.pose==='cheer'||o.pose==='wave'?1:null;p.head=[up,y,o.pose==='tilt'?.30:0];
    if(free||act==='sofa'){if(o.pose==='wave'){p.armL=[.42,.12+sin(t*9)*.10,.12];p.armR=REST;p.head[2]=.10}if(o.pose==='cheer'){p.armL=p.armR=[.36,.29+sin(t*6)*.02,.04];p.chest=[-.05,0,0]}if(o.pose==='tilt'){p.armL=p.armR=REST;p.chest=[0,0,.05]}if(act==='rest'&&o.pose==='look')p.armL=p.armR=REST}return p};
  function step(dt){
    t+=dt;shut=0;joy=0;gape=null;const air=ph==='hop'||ph==='down';let p={},k=1-exp(-dt*11),y=ground(g.position.x,g.position.z),lift=0,moved=false,base=0;
    if(ph!=='do')adv=0;if(ph!=='hop'&&!(ph==='do'&&(sp.seat||adv))&&!air)foot.copy(g.position);
    if(ph==='walk'){
      wt+=dt;moved=true;let left=.92*dt;
      while(left>0&&line.length){const[x,z]=line[0],dx=x-g.position.x,dz=z-g.position.z,d=hypot(dx,dz);if(d>1e-4)face=atan2(dx,dz);if(d<=left){g.position.x=x;g.position.z=z;left-=d;line.shift()}else{const slow=max(.35,cos(turn(g.rotation.y,face)));g.position.x+=dx/d*left*slow;g.position.z+=dz/d*left*slow;left=0}}
      g.rotation.y+=turn(g.rotation.y,face)*(1-exp(-dt*9));
      const w=wt*11.5,s=sin(w);lift=abs(cos(w))*.028;p={legL:[s*.55,0,0],legR:[-s*.55,0,0],armL:[.32,-.28,-s*.20],armR:[.32,-.28,s*.20],hip:[0,0,s*.045],head:[.02,0,-s*.05],chest:[.04,0,0]};
      if(!line.length){if(sp.seat){hop={a:g.position.clone(),b:sp.seat,r0:g.rotation.y,r1:sp.r,lie:sp.lie};ph='hop';t=0;A[act].hop?.()}else start()}
    }else if(ph==='hop'||ph==='down'){
      moved=true;const u=min(1,t/.62),e=ease(u);g.position.lerpVectors(hop.a,hop.b,e);y=g.position.y;lift=sin(PI*u)*.26;g.rotation.y=hop.r0+turn(hop.r0,hop.r1)*e;
      const fold=ph==='hop'?ease((u-.35)/.6):1-ease(u/.6),sit=hop.lie||hop.st?0:fold;g.rotation.x=hop.lie?-PI/2*fold:0;gape=.6;p={legL:[-1.42*sit,.1,0],legR:[-1.42*sit,-.1,0],armL:[.42,.02,.12],armR:[.42,.02,.12]};
      if(u>=1){if(ph==='hop'){start();if(next){const n=next;next=null;go(...n)}}else{const n=next??['rest'];next=null;begin(...n)}}
    }else{
      const a=A[act];p=a.pose.call(a,t,dt)??{};if(p.joy!==undefined)joy=p.joy;if(p.shut)shut=1;if(p.gape!==undefined)gape=p.gape;if(o.pose&&!sp.lie)p=posed(p);if(o.freeze&&act==='rest'){p={armL:REST,armR:REST};joy=0;shut=0;gape=null;hi=0;chat=0;blink=1}g.rotation.x=sp.lie?-PI/2:p.tip??0;if(sp.seat)y=sp.seat.y;lift=p.lift??0;y+=base=p.base??0;
      g.rotation.y+=turn(g.rotation.y,sp.r+(p.turn??0))*(1-exp(-dt*(p.live?30:10)));
      const sd=p.side??0;const fo=adv=p.fore??0;g.position.x=(sp.seat??sp.near).x+cos(sp.r)*sd+sin(sp.r)*fo;g.position.z=(sp.seat??sp.near).z-sin(sp.r)*sd+cos(sp.r)*fo;
      if((o.auto||a.once)&&t>a.dur&&!next)go(o.auto?(a.then&&find(a.then)?a.then:pick()):'rest');
    }
    if(hi>0){hi=max(0,hi-dt);shut=0;joy=1;gape=1;if(ph==='do'&&!sp.lie&&!Object.keys(hold).some(n=>hold[n].visible)){p={...p,armL:[.42,.10+sin(t*11)*.11,.12]};if(!sp.seat)lift+=abs(sin(hi*7))*.10*min(1,hi)}}
    g.position.y=mix(g.position.y-extra,y,air?1:k);extra=lift;g.position.y+=lift;
    wear(p,k);
    const fz=o.freeze&&ph==='do'&&act==='rest';if(!fz)still+=dt;const br=fz?0:sin(still*1.9);B.chest.scale.set(1+br*.008,1+br*.010,1+br*.014);{const q=M.K?.hs||1;B.head.scale.set(q/(1+br*.008),q/(1+br*.010),q/(1+br*.014))}
    M.sway(still,lift,ph==='walk'?sin(wt*11.5):0);if(M.tail)M.tail.visible=!lying();tucked(lying()||!!o.dip); // しっぽは、ふとんやお湯の中へ
    blink-=dt;if(blink<-.16)blink=2+Math.random()*3.2;{chat=max(0,chat-dt);const to=chat>0&&!shut?talk(still):gape??(shut?0:M.base),v=M.open+(to-M.open)*(1-exp(-dt*20));M.say(abs(v-to)<.004?to:v)}
    M.swap(joy?'joy':shut&&M.eyes[0].scale.y<.022?'nap':0);const c=shut?.10:blink<0?max(.09,abs(blink+.08)/.08):1;M.eyes.forEach(e=>{e.scale.y+=((M.K.tall||.098)*c-e.scale.y)*(shut?k:1)});
    // 足もとのかげ
    const gy=sp.seat&&ph==='do'?sp.seat.y+.25*S:ground(g.position.x,g.position.z)+base;FT.position.set(g.position.x,gy+min(0,lift)+.007,g.position.z);FT.rotation.z=g.rotation.y;FT.scale.setScalar(S*1.25*(1-min(.5,max(0,lift)*1.6)));FT.visible=!(ph==='hop'||ph==='down'||lying());
    flyers(dt);
    const bk=bake;bake=0;return{moved:moved||lift>.01||!!p.turn||!!p.side,bake:bk&&(ph==='do'?'with':'without')};
  }
  const bag={morn:{door:3,kitchen:4,fridge:1,washer:3,sleep:1,sun:6,tea:4,flowers:4,desk:1,nook:1,shelf:2,dance:2},day:{door:3,kitchen:2,fridge:3,tv:3,washer:3,sleep:1,sun:1,sofa:2,tea:3,desk:3,nook:2,flowers:3,trophy:2,stars:2,shelf:2,dance:2},eve:{door:2,kitchen:5,fridge:1,tv:4,sun:2,sofa:3,tea:3,desk:2,nook:3,flowers:1,trophy:1,stars:2,shelf:2,dance:2},night:{door:1,tv:3,fridge:2,sleep:9,sun:2,sofa:3,tea:2,desk:3,nook:3,stars:2,shelf:1}};
  const pick=()=>{const T=o.morn?'morn':o.night===1?'night':o.night?'eve':'day',b={...(!more||more.mix)&&bag[T],...more?.bag[T]};if(act!=='rest')for(const k of o.motes||[])b[k]=.7;if(!more&&o.portal){b.out=.6;b.steps=.5}if(o.stay?.())b.out=b.steps=0;delete b[act];for(const k in b)if(!find(k))delete b[k];let r=Math.random()*Object.values(b).reduce((a,v)=>a+v,0);for(const k in b)if((r-=b[k])<0){if(k==='out'){const u=Math.random();o.dest=more?null:u<(o.night?.7:.35)?'bath':o.den?.()&&u<(o.night?.85:.65)?'den':'yard'};return k}return'rest'};
  // 今の置き方で、行けない場所の名前
  const lost=()=>Object.keys(NEED).filter(k=>ar.has(NEED[k])&&!find(k));
  const OWN={bed:'sleep',sofa:'sofa',lamp:'sofa',table:'tea',snack:'tea',stool:'tea',stool2:'tea',desk:'desk',chair:'desk',nook:'nook',yarn:'nook',flowers:'flowers',trophy:'trophy',chest:'trophy',mobile:'stars',plant:'stars',window:'sun',shelf:'shelf',frame:'shelf',rug:'dance',fridge:'fridge',kitchen:'kitchen',tv:'tv',washer:'washer',door:o.portal?'out':'door',steps:'steps',...more?.OWN};
  // ほかの場所へ行く時・もどってきた時
  const leave=()=>{if(ph==='do')A[act].off?.();for(const k in hold)hold[k].visible=false;for(const q of pool)q.s.visible=false;sp={near:g.position.clone().setY(0),r:cam};act='rest';ph='do';hop=next=null;line=[];hi=0;tucked(false)};
  const enter=(x,z,r=cam)=>{grip();survey();const q=snap(x,z);g.position.set(q[0],0,q[1]);g.rotation.set(0,r,0);foot.copy(g.position);sp={near:g.position.clone(),r};act='rest';ph='do';t=0;hop=next=null;line=[];extra=0;bake=1};
  return{grip,leave,enter,get cam(){return cam},look(a){cam=a;if(act==='rest'||act==='dance'){sp.r=a;bake=1}},get lying(){return lying()},at,lost,dodge,find,NEED,step,go,poke,pick,survey,path,room,solid,log,A,OWN,bx,snap,bake(){bake=1},talk(s=1.6){chat=s},wink(){if(shut)return;blink=max(blink,1);M.eyes.forEach(e=>{e.scale.y=.098})},get act(){return act},get phase(){return ph},get t(){return t},get spot(){return sp},say:()=>ph==='do'?A[act].say():null};
}
