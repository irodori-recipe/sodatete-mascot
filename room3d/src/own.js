// 自分で作った3D（GLB・VRM）を読んで、相棒の3Dの形（zip.js の SDR1）に変える。お部屋の部品とは別のファイルにして、この画面をひらいた時だけ読みこむ
// 形だけを読み、点の数と絵の大きさを、スマホで動く重さまで軽くする。読んだファイルは、どこにも送らない
import {MeshoptDecoder} from 'meshoptimizer/decoder';
import {MeshoptSimplifier} from 'meshoptimizer/simplifier';
import {BASE,front} from './body.js';
const {min,max,hypot,round,sin,cos,abs,PI}=Math,ng=m=>{throw new Error('own:'+m)};
export const MAXB=80*1048576,FACES=48000;
// ---- 行列（たて4つずつ）
const I4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],mul=(a,b)=>{const o=Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const trs=n=>{if(n.matrix)return n.matrix;const[x,y,z,w]=n.rotation||[0,0,0,1],[a,b,c]=n.scale||[1,1,1],t=n.translation||[0,0,0];return[(1-2*(y*y+z*z))*a,2*(x*y+z*w)*a,2*(x*z-y*w)*a,0,2*(x*y-z*w)*b,(1-2*(x*x+z*z))*b,2*(y*z+x*w)*b,0,2*(x*z+y*w)*c,2*(y*z-x*w)*c,(1-2*(x*x+y*y))*c,0,...t,1]};
const pt=(m,x,y,z)=>[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];
// 法線は、逆行列の転置（＝余因子）でまわす
const cof=m=>{const[a,b,c,,d,e,f,,g,h,i]=m;return[e*i-f*h,f*g-d*i,d*h-e*g,c*h-b*i,a*i-c*g,b*g-a*h,b*f-c*e,c*d-a*f,a*e-b*d]},dir=(k,x,y,z)=>{const v=[k[0]*x+k[3]*y+k[6]*z,k[1]*x+k[4]*y+k[7]*z,k[2]*x+k[5]*y+k[8]*z],l=hypot(...v)||1;return v.map(q=>q/l)};
const srgb=v=>{v=max(0,min(1,v));return round((v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)*255)},hex=([r,g,b])=>srgb(r)*65536+srgb(g)*256+srgb(b);
// ---- GLB を読む
const OK=['KHR_mesh_quantization','EXT_meshopt_compression','KHR_texture_transform','KHR_materials_unlit','VRM','VRMC_vrm','VRMC_materials_mtoon','VRMC_springBone','VRMC_node_constraint','KHR_materials_emissive_strength','KHR_materials_specular','KHR_materials_ior','KHR_materials_clearcoat','KHR_materials_sheen','EXT_texture_webp'];
const TY={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},NC={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},NM={5120:127,5121:255,5122:32767,5123:65535,5125:4294967295};
export async function glb(buf){if(buf.byteLength>MAXB)ng('大きい');if(buf.byteLength<20)ng('形');const d=new DataView(buf);if(d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2)ng('形');let o=12,j,bin;
  while(o+8<=buf.byteLength){const n=d.getUint32(o,true),t=d.getUint32(o+4,true);if(o+8+n>buf.byteLength)ng('とちゅう');if(t===0x4e4f534a)try{j=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,o+8,n)))}catch{ng('形')}else if(t===0x004e4942)bin??=new Uint8Array(buf,o+8,n);o+=8+n}if(!j||!bin)ng('形');
  const need=(j.extensionsRequired||[]).find(e=>!OK.includes(e));if(need)ng(/draco/i.test(need)?'draco':/basisu/i.test(need)?'basis':'ほかの形');
  await MeshoptDecoder.ready;const BV=[],view=i=>BV[i]??=(()=>{const v=j.bufferViews?.[i]||ng('ない'),m=v.extensions?.EXT_meshopt_compression||v.extensions?.KHR_meshopt_compression;if(m){const s=bin.subarray(m.byteOffset||0,(m.byteOffset||0)+m.byteLength),t=new Uint8Array(m.count*m.byteStride);MeshoptDecoder.decodeGltfBuffer(t,m.count,m.byteStride,s,m.mode,m.filter);return{u:t,s:m.byteStride}}return{u:bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength),s:v.byteStride||0}})();
  // 数のならびを、そのままの大きさの小数にもどす
  const acc=(i,raw)=>{const a=j.accessors?.[i]||ng('ない'),T=TY[a.componentType]||ng('数'),k=NC[a.type],z=T.BYTES_PER_ELEMENT,out=raw?new Uint32Array(a.count*k):new Float32Array(a.count*k);if(a.count>4e6)ng('多い');
    const f=(u,off,st,n,put)=>{const dv=new DataView(u.buffer,u.byteOffset,u.byteLength),g={5120:'getInt8',5121:'getUint8',5122:'getInt16',5123:'getUint16',5125:'getUint32',5126:'getFloat32'}[a.componentType];if(n&&off+st*(n-1)+k*z>u.byteLength)ng('とちゅう');for(let q=0;q<n;q++)for(let c=0;c<k;c++)put(q,c,dv[g](off+q*st+c*z,true))};
    const nm=a.normalized&&!raw?NM[a.componentType]:1;if(a.bufferView!==undefined){const v=view(a.bufferView);f(v.u,a.byteOffset||0,v.s||k*z,a.count,(q,c,x)=>{out[q*k+c]=nm===1?x:max(-1,x/nm)})}
    if(a.sparse){const s=a.sparse,vi=view(s.indices.bufferView),IT=TY[s.indices.componentType],w=new DataView(vi.u.buffer,vi.u.byteOffset+(s.indices.byteOffset||0)),at=q=>IT===Uint8Array?w.getUint8(q):IT===Uint16Array?w.getUint16(q*2,true):w.getUint32(q*4,true),vv=view(s.values.bufferView);f(vv.u,s.values.byteOffset||0,k*z,s.count,(q,c,x)=>{const t=at(q);if(t<a.count)out[t*k+c]=nm===1?x:max(-1,x/nm)})}return out};
  return{j,bin,view,acc}}
// 部品を1つ読む。VRMは、頭の骨につながっている所（お顔・髪・耳）だけを使う
export async function read(buf,tick=async()=>{}){const{j,view,acc}=await glb(buf),N=j.nodes||[],W=Array(N.length),up=Array(N.length).fill(-1);N.forEach((n,i)=>(n.children||[]).forEach(c=>up[c]=i));const wm=(i,l=0)=>W[i]??=l>200?ng('形'):up[i]<0?trs(N[i]):mul(wm(up[i],l+1),trs(N[i]));
  const v0=j.extensions?.VRM,v1=j.extensions?.VRMC_vrm,hb=v1?v1.humanoid?.humanBones?.head?.node:v0?.humanoid?.humanBones?.find(b=>b.bone==='head')?.node,vrm=Number.isInteger(hb),inH=i=>{for(let l=0;i>=0&&l<200;l++,i=up[i])if(i===hb)return true;return false};
  const seen=new Set,go=(i,l=0)=>{if(seen.has(i)||l>200)return;seen.add(i);(N[i]?.children||[]).forEach(c=>go(c,l+1))},roots=(j.scenes?.[j.scene||0]?.nodes)||N.map((_,i)=>i).filter(i=>up[i]<0);roots.forEach(r=>go(r));
  const turn=v0&&!v1?[-1,0,0,0,0,1,0,0,0,0,-1,0,0,0,0,1]:I4,by=new Map;let many=0;
  for(const i of seen){const n=N[i];if(n.mesh===undefined)continue;const sk=n.skin!==undefined?j.skins[n.skin]:null,JM=sk&&(()=>{const ib=sk.inverseBindMatrices!==undefined?acc(sk.inverseBindMatrices):null;return sk.joints.map((q,k)=>mul(mul(turn,wm(q)),ib?[...ib.subarray(k*16,k*16+16)]:I4))})(),jh=sk?.joints.map(inH),M=mul(turn,wm(i));if(vrm&&!sk&&!inH(i))continue;
    for(const p of j.meshes[n.mesh].primitives){const A=p.attributes;if((p.mode??4)!==4||A.POSITION===undefined)continue;if(p.extensions?.KHR_draco_mesh_compression)ng('draco');const P=acc(A.POSITION),c=P.length/3;let ix=p.indices!==undefined?acc(p.indices,1):Uint32Array.from({length:c},(_,q)=>q);for(const q of ix)if(q>=c)ng('形');let Nn=A.NORMAL!==undefined?acc(A.NORMAL):null,U=A.TEXCOORD_0!==undefined?acc(A.TEXCOORD_0):null,C=A.COLOR_0!==undefined?acc(A.COLOR_0):null;const cs=C?C.length/c:0,Jn=sk&&A.JOINTS_0!==undefined?acc(A.JOINTS_0,1):null,Wt=Jn&&acc(A.WEIGHTS_0);
      const hw=vrm&&Jn?new Float32Array(c):null,O=new Float32Array(c*3),Q=Nn&&new Float32Array(c*3),K=Jn?null:cof(M);
      for(let q=0;q<c;q++){let m=M,k=K;if(Jn){m=Array(16).fill(0);let s=0;for(let e=0;e<4;e++){const w=Wt[q*4+e],b=JM[Jn[q*4+e]];if(!w||!b)continue;s+=w;for(let r=0;r<16;r++)m[r]+=b[r]*w;if(hw&&jh[Jn[q*4+e]])hw[q]+=w}if(s>0&&abs(s-1)>.001)m=m.map(r=>r/s);if(hw&&s)hw[q]/=s;k=Nn&&cof(m)}O.set(pt(m,P[q*3],P[q*3+1],P[q*3+2]),q*3);if(Nn)Q.set(dir(k,Nn[q*3],Nn[q*3+1],Nn[q*3+2]),q*3)}
      if(hw){const t=[];for(let q=0;q<ix.length;q+=3)if(hw[ix[q]]+hw[ix[q+1]]+hw[ix[q+2]]>1.5)t.push(ix[q],ix[q+1],ix[q+2]);ix=Uint32Array.from(t)}if(!ix.length)continue;
      if(!Jn){const[a,b,cc,,e,f,g,,h,ii,jj]=M;if(a*(f*jj-g*ii)-b*(e*jj-g*h)+cc*(e*ii-f*h)<0)for(let q=0;q<ix.length;q+=3){const t=ix[q+1];ix[q+1]=ix[q+2];ix[q+2]=t}}
      const mi=p.material??-1,mt=j.materials?.[mi],bt=(mt?.pbrMetallicRoughness||{}).baseColorTexture,tt=bt?.extensions?.KHR_texture_transform;if(U&&tt){const[ox,oy]=tt.offset||[0,0],[sx,sy]=tt.scale||[1,1],a=tt.rotation||0;for(let q=0;q<c;q++){const u=U[q*2]*sx,v=U[q*2+1]*sy;U[q*2]=cos(a)*u+sin(a)*v+ox;U[q*2+1]=cos(a)*v-sin(a)*u+oy}}
      many+=ix.length/3;if(many>3e6)ng('多い');by.has(mi)||by.set(mi,[]);by.get(mi).push({P:O,N:Q,U,C,cs,I:ix,c})}}
  if(!by.size)ng('からっぽ');if(by.size>40)ng('材質');
  // おなじ材質を1つにまとめて、使っていない点を捨て、面の数をそろえる
  const geos=[],mats=[],tex=[],ti=new Map;await MeshoptSimplifier.ready;
  for(const[mi,L]of by){const mt=j.materials?.[mi]||{},pb=mt.pbrMetallicRoughness||{},src=pb.baseColorTexture!==undefined?j.textures?.[pb.baseColorTexture.index]:null,im=src?.extensions?.EXT_texture_webp?.source??src?.source,hasC=L.some(g=>g.C);
    const fac=pb.baseColorFactor||[1,1,1,1],mode=mt.alphaMode||'OPAQUE';if(mode!=='OPAQUE'&&fac[3]<.05)continue;let t=-1;if(Number.isInteger(im)){t=ti.get(im)??-1;if(t<0){const e=j.images?.[im];if(e?.bufferView!==undefined){tex.push(new Blob([view(e.bufferView).u],{type:e.mimeType||'image/png'}));ti.set(im,t=tex.length-1)}}}
    let n=0,m=0;for(const g of L){n+=g.c;m+=g.I.length}const P=new Float32Array(n*3),Nn=new Float32Array(n*3),U=new Float32Array(n*2),C=hasC?new Float32Array(n*3).fill(1):null,I=new Uint32Array(m);let a=0,b=0;
    for(const g of L){P.set(g.P,a*3);Nn.set(g.N||flat(g.P,g.I),a*3);if(g.U)U.set(g.U,a*2);if(g.C)for(let q=0;q<g.c;q++)for(let k=0;k<3;k++)C[(a+q)*3+k]=g.C[q*g.cs+k];for(let q=0;q<g.I.length;q++)I[b+q]=g.I[q]+a;a+=g.c;b+=g.I.length}
    mats.push({c:hex(fac),ro:r5(max(.3,min(.72,pb.roughnessFactor??.72))),...(pb.metallicFactor>0&&!pb.metallicRoughnessTexture?{me:r5(min(.4,pb.metallicFactor))}:{}),t,s:mt.doubleSided?2:0,at:mode==='OPAQUE'?0:mode==='MASK'?mt.alphaCutoff??.5:.35,f:/face|eye|mouth|brow|顔|目|口/i.test(mt.name||'')?1:0});geos.push({P,N:Nn,U:t>=0?U:null,C,I,m:mats.length-1})}
  if(!geos.length)ng('からっぽ');let all=geos.reduce((s,g)=>s+g.I.length/3,0);const before=all;
  if(all>FACES)for(const g of geos){await tick();const n=g.P.length/3,at=new Float32Array(n*5);for(let i=0;i<n;i++){at.set(g.N.subarray(i*3,i*3+3),i*5);if(g.U){at[i*5+3]=g.U[i*2];at[i*5+4]=g.U[i*2+1]}}const lo=[9e9,9e9,9e9],hi=[-9e9,-9e9,-9e9];g.P.forEach((v,i)=>{lo[i%3]=min(lo[i%3],v);hi[i%3]=max(hi[i%3],v)});
    const want=max(12,round(g.I.length/3*FACES/all))*3;g.I=MeshoptSimplifier.simplifyWithAttributes(g.I,g.P,3,at,5,[.35,.35,.35,.5,.5],null,want,.03,[])[0]}
  geos.forEach(pack1);all=geos.reduce((s,g)=>s+g.I.length/3,0);return{geos:geos.filter(g=>g.I.length),mats,tex:await shrink(tex,tick),vrm,before,tris:all,tripo:N.some(n=>/^tripo_/.test(n.name||'')),head:vrm?pt(mul(turn,wm(hb)),0,0,0):null}}
// 面の向きから、点の向きを作る（向きの入っていないデータ用）
function flat(P,I){const o=new Float32Array(P.length);for(let i=0;i<I.length;i+=3){const[a,b,c]=[I[i]*3,I[i+1]*3,I[i+2]*3],u=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],v=[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];for(const q of[a,b,c])for(let k=0;k<3;k++)o[q+k]+=n[k]}for(let i=0;i<o.length;i+=3){const l=hypot(o[i],o[i+1],o[i+2]);if(l)for(let k=0;k<3;k++)o[i+k]/=l;else o[i+1]=1}return o}
// 使っていない点を捨てる
function pack1(g){const re=new Int32Array(g.P.length/3).fill(-1),keep=[];for(const i of g.I)if(re[i]<0){re[i]=keep.length;keep.push(i)}const cut=(a,k)=>{if(!a)return null;const o=new Float32Array(keep.length*k);keep.forEach((i,t)=>{for(let q=0;q<k;q++)o[t*k+q]=a[i*k+q]});return o};g.P=cut(g.P,3);g.N=cut(g.N,3);g.U=cut(g.U,2);g.C=cut(g.C,3);g.I=g.I.map(i=>re[i])}
// ---- 絵：大きすぎる物を小さくして、WebP（作れない端末では、JPEGかPNG）にする
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},blobOf=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
export async function still(c,q=.9){const b=await blobOf(c,'image/webp',q);if(b?.type==='image/webp')return b;const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let a=false;for(let i=3;i<d.length;i+=4)if(d[i]<250){a=true;break}return a?blobOf(c,'image/png'):blobOf(c,'image/jpeg',q)}
async function shrink(L,tick){const top=L.length>6?512:1024,o=[];for(const b of L){await tick();let i;try{i=await createImageBitmap(b)}catch{ng('絵')}const k=min(1,top/max(i.width,i.height)),c=canvas(max(1,round(i.width*k)),max(1,round(i.height*k))),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);i.close?.();o.push(await still(c))}return o}
// ---- 体に合わせる。体の大きさは body.js と同じ（足の裏が0、頭のてっぺんが2.55）
export const box=(p,f=()=>true)=>{const lo=[9e9,9e9,9e9],hi=[-9e9,-9e9,-9e9];for(const g of p.geos)for(let i=0;i<g.P.length;i+=3)if(f(g.P[i],g.P[i+1],g.P[i+2]))for(let k=0;k<3;k++){lo[k]=min(lo[k],g.P[i+k]);hi[k]=max(hi[k],g.P[i+k])}return[lo,hi]};
// はじめの置き場所。見本の体に合わせて作った物は、そのまま。ほかは、頭・背中・こしの大きさに合わせる
export function fit(p,bone){const[lo,hi]=box(p),w=hi[0]-lo[0],mid=a=>(a[0][0]+a[1][0])/2;
  if(!p.vrm&&abs(mid([lo,hi]))<(bone==='hip'?1:.5)&&hi[1]>(bone==='head'?1.9:.3)&&hi[1]<4.2&&lo[1]>-.35&&w>(bone==='head'?1:.25)&&w<4.2&&(bone!=='head'||hi[1]-lo[1]>.5))return{b:1,c:[0,0,0],o:[0,0,0],own:1};
  if(p.head){const s=1.56/max(.01,hi[1]-p.head[1]);return{b:s,c:[p.head[0],p.head[1],p.head[2]],o:[0,1.17,-.10]}}
  if(bone==='head'){const t=box(p,(x,y)=>y>hi[1]-(hi[1]-lo[1])*.45),s=1.95/max(.001,t[1][0]-t[0][0]);return{b:s,c:[mid(t),hi[1],(t[0][2]+t[1][2])/2],o:[0,2.72,-.04]}}
  const s=(bone==='chest'?2.1:1)/max(.001,bone==='chest'?w:max(w,hi[1]-lo[1],hi[2]-lo[2]));return bone==='chest'?{b:s,c:[mid([lo,hi]),(lo[1]+hi[1])/2,hi[2]],o:[0,.98,-.30]}:{b:s,c:[mid([lo,hi]),(lo[1]+hi[1])/2,hi[2]],o:[0,.50,-.28]}}
export const T0={s:1,w:1,d:1,x:0,y:0,z:0,rx:0,ry:0,rz:0,cut:0,len:1};
// はじめの動かし方：Tripoの3Dは横を向いているので、正面に向ける。長い髪が床より下へ出る時は、ちぢめる
export function first(p,f,t={...T0,ry:p.tripo?-90:0}){t={...t},M=mat(f,t);let y=9;for(const g of p.geos)for(let i=0;i<g.P.length;i+=3)y=min(y,pt(M,g.P[i],g.P[i+1],g.P[i+2])[1]);if(y<.10&&!f.own)t.len=max(.2,Math.floor(1.05/(1.15-y)*100)/100);return t}
// 肩より下の長さ。1でそのまま
const long=(v,k)=>{if(k!==1&&v[1]<1.15)v[1]=1.15-(1.15-v[1])*k;return v};
// 動かした量を、1つの行列にする
export function mat(f,t){const q=PI/180,[a,b,c]=[t.rx*q,t.ry*q,t.rz*q],[sa,ca,sb,cb,sc,cc]=[sin(a),cos(a),sin(b),cos(b),sin(c),cos(c)],R=mul(mul([1,0,0,0,0,ca,sa,0,0,-sa,ca,0,0,0,0,1],[cc,sc,0,0,-sc,cc,0,0,0,0,1,0,0,0,0,1]),[cb,0,-sb,0,0,1,0,0,sb,0,cb,0,0,0,0,1]),k=f.b*t.s;
  return mul([1,0,0,0,0,1,0,0,0,0,1,0,f.o[0]+t.x,f.o[1]+t.y,f.o[2]+t.z,1],mul([k*t.w,0,0,0,0,k,0,0,0,0,k*t.d,0,0,0,0,1],mul(R,[1,0,0,0,0,1,0,0,0,0,1,0,-f.c[0],-f.c[1],-f.c[2],1])))}
// 点の色（消す色をさがす時に使う）
export async function tint(p){const px=[];for(const b of p.tex){let i;try{i=await createImageBitmap(b)}catch{ng('絵')}if(max(i.width,i.height)>2048)ng('絵');const c=canvas(i.width,i.height),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);px.push(x.getImageData(0,0,c.width,c.height))}
  p.rgb=p.geos.map(g=>{const m=p.mats[g.m],k=[m.c>>16&255,m.c>>8&255,m.c&255],n=g.P.length/3,o=new Uint8Array(n*3),d=px[m.t];for(let i=0;i<n;i++){let v=k;if(d&&g.U){const u=g.U[i*2]-Math.floor(g.U[i*2]),w=g.U[i*2+1]-Math.floor(g.U[i*2+1]),q=(min(d.height-1,Math.floor(w*d.height))*d.width+min(d.width-1,Math.floor(u*d.width)))*4;v=k.map((a,e)=>a*d.data[q+e]/255)}o.set(v,i*3)}return o});return p}
// 明るさのちがい（影）には甘く、色みのちがいにきびしい、色の近さ
export const near=(a,b)=>{const la=(a[0]+a[1]+a[2])/3,lb=(b[0]+b[1]+b[2])/3,k=max(40,lb)/max(40,la);return hypot((a[0]*k-b[0]),(a[1]*k-b[1]),(a[2]*k-b[2]))*1.15+abs(la-lb)*.28};
// 消す色に近い面と、切り取る高さより下の面をのぞいた、面の番号。まわりと見くらべて、点々と残った所・消えた所をそろえる
export function faces(g,rgb,M,{cut=0,key=[]}){let I=g.I;const n=g.P.length/3;
  if(key.length&&rgb){let w=new Float32Array(n);for(let i=0;i<n;i++){const c=[rgb[i*3],rgb[i*3+1],rgb[i*3+2]];w[i]=key.some(k=>near(c,k.c)<k.r)?1:0}
    const id=new Map,sm=new Int32Array(n);let u=0;for(let i=0;i<n;i++){const k=round(g.P[i*3]*2e4)+','+round(g.P[i*3+1]*2e4)+','+round(g.P[i*3+2]*2e4);let q=id.get(k);if(q===undefined)id.set(k,q=u++);sm[i]=q}
    let v=new Float32Array(u),ct=new Float32Array(u);for(let i=0;i<n;i++){v[sm[i]]+=w[i];ct[sm[i]]++}for(let i=0;i<u;i++)v[i]/=ct[i];for(let r=0;r<4;r++){const s=Float32Array.from(v),c=new Float32Array(u).fill(1);for(let i=0;i<I.length;i+=3){const a=sm[I[i]],b=sm[I[i+1]],d=sm[I[i+2]];s[a]+=v[b]+v[d];s[b]+=v[a]+v[d];s[d]+=v[a]+v[b];c[a]+=2;c[b]+=2;c[d]+=2}for(let i=0;i<u;i++)v[i]=s[i]/c[i]>.5?1:0}
    let o=[];for(let i=0;i<I.length;i+=3)if(v[sm[I[i]]]+v[sm[I[i+1]]]+v[sm[I[i+2]]]<2)o.push(I[i],I[i+1],I[i+2]);
    // 小さなかけらは捨てる
    const f=new Int32Array(u).map((_,i)=>i),rt=a=>{while(f[a]!==a)a=f[a]=f[f[a]];return a};for(let i=0;i<o.length;i+=3){const a=rt(sm[o[i]]);f[rt(sm[o[i+1]])]=a;f[rt(sm[o[i+2]])]=rt(a)}const sz=new Map;for(let i=0;i<o.length;i+=3){const r=rt(sm[o[i]]);sz.set(r,(sz.get(r)||0)+1)}const lim=max(...sz.values(),0)*.012;I=o.filter((_,i)=>sz.get(rt(sm[o[i-i%3]]))>=lim)}
  if(cut>0){const o=[],y=i=>M[1]*g.P[i*3]+M[5]*g.P[i*3+1]+M[9]*g.P[i*3+2]+M[13];for(let i=0;i<I.length;i+=3)if(y(I[i])+y(I[i+1])+y(I[i+2])>cut*3)o.push(I[i],I[i+1],I[i+2]);I=o}
  return Uint32Array.from(I)}
// 髪といっしょに入っている「仮の頭」（マネキン）をさがす。正面の下の方にある、髪とちがう色のかたまり。見つかったら、その大きさから、髪の置き場所もきちんと決める
export function dummy(p,f,t){const M=mat(f,t),k=cof(M),V=[],mid=(L,q=.5)=>L.length?L.sort((a,b)=>a-b)[min(L.length-1,Math.floor(L.length*q))]:0;let top=-9;p.geos.forEach((g,e)=>{for(let i=0;i<g.P.length/3;i++){const v=pt(M,g.P[i*3],g.P[i*3+1],g.P[i*3+2]);top=max(top,v[1]);V.push([...v,dir(k,g.N[i*3],g.N[i*3+1],g.N[i*3+2])[2],[...p.rgb[e].subarray(i*3,i*3+3)]])}});
  const F=V.filter(v=>abs(v[0])<.22&&v[2]>.15&&v[3]>.2),H=V.filter(v=>v[1]>top-.3),med=L=>[0,1,2].map(i=>mid(L.map(v=>v[4][i])));if(F.length<12||H.length<12)return null;const hair=med(H);
  const look=(c,rr,q=rr)=>{const h=V.filter(v=>near(v[4],c)<q&&v[1]<top-.5),ch=mid(h.filter(v=>abs(v[0])<.14&&v[2]>.05).map(v=>v[1]),.004),ex=mid(h.map(v=>abs(v[0])),.999),er=h.filter(v=>abs(v[0])>ex*.94),ey=er.reduce((s,v)=>s+v[1],0)/er.length,ez=er.reduce((s,v)=>s+v[2],0)/er.length,y5=ch+.63*(ey-ch),L=h.filter(v=>abs(v[1]-y5)<.03),wd=mid(L.filter(v=>v[2]>ez+.03).map(v=>abs(v[0])),.99),fr=mid(L.map(v=>v[2]),.995),lim=v=>max(.6,min(1.7,v)),S=[.81/wd,.41/(ey-ch),.63/(fr-ez)];
  const out={key:[{c,r:rr}],f,t};let ok=false;if(er.length>3&&ey-ch>.05&&S.every(Number.isFinite)&&S[1]>.66&&S[1]<1.55&&S[0]>.55&&S[0]<1.9){const sy=lim(S[1]),sx=lim(S[0]),sz=lim(S[2]),w=max(.75,min(1.3,sx/sy)),d=max(.75,min(1.3,sz/sy)),x=(mid(h.map(v=>v[0]),.001)+mid(h.map(v=>v[0]),.999))/2;
    ok=true;
    // いまの形を T で見た時の、あご・お顔の前を、体のあご・お顔の前に合わせる
    const q={...t,len:1},at=()=>{const m=mat(f,q),i=M,u=[x,ch,fr],b=inv(i,u);return pt(m,...b)};const put=()=>{const g=at();q.x=r3(q.x-g[0]);q.y=r3(q.y+1.20-g[1]);q.z=r3(q.z+.665-g[2])};q.s=r3(t.s*sy);q.w=r3(w);q.d=r3(d);put();
    // 髪が、頭のてっぺんとうしろを、ちゃんとおおう大きさにする（耳の形で、小さく測ってしまうことがある）
    const R=V.filter(v=>near(v[4],c)>=rr&&abs(v[0])<.5).map(v=>inv(M,v)),see=()=>{const m=mat(f,q);return R.map(v=>pt(m,...v))},up=mid(see().filter(v=>abs(v[0])<.3).map(v=>v[1]),.995),k=max(1,min(1.4,1.36/(up-1.20)));q.s=r3(q.s*k);q.w=r3(q.w/k);q.d=r3(q.d/k);put();
    const bk=mid(see().filter(v=>v[1]>1.6&&v[1]<2.2).map(v=>v[2]),.02);q.d=r3(q.d*max(1,min(1.5,1.44/(.665-bk))));put();out.t=q;out.t.len=first(p,f,q).len}return{out,ok,e:ok?max(...S)/min(...S):9}};
  // さがす順：いちばん下（あご）→ 下から少しずつ上へ（あごの下まで髪がある時）
  const from=A=>{if(A.length<8)return null;let c=med(A);if(A.filter(v=>near(v[4],c)<60).length<A.length*.6||near(hair,c)<45)return null;const q=V.filter(v=>v[3]>.5&&abs(v[0])<.5&&v[1]<top-.7&&near(v[4],c)<60);if(q.length>20)c=med(q);
    const a=look(c,round(max(32,min(60,near(hair,c)*.6))));if(a.ok)return a;
    // 髪の色がまざって測れなかった時は、いちばん色のうすい所だけで、もう一度
    const sat=v=>(max(...v[4])-min(...v[4]))/max(1,...v[4]),Q=[...A].sort((x,y)=>sat(x)-sat(y)).slice(0,max(6,A.length>>2)),b=look(med(Q),30,20);return b.ok?b:null};
  F.sort((a,b)=>a[1]-b[1]);const a=from(F.slice(0,max(12,round(F.length*.12))));if(a)return a.out;
  let best=null;for(let y=F[0][1]+.1;y<top-.7;y+=.1){const b=from(F.filter(v=>abs(v[1]-y)<.08));if(b&&(!best||b.e<best.e))best=b}return best&&best.out}
const r3=v=>round(v*1e3)/1e3,inv=(m,v)=>{const k=cof(m),D=m[0]*k[0]+m[1]*k[1]+m[2]*k[2],x=v[0]-m[12],y=v[1]-m[13],z=v[2]-m[14];return[(k[0]*x+k[1]*y+k[2]*z)/D,(k[3]*x+k[4]*y+k[5]*z)/D,(k[6]*x+k[7]*y+k[8]*z)/D]};
// 耳。左右に1つずつ、肌の色で作る（round まるい耳、elf とがった耳）
function ears(kind){const U=20,V=14,P=[],N=[],I=[],elf=kind==='elf';for(const s of[-1,1]){const b=P.length/3,at=(u,v)=>{const a=u*PI,q=v*2*PI,l=-cos(a),r=sin(a),L=elf?.27:.13,wy=elf?.135*r*(1-.42*max(0,l)**1.5):.155*r,wz=(elf?.060:.066)*r,x=l*L,bend=elf?.16*max(0,l+.2)**1.6:0,dent=max(0,sin(q))*r*(elf?.035:.045)*max(0,1-(l*l)*1.3);return[(elf?.90:.83)+x,1.56+cos(q)*wy+bend,-.02+sin(q)*wz-dent*1.25-(elf?.10*max(0,l):0)]};for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){const p=at(i/U,j/V);P.push(p[0]*s,p[1],p[2])}for(let i=0;i<U;i++)for(let j=0;j<V;j++){const p=b+i*(V+1)+j,q=p+V+1;s>0?I.push(p,q,p+1,p+1,q,q+1):I.push(p,p+1,q,p+1,q+1,q)}}
  const g={P:Float32Array.from(P),I:Uint32Array.from(I),U:null,C:null};g.N=flat(g.P,g.I);const W=V+1;for(const b of[0,(U+1)*W])for(let i=0;i<=U;i++){const a=(b+i*W)*3,z=(b+i*W+V)*3,n=[0,1,2].map(k=>g.N[a+k]+g.N[z+k]),l=hypot(...n)||1;for(let k=0;k<3;k++)g.N[a+k]=g.N[z+k]=n[k]/l}return g}
// 八重歯。口の線のすぐ下に、小さな牙を1本
function fang(L,nub){const s=L.fang==='l'?-1:1,y=L.ey-.08+L.my-.030,P=[],I=[],n=10,f=(x,y)=>front({...BASE,nub},x,y);const X=.054*s,z=f(X,y);P.push(X,y-.052,f(X,y-.052)+.014);for(let i=0;i<=n;i++){const a=i/n*PI;P.push(X+cos(a)*.021,y+.002,z+.004+sin(a)*.016)}for(let i=1;i<=n;i++)I.push(0,i+1,i,0,i,i+1);const g={P:Float32Array.from(P),I:Uint32Array.from(I.filter((_,i)=>i%6<3)),U:null,C:null};g.N=flat(g.P,g.I);return g}
// ---- SDR1 に書き出す
const r5=v=>round(v*1e5)/1e5;
export function writer(){const B=[];let off=0;return{add(a){const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),o=off;B.push(u);off+=u.length;const p=(4-off%4)%4;if(p){B.push(new Uint8Array(p));off+=p}return o},
  end(h){const e=new TextEncoder,j=e.encode(JSON.stringify(h)),p=(4-j.length%4)%4,o=new Uint8Array(12+j.length+p+off),d=new DataView(o.buffer);o.set(e.encode('SDR1'));d.setUint32(4,j.length+p,true);d.setUint32(8,off,true);o.set(j,12);o.fill(32,12+j.length,12+j.length+p);let q=12+j.length+p;for(const b of B){o.set(b,q);q+=b.length}return o}}}
const quant=(a,k)=>{const n=a.length/k,lo=Array(k).fill(9e9),hi=Array(k).fill(-9e9);for(let i=0;i<a.length;i++){const j=i%k;if(a[i]<lo[j])lo[j]=a[i];if(a[i]>hi[j])hi[j]=a[i]}const s=lo.map((l,j)=>(hi[j]-l)/65535||1e-9),q=new Uint16Array(n*k);for(let i=0;i<a.length;i++)q[i]=round((a[i]-lo[i%k])/s[i%k]);return[q,lo,s]};
const geoOut=(w,g)=>{const n=g.P.length/3,q=new Int16Array(n*3);for(let i=0;i<q.length;i++)q[i]=round(max(-1,min(1,g.N[i]))*32767);const[p,lo,s]=quant(g.P,3),I=n<65536?Uint16Array.from(g.I):g.I,e={n,i:[w.add(I),I.length,n<65536?2:4],p:[w.add(p),lo,s],N:w.add(q)};if(g.U){const[u,l,z]=quant(g.U,2);e.u=[w.add(u),l,z]}if(g.C){const c=new Uint16Array(n*3);for(let i=0;i<c.length;i++)c[i]=round(max(0,min(1,g.C[i]))*65535);e.c=w.add(c)}return e};
const matOut=(m,C,o,base)=>({c:m.c,ro:m.ro??.72,...(m.me?{me:m.me}:{}),cc:.08,ccr:.5,gl:o.gl,...(m.s?{s:2}:{}),...(m.t>=0?{m:{t:base+m.t,n:1}}:{}),...(C?{vc:1}:{}),...(m.at?{at:r5(m.at)}:{}),...(o.hat?{hat:1}:{})});
export const BONES3={head:[0,1.24,0],chest:[0,.80,0],hip:[0,.46,0]};
// お顔と、服の下。前（左半分）とうしろ（右半分）を1まいに描く。場所は体の絵の決まり（kinds.js の SKIN）と同じ
export function face(L){const u=360,W=1.9*u,H=2.7*u,c=canvas(W*2,H),x=c.getContext('2d');x.fillStyle=L.skin;x.fillRect(0,0,W*2,H);const dark=h=>'#'+[1,3,5].map(i=>round(parseInt(h.slice(i,i+2),16)*.80).toString(16).padStart(2,'0')).join('');
  for(const s of[0,1]){x.save();x.beginPath();x.rect(s*W,0,W,H);x.clip();x.setTransform(u,0,0,-u,(s+.5)*W,H-.06*u);
    if(L.under){x.fillStyle=L.under;x.fill(new Path2D('M-.9 .195L-.9 .600C-.62 .605 -.52 .635 -.465 .685C-.405 .745 -.372 .86 -.36 1.20L.36 1.20C.372 .86 .405 .745 .465 .685C.52 .635 .62 .605 .9 .600L.9 .195L.03 .195L0 .27L-.03 .195Z'));x.fillStyle=L.skin;x.beginPath();x.ellipse(0,1.19,.255,.115,0,0,7);x.fill();x.strokeStyle=dark(L.under);x.lineWidth=.012;x.save();x.beginPath();x.rect(-1,.9,2,.25);x.clip();x.beginPath();x.ellipse(0,1.19,.255,.115,0,0,7);x.stroke();x.restore();x.stroke(new Path2D('M0 .27L0 .335M-.9 .50L.9 .50'))}
    if(!s&&L.face==='app'&&L.mole)for(const e of L.mole==='b'?[-1,1]:[L.mole==='l'?-1:1]){x.fillStyle=L.ln;x.beginPath();x.arc((L.ex+.005)*e,L.ey-.150,.0135,0,7);x.fill()}
    if(!s&&L.face==='app'&&L.cheek){const y=L.ey-.175;for(const e of[-1,1]){const X=(L.ex+.123)*e,[r,g,b]=[1,3,5].map(i=>parseInt(L.cheek.slice(i,i+2),16)),G=x.createRadialGradient(X,y,0,X,y,.19);G.addColorStop(0,`rgba(${r},${g},${b},.62)`);G.addColorStop(.55,`rgba(${r},${g},${b},.30)`);G.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=G;x.fillRect(X-.2,y-.2,.4,.4)}}x.restore()}return c}
export const LOOK={face:'app',skin:'#fbdccf',el:['#66402e','#c98d5a'],er:null,ex:.292,ey:1.657,ew:1,eh:1,open:1,my:0,ln:'#6b3226',cheek:'#ff9fb0',under:'#cfe0ee',gl:.24,ear:'',mole:'',fang:''};
const metaOf=(L,pic)=>({c:L.skin,ln:L.ln,lt:L.ln,ey:L.el[0],eg:L.el,...(L.er?{eg2:L.er}:{}),mc:['#f3a3a1','#fcc6c2'],open:!!L.open,glow:r5(min(.28,L.gl+.04)),mu:.62,eye:[r5(L.ex),r5(L.ey)],es:[r5(.066*L.ew),r5(.110*L.eh),.026],tall:r5(.110*L.eh),mo:[r5(L.ey-.08+L.my),.092,.125,.84],nub:[r5(L.ey-.025+L.my),.655,.105,.085,.16],pic,...(L.face==='own'?{bare:true}:{})});
// P＝{parts:[{p 形, bone, f はじめの置き場所, t 動かした量, key 消す色, hide 帽子の時かくす}], look}
export async function make(P){const w=writer(),h={v:1,body:'jolly-green',kind:'mate',geo:[],mat:[],tex:[]},put=async b=>{const u=new Uint8Array(await b.arrayBuffer());return h.tex.push([w.add(u),u.length])-1};
  const pic=await put(await still(face(P.look),.95)),K={head:[],chest:[],hip:[]};for(const q of P.parts){const M=mat(q.f,q.t),k=cof(M),base=h.tex.length;for(const b of q.p.tex)await put(b);const S=[];
    q.p.geos.forEach((g,i)=>{const I=faces(g,q.p.rgb?.[i],M,{cut:q.t.cut>0?1.15-(1.15-q.t.cut)/(q.t.cut<1.15?q.t.len:1):0,key:q.key});if(!I.length)return;const n=g.P.length/3,o={P:new Float32Array(n*3),N:new Float32Array(n*3),U:g.U,C:g.C,I};for(let e=0;e<n;e++){o.P.set(long(pt(M,g.P[e*3],g.P[e*3+1],g.P[e*3+2]),q.t.len),e*3);o.N.set(dir(k,g.N[e*3],g.N[e*3+1],g.N[e*3+2]),e*3)}pack1(o);h.geo.push(geoOut(w,o));h.mat.push(matOut(q.p.mats[g.m],g.C,{gl:r5(P.look.gl),hat:q.bone==='head'&&!q.hide&&P.look.face==='app'},base));S.push({g:h.geo.length-1,m:h.mat.length-1,cs:1})});K[q.bone].push({k:S,...(q.hide&&q.bone==='head'?{up:1}:{})})}
  if(P.look.ear&&P.look.face==='app'){h.geo.push(geoOut(w,ears(P.look.ear)));h.mat.push({c:parseInt(P.look.skin.slice(1),16),ro:.58,cc:.14,ccr:.45,gl:r5(min(.28,P.look.gl+.04))});K.head.push({g:h.geo.length-1,m:h.mat.length-1,cs:1})}
  if(P.look.fang&&P.look.face==='app'){h.geo.push(geoOut(w,fang(P.look,metaOf(P.look,0).nub)));h.mat.push({c:0xfffdf8,ro:.4,s:2,gl:.28});K.head.push({g:h.geo.length-1,m:h.mat.length-1})}
  h.head={k:K.head};for(const b of['chest','hip'])if(K[b].length)(h.more??={})[b]={k:K[b]};h.mate=metaOf(P.look,pic);return w.end(h)}
// 「なおす」ために、合わせる前の形も残しておく
export async function keep(P){const w=writer(),h={v:1,kind:'own',look:P.look,parts:[]};for(const q of P.parts){const e={name:q.name,bone:q.bone,f:q.f,t:q.t,key:q.key,hide:!!q.hide,mats:q.p.mats,vrm:!!q.p.vrm,tris:q.p.tris,before:q.p.before,geo:[],tex:[]};for(const g of q.p.geos)e.geo.push({...geoOut(w,g),m:g.m});for(const b of q.p.tex){const u=new Uint8Array(await b.arrayBuffer());e.tex.push([w.add(u),u.length,b.type])}h.parts.push(e)}return w.end(h)}
// 書き出したファイルは、人からもらうこともある。知っている項目だけを、1つずつ確かめて受け取る（色は、画面の部品にもそのまま入る）
export function check(buf){const bad=()=>ng('こわれ'),num=(v,a=1e4)=>typeof v==='number'&&Number.isFinite(v)&&abs(v)<=a?v:bad(),nums=(l,n,a)=>Array.isArray(l)&&l.length===n?l.map(v=>num(v,a)):bad(),int=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi?v:bad(),hex=v=>/^#[0-9a-f]{6}$/i.test(v)?v:bad(),pair=v=>Array.isArray(v)&&v.length===2?v.map(hex):bad(),one=(v,l)=>l.includes(v)?v:bad(),list=(v,a,b)=>Array.isArray(v)&&v.length>=a&&v.length<=b?v:bad();
  if(buf.byteLength<12)bad();const d=new DataView(buf),hl=d.getUint32(4,true),bl=d.getUint32(8,true),B=12+hl;if(d.getUint32(0)!==0x53445231||hl>4e6||hl%4||B+bl!==buf.byteLength)bad();let h;try{h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,12,hl)))}catch{bad()}if(h?.kind!=='own')bad();if(h.v!==1)ng('新しい');
  const at=(o,n)=>{int(o,0,bl);if(o%4||o+n>bl)bad();return o},q=(e,n,k)=>{list(e,3,3);return[at(e[0],n*k*2),nums(e[1],k),nums(e[2],k)]};let tri=0;
  const L={...LOOK,...(h.look&&typeof h.look==='object'?h.look:bad())},look={face:one(L.face,['app','own']),skin:hex(L.skin),el:pair(L.el),er:L.er?pair(L.er):null,ex:num(L.ex,2),ey:num(L.ey,4),ew:num(L.ew,4),eh:num(L.eh,4),open:L.open?1:0,my:num(L.my,1),ln:hex(L.ln),cheek:hex(L.cheek),under:hex(L.under),gl:num(L.gl,1),ear:one(L.ear,['','round','elf']),mole:one(L.mole,['','l','r','b']),fang:one(L.fang,['','l','r'])};
  const parts=list(h.parts,0,6).map(e=>{if(!e||typeof e!=='object')bad();const tex=list(e.tex,0,40).map(t=>{list(t,3,3);at(t[0],int(t[1],16,4e7));return[t[0],t[1],one(t[2],['image/webp','image/png','image/jpeg'])]}),
    mats=list(e.mats,1,200).map(m=>({c:int(m?.c,0,0xffffff),t:m.t===undefined?-1:int(m.t,-1,tex.length-1),s:m.s?2:0,at:num(m.at||0,1),f:m.f?1:0,...(m.ro!==undefined?{ro:num(m.ro,1)}:{}),...(m.me!==undefined?{me:num(m.me,1)}:{})})),
    geo=list(e.geo,1,200).map(g=>{const n=int(g?.n,3,4e5);list(g.i,3,3);const[o,c,b]=g.i;one(b,[2,4]);if(int(c,3,2e6)%3||(tri+=c)>3e6)bad();at(o,c*b);const I=b===2?new Uint16Array(buf,B+o,c):new Uint32Array(buf,B+o,c);for(const i of I)if(i>=n)bad();return{n,i:[o,c,b],p:q(g.p,n,3),N:at(g.N,n*6),...(g.u?{u:q(g.u,n,2)}:{}),...(g.c!==undefined?{c:at(g.c,n*6)}:{}),m:int(g.m,0,mats.length-1)}}),t={...T0,...e.t},f=e.f||bad();
    for(const k in T0)num(t[k],1e3);return{name:String(e.name||'').slice(0,60),bone:one(e.bone,['head','chest','hip']),f:{b:num(f.b,1e5),c:nums(f.c,3,1e6),o:nums(f.o,3,1e3),...(f.own?{own:1}:{})},t:Object.fromEntries(Object.keys(T0).map(k=>[k,t[k]])),key:list(e.key||[],0,4).map(k=>({c:nums(k?.c,3,255),r:num(k.r,200)})),hide:!!e.hide,mats,vrm:!!e.vrm,tris:num(e.tris||0,1e8),before:num(e.before||0,1e8),geo,tex}});return{look,parts,B}}
export async function load(buf){const h=check(buf),B=h.B;
  const wide=([o,lo,s],n,k)=>{const q=new Uint16Array(buf,B+o,n*k),f=new Float32Array(n*k);for(let i=0;i<f.length;i++)f[i]=lo[i%k]+q[i]*s[i%k];return f},parts=[];
  for(const e of h.parts){const geos=e.geo.map(g=>({P:wide(g.p,g.n,3),N:Float32Array.from(new Int16Array(buf,B+g.N,g.n*3),v=>v/32767),U:g.u?wide(g.u,g.n,2):null,C:g.c!==undefined?Float32Array.from(new Uint16Array(buf,B+g.c,g.n*3),v=>v/65535):null,I:Uint32Array.from(g.i[2]===2?new Uint16Array(buf,B+g.i[0],g.i[1]):new Uint32Array(buf,B+g.i[0],g.i[1])),m:g.m}));parts.push({name:e.name,bone:e.bone,f:e.f,t:{...T0,...e.t},key:e.key||[],hide:!!e.hide,p:{geos,mats:e.mats,vrm:e.vrm,tris:e.tris,before:e.before,tex:e.tex.map(([o,n,t])=>new Blob([new Uint8Array(buf,B+o,n)],{type:t}))}})}return{look:h.look,parts}}
