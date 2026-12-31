// アプリの服（3D）その2：ステージや変身の、はなやかな衣装
import {Vector3} from 'three';
import {smin,ell} from './body.js';
import {step,smax,along,LOW,ONE} from './cloth.js';
import {TAU,mix,FrontSide,BackSide,DoubleSide} from './drape.js';
import {arm,cuff,lines,armRib,upRib,sneaker,patch} from './tailor.js';
const {sin,cos,abs,min,max,hypot,PI}=Math;
export const GOLD=['#d9a441',.30,{metalness:.55}],gold=K=>K.mat(...GOLD);
// 金ボタン
export const button=(K,g,m,x,y,off,r=.024)=>{const b=K.group(),q=K.ball(r,m,18);q.scale.z=.55;b.add(q);const t=K.torus(r*.82,r*.20,m,20);t.position.z=r*.18;b.add(t);K.pin(g,b,x,y,off)};
// 白タイツ・手ぶくろなど、一色のうすい布
export const plain=(K,col,o)=>K.cloth({pic:K.paint(E=>{E.all(col);E.weave('knit',.03)},ONE),round:.02,...o});
// セーラーえり。体の表面にのせる。edge(t)＝角度ごとの、すその高さ
export const sailor=(K,m,edge,{gap=.10,off=.075,rim,ruf,rm,U=84}={})=>{const V=8,F=(u,v)=>{const t=gap+u*(TAU-gap*2),y1=edge(t),y=mix(1.150-.03*cos(t),y1,v),p=K.skinPt(t,y,off+.012*sin(v*PI),1),k=min(1,.60+.62*v**.6),q=.30/max(.3,hypot(p.x,p.z));const c=1-.14*step(.55,.95,abs(sin(t)));return[p.x*max(k,q)*c,y+.020*(1-v),p.z*max(k,q)]};K.sheet(U,V,F,m,{arm:.55});
  if(ruf)K.sheet(U*2,3,(u,v)=>{const a=F(u,1),t=gap+u*(TAU-gap*2),w=cos(t*24);return[a[0]*(1+.075*v+.018*v*w),a[1]-.045*v-.014*v*w-.004,a[2]*(1+.075*v+.018*v*w)]},ruf,{arm:.55});
  if(rm)K.cord(U,t=>F(t,1),.0095,rm,{arm:.55});if(rim)for(const v of rim)K.cord(U,t=>{const p=F(t,v);return[p[0]*1.012,p[1]+.004,p[2]*1.012]},.0062,rm,{arm:.55})};
// フリルのだん
export const tier=(K,o,m,{rm,r=.008,U=180,V=12}={})=>{const F=K.bell(o),f=(u,v,s)=>F(u*TAU,v,s);K.sheet(U,V,f,m,{ring:1});if(rm)K.cord(U,(t,s)=>f(t,1,s),r,rm);return F};
// 袖口の輪
export const hoop=(K,t,r,w,m)=>{for(const s of[1,-1]){const g=K.group(),q=K.torus(r,w,m,48);q.quaternion.setFromUnitVectors(new Vector3(0,0,1),K.armDir(s));q.position.copy(K.armAt(s,t));g.add(q);K.on(s>0?'armL':'armR',g)}};
export const D2={
  // 星夜のステージスーツ
  'outfit-stage'(K){const bk='#23232d',d='#0b0b12',gd='#dfae4a';
    K.cloth({pic:K.paint(E=>{E.all(bk);E.weave('fleece',.14);E.sides(()=>{E.seam('M0 .60L0 .30',d);for(const s of[-1,1])E.soft(`M${s*.06} .33C${s*.13} .30 ${s*.2} .315 ${s*.28} .345`,.05,.25);E.fill('M-.6 .05L.6 .05L.6 .168L-.6 .168Z',gd);E.line('M-.6 .168L.6 .168',d,.006,{lift:-.8})})},LOW),torso:.030,leg:(x,y)=>.044+.006*sin(y*32+x*8)*step(.2,.3,y),hem:.110,cut:[(x,y)=>y-.62],lo:[-.62,.04,-.55],w:[1.24,.66,1.1]});
    // 中のシャツ：えりの高い黒
    K.cloth({pic:K.paint(E=>{E.all('#2e2e39');E.weave('knit',.07);E.front(()=>{E.seam('M0 1.1L0 .5',d);for(const s of[-1,1])E.soft(`M${s*.10} .95L${s*.07} .55`,.04,.2)})}),torso:(x,y)=>.034+.014*step(.7,.5,y),leg:.036,cut:[(x,y)=>y-1.16,(x,y)=>.47-y],lo:[-.60,.40,-.50],w:[1.2,.84,1.0]});
    const open=y=>.10+.20*step(.62,1.06,y)+.02*step(.6,.5,y),hem=(x,z)=>z>0?.480-.045*step(.10,.42,abs(x)):.470;
    K.cloth({pic:K.paint(E=>{E.all('#1d1d28');E.weave('fleece',.12);const sky=(n,w)=>{for(let i=0;i<n;i++){const x=(E.rnd()*2-1)*w,y=.42+E.rnd()*.80,q=E.rnd(),r=.010+E.rnd()*.014;q<.30?E.star(x,y,r*1.25,i%3?gd:'#fff4dc',(E.rnd()-.5)*.5):q<.36?E.line(`M${x+.016} ${y+.018}C${x-.018} ${y+.018} ${x-.018} ${y-.018} ${x+.016} ${y-.018}`,gd,.009,{lift:.3}):E.dot(x,y,r*.32,i%4?'#efc873':'#ffffff')}
          for(let i=0;i<8;i++){let x=(E.rnd()*2-1)*(w-.1),y=.52+E.rnd()*.6,p='M'+x.toFixed(3)+' '+y.toFixed(3);const L=[[x,y]];for(let k=0;k<4;k++){x+=(E.rnd()-.35)*.07;y+=(E.rnd()-.5)*.08;L.push([x,y]);p+='L'+x.toFixed(3)+' '+y.toFixed(3)}E.line(p,'#e8c77c',.0028,{a:.55});for(const[a,b]of L)E.dot(a,b,.0058,'#f7dc9a')}};
        E.sides(()=>{sky(60,.44);E.line('M-.7 .985L-.7 .985',null,0)});E.arms(()=>{sky(80,.9);for(const s of[-1,1]){for(const u of[.14,.24])E.soft(`M${arm(s,u,-.18)}C${arm(s,u+.03,-.06)} ${arm(s,u+.01,.04)} ${arm(s,u+.03,.10)}`,.045,.2);}})}),
      torso:(x,y)=>.062+.030*step(.80,.50,y),leg:.078,arm:(x,y,z)=>.048+.028*step(.02,.38,along(x,y,z)),fade:1,wrist:.402,s:.030,cut:[(x,y,z)=>hem(x,z)-y,(x,y,z)=>y-1.13,(x,y,z)=>z>0?open(y)-abs(x):-1],lo:[-.88,.40,-.60],w:[1.76,.86,1.20]});
    const g=K.group(),gm=gold(K),cr=K.mat('#f6e9c8',.55);
    // 金のふち：前のえりから、すそへぐるり
    for(const s of[-1,1]){const L=[];for(let i=0;i<=22;i++){const y=1.075-i*.0268;L.push(K.at(s*(open(y)+.006),y,.088+.012*step(.8,.5,y)-.018*step(.9,1.07,y)))}g.add(K.tube(L,.0145,gm,50,7));for(const y of[.80,.695,.590])button(K,g,gm,s*(open(y)+.078),y,.092,.026)}
    const R=[];for(let i=0;i<=60;i++){const t=-PI+.30+(i/60)*(TAU-.60)+PI,p=K.skinPt(t,.5,.088,0);p.y=hem(p.x,p.z)+.012;R.push(p)}g.add(K.tube(R.filter(p=>p.z<0||abs(p.x)>.12),.0150,gm,90,7));K.bits(g,{soft:1});
    // えんび服のすそ（うしろの2まい）
    const m=K.fab('#1d1d28',{side:BackSide}),li=K.fab('#b98a35',{side:FrontSide});for(const k of[-1,1]){const T=(u,v,s)=>{const w=mix(.62,.05,v**1.5),t=PI+k*(.12+.10*v+u*w),y=mix(.56,s?.36:.13,v),r=1+.10*sin(v*PI*.6);return[sin(t)*mix(.50,.60,v)*r,y,cos(t)*(mix(.415,s?.86:.60,v))*r]};K.sheet(14,14,(u,v,s)=>T(k>0?1-u:u,v,s),[li,m].reverse());for(const u of[0,1])K.cord(20,(t,s)=>T(u,t,s),.0125,gm)}
    hoop(K,.386,.196,.0175,gm);
    // クリーム色の蝶ネクタイ
    const h=K.group(),b=K.bow(cr,.165,.165,0);b.position.set(0,.985,.455);b.rotation.x=-.12;h.add(b);K.on('chest',h)},
  // ゆめかわアイドル衣装
  'outfit-idol'(K){const pk='#ef92ae',dp='#c85f80',wh='#fdf8f4',gm=gold(K),pm=K.fab(pk),wm=K.fab(wh);
    plain(K,wh,{torso:.014,leg:.013,hem:.10,cut:[(x,y)=>y-.62],lo:[-.62,.04,-.55],w:[1.24,.66,1.1]});
    // 3だんのスカート
    const S=(y1,k)=>({y0:.665-k*.02,y1,rx0:.440-k*.02,rz0:.345-k*.02,rx1:.655-k*.004,rz1:.575-k*.004,sy:[.655-k*.028,.450-k*.034,.42-k*.034],sz:[.560+k*.016,.68+k*.016,.585+k*.016],sx:.710+k*.012,e:.72});
    const pleat=K.fab(pk,{w:512,draw:(c,w,h)=>{for(let i=0;i<26;i++){const x=(i+.5)/26*w,q=c.createLinearGradient(x-10,0,x+10,0);q.addColorStop(0,'#b94f7300');q.addColorStop(.5,'#b94f7355');q.addColorStop(1,'#b94f7300');c.fillStyle=q;c.fillRect(x-10,0,20,h)}c.fillStyle='#fff3f2';c.fillRect(0,h*.80,w,h*.045)}});
    tier(K,{...S(.305,2),w:.030,n:30,dip:.012},K.fab('#c3a6ec'));tier(K,{...S(.360,1),w:.030,n:30,dip:.012},K.fab('#a9c8f2'));const F=tier(K,{...S(.420,0),w:.030,n:26,knife:1},pleat,{U:260});
    // 白い上着
    const hem=x=>.545+.018*abs(sin(x*15));K.cloth({pic:K.paint(E=>{E.all(wh);E.weave('knit',.05);E.sides(b=>{E.line('M-.7 .578C-.4 .562 .4 .562 .7 .578',pk,.012);E.line('M-.7 .553C-.4 .537 .4 .537 .7 .553','#e2b45c',.012,{lift:.4});if(b)E.seam('M0 1.1L0 .55','#d8cfd6');for(const s of[-1,1])E.line(`M${s*.235} 1.1C${s*.200} .92 ${s*.215} .72 ${s*.255} .55`,'#e2b45c',.0125,{lift:.4});for(const s of[-1,1])E.soft(`M${s*.33} .86C${s*.35} .76 ${s*.36} .68 ${s*.40} .6`,.05,.08)});E.front(()=>{E.line('M.0 1.1L.0 .55','#d9cdd2',.006,{lift:-1});for(const s of[-1,1])E.soft(`M${s*.05} .80L${s*.07} .60`,.04,.08)});
        E.arms(()=>{E.fill('M-1 .3L1 .3L1 1.4L-1 1.4Z',pk);for(const s of[-1,1]){for(let i=-5;i<=5;i++)E.soft(`M${arm(s,-.02,i*.03)}C${arm(s,.08,i*.045)} ${arm(s,.16,i*.045)} ${arm(s,.245,i*.030)}`,.018,.13,'#8e2f55');E.fill(cuff(s,.262,.5),wh);E.line(`M${arm(s,.262,-.3)}L${arm(s,.262,.3)}`,'#b85c7c',.007,{lift:-1})}})}),
      torso:(x,y)=>.052+.062*step(.74,.56,y),leg:(x,y)=>.104,arm:(x,y,z)=>{const t=along(x,y,z);return t<.27?.050+.105*sin(PI*step(-.10,.285,t)**.9)**.8:.062},wrist:.355,s:.030,cut:[(x,y,z)=>hem(x)-y,(x,y)=>y-1.14],lo:[-.92,.47,-.62],w:[1.84,.90,1.24]});
    sailor(K,K.fab(pk),t=>mix(.905+.075*step(0,.9,t),.90,step(2.1,2.6,min(t,TAU-t)))+.150*step(.45,1.2,min(t,TAU-t))*step(2.55,1.9,min(t,TAU-t)),{gap:.05,rim:[.72,.86],rm:K.mat('#fff2f0',.8)});
    const g=K.group();for(const s of[-1,1]){for(const y of[.775,.695,.615])button(K,g,gm,s*.125,y,.066+.03*step(.72,.6,y),.025)}K.bits(g);
    for(const s of[-1,1]){const c=K.group(),p=K.armAt(s,.312),q=K.ball(.024,gm,16);q.position.copy(K.at(p.x,p.y+.03,.068));q.scale.z=.6;c.add(q);K.bits(c)}
    // 胸の大きなリボンと星、腰のむらさきのリボン
    const c=K.group(),b=K.bow(pm,.225,.215,.215,{rim:K.mat('#ffd9dc',.7),spread:.34,tw:1.15});b.position.set(0,.930,.475);b.rotation.x=-.10;c.add(b);const st=K.star(.062,gm);st.position.set(0,.932,.532);st.rotation.x=-.10;c.add(st);K.on('chest',c);
    const v=K.group(),vb=K.bow(K.fab('#b494e4'),.120,.125,.165,{rim:K.mat('#f3e7ff',.7),spread:.22});v.add(vb);K.ride(v,F,.72,.30,.03);
    const wb=K.mat('#ffd9dc',.7);K.boots({c:'#ec8aa8',so:'#f0d2a4',top:null,h:.215,extra:(g,s,sf)=>{K.frill(g,wm,.212,.188);const b=K.bow(K.fab('#fbc3d2'),.075,.075,.055,{rim:wb});b.position.copy(sf(0,.165)).add(new Vector3(0,.004,.016));b.rotation.x=-.45;g.add(b);for(const y of[.165,.115]){const q=K.ball(.0165,gm,12),p=sf(s*.105,y);q.position.copy(p);g.add(q)}}})},
  // 魔法少女ドレス
  'outfit-magical'(K){const lv='#bd9cec',dl='#7e5cb8',wh='#fdf9fb',pk='#f07da6',gm=gold(K),wm=K.fab(wh),pm=K.fab(pk),rim=K.mat('#ffd3df',.7);
    plain(K,wh,{torso:.014,leg:.013,hem:.10,cut:[(x,y)=>y-.62],lo:[-.62,.04,-.55],w:[1.24,.66,1.1]});plain(K,'#fbf5fc',{arm:.016,wrist:9,cut:[(x,y,z)=>.20-along(x,y,z)],lo:[-1.0,.45,-.35],w:[2.0,.75,.75]});
    const S=(y0,y1,k)=>({y0,y1,rx0:.435-k*.015,rz0:.340-k*.015,rx1:.640+k*.012,rz1:.560+k*.012,sy:[.675-k*.034,.485-k*.048,.45-k*.048],sz:[.550+k*.020,.66+k*.024,.565+k*.024],sx:.695+k*.018,e:.72}),L=K.fab(lv);
    tier(K,{...S(.63,.292,2),w:.034,n:22,dip:.016},L,{rm:gm});const F2=tier(K,{...S(.65,.372,1),w:.034,n:22,dip:.016},wm,{rm:gm}),F1=tier(K,{...S(.67,.455,0),w:.032,n:18,dip:.016},L,{rm:gm});
    for(const[F,A,v]of[[F1,[-1.0,1.0],.80],[F2,[-.62,0,.62],.86]])for(const a of A){const q=K.group();q.add(K.star(.036,gm));K.ride(q,F,a,v,.016)}
    // 胴：両わきがラベンダー、前は白にピンクのあみ上げ
    K.cloth({pic:K.paint(E=>{E.all(lv);E.weave('knit',.05);E.sides(b=>{E.line('M-.7 .615C-.4 .595 .4 .595 .7 .615','#e2b45c',.016,{lift:.5});if(b)for(const s of[-1,1])E.seam(`M${s*.2} 1.1C${s*.16} .9 ${s*.16} .8 ${s*.2} .6`,dl)});
        E.front(()=>{E.fill('M-.235 1.2C-.195 .95 -.195 .8 -.225 .60L.225 .60C.195 .8 .195 .95 .235 1.2Z',wh);for(const s of[-1,1]){for(let i=0;i<13;i++)E.dot(s*(.232-.028*sin((i+1)/14*PI)),.615+i*.040,.024,wh,.4);E.line(`M${s*.205} 1.2C${s*.170} .95 ${s*.170} .8 ${s*.200} .60`,'#e2b45c',.0115,{lift:.5});E.line(`M${s*.072} 1.1L${s*.072} .61`,'#e2b45c',.009,{lift:.4})}for(let i=0;i<7;i++){const y=.625+i*.042;E.line(`M-.066 ${y}L.066 ${y+.042}M.066 ${y}L-.066 ${y+.042}`,pk,.0115,{lift:.5})}});
        E.arms(()=>{for(const s of[-1,1]){for(let i=-5;i<=5;i++)E.soft(`M${arm(s,-.02,i*.03)}C${arm(s,.07,i*.045)} ${arm(s,.13,i*.045)} ${arm(s,.20,i*.032)}`,.018,.13,'#4a2c86');E.fill(cuff(s,.208,.255),pk,.3);E.fill(cuff(s,.255,.5),wh)}})}),
      torso:(x,y)=>.050+.018*step(.72,.60,y),arm:(x,y,z)=>{const t=along(x,y,z);return t<.215?.050+.100*sin(PI*step(-.10,.235,t)**.9)**.8:t<.25?.066:.050},wrist:.262,s:.030,cut:[(x,y)=>.595-y,(x,y)=>y-1.14],lo:[-.90,.52,-.60],w:[1.80,.84,1.20]});
    // そでのフリル
    K.sleeve([[.150,.235],[.176,.262],[.205,.300]],wm,{w:.06,n:13});
    sailor(K,L,t=>{const a=min(t,TAU-t);return .925+.055*step(0,.9,a)-.02*step(1.8,2.6,a)+.150*step(.45,1.2,a)*step(2.55,1.9,a)},{gap:.05,rim:[.80],rm:gm,ruf:wm});
    const g=K.group();for(const s of[-1,1]){for(const y of[.745,.670])button(K,g,gm,s*.130,y,.070,.024)}K.bits(g);
    // 胸のリボンと、つばさのついたハート
    const c=K.group(),b=K.bow(pm,.235,.225,.20,{rim,spread:.36,tw:1.15}),J=K.group();b.position.set(0,.930,.485);b.rotation.x=-.10;c.add(b);const h=K.heart(.050,K.mat('#ff4f8b',.14,{emissive:'#a3134a',emissiveIntensity:.35})),hh=K.heart(.066,gm);hh.position.z=-.012;J.add(h,hh);for(const s of[-1,1])for(const[l,a,y]of[[.062,.55,.030],[.050,.25,.004],[.036,-.05,-.018]]){const w=K.ball(1,gm,12);w.scale.set(l*.62,.0135,.011);w.position.set(s*(.068+l*.42),y,-.004);w.rotation.z=s*a;J.add(w)}const sp=K.star(.026,gm);sp.position.set(0,.076,0);J.add(sp);J.position.set(0,.930,.560);J.rotation.x=-.10;c.add(J);
    const wst=K.star(.040,gm);wst.position.copy(K.at(0,.622,.085));c.add(wst);const bb=K.bow(pm,.255,.245,.25,{rim,spread:.62,tw:1.4});bb.position.set(0,.715,-.490);bb.rotation.set(-.22,PI,0);c.add(bb);K.on('chest',c);
    K.boots({c:'#ee7ba4',so:'#e3b45c',h:.235,wide:.186,extra:(g,s,sf)=>{K.frill(g,wm,.232,.188);const b=K.bow(pm,.078,.078,0,{rim}),p=sf(0,.195);b.position.copy(p).add(new Vector3(0,0,.016));b.rotation.x=-.25;g.add(b);const q=K.star(.026,gm);q.position.copy(p).add(new Vector3(0,.002,.040));g.add(q);for(const y of[.140,.100]){const e=K.ball(.0155,gm,12);e.position.copy(sf(0,y));g.add(e)}for(const k of[-1,1]){const L=[];for(let i=0;i<7;i++)L.push(sf(k*(.075+.018*i/6),.225-i*.026));g.add(K.tube(L,.0065,gm,16,6))}}})},
  // 魔法学院のローブ
  'outfit-wizard'(K){const gr='#24503f',vi='#7f5cb0',gm=gold(K);
    K.cloth({pic:K.paint(E=>{E.all('#4c4853');E.weave('fleece',.13);E.sides(()=>{E.seam('M0 .60L0 .30','#22202a');for(const s of[-1,1])E.soft(`M${s*.06} .33C${s*.13} .30 ${s*.2} .315 ${s*.28} .345`,.05,.22);E.line('M-.6 .225L.6 .225','#22202a',.009,{lift:-1})})},LOW),torso:.030,leg:(x,y)=>y<.228?.060:.042+.014*step(.5,.3,y),hem:.150,round:.026,cut:[(x,y)=>y-.62],lo:[-.62,.08,-.55],w:[1.24,.62,1.1]});
    sneaker(K,{c:'#5d4030',so:'#8a6748',toe:'#6b4a37',dark:'#4a3225',lace:'#caa877',in:'#3a281e'});
    // 白シャツ・ケーブル編みのベスト
    K.cloth({pic:K.paint(E=>{E.all('#fbfaf5');E.weave('knit',.05)}),torso:(x,y)=>.028+.028*step(.6,.5,y),leg:.052,arm:.030,wrist:.36,cut:[(x,y)=>y-1.16,(x,y,z)=>.432+.03*step(.10,.0,abs(x))-y],lo:[-.86,.33,-.50],w:[1.72,.94,1.0]});
    K.cloth({pic:K.paint(E=>{const c='#96949d',d='#4d4b56';E.all(c);E.weave('knit',.10);E.sides(()=>{for(let i=-9;i<=9;i++){const X=i*.058;if(i%3)for(let j=0;j<30;j++)for(const s of[-1,1])E.line(`M${X} ${.52+j*.023}L${X+s*.013} ${.535+j*.023}`,d,.007,{a:.35,lift:-.5});else for(let j=0;j<13;j++)for(const s of[-1,1])E.line(`M${X+s*.020} ${.53+j*.052}C${X+s*.020} ${.545+j*.052} ${X-s*.020} ${.565+j*.052} ${X-s*.020} ${.582+j*.052}`,s>0?'#b3b1ba':'#a8a6b0',.017,{lift:.7});E.line(`M${X+.029} .5L${X+.029} 1.2`,d,.005,{a:.4,lift:-.7})}E.rib('M-.7 .44L.7 .44L.7 .535L-.7 .535Z',c,upRib(.44,.535,44),d,.6);E.line('M-.7 .537L.7 .537',d,.006,{lift:-1})})}),
      torso:(x,y)=>.050+.022*step(.7,.55,y),leg:.070,cut:[(x,y)=>.475-y,(x,y)=>y-1.13,(x,y,z)=>z>0?(.94-y+abs(x)*1.7)*-.48:-1],lo:[-.60,.42,-.56],w:[1.2,.76,1.1]});
    const h=K.group(),wh=K.mat('#fdfcf7',.85,{side:2});for(const s of[-1,1])h.add(patch(K,12,10,(u,v)=>{const a=[.012+.250*u,1.075+.040*u],b=[.095+.120*u,.905+.075*u];return K.at((a[0]+(b[0]-a[0])*v)*s,a[1]+(b[1]-a[1])*v,.060+.020*v*(1-.3*u))},.012,wh));
    // ネクタイ：むらさきに金の星
    const tm=K.fab('#6d4a9e',{draw:(c,w,H)=>{c.fillStyle='#58398a';for(let i=-4;i<12;i++){c.save();c.translate(0,i*32);c.rotate(-.5);c.fillRect(-40,0,w*2,5);c.restore()}}});h.add(patch(K,8,20,(u,v)=>{const w=mix(.036,.074,v**.8)*(v>.86?1-(v-.86)/.14*.96:1);return K.at((u*2-1)*w,.965-.385*v,.098+.012*sin(v*PI))},.014,tm));const kn=K.ball(1,tm,16);kn.scale.set(.050,.044,.034);kn.position.copy(K.at(0,.985,.105));h.add(kn);for(const y of[.830,.665]){const q=K.group(),a=K.star(.030,gm,.30,.006);q.add(a);K.pin(h,q,0,y,.122)}
    for(const y of[.720])for(const x of[-.030,.030]){const q=K.ball(.006,gm,8);q.position.copy(K.at(x,y,.116));h.add(q)}K.bits(h,{soft:1});
    // ローブ：前のあいた、すそまでのマント
    const cl=K.fab(gr,{side:FrontSide,rep:[6,3],g:.16}),li=K.fab(vi,{side:BackSide,rep:[6,3]}),H=K.bell({y0:1.10,y1:.225,rx0:.415,rz0:.330,rx1:.690,rz1:.610,w:.030,n:9,sy:[.36,.330,.30],sz:[.72,.77,.67],sx:.80,e:.85}),ed=v=>mix(.40,.50,v),O=(u,v,s)=>{const e=ed(v);return H(e+u*(TAU-2*e),v,s)};
    K.sheet(150,22,O,[cl,li]);for(const u of[0,1])K.cord(44,(t,s)=>O(u,t,s),.0165,gm);K.cord(150,(t,s)=>O(t,1,s),.0165,gm);
    K.sleeve([[.10,-.06],[.180,-.03],[.200,.10],[.262,.365]],cl,{w:.018,n:7});K.sleeve([[.176,.0],[.196,.10],[.257,.365]],li,{w:.018,n:7});hoop(K,.365,.262,.0160,gm);
    // フード：肩をおおって、前は金のふち
    const C=(u,v)=>{const e=mix(.45,.80,v),t=e+u*(TAU-2*e),b=step(.2,1,-cos(t)),y1=mix(.905,.80,b),y=mix(1.165,y1,v**1.25),k=mix(.36,.60,v**.75),kz=mix(.315,.475+.05*b,v**.75);return[sin(t)*k,y+.030*sin(v*PI),cos(t)*kz]};
    K.sheet(96,12,C,[cl,li],{arm:.6});K.cord(96,t=>C(.13+t*.74,1),.0135,gm,{arm:.6});
    // フード：首まわりにふっくら。内がわはむらさき
    K.cloth({pic:K.paint(E=>{E.all(gr);E.weave('fleece',.16);E.front(()=>{for(const s of[-1,1]){E.fill(`M${s*.12} .80L${s*.235} .97C${s*.33} 1.04 ${s*.40} 1.10 ${s*.42} 1.35L0 1.35L0 .8Z`,vi);E.line(`M${s*.12} .80L${s*.235} .97C${s*.33} 1.04 ${s*.40} 1.10 ${s*.42} 1.35`,'#dba94c',.020,{lift:.6});E.soft(`M${s*.20} 1.02C${s*.26} 1.08 ${s*.30} 1.12 ${s*.32} 1.2`,.05,.2)}});E.back(()=>{E.soft('M-.30 .98C-.15 .86 .15 .86 .30 .98',.07,.30)})}),lo:[-.72,.72,-.70],w:[1.44,.62,1.30],s:.028,
      add:(d,x,y,z)=>{const t=Math.atan2(x,z),f=(1+cos(t))/2,q=hypot(x/.465,z/.385),yr=1.145-.125*f*f,ring=hypot((q-1)*.42*max(.6,q),(y-yr)*.95)-(.088-.012*f);return smax(smin(ring,ell(x,y-.945,z+.425,.34,.185,.105),.07),z>0?(.150+.11*step(.95,1.10,y))-abs(x):-1,.03)}});
    // 金のくさりと三日月
    const g=K.group(),L=[];for(let i=0;i<=24;i++){const u=i/24*2-1;const x=u*.205,y=.945-.105*(1-u*u);L.push(new Vector3(x,y,K.at(x,y,.125).z+.022*(1-u*u)))}g.add(K.tube(L,.0095,gm,40,7));for(const s of[-1,1]){const q=K.ball(.032,gm,16);q.scale.z=.7;q.position.copy(L[s>0?24:0]);g.add(q)}const mo=K.moon(.050,gm);mo.position.copy(L[12]).add(new Vector3(0,-.012,.020));mo.rotation.z=.35;g.add(mo);K.on('chest',g)},
};
