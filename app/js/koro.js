// ころころおやつ：おやつを落として、同じ物どうしがくっつくと、ひとまわり大きいおやつになるミニゲーム
// 時間の制限はない。とじても、つづきから遊べる。絵はぜんぶ、ここに書いた図形で描く
const KR_W=300,KR_H=400,KR_LINE=58,KR_R=[13,18,24,30,36,43,51,60,70,82,96];
const KR_NAME=['こんぺいとう','ラムネ玉','キャンディ','マカロン','クッキー','ドーナツ','どらやき','フルーツタルト','ホットケーキ','バウムクーヘン','ホールケーキ'];
// 落ちてくるのは、小さい5つ（小さい物ほど出やすい）
const krPick=(rnd=Math.random)=>{let v=rnd()*100;for(const[i,w]of[34,28,20,12,6].entries())if((v-=w)<0)return i+1;return 1};
const krNew=rnd=>({p:[],s:0,d:0,q:[1,krPick(rnd)],max:0,cakes:0,end:false,warn:0});
const krPiece=(l,x,y)=>({l,x,y,px:x,py:y,a:0,t:0,o:0});
// 同じ場所に落としても、まっすぐな塔にならないように、ほんの少しずらす
function krDrop(g,x,rnd=Math.random){const l=g.q[0],r=KR_R[l-1];x=Math.max(r,Math.min(KR_W-r,x+(rnd()-.5)*1.5));const p=krPiece(l,x,r+2);p.py-=1;g.p.push(p);g.d++;g.max=Math.max(g.max,l);g.q=[g.q[1],krPick(rnd)];return p}
// 1こま進める。くっついたおやつを返す
function krStep(g,dt){if(g.end)return[];const N=6,h=dt/N,made=[],P=g.p;
  for(let n=0;n<N;n++){
    for(const p of P){let vx=(p.x-p.px)*.996,vy=(p.y-p.py)*.996;const v=Math.hypot(vx,vy);if(v>4){vx*=4/v;vy*=4/v}if(vy<-.5)vy=-.5;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+1500*h*h;p.a+=vx/KR_R[p.l-1]}
    const pair=[],busy=new Set;
    for(let it=0;it<2;it++){
      for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],ra=KR_R[a.l-1],rb=KR_R[b.l-1],m=ra+rb;let dx=b.x-a.x,dy=b.y-a.y;if(dx>m||dy>m||-dx>m||-dy>m)continue;let d=Math.hypot(dx,dy);if(d>=m)continue;
        if(a.l===b.l&&!busy.has(a)&&!busy.has(b)){busy.add(a).add(b);pair.push([a,b]);continue}
        if(d<.01){dx=.01*(i%2?1:-1);dy=-.01;d=Math.hypot(dx,dy)}
        const push=Math.min((m-d)*.55,1.6),nx=dx/d,ny=dy/d,ma=ra*ra,mb=rb*rb,wa=mb/(ma+mb),wb=1-wa;const ax=nx*push*wa,ay=ny*push*wa,bx=nx*push*wb,by=ny*push*wb;a.x-=ax;a.y-=ay;b.x+=bx;b.y+=by;a.px-=ax*.6;a.py-=ay*.6;b.px+=bx*.6;b.py+=by*.6}
      for(const p of P){const r=KR_R[p.l-1];if(p.x<r){p.x=r;p.px=r}else if(p.x>KR_W-r){p.x=KR_W-r;p.px=KR_W-r}if(p.y>KR_H-r){p.y=KR_H-r;p.py=p.y;p.px=p.x-(p.x-p.px)*.94}}
    }
    for(const[a,b]of pair){const i=P.indexOf(a),j=P.indexOf(b);if(i<0||j<0)continue;P.splice(Math.max(i,j),1);P.splice(Math.min(i,j),1);const x=(a.x+b.x)/2,y=(a.y+b.y)/2,l=a.l+1;
      // ホールケーキどうしは、ぱっと消えて大きな点になる
      if(l>KR_R.length){g.s+=200;made.push({l,x,y});continue}
      const r=KR_R[l-1],c=krPiece(l,Math.max(r,Math.min(KR_W-r,x)),Math.min(KR_H-r,y));c.t=Math.min(a.t,b.t);P.push(c);g.s+=l*(l+1)/2;g.max=Math.max(g.max,l);if(l===KR_R.length)g.cakes++;made.push({l,x:c.x,y:c.y})}
  }
  // 線より上に、しばらく残ったら「おなかいっぱい」
  g.warn=0;for(const p of P){p.t+=dt;p.o=p.t>1.2&&p.y-KR_R[p.l-1]<KR_LINE?p.o+dt:0;g.warn=Math.max(g.warn,p.o)}if(g.warn>3)g.end=true;return made}
const krPack=g=>({s:g.s,d:g.d,q:g.q,max:g.max,cakes:g.cakes,p:g.p.map(p=>[p.l,Math.round(p.x*10)/10,Math.round(p.y*10)/10])});
const krLoad=o=>({s:o.s,d:o.d,q:[...o.q],max:o.max,cakes:o.cakes,p:o.p.map(([l,x,y])=>{const p=krPiece(l,x,y);p.t=2;return p}),end:false,warn:0});
// 遊び終わりのジュエル。15こ以上落とした回だけ。その日の1回目 +10、2回目 +5、3回目からは +2
const krPay=(s,day,d)=>d<15?0:[10,5][s.ledger['koro:'+day]||0]||2;
// ---- 絵。64×64の中の、半径30の丸
const krFace=(y=34,w=8)=>`<g stroke="none" fill="#5b2b3a"><ellipse cx="${32-w}" cy="${y}" rx="2.4" ry="3"/><ellipse cx="${32+w}" cy="${y}" rx="2.4" ry="3"/></g><g stroke="none" fill="#ff8fa3" opacity=".6"><ellipse cx="${32-w-5}" cy="${y+5}" rx="3.6" ry="2.4"/><ellipse cx="${32+w+5}" cy="${y+5}" rx="3.6" ry="2.4"/></g><path d="M29 ${y+3}q3 4 6 0" fill="none" stroke-width="2"/>`;
const krBall=(c,x='')=>`<circle cx="32" cy="32" r="30" fill="${c}"/>${x}`;
const krRing=(n,r,f)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2-Math.PI/2;return f(+(32+r*Math.cos(a)).toFixed(1),+(32+r*Math.sin(a)).toFixed(1),i)}).join('');
const KR_ART=[
  `<path d="M${Array.from({length:10},(_,i)=>{const a=i/10*Math.PI*2,b=a+Math.PI/10,n=a+Math.PI/5,q=(t,r)=>`${(32+r*Math.cos(t)).toFixed(1)} ${(32+r*Math.sin(t)).toFixed(1)}`;return`${i?'':q(a,26)}Q${q(b,36)} ${q(n,26)}`}).join('')}Z" fill="#ff9fb8"/>${krFace(31,9)}`,
  krBall('#8fd8f0','<path d="M13 24q4-11 15-14" fill="none" stroke="#fff" stroke-width="5"/>'+krFace()),
  krBall('#fff4f4','<g fill="none" stroke="#f2697d" stroke-width="7"><path d="M32 4q14 8 8 20M59 30q-6 14-19 10M47 57q-14-2-14-15M9 47q2-14 15-14M9 17q12-8 22 3"/></g><circle cx="32" cy="32" r="30" fill="none"/>'+`<circle cx="32" cy="34" r="17" fill="#fff4f4" stroke="none"/>`+krFace(33,7)),
  krBall('#cbb2f0','<path d="M3 42q29 12 58 0l-2 7q-27 12-54 0Z" fill="#fff3df"/><path d="M12 18q8-10 22-10" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>'+krFace(28,9)),
  krBall('#edbd72','<g stroke="none" fill="#7a4a34"><ellipse cx="17" cy="20" rx="5" ry="4"/><ellipse cx="42" cy="13" rx="4.5" ry="3.5"/><ellipse cx="52" cy="28" rx="3.5" ry="4.5"/><ellipse cx="13" cy="44" rx="3.5" ry="3"/><ellipse cx="33" cy="54" rx="5" ry="3.5"/><ellipse cx="50" cy="46" rx="4" ry="3.5"/></g>'+krFace(33,9)),
  krBall('#e9b063','<path d="M32 7c16 0 25 10 24 22 4 7-1 14-7 13-2 8-9 6-11 10-5 6-12 4-15 1-8 3-12-3-11-8-9 0-9-9-5-13-2-14 9-25 25-25Z" fill="#ffa9c2"/><ellipse cx="32" cy="21" rx="7" ry="5" fill="#fbf0dc"/><g fill="none" stroke-width="3"><path d="m15 22 4 3M47 20l-3 4M52 33l-5 1M12 33l5-1" stroke="#fff"/><path d="m22 13 2 4M43 12l-2 4" stroke="#7fc8e8"/></g>'+krFace(37,9)),
  krBall('#b87a42','<circle cx="32" cy="32" r="24" fill="#d99c58" stroke="none"/><path d="M5 45q27 18 54 0" fill="none" stroke="#6b3a4a" stroke-width="6"/><path d="M14 20q8-9 20-9" fill="none" stroke="#f0c48a" stroke-width="4"/>'+krFace(30,9)),
  krBall('#e0a257','<circle cx="32" cy="32" r="24" fill="#ffe08a"/>'+krRing(7,20,(x,y,i)=>['<circle cx="X" cy="Y" r="6" fill="#f0525f"/>','<circle cx="X" cy="Y" r="6" fill="#9bd36d"/>','<circle cx="X" cy="Y" r="5" fill="#8d6bd0"/>','<circle cx="X" cy="Y" r="6" fill="#ffa63d"/>'][i%4].replace('X',x).replace('Y',y))+krFace(32,6)),
  krBall('#c98a4b','<circle cx="32" cy="30" r="25" fill="#f2bb66" stroke="none"/><path d="M17 16q14-6 26 0 6 4 2 8-4 2-6 0 0 7-5 6-4-1-3-5-9 2-14-2-5-3 0-7Z" fill="#b4612a" stroke="none"/><path d="m25 12 13-2 3 9-13 2Z" fill="#ffe27a"/>'+krFace(38,10)),
  krBall('#a9713d','<circle cx="32" cy="32" r="26" fill="#ffdc95" stroke="none"/><g fill="none" stroke="#d9a052" stroke-width="2"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="14"/></g><circle cx="32" cy="32" r="10" fill="#fff6e2"/>'+krFace(45,10)),
  krBall('#fffaf0','<circle cx="32" cy="32" r="25" fill="none" stroke="#f3c9d2" stroke-width="3" stroke-dasharray="5 4"/>'+krRing(8,21,(x,y)=>`<path d="M${x} ${y+6}q-8-4-6-9 2-3 6-2 4-1 6 2 2 5-6 9Z" fill="#f0525f"/><path d="M${x-3} ${y-5}l3 2 3-2" fill="none" stroke="#5c9c54" stroke-width="2"/>`)+krFace(32,7))];
const krSvg=l=>`<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#5b2b3a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${KR_ART[l-1]}</g></svg>`;
// 盤面をかく。k は、かく大きさの倍率
function krDraw(x,g,img,k,aim){x.setTransform(k,0,0,k,0,0);x.fillStyle='#fff6e4';x.fillRect(0,0,KR_W,KR_H);x.fillStyle='#fbeccf';for(let i=0;i<10;i++)for(let j=0;j<8;j++)if((i+j)%2)x.fillRect(i*30,KR_H-240+j*30,30,30);
  x.setLineDash([7,6]);x.lineWidth=2.5;x.strokeStyle=g.warn>.3?'#e2413a':'#e7c9a0';x.beginPath();x.moveTo(0,KR_LINE);x.lineTo(KR_W,KR_LINE);x.stroke();
  const put=(l,X,Y,a)=>{const s=KR_R[l-1]*64/60,i=img[l-1];if(!i?.complete||!i.naturalWidth)return;x.save();x.translate(X,Y);x.rotate(a);x.drawImage(i,-s,-s,s*2,s*2);x.restore()};
  if(aim!=null){const l=g.q[0],r=KR_R[l-1],X=Math.max(r,Math.min(KR_W-r,aim));x.strokeStyle='#d9b98c';x.beginPath();x.moveTo(X,r*2+6);x.lineTo(X,KR_H);x.stroke();put(l,X,r+2,0)}
  x.setLineDash([]);for(const p of g.p)put(p.l,p.x,p.y,p.a)}
// 相棒のひとこと {性格:[大きいおやつができた時, おしまいの時]}
const KR_SAY={genki:['わぁっ、おっきくなった！','おなかいっぱい！また遊ぼうね！'],ottori:['ふわぁ、大きいねぇ','ふふ、たくさん並んだねぇ'],cool:['……やるね','いい積み方だった。またやろう'],himari:['すごーい！うちより大きい？','はぁ〜楽しかった！もう1回！'],meru:['きゃー！おいしそう〜！','{m}、おなかいっぱいなのぉ'],shion:['まあ、立派になりましたね','ごちそうさまでした、{u}さん'],noa:['いい画だ','おつかれ。いい時間だった'],minato:['お見事です、{u}さん','お茶にしましょうか'],ramu:['でっかいお宝だーっ！','たいりょうだ！よくやった隊員！'],rui:['わ、きれいにできたね','おつかれさま、{u}。楽しかった'],akito:['でけぇな！やるじゃないか！','いい勝負だったぜ！']};
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  if(!jwOn())return;
  Object.assign(P,{koro:'<circle cx="8" cy="16" r="5"/><circle cx="16.500" cy="17" r="3.500"/><circle cx="13.500" cy="7.500" r="4"/>'.replaceAll('.500','.5')});
  let img=null,g=null,aim=150,next=0,raf=0,last=null,sure=false;
  const images=()=>img||(img=KR_ART.map((_,i)=>{const m=new Image;m.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(krSvg(i+1).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" '));return m}));
  const st=()=>S.koro||(S.koro={best:0,max:0});
  const keep=()=>{if(!g||g.end)return;const s=st();if(g.d)s.game=krPack(g);else delete s.game;save()};
  const say=i=>fill((KR_SAY[pers()]||KR_SAY.genki)[i]);
  const strip=()=>`<ol class="krl" aria-label="くっつくと大きくなる順番">${KR_ART.map((_,i)=>`<li class="${i<Math.max(st().max,g?.max||0)?'on':''}" title="${KR_NAME[i]}">${krSvg(i+1)}</li>`).join('')}</ol>`;
  const hud=()=>{const s=$('#krs'),n=$('#krn');if(s)s.textContent=g.s;if(n&&n.dataset.l!==String(g.q[1])){n.dataset.l=g.q[1];n.innerHTML=krSvg(g.q[1])}};
  // いつも、保存してある箱から始める（記録を移した直後に、前の箱で上書きしないように）
  function koro(){images();g=S.koro?.game?krLoad(S.koro.game):krNew();sure=false;last=null;
    open(top_('ころころおやつ','<button class="btn sm" data-a="krhelp">あそびかた</button>')+`<div class="krw"><div class="krh"><div class="krv"><small>てん</small><b id="krs"></b></div><div class="krv"><small>つぎ</small><span id="krn"></span></div><div class="krm" id="krm">${mascot()}</div><p class="krb" id="krb" aria-live="polite">${g.d?'つづきから、どうぞ':'同じおやつを、くっつけてね'}</p></div>
      <canvas id="krc" class="krc" tabindex="0" aria-label="おやつの箱。左右の矢印キーで場所をえらび、スペースキーで落とします"></canvas>
      <div class="krf"><div id="krlw">${strip()}</div><p class="sub">いちばんの記録 <b>${st().best}</b>てん</p><button class="btn wide" data-a="krquit">おしまいにする</button></div></div>`,{cls:'kr'});
    const c=$('#krc'),at=e=>{const r=c.getBoundingClientRect();return Math.max(0,Math.min(KR_W,(e.clientX-r.left-c.clientLeft)/c.clientWidth*KR_W))};let held=false;
    c.onpointerdown=e=>{held=true;aim=at(e);try{c.setPointerCapture(e.pointerId)}catch{}e.preventDefault()};
    c.onpointermove=e=>{if(held||e.pointerType==='mouse')aim=at(e)};
    c.onpointerup=e=>{if(!held)return;held=false;aim=at(e);drop()};c.onpointercancel=()=>held=false;
    c.onkeydown=e=>{const m={ArrowLeft:-12,ArrowRight:12}[e.key];if(m){const r=KR_R[g.q[0]-1];aim=Math.max(r,Math.min(KR_W-r,aim+m))}else if(e.key===' '||e.key==='Enter'||e.key==='ArrowDown')drop();else return;e.preventDefault()};
    hud();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
  function drop(){if(g.end||performance.now()<next)return;next=performance.now()+450;sure=false;const q=$('[data-a=krquit]');if(q)q.textContent='おしまいにする';krDrop(g,aim);hud();keep()}
  function loop(t){const c=$('#krc');if(!c){keep();return}const dt=last==null?0:Math.min((t-last)/1000,1/30);last=t;
    const top=g.max,made=dt?krStep(g,dt):[];
    const big=made.reduce((a,m)=>Math.max(a,m.l),0);if(big){hud();act($('#krm'),big>=6?'jump':'nod',big>=6);if(big>=6&&(big>top||big>KR_R.length)){$('#krb').textContent=big>KR_R.length?'ケーキ、ぜんぶ食べちゃった！':`${KR_NAME[big-1]}！ ${say(0)}`;burst(innerWidth/2,innerHeight*.4,big>=9?28:12)}if(g.max>top)$('#krlw').innerHTML=strip()}
    const w=Math.round(c.clientWidth*Math.min(devicePixelRatio||1,2)),h=Math.round(w*KR_H/KR_W);if(c.width!==w){c.width=w;c.height=h}
    if(w)krDraw(c.getContext('2d'),g,img,w/KR_W,performance.now()>=next&&!g.end?aim:null);
    if(g.end)return finish();raf=requestAnimationFrame(loop)}
  // ---- おしまい
  function finish(){const day=dayKey(),L=S.ledger,s=st(),n=krPay(S,day,g.d),rec=g.s>s.best;g.end=true;cancelAnimationFrame(raf);s.best=Math.max(s.best,g.s);s.max=Math.max(s.max,g.max);delete s.game;
    let r={xp:0,coins:0,up:[],items:[]};if(g.d>=15){L['koro:'+day]=(L['koro:'+day]||0)+1;L.koro=(L.koro||0)+1;r=merge(gain({coins:n}),capXP('koro',5,15))}if(g.cakes)L.mcake=(L.mcake||0)+g.cakes;
    // 大きいおやつを、はじめて作った時のお祝い
    const news=[];for(let l=8;l<=g.max;l++){const x=gain({key:'snk:'+l,coins:10});if(x.coins){news.push(KR_NAME[l-1]);r=merge(r,x)}}save();window.hud?.();
    const me=g,line=say(1);g=null;
    open(`<h1>おなかいっぱい！</h1><div class="krbig">${krSvg(Math.max(1,me.max))}</div><p>いちばん大きいおやつ：<b>${KR_NAME[Math.max(1,me.max)-1]}</b></p><p class="krsc"><b>${me.s}</b>てん</p>${rec&&me.s?'<p class="ktn">じぶんの記録を、こえました！</p>':''}<div class="krm">${mascot({cls:'happy'})}</div><p class="ktl">${esc(line)}</p>${r.coins?`<p class="jwg">${coin}<b>+${r.coins}</b></p>`:'<p class="sub">おやつを15こ以上落とすと、ジュエルがもらえます</p>'}${news.length?`<p class="sub">はじめて作れた：${news.join('・')}（1つにつき +10）</p>`:''}<div class="two"><button class="btn" data-a="krshot">${ic('img')}画像にする</button><button class="btn pri" data-a="koro">もう1回</button></div><button class="btn wide" data-a="close">とじる</button>`,{mid:1,cls:'reward kr'});
    done={g:me,line};if(r.up.length)reward({...r,coins:0,xp:0});else if(me.max>=6)burst(innerWidth/2,innerHeight*.3,18)}
  let done=null;
  async function card(m){const t=`${m.g.s}てん`;await document.fonts.load('800 40px "M PLUS Rounded 1c"',t+KR_NAME.join('')+nm()+m.line+'ころころおやつそだててマスコット！のいちばん大きいは「」').catch(()=>{});await Promise.all(images().map(i=>i.decode().catch(()=>{})));
    const c=document.createElement('canvas');c.width=1200;c.height=1500;const x=c.getContext('2d'),ft=(n,w=800)=>x.font=`${w} ${n}px "M PLUS Rounded 1c",sans-serif`;x.fillStyle='#ffe9c9';x.fillRect(0,0,1200,1500);x.beginPath();x.roundRect(40,40,1120,1420,56);x.fillStyle='#fffdf8';x.fill();
    const b=document.createElement('canvas');b.width=720;b.height=960;krDraw(b.getContext('2d'),{...m.g,warn:0},images(),2.4,null);x.save();x.beginPath();x.roundRect(240,180,720,960,36);x.clip();x.drawImage(b,240,180);x.restore();x.lineWidth=8;x.strokeStyle='#5b2b3a';x.beginPath();x.roundRect(240,180,720,960,36);x.stroke();
    x.textAlign='center';x.fillStyle='#4a2c36';ft(58);x.fillText('ころころおやつ',600,140);ft(92);x.fillText(t,600,1250);ft(36);x.fillStyle='#7a5a63';x.fillText(`いちばん大きいのは「${KR_NAME[Math.max(1,m.g.max)-1]}」`,600,1312);ft(32,700);x.fillText(`${nm()}「${m.line}」`,600,1372,1060);ft(24,700);x.fillStyle='#a78a70';x.fillText('そだててマスコット！',600,1428);return c}
  const group=TOOLS.find(x=>x[0]==='相棒とあそぶ')||TOOLS[TOOLS.push(['相棒とあそぶ',[]])-1];group[1].push(['koro','koro','ころころおやつ']);
  Object.assign(A,{koro(){koro()},
    krhelp(){keep();open(top_('あそびかた')+guide('同じおやつがくっつくと、ひとまわり大きくなるよ！','hop2')+`<div class="card"><p>箱の中を指でさわって、左右に動かし、<b>指をはなすと落ちます</b>。</p><p>おやつが線より上に3秒のこると、おしまいです。時間の制限はありません。とじても、つづきから遊べます。</p><p>15こ以上落とした回は、ジュエルがもらえます（その日の1回目 +10、2回目 +5、3回目からは +2）。</p></div>${strip()}<p class="sub">${KR_NAME.join(' → ')}</p><button class="btn pri wide" data-a="koro">もどる</button>`,{cls:'kr'})},
    krquit(){if(!g||!g.d){g=null;return close()}if(!sure){sure=true;$('[data-a=krquit]').textContent='もう一度押すと、おしまいにします';return}finish()},
    krshot(){if(!done)return;const m=done;postSheet({title:'ころころおやつ',name:`ころころおやつ_${m.g.s}_${dayKey()}`,text:()=>[`🍩ころころおやつで ${m.g.s}てん！\nいちばん大きいのは「${KR_NAME[Math.max(1,m.g.max)-1]}」`,'#そだマス'+(S.ptag&&S.ptag!=='#そだマス'?' '+S.ptag:'')].join('\n\n'),make:async()=>[await card(m)]})}});
  document.addEventListener('visibilitychange',()=>{last=null;if(document.hidden&&$('#krc'))keep()});
  if(S.ready)render(1);
})();
