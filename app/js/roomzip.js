// ZIPで受け取ったお部屋のセット。addon.json の room に書いた、家具の名前・2Dの絵・3Dの形（room.bin）を読み、模様がえで選べるようにする
// 番号は「合図-置く場所」（ガチャの家具と同じ形）。持っているかどうかは、ZIPの中身が端末に残っているかで決まるので、記録（S.furn）には書かない
const RMZ=Object.create(null),RMZNG=['std','wood','sweets','studio','wall','floor','out','art','gift','my'],RMZS=['sofa','window','shelf','lamp','plant','table','snack','frame','rug','cushion','trophy','mobile'];
async function parseRoom(z,root,r,addon,no){
  if(!r||typeof r!=='object'||r.version!==1)no('このアプリでは読めないお部屋です。アプリを新しくしてみてください');const key=r.key;if(!/^[a-z0-9]{3,16}$/.test(key)||RMZNG.includes(key))no('お部屋の key が正しくありません');if(RMZ[key]&&RMZ[key].addon!==addon)no('ほかのお部屋と番号が重なっています');
  const files=[],img={},ratio={},file=n=>{const f=z.entries.find(x=>x.name===(root+str(n,200)).normalize('NFC'));if(!f)no(`「${str(n,60)}」が見つかりません`);files.push(f.name);return f};
  const pic=async(id,n)=>{const f=file(n),u=await z.read(f),s=sniff(u);if(!s||s.mime==='image/jpeg')no(`「${base(f.name)}」は透過PNGかWebPにしてください`);if(!s.w)Object.assign(s,await dims(u,s.mime));checkSize(s,f.name);ratio[key+'-'+id]=s.w/s.h;img[key+'-'+id]=new Blob([u],{type:s.mime})};
  const col=v=>/^#[0-9a-f]{6}$/i.test(v)?v:no('お部屋の色が正しくありません'),name=o=>str(o?.name,30)||no('家具の名前がありません'),four=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(v=>Number.isFinite(v)&&v>=0&&v<=3)?a.map(Number):no('お部屋の場所の数が正しくありません');
  const furn=[],F=r.furn||{};for(const s of RMZS){await pic(s,F[s]?.image);furn.push([s,name(F[s])])}
  const wall=[...Array(6)].map((_,i)=>col(r.wall?.colors?.[i]));furn.push(['wall',name(r.wall)]);await pic('floor',r.floor?.image);furn.push(['floor',name(r.floor)]);await pic('out',r.out?.image);furn.push(['out',name(r.out)]);await pic('bed',r.bed?.image);await pic('quilt',r.bed?.quilt);
  const mf=file(r.model),u=await z.read(mf);if(String.fromCharCode(...u.slice(0,4))!=='SDR1')no('3Dのデータを読めませんでした');let wear;try{const v=new DataView(u.buffer,u.byteOffset);wear=Object.keys(JSON.parse(new TextDecoder().decode(u.subarray(12,12+v.getUint32(4,true)))).wear||{}).filter(k=>/^[a-z0-9-]{1,24}$/.test(k))}catch{no('3Dのデータを読めませんでした')}
  return{files,room:{key,addon,name:str(r.name,30)||'もらったお部屋',furn,wall,cream:r.wall?.cream===true,skirt:[col(r.floor?.colors?.[0]),col(r.floor?.colors?.[1])],glass:[...four([r.window?.ratio],1),...four(r.window?.glass,4),nxOn()&&r.window?.round===true?2:r.window?.arch===true?1:0],crop:four(r.frame?.crop||[0,0,1,1],4),lit:r.out?.lit===true,bed:name(r.bed),wear,img,ratio,model:new Blob([u],{type:'application/octet-stream'}),ver:Date.now()}}}
// 模様がえの一覧に足す。同じセットを読み直したら入れ替える
function useRoom(r){const k=r.key;if(!/^[a-z0-9]{3,16}$/.test(k)||RMZNG.includes(k))return;const old=RMZ[k];if(old)for(const i in old.src)URL.revokeObjectURL(old.src[i]);
  const src={};for(const i in r.img)src[i]=URL.createObjectURL(r.img[i]);RMZ[k]={...r,name:esc(r.name),src};Object.assign(RMSRC,src);if(nxOn())Object.assign(RMR,r.ratio);
  for(let n=FURN.length;n--;)if(FURN[n].pack===k)FURN.splice(n,1);FURN.push(...r.furn.map(([s,n])=>({id:k+'-'+s,pack:k,slot:s,name:esc(n),r:1,zip:true})));
  const b=RMBED.findIndex(x=>x.pack===k),B={id:k+'-bed',slot:'sofa',pack:k,name:esc(r.bed)};b<0?RMBED.push(B):RMBED[b]=B;
  RMWALL[k+'-wall']=[...r.wall,...(r.cream?[1]:[])];RMFLOOR[k+'-floor']=[k+'-floor',...r.skirt];RMW[k+'-window']=r.glass;r.lit?RMLIT.add(k+'-out'):RMLIT.delete(k+'-out')}
// ZIPで受け取った3D。W3＝特典の服（特典のid→{bin, wear, ver}）、M3＝もらった相棒の頭（相棒のid→{bin, ver}）
const W3=Object.create(null),M3=Object.create(null);
// 3Dのデータの頭だけを読む。くわしい検査は、3Dの部品（room3d/src/zip.js）がする
async function read3(z,root,n,kind,no){const f=z.entries.find(x=>x.name===(root+str(n,200)).normalize('NFC'));if(!f)no(`「${str(n,60)}」が見つかりません`);if(f.us>40*MB)no('3Dのデータが大きすぎます');const u=await z.read(f);let h;
  try{if(String.fromCharCode(...u.slice(0,4))!=='SDR1')throw 0;h=JSON.parse(new TextDecoder().decode(u.subarray(12,12+new DataView(u.buffer,u.byteOffset).getUint32(4,true))));if(h.kind!==kind)throw 0}catch{no('3Dのデータを読めませんでした')}
  return{name:f.name,h,bin:new Blob([u],{type:'application/octet-stream'})}}
// 3Dのお部屋へわたす：いま着ている服のうち、3Dの形もあるもの
// はじめからアプリに入っている服と、前に配った特典は「std:アイテムのid」、3D入りのZIPの服は「特典のid:スロット-アイテム」。3Dの形がまだない物は、3Dの側で読み飛ばす
const roomWear=()=>[...(S.mine?.find(m=>m.id===S.comp)?.dof?['own:plain']:[]),...Object.values(S.equip||{})].flatMap(id=>id==='own:plain'?[id]:gearOf3(id));
const gearOf3=(id=>typeof id==='string'&&/^(outfit|head|acc)-[a-z]+$/.test(id)?['std:'+id]:typeof id==='string'&&id?wearOf3(id):[]);
function wearOf3(id){for(const k in W3)for(const w of W3[k].wear)if(w.replace('-',`-${k}-`)===id)return[k+':'+w];
  const l=Object.values(RMZ).flatMap(z=>{const m=id.split('-'+z.addon+'-');return m.length===2&&z.wear.includes(m[1])?[z.key+':'+m[1]]:[]});return l.length?l:/^(outfit|head|acc)-gift-/.test(id)?['std:'+id]:[]}
// 3Dの部品への読みこみは、1つにつき1回。読みこみ中にもう一度たのまれたら、同じ読みこみが終わるのを待つ（待たないと、木の家具のまま置かれてしまう）
const once3=(q,f)=>q.in3===q.ver?q.job3:(q.in3=q.ver,q.job3=f());
// 使うテーマだけを、3Dの部品に読みこませる。こわれていて読めない時は、木のカフェの家具で代わりにする
async function roomThemes(L,deco,wear){const want=new Set([...Object.values(deco).map(v=>String(v).split('-')[0]),...wear.map(w=>w.split(':')[0])]);
  for(const k of want){const q=W3[k];if(q)await once3(q,async()=>{try{await L.wear(k,await q.bin.arrayBuffer())}catch(e){console.warn(e);delete W3[k];toast('服の3Dを読みこめなかったよ','もう一度、ZIPを読みこんでみてね','tilt')}})}
  for(const k of want){const z=RMZ[k];if(z)await once3(z,async()=>{try{await L.theme(k,await z.model.arrayBuffer(),{[k+'-out']:{src:z.src[k+'-out'],lit:z.lit},[k+'-frame']:{src:z.src[k+'-frame'],crop:z.crop}})}catch(e){console.warn(e);toast('3Dの家具を読みこめなかったよ','もう一度、ZIPを読みこんでみてね。それまでは、木の家具を置いておくね','tilt')}})}}
// もらった相棒の頭を、3Dの部品に読みこませる。読めない時は、いままでどおり、めめのお部屋に遊びに来た形にする
// 自分で作った3Dに、つけはずしできる髪飾り（own.js の dc）が入っているか。頭のデータだけを読む
async function deco3d(id){const q=M3[id];if(!q)return;try{const a=new DataView(await q.bin.slice(0,12).arrayBuffer()),h=JSON.parse(await q.bin.slice(12,12+a.getUint32(4,true)).text());q.dc=!!h.head?.k?.some(e=>e.dc)}catch{q.dc=false}}
async function mate3(L,id){const q=M3[id];if(q)await once3(q,async()=>{try{await L.mate(id,await q.bin.arrayBuffer())}catch(e){console.warn(e);delete M3[id];toast('相棒の3Dを読みこめなかったよ',S.mine.some(m=>m.id===id&&m.gift)?'もう一度、相棒のZIPを読みこんでみてね':'「相棒をかえる」の「直す」から、3Dをつけ直してみてね','tilt')}})}
