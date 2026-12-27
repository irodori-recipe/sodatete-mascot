// お渡しリンクをつくる。まとめたZIPを、使う人自身のGoogleドライブに入れて、リンクを知っている人が見られるようにする。
// 使う許可は drive.file だけ。このアプリで入れたファイルのほかは、見ることも変えることもできない。「別の端末と情報をそろえる」(sync.js) の許可とは別々にもらう
// おためし中（link_test）は、「このアプリについて」のアプリ名を5回つづけて押した端末にだけ出す
if(typeof A!=='undefined')(()=>{
  if(!window.DRIVE_ID)return;
  const SCOPE='https://www.googleapis.com/auth/drive.file',API='https://www.googleapis.com/',DIR='そだマス お渡し',FT='application/vnd.google-apps.folder',K='sodatete-link';
  const on=()=>{if(!window.LINK_TEST)return true;try{return localStorage.getItem('sodatete-app-test')==='1'}catch{return false}};
  let tok='',till=0,busy=false; // 許可はその場かぎり。端末にも保存しない
  const live_=()=>!!tok&&Date.now()<till,say=t=>{const s=$('#drvs');if(s)s.textContent=t};
  const HOME=()=>location.origin+location.pathname.replace(/[^/]*$/,'');
  // Googleの画面へ行って戻ってくるので、だれへのお渡しだったかを覚えておく
  function ask(w){const v='link-'+[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');localStorage.setItem(K,JSON.stringify({v,at:Date.now(),...w}));
    const q=new URLSearchParams({client_id:window.DRIVE_ID,redirect_uri:HOME(),response_type:'token',scope:SCOPE,state:v,include_granted_scopes:'false'});try{const m=JSON.parse(localStorage.getItem('sodatete-sync')||'{}').mail;if(m)q.set('login_hint',m)}catch{}
    (window.driveGo||(u=>location.assign(u)))('https://accounts.google.com/o/oauth2/v2/auth?'+q)}
  async function call(path,o={}){const r=await fetch(API+path,{...o,cache:'no-store',headers:{Authorization:'Bearer '+tok,...(o.body?{'Content-Type':'application/json; charset=UTF-8'}:{}),...o.headers}});if(r.ok)return r;if(r.status===401)tok='';
    const e=await r.json().catch(()=>null),w=e?.error?.errors?.[0]?.reason||'';
    throw Object.assign(new PackError(r.status===401?'Googleとのつながりが切れたみたいです。もう一度押してください':w==='storageQuotaExceeded'?'Googleドライブの空きが足りないみたいです':/sharing|publish/i.test(w)?'このGoogleアカウントでは、リンクでの共有が止められているみたいです':`Googleドライブに入れられませんでした（${r.status}）`),{status:r.status})}
  async function folder(){if(S.drvf)try{const f=await(await call(`drive/v3/files/${S.drvf}?fields=id,trashed`)).json();if(!f.trashed)return f.id}catch(e){if(e.status!==404)throw e}
    const f=await(await call('drive/v3/files?fields=id',{method:'POST',body:JSON.stringify({name:DIR,mimeType:FT})})).json();S.drvf=str(f.id,80);save();return f.id}
  async function send(blob,name){const dir=await folder(),r=await call('upload/drive/v3/files?uploadType=resumable&fields=id,webViewLink',{method:'POST',headers:{'X-Upload-Content-Type':'application/zip'},body:JSON.stringify({name,parents:[dir],mimeType:'application/zip'})}),to=r.headers.get('location')||'';if(!to.startsWith(API))throw new PackError('Googleドライブに入れられませんでした');
    const f=await new Promise((ok,ng)=>{const x=new XMLHttpRequest;x.open('PUT',to);x.setRequestHeader('Content-Type','application/zip');x.upload.onprogress=e=>e.lengthComputable&&say(`ドライブに入れています… ${Math.round(e.loaded/e.total*100)}%`);x.onload=()=>{try{if(x.status>=300)throw 0;ok(JSON.parse(x.responseText))}catch{ng(new PackError(`Googleドライブに入れられませんでした（${x.status}）`))}};x.onerror=()=>ng(new PackError('送っている途中で、電波が切れたみたいです'));x.send(blob)});
    say('リンクをつくっています…');
    // リンクにできなかったら、入れたZIPを残さない
    try{await call(`drive/v3/files/${f.id}/permissions?fields=id`,{method:'POST',body:JSON.stringify({type:'anyone',role:'reader'})})}catch(e){await call('drive/v3/files/'+f.id,{method:'DELETE'}).catch(()=>{});throw e}
    return safeURL(f.webViewLink)||`https://drive.google.com/file/d/${f.id}/view`}
  async function make(){if(busy)return;busy=true;const b=$('[data-a=drvgo]');if(b)b.disabled=true;
    try{say('ZIPにまとめています…');const who=A.gvwsel().join(),Z=await A.gvwblob();if(!Z)throw new PackError('お渡しするファイルがありません。景品にファイルを入れてください');const u=await send(Z.blob,Z.name);if(A.gvwset(u,who))toast('リンクができたよ！','メッセージにも入れておいたよ','jump')}
    catch(x){oops(x,'リンクをつくれませんでした')}finally{busy=false;const b=$('[data-a=drvgo]');if(b)b.disabled=false;say(LBL)}}
  const LBL='ドライブに入れてリンクをつくる';
  window.drvOn=on;
  window.drvBox=(n,big)=>on()?`<button class="btn pri wide" data-a="drvgo" ${n&&!big&&!busy?'':'disabled'}>${ic('share')}<span id="drvs" role="status">${LBL}</span></button><p class="sub">${n?`ZIPは、あなたのGoogleドライブの「${DIR}」に入ります。はじめに、Googleの画面で許可をします。リンクを知っている人は、だれでも中身を見られます。お渡しがすんだら、ドライブでZIPを消すと、リンクも使えなくなります。`:'景品にファイルを入れておくと、ここでリンクまでつくれます。'}</p>${S.drvf?LK('https://drive.google.com/drive/folders/'+S.drvf,'ドライブの「'+DIR+'」をひらく'):''}<b>ほかの方法でアップロードする</b>`:'';
  A.drvgo=()=>{if(busy)return;if(!navigator.onLine)return toast('電波がないみたい','つながるところで、もう一度押してね','tilt');if(live_())return make();ask({ids:A.gvwsel(),msg:A.gvwmsg()})};
  // Googleの画面から戻ってきたとき。自分がお願いした分だけを受けとり、URLからはすぐに消す
  const h=new URLSearchParams(location.hash.slice(1));if(!(h.get('state')||'').startsWith('link-'))return;
  history.replaceState(null,'',location.pathname);let a=null;try{a=JSON.parse(localStorage.getItem(K)||'null');localStorage.removeItem(K)}catch{}
  let ng='';if(!a||a.v!==h.get('state')||Date.now()-a.at>36e5)ng='この画面では受けとれませんでした。いつものアプリをひらいて、もう一度押してください';
  else if(h.get('error'))ng=h.get('error')==='access_denied'?'Googleの画面で中止しました':'Googleにつながりませんでした。もう一度ためしてください';
  else if(!(h.get('scope')||'').split(' ').includes(SCOPE)||!h.get('access_token'))ng='ドライブに入れる許可がなかったので、リンクは作っていません';
  else{tok=h.get('access_token');till=Date.now()+(Math.max(120,+h.get('expires_in')||3600)-60)*1e3}
  addEventListener('load',()=>setTimeout(()=>{if(a?.v===h.get('state')&&!A.gvback(a.ids,a.msg))ng=ng||'お渡しの記録が見つかりませんでした';if(ng)toast('リンクはまだできていないよ',ng,'tilt');else make()},400));
})();
