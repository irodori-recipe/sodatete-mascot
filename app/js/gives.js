// 返礼品：同じ人の分をまとめてお渡しする
// 同じ人かどうかは、空白・全角半角・大文字小文字・うしろの「さん」だけを無視して見くらべる（「ちゃん」などは別の人かもしれないので残す）
const gvKey=s=>{const k=String(s||'').normalize('NFKC').replace(/\s+/g,'').toLowerCase();return k.replace(/さん$/,'')||k};
// お渡しメッセージ。1件ならそのまま、2件からは箇条書きにする
const gvText=(who,names,link)=>`${who}さん、いつも応援ありがとうございます！\n${names.length>1?'お礼をまとめてお届けします。\n'+names.map(n=>'・'+n).join('\n'):`「${names[0]}」をお届けします。`}${link?`\n${link}\n受け取り期限がある場合があるので、お早めに保存をお願いします。`:''}`;
if(typeof A!=='undefined')(()=>{
  let W={k:'',off:new Set,link:null,msg:null};
  const all=()=>S.gives.filter(g=>!g.done&&gvKey(g.who)===W.k),sel=()=>all().filter(g=>!W.off.has(g.id));
  const who=L=>L[0]?.who||'',msg=()=>gvText(who(all()),sel().map(gname),safeURL(link())),link=()=>W.link??(all().find(g=>g.link)?.link||'');
  // 一覧：同じまとまりの中で、同じ人のまだの分が2件以上あれば1枚にする
  window.gvRows=(L,row)=>{const seen=new Set;return L.map(g=>{const k=gvKey(g.who),m=g.done?[]:L.filter(x=>!x.done&&gvKey(x.who)===k);if(m.length<2)return row(g);if(seen.has(k))return'';seen.add(k);
    return`<div class="note gvm"><div><strong>${esc(g.who)} さん</strong><small>${m.slice(0,4).map(x=>esc(gname(x))).join('・')}${m.length>4?` ほか${m.length-4}件`:''}</small><span class="tag wait">まだ ${m.length}件</span></div><button class="btn sm pri" data-a="gvall:${g.id}">まとめて<br>お渡し</button></div>`}).join('')};
  window.gvSame=g=>g.done?0:S.gives.filter(x=>!x.done&&gvKey(x.who)===gvKey(g.who)).length;
  const files=L=>[...new Map([...new Set(L.map(g=>g.prize))].map(pz).filter(p=>p?.files.length).flatMap(p=>p.files).map(f=>[f.id,f])).values()];
  function sheet(keep){const L=all();if(!L.length)return A.gifts('give');const P=sel(),F_=files(P),size=F_.reduce((a,f)=>a+f.size,0),no=P.filter(g=>!pz(g.prize)?.files.length),big=size>200*MB;
    open(tp(esc(who(L))+' さん','gifts:give')+`<div class="card"><h2>1. お渡しするもの</h2>${L.map(g=>`<label class="chk gvl"><input type="checkbox" data-gvc="${g.id}" ${W.off.has(g.id)?'':'checked'}><span>${esc(gname(g))}<small>${[pz(g.prize)?.files.length?'':'ファイルなし',g.memo].filter(Boolean).map(esc).join('・')}</small></span><button type="button" class="btn sm" data-a="gvopen:${g.id}" aria-label="${esc(gname(g))}の記録を見る">見る</button></label>`).join('')}</div>
      <div class="card"><h2>2. ファイルをまとめる</h2>${F_.length?`<button class="btn pri wide" data-a="gvwzip" ${big?'disabled':''}>${ic('save')}ZIPにまとめる（${F_.length}個・${kb(size)}）</button>${big?'<p class="sub">1回にまとめられるのは200MBまでです。上のチェックを外して、分けてください。</p>':no.length?`<p class="sub">「${no.map(g=>esc(gname(g))).join('」「')}」は、景品にファイルが入っていないので、ZIPには入りません。</p>`:''}`:'<p class="sub">景品にファイルを入れておくと、ここで1つのZIPにまとめられます。</p>'}</div>
      <div class="card"><h2>3. お渡しリンク</h2>${window.drvBox?.(F_.length,big)||''}<div class="two">${LK('https://gigafile.nu/','ギガファイル便')}${LK('https://drive.google.com/drive/my-drive','ドライブ')}</div><p class="sub">まとめたZIPをアップロードして、できたリンクを貼りつけてください。</p>${F('リンク（なくてもOK）','gvlink',link(),'type="url" maxlength="500" placeholder="https://" data-gvw="link"')}</div>
      <div class="card"><h2>4. メッセージを送る</h2><label class="field">送る文<textarea data-gvw="msg" style="min-height:170px" maxlength="1000">${esc(W.msg??msg())}</textarea></label><button class="btn wide" data-a="gvwcopy">${ic('copy')}メッセージをコピー</button></div>
      <button class="btn pri wide" data-a="gvwdone" ${P.length?'':'disabled'}>${P.length>1?P.length+'件まとめて、':''}お渡しできた！</button>`,{keep})}
  const keepLink=()=>{const u=safeURL(link());for(const g of sel())if(u||g.link){g.link=u;g.linked=!!u}save()};
  Object.assign(A,{
    gvall(id){const g=byId('gives',id),k=gvKey(g.who);if(W.k!==k)W={k,off:new Set,link:null,msg:null};sheet()},
    async gvwzip(_,e,el){el.disabled=true;try{const Z=await A.gvwblob();if(Z&&await saveBlob(Z.blob,Z.name))toast('ZIPができたよ','送るまえに中身を確認してね','nod')}catch(x){oops(x,'ZIPにできませんでした')}finally{el.disabled=false}},
    async gvwblob(){const L=files(sel()),out=[],name=`${who(all())}さん_お礼まとめ.zip`;if(!L.length)return null;for(const f of L){const b=await getFile(f.id);if(!b)throw new PackError(`「${f.name}」が見つかりません。景品に入れ直してください`);out.push({name:f.name,data:new Uint8Array(await b.arrayBuffer())})}return{blob:makeZip(out),name}},
    // できたリンクを入れる。つくっているあいだに別の人の画面へ移っていたら、その人には入れず、もとの記録にだけ残す
    gvwset(u,ids){const now=sel().map(g=>g.id).join();if(ids!==undefined&&(ids!==now||!$('[data-gvw=link]'))){const L=S.gives.filter(g=>ids.split(',').includes(g.id));for(const g of L){g.link=u;g.linked=true}save();if(ids===now){W.link=u;W.msg=null}if(L.length)toast(`${L[0].who}さんのリンクができたよ`,'「返礼品」のお渡しに入れておいたよ','nod');return false}W.link=u;W.msg=null;keepLink();sheet(1);return true},
    gvwsel:()=>sel().map(g=>g.id),gvwmsg:()=>W.msg,
    gvback(ids,msg){const g=S.gives.find(x=>!x.done&&Array.isArray(ids)&&ids.includes(x.id));if(!g)return false;W={k:gvKey(g.who),off:new Set,link:null,msg:typeof msg==='string'?msg.slice(0,1000):null};W.off=new Set(all().filter(x=>!ids.includes(x.id)).map(x=>x.id));sheet();return true},
    gvwcopy(){if(link()&&!safeURL(link()))return toast('リンクを確かめてね','https:// から始まるものを貼ってね','tilt');keepLink();copyText($('[data-gvw=msg]').value,'メッセージをコピーしたよ')},
    gvwdone(){const P=sel(),n=who(P);if(!P.length)return;if(link()&&!safeURL(link()))return toast('リンクを確かめてね','https:// から始まるものを貼ってね','tilt');keepLink();let r=gain({});const G=new Set;for(const g of P){g.done=true;r=merge(r,gain({key:'give:'+g.id,xp:5}));if(g.group)G.add(g.group)}
      for(const i of G)if(S.gives.filter(x=>x.group===i).every(x=>x.done))r=merge(r,gain({key:'grp:'+i,xp:15}));W={k:'',off:new Set,link:null,msg:null};save();render(1);A.gifts('give');reward(r,`${n}さん、よろこんでくれるね！`)}});
  document.addEventListener('change',e=>{const i=e.target.dataset?.gvc;if(!i)return;e.target.checked?W.off.delete(i):W.off.add(i);W.msg=null;sheet(1)});
  // 文を自分で直したあとは、リンクを変えても上書きしない
  document.addEventListener('input',e=>{const k=e.target.dataset?.gvw;if(!k)return;W[k]=e.target.value;if(k==='link'&&W.msg===null)$('[data-gvw=msg]').value=msg()});
})();
if(typeof module!=='undefined')Object.assign(module.exports,{gvKey,gvText});
