// 写真：形・背景の色・現像
export const SHAPE={sq:[1600,1600],tate:[1440,1800],yoko:[1920,1080]};
const ROOM={morn:['#eaf1f8','#f6d9b8'],day:['#fbf1e0','#efd2a4'],eve:['#f6d3b4','#e3a477'],night:['#23273a','#171a28']},FLAT={white:'#ffffff',pink:'#fbdfe3',blue:'#d8ebf4',green:'#dfecd0'};
// 返すもの：[背景の色2つ（透明なら null）, [文字の色, ふちの色]]
export const backs=(bg,time)=>{const b=bg==='none'?null:bg==='room'?ROOM[time]:[FLAT[bg],FLAT[bg]],dark=bg==='room'&&time==='night';return[b,dark?['#fff3df','#171a28']:['#4a2f1b','#fffaf1']]};
export function develop(S,w,h,back,ink,words){
  S.r.setPixelRatio(1);S.r.setSize(w,h,false);S.c.aspect=w/h;S.c.updateProjectionMatrix();S.r.render(S.s,S.c);
  const o=document.createElement('canvas'),x=o.getContext('2d');o.width=w;o.height=h;
  if(back){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(.5,back[0]);g.addColorStop(1,back[1]);x.fillStyle=g;x.fillRect(0,0,w,h)}
  x.drawImage(S.r.domElement,0,0,w,h);
  if(words){const u=Math.min(w,h),z=u*.045,X=u*.045,Y=h-u*.04,f=getComputedStyle(S.r.domElement).fontFamily;x.fillStyle=ink[0];x.shadowColor=ink[1];x.textBaseline='alphabetic';x.lineJoin='round';
    for(const[t,s,y]of[[words[0],z,Y-z*1.12],[words[1],z*.72,Y-z*.2]]){x.font=`700 ${s}px ${f}`;for(const b of[z*.35,z*.12,0]){x.shadowBlur=b;x.fillText(t,X,y,w-X*2)}}}
  return o;
}
