// ホーム画面への追加、アプリの更新、ニュースの取り直し
(()=>{
  let ask=null,reg=null;const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(navigator.standalone===true&&Math.min(screen.width,screen.height)>=700)document.documentElement.classList.add('ipad');
  // 更新は、本人がボタンを押したときだけ。配信中に勝手に切りかわらないようにする
  if('serviceWorker'in navigator)addEventListener('load',async()=>{try{
    reg=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
    const ready=()=>{if(reg.waiting&&navigator.serviceWorker.controller)bar()};ready();
    reg.addEventListener('updatefound',()=>{const w=reg.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')ready()})});
    navigator.serviceWorker.addEventListener('controllerchange',()=>{if(pressed){pressed=false;location.reload()}});
  }catch(e){console.warn(e)}});
  let pressed=false;
  function bar(){if($('#upd'))return;const b=document.createElement('button');b.id='upd';b.dataset.a='appupdate';b.textContent='新しくなったよ！タップで更新';$('#nav').before(b)}
  A.appupdate=()=>{if(live||BG.on)return toast('いまは使っている途中みたい','配信モードとBGMを終えてから押してね','tilt');pressed=true;save();if(reg?.waiting)reg.waiting.postMessage('update');else location.reload()};
  // ホーム画面に追加
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',()=>{ask=null;toast('ホーム画面に来たよ！','これからは、ここからすぐ会えるね')});
  const inApp=/\b(Line|FBAN|FBAV|Instagram|Twitter)\b/i.test(navigator.userAgent);
  A.install=async()=>{if(ask){ask.prompt();const r=await ask.userChoice.catch(()=>null);if(r?.outcome==='accepted')ask=null;return}
    open(top_('ホーム画面に追加')+guide('いつでもすぐ会えるようにしよう！','jump')+(inApp?'<div class="card"><p>いまは、ほかのアプリの中でひらいています。右上などのメニューから「ブラウザで開く」を選んで、SafariかChromeでひらき直してください。記録も、ひらいたブラウザごとに分かれます。</p></div>':isApple?'<div class="card"><h2>iPhone・iPad</h2><p>1. 画面の「共有」ボタン（四角から上向き矢印）を押す<br>2. 「ホーム画面に追加」を選ぶ<br>3. 右上の「追加」を押す</p><p class="sub">ホーム画面のアプリとブラウザでは、記録が別々になることがあります。使いはじめる前に追加しておくのがおすすめです。</p></div>':'<div class="card"><h2>Android・パソコン</h2><p>ブラウザのメニュー（︙）から「ホーム画面に追加」または「アプリをインストール」を選んでください。</p></div>'))};
  A.about=()=>open(top_('このアプリについて')+`<div class="card"><h2 data-syt>そだててマスコット！</h2><p>IRIAMで活動するライバーさんのための、無料のおしごとサポートアプリです。配信者さん向けの素材ショップ「彩レシピ」が作っています。</p><p>IRIAMの公式アプリではありません。株式会社IRIAMとは関係のない、個人が作ったアプリです。</p>${LK('https://irodori-recipe.github.io/irodori-recipe-site/','彩レシピのホームページ')}</div>
    <div class="card"><h2>データの扱い</h2><p>名前、予定、ふりかえり、リスナーさんの名前、画像、音源などは、いま使っている端末のブラウザの中だけに保存されます。作った人にも、ほかの人にも送られません。</p>${window.syOn?'<p>「別の端末と情報をそろえる」をオンにしたときだけ、同じ内容が、あなた自身のGoogleドライブの、このアプリ専用の場所にも保存されます。このアプリの作者には見えません。やめるときは、設定からいつでも消せます。</p>':''}<p>ブラウザの閲覧データを消したり、端末を変えたりすると、記録は消えます。ときどき「設定」から「まるごと控え」をとってください。画像と音源も入ります。「文字だけの控え」には入りません。</p><p class="sub">文字の表示にGoogle Fontsを、公開にGitHub Pagesを使っています。ページをひらくと、IPアドレスなどがそれぞれの会社に伝わります。アクセス解析と広告は入れていません。</p>${LK('privacy/','プライバシーポリシー・使うときのきまり')}</div>
    <div class="card"><h2>使うときのお願い</h2><p>配信や、配信でのお渡しに自由に使えます。アプリの絵やプログラムを取り出して、配ったり売ったりすることはできません。</p><p>登録した画像・音源・曲は、それぞれの利用規約を守って使ってください。イベントやニュースの内容は変わることがあるので、公式の案内も確認してください。</p></div>`);
  const st=settings;settings=function(k){st(k);const s=$('.sheet');s.insertAdjacentHTML('beforeend',`<div class="card"><h2>アプリ</h2>${app?'':'<button class="btn" data-a="install">ホーム画面に追加する</button>'}<button class="btn" data-a="about">このアプリについて</button></div>`)};
  // ひらいたままのときは、2時間ごとにニュースを取り直す
  // アプリの新しい版は、画面に戻ってきたときに確かめる（10分に1回まで）
  let up=Date.now();document.addEventListener('visibilitychange',()=>{if(document.hidden||Date.now()-up<6e5)return;up=Date.now();reg?.update().catch(()=>{})});
  let at=Date.now();document.addEventListener('visibilitychange',()=>{if(document.hidden||Date.now()-at<72e5||$('.ov'))return;at=Date.now();const s=document.createElement('script');s.src='data/news.js?'+at;s.onload=s.onerror=()=>s.remove();document.body.append(s)});
  // ホーム画面のアイコン長押しから、そのまま道具をひらく
  const h=location.hash.slice(1);if(['live','streams','se'].includes(h)&&S.ready){history.replaceState(null,'',location.pathname);setTimeout(()=>{if(!$('.ov'))A[h]()},600)}
})();
