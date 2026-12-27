// 相棒の声。もらった相棒のZIPに入っている声を、1つのかたまりにして端末の中にしまう。最初はオフ
(()=>{
  const KEYS=['morning','day','evening','late','any','tap','pat','praise','nervous','done','tsubo'],MAX=40,ONE=512*1024,ALL=6*MB,T='application/x-sodatete-voice';
  const mp3=u=>u.length>200&&(u[0]===0x49&&u[1]===0x44&&u[2]===0x33||u[0]===0xff&&(u[1]&0xe0)===0xe0);
  // [見出しの長さ4バイト][見出しJSON][音…]
  const box=(h,parts)=>{const j=new TextEncoder().encode(JSON.stringify(h)),n=new Uint8Array(4);new DataView(n.buffer).setUint32(0,j.length);return new Blob([n,j,...parts],{type:T})};
  const head=async b=>{const n=new DataView(await b.slice(0,4).arrayBuffer()).getUint32(0);if(n>20000)throw 0;return{h:JSON.parse(await b.slice(4,4+n).text()),at:4+n}};
  window.voRead=async(z,root,j)=>{const no=m=>{throw new PackError('相棒の声に問題があります：'+m)},L=Object.entries(obj(j.voice)).filter(([k])=>k==='hello'||KEYS.includes(k.split('_')[0])&&/^[a-z]+_\d$/.test(k));
    if(!L.length)return null;if(L.length>MAX)no('数が多すぎます');const i={},P=[];let at=0;
    for(const[k,f]of L){const e=z.entries.find(x=>x.name===(root+str(f,200)).normalize('NFC'));if(!e)no(`「${str(f,60)}」が見つかりません`);if(e.us>ONE)no(`「${base(e.name)}」が大きすぎます`);const u=await z.read(e);if(!mp3(u))no(`「${base(e.name)}」はmp3にしてください`);i[k]=[at,u.length];at+=u.length;if(at>ALL)no('大きすぎます');P.push(u)}
    return box({p:str(j.persona,12),hello:str(j.hello,60),i},P)};
  // いま話した言葉が、どの声か
  window.voKey=(h,t)=>{if(h.hello&&fill(h.hello)===t&&h.i.hello)return'hello';const l=Object.hasOwn(LINES,h.p)?{...LINES[h.p],...(h.p==='noa'&&{tsubo:[...TSUBO.map(x=>x[1]),TSUBO_END]})}:{};for(const s of KEYS){const n=(l[s]||[]).findIndex(x=>fill(x)===t);if(n>=0&&h.i[s+'_'+n])return s+'_'+n}return''};
  let src=null,gain,turn=0,ready={id:'',b:null};const buf=new Map(),me=()=>S.mine.find(m=>m.id===S.comp&&m.vo);
  window.voStop=()=>{turn++;try{src?.stop()}catch{}src=null};
  const play=async(b,t,k0)=>{voStop();const n=turn,c=ac();gain??=(g=>(g.connect(c.destination),g))(c.createGain());gain.gain.value=(S.vol.vo/100)**1.6;
    if(ready.b!==b){ready={b,...await head(b)};buf.clear()}const k=k0||voKey(ready.h,t),r=ready.h.i[k];if(!r)return false;
    if(!buf.has(k))buf.set(k,await c.decodeAudioData(await b.slice(ready.at+r[0],ready.at+r[0]+r[1]).arrayBuffer()));if(n!==turn)return false;
    const s=src=c.createBufferSource();s.buffer=buf.get(k);s.connect(gain);s.onended=()=>{if(src===s)src=null};s.start();window.voLast=k;return true};
  // auto＝ホームの吹き出しで、ひとりでに話した時。配信モード中は鳴らさない
  window.voSay=(t,auto)=>{const m=me();if(!S.vo||!m||live||document.hidden||auto&&(!S.voi||!heard()))return;ac();getFile(m.id+'-voice').then(b=>b&&!live&&(!auto||AC.state==='running'&&onHome())&&play(b,t)).catch(e=>console.warn(e))};
  window.voBusy=()=>!!src;
  // ブラウザは、画面を一度さわるまで音を出せない。さわったら、ひとりごとの声も出せるようにしておく（あとからまとめて鳴らさない）
  const heard=()=>AC||navigator.userActivation?.hasBeenActive,onHome=()=>tab==='home'&&!$('.ov')&&$('#studio').hidden;
  document.addEventListener('click',()=>{if(S.vo&&S.voi&&!live&&me()&&AC?.state!=='running')ac()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)voStop()});
  const AIV='この声は、AIで作った声です。',VOI=()=>`<label class="chk"><input type="checkbox" data-vo="idle" ${S.voi?'checked':''}> ひとりごとも声に出す</label>`;
  window.voNew=()=>me()?`<div class="card" id="voc"><button class="btn" data-a="vohello">${ic('play')}声をきいてみる</button><label class="chk"><input type="checkbox" data-vo="on" ${S.vo?'checked':''}> 声を出す</label>${VOI()}<p class="sub">さわった時、おはなしの時と、ホームで話しかけてくる時に話します。${AIV}配信モードをひらいている間は鳴りません。</p></div>`:'';
  window.voCard=()=>me()?`<div class="card" id="voc"><h2>相棒の声</h2><label class="chk"><input type="checkbox" data-vo="on" ${S.vo?'checked':''}> 声を出す</label>${VOI()}<label class="rg"><span>声の大きさ</span><input type="range" data-vo="vol" min="0" max="100" value="${S.vol.vo}"></label><button class="btn sm" data-a="vohello">${ic('play')}声をきいてみる</button><p class="sub">さわった時、おはなしの時と、ホームで話しかけてくる時に話します。${AIV}配信モードをひらいている間は鳴りません。それ以外の画面では鳴るので、配信中はオフがおすすめです。呼び名や、予定・ニュースの話は読みません。</p></div>`:'';
  document.addEventListener('change',e=>{if(e.target.dataset.vo==='on'){S.vo=e.target.checked;save();if(!S.vo)voStop()}if(e.target.dataset.vo==='idle'){S.voi=e.target.checked;save()}});
  document.addEventListener('input',e=>{if(e.target.dataset.vo==='vol'){S.vol.vo=+e.target.value;if(gain)gain.gain.value=(S.vol.vo/100)**1.6;save()}});
  Object.assign(A,{async vohello(){const m=me();if(!m)return;if(live)return toast('配信モード中は、声を出さないよ','','nod');ac();try{const b=await getFile(m.id+'-voice');if(!b)throw new PackError('声のデータが見つかりません。相棒のZIPを、もう一度読みこんでください');await play(b,'','hello')||await play(b,'','tap_0')}catch(e){oops(e,'声を出せませんでした')}}});
})();
