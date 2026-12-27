// スクショの数字を読み取る。読み取りはこの端末の中で行い、画像はどこにも送らない（vendor/ocr は Tesseract.js、Apache-2.0）
// 1行ずつ、項目の名前と右側の数字を組にする
function ocParse(text){const o={},seen={};let m;for(const raw of String(text).normalize('NFKC').split('\n')){const s=raw.replace(/[\s_|]/g,'').replace(/[.,、。]{2,}/g,',');if(!s)continue;
  if(!o.ym&&(m=/(20\d\d)[年\/.\-](\d{1,2})(?:[月\/.\-](?:(\d{1,2})日?)?)?/.exec(s))&&+m[2]>=1&&+m[2]<=12){o.ym=`${m[1]}-${m[2].padStart(2,'0')}`;if(m[3]&&+m[3]>=1&&+m[3]<=31)o.date=`${o.ym}-${m[3].padStart(2,'0')}`;continue}
  if(!o.rank&&(m=/^(?:最高ランク|最高ユーザーランク|ユーザーランク|ランク)?(D|C[1-5]|[BAS][1-3]|A[45]|SS|S)$/.exec(s)||/^\s*(?:最\s*高\s*)?(?:ラ\s*ン\s*ク)?\s*(C[1-5]|[BAS][1-3])(?=\s|[^\w.,:])/.exec(raw.normalize('NFKC')))){o.rank=m[1];continue}
  if(!o.star&&(m=/^\D{0,2}(\d{1,4})\s+(\d{1,4})\s+(\d{1,4})\s+(\d{1,4})\s+(\d{1,4})\D{0,2}$/.exec(raw.normalize('NFKC').trim()))){o.star=m.slice(1).map(Number);continue}
  const t=/(\d{1,4})[:;](\d\d)(?:[:;](\d\d))?$/.exec(s),n=/([+\-−]?)(\d[\d.,]*)(?:pt|人|件|分|個)?$/i.exec(s),v=n?+n[2].replace(/\D/g,''):null,put=(k,x)=>{if(!(k in seen)){seen[k]=1;o[k]=x}};
  if(/配.時間|信時間/.test(s)&&!/獲得|平均/.test(s)){if(t){put('min',+t[1]*60+ +t[2]+(+t[3]>=30?1:0));o.time??=t[0].replaceAll(';',':')}else if(m=/(?:(\d+)時間)?(\d+)分/.exec(s))put('min',(+m[1]||0)*60+ +m[2]);continue}
  if(v===null||t)continue;
  if(/援ポイント|応援ポ|応援P|ライブスコア/i.test(s))put('pt',v);else if(/ランクスコア|デイリーランクポ/.test(s)&&!/保証/.test(s)&&v<=6)put('score',v);else if(/ファンバッジ|バッジ数/.test(s))put('bd',v);
  else if(/コメント人/.test(s))put('comn',v);else if(/コメント/.test(s))put('com',v);else if(/聴人|聴者|視聴/.test(s)&&!/時間/.test(s))put('view',v);
  else if(/スーパーライク|ーパーライ/.test(s))put('like',v);
  else if(/フォロワー?.{0,3}(?:増|\+)|新規フォロ/.test(s)||/フォロワ/.test(s)&&n[1])put('fol',(/[-−]/.test(n[1])?-1:1)*v);else if(/フォロワ/.test(s))put('folt',v);
  else if(/合計ダイ/.test(s))put('dia',v);else if(/応援ダイ|時間ダイ/.test(s))put(/応援/.test(s)?'dia1':'dia2',v);else if(/ダイヤ/.test(s)&&!/獲得|時間/.test(s))put('dia',v)}
  // 合計が、応援と時間の足し算とちがうときは、読みまちがいかもしれない
  if('dia'in o&&'dia1'in o&&'dia2'in o&&o.dia!==o.dia1+o.dia2)o.odd=['dia'];if(!('dia'in o)&&'dia1'in o&&'dia2'in o)o.dia=o.dia1+o.dia2;
  o.month=!!o.ym&&!o.date;return o}
// デイリーランクスコアは、右上がりのメーターの上の、小さな吹き出しに出る。区切りは +1｜+2｜+4｜+6 の4つ
const GAUGE=[.408,.627,.852],gaugeScore=t=>[1,2,4,6][GAUGE.filter(g=>t>g).length],gaugeEdge=t=>GAUGE.some(g=>Math.abs(t-g)<.03);
// d=色のデータ（RGBA）、y0〜y1の中からメーターをさがし、吹き出しの場所（左端0〜右端1）を返す
function gaugeFind(d,w,y0,y1){const sat=(x,y)=>{const i=(y*w+x)*4,a=d[i],b=d[i+1],c=d[i+2];return Math.max(a,b,c)-Math.min(a,b,c)>70},gap=Math.max(3,w*.012);let best=null;
  for(let y=y1-1;y>=y0;y--){let a=-1,l=-1,R=null;for(let x=0;x<=w;x++){if(x<w&&sat(x,y)){if(a<0)a=x;l=x}else if(a>=0&&x-l>gap){if(!R||l-a>R[1]-R[0])R=[a,l];a=-1}}if(a>=0&&(!R||l-a>R[1]-R[0]))R=[a,l];
    if(R&&R[1]-R[0]>w*.45){best??={y,a:R[0],b:R[1]};if(best.y-y<w*.012){best.a=Math.min(best.a,R[0]);best.b=Math.max(best.b,R[1])}else break}}
  if(!best)return null;const{a,b,y}=best,L=b-a,H=Math.round(L*.2),on=[];
  for(let x=a;x<Math.min(w,b+L*.05);x++){let top=y;for(let q=Math.max(y0,y-H);q<y;q++)if(sat(x,q)){top=q;break}if((y-top)/L-(.017+.063*Math.min(1,(x-a)/L))>.018)on.push([x,top])}
  if(on.length<L*.03)return null;const x0=on[0][0],x1=on.at(-1)[0];if(x1-x0>L*.16)return null;return{t:((x0+x1)/2-a)/L,x:(x0+x1)/2,top:Math.min(...on.map(p=>p[1])),L}}
// 日ごとのレポートの上にある、色のついた帯の上端をさがす（なければ -1）
function bandFind(d,w,h){const sat=(x,y)=>{const i=(y*w+x)*4,a=d[i],b=d[i+1],c=d[i+2];return Math.max(a,b,c)-Math.min(a,b,c)>70},X=[.12,.2,.8,.88].map(v=>Math.round(w*v));let n=0;for(let y=0;y<h*.6;y++){if(X.every(x=>sat(x,y))){if(++n>w*.13)return y-n+1}else n=0}return-1}
if(typeof window!=='undefined'&&typeof A!=='undefined'){
  const OV='vendor/ocr/',OCN={rank:'ランク',score:'デイリーランクスコア',pt:'応援ポイント',min:'配信時間',view:'視聴人数',com:'コメント数',fol:'フォロワー増減',dia:'ダイヤ',get like(){return rkP()?'スーパーライク':undefined}},ocL=k=>rkP()&&(PMET[k]||k==='score'&&'デイリーランクポイント')||OCN[k];let ocW=null,ocN=0;
  const ocLib=()=>window.Tesseract||new Promise((r,n)=>{const s=document.createElement('script');s.src=OV+'tesseract.min.js';s.onload=()=>r(window.Tesseract);s.onerror=()=>{s.remove();n(new PackError('読み取りの部品を読みこめませんでした。電波のよいところで、もう一度ためしてください'))};document.head.append(s)});
  const ocUrl=f=>new URL(OV+f,document.baseURI).href;
  async function ocWorker(say){if(ocW)return ocW;return ocW=(async()=>{const T=await ocLib(),w=await T.createWorker('jpn',1,{workerPath:ocUrl('worker.min.js'),corePath:ocUrl('tesseract-core-simd-lstm.wasm.js'),langPath:ocUrl('').replace(/\/$/,''),workerBlobURL:false,cacheMethod:'none',logger:m=>{if(m.status==='recognizing text')say?.(`読み取っています… ${Math.round(m.progress*100)}%`)},errorHandler:e=>console.warn(e)});return w})().catch(e=>{ocW=null;throw e})}
  // 大きさをそろえて白黒にし、暗い画面は明るく反転する
  async function ocPrep(blob){const b=await createImageBitmap(blob),k=Math.min(2,Math.max(.4,1180/Math.min(b.width,b.height*.62))),c=cv_(b.width*k,b.height*k),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);b.close();const d=x.getImageData(0,0,c.width,c.height),p=d.data;c.rgb=new Uint8ClampedArray(p);let s=0;for(let i=0;i<p.length;i+=4)s+=p[i]=p[i+1]=p[i+2]=.299*p[i]+.587*p[i+1]+.114*p[i+2];if(s/(p.length/4)<115)for(let i=0;i<p.length;i+=4)p[i]=p[i+1]=p[i+2]=255-p[i];x.putImageData(d,0,0);return c}
  // 吹き出しの場所と、中の数字の両方を見る。食いちがったら、入れずに本人にまかせる
  async function ocGauge(w,c,B){const L=(B||[]).flatMap(b=>b.paragraphs.flatMap(p=>p.lines)).map(l=>({t:l.text.normalize('NFKC').replace(/\s/g,''),b:l.bbox})),i=L.find(l=>/ランクスコア|デイリーランク/.test(l.t)&&!/保証|あんしん/.test(l.t));if(!i)return'';const n=L.find(l=>l.b.y0>i.b.y1&&/援ポイ/.test(l.t)),g=gaugeFind(c.rgb,c.width,Math.round(i.b.y1),Math.round(Math.min(c.height,n?n.b.y0:i.b.y1+c.width*.42)));if(!g)return'';
    const r=g.L*.036,k=60/r,z=cv_(200,200),x=z.getContext('2d'),q=x.createImageData(200,200),cy=g.top+r*1.25;for(let Y=0;Y<200;Y++)for(let X=0;X<200;X++){const dx=(X-100)/k,dy=(Y-100)/k,j=(Math.min(c.height-1,Math.max(0,Math.round(cy+dy)))*c.width+Math.min(c.width-1,Math.max(0,Math.round(g.x+dx))))*4,m=Math.min(c.rgb[j],c.rgb[j+1],c.rgb[j+2]),v=dx*dx+dy*dy<r*r*.9?255-Math.max(0,Math.min(255,(m-110)*2.2)):255,o=(Y*200+X)*4;q.data[o]=q.data[o+1]=q.data[o+2]=v;q.data[o+3]=255}x.putImageData(q,0,0);
    let s='';try{await w.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:'+01246'});s=((await w.recognize(z)).data.text.match(/[1246]/)||[''])[0]}finally{await w.setParameters({tessedit_char_whitelist:''})}
    const v=gaugeScore(g.t);window.ocDbg?.({t:g.t,v,s,z});return gaugeEdge(g.t)?s===''?'':+s:s===''||+s===v?v:''}
  // 帯のまんなかの、大きな白い文字だけを残して読む（となりの、うすい文字のランクは消える）
  async function ocRank(w,c){const y=bandFind(c.rgb,c.width,c.height);if(y<0)return'';const W=c.width,x0=Math.round(W*.38),y0=y+Math.round(W*.034),cw=Math.round(W*.24),ch=Math.round(W*.106),z=cv_(cw+80,ch+80),x=z.getContext('2d'),q=x.createImageData(cw,ch);x.fillStyle='#fff';x.fillRect(0,0,z.width,z.height);
    for(let Y=0;Y<ch;Y++)for(let X=0;X<cw;X++){const j=((y0+Y)*W+x0+X)*4,o=(Y*cw+X)*4;q.data[o]=q.data[o+1]=q.data[o+2]=255-Math.max(0,Math.min(255,(Math.min(c.rgb[j],c.rgb[j+1],c.rgb[j+2])-190)*5));q.data[o+3]=255}x.putImageData(q,40,40);const t=cv_(z.width*.55,z.height*.55),u=t.getContext('2d');u.imageSmoothingQuality='high';u.drawImage(z,0,0,t.width,t.height);
    let s='';try{await w.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:'ABCDS12345'});s=(await w.recognize(t)).data.text.replace(/\s/g,'')}finally{await w.setParameters({tessedit_char_whitelist:''})}window.ocDbgR?.({y,s,z:t});return rkL().includes(s)?s:''}
  // Palmu：左のアイコンが読み取りのじゃまをするので、切り落としてから読む。バッジの数とランクは「ファンバッジ数」の行からの距離で場所を決める
  async function ocPalmu(w,c,first){const W=c.width,H=c.height,cut=async(x,y,a,b,Z,m,wl='')=>{const k=Z/a,t=cv_(Z+40,b*k+40),u=t.getContext('2d');u.fillStyle='#fff';u.fillRect(0,0,t.width,t.height);u.imageSmoothingQuality='high';u.filter='contrast(1.6)';u.drawImage(c,x,y,a,b,20,20,Z,b*k);await w.setParameters({tessedit_pageseg_mode:m,preserve_interword_spaces:'1',tessedit_char_whitelist:wl});try{const r=(await w.recognize(t,{},{text:true,blocks:true})).data;return{text:r.text,k,lines:(r.blocks||[]).flatMap(b=>b.paragraphs.flatMap(p=>p.lines))}}finally{await w.setParameters({tessedit_char_whitelist:''})}};
    const o={...first};if(o.date&&!/月\s*\d{1,2}\s*日/.test(o.raw||''))delete o.date;delete o.raw;
    const KEY=['bd','pt','min','com','like','view','comn','fol','folt','dia'],got=q=>KEY.filter(k=>k in q).length;let best={},by=0;
    for(const[x0,y0]of[[.11,.4],[.16,.4],[.11,0]]){if(got(best)>4)break;const r=await cut(W*x0,H*y0,W*(1-x0),H*(1-y0),900,'6'),q=ocParse(r.text),l=r.lines.find(l=>/バッジ/.test(l.text.replace(/\s/g,'')));if(l&&!by)by=H*y0+((l.bbox.y0+l.bbox.y1)/2-20)/r.k;for(const k in q)if(KEY.includes(k)||k==='time')best[k]??=q[k]}
    Object.assign(o,best);
    if(by){const s=await cut(W*.09,by-W*.245,W*.82,W*.07,900,'7','0123456789'),n=s.text.trim().split(/\s+/).filter(Boolean).map(Number);if(n.length===5)o.star=n;else delete o.star;
      if(!o.rank){const v=(await cut(W*.38,by-W*.62,W*.24,W*.12,300,'7','ABCDS12345')).text.replace(/\s/g,'');if(rkL().includes(v))o.rank=v}}
    // バッジの数の合計が、内訳と合わないときは、内訳を入れない
    if(o.star&&'bd'in o&&o.star.reduce((a,b)=>a+b,0)!==o.bd)delete o.star;
    if(o.rank&&!rkL().includes(o.rank))delete o.rank;o.month=!!o.ym&&!o.date;return o}
  window.ocRead=async(blob,say)=>{say?.('はじめてのときは、読み取りの部品（約6MB）を読みこみます…');const slow=new Promise((_,n)=>setTimeout(()=>n(new PackError('読み取りに時間がかかりすぎているため、止めました。もう一度ためすか、手で入力してください')),9e4));return Promise.race([slow,(async()=>{const w=await ocWorker(say),c=await ocPrep(blob),go=async(m,c)=>{await w.setParameters({tessedit_pageseg_mode:m,preserve_interword_spaces:'1'});const r=(await w.recognize(c,{},{text:true,blocks:m==='4'})).data;if(m==='4')bl=r.blocks;return r.text};let bl=null;
    // 大きな飾り文字のランクは、上のほうだけを小さくすると読みやすい
    const tx=await go('4',c),o=ocParse(tx);if(rkP()){o.raw=tx;return ocPalmu(w,c,o)}if(!o.rank||!o.ym){const f=.55,t=cv_(c.width*f,c.height*.45*f),x=t.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,c.width*f,c.height*f);const q=ocParse(await go('11',t));for(const k of['rank','ym','date','star'])if(!(k in o)&&k in q)o[k]=q[k];o.month=!!o.ym&&!o.date}if(!o.rank&&!o.month&&!o.star){const v=await ocRank(w,c).catch(e=>(console.warn(e),''));if(v)o.rank=v}if(!('score'in o)&&!o.month&&!o.star&&!rkP()){say?.('ランクスコアを見ています…');const v=await ocGauge(w,c,bl).catch(e=>(console.warn(e),''));if(v!=='')o.score=v}return o})()])};
  const ocErr=e=>{console.warn(e);return e instanceof PackError?e.message:'この端末では読み取れませんでした。数字は手で入力できます。'};
  window.ocBtn=r=>{const e=$('#rpo');if(!e)return;e.innerHTML=rImg||r?.img?`<button type="button" class="btn pri wide" data-a="ocgo:${r?.img&&!rImg?r.img:''}">${ic('wand')}画像から数字を読み取る</button><p class="sub">読み取りは、この端末の中だけで行います。画像はどこにも送られません。</p>`:''};
  let ocO=null;const ocShow=o=>Object.keys(OCN).filter(k=>k in o&&(k!=='like'||rkP())),ocFill=()=>{const f=$('[data-f=t-rp]'),o=ocO,L=ocShow(o);for(const k of L){const i=f.elements[k];i.value=o[k];i.classList.add('ocd');i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}if(o.date)f.elements.date.value=o.date;return L};
  const ocDone=()=>{const L=ocFill();$('#rpo').innerHTML=`<div class="card ocr"><strong>${L.length}こ入れたよ</strong><p>${L.map(ocL).join('・')}</p><p class="sub">まちがっていることもあるので、上の画像と見くらべてから保存してください。${ocO.odd?'ダイヤの合計は、内訳と合いませんでした。とくに確かめてね。':''}${'folt'in ocO?`フォロワー合計は ${ocO.folt.toLocaleString('ja-JP')}人でした（増減ではないので、入れていません）。`:''}</p></div>`};
  Object.assign(A,{
    async ocgo(id,e,el){const n=++ocN,box=$('#rpo');el.disabled=true;const say=t=>{if(n===ocN&&el.isConnected)el.textContent=t};try{const b=rImg?.blob||await getFile(id);if(!b)throw new PackError('画像が見つかりませんでした');const o=await ocRead(b,say);if(n!==ocN||!box.isConnected)return;ocO=o;const L=ocShow(o);
      if(!L.length){box.innerHTML='<div class="card ocr"><strong>数字を見つけられなかったよ</strong><p class="sub">「ライバーレポート」の画面を、切り取らずにそのまま入れると読み取りやすくなります。</p></div>';return}
      if(o.month){box.innerHTML=`<div class="card ocr"><strong>${+o.ym.slice(5)}月、1か月分の合計みたい</strong><p>${L.map(k=>`${ocL(k)} ${k==='min'?o.time||o.min+'分':typeof o[k]==='number'?o[k].toLocaleString('ja-JP'):o[k]}`).join('・')}</p><button type="button" class="btn pri wide" data-a="ocmonth">月間リザルトの画像をつくる</button>${o.star||'bd'in o?'<button type="button" class="btn wide" data-a="ocbadge">この月のバッジの数を記録する</button>':''}<button type="button" class="btn wide" data-a="ocday">この日の記録として入れる</button></div>`;return}
      ocDone();toast('読み取れたよ！','数字を見くらべてね','jump')}catch(x){if(box.isConnected){ocBtn({img:id});box.insertAdjacentHTML('beforeend',`<p class="sub" role="alert">${esc(ocErr(x))}</p>`)}}},
    ocday(){ocDone()},ocbadge(){bgOpen({ym:ocO.ym,star:ocO.star,bd:ocO.bd})},async ocmonth(){const o=ocO;await A.resgo();ocToRs(o)}
  });
  window.ocToRs=o=>{if(!rs)return;rs.mode='num';if(o.ym)rs.ym=o.ym;if(o.rank&&rkL().includes(o.rank))rs.rank=o.rank;for(const k of['bd','pt','com','view','like','comn','folt'])if(k in o)rs[k]=String(o[k]);if(o.time)rs.time=o.time;if(o.star)o.star.forEach((n,i)=>rs['s'+(i+1)]=String(n));vRes();toast('読み取った数字を入れたよ',o.rank?'画像と見くらべて確かめてね':'ランクは読めなかったので、えらんでね','nod')};
  document.addEventListener('change',async e=>{if(!e.target.dataset?.rsocr)return;const f=e.target.files[0],l=e.target.closest('label');e.target.value='';if(!f)return;const t=l.querySelector('span'),o0=t.textContent;l.classList.add('busy');try{const o=await ocRead(f,s=>t.textContent=s);if(!Object.keys(o).some(k=>['pt','bd','com','view','time','rank'].includes(k)))throw new PackError('数字を見つけられませんでした。「ライバーレポート」の画面を、そのまま入れてください');ocToRs(o)}catch(x){toast('読み取れなかったよ',ocErr(x),'tilt')}finally{l.classList.remove('busy');if(t.isConnected)t.textContent=o0}});
}
if(typeof module!=='undefined')Object.assign(module.exports,{ocParse,gaugeFind,gaugeScore,bandFind});
