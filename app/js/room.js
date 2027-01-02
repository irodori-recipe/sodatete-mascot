// お部屋の家具（木のカフェ風）。絵は img/room/ にあり、400×480 のお部屋に [絵の名前, 出るレベル, x, y, 幅, 高さ, 床の影の幅] で置く。並びは奥から手前
const WOOD=[['window',1,140,106,120,114],['frame',8,42,163,54,70.4],['mobile',85,290,30,72,75.4],['trophy',55,284,147,100,45.8],['lamp',3,84,193,52,163.3,40],['plant',12,8,220,82,142.8,56],['shelf',18,298,194,88,165.7,88],['sofa',27,65,258,270,121.3,262],['rug',15,50,410,300,65.2],['cushion',15,80,404,60,37,52],['table',2,264,293,104,93.4,66],['snack',48,284,274,64,32.5]];
// ROOM_TEST の間は、ためす端末だけに出す
const roomOn=()=>{if(!window.ROOM_TEST)return true;try{return localStorage.getItem('sodatete-app-test')==='1'}catch{return false}};
const woodSrc=k=>`img/room/wood-${k}.webp`;
// ZIPで受け取った家具の絵の場所（js/roomzip.js が入れる）と、夜も暗くしない窓の外
const RMSRC={},RMLIT=new Set,rmSrc=id=>RMSRC[id]||`img/room/${id}.webp`;
// 描き直すたびにちらつかないよう、先に読みこんでおく
const woodPics=typeof Image!=='undefined'&&roomOn()?WOOD.map(([k])=>{const i=new Image();i.src=woodSrc(k);return i}):[];
// ---- 模様がえ。S.deco は {置く場所: 家具の番号}。'off' はしまう。何も選んでいなければ、はじめからの木のカフェ風
// 家具の絵の縦横の比（横÷縦）。窓は、ガラスの場所 [左, 上, 右, 下] も
const RMP={bed:2.07,sofa:2.27,shelf:.524,table:1.115,snack:2,plant:.569,lamp:.311,rug:4.81,cushion:1.628,frame:.765,trophy:2.227,mobile:.953};
// ZIPの家具の比は、絵の大きさから js/roomzip.js が入れる
const RMR={'studio-frame':.802,'studio-mobile':.987};
const RMW={'sweets-window':[1.053,.1333,.109,.8643,.8221],'studio-window':[1.037,.134,.1037,.866,.8571]};
// はじめから選べるもの
const RMFREE=[{id:'wall-cafe',slot:'wall',name:'カフェの壁'},{id:'wall-color',slot:'wall',name:'アプリの色の壁'},{id:'floor-cafe',slot:'floor',name:'ヘリンボーンの床'},{id:'floor-plank',slot:'floor',name:'木の板の床'}];
// ベッド。ソファの場所に、ソファのかわりに置ける。木のベッドははじめから、テーマのベッドはソファといっしょにもらえる
const RMBED=[{id:'wood-bed',slot:'sofa',name:'木のベッド'},{id:'sweets-bed',slot:'sofa',pack:'sweets',name:'いちごクリームのベッド'},{id:'studio-bed',slot:'sofa',pack:'studio',name:'黒いレザーのベッド'}];
const isBed=id=>/-bed$/.test(id);
// 深夜（23時〜4時）に、2Dのお部屋にベッドがある時は、相棒がベッドで寝る。お部屋と同じ 400×480 のわくに、相棒 → ふとん → 手前の家具 の順に重ねる
const abed=()=>roomOn()&&slot()==='late'&&isBed(rmNow().sofa||'');
const roomBed=m=>{const D=rmNow(),b=D.sofa.slice(0,-4),dk=mode()==='dark',L=`viewBox="0 0 400 480" aria-hidden="true"${dk?' style="filter:brightness(.86)"':''}`;
  return`<div class="abed">${m}<svg ${L}><image class="q" href="${rmSrc(b+'-quilt')}" x="138" y="226" width="194" height="126"/>${roomWood(level(),D,0,1)}</svg><i>z</i><i>z</i><i>z</i></div>`};
const RMDEF={wall:'wall-cafe',floor:'floor-cafe'};
// 壁：うすい太めのしま＋腰壁。[地, しま, 腰壁, 腰壁の線, 見切り, 見切りの線, 上からたれるクリーム]
const RMWALL={'wall-cafe':['#faf3e2','#f7eed9','#d3dac0','#b7c19e','#f1e3c4','#b7c19e'],'sweets-wall':['#fdf0ee','#fbe8e6','#f3d5cf','#e8bfb8','#fffaf2','',1],'studio-wall':['#dfe1e5','#d9dbe0','#aeb3bd','#969ca8','#4a4e58','#969ca8']};
// 床：[絵, 巾木の色, 巾木の線]
const RMFLOOR={'floor-cafe':['floor-wood','#e8cda8','#5c2a12'],'sweets-floor':['floor-biscuit','#f3d9b0','#8a4b22'],'studio-floor':['','#c9ccd2','#5a5d66']};
const rmAll=typeof ALL!=='undefined'&&ALL; // 動作チェック用（core.js）
// 知らない番号の家具は、記録には残し、置くのはお休みにする（絵がないため）
const rmHas=id=>isBed(id)?RMBED.some(b=>b.id===id&&(!b.pack||rmHas(b.pack+'-sofa'))):RMFREE.some(f=>f.id===id)||FURN.some(f=>f.id===id&&(f.zip||rmAll||typeof S!=='undefined'&&(S?.furn||[]).includes(id)));
const rmNow=()=>{const d=typeof S!=='undefined'&&S?.deco||{};return Object.fromEntries(Object.entries(d).filter(([,v])=>v==='off'||rmHas(v)))};
let rmN=0;
function rmWall(id){const w=RMWALL[id];if(!w)return'';const[A,B,Q,L,H,E,cream]=w;let o=`<path d="M-900 -900H1300V350H-900Z" fill="${A}"/><path d="`;for(let x=-900;x<1300;x+=80)o+=`M${x} -900h40V240h-40Z`;o+=`" fill="${B}"/><path d="M-900 238H1300V350H-900Z" fill="${Q}"/><path d="`;for(let x=-873;x<1300;x+=74)o+=`M${x} 258h58v78h-58Z`;
  return o+`" fill="none" stroke="${L}" stroke-width="1.6" stroke-linejoin="round"/>`+(cream?`<path d="M-900 228H1300V242${'a12.500 11 0 0 1-25 0'.replace('.500','.5').repeat(88)}Z" fill="${H}"/>`:`<path d="M-900 233H1300V242H-900Z" fill="${H}"/><path d="M-900 233H1300M-900 242H1300" stroke="${E}" stroke-width="1.4"/>`)}
function rmFloor(id,n,F,Y,joints){const f=RMFLOOR[id];if(!f)return`<path d="M-900 355H1300V480H-900Z" fill="${F[0]}"/><path d="M-900 373H1300M-900 396H1300M-900 426H1300${joints}" fill="none" stroke="${F[1]}" stroke-width="2"/><path d="M-900 345H1300V356H-900Z" fill="${F[2]}"/><path d="M-900 345H1300M-900 356H1300" stroke="#5c2a12" stroke-opacity=".55" stroke-width="2"/>`;
  let o;if(f[0])o=`<pattern id="rmf${n}" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="translate(0 355) scale(1 .42)"><image href="${rmSrc(f[0])}" width="150.3" height="150.3" preserveAspectRatio="none"/></pattern><path d="M-900 355H1300V482H-900Z" fill="url(#rmf${n})"/>`;
  else{const R=[355,370,390,416,450,482],C=['#8b8a8f','#918f94','#89888d','#908e93','#8a898e'];let j='';o='';for(let i=0;i<5;i++){o+=`<path d="M-900 ${R[i]}H1300V${R[i+1]}H-900Z" fill="${C[i]}"/>`;j+=`M-900 ${R[i+1]}H1300`;for(let x=-900+i*97%230;x<1300;x+=230)j+=`M${x} ${R[i]}V${R[i+1]}`}o+=`<path d="${j}" stroke="#77767c" stroke-width="1.2"/>`}
  return o+`<path d="M-900 345H1300V356H-900Z" fill="${f[1]}"/><path d="M-900 345H1300M-900 356H1300" stroke="${f[2]}" stroke-opacity=".55" stroke-width="2"/>`}
// put は [番号, レベル, x, y, 幅, 高さ, 影]。テーマの家具は、同じ場所に、比をくずさず置く
function rmBox(id,[k,,x,y,w,h]){const nxNew=typeof nxOn==='function'&&nxOn();if(isBed(id)){const r=RMR[id]||RMP.bed;x-=8;w+=16;y=y+h-w/r;h=w/r}const r=isBed(id)?RMR[id]||RMP.bed:RMW[id]?.[0]||RMR[id]||RMP[k];if(nxNew&&k==='sofa'&&!isBed(id)&&r<2){const H=Math.min(w/r,h*1.2);y+=h-H;h=H} // 背の高いソファは、小さくなりすぎないように上へのばす
  if(nxNew&&k==='table'&&RMR[id]>1.2){x-=w*.075;w*=1.15} // 横に広いテーブルは、低くなりすぎないように少し大きく
  const W=Math.min(w,h*r),H=W/r;return[x+(w-W)/2,k==='mobile'?y:['window','frame','trophy'].includes(k)?y+(h-H)/2:y+h-H,W,H]}
// 2階（up）・サブルーム（den）で選んだ家具。3Dだけ
const rmUp=(k='up')=>Object.fromEntries(Object.entries(typeof S!=='undefined'&&S?.room3?.[k]?.deco||{}).filter(([,v])=>rmHas(v)));
function roomWood(lv,D=rmNow(),tap,front){
  const nt=['evening','late'].includes(slot()),dk=mode()==='dark',has=n=>rmAll||lv>=n,on=(k,n)=>D[k]?D[k]!=='off':has(n),N=++rmN,own=k=>D[k]&&D[k]!=='off'?D[k]:'',wall=own('wall')||RMDEF.wall,cool=wall==='studio-wall',F=dk?['#7a573d','#6b4a33','#8a6446']:['#dcba90','#cfa97c','#e8cda8'];
  const P=[[165,127,1.5],[181,142,1.1],[172,153,2],[190,126,1.8],[211,130,1.2],[209,152,1.7],[236,155,1.3],[166,170,1.3],[184,174,2],[173,190,1.6],[191,193,1.1],[212,171,2],[231,168,1.3],[222,185,1.6],[238,192,1.1],[208,195,1.3]];
  const stars=n=>P.slice(0,n).map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe9a3"/>`).join(''),cloud=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff"><circle cx="-9" cy="0" r="6"/><circle cx="0" cy="-4" r="8"/><circle cx="9" cy="0" r="6"/><rect x="-15" y="-1" width="30" height="7" rx="3.5"/></g>`,twk=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2Z" fill="#fffbe0"/>`;
  const Y=[355,373,396,426,480];let joints='';for(let r=0;r<4;r++)for(let x=-880+r*47;x<1300;x+=128+r*16)joints+=`M${x} ${Y[r]}V${Y[r+1]}`;
  const sky=nt?`<circle cx="227" cy="137" r="9" fill="#fff2b8"/>${stars(has(40)?16:5)}`:cloud(177,141,.95)+cloud(226,186,.8)+(has(40)?twk(212,129,.5)+twk(236,143,.36)+twk(168,176,.4)+twk(187,192,.5):'');
  const nxNew=typeof nxOn==='function'&&nxOn();
  const put=t=>{const[k,n,x,y,w,h,s]=t,id=own(k);if(!on(k,n))return'';const[X,Y0,W,H]=id?rmBox(id,t):[x,y,w,h],tb=nxNew&&k==='snack'&&own('table'),Yy=Y0+(tb?rmBox(tb,WOOD[10])[1]-WOOD[10][3]:0),art=id.startsWith('art-'),mono=art&&FURN.find(f=>f.id===id)?.pack==='studio',st=id.startsWith('studio')?'#26222a':'#5c2a12',q=v=>Math.round(v*10)/10;
    return(tap?`<g data-a="rm:${k}" style="cursor:pointer">`:'')+(s?`<ellipse cx="${x+w/2}" cy="${y+h-3}" rx="${s/2}" ry="${s>200?8:5}" fill="#3a2010" opacity=".18"/>`:'')+(k==='mobile'?`<path d="M${x+12} -40V${y+4}M${x+w-12} -40V${y+4}" stroke="${st}" stroke-width="1.6"/>`:'')
    +(art?`<rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" rx="4" fill="${mono?'#c3c6cd':'#d99a55'}" stroke="${mono?'#26222a':'#5c2a12'}" stroke-width="2"/><image href="${rmSrc(id)}" x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" preserveAspectRatio="xMidYMid slice"/><rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" rx="1.5" fill="none" stroke="${mono?'#26222a':'#5c2a12'}" stroke-width="1.4"/>`:`<image href="${id?rmSrc(id):woodSrc(k)}" x="${q(X)}" y="${q(Yy)}" width="${q(W)}" height="${q(H)}"/>`)+(tap?'</g>':'')};
  if(front)return WOOD.slice(10).map(put).join('');
  // 窓の外。ガラスの場所は窓ごとにちがう。夜は、絵を青く暗くする
  const wt=WOOD[0],wid=own('window'),[wx,wy,ww,wh]=wid?rmBox(wid,wt):[140,106,120,114],g=RMW[wid]||[0,.117,.096,.883,.886],gx=wx+g[1]*ww-1,gy=wy+g[2]*wh-1,gw=(g[3]-g[1])*ww+2,gh=(g[4]-g[2])*wh+2,out=own('out');
  const glass=`<clipPath id="rmc${N}"><path d="${g[5]===2?`M${gx} ${gy+gh/2}a${gw/2} ${gh/2} 0 1 1 ${gw} 0a${gw/2} ${gh/2} 0 1 1 ${-gw} 0Z`:g[5]?`M${gx} ${gy+gh}V${gy+gw*.42}A${gw/2} ${gw*.42} 0 0 1 ${gx+gw} ${gy+gw*.42}V${gy+gh}Z`:`M${gx} ${gy}h${gw}v${gh}h${-gw}Z`}"/></clipPath><g clip-path="url(#rmc${N})">${out?`<image href="${rmSrc(out)}" x="${gx}" y="${gy}" width="${gw}" height="${gh}" preserveAspectRatio="xMidYMid slice"/>${nt&&!RMLIT.has(out)?`<path d="M${gx} ${gy}h${gw}v${gh}h${-gw}Z" fill="#16204f" opacity=".58"/>`:''}`:`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="${nt?'#28356b':'#a9dcf5'}"/>${sky}`}</g>`;
  // オーラは、ソファの後ろから光らせる（家具の色が白くならないように）
  const au=has(75)?`<radialGradient id="au${N}"><stop offset=".25" stop-color="${cool?'#cdeaf7':'#ffe39a'}" stop-opacity="${cool?.7:.85}"/><stop offset="1" stop-color="${cool?'#cdeaf7':'#ffe39a'}" stop-opacity="0"/></radialGradient><circle cx="200" cy="270" r="170" fill="url(#au${N})" pointer-events="none"/>`:'';
  return `<svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true"${dk?' style="filter:brightness(.86)"':''}>
  ${tap?'<g data-a="rm:wall" style="cursor:pointer"><path d="M-900 -900H1300V350H-900Z" fill="#fff" fill-opacity="0"/>':''}${rmWall(wall)}${tap?'</g><g data-a="rm:floor" style="cursor:pointer">':''}${rmFloor(own('floor')||RMDEF.floor,N,F,Y,joints)}${tap?'</g>':''}
  ${glass}
  ${WOOD.slice(0,7).map(put).join('')}${au}${WOOD.slice(7).map(put).join('')}
  ${on('lamp',3)&&(dk||nt)?`<radialGradient id="lg${N}"><stop stop-color="${own('lamp')==='studio-lamp'?'#bfe6ff':'#ffdf8a'}" stop-opacity=".75"/><stop offset="1" stop-color="${own('lamp')==='studio-lamp'?'#bfe6ff':'#ffdf8a'}" stop-opacity="0"/></radialGradient><circle cx="110" cy="216" r="74" fill="url(#lg${N})" pointer-events="none"/>`:''}
  ${has(20)?['26 200','270 140','122 250','281 250','60 392'].map(p=>`<path transform="translate(${p})" d="M0-9 2.5-2.5 9 0 2.5 2.5 0 9-2.5 2.5-9 0-2.5-2.5Z" fill="#ffd95e"/>`).join(''):''}</svg>`;
}
