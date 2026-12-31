// 布のしくみ。体と同じ形の式を、ふっくら大きくして服にする。骨の重みも体と同じなので、どの相棒が着ても、すわっても体がはみ出さない
// もよう・ポケット・ぬい目は、正面と背中の絵（色と、でこぼこ）を1まいずつ描いて、前後から映す。長さは body.js と同じ
import {SkinnedMesh,Mesh,Group,BufferGeometry,BufferAttribute,Uint16BufferAttribute,MeshStandardMaterial,CanvasTexture,Color,SRGBColorSpace,Vector3,Quaternion,Matrix4,SphereGeometry,TubeGeometry,CatmullRomCurve3,TorusGeometry} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {BASE as P,BONES,net,parts,smin,ell,solid} from './body.js';
const {hypot,min,max,abs,sin,cos,exp,PI,sqrt}=Math;
export const step=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)},smax=(a,b,k)=>-smin(-a,-b,k);
const A=P.arm,D=[A.b[0]-A.a[0],A.b[1]-A.a[1],A.b[2]-A.a[2]],LEN=hypot(...D),DIR=D.map(v=>v/LEN),ID=Object.fromEntries(BONES.map(([n],i)=>[n,i])),AT=Object.fromEntries(BONES.map(([n,,p])=>[n,p]));
export const ARM={a:A.a,dir:DIR,len:LEN};
// 腕にそった長さ（肩が0、手首がおよそ.40）
export const along=(x,y,z)=>(abs(x)-A.a[0])*DIR[0]+(y-A.a[1])*DIR[1]+(z-A.a[2])*DIR[2];
// 骨の重み（body.js の build と同じ決め方。頭はぬく）
const weigh=(x,y,z,o,only)=>{const[,t,a,l]=parts(P,x,y,z),e=d=>exp(-max(d,0)/.045),c=max(0,min(1,(y-.42)/.45)),T=e(t),R=x>0,w=[[ID.hip,T*(1-c)],[ID.chest,T*c],[R?ID.armL:ID.armR,only==='body'?0:e(a)],[R?ID.legL:ID.legR,only==='top'?0:e(l)]],S=w.reduce((m,q)=>m+q[1],0)||1;for(const[b,v]of w){o.i.push(b);o.w.push(v/S)}};
const skinAt=(G,f)=>{const p=G.attributes.position,o={i:[],w:[]};for(let i=0;i<p.count;i++)weigh(...f(i,p),o);G.setAttribute('skinIndex',new Uint16BufferAttribute(o.i,4));G.setAttribute('skinWeight',new BufferAttribute(new Float32Array(o.w),4));return G};
// 絵の範囲（体の座標）。上の服は、胴と袖の絵を2段に分ける（袖口のもようが、すぐ横の胴に写らないように）
export const TOP={w:1.96,h:1.02,y:.30,u:380,rows:2},LOW={w:1.24,h:.60,y:.05,u:400,rows:1},ALL={w:1.24,h:1.22,y:.08,u:400,rows:1},ONE={w:2,h:1.4,y:-.1,u:90,rows:1};
// 布目の絵（1回だけ作って使い回す。つぎ目が出ないように、はしからはみ出した分は反対がわにも描く）
const GR={},grain=k=>GR[k]??=(()=>{const n=360,q=document.createElement('canvas');q.width=q.height=n;const x=q.getContext('2d');let sd=23;const r=()=>(sd=sd*16807%2147483647)/2147483647,h=k==='denim'?3.2:2,w=k==='denim'?1.5:2;for(let i=n*n/(k==='fleece'?7:4);i>0;i--){const X=r()*n,Y=r()*n;x.globalAlpha=r();x.fillStyle=r()<.5?'#000':'#fff';x.fillRect(X,Y,w,h);if(X>n-w)x.fillRect(X-n,Y,w,h);if(Y>n-h)x.fillRect(X,Y-n,w,h)}return q})();
// 絵を描く道具。front/back で、体の座標のまま描ける。c＝色、h＝でこぼこ（灰色がふつう、明るいほど高い）
function easel(V){const{w,h,y,u,rows}=V,W=Math.round(w*u),H=Math.round(h*u),mk=()=>{const c=document.createElement('canvas');c.width=W*2;c.height=H*rows;return c.getContext('2d')},c=mk(),b=mk();b.fillStyle='#808080';b.fillRect(0,0,W*2,H*rows);
  let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,both=f=>{for(const x of[c,b]){x.save();f(x,x===b);x.restore()}},side=(s,f,row=0)=>{for(const x of[c,b]){x.save();x.beginPath();x.rect(s*W,row*H,W,H);x.clip();x.setTransform(u,0,0,-u,(s+.5)*W,(row+1)*H+y*u);x.lineCap=x.lineJoin='round'}f(s);c.restore();b.restore()};
  const path=p=>p instanceof Path2D?p:new Path2D(p),gray=v=>{const g=Math.round(128+v*127);return`rgb(${g},${g},${g})`};
  const E={rnd,W,H:H*rows,c,b,both,base:'#fff',
    all(col){E.base=col;c.fillStyle=col;c.fillRect(0,0,W*2,H*rows)},
    // 布のざらざら：denim ななめの織り／knit 編み地／fleece 起毛
    weave(kind,a=.10){for(const[x,k]of[[c,a],[b,min(1,a*2.2)]]){x.globalAlpha=k;x.fillStyle=x.createPattern(grain(kind),'repeat');x.fillRect(0,0,W*2,H*rows);x.globalAlpha=1}},
    front:f=>side(0,f),back:f=>side(1,f),sides:f=>{side(0,f);side(1,f)},arms:f=>{side(0,f,1);side(1,f,1)},
    fill(p,col,lift=0){p=path(p);if(col){c.fillStyle=col;c.fill(p)}if(lift){b.fillStyle=gray(lift);b.fill(p)}},
    line(p,col,w,{dash,lift=0,a=1}={}){p=path(p);if(dash){c.setLineDash(dash);b.setLineDash(dash)}c.globalAlpha=a;if(col){c.strokeStyle=col;c.lineWidth=w;c.stroke(p)}c.globalAlpha=1;if(lift){b.strokeStyle=gray(lift);b.lineWidth=w;b.stroke(p)}c.setLineDash([]);b.setLineDash([])},
    // やわらかい影（ぼかしの使えないブラウザがあるので、線を重ねる）
    soft(p,w,a=.16,col='#0a0d20'){p=path(p);c.strokeStyle=col;for(let i=6;i;i--){c.globalAlpha=a/6*1.6;c.lineWidth=w*i/6;c.stroke(p)}c.globalAlpha=1;for(let i=6;i;i--){b.globalAlpha=.16;b.strokeStyle=gray(-.5);b.lineWidth=w*i/6;b.stroke(p)}b.globalAlpha=1},
    seam(p,col){E.soft(p,.030,.22);E.line(p,col,.0065,{lift:-.8})},
    stitch(p,col){E.line(p,col,.0055,{dash:[.017,.012],lift:.5})},
    // ゴム編み。dir＝線の向き
    rib(p,col,lines,dark='#0d1226',a=.30){p=path(p);for(const x of[c,b]){x.save();x.clip(p)}if(col){c.fillStyle=col;c.fill(p)}for(const L of lines){E.line(L,dark,.0065,{a,lift:-.75})}for(const x of[c,b])x.restore()},
    clip(p,f){p=path(p);for(const x of[c,b]){x.save();x.clip(p)}f();for(const x of[c,b])x.restore()},
    star(X,Y,r,col,rot=0,fat=.50){let d='';for(let i=0;i<10;i++){const a=rot+PI/2+i*PI/5,q=i%2?r*fat:r;d+=(i?'L':'M')+(X+cos(a)*q).toFixed(4)+' '+(Y+sin(a)*q).toFixed(4)}E.fill(d+'Z',col,.35);E.line(d+'Z',col,r*.22)},
    dot(X,Y,r,col,lift=0){const q=new Path2D;q.ellipse(X,Y,r,r,0,0,7);E.fill(q,col,lift)}};
  E.done=()=>{const t=new CanvasTexture(c.canvas),n=new CanvasTexture(b.canvas);t.colorSpace=SRGBColorSpace;t.anisotropy=8;n.anisotropy=4;return[t,n,V,E.base]};return E}
// 布の材質。pic＝[色の絵, でこぼこの絵, 絵の範囲, 地の色]
export function clothMat(pic,{fade=0,rough=.9,bump=1,...m}={}){const V=pic[2];
  const mt=new MeshStandardMaterial({color:0xffffff,roughness:rough,...m});mt.customProgramCacheKey=()=>'cloth'+fade+Object.values(V).join();mt.onBeforeCompile=S=>{S.uniforms.uC={value:pic[0]};S.uniforms.uH={value:pic[1]};S.uniforms.uB={value:bump*.010};S.uniforms.uK={value:new Color(pic[3])};
        S.vertexShader=S.vertexShader.replace('#include <common>','#include <common>\nattribute float aP;varying vec3 vB;varying float vP,vF;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;vP=aP;vF=abs(normal.z);');
        const f=v=>v.toFixed(4);S.fragmentShader=S.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vB;varying float vP,vF;uniform vec3 uK;uniform sampler2D uC,uH;uniform float uB;vec2 cu(vec3 p){return vec2((p.x/${f(V.w)}+.5)*.5+(p.z<0.?.5:0.),(clamp((p.y-(${f(V.y)}))/${f(V.h)},.004,.996)${V.rows===2?'+(vP>0.?0.:1.)':''})/${f(V.rows)});}`)
          .replace('#include <color_fragment>',('#include <color_fragment>\n{vec2 a=cu(vec3(vB.xy,1.)),b=cu(vec3(vB.xy,-1.)),gx=dFdx(vB.xy)*GS,gy=dFdy(vB.xy)*GS;vec3 q=mix(textureGrad(uC,b,gx,gy).rgb,textureGrad(uC,a,gx,gy).rgb,smoothstep(-.012,.012,vB.z));diffuseColor.rgb*='+(fade?'mix(uK,q,smoothstep(.18,.42,vF))':'q')+';}').replaceAll('GS',`vec2(${f(.5/V.w)},${f(1/V.h/V.rows)})`))
          .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
            {vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec2 u=cu(vB),ux=dFdx(vB.xy)/vec2(${f(V.w*2)},${f(V.h*V.rows)}),uy=dFdy(vB.xy)/vec2(${f(V.w*2)},${f(V.h*V.rows)});float h=texture2D(uH,u).r,hx=(texture2D(uH,u+ux).r-h)*uB*S0,hy=(texture2D(uH,u+uy).r-h)*uB*S0;vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(hx*r1+hy*r2);normal=normalize(abs(dt)*normal-gr);}`.replaceAll('S0',f(1.32/2.0)))};
  return mt}
export function kit(M){const out=[],bin=[],skel=q=>{q.bind(M.body.skeleton,M.body.bindMatrix);q.frustumCulled=false;q.castShadow=q.receiveShadow=true;out.push(q);return q};
  const K={out,bin,skel,grain,
    paint(f,V=TOP){const E=easel(V);f(E);const t=E.done();bin.push(t[0],t[1]);return t},
    // 服1まい。body/arm/leg＝それぞれの厚み（式でもよい。なければ、その部分はない）、cut＝切り口（＋の側を落とす）、add＝足す形
    cloth({pic,torso,arm,leg,wrist=.40,hem=.16,cut=[],add,s=.032,round=.038,fade=0,rough=.9,bump=1,lo=[-.93,-.04,-.62],w=[1.86,1.36,1.24],...m}){
      const T=(f,x,y,z)=>typeof f==='function'?f(x,y,z):f,F=(x,y,z)=>{const[,t,a,l]=parts(P,x,y,z);let d=9;if(torso!==undefined){d=t-T(torso,x,y,z);if(!arm&&d>.4&&!add)return d}
        if(leg!==undefined)d=smin(d,smax(l-T(leg,x,y,z),hem-y,round),.09);for(const c of cut)if(!c.late)d=smax(d,c(x,y,z),round);if(arm!==undefined)d=smin(d,smax(a-T(arm,x,y,z),along(x,y,z)-wrist,round),.08);for(const c of cut)if(c.late)d=smax(d,c(x,y,z),round);return add?add(d,x,y,z,{t,a,l}):d};
      const{pos,ix}=net(F,lo,w,s),N=pos.length/3,nor=new Float32Array(pos.length),e=.004,o={i:[],w:[]};
      const R=(x,y,z)=>[F(x+e,y,z)-F(x-e,y,z),F(x,y+e,z)-F(x,y-e,z),F(x,y,z+e)-F(x,y,z-e)];
      // 点を表面へよせる→となりの点とならす、をくり返して、すそや袖口のふちをなめらかにする
      const put=(i,n)=>{let x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2];for(let k=0;k<n;k++){const d=F(x,y,z),g=R(x,y,z),l=hypot(...g)||1,q=max(-s*.6,min(s*.6,d*2*e/l))/l;x-=g[0]*q;y-=g[1]*q;z-=g[2]*q}pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z};
      for(let t=0;t<3;t++){for(let i=0;i<N;i++)put(i,1);const S=new Float32Array(N*3),C=new Uint16Array(N);for(let i=0;i<ix.length;i+=3)for(let a=0;a<3;a++){const u=ix[i+a],v=ix[i+(a+1)%3];C[u]++;for(let q=0;q<3;q++)S[u*3+q]+=pos[v*3+q]}for(let i=0;i<N;i++)if(C[i])for(let q=0;q<3;q++)pos[i*3+q]+=(S[i*3+q]/C[i]-pos[i*3+q])*.5}
      for(let i=0;i<N;i++){put(i,2);let x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],g=R(x,y,z);const l=hypot(...g)||1;pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;nor.set(g.map(v=>v/l),i*3);weigh(x,y,z,o)}
      const G=new BufferGeometry;G.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));G.setAttribute('normal',new BufferAttribute(nor,3));G.setAttribute('skinIndex',new Uint16BufferAttribute(o.i,4));G.setAttribute('skinWeight',new BufferAttribute(new Float32Array(o.w),4));G.setIndex(ix);
      // 袖の部分は、2段目の絵を使う（境目が、そのまま袖つけの線になる）
      const V=pic[2],AP=new Float32Array(N);if(V.rows===2&&arm!==undefined&&torso!==undefined)for(let i=0;i<N;i++){const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],[,t0,a,l]=parts(P,x,y,z),t=smin(t0,l,.09);AP[i]=(t-T(torso,x,y,z))-(a-T(arm,x,y,z))+(abs(x)-.375)*.35}else AP.fill(-1);G.setAttribute('aP',new BufferAttribute(AP,1));
      const mt=clothMat(pic,{fade,rough,bump,...m});mt.userData.cloth={pic,fade,rough,bump};bin.push(mt);
      return skel(new SkinnedMesh(G,mt))},
    mat:(c,r=.7,o={})=>{const m=new MeshStandardMaterial({color:c,roughness:r,...o});bin.push(m);return m},
    // こまかい部品：同じ材質ごとに1つにまとめ、部品のまん中（soft の時は点ごと）の重みで骨につける
    bits(g,{soft}={}){g.updateMatrixWorld(true);const by=new Map,c=new Vector3;g.traverse(m=>{if(!m.isMesh)return;const G=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();for(const k in G.attributes)if(k!=='position'&&k!=='normal')G.deleteAttribute(k);G.applyMatrix4(m.matrixWorld);G.computeBoundingBox();const q=(m.userData.at||G.boundingBox.getCenter(c).toArray()).slice();skinAt(G,soft||m.userData.soft?(i,p)=>[p.getX(i),p.getY(i),p.getZ(i)]:()=>q);by.has(m.material)||by.set(m.material,[]);by.get(m.material).push(G);m.geometry.dispose()});
      for(const[m,L]of by){skel(new SkinnedMesh(mergeGeometries(L),m));L.forEach(e=>e.dispose())}},
    // 骨にそのままつける物（くつなど）
    on(n,o){const q=new Group;q.position.set(...AT[n].map(v=>-v));q.add(o);q.userData.bone=n;o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});out.push(q)},
    // 首まわりの輪。a＝正面の高さ、b＝横とうしろの高さ、rx/rz＝大きさ
    neck:(a,b,rx,rz,n=44,pw=1.6)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,f=((1+cos(t))/2)**pw;return new Vector3(sin(t)*rx,b+(a-b)*f,cos(t)*rz)}),
    // 胴と腕の表面から off だけ外の点。t＝正面からの角度
    skinPt(t,y,off,arms){let r=.95;for(let i=0;i<70;i++){const x=sin(t)*r,z=cos(t)*r,[,a,b]=parts(P,x,y,z),d=(arms?smin(a,b,.12):a)-off;r-=d*.7;if(abs(d)<1e-4)break}return new Vector3(sin(t)*r,y,cos(t)*r)},
    at(x,y,off=0){let z=.9;for(let i=0;i<70;i++){const[,t,a,l]=parts(P,x,y,z),d=smin(smin(t,l,.09),a,.12)-off;z-=d*.8;if(abs(d)<1e-4)break}return new Vector3(x,y,z)},
    normal(x,y,back){const e=.01,z=K.at(x,y).z*(back?-1:1),f=(a,b,c)=>{const[,t,q,l]=parts(P,a,b,c);return smin(smin(t,l,.09),q,.12)};return new Vector3(f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)).normalize()},
    // 服の上に、外向きに置く
    pin(g,o,x,y,off,back){const p=K.at(x,y,off);if(back)p.z*=-1;o.position.copy(p);o.quaternion.setFromUnitVectors(new Vector3(0,0,1),K.normal(x,y,back));o.updateMatrix();o.traverse(m=>{m.userData.at=[p.x,p.y,p.z]});g.add(o);return o},
    ball:(r,m,n=14)=>new Mesh(new SphereGeometry(r,n,Math.ceil(n*.7)),m),
    tube:(p,r,m,n=24,k=8,closed=false)=>new Mesh(new TubeGeometry(new CatmullRomCurve3(p.map(v=>v.isVector3?v:new Vector3(...v)),closed),n,r,k,closed),m),
    torus:(r,t,m,n=28)=>new Mesh(new TorusGeometry(r,t,8,n),m),
    group:()=>new Group,
    solid(F,lo,w,s,ink,r=.6){const m=new MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:r});bin.push(m);return new Mesh(solid(F,lo,w,s,ink),m)},
  };
  K.end=()=>{for(const m of out){m.removeFromParent();m.traverse(e=>e.geometry?.dispose())}bin.forEach(b=>b.dispose())};return K}
