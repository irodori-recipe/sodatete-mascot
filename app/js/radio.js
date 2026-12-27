// かんたんラジオ背景：背景と立ち絵をえらぶだけ。Palmuのラジオ配信で、画面いっぱいに出る1枚（1080×1920）
let rb=null;
const rbSets=()=>rwSets().filter(([k])=>rwPart(k,'wallhd','BG'));
async function rbWork(){const hex=COLORS[rb.color][1],w=newWork('palmubg','ラジオ背景'),set=rb.bg.startsWith('set:')?rb.bg.slice(4):'',col=set?COLORS[SEASONS[set]?.[1]||'PK'][1]:hex,ch=assets.get(rb.char);
  w.bg={t:'grad',a:mixW(col,.78),b:mixW(col,.4),...(rb.bg===''&&rb.pat?{p:rb.pat}:{})};
  for(const a of set?['BG','FG'].map(r=>rwPart(set,'wallhd',r)):[assets.get(rb.bg)])if(a)w.layers.push(placed(a,w));
  let l;if(ch){l=placed(ch,w);insert(w,l)}await need(w);
  // 名前の出る上の部分をよけて、その下に立たせる
  if(l)putChar(w,l,{crop:rb.crop,pos:rb.pos,size:rb.size,cut:.5,win:{x:0,y:w.h*.2,w:w.w,h:w.h*.8}});
  if(rb.msg){await loadFor(rb.msg,5);const up=rb.at==='t';w.layers.push(Tx(rb.msg,w.w*(up?.04:.06),w.h*(up?.195:.59),w.w*(up?.74:.88),w.h*(up?.075:.1),up?76:92,{font:5,fill:'#ffffff',stroke:mixK(col,.4),sw:14,lines:2}))}
  return w}
function vRad(){view='rad';W=null;rb??={bg:'',color:'PK',pat:'',char:'',crop:'full',pos:'c',size:1,msg:'',at:'b'};const sets=rbSets();if(rb.bg.startsWith('set:')?!sets.some(s=>'set:'+s[0]===rb.bg):!assets.has(rb.bg))rb.bg='';if(!assets.has(rb.char))rb.char='';
  const L=[...assets.values()].reverse(),bgs=L.filter(a=>a.role==='BG'&&!a.v&&!a.product?.startsWith('RW')).slice(0,40),chars=L.filter(a=>a.role==='CHAR'),y=$('#wzs')?.scrollTop||0,hx=$('#rbb')?.scrollLeft||0,ch=(a,L,v)=>`<div class="chips">${L.map(([k,t])=>`<button data-a="${a}:${k}" aria-pressed="${k===v}">${t}</button>`).join('')}</div>`,one=(id,t,im)=>`<button class="as" data-a="rbbg:${id}" aria-pressed="${rb.bg===id}">${im}${t}</button>`;
  st.innerHTML=`<div class="ed">${head('かんたんラジオ背景')}<div class="cvw"><div class="gvw"><img id="rp" alt="できあがりの見本" ${rwU&&prevKey==='rad'?`src="${rwU}"`:'hidden'}><canvas id="gv" hidden></canvas></div>${guideB('palmubg')}</div><div id="wzs">
  <h2>背景</h2><div class="hs" id="rbb">${file('img',ic('plus')+'追加','as addc','data-role="BG"')}${one('','いろだけ',`<i class="rsc" style="--c:${COLORS[rb.color][1]}"></i>`)}${sets.map(([k,n])=>one('set:'+k,esc(n.replace(/ 返礼品$/,'')),`<img alt="" loading="lazy" src="${url(rwPart(k,'wallhd','BG'))}">`)).join('')}${bgs.map(a=>one(a.id,esc(a.name),`<img alt="" loading="lazy" src="${url(a)}">`)).join('')}</div>
  ${rb.bg===''?dots(new Set(Object.keys(COLORS)),rb.color,'rbcol')+ch('rbpat',[['','もようなし'],['dot','水玉'],['stripe','ストライプ'],['check','チェック']],rb.pat):''}
  <h2>立ち絵</h2><div class="hs">${file('img',ic('plus')+'追加','as addc','data-role="CHAR"')}${isMate()?'':`<button class="as" data-a="rbbuddy">${mascot()}${esc(nm())}</button>`}${chars.map(a=>`<button class="as" data-a="rbchar:${a.id}" aria-pressed="${rb.char===a.id}"><img alt="" loading="lazy" src="${url(a)}">${esc(a.name)}</button>`).join('')}</div>
  ${rb.char?ch('rbcrop',[['bust','アップ'],['full','全身']],rb.crop)+ch('rbpos',[['l','左'],['c','まんなか'],['r','右']],rb.pos)+`<label class="rg"><span>大きさ</span><input type="range" data-rb="size" min=".5" max="2" step=".01" value="${rb.size}"></label>`:''}
  <h2>文字（なくてもOK）</h2><label class="field">ひとこと<input data-rb="msg" maxlength="30" value="${esc(rb.msg)}" placeholder="例：初見さん大歓迎！"></label>${ch('rbat',[['t','上のほう'],['b','下のほう']],rb.at)}
  <p class="sub">暗くなっているところは、配信中に名前やコメントが重なる目安です。目のボタンでしまえます。画像には入りません。</p></div>
  <div class="wzb"><button class="btn" data-a="rbedit">こまかく直す</button><button class="btn pri" data-a="rbok">これで完成！</button></div></div>`;$('#wzs').scrollTop=y;$('#rbb').scrollLeft=hx;gvDraw({fmt:'palmubg',w:1080,h:1920});livePrev(rbWork,'rad')}
st.addEventListener('input',e=>{const k=e.target.dataset.rb;if(!k||!rb)return;rb[k]=k==='msg'?e.target.value.trim():+e.target.value;livePrev(rbWork,'rad',120)});
Object.assign(A,{
  srad(){guideOn=true;vRad()},rbbg(k){rb.bg=k||'';vRad()},rbcol(c){rb.color=c;vRad()},rbpat(k){rb.pat=k||'';vRad()},rbchar(id){rb.char=rb.char===id?'':id;vRad()},rbcrop(k){rb.crop=k;vRad()},rbpos(k){rb.pos=k;vRad()},rbat(k){rb.at=k;vRad()},
  async rbbuddy(){try{rb.char=(await buddy()).id;vRad()}catch(e){oops(e)}},
  async rbedit(){try{W=await rbWork()}catch(e){return oops(e)}sel='';hist=[];fut=[];pane='edit';vEditor();await store();reward(studioXP(2),'ここからは自由にいじってね')},
  async rbok(){let w;try{w=W=await rbWork()}catch(e){return oops(e)}await store();vStudio();studioXP(2);save();exportSheet(w)}
});
