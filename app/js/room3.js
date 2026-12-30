// 3Dのお部屋への入り口。重い部品（room3d/room3d.js）は、はじめて入る時にだけ読みこむ。中身の作り方は room3d/ を見る
// ROOM3_TEST の間は、ためす端末だけに出す
const room3On=()=>{if(!window.ROOM3_TEST)return true;try{return localStorage.getItem('sodatete-app-test')==='1'}catch{return false}};
if(typeof A!=='undefined')(()=>{
  P.room3='<path d="M12 3 20.5 7.500v9L12 21l-8.500-4.500v-9ZM3.500 7.500 12 12l8.500-4.500M12 12v9"/>';
  let live3=null,busy=false;const box=()=>$('#room3');
  window.room3Btn=()=>room3On()?`<button class="sc" data-a="room3" aria-label="3Dのお部屋へ行く">${ic('room3')}3D</button>`:'';
  const lib=()=>window.Room3D||new Promise((ok,no)=>{const s=document.createElement('script');s.src='room3d/room3d.js';s.onload=()=>window.Room3D?ok(window.Room3D):no(new Error('Room3D'));s.onerror=()=>{s.remove();no(new PackError('3Dのお部屋を読みこめませんでした。電波のよいところで、もう一度ためしてください'))};document.head.append(s)});
  const shut=on=>{$('#app').classList.toggle('r3',on);for(const e of['#hud','#view','#nav','#mini'])$(e).inert=on;box().hidden=!on};
  Object.assign(A,{async room3(){if(live3||busy||!room3On())return;busy=true;window.voStop?.();shut(true);box().innerHTML='<p class="r3w" role="status">お部屋のドアをあけています…</p>';
    try{const L=await lib();if(!busy)return;
      // いまの3Dの相棒は「めめ」だけ。めめに名前を付けている人には、その名前で出す
      live3=L.open(box(),{name:S.comp==='jolly-green'?nm():'めめ',load:()=>S.room3,save:v=>{S.room3=room3Norm(v);save();return saveOK},close:A.room3x});window.room3Now=live3;$('#r3-home')?.focus({preventScroll:true})}
    catch(e){box().innerHTML='';shut(false);oops(e,'3Dのお部屋をひらけませんでした')}finally{busy=false}},
  room3x(){if(!live3)return;live3.close();live3=window.room3Now=null;shut(false);if(tab==='home')render(1);$('[data-a=room3]')?.focus({preventScroll:true})}});
  render(1);
})();
if(typeof module!=='undefined')Object.assign(module.exports,{room3On});
