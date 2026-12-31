// 仕立ての道具：服どうしで使い回す、くつ・ズボンの絵・ワッペンなど。長さは body.js と同じ
import {Vector3,BufferGeometry,Float32BufferAttribute,Mesh} from 'three';
import {BASE as P,ell,smin} from './body.js';
import {step,smax,ARM} from './cloth.js';
const {sin,cos,abs,min,max,hypot,PI,sqrt}=Math;
export const rgb=h=>[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});
// 腕にそった線を、絵の座標で。u＝肩からの長さ、v＝腕のまん中から上（＋）下（−）
export const arm=(s,u,v)=>{const l=hypot(ARM.dir[0],ARM.dir[1]),x=ARM.dir[0]/l,y=ARM.dir[1]/l;return[((ARM.a[0]+x*u-y*v)*s).toFixed(4),(ARM.a[1]+y*u+x*v).toFixed(4)].join(' ')};
export const cuff=(s,a,b,w=.30)=>`M${arm(s,a,-w)}L${arm(s,b,-w)}L${arm(s,b,w)}L${arm(s,a,w)}Z`,lines=(n,f)=>Array.from({length:n},(_,i)=>f(i));
export const armRib=(s,a,b)=>lines(17,i=>`M${arm(s,a,-.24+i*.03)}L${arm(s,b,-.24+i*.03)}`),upRib=(y0,y1,n=48)=>lines(n,i=>{const t=(i+.5)/n*PI-PI/2,x=sin(t)*.60;return`M${x.toFixed(4)} ${y0}L${x.toFixed(4)} ${y1}`});
// しわ：ひじ・ひざ・すそのたるみ
export const fold=(y,z,p=0)=>.006*sin(y*46+z*7+p)*step(.02,.2,abs(z)+.05);
// くつ。c 本体、so 底、toe つま先、lace ひも、band 底の下の色、side 横の線
export function sneaker(K,{c,so='#f6f3ec',toe,lace='#ffffff',band,in:inn='#d8d3c8',side,dark}){const[C,TO,IN,SI,DK]=[c,toe||c,inn,side||c,dark||c].map(rgb),F=(x,y,z)=>{const zz=z-.072;return max(smin(ell(x,y-.085,zz,.198,.155,.262),ell(x,y-.17,z-.025,.188,.078,.190),.05),y-.222,.02-y)},SO=(x,y,z)=>smax((hypot(x/.212,(z-.072)/.280)-1)*.235,abs(y-.030)-.032,.022);
  const lm=K.mat(lace,.75),sm=K.mat(so,.6),bm=band&&K.mat(band,.5);for(const s of[1,-1]){const g=K.group(),m=K.solid(F,[-.24,-.01,-.24],[.48,.26,.62],.0145,(x,y,z,nz)=>{const zz=z-.072;if(y>.214)return IN;if(zz>.150&&y<.128)return TO;if(abs(x)<.060&&zz>.02)return DK;return side&&abs(x)>.10&&abs(zz-.05-(y-.12)*.6)<.020?SI:C});
    const w0=r=>K.solid(SO,[-.25,-.03,-.25],[.50,.13,.66],.017,(x,y,z)=>{const q=hypot(x/.165,(z-.072)/.228);return y<.012&&q<1&&!(abs(z-.072)<.018)?[.62,.61,.60]:[1,1,1]}),so1=w0();so1.material=sm;sm.vertexColors=true;g.add(m,so1);if(bm){bm.vertexColors=true;const b=w0();b.material=bm;b.scale.set(1.012,.45,1.012);b.position.y=-.008;g.add(b)}const T=(x,z,o=.007)=>{let y=.26;for(let i=0;i<50;i++){const d=F(x,y,z);y-=d*.8;if(abs(d)<1e-4)break}return new Vector3(x,y+o,z)};
    for(const z of[.262,.288,.310])g.add(K.tube([T(-.070,z-.006),T(0,z+.004,.012),T(.070,z-.006)],.0115,lm,10,7));
    const a=T(0,.250,.020);for(const k of[-1,1]){g.add(K.tube([a,a.clone().add(new Vector3(k*.040,.026,.012)),a.clone().add(new Vector3(k*.092,.008,.020)),a.clone().add(new Vector3(k*.050,-.008,.022)),a],.0095,lm,18,6));g.add(K.tube([a,a.clone().add(new Vector3(k*.030,-.004,.032)),a.clone().add(new Vector3(k*.058,-.022,.058))],.0088,lm,10,6))}
    g.position.set(P.leg.b[0]*s,0,0);const w=K.group();w.add(g);K.on(s>0?'legL':'legR',w)}}
// ズボンの絵：ポケット・前あき・ぬい目
export const jeans=(E,o)=>{E.all(o.c);E.weave(o.kind||'denim',o.grain??.13);E.sides(b=>{E.line('M0 .62L0 .36',null,0);E.seam('M0 .60C.004 .50 0 .42 0 .30',o.d);for(const s of[-1,1]){E.soft(`M${s*.05} .345C${s*.12} .315 ${s*.2} .33 ${s*.26} .36`,.05,.16);E.soft(`M${s*.10} .235C${s*.18} .215 ${s*.27} .225 ${s*.33} .25`,.035,.13);
    if(!b){E.seam(`M${s*.30} .60C${s*.31} .52 ${s*.38} .47 ${s*.50} .455`,o.d);if(o.st)E.stitch(`M${s*.283} .60C${s*.293} .505 ${s*.37} .452 ${s*.50} .437`,o.st)}else{const q=`M${s*.12} .56L${s*.34} .56L${s*.335} .42L${s*.23} .385L${s*.125} .42Z`;E.seam(q,o.d);if(o.st)E.stitch(q,o.st)}}});};
export const mic=(E,X,Y,k,a,b)=>{const q=new Path2D;q.ellipse(X,Y+.030*k,.026*k,.034*k,0,0,7);E.fill(q,a,.5);for(const d of[.045,.030,.015])E.line(`M${X-.018*k} ${Y+d*k}L${X+.018*k} ${Y+d*k}`,b,.004*k);E.line(`M${X-.040*k} ${Y+.030*k}C${X-.040*k} ${Y-.022*k} ${X+.040*k} ${Y-.022*k} ${X+.040*k} ${Y+.030*k}M${X} ${Y-.010*k}L${X} ${Y-.042*k}M${X-.024*k} ${Y-.044*k}L${X+.024*k} ${Y-.044*k}`,a,.010*k,{lift:.5})};
export const c_fade=(E,X,Y,a,b,col,al)=>{const c=E.c;for(let i=8;i;i--){const q=new Path2D;q.ellipse(X,Y,a*i/8,b*i/8,0,0,7);c.globalAlpha=al/5;c.fillStyle=col;c.fill(q)}c.globalAlpha=1};
// 面 f(u,v)→点 に、厚みをつけた布きれ（えりなど）
export function patch(K,U,V,f,th,m){const p=[],ix=[],n=U+1,O=n*(V+1),nor=[],a=new Vector3,b=new Vector3;for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){const u=i/U,v=j/V,q=f(u,v),e=.02,x=f(min(1,u+e),v).sub(f(max(0,u-e),v)),y=f(u,min(1,v+e)).sub(f(u,max(0,v-e)));x.cross(y).normalize();if(x.dot(new Vector3(q.x,.2,q.z))<0)x.negate();const k=th*sqrt(max(.02,1-max(abs(u*2-1),abs(v*2-1))**6));p.push([q.clone().addScaledVector(x,k),q.clone().addScaledVector(x,-k*.4)])}
  const s=(f(1,.5).sub(f(0,.5))).cross(f(.5,1).sub(f(.5,0))).dot(new Vector3(f(.5,.5).x,.2,f(.5,.5).z))>0;const G=new BufferGeometry,A=[...p.map(q=>q[0]),...p.map(q=>q[1])].flatMap(q=>q.toArray()),t=(a,b,c,r)=>r?ix.push(a,b,c):ix.push(a,c,b);for(let k=0;k<2;k++)for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=k*O+j*n+i,r=s===(k===0);t(a,a+1,a+n,r);t(a+1,a+n+1,a+n,r)}
  const E=[];for(let i=0;i<U;i++)E.push([i,i+1]);for(let j=0;j<V;j++)E.push([j*n+U,(j+1)*n+U]);for(let i=U;i>0;i--)E.push([V*n+i,V*n+i-1]);for(let j=V;j>0;j--)E.push([j*n,(j-1)*n]);for(const[a,b]of E){t(a,a+O,b,s);t(b,a+O,b+O,s)}
  G.setAttribute('position',new Float32BufferAttribute(A,3));G.setIndex(ix);G.computeVertexNormals();return new Mesh(G,m)}
