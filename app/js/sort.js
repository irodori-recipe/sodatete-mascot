// 自分で入れた素材の、おまかせ仕分け。名前に手がかりがあれば名前で、なければ絵の形と色で、種類といろを見当づける。画像は端末の外に出ない
const ownArt=a=>!a.product&&!a.pal,
  // 名前に色の入っていない素材の、素材ボックスでのいろ。ステッカーは番号の順
  BOXTONE={'TP-C016_A':'PK','TP-C016_B':'BL','ST-C016_A':['WH','GN','GN','RD','RD','WH','OR','PK','WH','RD','RD','YL']},
  boxTone=a=>{const t=Object.hasOwn(BOXTONE,a.product||'')?BOXTONE[a.product]:'';return Array.isArray(t)?t[(/\|(\d+)/.exec(a.group||'')?.[1]||0)-1]||'':t},toneOf=a=>a.color||a.tone||boxTone(a);
async function sortArt(a,name=a.name){const n=64,d=await pix(a.blob,n),named=guessRole(name),A=i=>d[i*4+3]>60;
  let l=n,r=-1,t=n,b=-1,on=0;for(let i=0;i<n*n;i++)if(A(i)){const x=i%n,y=i/n|0;on++;if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;b=y}
  if(!on)return{role:named,tone:''};
  let edge=0,mid=0,mids=0,skin=0,corner=0;for(let i=0;i<n*n;i++){const x=i%n,y=i/n|0,o=A(i);if(o&&(x<2||y<2||x>n-3||y>n-3))edge++;if(x>n*.36&&x<n*.64&&y>n*.36&&y<n*.64){mids++;if(!o)mid++}if(o&&(x<4||x>n-5)&&(y<4||y>n-5))corner++;const R=d[i*4],G=d[i*4+1],B=d[i*4+2];if(o&&R>225&&G>185&&G<240&&B>160&&B<230&&R-G>8&&R-G<60&&G-B>2&&G-B<45)skin++}
  edge/=n*8-16;const w=(r-l+1)/n*a.w,h=(b-t+1)/n*a.h,wide=w/h,full=on/(n*n)>.97;let role='DEC';
  if(full)role='BG';else if(edge>.5&&corner>32&&mid/mids>.6)role='FG';else if(Math.abs(a.w/a.h-1)<.04&&mid/mids>.97&&ringed(A,n))role='RING';else if(mid/mids>.8&&(r-l+1)/n>.85&&(b-t+1)/n>.85)role='FG';
  else if(wide>3)role='TAG';else if(wide>1.3)role='TX';else if(wide<.8||skin/on>.05||Math.max(w,h)>1400)role='CHAR';
  // 色：あざやかな所を数える。白・黒は、色みがほとんどない絵のときだけ選ぶ。立ち絵の肌の色は数えない
  const c={};let vivid=0,dark=0,pale=0;for(let i=0;i<n*n;i++){if(d[i*4+3]<128)continue;const R=d[i*4]/255,G=d[i*4+1]/255,B=d[i*4+2]/255,M=Math.max(R,G,B),m=Math.min(R,G,B),s=M?(M-m)/M:0;if(M<.28){dark++;continue}if(s<.13){M>.6?pale++:dark++;continue}
    if(role==='CHAR'&&R>.8&&R>G&&G>B&&s<.42)continue;const H=(M===R?((G-B)/(M-m)+6)%6:M===G?(B-R)/(M-m)+2:(R-G)/(M-m)+4)*60;
    const k=H<14||H>=345?s<.5&&M>.75?'PK':'RD':H<40?'OR':H<66?'YL':H<100?'LM':H<160?'GN':H<188?'TQ':H<212?'LB':H<250?s<.42&&M>.75?'LB':'BL':H<292?'PU':'PK';c[k]=(c[k]||0)+s;vivid++}
  const top=Object.entries(c).sort((x,y)=>y[1]-x[1])[0],all=vivid+dark+pale;
  return{role:named==='OTHER'?role:named,tone:top&&vivid>all*.12?top[0]:dark>pale?'BK':'WH'}}
// まんなかから見て、どの向きにも絵があり、外がわの角があいていれば、丸いリング
function ringed(A,n){let hit=0;const R=[];for(let k=0;k<32;k++){const g=k/32*2*Math.PI;let f=0;for(let q=2;q<n/2;q+=.5){const x=Math.round(n/2+Math.cos(g)*q),y=Math.round(n/2+Math.sin(g)*q);if(x>=0&&y>=0&&x<n&&y<n&&A(y*n+x)){f=q;break}}if(f){hit++;R.push(f)}}
  if(hit<30)return false;R.sort((a,b)=>a-b);return R[6]/R[27]>.78}
const tally=L=>Object.entries(ROLES).map(([r,t])=>[t,L.filter(a=>a.role===r).length]).filter(x=>x[1]).map(x=>x[0]+' '+x[1]+'枚').join('・');

let sorted_=null;
Object.assign(A,{
  // いま入っている、自分の素材をまとめて仕分ける。自分で種類をえらんだ素材は、変えない
  async sosort(){const L=[...assets.values()].filter(a=>ownArt(a)&&!(a.pick&&a.tone));open(`<div class="fit" style="width:150px">${mascot()}</div><h2>中身を見ているよ</h2>`,{mid:1});
    sorted_=[];for(const a of L)try{const g=await sortArt(a);sorted_.push({a,role:a.pick?a.role:g.role,tone:a.tone||g.tone,on:true})}catch(e){console.warn(e)}
    if(!$('.ov'))return;const ch=sorted_.filter(x=>x.role!==x.a.role);if(!ch.length)return A.sosave();sortSheet()},
  sotog(i){const x=sorted_[+i];x.on=!x.on;sortSheet()},
  async sosave(){const L=sorted_;if(!L)return;sorted_=null;let n=0;try{for(const x of L){const a=x.a;if(!assets.has(a.id))continue;const b={...a,tone:x.tone,role:x.on?x.role:a.role};if(!x.on)b.pick=1;if(b.role!==a.role)n++;else if(b.tone===a.tone)continue;await DB.put('assets',b);Object.assign(a,b)}}catch(e){close();vLib();return oops(e,'保存できませんでした')}
    libCol='*';close();vLib();toast(n?`${n}枚の種類を変えたよ`:'いろで仕分けたよ',n?'いろでも、しぼりこめます':'種類は、いまのままでよさそうです','nod')},
  async satone(id,c){const a=assets.get(id),o=a.tone,n=$('#an')?.value.trim();if(n)a.name=n.slice(0,40);a.tone=c;try{await DB.put('assets',a);URL.revokeObjectURL(urls.get(id));urls.delete(id)}catch(e){a.tone=o;return oops(e,'保存できませんでした')}vLib();A.sasset(id)}});
function sortSheet(){const L=sorted_.map((x,i)=>[x,i]).filter(([x])=>x.role!==x.a.role),n=L.filter(([x])=>x.on).length;
  open(top_('こう仕分けるよ')+`<p class="sub">ちがうものは、押すと外せます。あとから1枚ずつ直すこともできます。</p><div class="ag">${L.map(([x,i])=>`<button class="as" data-a="sotog:${i}" aria-pressed="${x.on}"><img alt="" loading="lazy" src="${url(x.a)}">${esc(x.a.name)}<small style="white-space:nowrap">→ ${ROLES[x.role]}</small></button>`).join('')}</div><button class="btn pri wide" data-a="sosave" style="position:sticky;bottom:0">${n?`${n}枚の種類を変える`:'いろだけ仕分ける'}</button>`,{keep:1})}
