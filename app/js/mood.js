// 日記の気分と睡眠のスタンプ。気分は、いまの相棒のお顔で出す。jewel.js の合図（JEWEL_TEST）の間は、ためす端末だけに出す
// 記録は、日記（S.reflections）の md（気分 1〜5）と sl（睡眠 1〜3）。えらばなければ、何も足さない
const MD=[[5,'さいこう'],[4,'いいかんじ'],[3,'ふつう'],[2,'いまいち'],[1,'しんどい']],SL=[[3,'ぐっすり'],[2,'ふつう'],[1,'あんまり']];
const MD_SAY={5:'さいこうの日だ！いっしょにうれしいな',4:'いい日だったんだね。よかった',3:'ふつうの日も、だいじな一日だね',2:'教えてくれて、ありがとう。今日はゆっくりしようね',1:'話してくれて、ありがとう。となりにいるからね'};
const mdName=m=>MD.find(x=>x[0]===m)?.[1]||'',slName=n=>SL.find(x=>x[0]===n)?.[1]||'';
// 日ごとの気分。1日に何回か書いた時は、あとに書いたほう
const mdDaysOf=(s,a,b)=>{const o={};for(const r of s.reflections)if(r.md&&r.date>=a&&r.date<=b)o[r.date]=r.md;return o};
// お顔の絵。目と口だけを描きかえる。1枚の絵でできたオリジナル相棒は、お顔はそのままで、しるしを足す。座標は mascot.js と同じ1200×1200
// near＝小さく並べる時。お顔に寄って、表情を見やすくする
function mdFace(m,comp=S.comp,near=0){
  const g=COMPANION_GEO[comp];if(!g)return'<svg class="mdi" viewBox="0 0 10 10" aria-hidden="true"></svg>';
  const my=MYIMG[comp],f=window.FACE?.[comp],iro=/^iromaru/.test(comp),line=g.dark?'#f6e9ea':iro?'#70301f':'#3a2518',mc=/^(cat|dog)-black/.test(comp)?'#d5cccc':iro?line:'#3a2518',E=g.eyes,x=(E[0][0]+E[1][0])/2,ey=E[0][1],dy=comp==='cat-black'?20:0,y=ey+(f?f[4]:46),peng=/^penguin/.test(comp);
  const L=(d,c=line,w=12)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const star=(a,b,s)=>`<path transform="translate(${a} ${b}) scale(${s})" d="M0-30Q4-4 30 0 4 4 0 30-4 4-30 0-4-4 0-30Z" fill="#ffc21f" stroke="#fff" stroke-width="5" paint-order="stroke"/>`,drop=(a,b,s=1)=>`<path transform="translate(${a} ${b}) scale(${s})" d="M0-26Q20 2 20 14a20 20 0 0 1-40 0Q-20 2 0-26Z" fill="#8fd0f5" stroke="#3f8fc4" stroke-width="5"/>`;
  const extra=m===5?(near?star(x-195,ey-150,2)+star(x+200,ey-165,1.6):star(x-285,ey-225,1.9)+star(x+285,ey-265,1.4)):m===2?drop(x+(near?215:240),ey-(near?110:125),near?1.9:1.5):m===1?E.map(([a,b],i)=>drop(a+(i?8:-8),b+72+dy,1.15)).join(''):'';
  if(my){const b=mb1(my.m);return`<svg class="mdi ${near?'near':'my'}" viewBox="${near?`${x-260} ${ey-235} 520 520`:`${g.cx-390} ${ey-440} 780 780`}" aria-hidden="true"><image href="${my.full}" x="${b.l}" y="${b.t}" width="${b.w}" height="${b.w}"/>${extra}${m===4?`<path transform="translate(${x+(near?170:265)} ${ey-(near?130:215)}) scale(4.4)" d="M0 8-9-1A5 5 0 0 1-2-9L0-7 2-9A5 5 0 0 1 9-1Z" fill="#ff8fa9" stroke="#fff" stroke-width="2"/>`:''}</svg>`}
  const shut=m===5||m===4||m===1,eyes=E.map(([a,b],i)=>{const s=i?1:-1,q=b+dy;return(shut?`<svg x="${a-42}" y="${b-70}" width="84" height="140" viewBox="${i} 0 1 1" preserveAspectRatio="none"><image href="img/lid-${comp}.webp" width="2" height="1" preserveAspectRatio="none"/></svg>`:'')
    +(m===5?L(`M${a-32} ${q+16}Q${a} ${q-42} ${a+32} ${q+16}`,line,14):m===4?L(`M${a-28} ${q+10}Q${a} ${q-30} ${a+28} ${q+10}`):m===2?L(`M${a+s*36} ${q-70}L${a-s*22} ${q-90}`,line,11):m===1?L(`M${a-28} ${q-2}Q${a} ${q+24} ${a+28} ${q-2}`)+L(`M${a+s*36} ${q-50}L${a-s*24} ${q-76}`,line,11):'')}).join('');
  const open=`<path d="M${x-40} ${y-12}Q${x} ${y+3} ${x+40} ${y-12}Q${x+36} ${y+46} ${x} ${y+48}Q${x-36} ${y+46} ${x-40} ${y-12}Z" fill="#b8433f" stroke="${mc}" stroke-width="10" stroke-linejoin="round"/><path d="M${x-21} ${y+33}Q${x} ${y+14} ${x+21} ${y+33}Q${x} ${y+46} ${x-21} ${y+33}Z" fill="#ff9aa2"/>`;
  const beak=`<path d="M${x-50} ${y}Q${x} ${y+78} ${x+50} ${y}Z" fill="#b8433f" stroke="#3a2518" stroke-width="10" stroke-linejoin="round"/><path d="M${x-55} ${y+2}Q${x-44} ${y-32} ${x} ${y-32}T${x+55} ${y+2}Q${x} ${y+20} ${x-55} ${y+2}Z" fill="#ffd95e" stroke="#3a2518" stroke-width="10" stroke-linejoin="round"/>`;
  const wm=m===4||m===3,mouth=peng?(m===5?beak:''):wm&&!iro?'':m===5?open:wm?L(`M${x-34} ${y}Q${x-17} ${y+24} ${x} ${y+2}Q${x+17} ${y+24} ${x+34} ${y}`,mc):m===2?L(`M${x-32} ${y+12}Q${x-16} ${y-6} ${x} ${y+9}T${x+32} ${y+7}`,mc):L(`M${x-28} ${y+20}Q${x} ${y-12} ${x+28} ${y+20}`,mc);
  return`<svg class="mdi${near?' near':''}" viewBox="${near?`${x-290} ${ey-262} 580 580`:/^(rabbit|iromaru)/.test(comp)?`${x-415} ${ey-555} 830 830`:/^(sheep|dog-[^b]|dog-br)/.test(comp)?`${x-425} ${ey-470} 850 850`:`${x-360} ${ey-410} 720 720`}" aria-hidden="true"><image href="img/head-${comp}.webp" width="1200" height="1200"/>${mouth&&f?.[2]?`<image href="img/nm-${comp}.webp" x="${f[0]}" y="${f[1]}" width="${f[2]}" height="${f[3]}" preserveAspectRatio="none"/>`:''}${mouth}${eyes}${extra}</svg>`}
if(typeof window!=='undefined'&&typeof A!=='undefined')(()=>{
  if(!jwOn())return;
  Object.assign(P,{moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',face:'<circle cx="12" cy="12" r="8.5"/><path d="M9 10v.01M15 10v.01M8.5 14q3.5 3.5 7 0"/>'});
  window.mdForm=v=>`<fieldset class="mdf"><legend>今日の気分</legend><div class="mds">${MD.map(([n,t])=>`<label><input type="radio" name="md" value="${n}" ${+v.md===n?'checked':''}>${mdFace(n)}<span>${t}</span></label>`).join('')}</div></fieldset><fieldset class="mdf"><legend>よく眠れた？</legend><div class="opt">${SL.map(([n,t])=>`<label><input type="radio" name="sl" value="${n}" ${+v.sl===n?'checked':''}>${t}</label>`).join('')}</div></fieldset><p class="sub mdn">気分や睡眠は、えらばなくても大丈夫。スタンプだけでも保存できます。</p>`;
  window.mdRead=v=>({...(+v.md?{md:+v.md}:{}),...(+v.sl?{sl:+v.sl}:{})});
  // 保存した時。気分に合ったお顔で、ひとこと返す
  window.mdSaid=(md,got)=>{const t=$('#toast>div');if(!md||!t)return;t.querySelector('.g').innerHTML=mdFace(md);const p=t.querySelector('p');p.innerHTML=(got?p.querySelector('strong').outerHTML:'<strong>書いてくれて、ありがとう</strong>')+esc(MD_SAY[md]);if(md<3)act($('#toast'),'nod',1)};
  window.mdTag=r=>r.md?mdFace(r.md):'';window.mdSub=r=>[r.md&&`気分：${mdName(r.md)}`,r.sl&&`睡眠：${slName(r.sl)}`].filter(Boolean).map(x=>`・<span class="nb">${x}</span>`).join('');
  window.mdDays=(a,b)=>mdDaysOf(S,a,b);
  window.mdDay=d=>S.reflections.filter(r=>r.date===d&&(r.md||r.sl||S.use!=='live')).map(r=>`<button class="note" data-a="reflect">${r.md?mdFace(r.md):ic('pen')}<div><small>${ut('ふりかえり','日記')}${mdSub(r)}</small><strong>${esc(r.hi||r.title||'この日もおつかれさま')}</strong></div>${ic('next')}</button>`).join('');
  // もう一度押すと、えらぶのをやめられる
  let was=null;const inp=e=>e.target.closest?.('.mdf label')?.querySelector('input');
  document.addEventListener('pointerdown',e=>{const i=inp(e);was=i?.checked?i:null});
  document.addEventListener('click',e=>{const i=e.target.matches?.('.mdf input')&&e.target;if(i&&i===was){i.checked=false;was=null;i.dispatchEvent(new Event('input',{bubbles:true}))}});
})();
if(typeof module!=='undefined')module.exports={MD,SL,mdDaysOf};
