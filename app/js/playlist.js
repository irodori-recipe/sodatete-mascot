// プレイリストとシャッフル。どの曲が流れるかは tools.js の bgTurn で決める
P.shuf='<path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c1.800 0 3-1.300 4-3M13.500 10C14.500 8.300 15.600 7 17 7h3M17.500 4.500 20 7l-2.500 2.500M17.500 14.500 20 17l-2.500 2.500"/>';
let PL=null;
const plName=()=>{const e=$('#plname');if(e&&PL)PL.name=e.value};
const plShow=()=>{const l=$('#lbp');if(l)l.innerHTML=lbPick();else if($('.sheet [data-a="bgadd"]'))bgmSheet(1)};
const plImg=x=>x.img?FI(x.img):`<span class="lbn">${ic('note')}</span>`;
function plEdit(keep){const L=S.bgm.filter(x=>x.file),on=PL.ids.map(i=>L.find(x=>x.id===i)).filter(Boolean),off=L.filter(x=>!PL.ids.includes(x.id));
  open(tp(PL.id?'リストをなおす':'リストをつくる','bgm')+`<label class="field">リストの名前<input id="plname" value="${esc(PL.name)}" maxlength="20" placeholder="例：作業枠用"></label>
  <h2>流す曲（${on.length}曲）</h2><div class="ple">${on.map((x,i)=>`<div class="plr">${plImg(x)}<b>${esc(x.title)}</b><button class="rnd" data-a="plmv:${x.id}:-1" aria-label="${esc(x.title)}を上へ" ${i?'':'disabled'}>${ic('up')}</button><button class="rnd" data-a="plmv:${x.id}:1" aria-label="${esc(x.title)}を下へ" ${i<on.length-1?'':'disabled'}>${ic('down')}</button><button class="rnd" data-a="plin:${x.id}" aria-label="${esc(x.title)}をはずす">${ic('x')}</button></div>`).join('')||'<p class="sub">下の曲を押すと、ここに入ります。上から順番に流れます。</p>'}</div>
  <button class="btn pri wide" data-a="plsave">${PL.id?'この内容で保存する':'このリストをつくる'}</button>
  ${off.length?`<h2>押して入れる</h2><div class="ple">${off.map(x=>`<button class="lbt" data-a="plin:${x.id}">${plImg(x)}<b>${esc(x.title)}</b>${ic('plus')}</button>`).join('')}</div>`:''}
  ${PL.id?`<button class="btn wide bad" data-a="ask:pl:${PL.id}">このリストを消す</button>`:''}<p class="sub">リストからはずしたり、リストを消したりしても、曲そのものは消えません。YouTubeなどのリンクだけの曲は、アプリの中で流せないため入れられません。</p>`,{keep});jacketFill()}
Object.assign(A,{
  ytj(){S.ytj=!S.ytj;save();bgmSheet(1)},
  shuf(){S.shuf=!S.shuf;if(S.shuf&&S.rep==='one'){S.rep='all';BG.a.loop=false}BQ.sig='';save();plShow()},
  // 流れている曲は止めずに、つぎの曲からえらんだリストにする
  plsel(id=''){S.plon=S.pls.some(p=>p.id===id)?id:'';if(!BG.on&&BG.id&&!bgList().some(x=>x.id===BG.id))bgStop();save();plShow()},
  plplay(){const n=BG.id;BG.id='';BQ.sig='';const id=bgTurn(1);BG.id=n;if(!id)return bgPlay();if(id===n)BG.a.pause(),BG.a.removeAttribute('src');bgPlay(id)},
  pledit(id){const p=S.pls.find(x=>x.id===id);PL=p?{id:p.id,name:p.name,ids:[...p.ids]}:{id:'',name:'',ids:[]};plEdit()},
  plin(id){plName();PL.ids=PL.ids.includes(id)?PL.ids.filter(x=>x!==id):[...PL.ids,id];plEdit(1)},
  plmv(id,d){plName();const i=PL.ids.indexOf(id),j=i+ +d;if(i<0||j<0||j>=PL.ids.length)return;[PL.ids[i],PL.ids[j]]=[PL.ids[j],PL.ids[i]];plEdit(1)},
  plsave(){plName();const name=PL.name.trim();if(!name){toast('リストの名前を入れてね','「作業枠用」みたいに','tilt');return $('#plname').focus()}if(!PL.ids.length)return toast('曲を1つ入れてね','下の一覧から、押すだけで入るよ','tilt');
    const p=S.pls.find(x=>x.id===PL.id),nw=!p;if(p)Object.assign(p,{name,ids:[...PL.ids]});else{PL.id=uid();S.pls.push({id:PL.id,name,ids:[...PL.ids]})}S.plon=PL.id;if(!BG.on&&BG.id&&!PL.ids.includes(BG.id))bgStop();save();bgmSheet();toast(nw?'リストができたよ！':'なおしたよ','「このリストを流す」で流せるよ',nw?'jump':'nod')},
  plout(id){const p=plOf();if(!p)return;p.ids=p.ids.filter(x=>x!==id);save();$('#rows').innerHTML=bgRows();toast('リストからはずしたよ','曲は消えていないよ','nod')}
});
