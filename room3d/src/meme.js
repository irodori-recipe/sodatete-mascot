// 相棒ひとり。体は body.js、種類ごとのちがいは kinds.js、ここは色・顔・骨と、めめの葉っぱ
import {Bone,Skeleton,SkinnedMesh,Mesh,Group,MeshPhysicalMaterial,MeshBasicMaterial,Color,Vector3,Matrix4,Quaternion,BufferGeometry,BufferAttribute,SphereGeometry,TubeGeometry,CatmullRomCurve3,BackSide,DoubleSide} from 'three';
import {BASE,BONES,build,front,grad} from './body.js';
import {KINDS,SKIN,paint,extras} from './kinds.js';
const max1=v=>Math.max(1,v),px=(x,y)=>[(x-83)/100,(279-y)/100],INK=0x33200f;
export function mate(id='jolly-green',o={}){
  const K=o.kind||KINDS[id]||KINDS['jolly-green'],P=K.bare?{...BASE,head:{y:1.50,rx:.34,up:.34,dn:.40,rz:.30}}:K.puff||K.nub||K.head?{...BASE,head:{...BASE.head,...K.head},firm:!!K.hs,puff:K.puff,nub:K.nub,chin:K.chin}:BASE,g=new Group,geo=build(P,o.cell),B={},bones=BONES.map(([n,p,at])=>{const b=new Bone;b.name=n;const q=p?BONES.find(e=>e[0]===p)[2]:[0,0,0];b.position.set(at[0]-q[0],at[1]-q[1],at[2]-q[2]);B[n]=b;if(p)B[p].add(b);return b});
  const on=(x,y)=>new Vector3(x,y,front(P,x,y)),V=v=>`vec3(${v.toArray().map(n=>n.toFixed(4))})`;
  const[cx,cy]=K.chk||[.47,1.56],chk=[-1,1].map(s=>on(cx*s,cy)),dots=[];for(const s of[-1,1])for(const[d,r]of[[.071,.024],[.011,.012],[-.044,.023]])dots.push([on((cx+d)*s,cy+.012),r]);const pic=K.pic||paint(K);
  // 口：上のくちびるの線（ω）の下が、uO（0〜1）だけひらく。[上の高さ, 横の半分, 深さ]
  const lip=K.nose==='cat'||K.nose==='dog'?-.026:0,MO=K.bare?null:K.mo||(K.beak?null:K.smile?[1.628,.112,.235,1.19]:K.nose==='only'?[1.585,.080,.150,.8]:[1.638+lip,.088,.155,1]),open={value:0},f4=v=>v.toFixed(4),rgb3=h=>`vec3(${new Color(h).toArray().map(f4)})`;
  const skin=new MeshPhysicalMaterial({color:pic?0xffffff:K.c,...(K.leaf?{roughness:.52,clearcoat:.22,clearcoatRoughness:.36}:{roughness:.58,clearcoat:.14,clearcoatRoughness:.45})});
  // ほっぺ・頭のてっぺんの色は、形にそって塗る（どこから見ても丸い）
  skin.customProgramCacheKey=()=>'mate:'+id;skin.onBeforeCompile=s=>{if(pic)s.uniforms.uPic={value:pic};s.uniforms.uO=open;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vB;${pic?'\nuniform sampler2D uPic;':''}\nuniform float uO;\nfloat ck(vec3 c){return 1.-smoothstep(.05,.205,length((vB-c)*vec3(.86,1.08,.86)));}\nfloat dt(vec3 c,float r){return 1.-smoothstep(r-.004,r+.004,length(vB-c));}`)
     .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>${K.glow?`\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.93,.90)*${f4(K.glow)};`:''}${K.lit?`\n{vec3 c=diffuseColor.rgb;totalEmissiveRadiance+=c*${f4(K.lit)}*smoothstep(.70,.82,min(c.r,min(c.g,c.b)));}`:''}`)
     .replace('#include <color_fragment>',`#include <color_fragment>
${pic?`{vec2 u=vec2((vB.x/${SKIN.w.toFixed(3)}+.5)*.5,(vB.y-(${SKIN.y.toFixed(3)}))/${SKIN.h.toFixed(3)});vec3 f=texture2D(uPic,u).rgb,b=texture2D(uPic,u+vec2(.5,0.)).rgb;diffuseColor.rgb*=mix(b,f,smoothstep(-.02,.02,vB.z));}`:''}
      ${K.leaf?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new Color(0x9fd257).toArray().map(n=>n.toFixed(4))}),(1.-smoothstep(.0,.17,length(vB-vec3(0.,2.545,0.))))*.75);`:''}
      ${K.smile||K.draw||K.pic?'':`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new Color(0xf392a5).toArray().map(n=>n.toFixed(4))}),.95*max(${chk.map(c=>`ck(${V(c)})`).join()}));
      float w=0.;${dots.map(([c,r])=>`w=max(w,dt(${V(c)},${r}));`).join('')}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.97,.95),w);`}
      ${MO?`if(uO>.02&&vB.z>0.){float W=${f4(MO[1])}*(.62+.38*uO),D=${f4(MO[2])}*uO,Y=${f4(MO[0])},R=${f4(.063*MO[3])},ax=abs(vB.x),h=(ax-R)/R,tp=Y-${f4(.05*(K.mu||1))}*sqrt(max(0.,1.-h*h)),yy=max(Y-.026-vB.y,0.);
        vec2 e=vec2(ax/W,yy/D);float l=length(e),dl=l*(l-1.)/max(length(e/vec2(W,D)),1e-4),d=max(yy>0.?dl:ax-W,vB.y-tp),aa=fwidth(vB.y)+fwidth(vB.x)*.5+.0008,k=smoothstep(.02,.14,uO);
        vec2 q=vec2(vB.x,vB.y-(Y-.026-D*.93))/vec2(W*.80,max(D*.40,.012));vec3 mc=mix(${rgb3(K.mc?.[0]||'#b83f3c')},${rgb3(K.mc?.[1]||'#f58f86')},1.-smoothstep(.92,1.04,length(q)));
        diffuseColor.rgb=mix(diffuseColor.rgb,mc,k*(1.-smoothstep(-aa,aa,d)));diffuseColor.rgb=mix(diffuseColor.rgb,${rgb3(K.ln||INK)},k*(1.-smoothstep(${f4((K.lw||.0125)*.84)}-aa,${f4((K.lw||.0125)*.84)}+aa,abs(d))));}`:''}`)};
  const body=new SkinnedMesh(geo,skin),sk=new Skeleton(bones);body.add(B.root);body.bind(sk);body.castShadow=body.receiveShadow=true;body.frustumCulled=false;g.add(body);
  g.updateMatrixWorld(true);if(K.hs)B.head.scale.setScalar(K.hs);/* 頭の大きさ（帽子もいっしょに大きくなる） */const hd=B.head,hp=new Vector3(0,1.24,0),toHead=m=>{m.position.sub(hp);hd.add(m);return m};
  const line=[];
  if(o.line){const m=new MeshBasicMaterial({color:0x4b2f1b,side:BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.0115;')};
    const l=new SkinnedMesh(geo,m);l.bind(sk,body.bindMatrix);l.frustumCulled=false;g.add(l);line.push(l)}
  const ink=new MeshPhysicalMaterial({color:K.ln||INK,roughness:.28,clearcoat:.6,clearcoatRoughness:.2}),q=new Quaternion,n=new Vector3,Z=new Vector3(0,0,1);
  const shine=new MeshBasicMaterial({color:0xf4f1ee}),rim=new MeshPhysicalMaterial({color:0x6a6664,roughness:.5});
  const[ex,ey]=K.eye||[.328,1.724],inkE=new MeshPhysicalMaterial({color:K.dark?0x15100e:K.ey||INK,roughness:.28,clearcoat:.6,clearcoatRoughness:.2});
  const eyeG=K.eg&&new MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.22,clearcoat:.7,clearcoatRoughness:.15});const eyes=[-1,1].map(s=>{const p=on(ex*s,ey),e=new Mesh(new SphereGeometry(1,28,20),inkE);grad(P,p.x,p.y,p.z,n);e.quaternion.copy(q.setFromUnitVectors(Z,n));e.position.copy(p).addScaledVector(n,-.006);e.scale.set(...(K.es||[.051,.098,.026]));if(K.eg){const G=e.geometry,E2=s>0&&K.eg2||K.eg,a=new Color(E2[0]),b=new Color(E2[1]),c=new Color,L=[];for(let i=0;i<G.attributes.position.count;i++){const t=Math.max(0,Math.min(1,(G.attributes.position.getY(i)+.75)/1.5));c.copy(b).lerp(a,t*t*(3-2*t));L.push(c.r,c.g,c.b)}G.setAttribute('color',new BufferAttribute(new Float32Array(L),3));e.material=eyeG}if(K.dark){const h=new Mesh(new SphereGeometry(1,14,10),shine);h.position.set(.22,.42,.84);h.scale.set(.30,.20,.22);const w=new Mesh(new SphereGeometry(1,28,20),rim);w.scale.set(1.22,1.13,.72);e.add(h,w)}const ov=K.onEye?.(s);if(ov){n.y*=.5;n.normalize();e.position.addScaledVector(n,-.006);const Y=new Vector3(0,n.z,-n.y).normalize();e.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3().crossVectors(Y,n),Y,n));e.add(ov)}return toHead(e)});
  const X=extras(K,on,(x,y)=>{const p=on(x,y);return grad(P,p.x,p.y,p.z,new Vector3)});X.head.forEach(toHead);const hair=K.add?.({toHead,P,on,K,B});if(X.tail){X.tail.position.y-=.46;B.hip.add(X.tail)}
  const pts=[];if(MO&&K.nose!=='only')for(let i=0;i<=40;i++){const t=i/20,k=t<1?0:1,a=(t-k)*Math.PI,x=(k?6.3:-6.3)-Math.cos(a)*6.3*1,y=115.2+Math.sin(a)*5*(K.mu||1);const[u,v]=px(83+x*MO[3],y+(1.638+lip-MO[0])*100);const p=on(u,v+lip);grad(P,p.x,p.y,p.z,n);pts.push(p.addScaledVector(n,.002))}
  const mouth=pts.length?toHead(new Mesh(new TubeGeometry(new CatmullRomCurve3(pts,false,'centripetal'),90,K.lw||.0125,10),ink)):null;if(mouth)for(const p of[pts[0],pts.at(-1)]){const c=new Mesh(new SphereGeometry(K.lw||.0125,12,10),ink);c.position.copy(p);mouth.add(c)}
  // とじた目：＞＜（うれしい）と、‿（ねむっている）。目と同じ場所にかくしておいて、入れかえる
  const inkL=new MeshPhysicalMaterial({color:K.lt||K.ey||INK,roughness:.4,clearcoat:.3}),big=max1((K.es?.[0]||0)/.10),shutEye=(s,L,r)=>{const P3=L.map(([x,y])=>{const p=on(((K.cx||ex)+x*big)*s,ey+y*big);grad(P,p.x,p.y,p.z,n);return p.addScaledVector(n,.004)}),C=new CatmullRomCurve3(P3,false,'centripetal'),m=toHead(new Mesh(new TubeGeometry(C,40,r,8),inkL));for(const p of[P3[0],P3.at(-1)]){const c=new Mesh(new SphereGeometry(r,10,8),inkL);c.position.copy(p);m.add(c)}m.visible=false;return m};
  const lerp2=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],CH=[[.082,.072],[-.066,0],[.082,-.072]],chev=[...[0,.3,.6,.85,.96].map(k=>lerp2(CH[0],CH[1],k)),...[.04,.15,.4,.7,1].map(k=>lerp2(CH[1],CH[2],k))],arc=Array.from({length:9},(_,i)=>{const a=(i/8*2-1);return[a*.082,-.012-.040*(1-a*a)]});
  const joyE=[-1,1].map(s=>shutEye(s,chev,.0165)),napE=[-1,1].map(s=>{const m=shutEye(s,arc,.0135);K.onNap?.(m,s,(x,y)=>{const p=on(((K.cx||ex)+x*big)*s,ey+y*big);grad(P,p.x,p.y,p.z,n);return p.addScaledVector(n,.004)},inkL);return m}),swap=k=>{if(K.bare)k='own';eyes.forEach(e=>e.visible=!k);joyE.forEach(e=>e.visible=k==='joy');napE.forEach(e=>e.visible=k==='nap')};
  // 口をひらく（0〜1）。ペンギンは、くちばしが上下にひらく
  const say=v=>{open.value=v;if(X.beak){const[a,b]=X.beak;a.rotation.x=-.20*v;a.position.y=.014*v;b.rotation.x=.42*v;b.position.y=-.036*v;X.maw.scale.y=.001+.048*v;X.maw.position.y=-.014*v}};say(K.smile||K.open?1:0);
  // めめのふたば。ほかの子は、かわりに耳としっぽがゆれる（sway）
  const rest=X.ears.map(e=>e.rotation.clone());
  const line0=new MeshBasicMaterial({color:0x4b2f1b,side:BackSide});line0.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.009;')};
  const leafM=new MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:DoubleSide}),sprout=new Group;sprout.position.set(0,2.53,0);
  const stem=new Mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(0,-.02,0),new Vector3(.004,.05,.004),new Vector3(0,.115,0)]),16,.0135,10),new MeshPhysicalMaterial({color:0x86bf49,roughness:.5}));stem.castShadow=true;sprout.add(stem);
  const leaves=[-1,1].map(s=>{const m=new Mesh(leafGeo(),leafM);m.position.set(0,.105,0);if(s<0)m.rotation.y=Math.PI;m.quaternion.premultiply(new Quaternion().setFromAxisAngle(new Vector3(.87*s,.49,0),s*.95));m.castShadow=true;sprout.add(m);if(o.line){const l=new Mesh(m.geometry,line0);m.add(l);line.push(l)}return m});if(K.leaf)toHead(sprout);
  // t 時間、lift のびた時、walk 歩いている時のゆれ（-1〜1）
  const sway=(t,lift,walk)=>{sprout.rotation.set(Math.sin(t*1.3)*.05-lift*.6,0,Math.sin(t*1.7+.6)*.08+walk*.14);X.ears.forEach((e,i)=>{const{s,k}=e.userData;e.rotation.z=rest[i].z+s*(Math.sin(t*1.5+i*.5)*k*.6+lift*k*2)+walk*k*.9;e.rotation.x=rest[i].x+Math.abs(walk)*k*.6});if(X.tail)X.tail.rotation.set(0,Math.sin(t*1.9)*.10+walk*.16,Math.sin(t*1.2)*.04)};
  // 頭の大きな子の、お口の下のはし。ふつうの子とのちがい [高さ, 前後]（持つ物を、顔にうまらない所へ出すため。life.js の put）
  const mouthAt=(p,m,h)=>{const y=m[0]-m[2];return[1.24+(y-1.24)*h,front(p,0,y)*h]},far=K.hs&&MO?mouthAt(BASE,[1.638,0,.155],1):null,reach=far?mouthAt(P,MO,K.hs).map((v,i)=>v-far[i]-i*.08):null;
  return{id,K,lip:reach,hair,ears:X.ears,sway,swap,say,get open(){return open.value},base:K.smile||K.open?1:0,tail:X.tail,dispose(){pic?.dispose()},g,B,body,eyes,mouth,sprout,leaves,skin,ink,leafM,line,tris:geo.index.count/3}}
// 葉っぱ1枚：先がとがって、まん中がくぼみ、先へ向かって上にそる
function leafGeo(){const U=26,W=14,pos=[],col=[],ix=[],a=new Color(0x97cf52),b=new Color(0x69ad35),c=new Color;
  for(const side of[1,-1])for(let i=0;i<=U;i++)for(let j=0;j<=W;j++){const u=i/U,v=j/W*2-1,w=.080*Math.pow(Math.sin(Math.PI*Math.pow(u,.86)),.8)*(1-.25*u),r=Math.sqrt(Math.max(0,1-v*v)),th=.013*r*Math.min(1,Math.sin(Math.PI*Math.min(.98,u+.02))*2);
    const x=.192*u,y=.108*Math.pow(u,.75)+.035*v*v*Math.sin(Math.PI*u),z=w*v;pos.push(x-side*th*.5,y+side*th,z);c.copy(b).lerp(a,Math.min(1,Math.abs(v)*3.2+Math.max(0,u-.72)*4));col.push(c.r,c.g,c.b)}
  const R=W+1,O=(U+1)*R;for(let s=0;s<2;s++)for(let i=0;i<U;i++)for(let j=0;j<W;j++){const p=s*O+i*R+j;s?ix.push(p,p+R,p+1,p+1,p+R,p+R+1):ix.push(p,p+1,p+R,p+1,p+R+1,p+R)}
  const G=new BufferGeometry;G.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));G.setAttribute('color',new BufferAttribute(new Float32Array(col),3));G.setIndex(ix);G.computeVertexNormals();return G}
