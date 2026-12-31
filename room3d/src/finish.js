// 色と素材。木目・織り目・塗り壁などの絵と、でこぼこ（ノーマル）・つやのむら（ラフネス）を、その場で作る。画像ファイルは使わない
// えらんだ物は「素材」か「素材:色」の短い文字で覚える（例 linen:5f7a94、walnut）
import {CanvasTexture,SRGBColorSpace,RepeatWrapping,MeshStandardMaterial,MeshPhysicalMaterial,Vector2,Color} from 'three';
const {sin,cos,abs,floor,min,max,exp,pow,PI,round,sqrt}=Math,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,S=t=>t*t*(3-2*t);
let sd=97;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,seed=n=>{sd=n};
// つなぎ目のない、なめらかな でたらめ（0〜1）
const noise=(nx,ny)=>{const a=Float32Array.from({length:nx*ny},rnd);return(u,v)=>{const x=(u-floor(u))*nx,y=(v-floor(v))*ny,i=floor(x),j=floor(y),p=S(x-i),q=S(y-j),I=i%nx,J=(j%ny)*nx,K=(I+1)%nx,L=((j+1)%ny)*nx;return(a[J+I]*(1-p)+a[J+K]*p)*(1-q)+(a[L+I]*(1-p)+a[L+K]*p)*q}};
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// f(u,v,i,j) → [赤,緑,青（0〜255）, 高さ（0〜1）, ざらつき（0〜1）]。でこぼこの強さは k
function bake(w,h,k,f){const N=w*h,H=new Float32Array(N),A=canvas(w,h),B=canvas(w,h),x=A.getContext('2d'),y=B.getContext('2d'),a=x.createImageData(w,h),b=y.createImageData(w,h),p=a.data,q=b.data,G=new Uint8ClampedArray(N);
  for(let j=0,n=0;j<h;j++)for(let i=0;i<w;i++,n++){const c=f(i/w,j/h,i,j),o=n*4;p[o]=c[0];p[o+1]=c[1];p[o+2]=c[2];p[o+3]=255;H[n]=c[3];G[n]=c[4]*255}
  // 高さの差から、面の向きを出す。ざらつきは、別の絵（C）に分ける
  for(let j=0,n=0;j<h;j++)for(let i=0;i<w;i++,n++){const l=H[j*w+(i+w-1)%w],r=H[j*w+(i+1)%w],u=H[((j+h-1)%h)*w+i],d=H[((j+1)%h)*w+i],X=(l-r)*k,Y=(d-u)*k,m=1/sqrt(X*X+Y*Y+1),o=n*4;q[o]=(X*m*.5+.5)*255;q[o+1]=(Y*m*.5+.5)*255;q[o+2]=(m*.5+.5)*255;q[o+3]=255}
  x.putImageData(a,0,0);y.putImageData(b,0,0);const C=canvas(w,h),z=C.getContext('2d'),c=z.createImageData(w,h);for(let n=0;n<N;n++){const o=n*4;c.data[o]=c.data[o+2]=0;c.data[o+1]=G[n];c.data[o+3]=255}z.putImageData(c,0,0);return{A,B,C,H,w,h}}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],hex=c=>[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)];
// ---- 木 ----  うすい色・こい色・木目の強さ・導管（細いすじ）の強さ・ざらつき
const WOOD={oak:['cfa878','9c7146',.62,.55,.58],walnut:['8a6042','4b2f1e',.72,.50,.50],cherry:['b9774c','85472a',.50,.25,.46],ash:['e2d2b6','bda480',.55,.55,.62],white:['ece7dc','cfc7b8',.45,.55,.66],gray:['aaa196','7d7468',.55,.60,.66],black:['3a3532','211d1b',.55,.60,.52]};
let grain;const rings=()=>grain??=(()=>{seed(311);const W=1024,H=512,a=noise(2,3),b=noise(5,9),c=noise(10,170),d=noise(26,256),e=noise(3,4),g=new Float32Array(W*H),t=new Float32Array(W*H),l=new Float32Array(W*H);
  for(let j=0,n=0;j<H;j++)for(let i=0;i<W;i++,n++){const u=i/W,v=j/H,q=(v-.46)/.17,r=11*v+2.3*cos(2*PI*u)*exp(-q*q)+1.5*a(u,v)+.5*b(u,v),f=r-floor(r);
    g[n]=pow(f,2.4)*(1-S(clamp((f-.93)/.07)))*.85+.18*c(u,v);t[n]=.65*c(u,v)+.35*d(u,v);l[n]=e(u,v)}
  // 導管：木目にそった、短くて細いすじ
  const P=new Float32Array(W*H);for(let k=0;k<5200;k++){const x0=floor(rnd()*W),y0=floor(rnd()*H),L=10+floor(rnd()*46),s=.35+rnd()*.65;if(g[y0*W+x0]<.12&&rnd()<.6)continue;for(let i=0;i<L;i++){const o=y0*W+(x0+i)%W;P[o]=max(P[o],s*sin((i+.5)/L*PI))}}
  return{W,H,g,t,l,P}})();
const woodPix=(k,n)=>{const G=rings(),[a,b,s,p]=WOOD[k];const t=clamp(G.g[n]*s+(G.t[n]-.5)*.42+(G.l[n]-.5)*.30+.20),c=mix(hex(a),hex(b),t),q=1-.42*p*G.P[n];return[c[0]*q,c[1]*q,c[2]*q,.5-.22*G.g[n]*s-.5*p*G.P[n]+.12*G.t[n]]};
const lumber=k=>{const G=rings(),r=WOOD[k][4];return bake(G.W,G.H,1.5,(u,v,i,j)=>{const n=j*G.W+i,c=woodPix(k,n);c.push(clamp(r+.16*(G.g[n]-.3)+.25*G.P[n]*.6));return c})};
// 板をならべた床・壁。at(i,j)→[板の番号, 板にそった位置（画素）, 板の幅の中の位置（0〜1）, 端までの近さ（画素）]
const boards=(k,w,h,at,gap=2.2,K=2)=>{const G=rings(),r=WOOD[k][4]-.06,tone=new Map,of=id=>tone.get(id)??tone.set(id,[floor(rnd()*G.W),floor(rnd()*G.H),.86+rnd()*.26,(rnd()-.5)*10]).get(id);seed(577);
  return bake(w,h,K,(u,v,i,j)=>{const[id,x,y,e]=at(i,j),[ox,oy,s,wm]=of(id),n=((oy+floor(y*150))%G.H)*G.W+(ox+floor(x))%G.W,c=woodPix(k,n),q=clamp(e/gap),d=s*(.34+.66*S(q));return[c[0]*d+wm,c[1]*d,c[2]*d-wm,c[3]*.35+.6*S(clamp(e/(gap*1.7))),clamp(r+.15*G.P[n]+.3*(1-q))]})};
const strip=(k,size,rows,len)=>{seed(1201);const q=size/rows,off=Array.from({length:rows},()=>floor(rnd()*size)),n=size/len;return boards(k,size,size,(i,j)=>{const r=floor(j/q),x=(i+off[r])%size,b=floor(x/len),X=x-b*len,Y=j-r*q;return[r*50+b%n,X,Y/q,min(X,len-X,Y,q-Y)]})};
const herring=(k,size,n)=>{const w=size/(2*n);return boards(k,size,size,(i,j)=>{const x=floor(i/w),y=floor(j/w),m=2*n,d=((x-y)%m+m)%m;if(d<n){const X=d*w+i%w,Y=j%w;return[y*100+1,X,Y/w,min(X,n*w-X,Y,w-Y)]}const X=(m-1-d)*w+j%w,Y=i%w;return[x*100+2,X,Y/w,min(X,n*w-X,Y,w-Y)]},1.8)};
// ---- 布 ----（白っぽい絵を作って、色はあとからかける）
const g3=(g,h,r)=>[g,g,g,h,r];
const CLOTH={
  linen(){seed(71);const a=noise(64,8),b=noise(8,64),c=noise(6,6),d=noise(256,256);return bake(512,512,1.5,(u,v,i,j)=>{const p=i/4,q=j/4,X=floor(p),Y=floor(q),o=(X+Y)&1,t=o?a(v,u*1):b(v,u),e=o?sin((q-Y)*PI)*(.75+.25*sin((p-X)*PI)):sin((p-X)*PI)*(.75+.25*sin((q-Y)*PI)),s=.72+.5*(t-.2);return g3(168+58*e*s+7*(c(u,v)-.5)+12*(d(u,v)-.5),e*s,.93)})},
  boucle(){seed(83);const a=noise(70,70),b=noise(38,38),c=noise(150,150),d=noise(5,5);return bake(512,512,2.6,(u,v)=>{const l=1-abs(a(u,v)*2-1),m=1-abs(b(u+.07*a(u,v),v)*2-1),h=clamp(.55*pow(l,1.5)+.45*pow(m,1.6)+.18*(c(u,v)-.5));return g3(158+88*h+6*(d(u,v)-.5),h,.98)})},
  velvet(){seed(89);const a=noise(4,4),b=noise(11,11),c=noise(256,256);return bake(256,256,.5,(u,v)=>g3(200+22*(a(u,v)-.5)+14*(b(u,v)-.5)+14*(c(u,v)-.5),.5+.3*c(u,v),.78+.12*(a(u,v)-.5)))},
  leather(){seed(101);const n=30,px=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++)px.push([(i+rnd())/n,(j+rnd())/n]);const a=noise(5,5),c=noise(200,200);return bake(512,512,2.2,(u,v)=>{const I=floor(u*n),J=floor(v*n);let d1=9,d2=9;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const q=px[((J+y+n)%n)*n+(I+x+n)%n],X=q[0]+(I+x<0?-1:I+x>=n?1:0)-u,Y=q[1]+(J+y<0?-1:J+y>=n?1:0)-v,d=X*X+Y*Y;if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}const e=clamp((sqrt(d2)-sqrt(d1))*n*2.6),h=S(e);return g3(188+36*h+30*(a(u,v)-.5)+8*(c(u,v)-.5),h*.8+.1*c(u,v),.50-.10*h+.16*(a(u,v)-.5))})},
  knit(){seed(107);const c=noise(6,6),d=noise(200,200);return bake(512,512,2.2,(u,v,i,j)=>{const w=32,h=26.947,X=(i%w)/w,Y=((j/h+abs(X*2-1)*.75)%1+1)%1,s=abs(X*2-1),e=sqrt(clamp(1-pow(abs(s-.5)*2,2.2)))*sqrt(clamp(1-pow(abs(Y*2-1),3)));return g3(140+88*e+16*(c(u,v)-.5)+12*(d(u,v)-.5),e+.08*d(u,v),.97)})},
};
// ---- 壁 ----
const WALL={
  plaster(){seed(131);const a=noise(3,3),b=noise(9,8),c=noise(26,30),d=noise(170,170);return bake(512,512,2.0,(u,v)=>{const w=u+.05*b(u,v),z=v+.05*a(u,v),h=.45*b(w,z)+.32*c(w,z)+.14*d(u,v);return g3(224+8*(a(u,v)-.5)+8*(b(w,z)-.5)+7*(c(w,z)-.5),h,.93)})},
  stucco(){seed(137);const a=noise(4,4),b=noise(18,60),c=noise(60,22),d=noise(130,130);return bake(512,512,3.4,(u,v)=>{const s=S(clamp((a(u,v)-.35)*3.3)),h=(b(u,v)*(1-s)+c(u,v)*s)*.75+.25*d(u,v);return g3(206+34*(h-.5)+14*(a(u,v)-.5),h,.95)})},
  fabric(){seed(139);const a=noise(200,6),b=noise(6,200),c=noise(4,4);return bake(512,512,1.0,(u,v)=>{const h=.5*a(v,u)+.5*b(v,u);return g3(208+40*(h-.5)+10*(c(u,v)-.5),h,.96)})},
  brick(){seed(149);const a=noise(40,40),b=noise(150,150),c=noise(6,6),T=[];for(let i=0;i<64;i++)T.push(.82+rnd()*.30);return bake(1024,1024,3.2,(u,v,i,j)=>{const r=floor(j/64),x=(i+(r&1)*128)%1024,k=floor(x/256),X=x-k*256,Y=j-r*64,w=5*(a(u,v)-.5),e=min(X-5,251-X,Y-5,59-Y)+w,m=S(clamp(e/5)),t=T[(r%16)*4+k];const g=(186+44*(a(u,v)-.5)+26*(b(u,v)-.5))*t,f=214+22*(b(u,v)-.5);return g3(f*(1-m)+g*m,.15+.6*m+.22*a(u,v)*m+.10*b(u,v),.92)})},
};
// ---- 床 ----
const FLOOR={
  tile(){seed(151);const a=noise(5,5),b=noise(14,14),T=Array.from({length:16},()=>.94+rnd()*.10);return bake(1024,1024,2.4,(u,v,i,j)=>{const X=i%256,Y=j%256,e=min(X,256-X,Y,256-Y),m=S(clamp((e-2.5)/3)),t=T[floor(j/256)*4+floor(i/256)],g=(222+20*(a(u,v)-.5)+12*(b(u,v)-.5))*t;return g3(160*(1-m)+g*m,.2+.6*m,.86*(1-m)+(.34+.14*b(u,v))*m)})},
  carpet(){seed(157);const a=noise(256,256),b=noise(90,90),c=noise(5,5);return bake(512,512,2.4,(u,v)=>{const h=.6*a(u,v)+.4*b(u,v);return g3(172+70*(h-.5)+24*(c(u,v)-.5),h,.99)})},
  tatami(){seed(163);const a=noise(6,256),b=noise(5,5),c=noise(256,30);return bake(1024,1024,1.6,(u,v,i,j)=>{const L=i<512===j<512,X=L?j:i,Y=L?i:j,p=X%512,q=(X/5.0197),s=sin((q-floor(q))*PI),k=.86+.14*sin(Y/1024*2*PI*32),e=min(p,512-p),t=S(clamp(e/2.5)),g=(L?1:.955)*(196+30*s*k+26*((L?a(u,v):a(v,u))-.5)+14*(b(u,v)-.5));return[g*t*.98,g*t,g*t*.80,s*k*.7*t,.86-.06*s]})},
  concrete(){seed(167);const a=noise(3,3),b=noise(9,9),c=noise(40,40),d=noise(256,256);return bake(1024,1024,1.4,(u,v)=>{const s=.5*a(u,v)+.32*b(u,v)+.18*c(u,v),p=d(u,v)>.93?.6:0;return g3(196+66*(s-.5)+10*(d(u,v)-.5)-26*p,.5-.4*p+.1*c(u,v),.62+.26*(s-.5))})},
};
// ---- お菓子 ----
const SWEET={
  biscuit(){seed(173);const a=noise(5,5),b=noise(26,26),c=noise(120,120);return bake(512,512,2,(u,v,i,j)=>{const t=clamp(.55*a(u,v)+.25*b(u,v)+.3*c(u,v)-.1),X=i%128-64,Y=j%128-64,h=S(clamp((sqrt(X*X+Y*Y)-6)/4)),g=(236-52*t)*(.55+.45*h);return g3(g,.35*h+.25*c(u,v)+.2*b(u,v),.84)})},
  waffle(){seed(179);const a=noise(6,6),c=noise(120,120);return bake(512,512,3.2,(u,v,i,j)=>{const X=abs(i%128-64),Y=abs(j%128-64),e=max(X,Y),h=S(clamp((e-40)/12)),g=172+58*h+22*(a(u,v)-.5)+10*(c(u,v)-.5);return g3(g,h*.9+.06*c(u,v),.82-.1*h)})},
  chocobar(){seed(181);const a=noise(5,5);return bake(512,512,3.4,(u,v,i,j)=>{const X=(i%256)/256,Y=(j%128)/128,ex=min(X,1-X)*256,ey=min(Y,1-Y)*128,e=min(ex,ey),h=S(clamp((e-3)/13)),k=S(clamp((e-30)/5));return g3(176+48*h-8*k+10*(a(u,v)-.5),h-.16*k,.34)})},
  sprinkle(){seed(191);const n=18,P=[],C=['f58ca4','f9cf58','7fd0bd','8fb8f0','c79be8','ffffff'].map(hex);for(let j=0;j<n;j++)for(let i=0;i<n;i++)P.push([(i+.2+rnd()*.6)*512/n,(j+.2+rnd()*.6)*512/n,rnd()*PI,floor(rnd()*6)]);
    return bake(512,512,2.6,(u,v,i,j)=>{const I=floor(i/512*n),J=floor(j/512*n);for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const p=P[((J+y+n)%n)*n+(I+x+n)%n];let X=i-p[0],Y=j-p[1];X-=round(X/512)*512;Y-=round(Y/512)*512;const s=cos(p[2]),t=sin(p[2]),q=max(0,abs(X*s+Y*t)-7),d=sqrt(q*q+(Y*s-X*t)**2);if(d<4.4){const h=sqrt(1-(d/4.4)**2);return[...C[p[3]].map(c=>c*(.84+.16*h)),.35+.55*h,.35]}}return[246,246,246,.3,.5]})},
  candy(){return bake(256,256,.6,(u,v)=>{const t=(((u+v)*2)%1+1)%1,e=S(clamp((abs(t-.5)-.25)*24+.5)),g=255;return[g,g*(.62+.38*e)+0,g*(.66+.34*e),.4,.24]})},
  berry(){seed(193);const a=noise(6,6);return bake(512,512,3,(u,v,i,j)=>{const r=floor(j/64),X=((i+(r&1)*32)%64)-32,Y=j%64-32,d=sqrt((X/7)**2+(Y/11)**2),s=S(clamp((1.15-d)*4)),p=S(clamp((d-1)*.9)),g=196+34*p+12*(a(u,v)-.5);return[g*(1-s)+250*s,g*(1-s)+226*s,g*(1-s)+150*s,.2+.6*p+.25*s,.34]})},
  dots(){return bake(256,256,.3,(u,v,i,j)=>{const r=floor(j/64),X=((i+(r&1)*32)%64)-32,Y=j%64-32,s=S(clamp((15-sqrt(X*X+Y*Y))/2+.5));return[...[0,1,2].map(()=>196+59*s),.5,.7]})},
};
// ---- スタジオ ----
const STUDIO={
  foam(){seed(197);const c=noise(200,200);return bake(512,512,3.4,(u,v,i,j)=>{const o=(floor(i/256)+floor(j/256))&1,t=((o?i:j)%64)/64,h=1-abs(t*2-1),e=min(i%256,255-i%256,j%256,255-j%256),k=S(clamp(e/5));return g3((104+112*h+12*(c(u,v)-.5))*(.6+.4*k),h*k*1.6+.05*c(u,v),.97)})},
  carbon(){return bake(256,256,1.4,(u,v,i,j)=>{const X=floor(i/16),Y=floor(j/16),o=((X+Y)%4+4)%4<2,t=((o?i:j)%16)/16,h=sin(t*PI),s=((o?j:i)%4)/4;return g3((o?150:206)+34*h-10*s,h*.5+(o?.2:.4),.30)})},
  hairline(){seed(199);const a=noise(6,512),b=noise(20,300);return bake(512,512,.5,(u,v)=>{const h=.6*a(u,v)+.4*b(u,v);return g3(204+58*(h-.5),h,.30+.22*h)})},
  punch(){return bake(256,256,2.6,(u,v,i,j)=>{const r=floor(j/32),X=((i+(r&1)*16)%32)-16,Y=j%32-16,h=S(clamp((sqrt(X*X+Y*Y)-7)/2.5));return g3(52+168*h,h,.9-.55*h)})},
  quilt(){seed(211);const a=noise(6,6),c=noise(160,160);return bake(512,512,3.2,(u,v,i,j)=>{const p=((i+j)%128+128)%128,q=((i-j)%128+128)%128,x=min(p,128-p),y=min(q,128-q),e=min(x,y),h=pow(clamp(e/54),.55),s=e<3?.72:1;return g3((186+42*h+14*(a(u,v)-.5)+6*(c(u,v)-.5))*s,h*1.5+.03*c(u,v),.44)})},
};
// 一覧。size＝絵1枚が何メートル分か
const def={},add=(id,name,size,make,o={})=>def[id]={id,name,size,make,...o};
const WN={oak:'オーク',walnut:'ウォルナット',cherry:'チェリー',ash:'アッシュ',white:'白い木',gray:'グレーの木',black:'黒い木'};
for(const k in WN){add(k,WN[k],[1.5,.62],()=>lumber(k),{ns:.55,dot:WOOD[k][0]});
  add('st-'+k,WN[k]+'の板張り',[2.4,2.4],()=>strip(k,1536,16,768),{ns:.8,dot:WOOD[k][0]});add('hb-'+k,WN[k]+'のヘリンボーン',[2.0,2.0],()=>herring(k,1536,6),{ns:.8,rot:PI/4,dot:WOOD[k][0]});
  add('pn-'+k,WN[k]+'の壁板',[2.4,2.4],()=>strip(k,1024,16,1024),{ns:.9,rot:PI/2,dot:WOOD[k][0]})}
add('linen','リネン',[.55,.55],CLOTH.linen,{ns:.9,tint:1});add('boucle','ブークレ',[.42,.42],CLOTH.boucle,{ns:1.3,tint:1});add('velvet','ベルベット',[.7,.7],CLOTH.velvet,{ns:.4,tint:1,sheen:1});add('leather','革',[.42,.42],CLOTH.leather,{ns:.55,tint:1});add('knit','ニット',[.46,.46],CLOTH.knit,{ns:1.2,tint:1});
add('plaster','塗り壁',[2.2,2.2],WALL.plaster,{ns:.55,tint:1});add('stucco','しっくい',[1.6,1.6],WALL.stucco,{ns:.6,tint:1});add('fabric','布クロス',[.7,.7],WALL.fabric,{ns:.7,tint:1});add('brick','れんが',[1.0,1.0],WALL.brick,{ns:1.2,tint:1});
add('tile','タイル',[1.2,1.2],FLOOR.tile,{ns:.8,tint:1});add('carpet','カーペット',[.6,.6],FLOOR.carpet,{ns:1.2,tint:1});add('tatami','たたみ',[1.8,1.8],FLOOR.tatami,{ns:.6,tint:1});add('concrete','コンクリート',[2.6,2.6],FLOOR.concrete,{ns:.4,tint:1});
add('biscuit','ビスケット',[.62,.62],SWEET.biscuit,{ns:.9,tint:1,c:'e8b06c'});add('waffle','ワッフル',[.56,.56],SWEET.waffle,{ns:1,tint:1,c:'e6ad62'});add('chocobar','板チョコ',[.56,.56],SWEET.chocobar,{ns:1,tint:1,c:'8a5236'});add('sprinkle','カラースプレー',[.62,.62],SWEET.sprinkle,{ns:.8,tint:1,c:'fff3dd'});add('candy','しまキャンディ',[.30,.30],SWEET.candy,{ns:.2,tint:1,c:'ffffff'});add('berry','つぶつぶいちご',[.42,.42],SWEET.berry,{ns:.9,tint:1,c:'ef6f7c'});add('dots','水玉',[.40,.40],SWEET.dots,{ns:.1,tint:1,c:'f6b3c0'});
add('foam','吸音材',[.60,.60],STUDIO.foam,{ns:1,tint:1,c:'4a4a55'});add('carbon','カーボン',[.18,.18],STUDIO.carbon,{ns:.7,tint:1,c:'4a4c55',me:.35});add('hairline','ヘアライン',[.7,.7],STUDIO.hairline,{ns:.4,tint:1,c:'c9ccd4',me:.7});add('punch','パンチング',[.24,.24],STUDIO.punch,{ns:.8,tint:1,c:'8a8d96',me:.4});add('quilt','キルティング',[.44,.44],STUDIO.quilt,{ns:1,tint:1,c:'43434e'});
add('glow','光る',null,null,{tint:1,ro:.5,glow:1,c:'7fdcff'});
add('matte','つやなし',null,null,{tint:1,ro:.82});add('gloss','つやあり',null,null,{tint:1,ro:.22});add('metal','金属',null,null,{tint:1,ro:.34,me:.85});
export const FIN=def;
const TX={},MT=new Map;
const set=id=>TX[id]??=(()=>{const b=def[id].make(),t=(c,s)=>{const t=new CanvasTexture(c);if(s)t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=8;return t};return{map:t(b.A,1),normalMap:t(b.B),roughnessMap:t(b.C)}})();
export const parse=v=>{const[i,c]=String(v||'').split(':'),d=Object.hasOwn(def,i)?def[i]:null;return d&&(d.tint?/^[0-9a-f]{6}$/.test(c||''):!c)?{d,c}:null};
// 素材1つ。目もりが1メートルの貼り方（uv1）に合わせる。side＝もとの素材の、裏も見せるか。同じ物は使いまわす
export function finish(v,side=0){const p=parse(v);if(!p)return null;const key=v+'|'+side;let m=MT.get(key);if(m)return m;const{d,c}=p,o={side,roughness:d.ro??1,metalness:d.me||0,color:new Color(c?'#'+c:'#ffffff')};
  if(d.make){const T=set(d.id);for(const n in T){const t=o[n]=T[n].clone();t.channel=1;t.repeat.set(1/d.size[0],1/d.size[1]);if(d.rot)t.rotation=d.rot;t.needsUpdate=true}o.normalScale=new Vector2(d.ns,d.ns)}
  if(d.glow){o.emissive=new Color(o.color);o.emissiveIntensity=.85}
  if(d.sheen){m=new MeshPhysicalMaterial(o);m.sheen=1;m.sheenRoughness=.42;m.sheenColor=new Color(o.color).lerp(new Color(0xffffff),.35)}else m=new MeshStandardMaterial(o);
  m.userData.fin=v;MT.set(key,m);return m}
// 使わなくなった素材を片づける（絵は大きいので、ためておかない）。use＝いま使っている素材
export function tidy(use){const ids=new Set;for(const[k,m]of MT){if(use.has(m)){ids.add(parse(m.userData.fin).d.id);continue}for(const n of['map','normalMap','roughnessMap'])m[n]?.dispose();m.dispose();MT.delete(k)}for(const id in TX)if(!ids.has(id))drop(id)}
const drop=id=>{for(const n in TX[id]){const t=TX[id][n];t.dispose();t.image.width=t.image.height=0}delete TX[id]};
// えらぶ画面の、小さな見本。木は軽く描き、ほかは絵を作って切り取る
const CH={},Z=60;
export const chip=id=>CH[id]??=(()=>{const c=canvas(Z,Z),x=c.getContext('2d'),d=def[id];if(!d.make)return c;const w=/^(?:(st|hb|pn)-)?(\w+)$/.exec(id);
  if(WOOD[w[2]]){const G=rings(),I=x.createImageData(Z,Z),k=w[2],W=10,N=3;for(let j=0,n=0;j<Z;j++)for(let i=0;i<Z;i++,n++){let b=0,X=i*5,Y=j*2,e=9;if(w[1]==='st'||w[1]==='pn'){const[p,q]=w[1]==='st'?[i,j]:[j,i],r=floor(q/12);b=r*7+floor((p+r*23)/44);X=p*5;Y=(q%12)*6;e=min(q%12,(p+r*23)%44)}else if(w[1]==='hb'){const p=(i+j)*.7071+60,q=(j-i)*.7071+120,a=floor(p/W),o=floor(q/W),m=2*N,g=((a-o)%m+m)%m;if(g<N){b=o*3+floor((a-o)/m)*5;X=(g*W+p%W)*5;Y=(q%W)*6;e=min(q%W,g*W+p%W)}else{b=a*5+floor((a-o)/m)*3+1;X=((m-1-g)*W+q%W)*5;Y=(p%W)*6;e=min(p%W,(m-1-g)*W+q%W)}}
      const s=w[1]?(.84+((b*37%11+11)%11)/11*.30)*(e<1?.55:1):1,v=woodPix(k,((floor(Y)+b*61+4096)%G.H)*G.W+(floor(X)+b*97+8192)%G.W);for(let q=0;q<3;q++)I.data[n*4+q]=v[q]*s;I.data[n*4+3]=255}x.putImageData(I,0,0);return c}
  const had=TX[id],s=set(id).map.image,k=min(s.width,s.height)*(/tile|brick|tatami|biscuit|waffle|chocobar|foam|quilt|sprinkle|berry/.test(id)?.55:/dots|candy|punch|carbon/.test(id)?.9:/plaster|concrete/.test(id)?.9:.3);x.drawImage(s,8,8,k,k,0,0,Z,Z);if(!had)drop(id);return c})();
