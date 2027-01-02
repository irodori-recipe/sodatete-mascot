// 「BOOTHで買ったもの」：素材・家具・服・相棒のZIPを、1か所で読みこむ画面と、いままでに受け取ったもの。中身を見分けて登録するのは studio.js の読みこみ（data-s="zip"）
if(typeof A!=='undefined')(()=>{
  // 2Dの模様がえと、3Dのお部屋の「家具の一覧」に出す入口の言葉
  window.ZIP_ADD='買った家具を読みこむ';
  const big=()=>!!window.room3Full,inn=p=>[p.room&&`お部屋のセット（家具${p.room.furn.length}点）`,p.items.length&&`服と小物 ${p.items.length}点`].filter(Boolean).join('・');
  const row=(i,t,d,a,n)=>`<div class="note">${ic(i)}<div><strong>${esc(t)}</strong><small>${esc(d)}</small></div>${a?`<button class="btn sm" data-a="${a}" aria-label="${esc(t)}：${n}">${n}</button>`:''}</div>`;
  async function rows(){const g=await savedGifts().catch(()=>[]);let pk=[];try{await loadStudio();pk=packs}catch(e){console.warn(e)}
    const M=S.mine.filter(m=>m.gift);
    return[...g.filter(p=>p.room&&roomOn()&&RMZ[p.room.key]).map(p=>row('sofa',p.room.name,inn(p),'rmzgo:'+p.room.key,'置く')),
      // 大きくひらいた3Dのお部屋からは、ほかの画面へ行かない（名前だけを出す）
      ...g.filter(p=>!p.room&&p.items.length).map(p=>row('shirt',p.name,inn(p),big()?'':'zpgo:dress','着る')),
      ...M.map(m=>row('pal',m.name,S.comp===m.id?'いまの相棒':'相棒',big()||S.comp===m.id?'':'zpmate:'+m.id,'よぶ')),
      ...pk.map(p=>row('box',p.title,`素材 ${[...assets.values()].filter(a=>a.pack===p.id).length}枚`,big()?'':'zpgo:lib','見る'))]}
  async function zips(){open(top_('BOOTHで買ったもの')+`<div class="card"><p>彩レシピの素材・家具・服・相棒は、ぜんぶここで読みこめます。</p><p class="sub">BOOTHでダウンロードしたZIPを、ひらかずにそのままえらんでください。中身は、アプリが見分けます。</p>${file('zip',ic('box')+'ZIPをえらぶ','btn pri wide')}</div><h2>いままでに受け取ったもの</h2><div id="zpl"><p class="sub">しらべています…</p></div>`);
    const L=await rows(),b=$('#zpl');if(b)b.innerHTML=L.join('')||'<p class="sub">まだありません。読みこむと、ここにならびます。</p>'}
  // ツールの画面のいちばん上に出す入口
  window.zipCard=()=>!nxOn()?'':`<button class="note" data-a="zips">${ic('box')}<div><strong>BOOTHで買ったもの</strong><small>素材・家具・服・相棒のZIPを読みこむ</small></div>${ic('next')}</button>`;
  Object.assign(A,{zips,zpgo(k){close();if(k==='lib')A.studio().then(()=>A.slib());else A.go(k)},zpmate(id){close();A.swap(id)}})})();
