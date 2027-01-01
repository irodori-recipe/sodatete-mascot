// 自分で作った3Dの位置合わせ。相棒ひとりを、くるくる回して見る画面（中身の変換は own.js）
import {NeutralToneMapping,Raycaster,Vector2,Vector3,Matrix4,Box3} from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {stage} from './stage.js';
import {mate} from './meme.js';
import {theme} from './zip.js';
import {BASE,build} from './body.js';
import {wearOf} from './room.js';
// cv＝canvas、o＝{calm, ready()}。show(形のデータ, 着る物, 手前から見た部品の並び) で、その姿にする
export function fit(cv,o={}){const S=stage(cv),c=new OrbitControls(S.c,cv),ctl=new AbortController;let M=null,K=null,W=null,dead=false,till=0,gen=0,rows=[],nap=0,sit=false;
  Object.assign(c,{enablePan:false,enableDamping:true,dampingFactor:.14,minDistance:4,maxDistance:16,minPolarAngle:.3,maxPolarAngle:1.9,rotateSpeed:.9});c.target.set(0,1.42,0);S.c.position.set(0,1.75,9.2);S.r.toneMapping=NeutralToneMapping;S.r.toneMappingExposure=1.02;S.k.color.set(0xfff3e0);S.k.intensity=1.9;S.k.position.set(2.2,5.8,4.6);S.k.shadow.camera.left=S.k.shadow.camera.bottom=-3;S.k.shadow.camera.right=S.k.shadow.camera.top=3;S.k.shadow.camera.updateProjectionMatrix();S.h.color.set(0xf1f3ff);S.h.groundColor.set(0xe2c6a4);S.h.intensity=1.25;S.s.environmentIntensity=.38;
  const wake=()=>{till=performance.now()+1500};c.addEventListener('change',wake);
  const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const k=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*k)||cv.height!==Math.round(h*k)){S.r.setPixelRatio(k);S.r.setSize(w,h,false);S.c.aspect=w/h;S.c.updateProjectionMatrix();wake()}};
  const loop=()=>{if(dead)return;if(!cv.isConnected)return close();requestAnimationFrame(loop);size();c.update();if(performance.now()<till&&cv.width>1)S.r.render(S.s,S.c)};
  const wipe=(m,k)=>{if(!m)return;W?.dress([]);m.g.removeFromParent();m.g.traverse(e=>{if(!e.isMesh)return;e.geometry.dispose();for(const t of[].concat(e.material))t.dispose()});m.dispose?.();k?.end()};
  const close=()=>{if(dead)return;dead=true;ctl.abort();wipe(M,K);c.dispose();S.s.traverse(e=>{if(e.isMesh){e.geometry.dispose();e.material.dispose()}});S.s.environment?.dispose();S.r.dispose();S.r.forceContextLoss()};
  requestAnimationFrame(loop);
  return{ok:true,close,wake,
    async show(buf,wear=[]){const g=++gen,k=await theme(buf,{},'mate');if(dead||g!==gen)return k.end();const m=mate('own',{kind:k});m.line.forEach(l=>{l.visible=false});const om=M,ok=K,oW=W;
      // 部品ごとの入れ物を控えておく（動かしている間は、入れ物だけを動かす）
      rows=[];const of=(b,n)=>{for(const e of b.children)if(e.userData.own===n)return e};for(const[n,b]of[['head',m.B.head],['chest',m.B.chest],['hip',m.B.hip]]){const e=of(b,n);rows.push(...(e?e.children.map(v=>({bone:n,g:v})):[]))}
      if(om){W=oW;wipe(om,ok)}M=m;K=k;S.s.add(m.g);W=wearOf(m);W.dress(wear);m.swap(nap?'joy':0);m.say(m.base);wake();return m.tris},
    // 部品 n を、いまの形から to（行列）へ動かして見せる
    move(bone,n,from,to){const q=rows.filter(r=>r.bone===bone)[n];if(!q)return;const a=new Matrix4().fromArray(from).invert();a.premultiply(new Matrix4().fromArray(to));q.g.matrixAutoUpdate=false;q.g.matrix.copy(a);q.g.matrixWorldNeedsUpdate=true;wake()},
    dress(l){W?.dress(l);wake()},joy(v){nap=v;M?.swap(v?'joy':0);wake()},
    turn(a){const d=S.c.position.clone().sub(c.target),r=Math.hypot(d.x,d.z);S.c.position.set(c.target.x+Math.sin(a)*r,S.c.position.y,c.target.z+Math.cos(a)*r);wake()},
    // さわった所の部品と、その色
    pick(x,y){if(!M)return null;const b=cv.getBoundingClientRect(),R=new Raycaster;R.setFromCamera(new Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2),S.c);M.g.updateMatrixWorld(true);
      for(const h of R.intersectObjects(rows.map(r=>r.g),true)){const i=rows.findIndex(r=>{let e=h.object;while(e&&e!==r.g)e=e.parent;return!!e});if(i<0)continue;const m=h.object.material,t=m.map?.image,hx=m.color.getHex(),k=[hx>>16&255,hx>>8&255,hx&255],d=document.createElement('canvas').getContext('2d');let c=k;if(t&&h.uv){d.canvas.width=d.canvas.height=1;const u=((h.uv.x%1)+1)%1,v=((h.uv.y%1)+1)%1;d.drawImage(t,Math.min(t.width-1,Math.floor(u*t.width)),Math.min(t.height-1,Math.floor(v*t.height)),1,1,0,0,1,1);const p=d.getImageData(0,0,1,1).data;if(m.alphaTest&&p[3]/255<m.alphaTest)continue;c=k.map((q,e)=>Math.round(q*p[e]/255))}return{bone:rows[i].bone,n:rows.slice(0,i).filter(r=>r.bone===rows[i].bone).length,c}}return null},
    shot(w=600,h=600,f){const b=[cv.width,cv.height,S.c.aspect];S.r.setPixelRatio(1);S.r.setSize(w,h,false);S.c.aspect=w/h;S.c.updateProjectionMatrix();c.update();S.r.render(S.s,S.c);const o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(cv,0,0);S.r.setSize(b[0],b[1],false);S.c.aspect=b[2];S.c.updateProjectionMatrix();wake();return o},
    get tris(){return S.r.info.render.triangles}}}
// 見本の体（GLB）。3Dソフトで、この体に合わせて髪や飾りを作れば、そのままの場所にのる
export function body(){const g=build(BASE,.04),P=g.attributes.position.array,N=g.attributes.normal.array,I=Uint32Array.from(g.index.array),n=P.length/3,b=new Box3().setFromBufferAttribute(g.attributes.position),j={asset:{version:'2.0',generator:'sodatete'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:'body_guide',mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1},indices:2,material:0}]}],materials:[{name:'body_guide',pbrMetallicRoughness:{baseColorFactor:[.72,.84,.90,1],metallicFactor:0,roughnessFactor:.8}}],buffers:[{byteLength:P.byteLength+N.byteLength+I.byteLength}],bufferViews:[{buffer:0,byteOffset:0,byteLength:P.byteLength},{buffer:0,byteOffset:P.byteLength,byteLength:N.byteLength},{buffer:0,byteOffset:P.byteLength+N.byteLength,byteLength:I.byteLength}],accessors:[{bufferView:0,componentType:5126,count:n,type:'VEC3',min:b.min.toArray(),max:b.max.toArray()},{bufferView:1,componentType:5126,count:n,type:'VEC3'},{bufferView:2,componentType:5125,count:I.length,type:'SCALAR'}]};
  let t=JSON.stringify(j);while(t.length%4)t+=' ';const h=new TextEncoder().encode(t),bl=P.byteLength+N.byteLength+I.byteLength,o=new Uint8Array(28+h.length+bl),d=new DataView(o.buffer);g.dispose();d.setUint32(0,0x46546c67,true);d.setUint32(4,2,true);d.setUint32(8,o.length,true);d.setUint32(12,h.length,true);d.setUint32(16,0x4e4f534a,true);o.set(h,20);d.setUint32(20+h.length,bl,true);d.setUint32(24+h.length,0x004e4942,true);let q=28+h.length;for(const a of[P,N,I]){o.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),q);q+=a.byteLength}return new Blob([o],{type:'model/gltf-binary'})}
