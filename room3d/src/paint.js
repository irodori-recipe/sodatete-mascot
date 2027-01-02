// 家具・壁・床の「部分」ごとに、色と素材をぬりかえる。もとの素材はそのまま残しておくので、いつでももどせる
// fin = {look:'real'（リアルな見た目）, p:{'sofa@テーマ':{部分:'linen:5f7a94'}}}。テーマごとに覚えるので、模様がえをしても混ざらない
import {Box3,Vector3,BufferAttribute,SRGBColorSpace} from 'three';
import {finish,parse,tidy} from './finish.js';
import {dyes,redye,sweep,first} from './dye.js';
const NAME={wood:'木',dark:'奥の木',cloth:'布',plaid:'チェックの布',rug:'ラグ',wall:'壁',ceil:'天井',roof:'屋根',beam:'はりと柱',floor:'床',skirt:'はば木',etc:'色'};
// お菓子・スタジオなどの部分の名前。素材の名前か、もとの色で見分ける
const CALL={basket:'あみカゴ',bis:'ビスケット',waffle:'ワッフル',mintw:'台のしま',stcane:'しまの棒',swroll:'うずまき',stbar:'しまの棒',steel:'銀色',skin:'革',rugs:'敷物',conc:'鉢',leaf:'葉',leafs:'葉',ficus:'葉',iron:'黒い金具',brass:'金色',gold:'金色','kd-steel':'ステンレス','kd-gold':'金色',brass2:'金色',iron2:'黒い金具','kd-rope':'ひも','kd-crystal':'ガラス玉',navy:'クッション',mesh:'マイク',f2a3ae:'いちご',fff3dd:'クリーム',a5d6cb:'ミント','834e34':'チョコ','653b28':'ココア',d9363c:'赤いつぶ','3a3a44':'黒','2b2b33':'こい黒','43434e':'黒','30303a':'黒','26262d':'黒','3a4670':'紺','8fc3e0':'水色',e9e2d2:'生成り',d8dbe2:'うすい銀'},call=m=>CALL[m.name]||(/^sw/.test(m.name)?'うずまき':(/^yarn/.test(m.name)?'毛糸':/^vine/.test(m.name)?'葉':0)||CALL[m.map?'':m.color.getHexString()]||(m.map?'もよう':hue(m.color)));
// 木のカフェの家具の、部分の名前（色で見分ける。おなじ色が2つの時は、大きい順）
const OWN={desk:{f3ead9:['パソコン','キーボード'],fff3dc:['ランプ']},snack:{f6ecd6:['お皿'],f7eedb:['カップ'],f2c65c:['スポンジ'],fff6e6:['クリーム']},shelf:{map:['あみカゴ']},yarn:{map:['あみカゴ']},plant:{bf7a55:['植木鉢']},flowers:{'6b4a33':['土'],fbf3e4:['お花']},fridge:{f8fbfa:['中']},washer:{'7d8d96':['まど']},mobile:{ffcb55:['星']},chest:{f0dcc0:['プレゼント']},door:{'7f9c58':['リース'],a3b878:['リース'],'688a49':['リース']},planter:{map:['あみカゴ'],d9c199:['ひも']}};
// 名前のない部分は、見た目の色の名前で呼ぶ
const hue=c=>{const{h,s,l}=c.getHSL({},SRGBColorSpace),d=h*360;if(s<.10)return l>.82?'白':l>.28?'グレー':'黒';if(d<14||d>=335)return l>.72?'ピンク':'赤';if(d<68)return l>.86?'クリーム色':l<.44?'茶色':d<34?s>.45?'オレンジ':'ベージュ':s>.6?'黄色':'ベージュ';if(d<170)return l>.8?'うすい緑':'緑';if(d<205)return'水色';if(d<255)return s<.2?'グレー':'青';return l>.7?'うすむらさき':'むらさき'};
// リアルな見た目の時の、はじめの素材（木のカフェの家具だけ）
const REAL={wood:()=>'oak',dark:()=>'oak',cloth:m=>'linen:'+m.color.getHexString(),plaid:()=>'linen:97a07c',rug:()=>'boucle:e8dcc6',wall:()=>'plaster:f8f1e6',ceil:()=>'plaster:fbf8f2',floor:()=>'st-oak',skirt:()=>'white'};
// いまひらいている場所（お部屋と2階）。どこかで使っている素材は、片づけない
const LIVE=new Set;
let sd=23;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// 目もりが1メートルの、2つめの貼り方（uv1）を作る。木目は長いほうへ
function metre(m,shell){let g=m.geometry;if(g.index)g=m.geometry=g.toNonIndexed();const p=g.attributes.position,n=g.attributes.normal,N=p.count,u=new Float32Array(N*2);if(!g.attributes.uv)g.setAttribute('uv',new BufferAttribute(new Float32Array(N*2),2));
  g.computeBoundingBox();const b=g.boundingBox,S=m.scale.toArray(),D=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z].map((v,i)=>v*S[i]),ox=shell?0:rnd()*3,oy=shell?0:rnd()*3,P=i=>[p.getX(i)*S[0],p.getY(i)*S[1],p.getZ(i)*S[2]];
  for(let i=0;i<N;i+=3){const s=[0,0,0];for(let k=0;k<3;k++){s[0]+=n.getX(i+k);s[1]+=n.getY(i+k);s[2]+=n.getZ(i+k)}const q=s.map(Math.abs),ax=q[0]>q[1]&&q[0]>q[2]?0:q[1]>q[2]?1:2;let[a,c]=[[2,1],[0,2],[0,1]][ax];if(!shell&&D[c]>D[a])[a,c]=[c,a];
    for(let k=0;k<3;k++){const v=P(i+k);u[(i+k)*2]=v[a]+ox;u[(i+k)*2+1]=v[c]+oy}}
  g.setAttribute('uv1',new BufferAttribute(u,2));return D}
const areaOf=m=>{const p=m.geometry.attributes.position,a=new Vector3,b=new Vector3,c=new Vector3,S=m.scale;let s=0;for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i).multiply(S);b.fromBufferAttribute(p,i+1).multiply(S).sub(a);c.fromBufferAttribute(p,i+2).multiply(S).sub(a);s+=b.cross(c).length()/2}return s};
// themeOf＝家具のテーマ（壁と床はつないだ名前）、one＝場所ごとのテーマ
// at(k)＝家具の今の形、keys＝名前の一覧。solo＝一覧の見本用（ほかで使っている素材を片づけない）
const sl=e=>/wall|ceil|roof|beam/.test(e.role)?'wall':'floor';
export function paints(at,keys,fin,themeOf,one,solo){
  const T={},data=fin.p||{};
  const scan=k=>{const it={[k]:at(k)},by=new Map,shell=k==='walls';let sum=0;
    const walk=(o,live)=>{live=live||!!o.userData.live;if(o===it[k].userData.book)return;for(const c of o.children)walk(c,live);if(!o.isMesh||o.isInstancedMesh||!o.geometry.attributes.normal)return;const D=metre(o,shell),m=o.material;
      if(Array.isArray(m)||m.transparent||!m.isMeshStandardMaterial||m.emissiveMap||!o.userData.part&&Math.min(...D)<1e-4)return;const a=areaOf(o);sum+=a;const e=by.get(m)??by.set(m,{m,a:0,live}).get(m);e.a+=a;if(o.userData.part)e.role=o.userData.part;e.live=e.live||live};walk(it[k],false);
    let L=[...by.values()].sort((a,b)=>b.a-a.a);
    if(shell){const O=['wall','roof','floor','beam','ceil','skirt'];L=L.filter(e=>e.role).sort((a,b)=>O.indexOf(a.role)-O.indexOf(b.role))}else L=L.filter((e,i)=>i===0||e.a>sum*.025).slice(0,5);
    const seen={},ord={},got={};for(const e of L){const r=e.role??=e.m.userData.role||'etc',n=seen[r]=(seen[r]||0)+1;e.id=r+(n>1?n:'');e.color='#'+e.m.color.getHexString()}for(const e of L){const q=!themeOf(k)&&OWN[k]?.[e.m.map?'map':e.m.color.getHexString()],n=q&&(got[q]=(got[q]??-1)+1);e.name=e.role==='etc'&&(q?.[Math.min(n,q.length-1)]||call(e.m))||NAME[e.role]}for(const e of L)seen['#'+e.name]=(seen['#'+e.name]||0)+1;for(const e of L){const r='#'+e.name,n=ord[r]=(ord[r]||0)+1;if(seen[r]>1)e.name+=n}
    T[k]={key:k+'@'+themeOf(k),list:L,all:[...by.values()]}};keys.forEach(scan);
  const def=(k,e)=>fin.look==='real'&&!themeOf(k==='walls'?sl(e):k)&&REAL[e.role]?.(e.m)||'',
    // いろちがい。壁と床は、それぞれのテーマの色を使う
    kin=(k,e)=>one(k==='walls'?sl(e):k),dyed=(k,e)=>{const id=data[T[k].key]?.pal;return id?redye(e.m,kin(k,e),id):e.m};
  const now=(k,e)=>e.id&&data[T[k].key]?.[e.id]||'';
  const show=(k,e)=>{const v=now(k,e)||def(k,e),old=e.own;let m=v&&finish(v,e.m.side)||(e.dye=dyed(k,e));if(v)e.dye=null;if(m!==e.m&&e.live)m=e.own=m.clone();else e.own=null;e.base=v&&finish(v,e.m.side);for(const o of e.on)o.material=m;old?.dispose();e.shown=m};
  const used=(u,d)=>{for(const k in T)for(const e of T[k].all){if(e.base)u.add(e.base);if(e.dye)d.add(e.dye)}for(const m of hold())d.add(m)},clean=()=>{if(solo)return;LIVE.add(used);const u=new Set,d=new Set;for(const f of LIVE)f(u,d);tidy(u);sweep(d)};
  // 手に持つ物も、おなじ色にする
  let H=null;const hold=()=>{const L=[];if(H)for(const h in H.of){const k=H.of[h],id=T[k]&&data[T[k].key]?.pal;H.g[h].traverse(o=>{if(!o.isMesh)return;const m=o.userData.m0??=o.material;o.material=id?redye(m,one(k),id):m;L.push(o.material)})}return L};
  return{T,end(){LIVE.delete(used)},has:k=>!!T[k]?.list.length,
    // 部品をまとめたあとで、どの部品がどの部分かを覚える
    scan,ready(ks=Object.keys(T)){for(const k of ks){const by=new Map;for(const e of T[k].all){e.on=[];by.set(e.m,e)}at(k).traverse(o=>{if(o.isMesh)by.get(o.material)?.on.push(o)});for(const e of T[k].all)show(k,e)}clean()},
    held(of,g){H={of,g};clean()},
    // いろちがいの一覧と、いまの色
    dyes(k){const L=k==='walls'?[one('wall'),one('floor')]:[one(k)],t=L.find(t=>dyes(t).length);return t?{theme:t,first:first(t),list:dyes(t),now:data[T[k].key]?.pal||''}:null},
    // いろちがいにする。all＝おなじテーマの家具ぜんぶ
    dye(k,id,all){const t=this.dyes(k)?.theme;if(!t)return;for(const n in T){if(n!==k&&!(all&&this.dyes(n)?.theme===t))continue;const key=T[n].key,o=data[key]??={};if(id)o.pal=id;else delete o.pal;if(!Object.keys(o).length)delete data[key];for(const e of T[n].all)show(n,e)}fin.p=data;clean()},
    // おなじ種類の部分（木・布）を、お部屋ぜんぶの家具でそろえる
    same(role,v){for(const k in T)for(const e of T[k].list)if(e.role===role||role==='wood'&&e.role==='dark')this.set(k,e.id,v)},
    list:k=>T[k].list.map(e=>({id:e.id,role:e.role,name:e.name,color:e.color,now:now(k,e),shown:now(k,e)||def(k,e)})),
    set(k,id,v){const e=T[k].list.find(e=>e.id===id);if(!e||v&&!parse(v))return false;const key=T[k].key,o=data[key]??={};if(v)o[id]=v;else delete o[id];if(!Object.keys(o).length)delete data[key];fin.p=data;show(k,e);clean();return true},
    // えらんだ部分を、少しの間だけ光らせる
    flash(k,id){const e=T[k].list.find(e=>e.id===id);if(!e)return()=>{};const m=e.shown.clone();m.emissive.set(0xffb347);m.emissiveIntensity=.45;m.emissiveMap=null;for(const o of e.on)o.material=m;return()=>{for(const o of e.on)if(o.material===m)o.material=e.shown;m.dispose()}},
    get fin(){return{...(fin.look==='real'&&{look:'real'}),p:data}}}}
