// ZIPで受け取ったお部屋（room.bin）を、3Dの家具と服に組み立てる。入っているのは形・色・絵の数だけで、プログラムは入っていない
// 形：'SDR1' + 目次の長さ(4) + 中身の長さ(4) + 目次(JSON) + 中身。目次の番号と場所は、使う前にぜんぶ確かめる
import {Group,Mesh,SkinnedMesh,BufferGeometry,BufferAttribute,MeshStandardMaterial,MeshBasicMaterial,Texture,PointLight,Sprite,SpriteMaterial,CanvasTexture,Vector3,Quaternion,SRGBColorSpace,RepeatWrapping,AdditiveBlending} from 'three';
import {R,contact,glow} from './real.js';
import {tuck} from './bed.js';
const no=m=>{throw new Error('room.bin：'+m)},num=(v,a=1e4)=>Number.isFinite(v)&&Math.abs(v)<=a?v:no('数'),nums=(l,n,a)=>Array.isArray(l)&&l.length===n?l.map(v=>num(v,a)):no('ならび'),int=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:no('番号');
export const PARTS=['sofa','table','snack','shelf','window','frame','lamp','plant','rug','trophy','mobile','desk','bed','chair','chest','flowers','yarn','cushion','mug'],MATS=['wall','floor','skirt','stoolLeg','hug'];
const BONE=['root','hip','chest','head','armL','armR','legL','legR'],{max,min,sin}=Math,mix=(a,b,k)=>a+(b-a)*k;
// 目次を読んで、こわれていないか確かめる
export function open(buf){
  if(!(buf instanceof ArrayBuffer)||buf.byteLength<12)no('短い');const d=new DataView(buf),hl=d.getUint32(4,true),bl=d.getUint32(8,true),B=12+hl;
  if(d.getUint32(0)!==0x53445231||hl>4e6||hl%4||B+bl!==buf.byteLength)no('形');let h;try{h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,12,hl)))}catch{no('目次')}
  if(h?.v!==1||h.body!=='jolly-green')no('版');for(const[k,n]of[['geo',4000],['mat',1000],['tex',60]])if(!Array.isArray(h[k])||h[k].length>n)no(k);
  const at=(o,len)=>{if(!Number.isInteger(o)||o<0||o%4||o+len>bl)no('場所');return B+o};let tri=0;
  for(const g of h.geo){if(!Number.isInteger(g?.n)||g.n<3||g.n>4e5)no('点');const[o,c,b]=nums(g.i,3,1e9);if(c%3||c<3||(b!==2&&b!==4)||(tri+=c)>12e6)no('面');at(o,c*b);const I=b===2?new Uint16Array(buf,B+o,c):new Uint32Array(buf,B+o,c);for(const i of I)if(i>=g.n)no('面の番号');
    const q=(e,k)=>{if(!Array.isArray(e))no('点');at(e[0],g.n*k*2);nums(e[1],k);nums(e[2],k)};q(g.p,3);at(g.N,g.n*6);if(g.u)q(g.u,2);if(g.m){q(g.m,3);at(g.mN,g.n*6)}if(g.w!==undefined||g.b!==undefined){at(g.b,g.n*4);at(g.w,g.n*4);for(const i of new Uint8Array(buf,B+g.b,g.n*4))if(i>7)no('骨')}}
  for(const t of h.tex){nums(t,2,1e9);at(t[0],t[1]);const u=new Uint8Array(buf,B+t[0],12);if(String.fromCharCode(...u.slice(0,4),...u.slice(8,12))!=='RIFFWEBP')no('絵')}
  for(const m of h.mat){int(m?.c,0x1000000);if(m.m)int(m.m.t,h.tex.length);if(m.b&&m.b!=='wood'&&m.b!=='cloth')no('材質')}
  let n=0;const go=(e,l=0)=>{if(!e||typeof e!=='object'||typeof l!=='number'||l>12||++n>6000)no('部品');if(e.p)nums(e.p,3);if(e.q)nums(e.q,4,1.01);if(e.s)nums(e.s,3);if(e.shade)nums([e.shade[0],e.shade[1],e.shade[3],e.shade[4]],4,50);if(e.light)nums(e.light,4,2**24);if(e.lit)nums(e.lit,2,2**24);
    if(e.g!==undefined){int(e.g,h.geo.length);int(e.m,h.mat.length);if(e.skin&&h.geo[e.g].b===undefined)no('骨')}if(e.bone&&!BONE.includes(e.bone))no('骨');if(e.pin){if(!Array.isArray(e.pin)||e.pin.length!==2)no('かざり');e.pin.forEach(v=>nums(v,6))}
    if(e.k!==undefined&&!Array.isArray(e.k))no('部品');for(const k of e.k||[])go(k,l+1)};
  for(const k of PARTS)go(h.parts?.[k]);
  // 3Dのお部屋は、ランプの光を使って夜を作る。光のないランプは、ひらく前に断る（木の家具で代わりにする）
  const lit=e=>e.lamp&&e.g!==undefined||(e.k||[]).some(lit);if(!lit(h.parts.lamp))no('ランプの光');for(const k of MATS)int(h.mats?.[k],h.mat.length);nums(h.nook,2,2**24);nums(h.stool,2,2**24);
  h.wear=h.wear&&typeof h.wear==='object'?h.wear:{};for(const k in h.wear){if(!/^[a-z0-9-]{1,24}$/.test(k)||!Array.isArray(h.wear[k])||h.wear[k].length>200)no('服');h.wear[k].forEach(e=>go(e))}
  return{h,buf,B}}
// 絵を読みこんで、家具と服のもとを作る。d＝お部屋の道具 {lampOn, swing, picture, skyOf, view}
export async function theme(buf,d){const{h,B}=open(buf);
  const pics=await Promise.all(h.tex.map(async([o,n])=>{const i=new Image,u=URL.createObjectURL(new Blob([new Uint8Array(buf,B+o,n)],{type:'image/webp'}));try{i.src=u;await i.decode()}finally{URL.revokeObjectURL(u)}return i}));
  const TX={},texAt=({t,r=[1,1]})=>TX[t+'/'+r]??=(()=>{const x=new Texture(pics[t]);x.colorSpace=SRGBColorSpace;x.wrapS=x.wrapT=RepeatWrapping;x.repeat.set(...nums(r,2));x.anisotropy=4;x.needsUpdate=true;return x})();
  const ML=[],mat=i=>ML[i]??=(()=>{const m=h.mat[i],o={color:m.c,side:m.s===1||m.s===2?m.s:0};if(m.o!==undefined)Object.assign(o,{transparent:true,opacity:num(m.o,1),depthWrite:!m.nz});if(m.m)o.map=texAt(m.m);else if(m.b){const w=m.b==='wood'?R.wood():R.cloth(0xffffff);o.map=w.map;o.bumpMap=w.bumpMap}
    if(m.basic)return new MeshBasicMaterial({...o,toneMapped:false});if(m.mb)o.bumpMap=o.map;if(o.bumpMap)o.bumpScale=num(m.bs??1,10);Object.assign(o,{roughness:num(m.ro??.7,1),metalness:num(m.me??0,1),flatShading:!!m.flat});if(m.e){o.emissive=m.e;o.emissiveIntensity=num(m.ei??1,10)}if(m.me2){o.emissiveMap=o.map}return new MeshStandardMaterial(o)})();
  // 数を、もとの大きさにもどす。ひらくたびに作る（とじる時に、いっしょに片づくように）
  const wide=([o,lo,s],n,k)=>{const q=new Uint16Array(buf,B+o,n*k),f=new Float32Array(n*k);for(let i=0;i<f.length;i++)f[i]=lo[i%k]+q[i]*s[i%k];return new BufferAttribute(f,k)},nor=(o,n)=>new BufferAttribute(new Int16Array(buf,B+o,n*3),3,true);
  const geo=(i,c)=>c[i]??=(()=>{const g=h.geo[i],G=new BufferGeometry;G.setAttribute('position',wide(g.p,g.n,3));G.setAttribute('normal',nor(g.N,g.n));if(g.u)G.setAttribute('uv',wide(g.u,g.n,2));const[o,c2,b]=g.i;G.setIndex(new BufferAttribute(b===2?new Uint16Array(buf,B+o,c2):new Uint32Array(buf,B+o,c2),1));
    if(g.m){G.morphAttributes.position=[wide(g.m,g.n,3)];G.morphAttributes.normal=[nor(g.mN,g.n)]}if(g.b!==undefined){G.setAttribute('skinIndex',new BufferAttribute(new Uint8Array(buf,B+g.b,g.n*4),4));G.setAttribute('skinWeight',new BufferAttribute(new Uint8Array(buf,B+g.w,g.n*4),4,true))}return G})();
  // 部品1つ。x＝あとで動かす物の控え
  const make=(e,x)=>{let o;if(e.shade){const[w,dd,r,p,q]=e.shade;o=contact(w,dd,!!r,p,q);o.rotation.set(0,0,0);o.position.set(0,0,0)}
    else if(e.light){const[c,i,far,dec]=e.light;o=new PointLight(c,i,far,dec);o.visible=false;x.night.push(n=>{o.visible=!!n;o.intensity=i*(n||0)})}
    else if(e.glow){o=glow(num(e.glow,10));o.visible=false;x.night.push(n=>{o.visible=!!n;o.material.opacity=n})}
    else if(e.halo){o=halo();x.halo=o}
    else if(e.g!==undefined){let m=mat(e.m);if(e.pic||e.lit||e.scr)m=m.clone();const G=geo(e.g,x.geo);o=e.skin?new SkinnedMesh(G,m):new Mesh(G,m);if(e.skin){o.bind(x.M.body.skeleton,x.M.body.bindMatrix);o.frustumCulled=false}o.castShadow=!!e.cs;o.receiveShadow=!e.nr;if(e.sit)x.sit.push(o);
      if(e.pic==='out'){const t=d.picture(x.pic);m.map=t||d.skyOf(false);d.view(x.g,o,t)}if(e.pic==='frame')m.map=d.picture(x.pic);if(e.lit)x.night.push(n=>{m.emissive.set(n?e.lit[0]:0);m.emissiveIntensity=e.lit[1]*(n||0)});if(e.scr){x.night.push(n=>{m.emissiveIntensity=n===1?.5:.25});x.g.userData.live2=v=>{m.emissiveIntensity=v}}if(e.lamp)x.lamp=[o,e.lamp===1?undefined:int(e.lamp,2**24)]}
    else o=new Group;
    if(e.p)o.position.fromArray(e.p);if(e.q)o.quaternion.fromArray(e.q);if(e.s)o.scale.fromArray(e.s);if(e.ro)o.renderOrder=num(e.ro,10);if(e.live)o.userData.live=true;if(e.cup)x.g.userData.cup=o;if(e.swing)x.swing.push(o);if(e.tuck)x[e.tuck==='up'?'up':'flat']=o;if(e.bone)o.userData.bone=e.bone;if(e.hang)x.hang=o;if(e.pin)x.pin.push([o,...e.pin,...e.pin.map(v=>new Quaternion().setFromUnitVectors(new Vector3(0,0,1),new Vector3(...v.slice(3)).normalize()))]);
    for(const k of e.k||[])o.add(make(k,x));return o};
  const part=(k,pic,g=new Group)=>{const x={g,pic,geo:{},night:[],swing:[],sit:[],pin:[]},r=make(h.parts[k],x);g.add(...r.children);if(x.lamp)d.lampOn(g,x.lamp[0],true,x.lamp[1]);else if(x.night.length)g.userData.night=n=>x.night.forEach(f=>f(n));if(x.swing.length===3)d.swing(g,x.swing);if(x.flat&&x.up)tuck(g,x.flat,x.up);return g};
  const T={nook:h.nook,stool:h.stool,look:look(h.look),names:Object.keys(h.wear),window:o=>part('window',o),frame:i=>part('frame',i),cushion:g=>part('cushion','',g),mug:(g,y=0)=>{const q=part('mug');q.position.y=y;g.add(q)}};
  for(const k of PARTS)T[k]??=()=>part(k);for(const k of MATS)T[k]=()=>mat(h.mats[k]);
  // 服と小物。すわると形が変わる布（sit）、服の上のかざり（pin）、いつもまっすぐ下がる物（hang）
  T.wear=(n,M)=>{const x={M,g:new Group,geo:{},night:[],swing:[],sit:[],pin:[]},L=h.wear[n].map(e=>make(e,x)),Z=new Vector3(0,0,1),a=new Quaternion,b=new Quaternion,c=new Quaternion;for(const m of L){const k=m.userData.bone;(k?M.B[k]:M.g).add(m);// もこもこの頭の子は、ぼうしを頭のまんなかから外へ広げてのせる
    if(k==='head'&&M.K?.wool){m.position.y-=.56;m.position.multiplyScalar(1.17);m.position.y+=.56;m.scale.multiplyScalar(1.17)}m.traverse(e=>{e.userData.of=n})}
    return{step({bed,busy,night=0,t=0,s}){for(const m of L)m.visible=!bed&&!(x.hang&&busy);for(const m of x.sit)m.morphTargetInfluences[0]=s;for(const[o,p,q,u,v]of x.pin){o.position.set(mix(p[0],q[0],s),mix(p[1],q[1],s),mix(p[2],q[2],s));o.quaternion.slerpQuaternions(u,v,s)}
        if(x.hang&&!bed&&!busy){const P=x.hang.parent;P.updateWorldMatrix(true,false);x.hang.quaternion.copy(P.getWorldQuaternion(a).invert()).multiply(M.g.getWorldQuaternion(b)).multiply(c.setFromAxisAngle(Z,sin(t*1.7)*.05));if(x.halo)x.halo.material.opacity=mix(.45,1,night)}},
      off(){for(const m of L){m.removeFromParent();m.traverse(e=>e.geometry?.dispose())}}}};
  T.end=()=>{ML.forEach(m=>m?.dispose());Object.values(TX).forEach(t=>t.dispose())};return T}
const look=l=>Object.fromEntries(['body','tint','trim','pot','top','leg'].map(k=>[k,hex(l?.[k])]).concat([['towel',[0,1,2].map(i=>hex(l?.towel?.[i]))]])),hex=v=>/^#[0-9a-f]{6}$/i.test(v)?v:'#b0a090';
function halo(){const c=document.createElement('canvas');c.width=c.height=96;const k=c.getContext('2d'),g=k.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'rgba(255,196,110,.85)');g.addColorStop(.35,'rgba(255,170,80,.30)');g.addColorStop(1,'rgba(255,150,60,0)');k.fillStyle=g;k.fillRect(0,0,96,96);return new Sprite(new SpriteMaterial({map:new CanvasTexture(c),transparent:true,depthWrite:false,blending:AdditiveBlending,toneMapped:false}))}
