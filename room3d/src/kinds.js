// 相棒の種類。体の形と骨はみんな同じ（body.js）。ちがうのは、色・もよう・顔の部品・耳・しっぽだけ。だから服と動きは、だれでも同じものが使える
// 長さは body.js と同じ（1 = 絵の100ピクセル、足の裏が0）。p(x,y)＝正面から見たその場所の、表面の点
import {Group,Mesh,MeshPhysicalMaterial,Color,Vector3,Quaternion,CatmullRomCurve3,TubeGeometry,SphereGeometry,BufferAttribute,CanvasTexture,SRGBColorSpace} from 'three';
import {ell,smin,solid} from './body.js';
const {hypot,max,min,abs,sin,cos,PI}=Math,DOT=[1,.97,.95];
// lt とじた目の線（暗い色の子は明るい線）
// c 体／b おなか [色,y,横,縦]／m 口のまわり／in 耳の中／ear 耳の外／ey 目／ln 口の線／dark 暗い色の子
const BEAR={ear:'round',tail:'bear',er:[.60,2.385,.235,.145]},HAM={ear:'round',tail:'ham',er:[.60,2.42,.245,.13],puff:[.60,1.50,.10,.285,.265,.32],chk:[.60,1.545]},RAB={ear:'long',tail:'rab'},CAT={ear:'cat',nose:'cat',tail:'cat'},PEN={beak:1,b:['#f8f8f6',.64,.345,.39]},SHEEP={wool:1};
export const KINDS={
  'jolly-green':{leaf:1,c:'#c1df96'},
  'bear-darkbrown':{...BEAR,c:'#66422b',in:'#8d6248',m:'#ae8a72',dark:1,ln:'#2a1408',lt:'#23100a'},'bear-honey':{...BEAR,c:'#e8b462',in:'#b88628',m:'#f6eac6',b:['#f6eac6',.73,.29,.33]},'bear-white':{...BEAR,c:'#f5f4f0',in:'#f3d9da'},
  'cat-black':{...CAT,c:'#2a2a2b',in:'#7a4356',dark:1,ln:'#a39c98',lt:'#cfc6c0',wh:'#8d8d8d'},'cat-orange':{...CAT,c:'#eda455',in:'#f3a09c',st:'#965a2a',wh:'#fff4e2'},'cat-white':{...CAT,c:'#f5f5f2',in:'#f4b0b6',wh:'#a2a2a2'},
  'dog-black':{ear:'cat',nose:'dog',tail:'curl',c:'#2d2c2b',in:'#f0e0bd',b:['#f4e8d4',.59,.335,.50],dark:1,ln:'#6d4a38',lt:'#cdbfae'},'dog-brown':{ear:'flop',nose:'only',tail:'twist',c:'#b07a4d',ec:'#a5703f'},'dog-cream':{ear:'flop',nose:'dog',tail:'fluff',c:'#f5e7d2',ec:'#f0dcbd'},
  'hamster-gray':{...HAM,c:'#a3a29f',oc:'#6c6a68',in:'#eda5ad',pc:'#c8c7c5',b:['#c8c7c5',.63,.335,.375]},'hamster-tan':{...HAM,c:'#ddb287',in:'#e9aaaa',b:['#f5e9d8',.63,.335,.375]},'hamster-white':{...HAM,c:'#f6f6f4',in:'#f7d6d7'},
  'penguin-navy':{...PEN,c:'#27436d',dark:1,lt:'#d5dceb'},'penguin-pink':{...PEN,c:'#f5c0c4'},'penguin-sky':{...PEN,c:'#9bc2e2'},
  'rabbit-brown':{...RAB,c:'#d1a883',in:'#f0adb0',b:['#f3dfc6',.68,.30,.35]},'rabbit-gray':{...RAB,c:'#bcbdba',in:'#edb0b6',b:['#d4d4d2',.68,.30,.35]},'rabbit-pink':{...RAB,c:'#f6dfe1',in:'#f1acb8'},
  'sheep-gray':{...SHEEP,c:'#a09f9d',face:'#f6e8d5',ec:'#93928f'},'sheep-pink':{...SHEEP,c:'#f3bcc3',face:'#f6e8d5',ec:'#f4c3c6'},'sheep-white':{...SHEEP,c:'#f6f5f1',face:'#f5e6d2',ec:'#f5e8d6'},
  'iromaru-rainbow':{ear:'iro',c:'#fcefd8',ey:'#6e2e22',ln:'#7a3428',eye:[.285,1.735],smile:1,curl:1},
};
const rgb=h=>new Color(h).toArray(),at=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),step=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
export const fur=(o={})=>new MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.58,clearcoat:.14,clearcoatRoughness:.45,...o});
// 体の色ともよう。正面（左半分）と背中（右半分）の絵を1まいに描いて、体に前後から映す
export const SKIN={w:1.9,h:2.7,y:-.06};
export function paint(K){if(!K.b&&!K.m&&!K.st&&!K.pc&&!K.face&&!K.smile&&!K.draw)return null;const u=360,W=SKIN.w*u,H=SKIN.h*u,c=document.createElement('canvas');c.width=W*2;c.height=H;const x=c.getContext('2d');x.fillStyle=K.c;x.fillRect(0,0,W*2,H);
  const side=(s,f)=>{x.save();x.beginPath();x.rect(s*W,0,W,H);x.clip();x.setTransform(u,0,0,-u,(s+.5)*W,H+SKIN.y*u);f();x.restore()},el=(X,Y,a,b,col,soft=.012)=>{x.save();x.filter=soft&&'filter'in x?`blur(${soft*u}px)`:'none';x.fillStyle=col;x.beginPath();x.ellipse(X,Y,a,b,0,0,7);x.fill();x.restore()};
  // しま：先が細い筆の線
  const bar=(X,Y,X2,Y2,w,cy=0)=>{x.fillStyle=K.st;x.beginPath();const n=14,L=[],R=[];for(let i=0;i<=n;i++){const t=i/n,q=1-t,mx=(X+X2)/2,my=(Y+Y2)/2+cy,px=q*q*X+2*q*t*mx+t*t*X2,py=q*q*Y+2*q*t*my+t*t*Y2,dx=2*q*(mx-X)+2*t*(X2-mx),dy=2*q*(my-Y)+2*t*(Y2-my),l=hypot(dx,dy)||1,h=w/2*Math.pow(max(0,1-Math.pow(t,3)),.6);L.push([px-dy/l*h,py+dx/l*h]);R.unshift([px+dy/l*h,py-dx/l*h])}L.concat(R).forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fill()};
  side(0,()=>{if(K.face)el(0,1.70,.80,.57,K.face,0);if(K.pc)for(const s of[-1,1])el(.66*s,1.50,.27,.27,K.pc,.02);if(K.b)el(0,K.b[1],K.b[2],K.b[3],K.b[0]);if(K.m)el(0,1.585,.235,.18,K.m);
    if(K.smile){for(const s of[-1,1]){el(.50*s,1.575,.145,.115,'#f9bd9c',.004);x.strokeStyle='#ee8468';x.lineWidth=.018;x.lineCap='round';for(const d of[-.055,0,.055]){x.beginPath();x.moveTo(.50*s+d-.018,1.545);x.lineTo(.50*s+d+.018,1.605);x.stroke()}}}});
  // もらった相棒：顔の色づけと、服の下に着ているもの。draw(絵を描く道具, まるを描く, 0=前 1=うしろ)
  if(K.draw)for(const s of[0,1])side(s,()=>K.draw(x,el,s));
  if(K.st)for(const s of[0,1])side(s,()=>{for(const[X,Y,w]of[[-.20,2.20,.115],[0,2.13,.125],[.20,2.20,.115]])bar(X*1.12,2.68,X,Y,w);
    for(const m of[-1,1]){for(const[Y,l,w]of[[1.98,.17,.085],[1.80,.22,.095],[1.62,.18,.085]])if(!s||Y!==1.62)bar(m*.90,Y-.01,m*(.80-l),Y+.015,w);for(const[Y,X,w]of[[.72,.24,.08],[.55,.22,.08],[.36,.27,.075],[.19,.27,.07]])bar(m*.56,Y-.02,m*X,Y,w);for(const[Y,l]of[[.97,.10],[.86,.10]])bar(m*.72,Y-.10,m*(.42+l*.2),Y+.02,.06)}
    if(s)for(const Y of[1.02,.84,.66,.48]){bar(-.02,Y,.30,Y+.03,.085);bar(.02,Y,-.30,Y+.03,.085)}else for(const[Y,l]of[[1.03,.27],[.91,.21]]){bar(-.02,Y-.025,l,Y+.02,.06,-.01);bar(.02,Y-.025,-l,Y+.02,.06,-.01)}});
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return t}
// 耳。根もとを軸にゆれるように、入れ物(Group)に入れて返す
const lobe=(rx,ry,rz,dent=.55)=>(x,y,z)=>{const a=ell(x,y,z,rx,ry,rz),b=ell(x,y*1.0+ry*.06,z-rz*1.05,rx*.72,ry*.78,rz*dent*1.6);return-smin(-a,b,rz*.5)};
const tri=(x,y,P)=>{let d=1e9,s=1;for(let i=0;i<3;i++){const[a,b]=P[i],[c,e]=P[(i+1)%3],X=c-a,Y=e-b,t=max(0,min(1,((x-a)*X+(y-b)*Y)/(X*X+Y*Y)));d=min(d,hypot(x-a-X*t,y-b-Y*t));if((X*(y-b)-Y*(x-a))<0)s=-1}return-s*d};
// 耳のもようの絵。うらがわの点は耳のふちの色に送って、表だけに出す
function stripes(G,rx,ry,s,base,L){const W=256,H=Math.round(W*ry/rx),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),u=W/2/(rx*1.2);x.fillStyle=base;x.fillRect(0,0,W,H);x.translate(W/2,H/2);x.scale(u,-H/2/(ry*1.2));x.lineCap='round';x.lineWidth=.088;
  L.forEach((k,j)=>{const w=[.085,.105,.105,.085][j],X=[.02,0,-.01,-.03][j]*s,Y=.255-j*.155;x.strokeStyle=k;x.beginPath();x.moveTo(X-w,Y+w*.22*s);x.lineTo(X+w,Y-w*.22*s);x.stroke()});
  const p=G.attributes.position,n=G.attributes.normal,uv=[];for(let i=0;i<p.count;i++){let X=p.getX(i)/(rx*1.2),Y=p.getY(i)/(ry*1.2);if(n.getZ(i)<.05){const q=max(1,.90/(hypot(X,Y)||1));X*=q;Y*=q}uv.push(X/2+.5,Y/2+.5)}
  G.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2));const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;G.userData.m=fur({map:t})}
function ears(K){const c=rgb(K.oc||K.c),n=rgb(K.in||K.c),e=rgb(K.ec||K.c),out=[],mt=fur(),add=(s,G,p,q,k)=>{const g=new Group,m=new Mesh(G,mt);m.castShadow=m.receiveShadow=true;g.position.set(p[0]*s,p[1],p[2]);m.position.set(q[0]*s,q[1],q[2]);g.add(m);g.userData={s,k};out.push(g);return m};
  for(const s of[-1,1]){
    if(K.ear==='round'){const[X,Y,r,ri]=K.er,G=solid(lobe(r,r,r*.48),[-r*1.2,-r*1.2,-r*.7],[r*2.4,r*2.4,r*1.4],.016,(x,y,z,nz)=>at(c,n,nz>.1?1-step(ri-.012,ri+.012,hypot(x,y+r*.10)):0)),m=add(s,G,[X*.86,Y-.16,-.02],[X*.14,.16,0],.05);m.rotation.set(-.08,s*.18,0)}
    if(K.ear==='cat'){const T=[[-.27,-.17],[.165,-.27],[.135,.31]],I=[[-.13,-.12],[.085,-.17],[.095,.19]],f=(x,y,z)=>{const h=max(0,min(1,(y+.2)/.5)),R=.055,a=hypot(max(tri(x*s,y,T)+R,0),max(abs(z+.05*h)-(.085*(1-h)+.012),0))-R,b=ell(x*s-.035,y+.05,z-.13+.05*h,.17,.27,.10);return-smin(-a,b,.03)},G=solid(f,[-.38,-.38,-.24],[.76,.80,.46],.014,(x,y,z,nz)=>at(c,n,nz>.15?1-step(-.012,.012,tri(x*s,y,I)):0)),m=add(s,G,[.42,2.30,0],[.03,.11,.02],.05);m.rotation.set(-.04,s*.20,-s*.04)}
    if(K.ear==='long'||K.ear==='iro'){const i=K.ear==='iro',[rx,ry,rz]=i?[.285,.50,.125]:[.185,.43,.10];
      const G=solid(lobe(rx,ry,rz,.45),[-rx*1.15,-ry*1.1,-rz*1.4],[rx*2.3,ry*2.2,rz*2.8],i?.018:.015,(x,y,z,nz)=>{if(i)return[1,1,1];if(nz<.1)return c;return at(c,n,1-step(.9,1.08,hypot(x/(rx*.52),(y+.06)/(ry*.70))));});if(i)stripes(G,rx,ry,s,K.c,s<0?['#f9525c','#ff9128','#ffd21c','#9ac81e']:['#2fc4b4','#4db6fb','#3b77da','#ad66d2']);
      const m=add(s,G,i?[.31,2.40,-.02]:[.30,2.42,-.02],[i?.09:.085,ry*.84,0],.06);if(i)m.material=G.userData.m;m.rotation.set(-.05,s*.10,-s*(i?.10:.17))}
    if(K.ear==='flop'){const f=(x,y,z)=>{const w=.12+.10*step(-.38,.28,-y);return ell(x,y,z-.05*y*y,w,.49,.085)},G=solid(f,[-.25,-.53,-.12],[.50,1.06,.26],.018,(x,y,z,nz)=>at(c,e,nz>0?.55:.9)),m=add(s,G,[.58,2.26,.04],[.195,-.42,.03],.12);m.rotation.set(.03,s*.50,s*.24)}
    if(K.wool){const f=(x,y,z)=>ell(x,y,z+x*x*.8,.20,.10,.062),G=solid(f,[-.24,-.14,-.14],[.48,.28,.24],.014,(x,y,z,nz)=>at(e,rgb('#efb9b4'),nz>.3?(1-step(.55,1,hypot(x/.15,y/.06)))*.45:0)),m=add(s,G,[.88,1.98,.02],[.15,-.03,0],.08);m.rotation.set(0,s*.25,-s*.22)}}
  return out}
// もこもこの毛：頭のまわりに玉をならべて、顔のところだけあける
function wool(K){const B=[],G=PI*(3-Math.sqrt(5)),face=(x,y)=>hypot(x/.80,(y-1.70)/.60),c=rgb(K.c),d=rgb(K.c).map((v,i)=>v*[.86,.84,.86][i]);
  for(let i=0;i<74;i++){const v=1-(i+.5)/74*2,r=Math.sqrt(1-v*v),a=i*G,j=sin(i*12.9)*43758.5%1,x=cos(a)*r*.80,y=1.80+v*(v>0?.74:.60),z=sin(a)*r*.70;if(z>.22&&face(x,y)<1.02)continue;const h=sin(i*78.2)*9631.7%1;B.push([x+j*.07,y+h*.07,z+(j-h)*.04,.19+.05*j])}
  for(let i=0;i<26;i++){const a=i/26*PI*2,x=cos(a)*.735,y=1.70+sin(a)*(sin(a)>0?.545:.50),k=1-(x/.86)**2-((y-1.8)/(y>1.8?.82:.74))**2;B.push([x,y,.74*Math.sqrt(max(.02,k)),(sin(a)>.3?.135:.10)*(i%2?1.10:.90)])}
  const f=(x,y,z)=>{let m=max(ell(x,y-1.80,z,.86,y>1.8?.82:.735,.765),z>.12?(.97-face(x,y))*.4:-1);for(const b of B){const X=x-b[0],Y=y-b[1],Z=z-b[2];if(X*X+Y*Y+Z*Z<.18)m=smin(m,hypot(X,Y,Z)-b[3],.055)}return m},g=solid(f,[-1.08,1.0,-.98],[2.16,1.86,1.96],.034,(x,y,z)=>{let q=1;for(const b of B)q=min(q,abs(hypot(x-b[0],y-b[1],z-b[2])-b[3]));const v=hypot(x/.98,(y-1.8)/.95,z/.88);return at(d,c,step(.86,1.0,v))});
  const m=new Mesh(g,fur({roughness:.85,clearcoat:0}));m.castShadow=m.receiveShadow=true;return m}
// しっぽ
const rope=(P,r,ink,n=70)=>{const V=new CatmullRomCurve3(P.map(p=>new Vector3(...p))),G=new TubeGeometry(V,n,1,14),p=G.attributes.position,q=new Vector3,c=[];for(let i=0;i<p.count;i++){const u=Math.floor(i/15)/n,R=r(u);V.getPointAt(u,q);p.setXYZ(i,q.x+(p.getX(i)-q.x)*R,q.y+(p.getY(i)-q.y)*R,q.z+(p.getZ(i)-q.z)*R);c.push(...ink(u))}G.setAttribute('color',new BufferAttribute(new Float32Array(c),3));G.computeVertexNormals();return G},
  end=(r,a=.10)=>u=>r*Math.sqrt(max(.0004,1-max(0,(u-(1-a))/a)**2));
function tail(K){const g=new Group,c=rgb(K.c),mt=fur(),put=G=>{const m=new Mesh(G,mt);m.castShadow=m.receiveShadow=true;g.add(m)};g.position.set(0,.40,-.30);
  if(K.tail==='cat'){const s=K.st&&rgb(K.st);put(rope(s?[[0,0,.06],[.12,-.07,-.14],[.45,-.10,-.22],[.78,.05,-.20],[.90,.30,-.16],[.86,.54,-.12],[1.0,.72,-.10],[1.16,.66,-.09]]:[[0,0,.06],[.12,-.07,-.14],[.46,-.11,-.22],[.84,.03,-.20],[1.02,.32,-.16],[.98,.62,-.12],[.80,.72,-.11],[.70,.60,-.11]],end(.082,.07),u=>s?at(c,s,step(.25,.5,sin(u*46))*step(.10,.2,u)):c))}
  if(K.tail==='curl'){const P=[[0,0,.06]];for(let i=0;i<=16;i++){const t=i/16,a=-1.9+t*7.2,r=.155*(1-t*.66);P.push([.20+cos(a)*r*.75,.16+sin(a)*r,-.12-cos(a)*r*.45])}put(rope(P,end(.078,.10),()=>c,90))}
  if(K.tail==='twist')put(rope([[0,0,.06],[.10,-.02,-.10],[.24,.04,-.16],[.34,.14,-.16],[.30,.22,-.15],[.24,.18,-.14],[.30,.12,-.13]],end(.05,.12),()=>rgb(K.ec),60));
  // まるいしっぽ：うさぎは、ふわふわの毛玉。くまとハムスターは、小さな玉
  if(K.tail==='rab'){const B=[[0,.06,-.10,.140]];for(let i=0;i<34;i++){const h=1-(i+.5)/34*1.7,r=Math.sqrt(1-h*h),a=i*PI*(3-Math.sqrt(5));B.push([cos(a)*r*.105,.06+sin(a)*r*.105,-.10-h*.105,.050])}put(solid((x,y,z)=>B.reduce((m,b)=>smin(m,hypot(x-b[0],y-b[1],z-b[2])-b[3],.030),1),[-.22,-.16,-.32],[.44,.44,.42],.015,()=>at(c,[1,1,1],.45)))}
  if(K.tail==='bear'||K.tail==='ham'){const r=K.tail==='bear'?.125:.080;put(solid((x,y,z)=>ell(x,y-.05,z+.075,r,r*.95,r),[-.16,-.10,-.24],[.32,.30,.32],.014,()=>c))}
  if(K.tail==='fluff'){const B=[[.10,-.02,-.08,.10],[.22,.03,-.14,.115],[.34,.10,-.16,.10],[.30,-.02,-.15,.085],[.42,.17,-.16,.062]],f=(x,y,z)=>B.reduce((m,b)=>smin(m,hypot(x-b[0],y-b[1],z-b[2])-b[3],.035),1);put(solid(f,[-.05,-.18,-.32],[.58,.46,.42],.018,()=>rgb(K.ec)))}
  return g}
// 顔の部品：鼻・くちばし・ひげ・前髪のくるん
function face(K,p,n){const g=new Group,m=(c,o)=>new MeshPhysicalMaterial({color:c,roughness:.35,clearcoat:.5,clearcoatRoughness:.25,...o}),Z=new Vector3(0,0,1),ball=(x,y,s,mt,out=0)=>{const e=new Mesh(new SphereGeometry(1,24,18),mt),N=n(x,y);e.position.copy(p(x,y)).addScaledVector(N,out);e.quaternion.setFromUnitVectors(Z,N);e.scale.set(...s);g.add(e);return e};
  if(K.nose==='cat'){const e=ball(0,1.690,[.043,.030,.024],m('#ea8f9d'));e.geometry.attributes.position.array.forEach((v,i,a)=>{if(i%3===0)a[i]*=.80+.32*a[i+1]});e.geometry.computeVertexNormals()}
  if(K.nose==='dog')ball(0,1.692,[.066,.044,.040],m('#171210'),.004);if(K.nose==='only')ball(0,1.650,[.080,.053,.045],m('#120d0b'),.004);
  if(K.beak){const y=m('#f4c93c',{roughness:.45}),r=m('#c9473f',{roughness:.6,clearcoat:.1}),h=new Group;h.position.copy(p(0,1.625));h.quaternion.setFromUnitVectors(Z,n(0,1.625));
    g.beak=[1,-1].map(s=>{const b=new Group,w=new Group,e=new Mesh(new SphereGeometry(1,28,12,0,PI*2,s>0?0:PI/2,PI/2),y),d=new Mesh(new SphereGeometry(s>0?.90:.80,24,8,0,PI*2,s>0?0:PI/2,PI/2),r);d.scale.y=.10;d.rotation.x=PI;d.position.set(0,s*.02,s>0?0:.02);e.castShadow=true;w.scale.set(.128,.062,.105);w.add(e,d);if(s<0){const f=new Mesh(new SphereGeometry(1,28,8),y);f.scale.y=.12;d.rotation.x=0;d.scale.set(1,.10,1);d.geometry=new SphereGeometry(.76,24,8);d.position.set(0,.075,.03);w.add(f)}b.add(w);h.add(b);return b});const d=g.maw=new Mesh(new SphereGeometry(1,22,14),r);d.scale.set(.092,.001,.045);h.add(d);g.add(h)}
  if(K.wh)for(const s of[-1,1])for(const[y,Y]of[[1.625,1.64],[1.535,1.46]]){const a=p(.62*s,y),N=n(.62*s,y),q=[a.clone().addScaledVector(N,-.01),a.clone().addScaledVector(N,.07).add(new Vector3(.08*s,(Y-y)*.4,.0)),new Vector3(.98*s,Y,a.z-.03)],w=new Mesh(new TubeGeometry(new CatmullRomCurve3(q),14,.0065,6),m(K.wh,{roughness:.6,clearcoat:0}));g.add(w)}
  if(K.curl){const P=[];for(let i=0;i<=26;i++){const t=i/26,a=.9+t*6.4,r=.150*(1-t*.72),x=-.02+cos(a)*r,y=2.335+sin(a)*r,q=p(x,min(y,2.50));P.push([x,y,q.z+.030+t*.030])}const e=new Mesh(rope([[.10,2.56,.14],[.12,2.52,.26],...P],end(.058,.08),u=>at(rgb('#f0d3a8'),rgb(K.c),step(0,.3,u)),110),fur());e.castShadow=e.receiveShadow=true;g.add(e)}
  return g}
export function extras(K,p,n){const head=[],E=K.ear||K.wool?ears(K):[],T=K.tail?tail(K):null;head.push(...E);if(K.wool)head.push(wool(K));let F;if(K.nose||K.beak||K.wh||K.curl)head.push(F=face(K,p,n));
  return{head,ears:E,tail:T,beak:F?.beak,maw:F?.maw}}
