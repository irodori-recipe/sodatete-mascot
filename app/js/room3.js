// 3Dのお部屋。ホームの部屋の所に3Dを入れる「3Dのホーム」と、画面いっぱいの「お部屋」がある。重い部品（room3d/room3d.js）は、はじめて入る時にだけ読みこむ。中身の作り方は room3d/ を見る
// ROOM3_TEST の間は、ためす端末だけに出す
const room3On=()=>{if(!window.ROOM3_TEST)return true;try{return localStorage.getItem('sodatete-app-test')==='1'}catch{return false}};
// 色と素材・リアルな見た目。DYE_TEST の間は、ためす端末だけに出す
const dyeOn=()=>{if(!window.DYE_TEST)return true;try{return localStorage.getItem('sodatete-app-test')==='1'}catch{return false}};
// 新しいお部屋の画面（2本指で動かす・3Dの家具の一覧・箱のお部屋）。ROOM_UI_TEST の間は、ためす端末だけ。ほかの人には、いままでの部品 room3d.js を使う
const room3New=()=>{if(!window.ROOM_UI_TEST)return true;try{return localStorage.getItem('sodatete-app-test')==='1'}catch{return false}};
if(typeof A!=='undefined')(()=>{
  P.room3='<path d="M12 3 20.5 7.500v9L12 21l-8.500-4.500v-9ZM3.500 7.500 12 12l8.500-4.500M12 12v9"/>';
  // どちらのホームにするかは、端末ごとに覚える（3Dが重い端末もあるため、「端末をそろえる」には入れない）
  const KIND='sodatete-home',box=()=>$('#room3'),mine=()=>!!M3[S.comp]||Object.hasOwn(COMPANION_GEO,S.comp)&&!S.mine.some(m=>m.id===S.comp),mv=()=>M3[S.comp]?.ver,mate=()=>mine()?S.comp:'jolly-green';
  let live3=null,busy=false,broken=false,kind='',bye=0,later=0;try{kind=localStorage.getItem(KIND)||''}catch{}
  window.room3Full=false;
  // はじめからいる相棒（room3d/src/kinds.js）と、3D入りのZIPでもらった相棒、自分で3Dの姿をつけた相棒（mine3.js）は、その子の姿になる。ほかの、自分でむかえた相棒の時は、めめのお部屋へ遊びに来た形（visit）にする
  window.room3Home=()=>kind==='3d'&&!broken&&room3On()?mine()?'mine':'visit':'';
  window.room3Btn=()=>room3On()?`<button class="sc" data-a="home3" aria-label="${room3Home()?'絵本のホームに切りかえる':'3Dのホームに切りかえる'}">${ic(room3Home()?'img':'room3')}${room3Home()?'2D':'3D'}</button>`:'';
  window.room3Big=()=>`<button class="sc" data-a="room3" aria-label="お部屋を大きくひらく。家具を動かすのや、眺める画面もここから">${ic('home')}お部屋</button>`;
  // 2Dの模様がえで選んだ家具を、3Dにも置く
  const deco3=()=>JSON.stringify(typeof roomOn==='function'&&roomOn()?rmNow():{});
  // 3Dのホームの右上のボタン。近くで見る・全体を見るは、2本指でつまむ操作の代わりにもなる
  P.zin='<path d="M15.500 15.500 20 20M10.500 7.500v6M7.500 10.500h6M4 10.500a6.500 6.500 0 1 0 13 0a6.500 6.500 0 1 0-13 0"/>';P.zout='<path d="M15.500 15.500 20 20M7.500 10.500h6M4 10.500a6.500 6.500 0 1 0 13 0a6.500 6.500 0 1 0-13 0"/>';
  const wear3=()=>mine()?roomWear():[],suit=async l=>{const w=wear3();try{await roomThemes(window.Room3D,{},w)}finally{l.dress(w)}};
  let nearNow=false;const zlab=()=>nearNow?'お部屋の全体を見る':name()+'の近くで見る';
  window.room3Top=()=>`<div class="r3t">${!window.mnNav&&typeof roomOn==='function'&&roomOn()?`<button data-a="${room3New()?'room3list':'moyou'}">${ic('sofa')}模様がえ</button>`:''}<button data-a="r3zoom" aria-label="${esc(zlab())}">${ic(nearNow?'zout':'zin')}</button></div>`;
  const lib=()=>window.Room3D||new Promise((ok,no)=>{const s=document.createElement('script');s.src=room3New()?'room3d/next.js':'room3d/room3d.js';s.onload=()=>window.Room3D?ok(window.Room3D):no(new Error('Room3D'));s.onerror=()=>{s.remove();no(new PackError('3Dのお部屋を読みこめませんでした。電波のよいところで、もう一度ためしてください'))};document.head.append(s)});
  const name=()=>mine()?nm():'めめ',drop=()=>{clearTimeout(bye);if(live3){live3.close();live3=window.room3Now=null}};
  async function start(){if(live3||busy)return;busy=true;box().innerHTML='<p class="r3w" role="status">お部屋のドアをあけています…</p>';
    try{const L=await lib();await giftReady;await mineReady;await mate3(L,S.comp);const ver=mv();const n=name(),who=mate(),look=deco3(),wear=wear3();await roomThemes(L,JSON.parse(look),wear);live3=L.open(box(),{name:n,mate:who,mini:!room3Full,deco:JSON.parse(look),wear,load:()=>S.room3&&Object.keys(S.room3.p).length?S.room3:null,save:v=>{S.room3=room3Norm({...v,fin:S.room3?.fin});save();return saveOK},fin:dyeOn()?S.room3?.fin||{p:{}}:null,paint:v=>{S.room3=room3Norm({...S.room3,fin:v});save()},redo:()=>{drop();start()},hint:'1本指で回す。2本指で、大きさと位置をかえられます。',list:room3New()&&window.room3List&&roomOn()?{...room3List(()=>{if(live3){live3.deco=deco3();live3.redeco(rmNow())}}),load:d=>roomThemes(window.Room3D,d,[]),put:async(s,id)=>{room3Put(s,id);const d=rmNow();await roomThemes(window.Room3D,d,[]);if(live3)live3.deco=deco3();return d}}:null,close:()=>A.room3x(),pick:typeof roomOn==='function'&&roomOn()?()=>room3Pick():null,
        zoomed(on){if(on===nearNow)return;nearNow=on;const b=$('[data-a=r3zoom]');if(b){b.innerHTML=ic(on?'zout':'zin');b.setAttribute('aria-label',zlab())}},
        // 道具をひらいている間・配信モードの間は、絵をかくのを休む
        quiet:()=>!!$('.ov')||!room3Full&&!$('#studio').hidden,
        // 撮った写真は、いつもの「画像を保存・ポスト」の画面へわたす
        photo:c=>postSheet({title:'写真が撮れたよ',name:`${n}のお部屋_${dayKey()}`,text:()=>[`${pSafe(n)}のお部屋で、写真を撮りました📷`,'#そだマス'+(S.ptag&&S.ptag!=='#そだマス'?' '+S.ptag:'')].join('\n\n'),make:async()=>[c]}),
        poke(){window.jwPet?.();if(room3Full||!mine())return;speak(fill(pick(L_().tap)));window.voSay?.(say)}});
      if(!live3.ok)throw new PackError('この端末では、3Dを表示できませんでした');live3.name=n;live3.mate=who;live3.mv=ver;live3.deco=look;window.room3Now=live3;if(!room3Full)$('#r3slot')?room3Place():room3Park()}
    catch(e){drop();box().innerHTML='';broken=true;full(false);if(tab==='home')render(1);oops(e,'3Dのお部屋をひらけませんでした')}finally{busy=false}}
  // 大きくひらいたお部屋から、家具をえらぶ。閉じたら、新しい家具でひらき直す
  function room3Pick(){A.moyou();const t=setInterval(()=>{if($('.ov'))return;clearInterval(t);if(room3Full&&live3&&live3.deco!==deco3()){drop();start().then(()=>$('#r3-pick')?.focus({preventScroll:true}))}},250)}
  const L_=()=>L();
  function full(on){window.room3Full=on;$('#app').classList.toggle('r3',on);for(const e of['#hud','#view','#nav','#mini'])$(e).inert=on;if(on){$('#studio').after(box());box().hidden=false}live3?.mini(!on)}
  // ホームを描き直す時は、3Dの画面をいったん外へよけて、新しいホームへもどす
  window.room3Park=()=>{if(room3Full)return;const b=box();if(b.parentNode!==$('#app'))$('#studio').after(b);b.hidden=true;clearTimeout(bye);if(live3)bye=setTimeout(drop,6e4)};
  window.room3Place=()=>{const s=$('#r3slot');if(room3Full||!s)return;clearTimeout(bye);// 模様がえの画面をひらいている間は待って、閉じてから新しい家具に置きかえる
    if(live3&&(live3.name!==name()||live3.mate!==mate()||live3.mv!==mv()))drop();if(live3&&live3.deco!==deco3()){if($('.ov')){clearTimeout(later);later=setTimeout(()=>{if(live3)room3Place()},300)}else drop()}s.append(box());box().hidden=false;if(live3)suit(live3);start()};
  Object.assign(A,{home3(){kind=room3Home()?'2d':'3d';broken=false;try{localStorage.setItem(KIND,kind)}catch{}if(kind==='2d')drop();render(1);$('[data-a=home3]')?.focus({preventScroll:true})},
  r3zoom(){live3?.near()},
  // ホームの「模様がえ」から：お部屋を大きくひらいて、家具の一覧を出す
  async room3list(){A.room3();while(busy)await new Promise(r=>setTimeout(r,80));if(room3Full)live3?.list()},
  room3(){if(room3Full||!room3On())return;window.voStop?.();full(true);start();$('#r3-home')?.focus({preventScroll:true})},
  room3x(){if(!room3Full)return;full(false);if(tab==='home')render(1);else room3Park();$('[data-a=room3],#nav [data-a=room]')?.focus({preventScroll:true})}});
  render(1);
})();
if(typeof module!=='undefined')Object.assign(module.exports,{room3On,dyeOn,room3New});
