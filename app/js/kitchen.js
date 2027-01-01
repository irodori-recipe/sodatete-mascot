// キッチン：土台・材料・しあげをえらんで料理をつくり、相棒に差し入れる。味も名前も、えらんだ材料から決まる（同じ組み合わせなら、いつも同じ料理）
// 材料・レシピ・ひとことは data/kitchen.js。生成AIは使わない。お酒は入れない
const KT_T=['','だいじけん','ふしぎな味','おいしい','ほっぺが落ちる','ひらめきレシピ'],KT_TASTE=['甘い','すっぱい','しょっぱい','からい','ほろ苦い'],KT_TC=['#f58fa8','#e8c53a','#6fb1dc','#ea5f48','#9c7a5c'];
const ktHash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;h^=h>>>15;h=Math.imul(h,2246822519)>>>0;return(h^h>>>13)>>>0};
const ktKey=(b,i,f)=>`${b}.${[...i].sort().join('-')}.${f}`;
const KT_ADJ=[,['まさかの','大さわぎの','目がさめる','うわさの','とんでもない'],['なぞの','はじめましての','きまぐれ','もしかして','ざわざわ'],['ほっこり','にっこり','ふんわり','おひさま','いつもの'],['ごきげん','しあわせの','ごほうび','とろける','きらめく']];
const KT_END=[,['スプーンが、そっと置かれました。','部屋が、しーんとなりました。','においの時点で、なにかがおかしい。'],['おいしい…のかもしれない。考えこむ味です。','はじめて会う味。なかよくなれるかな。','ふたくち目で、もっと分からなくなります。'],['ほっとする、やさしい味です。','また明日も食べたくなります。','あたたかい気持ちになる、いい味です。'],['ぜんぶが、ぴったり手をつなぎました。','おかわりの準備を、しておきましょう。','ひとくちで、にこにこになる味です。']];
// 組み合わせから、料理をひとつ決める
function ktCook(key){const[b,is,f]=String(key).split('.'),B=window.KT_BASE?.[b],F=window.KT_FIN?.[f],i=(is||'').split('-');if(!B||!F||!i.length||i.length>3||new Set(i).size!==i.length||i.some(x=>!Object.hasOwn(KT_ING,x)))return null;
  const K=KT_KIND.findIndex(k=>k[0]===B[0]),fit=x=>KT_ING[x][3][K],h=n=>ktHash(key+n),R=KT_RECIPES.find(r=>r[2]===b&&r[3].split(' ').sort().join('-')===[...i].sort().join('-')&&(r[4]?r[4]===f:F[1][K]>=0));
  let p=0;for(let a=0;a<i.length;a++)for(let c=a+1;c<i.length;c++){const q=[i[a],i[c]].sort().join('-');if(KT_GOOD.some(g=>g.split('-').sort().join('-')===q))p+=2;if(KT_BAD.some(g=>g.split('-').sort().join('-')===q))p-=4}
  const v=(i.reduce((a,x)=>a+fit(x),0)+F[1][K]*.8+p)/(i.length+.8),tier=R?5:v>=2.45?4:v>=1?3:v>=-1?2:1;
  const taste=KT_TASTE.map((_,n)=>Math.min(100,Math.round((B[5][n]*.7+i.reduce((a,x)=>a+KT_ING[x][4][n],0)+F[2][n]*.7)*17)));
  // 名前に出すのは、おいしい時は合う材料、さわぎの時は、合わない材料から
  const o=[...i].sort((a,c)=>(tier>2?fit(c)-fit(a):fit(a)-fit(c))||a.localeCompare(c)),n=o.slice(0,2).map(x=>KT_ING[x][1]).join('と');
  return{key,b,i,f,kind:B[0],tier,recipe:R?.[0]||'',name:R?R[1]:`${KT_ADJ[tier][h('a')%5]}${n}の${B[2]}`,desc:`${o.slice(0,2).map(x=>KT_ING[x][5]).join('と、')}。${F[3]}。${R?R[6]:KT_END[tier][h('e')%3]}`,taste,wow:R?50:[,92,68,24,12][tier]+h('w')%8,mats:[B[1],...i.map(x=>KT_ING[x][1]),F[0]]}}
// いちばん強い味（はっきりしない時は -1）
const ktTop=r=>{const m=Math.max(...r.taste),L=r.taste.flatMap((v,n)=>v===m?[n]:[]);return m>=34&&L.length===1?L[0]:-1};
// 相棒の好きな味。ルセコロの子は、公式に決まるまで出さない（KT_FAV に {性格:味の番号} で足す）
const ktFav=(comp,p)=>window.KT_FAV&&Object.hasOwn(KT_FAV,p)?KT_FAV[p]:['genki','ottori','cool'].includes(p)?ktHash('taste'+comp)%5:-1;
// ---- 絵
const ktMix=(a,b,t)=>{const v=s=>[1,3,5].map(n=>parseInt(s.slice(n,n+2),16)),x=v(a),y=v(b);return'#'+x.map((n,k)=>Math.round(n+(y[k]-n)*t).toString(16).padStart(2,'0')).join('')};
const ktG=(s,w=3)=>`<g stroke="#5b2b3a" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`,ktIcon=s=>`<svg class="kti" viewBox="0 0 64 64" aria-hidden="true">${ktG(s)}</svg>`;
const ktPlate=(y=158,w=92)=>`<ellipse cx="110" cy="${y}" rx="${w}" ry="17" fill="#fff"/><ellipse cx="110" cy="${y-3}" rx="${w*.7}" ry="10" fill="#f3ebe0" stroke="none"/>`;
// 器 {d:絵をかく, s:のせる場所（奥から手前）, f:しあげの場所, z:ふりかける広さ [左,上,右,下], k:大きさ}
const KT_V={
 glass:{d:c=>`<path d="M68 52 78 172q32 10 64 0L152 52Z" fill="#fff" fill-opacity=".65"/><path d="M71 78 79 168q31 8 62 0L149 78q-39 9-78 0Z" fill="${c}"/><g fill="#fff" stroke="none" opacity=".7"><circle cx="92" cy="140" r="4"/><circle cx="122" cy="120" r="3"/><circle cx="108" cy="154" r="3"/><circle cx="130" cy="146" r="4"/></g><path d="M81 96l4 48" stroke="#fff" opacity=".7"/>`,s:[[110,52],[86,66],[134,66]],f:[112,28],z:[78,48,142,84],k:.72},
 cup:{d:c=>`<path d="M160 104q34-6 32 20t-42 24" fill="none" stroke-width="11"/><path d="M160 104q34-6 32 20t-42 24" fill="none" stroke="#fff" stroke-width="5"/><path d="M42 92h128q2 72-40 78H82q-42-6-40-78Z" fill="#fff"/><ellipse cx="106" cy="92" rx="64" ry="19" fill="#fff"/><ellipse cx="106" cy="94" rx="55" ry="14" fill="${c}"/>`,s:[[106,78],[80,86],[132,86]],f:[106,56],z:[62,76,150,100],k:.62},
 stack:{d:c=>ktPlate()+[142,122,102].map(y=>`<rect x="46" y="${y-10}" width="128" height="27" rx="13" fill="${ktMix(c,'#ffe3a6',.35)}"/><path d="M49 ${y-3}q61 14 122 0" stroke="${ktMix(c,'#7a3d1a',.25)}" fill="none"/>`).join(''),s:[[110,78],[78,86],[142,86]],f:[110,50],z:[60,74,160,104],k:.72},
 cake:{d:c=>ktPlate()+`<path d="M46 92v50q64 26 128 0V92Z" fill="#f6d08f"/><path d="M46 112q64 22 128 0v12q-64 22-128 0Z" fill="${c}"/><path d="M46 92q0 14 10 12t12 8 14 0 14 7 14-1 14 1 14-7 13 0 13-8 10-12Z" fill="#fffaf0"/><ellipse cx="110" cy="90" rx="64" ry="18" fill="#fffaf0"/>`,s:[[110,70],[78,80],[142,80]],f:[110,42],z:[60,76,160,104],k:.72},
 pudding:{d:c=>ktPlate()+`<path d="M76 84h68l16 62q-50 18-100 0Z" fill="${ktMix(c,'#ffd877',.55)}"/><path d="M76 84h68l6 24q-8 8-14 0-8 12-18 2-8 10-18 0-8 8-18 0-7 6-12-2Z" fill="#9a5a2c"/><ellipse cx="110" cy="84" rx="34" ry="10" fill="#a9652f"/>`,s:[[110,64],[58,134],[162,134]],f:[110,36],z:[74,76,146,110],k:.64},
 parfait:{d:(c,L)=>`<path d="M92 166h36l10 12H82Z" fill="#fff"/><path d="M104 150h12v18h-12Z" fill="#fff"/><path d="M58 70h104q-4 66-52 84-48-18-52-84Z" fill="#fff" fill-opacity=".7"/>${[0,1,2].map(n=>{const y=78+n*23,w=[46,42,31][n];return`<path d="M${110-w} ${y}h${w*2}q-2 12-${[6,11,16][n]} 21h-${(w-[6,11,16][n])*2}q-${[4,9,14][n]}-9-${[6,11,16][n]}-21Z" fill="${[L[0],'#fffaf0',L[1]||L[0]][n]}" stroke-width="2"/>`}).join('')}`,s:[[110,46],[80,58],[140,58]],f:[112,18],z:[66,40,154,78],k:.78},
 mochi:{d:c=>ktPlate()+`<path d="M26 142q0-34 36-34t36 34q-36 14-72 0ZM122 142q0-34 36-34t36 34q-36 14-72 0Z" fill="${ktMix('#fffaf0',c,.18)}"/><path d="M70 132q0-40 40-40t40 40q-40 18-80 0Z" fill="${ktMix('#fffaf0',c,.1)}"/>`,s:[[110,82],[60,102],[160,102]],f:[110,56],z:[50,92,170,130],k:.66},
 bowl:{d:c=>`<path d="M44 108q2-46 66-46t66 46Z" fill="${ktMix('#ffffff',c,.14)}"/><path d="M70 82q6-5 10-2M96 74q6-5 10-1M128 80q6-4 10 0M84 96q6-4 10 0M118 94q6-4 10 0" fill="none" stroke="#d9c9bb" stroke-width="2"/><path d="M28 106h164q-4 52-50 62H78q-46-10-50-62Z" fill="#7fa9c9"/><path d="M34 122q76 16 152 0" fill="none" stroke="#fff" stroke-width="5"/>`,s:[[110,62],[76,78],[144,78]],f:[110,34],z:[62,64,158,102],k:.72},
 toast:{d:c=>ktPlate(164)+`<path d="M52 152V92Q34 84 42 64q10-18 68-18t68 18q8 20-10 28v60q-58 12-116 0Z" fill="#c98a4b"/><path d="M62 144V90Q46 80 54 68q10-12 56-12t56 12q8 12-8 22v54q-48 9-96 0Z" fill="${ktMix('#ffe9bd',c,.16)}"/>`,s:[[110,82],[82,116],[138,116]],f:[110,112],z:[66,66,154,140],k:.66},
 noodle:{d:c=>`<path d="M26 98h168q-4 58-52 70H78q-48-12-52-70Z" fill="#d9674a"/><path d="M32 114q78 16 156 0" fill="none" stroke="#ffe0c8" stroke-width="5"/><ellipse cx="110" cy="98" rx="84" ry="25" fill="#fff"/><ellipse cx="110" cy="100" rx="74" ry="19" fill="${ktMix('#e9b56c',c,.45)}"/><g fill="none" stroke="#fff6e2" stroke-width="5"><path d="M52 102q14-12 28 0t28 0 28 0 28 0M60 110q14-10 26 0t26 0 26 0 20-2M62 94q14-10 26 0t26 0 26 0"/></g>`,s:[[110,78],[74,90],[146,90]],f:[110,54],z:[50,86,170,112],k:.66},
 pasta:{d:c=>ktPlate(146,98)+`<path d="M44 138q-4-42 40-50 26-18 52 0 44 8 40 50-66 18-132 0Z" fill="${ktMix('#ffe08a',c,.3)}"/><g fill="none" stroke="${ktMix('#c98a2e',c,.35)}" stroke-width="2.5"><path d="M54 132q10-30 48-30t58 28M68 136q10-22 44-22t46 20M78 102q26-16 60-4M92 138q20-16 44 0M60 116q14-18 30-20"/></g>`,s:[[110,78],[76,98],[144,98]],f:[110,50],z:[60,88,160,128],k:.7},
 pizza:{d:c=>`<ellipse cx="110" cy="116" rx="92" ry="58" fill="#e0a257"/><ellipse cx="110" cy="112" rx="78" ry="47" fill="${ktMix('#ef6b4a',c,.2)}"/><path d="M44 112q8-36 40-32 24-16 52 0 36-2 40 30-4 26-32 28-32 20-62 4-34-2-38-30Z" fill="#ffe08a" stroke-width="2"/>`,s:[[110,86],[72,106],[148,106],[90,136],[132,136]],f:[110,112],z:[56,84,164,142],k:.56}};
// 器ごとの盛りつけ {p:切った物を置く場所 [x,y,大きさ], top:こんもりのせる場所, sf:表面 [中心x,y,横,縦], fl:上から見た時のつぶれ方, hot:湯気}
const KT_PL={glass:{on:84,p:[[96,106],[124,126],[100,148],[150,72,1.15]],top:[108,66],sf:[110,79,34,6],fl:1},
 cup:{on:97,p:[[76,94],[136,94],[107,102],[94,86,.9],[124,86,.9]],top:[106,80],sf:[106,94,46,9],fl:.65,hot:[106,50]},
 stack:{on:96,p:[[80,92],[140,92],[110,100],[92,82],[130,82],[46,150,.9],[174,150,.9]],top:[110,78],sf:[110,92,52,9],fl:.8},
 cake:{on:93,p:[[66,88],[154,88],[84,100],[136,100],[110,104],[86,79],[134,79]],top:[110,72],sf:[110,90,52,11],fl:.85},
 pudding:{on:87,p:[[54,144],[166,144],[76,156],[144,156],[110,160],[96,82,.75],[126,82,.75]],top:[110,68],sf:[110,84,30,6],fl:.8},
 parfait:{on:80,p:[[78,66],[142,66],[96,74],[124,74],[94,90,.7],[124,97,.7],[110,117,.65]],top:[110,60],sf:[110,70,42,6],fl:1},
 mochi:{on:96,p:[[60,122],[160,122],[94,104],[126,104],[110,122],[40,142,.8],[180,142,.8]],top:[110,88],sf:[110,102,30,8],fl:.8},
 bowl:{on:69,p:[[74,88],[146,88],[92,74],[128,74],[110,90],[58,101,.9],[162,101,.9],[110,66]],top:[110,66],sf:[110,86,48,14],fl:.85,hot:[110,34]},
 toast:{on:122,p:[[84,90],[136,90],[110,104],[84,122],[136,122],[110,134],[110,80,.9]],top:[110,100],sf:[110,114,38,28],fl:1},
 noodle:{on:104,p:[[66,99],[154,99],[88,108],[132,108],[110,97],[84,89],[138,89]],top:[110,88],sf:[110,100,56,10],fl:.7,hot:[110,56]},
 pasta:{on:90,p:[[76,122],[144,122],[94,108],[128,108],[110,132],[66,138],[154,138],[110,94]],top:[110,86],sf:[110,114,44,20],fl:.85,hot:[110,52]},
 pizza:{on:118,p:[[70,104],[150,104],[94,90],[128,92],[110,112],[80,128],[140,128],[110,140],[54,120],[166,120]],top:[110,106],sf:[110,112,60,32],fl:.75}};
const ktZig=([cx,cy,rx,ry],c,off=0)=>{const w=rx*2/5,d=`M${cx-rx} ${cy+off}`+[...Array(5)].map((_,n)=>`Q${(cx-rx+w*(n+.5)).toFixed(1)} ${(cy+off+(n%2?1:-1)*ry*1.5).toFixed(1)} ${(cx-rx+w*(n+1)).toFixed(1)} ${cy+off}`).join('');return`<path d="${d}" fill="none" stroke="#5b2b3a" stroke-width="9.5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`};
function ktDish({i:_i,...r}){r.i=[..._i].sort();const B=KT_BASE[r.b],V=KT_V[B[3]],Q=KT_PL[B[3]],L=r.i.map(x=>KT_ING[x][2]),drink=B[0]==='drink',c=!L.length?B[4]:drink?ktMix(B[4],L[0],{matcha:.15,cocoa:.15,tea:.3}[r.b]||.55):ktMix(B[4],L.reduce((a,x,n)=>n?ktMix(a,x,1/(n+1)):x),.6),
  at=([x,y],k,s,rot=0,fl=1)=>`<g transform="translate(${x} ${y}) scale(1 ${fl}) rotate(${rot}) scale(${k}) translate(-32 -32)">${ktG(s)}</g>`;
  const T=r.recipe&&window.KT_ART?.[r.recipe];let o=T?T[0]:V.d(c,L.length?L:['#fffaf0']),high=false,seat=null;
  if(!T&&r.i.length){const of=t=>r.i.filter(x=>KT_CUT[x][0]===t),P=of('p'),M=of('m'),S=of('s'),turn=n=>ktHash(r.b+r.i.join()+n)%51-25;
    S.forEach((x,n)=>{o+=ktZig(Q.sf,KT_CUT[x][1],(n-(S.length-1)/2)*Q.sf[3]*1.3);if(B[3]==='glass')o+=`<path d="M${78+n*22} 80v${22+n*6}M${132-n*16} 80v${34-n*5}" fill="none" stroke="${KT_CUT[x][1]}" stroke-width="5" stroke-linecap="round"/>`});
    const used={};if(P.length)o+=Q.p.map(([x,y,k=1],n)=>({x,y,k,n,id:P[n%P.length]})).filter(a=>(used[a.id]=(used[a.id]||0)+1)<=(KT_CUT[a.id][2]||99)).sort((a,b)=>a.y-b.y).map(a=>at([a.x,a.y],.56*a.k*(P.length===1&&Q.p.length>6?1.05:1),KT_CUT[a.id][1],turn(a.n),Q.fl)).join('');
    // こんもりのせる物は、まん中に。2つ以上なら、よこに並べる
    M.forEach((x,n)=>{const d=(n-(M.length-1)/2)*38,k=M.length>1?.68:.86,X=Q.top[0]+d,Y=Q.top[1]+Math.abs(d)*.12;o+=at([X,Y],k,KT_CUT[x][1]);high=true;if(n===(M.length-1)>>1)seat=[X,Y+(KT_SEAT[x]-32)*k]})}
  const F=r.f&&(!T||T[2])&&KT_FIN[r.f];if(F){const[x,y,X,Y]=T?T[2]:V.z,h=n=>ktHash(r.f+n)%1000/1000,C=F[5].split(' ');
    if(F[4]==='icon'){const k=V.k*.84,[sx,sy]=T?T[1]:seat||[Q.top[0],Q.on];o+=`<ellipse cx="${sx}" cy="${sy}" rx="${(17*k).toFixed(1)}" ry="${(5*k).toFixed(1)}" fill="#5b2b3a" opacity=".22" stroke="none"/>`+at([sx,sy-(F[7]-32)*k],k,F[6])}
    else if(F[4]==='dots')o+=`<g stroke="#5b2b3a" stroke-width="${r.f==='sugar'?.8:1.2}">${Array.from({length:22},(_,n)=>`<circle cx="${(x+(X-x)*h('x'+n)).toFixed(1)}" cy="${(y+(Y-y)*h('y'+n)).toFixed(1)}" r="${r.f==='konpei'?4:r.f==='goma'?2.2:2.8}" fill="${C[n%C.length]}"/>`).join('')}</g>`;
    else o+=ktZig([(x+X)/2,(y+Y)/2,(X-x)/2,(Y-y)*.25],C[0])}
  if(!T&&Q.hot){const[x,y]=Q.hot,up=high?-14:0;o+=`<g fill="none" stroke="#c9b3a6" stroke-width="3" opacity=".8">${[-44,44].map(d=>`<path d="M${x+d} ${y+14+up}q-8-8 0-15t0-15"/>`).join('')}</g>`}
  return`<svg class="ktd" viewBox="0 0 220 190" aria-hidden="true">${ktG(o)}</svg>`}
// ---- 記録。作った料理は200品まで（お気に入りは消えない）
function ktKeep(s,k,at){const i=s.dish.findIndex(x=>x.k===k),x=i<0?{k,n:0,at}:s.dish.splice(i,1)[0];x.n++;x.at=at;s.dish.unshift(x);while(s.dish.length>200){const j=s.dish.findLastIndex(x=>!x.fav);if(j<1)break;s.dish.splice(j,1)}return i<0}
// 差し入れのごほうび。その日の1品目 +10、2品目 +5、3品目からは +2。ひらめきレシピは、はじめて作った時に +10
const ktPay=(s,day)=>[10,5][s.ledger['cook:'+day]||0]||2;
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  Object.assign(P,{pot:'<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3ZM2.500 12H5M19 12h2.500M7 7h10M12 7V4.500"/>'.replaceAll('.500','.5')});
  let ck={k:'drink',b:'',i:[],f:'',s:1},R=null,line='',ztab='rec',zn=40,fed=false;
  const ing=()=>ck.i.filter(Boolean),found=()=>KT_RECIPES.filter(r=>S.ledger['rc:'+r[0]]).length;
  const tile=(a,on,s,n,x='')=>`<button class="ktt" data-a="${a}" aria-pressed="${on}"${x}>${s}<span>${n}</span></button>`;
  const baseSvg=b=>ktDish({b,i:[],f:''});
  const counter=(h,c='')=>`<div class="ktc ${c}"><svg class="ktw" viewBox="0 0 360 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><rect width="360" height="200" fill="#dff0e6"/><path d="M0 40h360M0 80h360M0 120h360M40 0v40M120 0v40M200 0v40M280 0v40M80 40v40M160 40v40M240 40v40M320 40v40M40 80v40M120 80v40M200 80v40M280 80v40M0 160h360M80 120v40M160 120v40M240 120v40M320 120v40" stroke="#c9e2d4" stroke-width="3"/></svg>${h}</div>`;
  const STEP=[['土台',()=>ck.b&&KT_BASE[ck.b][1]],['材料',()=>ing().length?`${ing().length}/3こ`:''],['しあげ',()=>ck.f&&KT_FIN[ck.f][0]]],ready=()=>ck.b&&ing().length&&ck.f;
  function kitchen(keep){const need=!ck.b?'土台をえらんでね':!ing().length?'材料を、1こ以上えらんでね':!ck.f?'しあげをえらんでね':'';
    const body=ck.s===1?`<div class="chips ktk">${KT_KIND.map(([k,n])=>`<button data-a="ktkind:${k}" aria-pressed="${ck.k===k}">${n}</button>`).join('')}</div><div class="ktg b">${Object.entries(KT_BASE).filter(([,b])=>b[0]===ck.k).map(([k,b])=>tile('ktb:'+k,ck.b===k,baseSvg(k),b[1])).join('')}</div>`
      :ck.s===2?[['a','くだもの・あまいもの'],['b','おかず・やさい・からいもの']].map(([g,n])=>`<h2>${n}</h2><div class="ktg">${Object.entries(KT_ING).filter(([,x])=>x[0]===g).map(([k,x])=>tile('kti:'+k,ck.i.includes(k),ktIcon(x[6]),x[1])).join('')}</div>`).join('')
      :`<div class="ktg">${Object.entries(KT_FIN).map(([k,x])=>tile('ktf:'+k,ck.f===k,ktIcon(x[6]),x[0])).join('')}</div>`;
    open(top_('キッチン',`<button class="btn sm" data-a="ktzukan">${ic('book')}図鑑</button>`)+counter(ck.b?ktDish({b:ck.b,i:ing(),f:ck.f}):`<div class="ktm">${mascot()}</div><p class="ktb">なにを作るの？</p>`,ck.b?'':'e')
    +`<div class="kts" role="group" aria-label="つくる順番">${STEP.map(([n,v],i)=>`<button data-a="ktstep:${i+1}" aria-current="${ck.s===i+1?'step':'false'}"><b>${i+1} ${n}</b><small>${v()||'まだ'}</small></button>`).join('')}</div>${body}
    <div class="ktx"><button class="btn" data-a="ktrnd">おまかせ</button>${ck.s<3?`<button class="btn pri" data-a="ktstep:${ck.s+1}" ${ck.s===1&&!ck.b||ck.s===2&&!ing().length?'disabled':''}>つぎへ</button>`:`<button class="btn pri" data-a="ktgo" ${ready()?'':'disabled'}>${ic('pot')}つくる！</button>`}<small>${ck.s===2?'3こまで。むずかしい組み合わせも、ためしてみてね':ck.s===3&&need?need:''}</small></div>`,{keep,cls:'kt'})}
  const bars=r=>`<div class="ktr">${[...KT_TASTE.map((n,i)=>[n,r.taste[i],KT_TC[i]]),['びっくり度',r.wow,'#a77bd6']].map(([n,v,c])=>`<span>${n}</span><i class="bar"><i style="width:${v}%;background:${c}"></i></i>`).join('')}</div>`;
  const stamp=r=>`<span class="ktp t${r.tier}">${r.tier===5?'★ ':''}${KT_T[r.tier]}</span>`;
  function cook(){const key=ktKey(ck.b,ing(),ck.f);R=ktCook(key);if(!R)return;fed=false;line='';
    open(`<div class="ktpot"><svg viewBox="0 0 200 170" aria-hidden="true">${ktG(`<g class="lid"><path d="M44 70q0-26 56-26t56 26Z" fill="#f2a5b5"/><circle cx="100" cy="38" r="8" fill="#ffd95e"/></g><path d="M36 72h128l-8 70q-56 18-112 0Z" fill="var(--ac)"/><path d="M36 84H16v16h22M164 84h20v16h-22" fill="#c48a55"/>`,5)}</svg></div><h2 role="status">ことこと…</h2>`,{mid:1,cls:'kt'});setTimeout(()=>{if(!$('.ktpot'))return;result()},calm.matches?200:1500)}
  function result(){const isNew=ktKeep(S,R.key,dayKey()),first=R.recipe&&!S.ledger['rc:'+R.recipe];save();
    open(`${first?'<p class="ktn">あたらしい ひらめき！</p>':isNew?'<p class="ktn s">はじめての料理</p>':''}<div class="ktbig t${R.tier}">${ktDish(R)}</div>${stamp(R)}<h1 class="ktname">${phr(R.name)}</h1><p>${phr(R.desc)}</p><p class="sub">${R.mats.join('・')}</p>${bars(R)}<button class="btn pri wide" data-a="ktfeed">${ic('heart')}${esc(nm())}に差し入れる</button><button class="btn wide" data-a="ktback">材料をえらび直す</button>`,{mid:1,cls:'reward kt'});if(R.tier>3)burst(innerWidth/2,innerHeight*.35,R.tier===5?36:14);else act($('.ktbig'),'sway')}
  function feed(){if(!R||fed)return;fed=true;const p=pers(),say=KT_SAY[p]||KT_SAY.genki,t=ktTop(R),fav=R.tier>2&&R.recipe!=='bigjiken'&&t>=0&&t===ktFav(S.comp,p),k=R.recipe==='bigjiken'?'x':R.tier>3?'b':R.tier===3?'g':R.tier===2?'o':'x';line=fill(pick(fav?say.f:say[k]));
    open(`<div class="ktf"><div class="ktm" id="ktm">${mascot()}</div><div class="ktfd" id="ktfd">${ktDish(R)}</div></div><p class="ktl" id="ktl" aria-live="polite">いただきます！</p><div id="ktdone"></div>`,{mid:1,cls:'reward kt'});
    const q=calm.matches?60:520,m=$('#ktm'),d=$('#ktfd'),me=R;let i=0;const bite=()=>{if(!m.isConnected)return;if(i<3){i++;act(m,'nod');d.style.transform=`translateY(-${i*7}%) scale(${[1,.72,.44,0][i]})`;$('#ktl').textContent='もぐもぐ'+'…'.repeat(i);return setTimeout(bite,q)}eat(me,fav,k)};setTimeout(bite,q*1.4)}
  function eat(r,fav,k){const day=dayKey(),n=ktPay(S,day),q='cook:'+day,L=S.ledger;L[q]=(L[q]||0)+1;L.cook=(L.cook||0)+1;let g=merge(gain({coins:n}),capXP('cook',5,15));const nw=r.recipe&&!L['rc:'+r.recipe];if(nw)g=merge(g,gain({key:'rc:'+r.recipe,coins:10}));const ff=fav&&!L['taste:'+S.comp];if(ff)L['taste:'+S.comp]=1;save();hud();
    act($('#ktm'),{b:'jump',g:'hop2',o:'tilt',x:'shake'}[k],'bg'.includes(k));if('bg'.includes(k))burst(innerWidth/2,innerHeight*.3,k==='b'?24:10);$('#ktl').textContent=line;window.voSay?.(line);
    $('#ktdone').innerHTML=`<p class="jwg">${coin}<b>+${g.coins}</b></p>${nw?`<p class="sub">ひらめきレシピ「${esc(r.name)}」を見つけました（${found()}/${KT_RECIPES.length}）</p>`:''}${ff?`<p class="sub">${esc(nm())}の好きな味は「${KT_TASTE[ktTop(r)]}」みたい！</p>`:''}<div class="two"><button class="btn" data-a="ktshot">${ic('img')}画像にする</button><button class="btn pri" data-a="ktnew">もう1品つくる</button></div><button class="btn wide" data-a="ktzukan">図鑑を見る</button>`;if(g.up.length)reward({...g,coins:0,xp:0})}
  // ---- 図鑑
  function zukan(keep){const F=found();open(top_('料理図鑑',`<button class="btn sm" data-a="ktnew">${ic('pot')}つくる</button>`)+`<div class="chips"><button data-a="ktz:rec" aria-pressed="${ztab==='rec'}">ひらめき ${F}/${KT_RECIPES.length}</button><button data-a="ktz:all" aria-pressed="${ztab==='all'}">作った料理 ${S.dish.length}</button></div>`
    +(ztab==='rec'?`<p class="sub">とくべつな組み合わせで作れる料理です。「？」を押すと、ヒントが出ます。</p><div class="ktg z">${KT_RECIPES.map(r=>S.ledger['rc:'+r[0]]?tile('ktsee:'+r[0],false,ktDish(rec(r)),esc(r[1]).replace(/[ぁ-ん・](?=[ァ-ヶ一-龠])/g,'$&<wbr>')):tile('kthint:'+r[0],false,'<b class="ktq">？</b>','？？？')).join('')}</div>`
    :S.dish.length?`<p class="sub">新しい順に、200品まで残ります。ハートをつけた料理は消えません。</p><div class="ktll">${S.dish.slice(0,zn).map(x=>{const r=ktCook(x.k);return r?`<div class="note"><button class="ktli" data-a="ktopen:${x.k}">${ktDish(r)}<span><strong>${esc(r.name)}</strong><small>${KT_T[r.tier]}・${x.n}回</small></span></button><button class="hb" data-a="ktlike:${x.k}" aria-pressed="${!!x.fav}" aria-label="${esc(r.name)}をお気に入りにする">${ic('heart')}</button></div>`:''}).join('')}</div>${S.dish.length>zn?'<button class="btn wide" data-a="ktmore">もっと見る</button>':''}`:guide('まだなにもないよ。はじめての一品、たのしみ！','hop2'))
    +`<p class="sub">${S.ledger['taste:'+S.comp]?`${esc(nm())}の好きな味：${KT_TASTE[ktFav(S.comp,pers())]}`:ktFav(S.comp,pers())>=0?`${esc(nm())}の好きな味は、まだひみつ。いろいろ差し入れてみてね。`:''}</p>`,{keep,cls:'kt'})}
  const rec=r=>ktCook(ktKey(r[2],r[3].split(' '),r[4]||S.dish.map(x=>x.k.split('.')).find(k=>k[0]===r[2]&&k[1]===r[3].split(' ').sort().join('-')&&ktCook(k.join('.'))?.recipe===r[0])?.[2]||Object.keys(KT_FIN).find(f=>KT_FIN[f][1][KT_KIND.findIndex(k=>k[0]===KT_BASE[r[2]][0])]>=1)));
  const see=r=>{R=r;line='';open(top_('料理図鑑')+`<div class="ktbig t${r.tier}">${ktDish(r)}</div>${stamp(r)}<h2 class="ktname">${phr(r.name)}</h2><p>${phr(r.desc)}</p><p class="sub">${r.mats.join('・')}</p>${bars(r)}<button class="btn pri wide" data-a="ktagain">${ic('pot')}この料理を、もう一度つくる</button><div class="two"><button class="btn" data-a="ktshot">${ic('img')}画像にする</button><button class="btn" data-a="ktzukan">図鑑へ</button></div>`,{cls:'kt ktsee'})};
  // ---- 画像。お料理カード
  const svgImg=async s=>{const i=new Image;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="880" height="760" '));await i.decode();return i};
  async function card(r,t){await document.fonts.load('800 40px "M PLUS Rounded 1c"',r.name+r.desc+t+KT_T.join('')).catch(()=>{});const W=1200,H=1200,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),ft=(n,w=800)=>x.font=`${w} ${n}px "M PLUS Rounded 1c",sans-serif`,box=(a,b,w,h,q,f)=>{x.beginPath();x.roundRect(a,b,w,h,q);x.fillStyle=f;x.fill()};
    const wrap=(s,w)=>{const o=[''];for(const ch of s){if(x.measureText(o.at(-1)+ch).width>w&&!/[、。！？」…]/.test(ch))o.push('');o[o.length-1]+=ch}return o};
    x.fillStyle='#ffe9c9';x.fillRect(0,0,W,H);x.fillStyle='#fff3dd';for(let i=0;i<12;i++)for(let j=0;j<12;j++)if((i+j)%2)x.fillRect(i*100,j*100,100,100);box(50,50,1100,1100,56,'#fffdf8');x.lineWidth=8;x.strokeStyle='#f0b860';x.stroke();
    const g=x.createRadialGradient(600,360,20,600,360,360);g.addColorStop(0,['','#e6dcf2','#dceef2','#fff0c4','#ffe3b0','#ffd9e6'][r.tier]);g.addColorStop(1,'#fffdf800');x.fillStyle=g;x.fillRect(180,70,840,620);x.drawImage(await svgImg(ktDish(r)),280,76,640,553);
    x.textAlign='center';const T=(r.tier===5?'★ ':'')+KT_T[r.tier];ft(36);const tw=x.measureText(T).width+64;box(600-tw/2,636,tw,62,31,['','#8b6aa8','#4f8ea1','#c98318','#d9662c','#d23f6e'][r.tier]);x.fillStyle='#fff';x.fillText(T,600,680);
    x.fillStyle='#4a2c36';let n=62,L;do{ft(n);L=wrap(r.name,1000);n-=4}while(L.length>2&&n>40);let y=L.length>1?764:790;for(const l of L){x.fillText(l,600,y);y+=n+14}ft(32,700);x.fillStyle='#7a5a63';const D=wrap(r.desc,960).slice(0,3);y=Math.max(y,856);for(const l of D){x.fillText(l,600,y);y+=44}
    if(t){x.textAlign='left';ft(34);const S_=wrap(`${nm()}「${t}」`,900).slice(0,2);box(130,1010,940,S_.length*46+34,30,'#ffefd2');x.fillStyle='#4a2c36';S_.forEach((l,i)=>x.fillText(l,162,1060+i*46))}
    x.textAlign='center';ft(24,700);x.fillStyle='#a78a70';x.fillText('そだててマスコット！ のキッチン',600,1134);return c}
  const set=r=>{ck={k:r.kind,b:r.b,i:[...r.i],f:r.f,s:3}};
  TOOLS.push(['相棒とあそぶ',[['kitchen','pot','キッチン']]]);
  Object.assign(A,{kitchen(){kitchen()},ktnew(){ck={k:ck.k,b:'',i:[],f:'',s:1};kitchen()},ktback(){kitchen()},ktkind(k){ck.k=k;if(ck.b&&KT_BASE[ck.b][0]!==k)ck.b='';kitchen(1)},
    ktb(b){ck.b=b;kitchen(1)},ktstep(n){ck.s=+n;kitchen()},ktf(f){ck.f=ck.f===f?'':f;kitchen(1)},
    kti(k){if(ck.i.includes(k))ck.i=ck.i.filter(x=>x!==k);else if(ck.i.length>2)return toast('材料は3こまでだよ','えらんだ物を押すと、はずせるよ','tilt');else ck.i.push(k);kitchen(1)},
    ktrnd(){const B=Object.keys(KT_BASE),I=Object.keys(KT_ING),K=Object.keys(KT_FIN);const b=pick(B),k=KT_KIND.findIndex(x=>x[0]===KT_BASE[b][0]),wild=Math.random()<.3,ok=wild?I:I.filter(x=>KT_ING[x][3][k]>0),fs=wild?K:K.filter(x=>KT_FIN[x][1][k]>0),i=new Set;const n=1+Math.floor(Math.random()*3);while(i.size<n)i.add(pick(ok));ck={k:KT_BASE[b][0],b,i:[...i],f:pick(fs),s:3};kitchen()},
    ktgo(){if(ready())cook()},ktfeed(){feed()},ktzukan(){zukan()},ktz(t){ztab=t;zn=40;zukan()},ktmore(){zn+=40;zukan(1)},
    ktsee(id){see(rec(KT_RECIPES.find(r=>r[0]===id)))},ktopen(k){const r=ktCook(k);if(r)see(r)},ktagain(){if(R){set(R);kitchen()}},
    kthint(id){const r=KT_RECIPES.find(r=>r[0]===id);open(top_('レシピのヒント')+guide(r[5],'nod')+`<div class="two"><button class="btn" data-a="ktzukan">図鑑へ</button><button class="btn pri" data-a="ktnew">${ic('pot')}ためしてみる</button></div>`,{cls:'kt'})},
    ktlike(k){const x=S.dish.find(x=>x.k===k);if(!x)return;if(x.fav)delete x.fav;else x.fav=true;save();zukan(1)},
    ktshot(){if(!R)return;const r=R,t=line;postSheet({title:'お料理カード',name:`お料理_${r.name}_${dayKey()}`.replace(/[\\/:*?"<>|]/g,''),text:()=>[`🍳「${pSafe(r.name)}」を作りました！\n判定は……『${KT_T[r.tier]}』${t?`\n${pSafe(nm())}「${pSafe(t)}」`:''}`,'#そだマス'+(S.ptag&&S.ptag!=='#そだマス'?' '+S.ptag:'')].join('\n\n'),make:async()=>[await card(r,t)]})}});
  if(S.ready)render(1);
})();
