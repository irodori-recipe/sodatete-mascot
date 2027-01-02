// お風呂場にいる間、体にまくふかふかのバスタオル。どの相棒も同じ形で、体の色がうすい子は、ミント色のタオルにする
// 服（wear.js）と同じ布のしくみで作る。アプリの服の一覧には入れない
import {kit,step} from './cloth.js';
import {drape,TAU,mix} from './drape.js';
const {sin,cos,hypot}=Math;
export function wrapOf(M){const K=drape(kit(M),M);
  const[r,g,b]=[1,3,5].map(i=>parseInt(M.K.c.slice(i,i+2),16)),pale=!M.hair&&.3*r+.59*g+.11*b>205,[base,line,edge]=pale?['#a9dccb','#fffaf0','#cdeee2']:['#fffaf0','#a9d3c6','#fff3e2'];
  const pile=K.fab(base,{rough:.98,g:.20,w:512,h:256,draw(c,w,h){c.fillStyle=line;for(const[y,d]of[[.80,.050],[.875,.022]])c.fillRect(0,h*y,w,h*d);c.globalAlpha=.10;c.fillStyle='#8a7a62';for(let i=0;i<9;i++)c.fillRect((i*67+20)%w,0,7,h);c.globalAlpha=1}}),rim=K.fab(edge,{rough:.98,g:.20});
  // 胸の上からひざの上まで。すわると、ひざにそって前へのびる
  const way=(L,v)=>{for(let i=1;i<L.length;i++)if(v<=L[i][0]){const t=(v-L[i-1][0])/(L[i][0]-L[i-1][0]),q=t*t*(3-2*t)*.35+t*.65;return mix(L[i-1][1],L[i][1],q)}return L.at(-1)[1]},pw=(x,e)=>Math.sign(x)*Math.abs(x)**e;
  const YF=[[0,.990],[.48,.690],[.76,.672],[1,.455]],ZF=[[0,.345],[.48,.400],[.76,.515],[1,.545]],XS=[[0,.440],[.5,.535],[1,.580]];
  const F=(th,v,s)=>{const c=cos(th),n=sin(th),q=v**.72,w=1+.010*v*v*cos(th*5);if(!s)return[n*mix(.440,.585,q)*w,.990-.775*v,c*mix(.345,.455,q)*w];
    const f=step(-.05,.55,c),k=1-.34*f*step(.25,.8,v);return[pw(n,k)*way(XS,v),mix(mix(.990,c<0?.27:.33,v),way(YF,v),f),c>0?pw(c,k)*mix(.40,way(ZF,v),f):c*mix(.345,.43,v)]},out=(p,d)=>{const l=hypot(p[0],p[2])||1;return[p[0]+p[0]/l*d,p[1],p[2]+p[2]/l*d]};
  K.sheet(120,14,(u,v,s)=>F(u*TAU,v,s),pile,{ring:1});
  // 上のおりかえしと、上下のふち、前のかさなり
  K.sheet(120,3,(u,v,s)=>out(F(u*TAU,v*.125,s),.008+.022*sin(Math.PI*(.15+v*.8))),rim,{ring:1});
  K.cord(96,(t,s)=>out(F(t*TAU,.002,s),.008),.015,rim,{ring:1});K.cord(96,(t,s)=>F(t*TAU,1,s),.012,rim,{ring:1});
  const TH=.50;K.sheet(5,14,(u,v,s)=>out(F(TH-.55+u*.55,v,s),.006+.016*u),pile);K.cord(20,(t,s)=>out(F(TH,t,s),.022),.010,rim);
  for(const m of K.out){const b=m.userData.bone;(b?M.B[b]:M.g).add(m);m.traverse(e=>{e.userData.of='bath-towel'})}
  return{step(v,s){for(const m of K.out)m.visible=v;if(v)K.sit(s)}}}
