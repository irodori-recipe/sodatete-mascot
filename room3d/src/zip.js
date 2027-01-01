// ZIPで受け取った3D（お部屋・服・相棒の頭）を、3Dの形に組み立てる。入っているのは形・色・絵の数だけで、プログラムは入っていない
// 形：'SDR1' + 目次の長さ(4) + 中身の長さ(4) + 目次(JSON) + 中身。目次の番号と場所は、使う前にぜんぶ確かめる
import {Group,Mesh,SkinnedMesh,BufferGeometry,BufferAttribute,MeshStandardMaterial,MeshPhysicalMaterial,MeshBasicMaterial,Texture,PointLight,Sprite,SpriteMaterial,CanvasTexture,Vector3,Quaternion,SRGBColorSpace,RepeatWrapping,AdditiveBlending} from 'three';
import {R,contact,glow} from './real.js';
import {tuck} from './bed.js';
import {clothMat} from './cloth.js';
const no=m=>{throw new Error('room.bin：'+m)},num=(v,a=1e4)=>Number.isFinite(v)&&Math.abs(v)<=a?v:no('数'),nums=(l,n,a)=>Array.isArray(l)&&l.length===n?l.map(v=>num(v,a)):no('ならび'),int=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:no('番号');
export const PARTS=['sofa','table','snack','shelf','window','frame','lamp','plant','rug','trophy','mobile','desk','bed','chair','chest','flowers','yarn','cushion','mug'],MATS=['wall','floor','skirt','stoolLeg','hug'];
// 絵はWebP。WebPを作れない端末で、自分の3Dをむかえた時だけ、PNGかJPEGになる
const mimeOf=u=>{const s=String.fromCharCode(...u.slice(0,12));return s.startsWith('RIFF')&&s.endsWith('WEBP')?'image/webp':s.startsWith('\x89PNG')?'image/png':s.startsWith('\xff\xd8\xff')?'image/jpeg':''};
const BONE=['root','hip','chest','head','armL','armR','legL','legR'],{max,min,sin}=Math,mix=(a,b,k)=>a+(b-a)*k;
// 目次を読んで、こわれていないか確かめる。kind＝読みたい物（room お部屋、wear 服だけ、mate 相棒の頭）
export function open(buf,kind='room'){
  if(!(buf instanceof ArrayBuffer)||buf.byteLength<12)no('短い');const d=new DataView(buf),hl=d.getUint32(4,true),bl=d.getUint32(8,true),B=12+hl;
  if(d.getUint32(0)!==0x53445231||hl>4e6||hl%4||B+bl!==buf.byteLength)no('形');let h;try{h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,12,hl)))}catch{no('目次')}
  if(h?.v!==1||h.body!=='jolly-green'||(h.kind??'room')!==kind)no('版');for(const[k,n]of[['geo',4000],['mat',1000],['tex',60]])if(!Array.isArray(h[k])||h[k].length>n)no(k);
  const at=(o,len)=>{if(!Number.isInteger(o)||o<0||o%4||o+len>bl)no('場所');return B+o};let tri=0;
  for(const g of h.geo){if(!Number.isInteger(g?.n)||g.n<3||g.n>4e5)no('点');const[o,c,b]=nums(g.i,3,1e9);if(c%3||c<3||(b!==2&&b!==4)||(tri+=c)>12e6)no('面');at(o,c*b);const I=b===2?new Uint16Array(buf,B+o,c):new Uint32Array(buf,B+o,c);for(const i of I)if(i>=g.n)no('面の番号');
    const q=(e,k)=>{if(!Array.isArray(e))no('点');at(e[0],g.n*k*2);nums(e[1],k);nums(e[2],k)};q(g.p,3);at(g.N,g.n*6);if(g.u)q(g.u,2);if(g.m){q(g.m,3);at(g.mN,g.n*6)}if(g.c)at(g.c,g.n*6);if(g.a)at(g.a,g.n*2);if(g.w!==undefined||g.b!==undefined){at(g.b,g.n*4);at(g.w,g.n*4);for(const i of new Uint8Array(buf,B+g.b,g.n*4))if(i>7)no('骨')}}
  for(const t of h.tex){nums(t,2,1e9);at(t[0],t[1]);const u=new Uint8Array(buf,B+t[0],12);if(!mimeOf(u))no('絵')}
  for(const m of h.mat){int(m?.c,0x1000000);if(m.m)int(m.m.t,h.tex.length);if(m.b&&m.b!=='wood'&&m.b!=='cloth')no('材質');if(m.cl){nums(m.cl.v,5);for(const v of m.cl.v.slice(0,2))if(v<.01)no('布');if(![1,2].includes(m.cl.v[4]))no('布');int(m.cl.c,h.tex.length);int(m.cl.h,h.tex.length);int(m.cl.k,0x1000000);num(m.cl.b,20)}for(const k of['cc','ccr','gl','at'])if(m[k]!==undefined)num(m[k],1)}
  let n=0;const go=(e,l=0)=>{if(!e||typeof e!=='object'||typeof l!=='number'||l>12||++n>6000)no('部品');if(e.p)nums(e.p,3);if(e.q)nums(e.q,4,1.01);if(e.s)nums(e.s,3);if(e.shade)nums([e.shade[0],e.shade[1],e.shade[3],e.shade[4]],4,50);if(e.light)nums(e.light,4,2**24);if(e.lit)nums(e.lit,2,2**24);
    if(e.g!==undefined){int(e.g,h.geo.length);int(e.m,h.mat.length);if(h.mat[e.m].cl&&h.geo[e.g].a===undefined||h.mat[e.m].vc&&h.geo[e.g].c===undefined)no('材質と形');if(e.skin&&h.geo[e.g].b===undefined)no('骨')}if(e.bone&&!BONE.includes(e.bone))no('骨');if(e.pin){if(!Array.isArray(e.pin)||e.pin.length!==2)no('かざり');e.pin.forEach(v=>nums(v,6))}
    if(e.k!==undefined&&!Array.isArray(e.k))no('部品');for(const k of e.k||[])go(k,l+1)};
  if(kind==='room'){for(const k of PARTS)go(h.parts?.[k]);
  // 3Dのお部屋は、ランプの光を使って夜を作る。光のないランプは、ひらく前に断る（木の家具で代わりにする）
  const lit=e=>e.lamp&&e.g!==undefined||(e.k||[]).some(lit);if(!lit(h.parts.lamp))no('ランプの光');for(const k of MATS)int(h.mats?.[k],h.mat.length);nums(h.nook,2,2**24);nums(h.stool,2,2**24)}
  if(kind==='mate'){const bare=e=>{if(e.skin||e.light||e.halo||e.pic)no('頭の部品');(e.k||[]).forEach(bare)};go(h.head);bare(h.head);if(h.more!==undefined)for(const k of MORE)if(h.more[k]){go(h.more[k]);bare(h.more[k])}kindOf(h.mate,h.tex.length)}
  h.wear=h.wear&&typeof h.wear==='object'?h.wear:{};for(const k in h.wear){if(!/^[a-z0-9-]{1,40}$/.test(k)||!Array.isArray(h.wear[k])||h.wear[k].length>200)no('服');h.wear[k].forEach(e=>go(e));if(h.fit?.[k])nums(h.fit[k],3,1)}
  return{h,buf,B}}
// 相棒の顔と色の数。知っている項目だけを、確かめて受け取る（ここの数は、色ぬりの式にそのまま入る）
const MORE=['chest','hip'];
const HEX=v=>/^#[0-9a-f]{6}$/i.test(v)?v:no('色'),KIND={glow:1,mu:3,eye:2,es:3,mo:4,nub:5,tall:1},kindOf=(m,tex)=>{if(!m||typeof m!=='object')no('相棒');const o={c:HEX(m.c),ln:HEX(m.ln),lt:HEX(m.lt),ey:HEX(m.ey),open:m.open===true?1:0,bare:m.bare===true?1:0};if(m.eg2!==undefined)o.eg2=Array.isArray(m.eg2)&&m.eg2.length===2?m.eg2.map(HEX):no('色');for(const k of['eg','mc'])o[k]=Array.isArray(m[k])&&m[k].length===2?m[k].map(HEX):no('色');for(const k in KIND)if(m[k]!==undefined)o[k]=typeof m[k]==='number'?num(m[k],3):nums(m[k],KIND[k],3);for(const k of['eye','es'])if(!o[k])no('目');if(m.pic!==undefined)o.pic=int(m.pic,tex);return o};
// 絵を読みこんで、家具と服のもとを作る。d＝お部屋の道具 {lampOn, swing, picture, skyOf, view}
export async function theme(buf,d,kind='room'){const{h,B}=open(buf,kind);
  const pics=await Promise.all(h.tex.map(async([o,n])=>{const i=new Image,u=URL.createObjectURL(new Blob([new Uint8Array(buf,B+o,n)],{type:mimeOf(new Uint8Array(buf,B+o,12))}));try{i.src=u;await i.decode()}finally{URL.revokeObjectURL(u)}return i}));
  const TX={},texAt=({t,r=[1,1],n,raw})=>TX[[t,r,n,raw]]??=(()=>{const x=new Texture(pics[t]);if(!raw)x.colorSpace=SRGBColorSpace;if(n)x.flipY=false;x.wrapS=x.wrapT=RepeatWrapping;x.repeat.set(...nums(r,2));x.anisotropy=4;x.needsUpdate=true;return x})();
  // still＝体と同じ場所の数でできた形（動かしていない部品）。ねている時に髪をおさめるのは、これだけ
  const ML=[],mat=(i,still)=>ML[i*2+(still?1:0)]??=(()=>{const m=h.mat[i];if(m.cl){const[w,hh,y,u,rows]=m.cl.v;return clothMat([texAt({t:m.cl.c}),texAt({t:m.cl.h,raw:1}),{w,h:hh,y,u,rows},m.cl.k],{fade:m.cl.f?1:0,rough:num(m.ro??.9,1),bump:m.cl.b,side:m.s===1||m.s===2?m.s:0})}
    const o={color:m.c,side:m.s===1||m.s===2?m.s:0};if(m.vc)o.vertexColors=true;if(m.ss)o.shadowSide=1;if(m.at)o.alphaTest=m.at;if(m.o!==undefined)Object.assign(o,{transparent:true,opacity:num(m.o,1),depthWrite:!m.nz});if(m.m)o.map=texAt(m.m);else if(m.b){const w=m.b==='wood'?R.wood():R.cloth(0xffffff);o.map=w.map;o.bumpMap=w.bumpMap}
    if(m.basic)return new MeshBasicMaterial({...o,toneMapped:false});if(m.mb)o.bumpMap=o.map;if(o.bumpMap)o.bumpScale=num(m.bs??1,10);Object.assign(o,{roughness:num(m.ro??.7,1),metalness:num(m.me??0,1),flatShading:!!m.flat});if(m.e){o.emissive=m.e;o.emissiveIntensity=num(m.ei??1,10)}if(m.me2){o.emissiveMap=o.map}const M=m.cc?new MeshPhysicalMaterial({...o,clearcoat:m.cc,clearcoatRoughness:m.ccr??0}):new MeshStandardMaterial(o);if(m.gl||kind==='mate')self(M,m.gl||0,m.hat&&hat,still&&bed);return M})(),hat={value:[9,9]},bed={value:0};
  // 数を、もとの大きさにもどす。ひらくたびに作る（とじる時に、いっしょに片づくように）
  const wide=([o,lo,s],n,k)=>{const q=new Uint16Array(buf,B+o,n*k),f=new Float32Array(n*k);for(let i=0;i<f.length;i++)f[i]=lo[i%k]+q[i]*s[i%k];return new BufferAttribute(f,k)},nor=(o,n)=>new BufferAttribute(new Int16Array(buf,B+o,n*3),3,true);
  const geo=(i,c)=>c[i]??=(()=>{const g=h.geo[i],G=new BufferGeometry;G.setAttribute('position',wide(g.p,g.n,3));G.setAttribute('normal',nor(g.N,g.n));if(g.u)G.setAttribute('uv',wide(g.u,g.n,2));const[o,c2,b]=g.i;G.setIndex(new BufferAttribute(b===2?new Uint16Array(buf,B+o,c2):new Uint32Array(buf,B+o,c2),1));
    if(g.m){G.morphAttributes.position=[wide(g.m,g.n,3)];G.morphAttributes.normal=[nor(g.mN,g.n)]}if(g.c)G.setAttribute('color',new BufferAttribute(new Uint16Array(buf,B+g.c,g.n*3),3,true));if(g.a)G.setAttribute('aP',new BufferAttribute(new Int16Array(buf,B+g.a,g.n),1,true));if(g.b!==undefined){G.setAttribute('skinIndex',new BufferAttribute(new Uint8Array(buf,B+g.b,g.n*4),4));G.setAttribute('skinWeight',new BufferAttribute(new Uint8Array(buf,B+g.w,g.n*4),4,true))}return G})();
  // 部品1つ。x＝あとで動かす物の控え
  const off0=e=>e.p?.some(v=>v)||e.s?.some(v=>v!==1)||e.q&&Math.abs(e.q[3])<1,make=(e,x,mv=false)=>{let o;mv||=!!off0(e);if(e.shade){const[w,dd,r,p,q]=e.shade;o=contact(w,dd,!!r,p,q);o.rotation.set(0,0,0);o.position.set(0,0,0)}
    else if(e.light){const[c,i,far,dec]=e.light;o=new PointLight(c,i,far,dec);o.visible=false;x.night.push(n=>{o.visible=!!n;o.intensity=i*(n||0)})}
    else if(e.glow){o=glow(num(e.glow,10));o.visible=false;x.night.push(n=>{o.visible=!!n;o.material.opacity=n})}
    else if(e.halo){o=halo();x.halo=o}
    else if(e.g!==undefined){let m=mat(e.m,kind==='mate'&&!mv);if(e.pic||e.lit||e.scr)m=m.clone();const G=geo(e.g,x.geo);o=e.skin?new SkinnedMesh(G,m):new Mesh(G,m);if(e.skin){o.bind(x.M.body.skeleton,x.M.body.bindMatrix);o.frustumCulled=false}o.castShadow=!!e.cs;o.receiveShadow=!e.nr;if(e.sit)x.sit.push(o);
      if(e.pic==='out'){const t=d.picture(x.pic);m.map=t||d.skyOf(false);d.view(x.g,o,t)}if(e.pic==='frame')m.map=d.picture(x.pic);if(e.lit)x.night.push(n=>{m.emissive.set(n?e.lit[0]:0);m.emissiveIntensity=e.lit[1]*(n||0)});if(e.scr){x.night.push(n=>{m.emissiveIntensity=n===1?.5:.25});x.g.userData.live2=v=>{m.emissiveIntensity=v}}if(e.lamp)x.lamp=[o,e.lamp===1?undefined:int(e.lamp,2**24)]}
    else o=new Group;if(e.up)x.up2.push(o);
    if(e.p)o.position.fromArray(e.p);if(e.q)o.quaternion.fromArray(e.q);if(e.s)o.scale.fromArray(e.s);if(e.ro)o.renderOrder=num(e.ro,10);if(e.live)o.userData.live=true;if(e.cup)x.g.userData.cup=o;if(e.swing)x.swing.push(o);if(e.tuck)x[e.tuck==='up'?'up':'flat']=o;if(e.bone)o.userData.bone=e.bone;if(e.hang)x.hang=o;if(e.pin)x.pin.push([o,...e.pin,...e.pin.map(v=>new Quaternion().setFromUnitVectors(new Vector3(0,0,1),new Vector3(...v.slice(3)).normalize()))]);
    for(const k of e.k||[])o.add(make(k,x,mv));return o};
  // 相棒の頭。顔と色の数に、髪・耳・飾りをのせる形をつけて返す（mate() の kind になる）
  if(kind==='mate'){const K=kindOf(h.mate,h.tex.length);if(K.pic!==undefined)K.pic=texAt({t:K.pic});K.add=({toHead,B})=>{const x={M:null,g:new Group,geo:{},night:[],swing:[],sit:[],pin:[],up2:[]};hat.value=[9,9];const hg=make(h.head,x);hg.userData.own='head';toHead(hg);for(const k of MORE)if(h.more?.[k]){const o=make(h.more[k],x);o.userData.own=k;o.position.y-=k==='chest'?.80:.46;B[k].add(o)}const up=v=>x.up2.forEach(m=>{m.visible=v});
      return{set(y,r){hat.value=[y,r];up(false)},lie(v){bed.value=v},get visible(){return hat.value[0]>8},off(){hat.value=[9,9];up(true)}}};K.end=()=>{ML.forEach(m=>m?.dispose());Object.values(TX).forEach(t=>t.dispose())};return K}
  const part=(k,pic,g=new Group)=>{const x={g,pic,geo:{},night:[],swing:[],sit:[],pin:[],up2:[]},r=make(h.parts[k],x);g.add(...r.children);if(x.lamp)d.lampOn(g,x.lamp[0],true,x.lamp[1]);else if(x.night.length)g.userData.night=n=>x.night.forEach(f=>f(n));if(x.swing.length===3)d.swing(g,x.swing);if(x.flat&&x.up)tuck(g,x.flat,x.up);return g};
  const T=kind==='wear'?{names:Object.keys(h.wear)}:{nook:h.nook,stool:h.stool,look:look(h.look),names:Object.keys(h.wear),window:o=>part('window',o),frame:i=>part('frame',i),cushion:g=>part('cushion','',g),mug:(g,y=0)=>{const q=part('mug');q.position.y=y;g.add(q)}};
  if(kind==='room'){for(const k of PARTS)T[k]??=()=>part(k);for(const k of MATS)T[k]=()=>mat(h.mats[k])}
  // 服と小物。すわると形が変わる布（sit）、服の上のかざり（pin）、いつもまっすぐ下がる物（hang）
  T.wear=(n,M)=>{const x={M,g:new Group,geo:{},night:[],swing:[],sit:[],pin:[],up2:[]},L=h.wear[n].map(e=>make(e,x)),Z=new Vector3(0,0,1),a=new Quaternion,b=new Quaternion,c=new Quaternion;for(const m of L){const k=m.userData.bone;(k?M.B[k]:M.g).add(m);if(k==='head'&&!M.hair&&h.fit?.[n])m.position.add(new Vector3(...h.fit[n])); // 髪のない子は、髪の厚みの分だけ頭に寄せる
    // もこもこの頭の子は、ぼうしを頭のまんなかから外へ広げてのせる
    if(k==='head'&&M.K?.wool){m.position.y-=.56;m.position.multiplyScalar(1.17);m.position.y+=.56;m.scale.multiplyScalar(1.17)}m.traverse(e=>{e.userData.of=n})}
    return{step({bed,busy,night=0,t=0,s}){for(const m of L)m.visible=!bed&&!(x.hang&&busy);for(const m of x.sit)m.morphTargetInfluences[0]=s;for(const[o,p,q,u,v]of x.pin){o.position.set(mix(p[0],q[0],s),mix(p[1],q[1],s),mix(p[2],q[2],s));o.quaternion.slerpQuaternions(u,v,s)}
        if(x.hang&&!bed&&!busy){const P=x.hang.parent;P.updateWorldMatrix(true,false);x.hang.quaternion.copy(P.getWorldQuaternion(a).invert()).multiply(M.g.getWorldQuaternion(b)).multiply(c.setFromAxisAngle(Z,sin(t*1.7)*.05));if(x.halo)x.halo.material.opacity=mix(.45,1,night)}},
      off(){for(const m of L){m.removeFromParent();m.traverse(e=>e.geometry?.dispose())}}}};
  T.end=()=>{ML.forEach(m=>m?.dispose());Object.values(TX).forEach(t=>t.dispose())};return T}
const look=l=>Object.fromEntries(['body','tint','trim','pot','top','leg'].map(k=>[k,hex(l?.[k])]).concat([['towel',[0,1,2].map(i=>hex(l?.towel?.[i]))]])),hex=v=>/^#[0-9a-f]{6}$/i.test(v)?v:'#b0a090';
function halo(){const c=document.createElement('canvas');c.width=c.height=96;const k=c.getContext('2d'),g=k.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'rgba(255,196,110,.85)');g.addColorStop(.35,'rgba(255,170,80,.30)');g.addColorStop(1,'rgba(255,150,60,0)');k.fillStyle=g;k.fillRect(0,0,96,96);return new Sprite(new SpriteMaterial({map:new CanvasTexture(c),transparent:true,depthWrite:false,blending:AdditiveBlending,toneMapped:false}))}
// 自分の色で、ほんのり明るくする材質。hat＝帽子をかぶったら、髪がその下へぺたんとおさまる（[高さ, 半径]）
// bed＝ねている時は、あごより下の長い髪を、枕のまわりにおさめる（ベッドの下へつき抜けないように）
const self=(M,v,hat,bed)=>{const g=num(v,1).toFixed(3);M.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*'+g+';');if(bed){S.uniforms.uBed=bed;S.vertexShader=S.vertexShader.replace('#include <common>','#include <common>\nuniform float uBed;').replace('#include <begin_vertex>',`#include <begin_vertex>
if(uBed>0.&&position.y<1.34){float d=1.34-position.y,k=smoothstep(0.,.4,d);transformed.y=1.34-.22*(1.-exp(-d*4.5));transformed.x*=mix(1.,min(1.,.74/max(abs(position.x),.01)),k);transformed.z=mix(transformed.z,max(transformed.z,-.42),k);}`)}if(hat){S.uniforms.uHat=hat;S.vertexShader=S.vertexShader.replace('#include <common>','#include <common>\nuniform float uHat[2];').replace('#include <begin_vertex>',`#include <begin_vertex>
{float h=uHat[0]-.015-.13*smoothstep(.35,.95,position.z),r=length(position.xz),d=position.y-h;if(d>0.)transformed.y=h+.05*(1.-exp(-d*6.))*step(position.z,.35);if(d>-.34){float k=smoothstep(-.34,.0,d);transformed.xz*=mix(1.,min(1.,min(.90,uHat[1]-.085)/r),k);transformed.y-=.05*k*(1.-smoothstep(0.,.05,d))*smoothstep(.9,1.05,r);}}`)}};M.customProgramCacheKey=()=>'self'+g+(hat?'hat':'')+(bed?'bed':'')};
