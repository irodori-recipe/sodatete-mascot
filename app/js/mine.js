// オリジナル相棒。描いた透過PNGをそのまま使う（生成・自動のパーツ分けはしない）
const MYIMG={},MYN=690,MY_SKIN=['#ffebde','#f6d9bd','#dfb48c','#b98250','#7d5230'];
const mb1=(m,worn)=>{const s=m.s,n=worn?m.neck:0;return{l:600-600*s+m.dx*12,t:1128-1128*s+(m.dy+n)*12,w:1200*s}};
function myBox(my,worn,clip){const b=mb1(my.m,worn),f=Math.max(0,Math.min(100,(MYN-b.t)/b.w*100)).toFixed(2);return`left:${pc(b.l)};top:${pc(b.t)};width:${pc(b.w)};height:${pc(b.w)}${clip?`;clip-path:polygon(0% 0%,100% 0%,100% ${f}%,0% ${f}%)`:''}`}
let bodyBmp;
async function mySet(id,m,im){ // 相棒の絵と肌の色を、ほかの相棒と同じ仕組みにつなぐ
  bodyBmp??=Promise.all(['body','torso'].map(async k=>createImageBitmap(await(await fetch(`img/my-${k}.webp`)).blob())));const B=await bodyBmp;
  for(const g in OUTFIT_GEO)if(OUTFIT_GEO[g].skin&&!TINT.has(g)&&HANDS[g+'-cat-white']){const i=new Image;i.src=HANDS[g+'-cat-white'];await i.decode();TINT.set(g,await createImageBitmap(i))}
  const old=MYIMG[id],tint=b=>{const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const x=c.getContext('2d');x.drawImage(b,0,0);x.globalCompositeOperation='multiply';x.fillStyle=m.skin;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(b,0,0);return c.toDataURL()};
  const o=MYIMG[id]={m,src:{}};for(const k of['full','back','front']){const b=(k==='full'||m.mode===3)&&im[k]||null;o.src[k]=b;if(b&&old?.src[k]===b)o[k]=old[k];else{if(old?.[k])URL.revokeObjectURL(old[k]);o[k]=b?URL.createObjectURL(b):''}}
  [o.body,o.torso]=old?.skin===m.skin?[old.body,old.torso]:B.map(tint);o.skin=m.skin;if(old?.skin!==m.skin)for(const k in HANDS)if(k.endsWith('-'+id))delete HANDS[k];
  const y=472+m.eye*12;COMPANION_GEO[id]={eyes:[[476,y],[723,y]],cx:600,neck:685,skin:m.skin,dark:false,crown:472-327*247/262+(m.top??m.eye)*12,sz:m.hs||1,ex:(m.ex||0)*12,ew:m.ew||1,nk:m.hs?m.neck*12:0};
}
// もらった相棒は、その子のまま大切にしたいので、画像づくりの立ち絵には出さない
const isMate=()=>S.mine.some(m=>m.id===S.comp&&m.gift===true);
const myList=()=>`<div class="pickm">${S.mine.map(m=>`<div class="mycard"><button data-a="swap:${m.id}" aria-pressed="${S.comp===m.id}">${MYIMG[m.id]?`<img alt="" src="${MYIMG[m.id].full}">`:'<span class="ph"></span>'}${esc(m.name)}</button><button class="btn sm" data-a="myedit:${m.id}">直す</button></div>`).join('')}${S.mine.filter(m=>!m.gift).length<5?`<button class="myadd" data-a="myedit">${ic('plus')}描いた子を<br>相棒にする</button>`:''}</div><label class="btn sm">${ic('gift')}もらった相棒をむかえる<input class="vh" type="file" data-s="zip" accept=".zip,application/zip,application/x-zip-compressed"></label>`;
// ---- 登録の画面
let ME=null;const MYV=[['','元の姿'],['salopette','サロペット'],['christmas','サンタ'],['my-poncho','ポンチョ']],MYA=[['','なし'],['head-glasses','めがね'],['head-my-hat','ミニハット'],['head-headphone','ヘッドホン']];
// 位置合わせで着せてみるだけの見本（無料特典のポンチョとミニハット）。持ち物や図鑑には入らない
window.MYPV=[{id:'outfit-my-poncho',geo:'my-poncho',slot:'outfit',ratio:1.1808,src:'img/my-poncho.webp'},{id:'head-my-hat',slot:'head',pos:'mini',ratio:1.4008,src:'img/my-hat.webp'}];
const myTry=async()=>{OUTFIT_GEO['my-poncho']??={full:true,ratio:MYPV[0].ratio,skin:true,cut:true};if(!TINT.has('my-poncho'))try{TINT.set('my-poncho',await createImageBitmap(await(await fetch('img/my-poncho-hand.webp')).blob()))}catch(e){console.warn(e)}};
async function myEdit(id){const s=S.mine.find(m=>m.id===id),im={};
  if(s)for(const k of['full','back','front'])im[k]=await getFile(`${id}-${k}`);
  ME={id:s?id:'',m:s?{hs:1,ex:0,ew:1,...s}:{name:'',mode:1,neck:0,s:1,dx:0,dy:0,eye:0,top:0,hs:1,ex:0,ew:1,skin:MY_SKIN[0]},im,v:'my-poncho',a:'head-glasses'};await myTry();if(im.full)await mySet('my-edit',ME.m,im);mySheet()}
const myPrev=()=>`<div class="fit mypv">${mascot({comp:'my-edit',equip:{outfit:ME.v?'outfit-'+ME.v:'',head:ME.a,acc:''}})}${ME.v?'<i class="nl"><b>首の位置</b></i>':''}</div>`;
const myPick=(k,t)=>`<label class="btn sm ${k==='full'&&!ME.im.full?'pri':''}">${ic('img')}${ME.im[k]?t+'を入れ替える':t+'を選ぶ'}<input class="vh" type="file" accept="image/png,image/webp" data-m="${k}"></label>`;
const PCT=['s','hs','ew'];
const mySl=(k,l,a,b,u,st=.5)=>`<label class="rg"><span>${l}</span><input type="range" data-my="${k}" min="${a}" max="${b}" step="${st}" value="${PCT.includes(k)?Math.round((ME.m[k]??1)*100):ME.m[k]??0}"><output>${PCT.includes(k)?Math.round((ME.m[k]??1)*100)+'%':(ME.m[k]>0?'+':'')+(ME.m[k]??0)}</output></label>`;
function mySheet(keep){const m=ME.m,im=ME.im;
  open(top_('オリジナル相棒')+guide(im.full?'わあ、すてき！位置を合わせてみよう':'あなたの描いた子を、相棒にできるよ！','jump')
  +`<div class="card"><h2>1. ガイドに合わせて描く</h2><p class="sub">ガイドの上に描いて、ガイドをかくして透過PNGで書き出せばOK。頭を大きく、首から下を細めに描くと、どの服もきれいに着られます。</p><button class="btn sm" data-a="myguide:png">${ic('save')}ガイドPNGを保存</button><button class="btn sm" data-a="myguide:psd">${ic('save')}人型マネキン（PSD・6層）</button><details><summary>マネキンの使い方</summary><p class="sub">上から「ガイド」「頭 輪郭線」「頭 塗り」「身体 輪郭線」「身体 塗り」「後ろ髪・羽・尻尾など」の6枚に分かれています。CLIP STUDIO PAINTなどで開いて、塗りの色を変えたり、顔や髪を描き足したりできます。いちばん下は空なので、背中側に回る髪や羽がある子だけ使ってください。動物や人外の子は、ガイドPNGだけで自由に描いて大丈夫です。</p></details></div>
  <div class="card"><h2>2. 名前と画像</h2><label class="field">相棒の名前<input data-my="name" maxlength="20" value="${esc(m.name)}" placeholder="例：うちの子"></label><div class="chips"><button data-a="mymode:1" aria-pressed="${m.mode===1}">かんたん（1枚）</button><button data-a="mymode:3" aria-pressed="${m.mode===3}">レイヤー（3枚）</button></div><p class="sub">${m.mode===1?'首で頭と体が分かれる子に向いています。長い後ろ髪や羽、しっぽがある子は「レイヤー」がおすすめです。':'同じ大きさ・同じ余白の透過PNGを使います。服を着ると「背面 → 服 → 頭・前面」の順に重なり、後ろ髪や羽、しっぽも残ります。'}</p>
  ${myPick('full','全身')}${m.mode===3?`<b>頭・前面 <small class="sub">顔、耳、角、前に垂れる髪（かならず必要）</small></b>${myPick('front','頭・前面')}<b>背面 <small class="sub">後ろ髪、羽、しっぽ（なければ空でOK）</small></b>${myPick('back','背面')}`:''}</div>`
  +(im.full?`<div class="card mystick"><div class="chips">${MYV.map(([k,t])=>`<button data-a="myview:${k}" aria-pressed="${ME.v===k}">${t}</button>`).join('')}</div><div class="chips">${MYA.map(([k,t])=>`<button data-a="mytry:${k}" aria-pressed="${ME.a===k}">${t}</button>`).join('')}</div>${myPrev()}</div>
  <div class="card"><h2>3. 位置を合わせる</h2>${mySl('neck','首の高さ',-30,30)}${mySl('s','大きさ',40,200,'',1)}${mySl('dy','上下',-30,30)}${mySl('dx','左右',-30,30)}<p class="sub">「首の高さ」は、服を着たときの頭の位置です。</p><b>小物の位置</b>${mySl('eye','目の高さ',-20,20)}${mySl('ex','めがねの左右',-10,10)}${mySl('ew','めがねの幅',50,140,'',1)}${mySl('top','頭の高さ',-30,30)}${mySl('hs','帽子の幅',60,160,'',1)}<p class="sub">「目の高さ」「めがねの左右」「めがねの幅」はめがね、「頭の高さ」と「帽子の幅」は、帽子・ヘッドホン・髪飾りに使います。動かすと、上の見本に小物が出ます。ポンチョとミニハットは、「彩レシピ おためしセット」の無料特典です。</p><button class="btn sm" data-a="myauto">自動で合わせなおす</button></div>
  <div class="card"><h2>4. 肌の色</h2><p class="sub">服から見える手や足の色です。</p><div class="dots">${MY_SKIN.map(c=>`<button data-a="myskin:${c.slice(1)}" aria-pressed="${m.skin===c}" aria-label="肌の色 ${c}" style="--c:${c}"></button>`).join('')}</div><label class="cp">自由に選ぶ<input type="color" data-my="skin" value="${m.skin}"></label></div>
  ${window.my3Card?.()||''}<button class="btn pri wide" data-a="mysave">${ME.id?'この内容で保存する':'この子を相棒にする'}</button>`:'')+(ME.id?`<button class="btn wide bad" data-a="mydel">登録を取り消す</button>`:'')+'<p class="sub">画像はこの端末のブラウザの中だけに保存されます。レベル、グロウジュエル、持っている服はそのまま引きつがれます。</p>',{keep})}
// 透過の確認をして、1200の正方形にそろえる
async function myImage(f){const b=await createImageBitmap(f).catch(()=>{throw new PackError('画像として開けませんでした')});if(b.width<200||b.height<200)throw new PackError('小さすぎます。1200×1200くらいがおすすめです');
  const c=document.createElement('canvas');c.width=c.height=1200;const x=c.getContext('2d',{willReadFrequently:true}),k=Math.min(1200/b.width,1200/b.height);x.imageSmoothingQuality='high';x.drawImage(b,(1200-b.width*k)/2,(1200-b.height*k)/2,b.width*k,b.height*k);
  const d=x.getImageData(0,0,1200,1200).data;let clear=0,ink=0;const X0=Math.ceil((1200-b.width*k)/2),Y0=Math.ceil((1200-b.height*k)/2);for(let y=Y0;y<1200-Y0;y+=4)for(let X=X0;X<1200-X0;X+=4)d[(y*1200+X)*4+3]<20?clear++:ink++;
  if(clear<ink*.05)throw new PackError('背景が透明になっていません。透過PNGで書き出してください');if(!ink)throw new PackError('何も描かれていません');
  const o=await new Promise(r=>c.toBlob(r,'image/png'));o.dim=b.width+'x'+b.height;o.px=d;return o}
async function pxOf(b){if(b.px)return b.px;const i=await createImageBitmap(b),c=document.createElement('canvas');c.width=c.height=1200;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return b.px=x.getImageData(0,0,1200,1200).data}
async function myFit(){const d=await pxOf(ME.im.full),op=(d,x,y)=>d[(y*1200+x)*4+3]>60,m=ME.m;let x0=1200,x1=0,y0=1200,y1=0;for(let y=0;y<1200;y+=3)for(let x=0;x<1200;x+=3)if(op(d,x,y)){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=y}
  m.s=Math.round(Math.max(.4,Math.min(2,1040/(y1-y0),1130/(x1-x0)))*100)/100;const cl=v=>Math.max(-30,Math.min(30,Math.round(v*2)/2));m.dx=cl((600-(600+((x0+x1)/2-600)*m.s))/12);m.dy=cl(-(y1-1128)*m.s/12);
  let ny=0;const cx=Math.round((x0+x1)/2);if(m.mode===3&&ME.im.front){const f=await pxOf(ME.im.front);for(let y=0;y<1200;y+=2)for(let x=cx-36;x<=cx+36;x+=8)if(op(f,Math.max(0,Math.min(1199,x)),y))ny=y}
  else{let w=1e9;for(let y=Math.round(y0+(y1-y0)*.45);y<y0+(y1-y0)*.72;y+=2){let n=0;for(let x=x0;x<=x1;x+=3)n+=op(d,x,y);if(n<w){w=n;ny=y}}}
  const at=y=>1128+(y-1128)*m.s+m.dy*12;m.neck=cl((MYN-at(ny))/12);
  const src=m.mode===3&&ME.im.front?await pxOf(ME.im.front):d,P=[];
  let ty=y0;for(;ty<ny;ty+=2){let n=0;for(let x=cx-60;x<=cx+60;x+=6)n+=op(src,Math.max(0,Math.min(1199,x)),ty);if(n>10)break} // 頭のてっぺん。まんなかの髪の上の端を見る
  m.top=cl((at(ty)+m.neck*12-(472-327*247/262))/12);let hw=0;for(let q=.38;q<.5;q+=.02){const y=Math.round(ty+(ny-ty)*q);let l=cx,r=cx;while(l>0&&op(src,l,y))l--;while(r<1199&&op(src,r,y))r++;hw=Math.max(hw,2*Math.min(cx-l,r-cx)*m.s)}
  m.hs=Math.round(Math.max(.75,Math.min(1.35,(hw||600)/600))*100)/100;
for(let y=ny-110;y<ny-30;y+=4)for(let x=cx-70;x<=cx+70;x+=5){const i=(Math.round(y)*1200+x)*4;if(src[i+3]>240&&src[i]>70)P.push([src[i],src[i+1],src[i+2]])}
  if(P.length>20){P.sort((a,b)=>a[0]+a[1]+a[2]-b[0]-b[1]-b[2]);m.skin='#'+P[Math.floor(P.length*.6)].map(v=>v.toString(16).padStart(2,'0')).join('')}}
// 位置を動かしたら、その位置を使う小物を見本に出す
const myWear=k=>{ME.a=k;document.querySelectorAll('[data-a^="mytry:"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='mytry:'+k))};
const myDraw=async()=>{await mySet('my-edit',ME.m,ME.im);const e=$('.mypv');if(e)e.outerHTML=myPrev()};
// ---- もらった相棒。ZIPの中の companion.json と透過PNGを読む。名前・絵の位置・性格がひとまとめになっている
let mate=null;
async function parseMate(z,e){const no=m=>{throw new PackError('相棒のデータに問題があります：'+m)};if(e.us>LIMIT.text)no('大きすぎます');
  let j;try{j=JSON.parse(new TextDecoder().decode(await z.read(e)))}catch(x){if(x instanceof PackError)throw x;no('companion.json を読み取れませんでした')}
  if(j?.type!=='sodatete-companion'||j.version!==1)no('このアプリでは読めない形式です。アプリを新しくしてみてください');if(!/^[a-z0-9]{4,24}$/.test(j.id))no('id が正しくありません');
  const root=e.name.slice(0,-14),im={};for(const k of['full','front','back']){if(!j[k])continue;const f=z.entries.find(x=>x.name===(root+str(j[k],200)).normalize('NFC'));if(!f)no(`「${str(j[k],60)}」が見つかりません`);const u=await z.read(f),s=sniff(u);if(!s||s.mime==='image/jpeg')no(`「${base(f.name)}」は透過PNGかWebPにしてください`);if(!s.w)Object.assign(s,await dims(u,s.mime));checkSize(s,f.name);im[k]=await myImage(new Blob([u],{type:s.mime}))}
  if(!im.full)no('全身の絵がありません');const m=normalize({mine:[{...j,id:'my-'+j.id,mode:im.front?3:1,back:!!im.back,gift:true,p:j.persona}]}).mine[0];
  const vo=await window.voRead?.(z,root,j)||null;if(vo)m.vo=true;const m3=j.model?(await read3(z,root,j.model,'mate',no)).bin:null;return{m,im,vo,m3,intro:str(j.intro,120),hello:str(j.hello,60),note:str(j.note,200)}}
async function mateSheet(t){mate=t;await mySet('my-edit',t.m,t.im);const had=S.mine.some(x=>x.id===t.m.id);
  open(top_(had?'また来てくれたよ':'相棒がたずねてきたよ')+`<div class="fit">${mascot({cls:'happy',comp:'my-edit',equip:{}})}</div><h2 style="text-align:center">${esc(t.m.name)}</h2>${t.intro?`<p>${esc(t.intro)}</p>`:''}${t.m.p?`<p class="sub">せいかく：${PERSONA[t.m.p]}（設定で、いつでも変えられます）</p>`:''}${t.vo?'<p class="sub">AIで作った声も入っています。最初はオフです。</p>':''}${t.m3&&typeof room3On==='function'&&room3On()?'<p class="sub">3Dのお部屋にも、この子の姿で入れます。</p>':''}${t.wear?`<div class="card"><h2>衣装も入っているよ</h2><div class="gf">${t.wear.items.map(i=>`<div class="as"><img alt="" src="${i.u??=URL.createObjectURL(i.blob)}">${esc(i.name)}</div>`).join('')}</div></div>`:''}<button class="btn pri wide" data-a="mateok">${had?t.vo?'絵と声を新しくする':'絵を新しくする':'おうちにむかえる'}</button>${t.wear?'<button class="btn wide" data-a="mategift">衣装だけもらう</button>':''}<p class="sub">レベル、グロウジュエル、持っている服はそのまま引きつがれます。いまの相棒とも、「相棒をかえる」でいつでも交代できます。</p>${t.note?`<p class="sub">${esc(t.note)}</p>`:''}`)}
// 通常衣装は、その子といっしょに入れかわる。自分で選んだほかの服や帽子は、そのまま
function mateWear(id){const own=PACKS.find(p=>p.mate===id),of=v=>PACKS.some(p=>p.mate&&p.items.some(i=>i.id===v));for(const k of['outfit','head','acc'])if(of(S.equip[k])||(own&&!S.equip[k]&&(k==='outfit'||own.items.some(i=>i.id===S.equip.outfit))))S.equip[k]=own?.items.find(i=>i.slot===k)?.id||''}
async function mateIn(){const{m,im,hello,vo,wear,m3:t3}=mate,i=S.mine.findIndex(x=>x.id===m.id),old=S.mine[i],o=old?{...m,name:old.name,p:old.p}:m;if(!old&&S.mine.filter(m=>m.gift).length>=(nxOn()?30:12))throw new PackError(`もらった相棒は${nxOn()?30:12}人までです。「相棒」の「相棒をかえる」の「直す」から、登録を取り消せます`);
  for(const k of['full','back','front'])if(im[k])await putFile(im[k],k,`${m.id}-${k}`);else dropFile(`${m.id}-${k}`);if(vo)await putFile(vo,'voice',m.id+'-voice');else dropFile(m.id+'-voice');if(t3){await putFile(t3,'3d',m.id+'-3d');M3[m.id]={bin:t3,ver:Date.now()};await deco3d(m.id)}else{dropFile(m.id+'-3d');delete M3[m.id]}await mySet(m.id,o,im);old?S.mine[i]=o:S.mine.push(o);S.comp=m.id;if(wear){const{its,nw}=await getGift(wear);wear.items.forEach(i=>URL.revokeObjectURL(i.u));if(!old)S.equip.head='';for(const i of its)if(!old||nw.includes(i))S.equip[i.slot]=i.id}save();mate=null;render(1);if(old){close();return toast(vo?'絵と声を新しくしたよ':'絵を新しくしたよ','','nod')}
  say=fill(hello||'これからよろしくね！');open(`<h1>${esc(o.name)}が、<br>おうちに来たよ！</h1><div class="fit">${mascot({cls:'happy'})}</div><p style="font-weight:800">${esc(say)}</p>${window.voNew?.()||''}<button class="btn pri wide" data-a="matego">よろしくね！</button>`,{mid:1,cls:'reward'});act($('.sheet'),'spin',1);burst(innerWidth/2,innerHeight*.4,16);warnMem()}
