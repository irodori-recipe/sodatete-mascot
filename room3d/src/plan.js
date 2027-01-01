// 家具の足もとの形と、「置ける・置けない」のきまり。もようがえ（arrange.js）と、めめの道さがし（life.js）の両方で使う
import {Box3,Matrix4} from 'three';
const {sin,cos,hypot,max,min,abs,PI}=Math;
export const NAME={rug:'ラグ',sofa:'ソファ',table:'お茶のテーブル',shelf:'本棚',window:'窓',frame:'額の絵',lamp:'フロアランプ',plant:'観葉植物',trophy:'トロフィー棚',mobile:'星のモビール',chest:'チェスト',desk:'配信デスク',chair:'いす',stool:'赤いスツール',stool2:'白いスツール',nook:'絵本コーナー',bed:'ベッド',yarn:'毛糸のかご',flowers:'お花の木箱',fridge:'冷蔵庫',kitchen:'キッチン',tv:'テレビ',washer:'洗濯機',door:'扉',pendant:'ペンダントライト',chandelier:'シャンデリア',planter:'吊るす植物'};
export const OPT={fridge:1,kitchen:1,tv:1,washer:1,door:1,pendant:1,chandelier:1,planter:1}; // えらんで置く家具。はじめは「しまった家具」に入っている
export const WALL={window:1,frame:1,trophy:1,mobile:1,door:1},STAND={door:1},CEIL={pendant:1,chandelier:1,planter:1},FLAT={rug:1},LOW={rug:1,nook:1},ON={snack:'table'};
// STAND＝壁の家具のうち、床に立つ物（高さは変えない）。CEIL＝天井から吊るす物（めめは下を通れる）
// 丸い物の半径（置く時・めめがよける時）
const ROUND={table:[.56,.56],stool:[.23,.22],stool2:[.23,.22],lamp:[.27,.20],plant:[.36,.27],yarn:[.23,.22],chair:[.25,.25],pendant:[.27,.27],chandelier:[.56,.56],planter:[.30,.30]};
const OVAL={rug:[1.5,1.05],nook:[.76,.60]};
export const HIGH=2.95; // 天井
// 壁の家具がどの面にあるか。0 奥・1 左・2 手前・3 右
export const side=r=>((Math.round(r/(PI/2))%4)+4)%4;

export function plan(it,{W,D}){
  const box={},inv=new Matrix4,m4=new Matrix4,b=new Box3;
  for(const k in it){const g=it[k],q=box[k]=new Box3;g.updateMatrixWorld(true);inv.copy(g.matrixWorld).invert();
    g.traverse(m=>{if(m.isMesh&&!m.material.transparent){m.geometry.boundingBox??m.geometry.computeBoundingBox();q.union(b.copy(m.geometry.boundingBox).applyMatrix4(m4.multiplyMatrices(inv,m.matrixWorld)))}})}
  // 足もとの形（多角形）。p=[x,y,z,向き]
  const ring=(a,b,n)=>Array.from({length:n},(_,i)=>[cos(i/n*2*PI)*a,sin(i/n*2*PI)*b]);
  const flat=Object.fromEntries(Object.keys(it).map(k=>{const q=box[k];return[k,ROUND[k]?ring(ROUND[k][0],ROUND[k][0],16):OVAL[k]?ring(...OVAL[k],24):[[q.min.x,q.min.z],[q.max.x,q.min.z],[q.max.x,q.max.z],[q.min.x,q.max.z]]]}));
  const full=Object.fromEntries(Object.keys(it).map(k=>{const q=box[k];return[k,ROUND[k]||OVAL[k]?flat[k]:[[q.min.x,q.min.z],[q.max.x,q.min.z],[q.max.x,q.max.z],[q.min.x,q.max.z]]]}));
  full.plant=[[box.plant.min.x,box.plant.min.z],[box.plant.max.x,box.plant.min.z],[box.plant.max.x,box.plant.max.z],[box.plant.min.x,box.plant.max.z]];
  const part=Object.fromEntries(Object.keys(it).map(k=>[k,[{f:flat[k],a:box[k].min.y,b:box[k].max.y}]]));
  {const q=box.desk;part.desk=[{f:flat.desk,a:q.min.y,b:.80},{f:[[q.min.x,-.20],[q.max.x,-.20],[q.max.x,q.max.z],[q.min.x,q.max.z]],a:.80,b:q.max.y}]}
  const spin=(L,[x,,z,r])=>{const c=cos(r),s=sin(r);return L.map(([u,v])=>[x+u*c+v*s,z-u*s+v*c])};
  const cross=(A,B)=>{for(const[P,Q]of[[A,B],[B,A]])for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length],nx=a[1]-c[1],nz=c[0]-a[0];let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const p of P){const d=p[0]*nx+p[1]*nz;a0=min(a0,d);a1=max(a1,d)}for(const p of Q){const d=p[0]*nx+p[1]*nz;b0=min(b0,d);b1=max(b1,d)}const e=.004*hypot(nx,nz);if(a1<=b0+e||b1<=a0+e)return false}return true};
  // お部屋からはみ出さないところへ
  const keep=(k,p)=>{p=[...p];if(CEIL[k])p[1]=HIGH;
    if(WALL[k]){const q=box[k],i=side(p[3]),x=i&1,L=x?D:W,n=i===1||i===2,u=max(-L/2-(n?-q.max.x:q.min.x)+.03,min(L/2-(n?-q.min.x:q.max.x)-.03,x?p[2]:p[0]));p[1]=STAND[k]?0:max(.20-q.min.y,min(HIGH-.02-q.max.y,p[1]));return x?[i===1?-W/2:W/2,p[1],u,i===1?PI/2:-PI/2]:[u,p[1],i?D/2:-D/2,i?PI:0]}
    let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[x,z]of spin(full[k],p)){x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)}
    p[0]+=max(0,-W/2+.02-x0)-max(0,x1-W/2+.01);p[2]+=max(0,-D/2+.02-z0)-max(0,z1-D/2+.01);return p};
  const inside=(k,p)=>{const q=keep(k,p);return hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2])<1e-6};
  // ぶつかっている家具の名前（なければ null）
  const hit=(k,p,P,skip={})=>{if(FLAT[k])return null;const A=part[k].map(u=>({f:spin(u.f,p),a:p[1]+u.a,b:p[1]+u.b}));
    for(const n in P){if(n===k||FLAT[n]||skip[n]||ON[n])continue;const q=P[n];for(const u of part[n]){const lo=q[1]+u.a+.01,hi=q[1]+u.b-.01;let F=null;for(const v of A)if(v.b>lo&&hi>v.a&&cross(v.f,F??=spin(u.f,q)))return n}}return null};
  // 机は、天板から上（画面やマイク）が下より少し手前。上と下を分けて調べる
  // いちばん近い、置けるところ。ok=置けるかどうか
  const near=(k,p,ok,far=1.4)=>{p=keep(k,p);if(ok(p))return p;for(let d=.05;d<=far;d+=.05){const n=max(8,Math.round(d*40));for(let i=0;i<n;i++){const a=i/n*2*PI,q=[...p];if(WALL[k]){q[1]+=sin(a)*d;if(side(p[3])&1)q[2]+=cos(a)*d;else q[0]+=cos(a)*d}else{q[0]+=cos(a)*d;q[2]+=sin(a)*d}if(inside(k,q)&&ok(q))return q}}return null};
  // その点から家具までのあき（めめがよける時）
  const gap=(k,p,x,z)=>{const c=cos(p[3]),s=sin(p[3]),dx=x-p[0],dz=z-p[2],u=dx*c-dz*s,v=dx*s+dz*c;if(ROUND[k])return hypot(u,v)-ROUND[k][1];const q=box[k],i=k==='nook'?.14:0;return hypot(max(q.min.x+i-u,0,u-q.max.x+i),max(q.min.z+i-v,0,v-q.max.z+i))};
  const over=(k,p,x,z)=>{const c=cos(p[3]),s=sin(p[3]),dx=x-p[0],dz=z-p[2],[a,b]=OVAL[k];return hypot((dx*c-dz*s)/a,(dx*s+dz*c)/b)<1};
  return{box,flat,spin,cross,keep,inside,hit,near,gap,over};
}
