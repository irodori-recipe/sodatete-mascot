// 家具・壁・床の「部分」ごとに、色と素材をぬりかえる。もとの素材はそのまま残しておくので、いつでももどせる
// fin = {look:'real'（リアルな見た目）, p:{'sofa@テーマ':{部分:'linen:5f7a94'}}}。テーマごとに覚えるので、模様がえをしても混ざらない
import {Box3,Vector3,BufferAttribute} from 'three';
import {finish,parse,tidy} from './finish.js';
const NAME={wood:'木',dark:'奥の木',cloth:'布',plaid:'チェックの布',rug:'ラグ',wall:'壁',floor:'床',skirt:'はば木',etc:'色'};
// リアルな見た目の時の、はじめの素材（木のカフェの家具だけ）
const REAL={wood:()=>'oak',dark:()=>'oak',cloth:m=>'linen:'+m.color.getHexString(),plaid:()=>'linen:97a07c',rug:()=>'boucle:e8dcc6',wall:()=>'plaster:f8f1e6',floor:()=>'st-oak',skirt:()=>'white'};
let sd=23;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// 目もりが1メートルの、2つめの貼り方（uv1）を作る。木目は長いほうへ
function metre(m,shell){let g=m.geometry;if(g.index)g=m.geometry=g.toNonIndexed();const p=g.attributes.position,n=g.attributes.normal,N=p.count,u=new Float32Array(N*2);if(!g.attributes.uv)g.setAttribute('uv',new BufferAttribute(new Float32Array(N*2),2));
  g.computeBoundingBox();const b=g.boundingBox,S=m.scale.toArray(),D=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z].map((v,i)=>v*S[i]),ox=shell?0:rnd()*3,oy=shell?0:rnd()*3,P=i=>[p.getX(i)*S[0],p.getY(i)*S[1],p.getZ(i)*S[2]];
  for(let i=0;i<N;i+=3){const s=[0,0,0];for(let k=0;k<3;k++){s[0]+=n.getX(i+k);s[1]+=n.getY(i+k);s[2]+=n.getZ(i+k)}const q=s.map(Math.abs),ax=q[0]>q[1]&&q[0]>q[2]?0:q[1]>q[2]?1:2;let[a,c]=[[2,1],[0,2],[0,1]][ax];if(!shell&&D[c]>D[a])[a,c]=[c,a];
    for(let k=0;k<3;k++){const v=P(i+k);u[(i+k)*2]=v[a]+ox;u[(i+k)*2+1]=v[c]+oy}}
  g.setAttribute('uv1',new BufferAttribute(u,2));return D}
const areaOf=m=>{const p=m.geometry.attributes.position,a=new Vector3,b=new Vector3,c=new Vector3,S=m.scale;let s=0;for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i).multiply(S);b.fromBufferAttribute(p,i+1).multiply(S).sub(a);c.fromBufferAttribute(p,i+2).multiply(S).sub(a);s+=b.cross(c).length()/2}return s};
export function paints(it,fin,themeOf){
  const T={},data=fin.p||{};
  for(const k in it){const by=new Map,shell=k==='walls';let sum=0;
    const walk=(o,live)=>{live=live||!!o.userData.live;if(o===it[k].userData.book)return;for(const c of o.children)walk(c,live);if(!o.isMesh||!o.geometry.attributes.normal)return;const D=metre(o,shell),m=o.material;
      if(Array.isArray(m)||m.transparent||!m.isMeshStandardMaterial||m.emissiveMap||Math.min(...D)<1e-4)return;const a=areaOf(o);sum+=a;const e=by.get(m)??by.set(m,{m,a:0,live}).get(m);e.a+=a;if(o.userData.part)e.role=o.userData.part;e.live=e.live||live};walk(it[k],false);
    let L=[...by.values()].sort((a,b)=>b.a-a.a);
    if(shell){const O=['wall','floor','skirt'];L=L.filter(e=>e.role).sort((a,b)=>O.indexOf(a.role)-O.indexOf(b.role))}else L=L.filter((e,i)=>i===0||e.a>sum*.025).slice(0,5);
    const seen={},ord={};for(const e of L){const r=e.role??=e.m.userData.role||'etc',n=seen[r]=(seen[r]||0)+1;e.id=r+(n>1?n:'');e.color='#'+e.m.color.getHexString()}for(const e of L){const r=e.role,n=ord[r]=(ord[r]||0)+1;e.name=NAME[r]+(seen[r]>1?n:'')}
    T[k]={key:k+'@'+themeOf(k),list:L}}
  const def=(k,e)=>fin.look==='real'&&!themeOf(k==='walls'?e.role==='wall'?'wall':'floor':k)&&REAL[e.role]?.(e.m)||'';
  const now=(k,e)=>data[T[k].key]?.[e.id]||'';
  const show=(k,e)=>{const v=now(k,e)||def(k,e),old=e.own;let m=v&&finish(v,e.m.side)||e.m;if(m!==e.m&&e.live)m=e.own=m.clone();else e.own=null;e.base=v&&finish(v,e.m.side);for(const o of e.on)o.material=m;old?.dispose();e.shown=m};
  const clean=()=>{const u=new Set;for(const k in T)for(const e of T[k].list)if(e.base)u.add(e.base);tidy(u)};
  return{T,has:k=>!!T[k]?.list.length,
    // 部品をまとめたあとで、どの部品がどの部分かを覚える
    ready(){for(const k in T){for(const e of T[k].list)e.on=[];it[k].traverse(o=>{if(o.isMesh)T[k].list.find(e=>e.m===o.material)?.on.push(o)});for(const e of T[k].list)show(k,e)}clean()},
    // おなじ種類の部分（木・布）を、お部屋ぜんぶの家具でそろえる
    same(role,v){for(const k in T)for(const e of T[k].list)if(e.role===role||role==='wood'&&e.role==='dark')this.set(k,e.id,v)},
    list:k=>T[k].list.map(e=>({id:e.id,role:e.role,name:e.name,color:e.color,now:now(k,e),shown:now(k,e)||def(k,e)})),
    set(k,id,v){const e=T[k].list.find(e=>e.id===id);if(!e||v&&!parse(v))return false;const key=T[k].key,o=data[key]??={};if(v)o[id]=v;else delete o[id];if(!Object.keys(o).length)delete data[key];fin.p=data;show(k,e);clean();return true},
    // えらんだ部分を、少しの間だけ光らせる
    flash(k,id){const e=T[k].list.find(e=>e.id===id);if(!e)return()=>{};const m=e.shown.clone();m.emissive.set(0xffb347);m.emissiveIntensity=.45;m.emissiveMap=null;for(const o of e.on)o.material=m;return()=>{for(const o of e.on)if(o.material===m)o.material=e.shown;m.dispose()}},
    get fin(){return{...(fin.look==='real'&&{look:'real'}),p:data}}}}
