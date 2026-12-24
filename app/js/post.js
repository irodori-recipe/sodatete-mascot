// 画像と文をそろえて、Xの投稿画面のひとつ手前まで用意する。画像はこの端末の中で描く（文字と図形だけ。生成AIは使わない）
Object.assign(P,{share:'<path d="M12 15V3M7.500 7 12 2.800 16.500 7M6 11H4.500v10h15V11H18"/>'});
// Xの数え方（半角1、全角と絵文字2、リンク23。280まで）
let pImg={id:''};
const pwLen=t=>{let n=0;const s=String(t).replace(/https?:\/\/\S+/g,()=>{n+=23;return''});for(const c of s){const k=c.codePointAt(0);n+=k<=4351||k>=8192&&k<=8205||k>=8208&&k<=8223||k>=8242&&k<=8247?1:k===0xfe0f?0:2}return n};
const pSafe=t=>String(t).replace(/@/g,'＠').replace(/#/g,'＃');
// 結果を、人ごとのまとまりにする。同じ景品は ×2 のようにまとめ、レアリティの高い順に並べる
const ROAR=['LR','UR','SSR','SR','R','N'];
function resRows(draws,find,{who=true,miss=true}={}){return draws.map((d,i)=>{const m=new Map();for(const r of d.res)m.set(r||'',(m.get(r||'')||0)+1);const L=[...m].map(([p,n])=>{const x=p&&find(p);return x?{name:x.name,rar:x.rar,img:x.img||'',n}:p?{name:'景品',rar:'',img:'',n}:{name:'ハズレ',rar:'',img:'',n,miss:1}}).filter(x=>miss||!x.miss).sort((a,b)=>(a.miss||0)-(b.miss||0)||(ROAR.indexOf(a.rar)+99)%99-(ROAR.indexOf(b.rar)+99)%99);
  return{who:who?d.who+' さん':draws.length>1?`${i+1}人目`:'',n:d.res.length,L}})}
function resText(title,B,tag=''){const T=tag?'\n\n'+tag:'',one=B.length===1,ln=x=>`${x.rar?x.rar+' ':''}${pSafe(x.name)}${x.n>1?` ×${x.n}`:''}`,head=`🎉「${pSafe(title)}」の結果`,
  full=`${head}\n\n${B.map(b=>`${b.who?`${pSafe(b.who)}（${b.n}回）\n`:`${b.n}回まわしました\n`}${b.L.map(x=>'・'+ln(x)).join('\n')}`).join('\n\n')}${T}`;if(pwLen(full)<=280)return full;
  const mid=`${head}\n\n${one?`${B[0].who?pSafe(B[0].who)+'、':''}${B[0].n}回まわしました！`:`${B.length}人・ぜんぶで${B.reduce((n,b)=>n+b.n,0)}回まわしました！`}\nくわしい結果は、画像をみてね${T}`;return mid}
if(typeof window!=='undefined'&&typeof A!=='undefined'){
  let PS=null,psRun=0,psT;const touch_=()=>matchMedia('(pointer:coarse)').matches;
  const psFiles=()=>PS.blobs.map((b,i)=>new File([b],`${PS.name}${PS.blobs.length>1?'_'+(i+1):''}.png`,{type:'image/png'}));
  const canS=()=>{if(PS.no)return false;try{return!!navigator.canShare?.({files:psFiles(),text:'a'})}catch{return false}};
  const psCount=()=>{const n=pwLen($('#pst')?.value||''),e=$('#psn');if(e){e.textContent=n<=280?`あと${Math.floor((280-n)/2)}文字`:`${Math.ceil((n-280)/2)}文字オーバー`;e.classList.toggle('over',n>280)}};
  const psBtns=()=>{const e=$('#psb');if(!e)return;if(!PS.blobs.length){e.innerHTML='<button class="btn pri wide" disabled>画像をつくっています…</button>';return}
    const sh=canS(),t=touch_(),many=PS.blobs.length>1,two=`<div class="two"><button class="btn sm" data-a="pssave">${ic('down')}画像を保存</button><button class="btn sm" data-a="pscopy">${ic('copy')}文をコピー</button></div>`;
    // スマホ・iPad：共有の一覧から送る。アプリによっては画像と文のどちらかしか受け取らないので、画像だけでも送れるようにしておく
    if(t&&sh)e.innerHTML=`<button class="btn pri wide" data-a="psshare">${ic('share')}ポストする（Xをえらぶ）</button><button class="btn wide" data-a="psshare:img">${ic('img')}画像だけ送る（文は貼りつけ）</button>${two}<p class="sub">画像が入らないときは「画像だけ送る」をためしてください。文はコピーしてあるので、投稿画面で長押しすると貼りつけられます。</p>`;
    else if(t)e.innerHTML=`<button class="btn pri wide" data-a="pssave">${ic('down')}1. 画像を保存する</button><button class="btn pri wide" data-a="psx">${ic('share')}2. 文を入れてXをひらく</button><p class="sub">この画面からは画像を直接送れないので、保存した画像をXの投稿画面でえらんでください。</p>`;
    else e.innerHTML=`<button class="btn pri wide" data-a="psx">${ic('copy')}${many?'文を入れてXをひらく':'画像をコピーしてXをひらく'}</button>${sh?`<button class="btn wide" data-a="psshare">${ic('share')}ほかのアプリに送る</button>`:''}${two}<p class="sub">Xの投稿画面が、文の入った状態でひらきます。${many?'画像は「画像を保存」から付けてください。':'画像はコピーしてあるので、そのまま貼りつけてください。'}</p>`};
  // o: title 見出し / back もどる先 / name ファイル名 / text() 文 / make() 画像の配列 / opts() 選ぶところ
  window.postSheet=o=>{PS={...o,blobs:[]};open(tp(o.title||'ポストの準備',o.back)+`<div id="pso" class="fm">${o.opts?.()||''}</div><div id="psi" class="psi" aria-live="polite"><p class="sub">画像をつくっています…</p></div><label class="field">ポストの文<textarea id="pst" maxlength="1000">${esc(o.text())}</textarea><small id="psn" class="psn"></small></label><div class="psb fm" id="psb"></div>
    <details ${S.ptag?'':'open'}><summary>いつも付けるタグ</summary><label class="field">自分のタグ（なくてもOK）<input id="psg" maxlength="60" value="${esc(S.ptag)}" placeholder="例：#あなたの配信タグ"></label></details>`);psCount();psBtns();psMake()};
  async function psMake(){const run=++psRun,me=PS;me.blobs=[];psBtns();try{const C=await me.make();const B=[];for(const c of C.slice(0,4))B.push(c instanceof Blob?c:await new Promise((r,n)=>c.toBlob(b=>b?r(b):n(new Error('画像にできませんでした')))));if(run!==psRun||PS!==me||!$('#psi'))return;me.blobs=B;for(const u of me.us||[])URL.revokeObjectURL(u);me.us=B.map(b=>URL.createObjectURL(b));$('#psi').innerHTML=me.us.map((u,i)=>`<img src="${u}" alt="ポストする画像${B.length>1?i+1:''}">`).join('');$('#psi').dataset.n=B.length;psBtns()}catch(e){if(run===psRun)oops(e,'画像にできませんでした')}}
  window.psAgain=(text=true)=>{if(!PS||!$('#pso'))return;$('#pso').innerHTML=PS.opts?.()||'';if(text)$('#pst').value=PS.text();psCount();psMake()};
  // window.open は、アプリの画面をひらく open と同じ名前なので使わない
  const xUrl=t=>'https://x.com/intent/post?text='+encodeURIComponent(t);window.goX=t=>{const a=document.createElement('a');a.href=xUrl(t);a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()};
  Object.assign(A,{
    async psshare(only){const t=$('#pst').value;try{navigator.clipboard?.writeText(t).catch(()=>{})}catch{}try{await navigator.share(only?{files:psFiles()}:{files:psFiles(),text:t})}catch(e){if(e?.name!=='AbortError'){PS.no=true;psBtns();toast('この画面からは送れないみたい','画像を保存してから、Xをひらいてね','tilt')}}},
    async psx(){const t=$('#pst').value;let ok=false;if(PS.blobs.length===1&&!touch_())try{ok=await Promise.race([navigator.clipboard.write([new ClipboardItem({'image/png':PS.blobs[0]})]).then(()=>true),new Promise(r=>setTimeout(r,900,false))])}catch(e){console.warn(e)}
      goX(t);$('#psxl')?.remove();$('#psb')?.insertAdjacentHTML('beforeend',`<p class="sub" id="psxl">Xがひらかないときは、<a href="${esc(xUrl(t))}" target="_blank" rel="noopener">ここを押してください</a>。</p>`);
      toast(ok?'画像をコピーしたよ':'Xをひらくよ',ok?'投稿画面に貼りつけてね':'保存した画像を、投稿画面でえらんでね','nod')},
    async pssave(){for(const f of psFiles())if(!await saveBlob(f,f.name))break},pscopy(){copyText($('#pst').value,'文をコピーしたよ')}
  });
  document.addEventListener('input',e=>{if(e.target.id==='pst')psCount();if(e.target.id==='psg'){const o=S.ptag;S.ptag=e.target.value.trim().slice(0,60);save();clearTimeout(psT);psT=setTimeout(()=>{const t=$('#pst');if(!t)return;t.value=o&&t.value.endsWith(o)?(t.value.slice(0,-o.length)+S.ptag).trimEnd():S.ptag?t.value.trimEnd()+'\n\n'+S.ptag:t.value;psCount()},700)}});
  // ---- 配信用ガチャの結果
  const cssv=k=>getComputedStyle(document.documentElement).getPropertyValue('--'+k).trim(),rr=(x,X,Y,w,h,r)=>{x.beginPath();x.roundRect(X,Y,w,h,r)};
  const fitT=(x,t,max,size,w=800)=>{let s=size;x.font=`${w} ${s}px "M PLUS Rounded 1c",sans-serif`;const m=x.measureText(t).width;if(m>max){s=Math.max(size*.62,s*max/m);x.font=`${w} ${s}px "M PLUS Rounded 1c",sans-serif`;if(x.measureText(t).width>max){while(t.length>1&&x.measureText(t+'…').width>max)t=t.slice(0,-1);t+='…'}}return t};
  async function resPics(title,B,pic){const ac=cssv('ac')||'#FFC451',bt=lumi(ac)>.6?'#3a2433':'#ffffff',W=1200,pad=48,ink='#33262f',bg=mixc(ac,'#ffffff',.84),HH=150,MAX=1600,one=B.length===1,rh=pic?172:84;
    await document.fonts.load('800 40px "M PLUS Rounded 1c"',title+B.map(b=>b.who+b.L.map(l=>l.name).join('')).join('')+'×回さんガチャ結果SRLUNつづき').catch(()=>{});const im=new Map();if(pic)for(const b of B)for(const l of b.L)if(l.img&&!im.has(l.img))im.set(l.img,await pnBmp(l.img));
    // 行をページに流しこむ。1人の結果が長いときは、次の画像につづく
    const pages=[[]];let used=0;const room=MAX-HH-pad*1.5;for(const b of B){const col=b.L.length>(pic?3:5)?2:1,rows=[];for(let i=0;i<b.L.length;i+=col)rows.push(b.L.slice(i,i+col));if(!rows.length)rows.push([]);let at=0;while(at<rows.length){const hd=b.who||!one?84:20;let fit=Math.floor((room-used-hd-44)/rh);if(fit<Math.min(2,rows.length-at)&&used){pages.push([]);used=0;continue}fit=Math.max(1,fit);const r=rows.slice(at,at+fit),h=hd+r.length*rh+24;pages.at(-1).push({b,col,r,h,hd,cont:at>0});used+=h+20;at+=r.length}}
    const P4=pages.slice(0,4),rest=pages.length>4;return P4.map((pg,pi)=>{const body=pg.reduce((s,q)=>s+q.h+20,-20),H=Math.round(Math.min(MAX,Math.max(675,HH+pad*1.5+body+(rest&&pi===3?50:0)))),c=cv_(W,H),x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,W,H);
      x.fillStyle=mixc(ac,'#ffffff',.72);for(let i=0;i<90;i++){const X=(i*197)%W,Y=HH+((i*331)%(H-HH));x.beginPath();x.arc(X,Y,4+(i%4)*3,0,7);x.fill()}
      x.fillStyle=ac;x.fillRect(0,0,W,HH);x.fillStyle=bt;x.textBaseline='middle';x.textAlign='left';const ps=pages.length>1?`${pi+1}/${P4.length}`:'';x.fillText(fitT(x,title,W-pad*2-(ps?110:0),54),pad,58);x.font='800 30px "M PLUS Rounded 1c",sans-serif';x.fillText('ガチャの結果',pad,112);if(ps){x.textAlign='right';x.fillText(ps,W-pad,58)}
      let y=HH+pad*.75+Math.max(0,(H-HH-pad*1.5-body)/2);for(const q of pg){x.fillStyle='#ffffff';rr(x,pad,y,W-pad*2,q.h,28);x.fill();x.strokeStyle=mixc(ac,'#ffffff',.35);x.lineWidth=4;x.stroke();x.textAlign='left';
        if(q.hd>50){x.fillStyle=ink;const n=`${q.b.n}回${q.cont?'・つづき':''}`;x.font='800 30px "M PLUS Rounded 1c",sans-serif';const nw=x.measureText(n).width;x.textAlign='right';x.fillStyle='#75656f';x.fillText(n,W-pad-32,y+48);x.textAlign='left';x.fillStyle=ink;x.fillText(fitT(x,q.b.who,W-pad*2-90-nw,42),pad+32,y+48)}
        const cw=(W-pad*2-48)/q.col;q.r.forEach((row,ri)=>row.forEach((l,ci)=>{const X=pad+24+ci*cw,Y=y+q.hd+ri*rh+(q.hd<50?0:4),my=Y+rh/2;let tx=X+8,end=X+cw-16;if(pic){const s=rh-20,b=im.get(l.img);x.save();rr(x,X+4,Y+10,s,s,20);x.fillStyle=mixc(ac,'#ffffff',.88);x.fill();if(!b&&!l.miss){const g=s*.5/24;x.save();x.translate(X+4+s*.25,Y+10+s*.25);x.scale(g,g);x.strokeStyle=mixc(ac,'#ffffff',.25);x.lineWidth=2;x.lineJoin=x.lineCap='round';x.stroke(new Path2D('M4 11h16v10H4ZM2.500 7h19v4h-19ZM12 7v14M12 7C8 7 6.500 5.500 7 3.800 8 2 11 3 12 7ZM12 7c4 0 5.500-1.500 5-3.200C16 2 13 3 12 7Z'));x.restore()}else if(b){x.clip();const k=Math.min(s/b.width,s/b.height);x.imageSmoothingQuality='high';x.drawImage(b,X+4+(s-b.width*k)/2,Y+10+(s-b.height*k)/2,b.width*k,b.height*k)}x.restore();tx=X+s+22}
          let kw=0;if(l.n>1){x.font=`800 ${pic?50:42}px "M PLUS Rounded 1c",sans-serif`;kw=x.measureText('×'+l.n).width+18;x.textAlign='right';x.fillStyle=lumi(ac)>.6?mixc(ac,'#3a1c00',.55):ac;x.fillText('×'+l.n,end,my);x.textAlign='left'}
          const chip=(cx,cy)=>{const w=l.rar.length>2?86:l.rar.length>1?70:52;x.fillStyle=RCOL[l.rar]||'#6f757e';rr(x,cx,cy-22,w,44,14);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='800 28px "M PLUS Rounded 1c",sans-serif';x.fillText(l.rar,cx+w/2,cy+1);x.textAlign='left';return w};
          x.fillStyle=l.miss?'#75656f':ink;if(pic){if(l.rar)chip(tx,my-32);x.fillStyle=l.miss?'#75656f':ink;x.fillText(fitT(x,l.name,end-kw-tx,38),tx,l.rar?my+26:my)}else{const w=l.rar?chip(tx,my)+16:0;x.fillStyle=l.miss?'#75656f':ink;x.fillText(fitT(x,l.name,end-kw-tx-w,40),tx+w,my)}}));y+=q.h+20}
      if(rest&&pi===3){x.textAlign='center';x.fillStyle=ink;x.font='800 30px "M PLUS Rounded 1c",sans-serif';x.fillText('ほかにも、たくさん回してくれました！',W/2,H-34)}return c})}
  const RO={ids:[],lot:'',view:'list',who:true,miss:true};
  const rdraws=()=>S.draws.filter(d=>RO.ids.includes(d.id)),rB=()=>resRows(rdraws(),pz,RO),rImgs=()=>[...new Set(rB().flatMap(b=>b.L.map(l=>l.img)).filter(Boolean))];
  window.lotPost=(ids,lot)=>{Object.assign(RO,{ids:[].concat(ids),lot});const l=S.lots.find(x=>x.id===lot),has=rImgs().length;if(!has)RO.view='list';else if(!lotPost.v)RO.view='pic';
    postSheet({title:'結果をポスト',back:'lot:'+lot,name:`${l.name}_結果`,text:()=>resText(l.name,rB(),S.ptag),
      make:async()=>RO.view==='one'?await Promise.all(rImgs().slice(0,4).map(async f=>{const b=await pnBmp(f),k=Math.min(1,1600/Math.max(b.width,b.height)),c=cv_(b.width*k,b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c})):resPics(l.name,rB(),RO.view==='pic'),
      opts:()=>`${has?chips('rov',[['pic','絵つきの一覧'],['list','文字だけの一覧'],['one','景品の絵だけ']],RO.view):''}<div class="row chk2"><label class="chk"><input type="checkbox" data-ro="who" ${RO.who?'checked':''}>お名前を出す</label>${rdraws().some(d=>d.res.some(r=>!r))?`<label class="chk"><input type="checkbox" data-ro="miss" ${RO.miss?'checked':''}>ハズレも出す</label>`:''}</div>${RO.view==='one'&&has>4?'<p class="sub">Xに付けられるのは4枚までなので、レアリティの高い順に4つ入れています。</p>':''}${has?'':'<p class="sub">景品に「見本の絵」を入れておくと、絵つきの一覧もつくれます。</p>'}`})};
  Object.assign(A,{rov(v){RO.view=v;lotPost.v=1;psAgain(false)},lotpost(id,l){lotPost(id,l)},
    lotmany(l){const L=S.draws.filter(d=>d.lot===l).reverse().slice(0,60),t=dayKey();open(tp('まとめてポスト','lot:'+l)+guide('いっしょにのせる結果をえらんでね','nod')+FORM('t-lotm',`${L.map(d=>`<label class="chk"><input type="checkbox" name="d" value="${d.id}" ${dayKey(new Date(d.at))===t?'checked':''}><span><b>${esc(d.who)} さん</b><small class="sub" style="display:block">${fmt(localDT(new Date(d.at)))}・${d.res.length}回</small></span></label>`).join('')}<button class="btn pri wide" style="position:sticky;bottom:0">画像をつくる</button>`,l))}});
  document.addEventListener('change',e=>{const k=e.target.dataset.ro;if(k){RO[k]=e.target.checked;psAgain()}});
  document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.f!=='t-lotm')return;const ids=[...f.querySelectorAll('[name=d]:checked')].map(c=>c.value);if(!ids.length)return toast('のせる結果をえらんでね','','tilt');lotPost(ids,f.dataset.id)});
  // ---- パネル開けの進みぐあい
  A.pnpost=()=>{const p=pnNow();postSheet({title:'進みぐあいをポスト',back:'pnplay:'+p.id,name:`${p.name}_${pnGot(p)}枚`,text:()=>{const T=S.ptag?'\n\n'+S.ptag:'',a=pnPost(p);return pwLen(a+T)<=280?a+T:a.split('\n\n▼')[0]+'\nのこりの条件は、画像をみてね'+T},make:async()=>{const r=pnRatio(p),c=r>=1?cv_(1600,1600/r):cv_(1600*r,1600);pnDraw(c,p,await pnLoad(p));return[c]}})};
  // ---- 景品の見本の絵（お渡しするファイルとは別。ポストの画像にのる）
  window.pzPic=()=>`<div class="pzi">${pImg.u?`<img alt="見本の絵" src="${pImg.u}">`:pImg.id?FI(pImg.id):''}<label class="btn sm">${ic('img')}${pImg.u||pImg.id?'見本の絵を変える':'見本の絵を入れる'}<input class="vh" type="file" accept="${IMG}" data-pzi="1"></label>${pImg.u||pImg.id?`<button type="button" class="btn sm" data-a="pzix">はずす</button>`:''}</div><p class="sub">ガチャの結果をポストするときの画像にのります。お渡しするファイルとは別なので、見せてもいい絵を入れてください。</p>`;
  A.pzix=()=>{pImg={id:''};$('#pzi').innerHTML=pzPic()};
  document.addEventListener('change',async e=>{if(!e.target.dataset?.pzi)return;const f=e.target.files[0];e.target.value='';if(!f)return;try{const s=await pnShrink(f,900);if(pImg.u)URL.revokeObjectURL(pImg.u);pImg={id:'',blob:s.blob,u:URL.createObjectURL(s.blob)};if($('#pzi'))$('#pzi').innerHTML=pzPic()}catch(x){oops(x)}});
}
if(typeof module!=='undefined')Object.assign(module.exports,{pwLen,resRows,resText});
