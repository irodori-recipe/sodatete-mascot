// 一度ひらけば電波がなくても使えるように、アプリの部品を端末に置いておく
// 同じ github.io にある別のサイトの保存データには触らない（sodatete- で始まるものだけ扱う）
const V='sodatete-app-__VERSION__',LIVE='sodatete-live',FONT='sodatete-font',FILES='__FILES__';
const live=u=>/\/data\/(news|events|words|notice)\.js$/.test(u.pathname);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);
  for(let i=0;i<FILES.length;i+=12)await Promise.all(FILES.slice(i,i+12).map(async f=>{const r=await fetch(f,{cache:'reload'});if(!r.ok)throw new Error(f+' '+r.status);await c.put(f,r)}))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('sodatete-app-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith((async()=>{const c=await caches.open(FONT),h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok||x.type==='opaque')c.put(r,x.clone());return x})());
  if(u.origin!==location.origin||!r.url.startsWith(self.registration.scope))return;
  if(['guide','privacy'].some(d=>u.href.startsWith(self.registration.scope+d+'/')||u.pathname.endsWith('/'+d)))return; // 説明書とプライバシーポリシーは別のページ。アプリの画面を返さず、いつも新しいものを見せる
  if(u.pathname.includes('/vendor/'))return e.respondWith((async()=>{const c=await caches.open(FONT),h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)await c.put(r,x.clone());return x})());
  if(live(u))return e.respondWith((async()=>{const c=await caches.open(LIVE),k=u.origin+u.pathname;let t;
    try{const x=await Promise.race([fetch(k,{cache:'no-cache'}),new Promise((_,n)=>t=setTimeout(()=>n(new Error('時間切れ')),4000))]);if(x.ok){await c.put(k,x.clone());return x}throw new Error(x.status)}
    catch{return await c.match(k)||await caches.match(k,{cacheName:V})||Response.error()}finally{clearTimeout(t)}})());
  e.respondWith((async()=>{const c=await caches.open(V),h=await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true});if(h)return h;const x=await fetch(r);if(x.ok&&/\/(img\/free|img\/room|room3d)\//.test(u.pathname))await c.put(r,x.clone());return x})())});
