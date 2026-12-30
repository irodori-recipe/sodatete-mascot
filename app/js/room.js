// お部屋の家具（木のカフェ風）。絵は img/room/ にあり、400×480 のお部屋に [絵の名前, 出るレベル, x, y, 幅, 高さ, 床の影の幅] で置く。並びは奥から手前
const WOOD=[['window',1,140,106,120,114],['frame',8,42,163,54,70.4],['mobile',85,290,30,72,75.4],['trophy',55,284,147,100,45.8],['lamp',3,84,193,52,163.3,40],['plant',12,8,220,82,142.8,56],['shelf',18,298,194,88,165.7,88],['sofa',27,65,258,270,121.3,262],['rug',15,50,410,300,65.2],['cushion',15,80,404,60,37,52],['table',2,264,293,104,93.4,66],['snack',48,284,274,64,32.5]];
// ROOM_TEST の間は、ためす端末だけに出す
const roomOn=()=>{if(!window.ROOM_TEST)return true;try{return localStorage.getItem('sodatete-app-test')==='1'}catch{return false}};
const woodSrc=k=>`img/room/wood-${k}.webp`;
// 描き直すたびにちらつかないよう、先に読みこんでおく
const woodPics=typeof Image!=='undefined'&&roomOn()?WOOD.map(([k])=>{const i=new Image();i.src=woodSrc(k);return i}):[];
function roomWood(lv){
  const nt=['evening','late'].includes(slot()),dk=mode()==='dark',has=n=>lv>=n,F=dk?['#7a573d','#6b4a33','#8a6446']:['#dcba90','#cfa97c','#e8cda8'];
  const P=[[165,127,1.5],[181,142,1.1],[172,153,2],[190,126,1.8],[211,130,1.2],[209,152,1.7],[236,155,1.3],[166,170,1.3],[184,174,2],[173,190,1.6],[191,193,1.1],[212,171,2],[231,168,1.3],[222,185,1.6],[238,192,1.1],[208,195,1.3]];
  const stars=n=>P.slice(0,n).map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe9a3"/>`).join(''),cloud=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff"><circle cx="-9" cy="0" r="6"/><circle cx="0" cy="-4" r="8"/><circle cx="9" cy="0" r="6"/><rect x="-15" y="-1" width="30" height="7" rx="3.5"/></g>`,twk=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2Z" fill="#fffbe0"/>`;
  const Y=[355,373,396,426,480];let joints='';for(let r=0;r<4;r++)for(let x=-880+r*47;x<1300;x+=128+r*16)joints+=`M${x} ${Y[r]}V${Y[r+1]}`;
  const sky=nt?`<circle cx="227" cy="137" r="9" fill="#fff2b8"/>${stars(has(40)?16:5)}`:cloud(177,141,.95)+cloud(226,186,.8)+(has(40)?twk(212,129,.5)+twk(236,143,.36)+twk(168,176,.4)+twk(187,192,.5):'');
  const put=([k,n,x,y,w,h,s])=>!has(n)?'':(s?`<ellipse cx="${x+w/2}" cy="${y+h-3}" rx="${s/2}" ry="${s>200?8:5}" fill="#3a2010" opacity=".18"/>`:'')+(k==='mobile'?`<path d="M${x+12} -40V${y+4}M${x+w-12} -40V${y+4}" stroke="#5c2a12" stroke-width="1.6"/>`:'')+`<image href="${woodSrc(k)}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  // オーラは、ソファの後ろから光らせる（家具の色が白くならないように）
  const au=has(75)?'<radialGradient id="au"><stop offset=".25" stop-color="#ffe39a" stop-opacity=".85"/><stop offset="1" stop-color="#ffe39a" stop-opacity="0"/></radialGradient><circle cx="200" cy="270" r="170" fill="url(#au)"/>':'';
  return `<svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true"${dk?' style="filter:brightness(.86)"':''}>
  <path d="M-900 355H1300V480H-900Z" fill="${F[0]}"/><path d="M-900 373H1300M-900 396H1300M-900 426H1300${joints}" fill="none" stroke="${F[1]}" stroke-width="2"/>
  <path d="M-900 345H1300V356H-900Z" fill="${F[2]}"/><path d="M-900 345H1300M-900 356H1300" stroke="#5c2a12" stroke-opacity=".55" stroke-width="2"/>
  <rect x="154" y="117" width="92" height="90" fill="${nt?'#28356b':'#a9dcf5'}"/>${sky}
  ${WOOD.slice(0,7).map(put).join('')}${au}${WOOD.slice(7).map(put).join('')}
  ${has(3)&&(dk||nt)?'<radialGradient id="lg"><stop stop-color="#ffdf8a" stop-opacity=".75"/><stop offset="1" stop-color="#ffdf8a" stop-opacity="0"/></radialGradient><circle cx="110" cy="216" r="74" fill="url(#lg)"/>':''}
  ${has(20)?['26 200','270 140','122 250','281 250','60 392'].map(p=>`<path transform="translate(${p})" d="M0-9 2.5-2.5 9 0 2.5 2.5 0 9-2.5 2.5-9 0-2.5-2.5Z" fill="#ffd95e"/>`).join(''):''}</svg>`;
}
