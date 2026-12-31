// 購入特典などの追加アイテム。ZIPの中の addon.json と透過PNGを読む（作り方は docs/特典ZIPの作り方.md）
const isGift=id=>/^(outfit|head|acc)-gift-[a-z0-9-]{1,60}$/.test(id);
async function parseAddon(z,e){
  const no=m=>{throw new PackError('特典データに問題があります：'+m)};if(e.us>LIMIT.text)no('大きすぎます');
  let j;try{j=JSON.parse(new TextDecoder().decode(await z.read(e)))}catch(x){if(x instanceof PackError)throw x;no('addon.json を読み取れませんでした')}
  if(j?.type!=='sodatete-addon'||j.version!==1)no('このアプリでは読めない形式です。アプリを新しくしてみてください');if(!/^gift-[a-z0-9-]{1,30}$/.test(j.id))no('id は gift- から始まる半角英数字にしてください');
  if(!Array.isArray(j.items)||!j.items.length&&!j.room||j.items.length>30)no('アイテムは1〜30個にしてください');
  const root=e.name.slice(0,-10),items=[],files=[],ids=new Set();
  for(const i of j.items){if(!/^[a-z0-9-]{1,24}$/.test(i?.id)||ids.has(i.id))no('アイテムの id が正しくないか、重なっています');ids.add(i.id);if(!['outfit','head','acc'].includes(i.slot))no(`「${i.id}」の slot がわかりません`);
    const pos=i.slot==='outfit'?'':i.pos;if(pos!==''&&!['side','mini','eyes','top','hat','phones','pin','hand','neck','tie','muffler','pass','set'].includes(pos))no(`「${i.id}」の pos がわかりません`);
    const at=pos==='set'&&i.slot==='head'&&Array.isArray(i.at)&&i.at.length===3&&i.at.every(v=>Number.isFinite(v)&&Math.abs(v)<=1200)&&i.at[2]>=20?i.at.map(Number):null;if(pos==='set'&&!at)no(`「${i.id}」の at がわかりません`);
    const f=z.entries.find(x=>x.name===(root+str(i.image,200)).normalize('NFC'));if(!f)no(`「${str(i.image,60)}」が見つかりません`);files.push(f.name);
    const u=await z.read(f),s=sniff(u);if(!s||s.mime==='image/jpeg')no(`「${base(f.name)}」は透過PNGかWebPにしてください`);if(!s.w)Object.assign(s,await dims(u,s.mime));checkSize(s,f.name);
    items.push({id:`${i.slot}-${j.id}-${i.id}`,slot:i.slot,name:str(i.name,30)||'特典アイテム',tag:Object.hasOwn(TAGS,i.tag)?i.tag:'any',pos,...(at&&{at}),...(pos==='hand'&&Array.isArray(i.grip)&&i.grip.length===4&&i.grip.every(v=>Number.isFinite(v)&&Math.abs(v)<=600)&&i.grip[0]>=20&&{grip:i.grip.map(Number)}),...(i.slot==='outfit'&&i.green==='pure'&&{pure:true}),...await fitGift(new Blob([u],{type:s.mime}),i.slot==='outfit',i.green==='pure',at?720:360)})}
  const rm=j.room&&await parseRoom(z,root,j.room,j.id,no);if(rm)files.push(...rm.files);
  // 服の3D（なくてもよい）。名前は「スロット-アイテムのid」
  let model=null;if(j.model){const q=await read3(z,root,j.model,'wear',no);files.push(q.name);model={bin:q.bin,wear:Object.keys(q.h.wear||{}).filter(k=>items.some(i=>i.id===k.replace('-',`-${j.id}-`))),ver:Date.now()}}
  return{id:j.id,name:str(j.name,40)||'購入特典',...(model&&{model}),...(rm&&{room:rm.room}),...(/^[a-z0-9]{4,24}$/.test(j.mate)&&{mate:'my-'+j.mate}),items,files};
}
// 余白を切りつめ、緑の手を「塗り替え用の手」に分ける
async function fitGift(blob,outfit,pure,max=360){ // pure＝服の柄に黄緑がある絵。まじりけのない緑だけを、手と足として読む
  const b=await createImageBitmap(blob),c=document.createElement('canvas');c.width=b.width;c.height=b.height;let x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);
  let d=x.getImageData(0,0,c.width,c.height).data,W=c.width,H=c.height,l=W,t=H,r=-1,q=-1;for(let i=0;i<W*H;i++)if(d[i*4+3]>40){const X=i%W,Y=(i/W)|0;if(X<l)l=X;if(X>r)r=X;if(Y<t)t=Y;q=Y}
  if(r<0)throw new PackError('何も描かれていない画像が入っています');if(outfit&&(r-l+1)*(q-t+1)===W*H&&d[3]>250)throw new PackError('服の背景が透明になっていません');
  const k=Math.min(1,(outfit?640:max)/Math.max(r-l+1,outfit?0:q-t+1)),w=Math.max(1,Math.round((r-l+1)*k)),h=Math.max(1,Math.round((q-t+1)*k)),o=document.createElement('canvas');o.width=w;o.height=h;x=o.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(c,l,t,r-l+1,q-t+1,0,0,w,h);
  const png=()=>new Promise(r=>o.toBlob(r,'image/png'));let hand=null;
  if(outfit){const im=x.getImageData(0,0,w,h),m=x.createImageData(w,h);d=im.data;let n=0;for(let i=0;i<d.length;i+=4){const g=d[i+1],K=Math.max(0,Math.min(1,(g-Math.max(d[i],d[i+2])-25)/70))*(pure?Math.max(0,Math.min(1,(d[i+2]-d[i]+40)/30)):1);if(!K||g<120)continue;n++;const L=Math.min(1.06,g/215);m.data.fill(Math.min(255,255*L),i,i+3);m.data[i+3]=d[i+3]*K;[247,232,212].forEach((v,j)=>d[i+j]=d[i+j]*(1-K)+v*L*K)}
    if(n>w*h*.002){x.putImageData(m,0,0);hand=await png();x.putImageData(im,0,0)}}
  return{ratio:w/h,blob:await png(),hand};
}
// ジャンルを書かずに配った特典を、ここで分ける。これからの特典は、addon.json の tag に cute・cool・any を書く
const GTAG={cute:/^(outfit-gift-(fr-002-poncho-.+|c016-newyear-shishimai|xmas-candy-coat)|head-gift-(fr-002-hat|c016-newyear-(hitsuji|ume)|xmas-candy-ribbon|xmas-noel-pin))$/,cool:/^(outfit-gift-c016-newyear-haori|acc-gift-c016-newyear-sensu)$/};
const giftTag=i=>i.tag&&i.tag!=='any'?i.tag:Object.keys(GTAG).find(k=>GTAG[k].test(i.id))||'any';
async function useAddon(p){ // 図鑑とクローゼットに足す。同じ特典を読み直したら入れ替える
  if(p.room)useRoom(p.room);if(p.model)W3[p.id]=p.model;const its=[];for(const i of p.items){const geo=i.id.slice(7);if(i.hand){TINT.set(geo,await createImageBitmap(i.hand));for(const k in HANDS)if(k.startsWith(geo+'-'))delete HANDS[k]}if(i.slot==='outfit')OUTFIT_GEO[geo]={full:true,ratio:i.ratio,skin:!!i.hand,cut:true};
    its.push({id:i.id,geo,slot:i.slot,name:i.name,tag:giftTag(i),pos:i.pos,at:i.at,grip:i.grip,pure:i.pure,ratio:i.ratio,how:'gift',pack:p.id,src:URL.createObjectURL(i.blob)})}
  for(let n=ITEMS.length;n--;)if(ITEMS[n].pack===p.id)ITEMS.splice(n,1);ITEMS.push(...its);const n=PACKS.findIndex(x=>x.id===p.id),v={id:p.id,name:p.name,mate:p.mate,items:its};n<0?PACKS.push(v):PACKS[n]=v;return its;
}
// 保存した特典を読み出す。Safariは、開いた直後に読めないことがあるので、少し待って読み直す。それでも読めない絵があれば、ほかの絵だけ使う
async function savedGifts(){for(let t=0;;t++){const a=await DB.all('addons');let bad=0;for(const p of a){const ok=[];for(const i of p.items)try{await solid(i);ok.push(i)}catch(e){bad++;console.warn(e)}p.items=ok;if(p.room)try{await solid({room:p.room})}catch(e){bad++;console.warn(e);delete p.room}if(p.model)try{await solid({model:p.model})}catch(e){bad++;console.warn(e);delete p.model}}
  if(!bad||t>4)return a;await new Promise(r=>setTimeout(r,200*(t+1)))}}
const giftReady=savedGifts().then(async a=>{let n=0;for(const p of a)try{for(const i of await useAddon(p))if(!S.owned.includes(i.id)){S.owned.push(i.id);n++}}catch(e){console.warn(e)} // 前の版で受け取りが途中で止まった特典も、ここで届ける
  if(n)save();if(a.length&&S.ready&&!$('.ov')&&$('#studio').hidden)render(1)}).catch(e=>console.warn(e));
// 同じ id の特典は足し合わせる（色ちがいを1色ずつ集められるように）
async function getGift(p){await giftReady;const old=(await savedGifts()).find(x=>x.id===p.id),fresh=p.items;if(old)p={...p,items:[...old.items.filter(o=>!fresh.some(i=>i.id===o.id)),...fresh],room:p.room||old.room,model:p.model||old.model};await DB.put('addons',{id:p.id,name:p.name,...(p.room&&{room:p.room}),...(p.model&&{model:p.model}),...(p.mate&&{mate:p.mate}),items:p.items});const its=(await useAddon(p)).filter(i=>fresh.some(f=>f.id===i.id)),nw=its.filter(i=>!S.owned.includes(i.id));S.owned.push(...nw.map(i=>i.id));save();return{its,nw,room:!!p.room&&!old?.room}}
