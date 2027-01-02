// 写真：形・背景の色・現像
export const SHAPE={sq:[1600,1600],tate:[1440,1800],yoko:[1920,1080]};
const ROOM={morn:['#eaf1f8','#f6d9b8'],day:['#fbf1e0','#efd2a4'],eve:['#f6d3b4','#e3a477'],night:['#23273a','#171a28']},YARD={morn:['#bfe0f4','#fbe9cf'],day:['#9fd3f2','#e9f6ee'],eve:['#c9a6c4','#ffcf9b'],night:['#1b2447','#3a4670']},BATH={morn:['#e3f1f0','#fbe8d2'],day:['#d3eae6','#f8f1e2'],eve:['#f0cfc0','#e9b596'],night:['#232c45','#1a2036']},LOFT={morn:['#cfe0f2','#fbe3c6'],day:['#c3d8ee','#f6ead2'],eve:['#b9a3c6','#f2b48c'],night:['#1a2347','#2b3563']},FLAT={white:'#ffffff',pink:'#fbdfe3',blue:'#d8ebf4',green:'#dfecd0'};
// 返すもの：[背景の色2つ（透明なら null）, [文字の色, ふちの色]]
export const backs=(bg,time,place)=>{const b=bg==='none'?null:bg==='room'?({yard:YARD,bath:BATH,loft:LOFT}[place]||ROOM)[time]:[FLAT[bg],FLAT[bg]],dark=bg==='room'&&time==='night';return[b,dark?['#fff3df','#171a28']:['#4a2f1b','#fffaf1']]};
export function develop(S,w,h,back,ink,words){
  S.r.setPixelRatio(1);S.r.setSize(w,h,false);S.c.aspect=w/h;S.c.updateProjectionMatrix();S.r.render(S.s,S.c);
  const o=document.createElement('canvas'),x=o.getContext('2d');o.width=w;o.height=h;
  if(back){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(.5,back[0]);g.addColorStop(1,back[1]);x.fillStyle=g;x.fillRect(0,0,w,h)}
  x.drawImage(S.r.domElement,0,0,w,h);
  if(words){const u=Math.min(w,h),z=u*.045,X=u*.045,Y=h-u*.04,f=getComputedStyle(S.r.domElement).fontFamily;x.fillStyle=ink[0];x.shadowColor=ink[1];x.textBaseline='alphabetic';x.lineJoin='round';
    for(const[t,s,y]of[[words[0],z,Y-z*1.12],[words[1],z*.72,Y-z*.2]]){x.font=`700 ${s}px ${f}`;for(const b of[z*.35,z*.12,0]){x.shadowBlur=b;x.fillText(t,X,y,w-X*2)}}}
  return o;
}
