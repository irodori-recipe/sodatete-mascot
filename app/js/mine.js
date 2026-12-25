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
  const y=472+m.eye*12;COMPANION_GEO[id]={eyes:[[476,y],[723,y]],cx:600,neck:685,skin:m.skin,dark:false};
}
const myList=()=>`<div class="pickm">${S.mine.map(m=>`<div class="mycard"><button data-a="swap:${m.id}" aria-pressed="${S.comp===m.id}">${MYIMG[m.id]?`<img alt="" src="${MYIMG[m.id].full}">`:'<span class="ph"></span>'}${esc(m.name)}</button><button class="btn sm" data-a="myedit:${m.id}">直す</button></div>`).join('')}${S.mine.length<5?`<button class="myadd" data-a="myedit">${ic('plus')}描いた子を<br>相棒にする</button>`:''}</div>`;
// ---- 登録の画面
let ME=null;const MYV=[['','元の姿'],['salopette','サロペット'],['christmas','サンタ衣装'],['radio','ラジオベスト']];
async function myEdit(id){const s=S.mine.find(m=>m.id===id),im={};
  if(s)for(const k of['full','back','front'])im[k]=await getFile(`${id}-${k}`);
  ME={id:s?id:'',m:s?{...s}:{name:'',mode:1,neck:0,s:1,dx:0,dy:0,eye:0,skin:MY_SKIN[0]},im,v:'christmas'};if(im.full)await mySet('my-edit',ME.m,im);mySheet()}
const myPrev=()=>`<div class="fit mypv">${mascot({comp:'my-edit',equip:{outfit:ME.v?'outfit-'+ME.v:'',head:'',acc:''}})}${ME.v?'<i class="nl"><b>首の位置</b></i>':''}</div>`;
const myPick=(k,t)=>`<label class="btn sm ${k==='full'&&!ME.im.full?'pri':''}">${ic('img')}${ME.im[k]?t+'を入れ替える':t+'を選ぶ'}<input class="vh" type="file" accept="image/png,image/webp" data-m="${k}"></label>`;
const mySl=(k,l,a,b,u,st=.5)=>`<label class="rg"><span>${l}</span><input type="range" data-my="${k}" min="${a}" max="${b}" step="${st}" value="${k==='s'?Math.round(ME.m.s*100):ME.m[k]}"><output>${k==='s'?Math.round(ME.m.s*100)+'%':(ME.m[k]>0?'+':'')+ME.m[k]}</output></label>`;
function mySheet(keep){const m=ME.m,im=ME.im;
  open(top_('オリジナル相棒')+guide(im.full?'わあ、すてき！位置を合わせてみよう':'あなたの描いた子を、相棒にできるよ！','jump')
  +`<div class="card"><h2>1. ガイドに合わせて描く</h2><p class="sub">ガイドの上に描いて、ガイドをかくして透過PNGで書き出せばOK。頭を大きく、首から下を細めに描くと、どの服もきれいに着られます。</p><button class="btn sm" data-a="myguide:png">${ic('save')}ガイドPNGを保存</button><button class="btn sm" data-a="myguide:psd">${ic('save')}人型マネキン（PSD・6層）</button><details><summary>マネキンの使い方</summary><p class="sub">上から「ガイド」「頭 輪郭線」「頭 塗り」「身体 輪郭線」「身体 塗り」「後ろ髪・羽・尻尾など」の6枚に分かれています。CLIP STUDIO PAINTなどで開いて、塗りの色を変えたり、顔や髪を描き足したりできます。いちばん下は空なので、背中側に回る髪や羽がある子だけ使ってください。動物や人外の子は、ガイドPNGだけで自由に描いて大丈夫です。</p></details></div>
  <div class="card"><h2>2. 名前と画像</h2><label class="field">相棒の名前<input data-my="name" maxlength="20" value="${esc(m.name)}" placeholder="例：うちの子"></label><div class="chips"><button data-a="mymode:1" aria-pressed="${m.mode===1}">かんたん（1枚）</button><button data-a="mymode:3" aria-pressed="${m.mode===3}">レイヤー（3枚）</button></div><p class="sub">${m.mode===1?'首で頭と体が分かれる子に向いています。長い後ろ髪や羽、しっぽがある子は「レイヤー」がおすすめです。':'同じ大きさ・同じ余白の透過PNGを使います。服を着ると「背面 → 服 → 頭・前面」の順に重なり、後ろ髪や羽、しっぽも残ります。'}</p>
  ${myPick('full','全身')}${m.mode===3?`<b>頭・前面 <small class="sub">顔、耳、角、前に垂れる髪（かならず必要）</small></b>${myPick('front','頭・前面')}<b>背面 <small class="sub">後ろ髪、羽、しっぽ（なければ空でOK）</small></b>${myPick('back','背面')}`:''}</div>`
  +(im.full?`<div class="card mystick"><div class="chips">${MYV.map(([k,t])=>`<button data-a="myview:${k}" aria-pressed="${ME.v===k}">${t}</button>`).join('')}</div>${myPrev()}</div>
  <div class="card"><h2>3. 位置を合わせる</h2>${mySl('neck','首の高さ',-30,30)}${mySl('s','大きさ',40,200,'',1)}${mySl('dy','上下',-30,30)}${mySl('dx','左右',-30,30)}${mySl('eye','目の高さ',-20,20)}<p class="sub">「首の高さ」は服を着たときの頭の位置、「目の高さ」はメガネや髪飾りの位置になります。</p><button class="btn sm" data-a="myauto">自動で合わせなおす</button></div>
  <div class="card"><h2>4. 肌の色</h2><p class="sub">服から見える手や足の色です。</p><div class="dots">${MY_SKIN.map(c=>`<button data-a="myskin:${c.slice(1)}" aria-pressed="${m.skin===c}" aria-label="肌の色 ${c}" style="--c:${c}"></button>`).join('')}</div><label class="cp">自由に選ぶ<input type="color" data-my="skin" value="${m.skin}"></label></div>
  <button class="btn pri wide" data-a="mysave">${ME.id?'この内容で保存する':'この子を相棒にする'}</button>`:'')+(ME.id?`<button class="btn wide bad" data-a="mydel">登録を取り消す</button>`:'')+'<p class="sub">画像はこの端末のブラウザの中だけに保存されます。レベル、グロウジュエル、持っている服はそのまま引きつがれます。</p>',{keep})}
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
  const src=m.mode===3&&ME.im.front?await pxOf(ME.im.front):d,P=[];for(let y=ny-110;y<ny-30;y+=4)for(let x=cx-70;x<=cx+70;x+=5){const i=(Math.round(y)*1200+x)*4;if(src[i+3]>240&&src[i]>70)P.push([src[i],src[i+1],src[i+2]])}
  if(P.length>20){P.sort((a,b)=>a[0]+a[1]+a[2]-b[0]-b[1]-b[2]);m.skin='#'+P[Math.floor(P.length*.6)].map(v=>v.toString(16).padStart(2,'0')).join('')}}
const myDraw=async()=>{await mySet('my-edit',ME.m,ME.im);const e=$('.mypv');if(e)e.outerHTML=myPrev()};
