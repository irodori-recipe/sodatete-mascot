// お菓子・スタジオの「いろちがい」。もとの模様（ビスケット・しま・革のしわなど）は残して、色だけを入れかえる
// BASE＝もとの色、SET＝いろちがいごとの色（同じ順番）。もとの色から遠い色（いちごの赤など）は変えない
import {CanvasTexture} from 'three';
const {sqrt,exp,max,min}=Math,hex=c=>[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)),L=s=>s.split(' ');
//            いちご  うす桃  腰壁   壁の線 しま   クリーム ミント チョコ  ココア ビスケ 焼き目 あな   壁2    敷物   床     床の影 金（そのまま）
const BASE={sweets:L('f2a3ae fdeeeb f1cdc7 e2b2aa ee8d9b fff3dd a5d6cb 834e34 653b28 dfa862 c98645 a8662f fbe6e3 f4aebb efcb95 dcae72 f6c04e'),
//            黒     深い黒 革     つや黒 紺     紺2    水色   銀     白い壁 腰壁   壁の線 壁の帯 床     床2    敷物   敷物線 白2
  studio:L('3a3a44 2b2b33 43434e 26262d 3a4670 414c74 8fc3e0 d5d9e2 e3e5ea b4b9c3 9aa0ac 4a4e58 868688 9c9ca2 4a4a55 eceef2 dadde3')};
const SET={sweets:{
  mint:['ミントチョコ',L('8fd3c0 eaf7f1 c2e6d9 93cbb9 6fc2aa fbfaf0 f2b9c4 5f3a29 472a1d 7b4c34 5f3725 3a2117 dff2ea 9bdac8 96664a 7a4c34 f6c04e')],
  berry:['ブルーベリー',L('a99fe0 f1effb d3cdef ab9fdd 8d80d6 fdf6f0 f4b3cb 5a4580 45346a e6b983 cf965a a36a36 e8e4f8 b5abe8 f0d2a4 dfb57e f6c04e')],
  lemon:['レモン',L('f8d55c fffbe6 fcedb4 e8c96c f3c33c fffdf0 a6dba4 b9803f 9a6630 efc985 dba75a b57c38 fff6d2 f9dc78 f8e0a4 ecc983 f6c04e')],
  matcha:['抹茶',L('a5c06f f4f7e6 d6e2b3 a8be7d 8bad52 fdf8e6 f4bccb 5e4a2b 47371f d3ad69 b98a45 8f6630 ebf1d6 b2ca80 e4cc93 cfad6c f6c04e')],
  soda:['ソーダ',L('86c8f0 edf8fe c6e5f7 92c4e2 5fb2e8 ffffff fbb9cd 4b7fb8 3a6799 f3d5a3 dfb273 b98848 e0f2fc 99d2f4 fae6c0 efd09c f6c04e')],
  bitter:['ビターチョコ',L('a86d50 f6eade dcc0aa b18b72 8d5238 fbeedd e9c48f 4b2b1d 382015 ab6d3b 8c5229 5f3518 efdfcf b57a5c c08850 a56d3c f6c04e')]},
 studio:{
  white:['ホワイト',L('f0f0f2 d9dbe0 efedea e2e3e8 a9bbd9 b8c7e0 8fc3e0 d5d9e2 fafbfc e4e8ee c4cbd6 cfd5df dcd9d4 ebe8e4 e6e6ea b3bccb f3f5f8')],
  pink:['ピンク',L('f2aec6 d8829f f6c1d2 c9718f b18be2 cdb0ef ff9fcf f3e3ea fdf2f6 f9d6e3 ebacc5 e88fb3 e3cfd7 f0e0e6 f5bfd2 ffffff fbe8ef')],
  neon:['ネオン',L('2d2442 1c162c 3b2d5a 191327 8b4fe6 5b36a8 4fe6ff c9b9f7 4d4170 372d56 6d58a8 a65fff 443d5b 534b6e 32284c ff70da 453a66')],
  navy:['ネイビーゴールド',L('27345a 1a2443 31416f 18213d c69a47 33457a f0d07d e2bf70 eceef5 5d6d98 43537f 27345a 80746a 94877b 2c3b66 e8c980 e2e5ef')],
  red:['レッド',L('2d2c2f 201f22 97202c 1b1a1d b8242f 7d1a25 ff6a5c d5d9e2 efedec 98969a 77757a b8242f 5d5c61 6e6d72 302f33 e0404b e6e4e3')],
  wood:['ウッド',L('8d5f3e 624029 a96f48 4c3322 667a5a 8a9a78 d9a95c dcc08c f6efe3 dccbb1 b89f7d 8d5f3e b58a60 c79d72 cdbb9e fffaf0 efe5d4')]}};
export const dyes=t=>Object.hasOwn(SET,t)?Object.entries(SET[t]).map(([id,[name,c]])=>({id,name,dots:t==='sweets'?[c[0],c[6],c[9]]:[c[0],c[4],c[6]]})):[];
export const first=t=>t==='sweets'?['f2a3ae','a5d6cb','dfa862']:['3a3a44','3a4670','8fc3e0'];
// 色を1つ入れかえる。近い「もとの色」ほど強くきく
// 1枚の絵の中では、その絵に出てくる色だけを見る（床と壁のように、似た色どうしが混ざらないように）
const ONLY={bis:[9,10,11],waffle:[0,5,9,10,11],floorsw:[14,15,10,11],wallsw:[1,2,3,5,12],wallst:[8,9,10,11,16],floorst:[12,13],rugs:[14,15]};
const LUT={};const shift=(t,id,m)=>LUT[t+id+(ONLY[m]?m:'')]??=(()=>{const pick=a=>ONLY[m]?ONLY[m].map(i=>a[i]):a,A=pick(BASE[t]).map(hex),B=pick(SET[t][id][1]).map(hex),K=ONLY[m]?420:110,M=new Map;return(r,g,b)=>{const k=(r>>2)<<12|(g>>2)<<6|b>>2;let d=M.get(k);if(d)return d;let n=1e9,W=0,X=0,Y=0,Z=0;const D=A.map(a=>(a[0]-r)**2+(a[1]-g)**2+(a[2]-b)**2);for(const v of D)n=min(n,v);D.forEach((v,i)=>{const w=exp((n-v)/K);W+=w;X+=w*(B[i][0]-A[i][0]);Y+=w*(B[i][1]-A[i][1]);Z+=w*(B[i][2]-A[i][2])});const q=max(0,min(1,(105-sqrt(n))/45))/W;d=[X*q,Y*q,Z*q];M.set(k,d);return d}})();
const cl=v=>v<0?0:v>255?255:v;
const MT=new Map;
export function redye(m,t,id){if(!Object.hasOwn(SET,t)||!Object.hasOwn(SET[t],id))return m;const key=m.uuid+t+id;let n=MT.get(key);if(n)return n;n=m.clone();const f=shift(t,id,m.name),c=m.map?.image;
  if(m.color.getHex()!==0xffffff||!c?.getContext){const p=hex(m.color.getHexString()),d=f(...p);n.color.set('#'+p.map((v,i)=>Math.round(cl(v+d[i])).toString(16).padStart(2,'0')).join(''))}
  else{const o=document.createElement('canvas'),x=o.getContext('2d');o.width=c.width;o.height=c.height;x.drawImage(c,0,0);const I=x.getImageData(0,0,o.width,o.height),a=I.data;for(let i=0;i<a.length;i+=4){const d=f(a[i],a[i+1],a[i+2]);a[i]=a[i]+d[0];a[i+1]=a[i+1]+d[1];a[i+2]=a[i+2]+d[2]}x.putImageData(I,0,0);
    const q=n.map=new CanvasTexture(o),s=m.map;for(const k of['colorSpace','wrapS','wrapT','anisotropy','rotation','channel'])q[k]=s[k];q.repeat.copy(s.repeat);q.offset.copy(s.offset);n.userData.dyed=1}
  MT.set(key,n);return n}
// 使わなくなった、いろちがいを片づける
export function sweep(use){for(const[k,m]of MT)if(!use.has(m)){if(m.userData.dyed){m.map.dispose();m.map.image.width=0}m.dispose();MT.delete(k)}}
