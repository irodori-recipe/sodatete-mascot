// ZIPの家具の、動く部分。形のデータに [動き方, 数…] と書いてある物だけを動かす
//  swim 横の広さ, 奥の広さ, 上下, 速さ, はじめ … 輪をえがいて泳ぐ（鼻は +x の向き）
//  bob  上下, 速さ, はじめ, ふくらみ … ふわふわ
//  wave 角度, 速さ, はじめ, 軸(0 x・1 y・2 z) … ゆらゆら
//  rise 高さ, 速さ, はじめ, 横ゆれ … のぼって、消えて、また下から
//  flow 横, 縦 … 貼ってある絵が流れる
const {sin,cos,atan2,min}=Math,AX=['x','y','z'];
export const KINDS={swim:5,bob:4,wave:4,rise:4,flow:2};
// こわれていないか確かめる。知らない動き方は、動かない物として読む（新しいZIPを、古いアプリで読んだ時のため）
export const moveOf=(m,no)=>{if(!Array.isArray(m)||typeof m[0]!=='string'||m.length>9||!m.slice(1).every(v=>Number.isFinite(v)&&Math.abs(v)<=50))no('動き');const n=Object.hasOwn(KINDS,m[0])?KINDS[m[0]]:-1;if(n<0)return null;if(m.length!==n+1||m[0]==='wave'&&!AX[m[4]])no('動き');return m};
const MAKE={
  swim(o,rx,rz,ry,s,k){const p=o.position.clone();return t=>{const a=t*s+k;o.position.set(p.x+cos(a)*rx,p.y+sin(a*1.7+k)*ry,p.z+sin(a)*rz);o.rotation.y=atan2(-cos(a)*rz*s,-sin(a)*rx*s)}},
  bob(o,h,s,k,b){const y=o.position.y,S=o.scale.clone();return t=>{const a=t*s+k,q=sin(a*2)*b;o.position.y=y+sin(a)*h;o.scale.set(S.x*(1+q),S.y*(1-q),S.z*(1+q))}},
  wave(o,r,s,k,x){const a=AX[x],b=o.rotation[a];return t=>{o.rotation[a]=b+sin(t*s+k)*r}},
  rise(o,h,s,k,w){const p=o.position.clone(),S=o.scale.clone();return t=>{const u=((t*s+k)%1+1)%1;o.position.set(p.x+sin(u*9+k*6)*w,p.y+h*u,p.z);o.scale.copy(S).multiplyScalar(Math.max(.001,min(1,u*7,(1-u)*7)))}},
  flow(o,u,v){const m=o.material=o.material.clone();if(!m.map)return()=>{};m.map=m.map.clone();m.map.needsUpdate=true;m.userData.lone=true;return t=>m.map.offset.set(t*u%1,t*v%1)},
};
// L＝[[物, [動き方, 数…]], …]
export const moves=L=>{const F=L.map(([o,m])=>MAKE[m[0]](o,...m.slice(1))),run=t=>{for(const f of F)f(t)};run(0);return run};
