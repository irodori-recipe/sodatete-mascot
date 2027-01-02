// アプリの服（3D）。2Dの絵をもとに、布のしくみ（cloth.js）で作る。名前は、アプリのアイテムのidと同じ
import {Vector3} from 'three';
import {ell,smin} from './body.js';
import {kit,step,smax,along,LOW,ALL} from './cloth.js';
import {drape} from './drape.js';
import {arm,cuff,lines,armRib,upRib,fold,sneaker,jeans,mic,c_fade,patch} from './tailor.js';
import {D2} from './wear2.js';
import {D3} from './wear3.js';
import {D4} from './wear4.js';
import {D5} from './wear5.js';import {D6} from './wear6.js';
const {sin,cos,abs,min,max,hypot,PI}=Math;
const D={
  // デニムサロペット：白いTシャツ＋デニム
  'outfit-salopette'(K){
    K.cloth({pic:K.paint(E=>{E.all('#fbfaf6');E.weave('knit',.05);E.arms(()=>{for(const s of[-1,1]){E.line(`M${arm(s,.222,-.3)}L${arm(s,.222,.3)}`,'#cfd2dc',.007,{lift:-.8});for(const u of[.05,.13])E.soft(`M${arm(s,u,-.16)}C${arm(s,u+.03,-.06)} ${arm(s,u+.02,.02)} ${arm(s,u+.03,.08)}`,.04,.09,'#38405c')}});E.front(()=>E.line('M-.30 1.10C-.2 .985 .2 .985 .30 1.10','#dfe1e8',.022,{lift:.6}))}),
      torso:.028,arm:(x,y,z)=>.044+.044*step(.0,.22,along(x,y,z)),wrist:.250,cut:[(x,y)=>y-1.17,(x,y)=>.50-y],lo:[-.80,.40,-.55],w:[1.6,.86,1.1]});
    const top=(x,z)=>{const a=abs(x),f=z>0;return f?.945-.36*step(.250,.400,a):.90-.30*step(.21,.38,a)},strap=(x,y,z)=>smax(abs(abs(x)-(.222+.03*step(.95,1.15,y)))-.052,.86-y,.02);
    K.cloth({pic:K.paint(E=>{const d='#213c60',st='#dcb06a';E.all('#49719f');E.weave('denim',.16);
      E.sides(b=>{for(const s of[-1,1]){// 色あせと影
          c_fade(E,s*.24,.34,.17,.11,'#86a9cc',.30);c_fade(E,s*.23,.80,.16,.10,'#7d9fc4',.16);E.soft(`M${s*.03} .335C${s*.12} .29 ${s*.2} .31 ${s*.28} .345`,.06,.20);E.soft(`M${s*.10} .255C${s*.18} .235 ${s*.27} .245 ${s*.35} .27`,.04,.16);
          E.seam(`M${s*.17} 1.3L${s*.17} .95M${s*.275} 1.3L${s*.275} .95`,d);E.stitch(`M${s*.183} 1.3L${s*.183} .95M${s*.262} 1.3L${s*.262} .95`,st);
          E.line(`M${s*.05} .247C${s*.2} .235 ${s*.35} .24 ${s*.5} .25`,d,.012,{lift:-.9});E.stitch(`M${s*.05} .262C${s*.2} .25 ${s*.35} .255 ${s*.5} .265`,st)}
        E.seam('M0 .60C.004 .50 0 .42 0 .30',d);E.seam('M-.52 .600C-.3 .585 .3 .585 .52 .600',d);E.stitch('M-.52 .618C-.3 .603 .3 .603 .52 .618M-.52 .582C-.3 .567 .3 .567 .52 .582',st);
        const y=b?.90:.945;E.stitch(b?`M-.21 .878L.21 .878`:`M-.25 .922L.25 .922C.31 .90 .33 .76 .40 .615M-.25 .922C-.31 .90 -.33 .76 -.40 .615`,st)});
      E.front(()=>{const q='M-.115 .845L.115 .845L.112 .735C.108 .695 .05 .668 0 .665C-.05 .668 -.108 .695 -.112 .735Z';E.soft(q,.05,.22);E.fill(q,'#527baa',.30);E.seam(q,d);E.stitch('M-.103 .832L-.100 .738C-.096 .705 -.045 .682 0 .679C.045 .682 .096 .705 .100 .738L.103 .832',st);E.line('M-.115 .812L.115 .812',d,.006,{lift:-.6});E.stitch('M-.103 .800L.103 .800',st);
        for(const s of[-1,1]){const p=`M${s*.36} .575C${s*.33} .49 ${s*.42} .43 ${s*.56} .425`;E.soft(p,.045,.20);E.seam(p,d);E.stitch(`M${s*.343} .575C${s*.310} .478 ${s*.41} .413 ${s*.56} .408`,st)}});
      E.back(()=>{for(const s of[-1,1]){const q=`M${s*.10} .535L${s*.32} .535L${s*.315} .40L${s*.21} .365L${s*.105} .40Z`;E.fill(q,'#5078a7',.2);E.seam(q,d);E.stitch(`M${s*.112} .518L${s*.308} .518M${s*.115} .408L${s*.21} .378L${s*.305} .408`,st)}})},ALL),
      torso:(x,y,z)=>.050+.012*step(.75,.45,y)+fold(y,x)*.4,leg:(x,y,z)=>y<.250?.074+.006*sin((y-.14)*28):.058+.014*sin(y*30+x*9)*step(.50,.34,y),hem:.140,round:.030,s:.030,
      cut:[(x,y,z)=>max(-9,smin(y-top(x,z),strap(x,y,z),.02)),(x,y)=>y-1.23]});
    const g=K.group(),br=K.mat('#c9963f',.32,{metalness:.65}),dk=K.mat('#8d6322',.4,{metalness:.6});for(const s of[-1,1]){const b=K.group();b.add(K.ball(.040,br,20));b.children[0].scale.z=.42;const r=K.torus(.030,.0055,dk,24);r.position.z=.012;b.add(r);K.pin(g,b,s*.222,.902,.066)}K.bits(g)},
  // 星空パーカー：フードつき、半そで、ひざ丈
  'outfit-hoodie'(K){const star=(E,n,r0,w=.42)=>{for(let i=0;i<n;i++){const x=(E.rnd()*2-1)*w,y=.10+E.rnd()*1.15,q=E.rnd(),r=r0*(.6+q*.9);if(abs(x)<.17&&y>.40&&y<.62&&q>.3)continue;q<.45?E.star(x,y,r*1.15,['#f7f6ff','#8fb2f5','#efcf9c'][i%3],(E.rnd()-.5)*.6):E.dot(x,y,r*.30,['#cfdcff','#8fb2f5','#f0d8ae'][i%3])}
      for(let i=0;i<7;i++){const x=(E.rnd()*2-1)*(w-.04),y=.15+E.rnd();for(let k=0;k<9;k++)E.dot(x+(E.rnd()-.5)*.09,y+(E.rnd()-.5)*.09,.0030+E.rnd()*.002,'#a9c0f2')}};
    const base=E=>{E.all('#3a4f82');E.weave('fleece',.10);for(const x of[E.c]){for(let i=0;i<26;i++){const X=E.rnd()*E.W*2,Y=E.rnd()*E.H,R=60+E.rnd()*120,q=x.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,i%2?'rgba(20,34,84,.30)':'rgba(92,122,190,.22)');q.addColorStop(1,'rgba(30,50,110,0)');x.fillStyle=q;x.fillRect(X-R,Y-R,R*2,R*2)}}};
    K.cloth({pic:K.paint(E=>{base(E);E.sides(()=>{star(E,42,.021);for(const s of[-1,1])E.soft(`M${s*.03} .335C${s*.12} .30 ${s*.2} .32 ${s*.28} .35`,.05,.2);E.line('M-.6 .205L.6 .205','#1c2f63',.007,{lift:-.8})})},LOW),torso:.030,leg:(x,y)=>.052+.010*step(.35,.2,y),hem:.170,cut:[(x,y)=>y-.60],lo:[-.62,.10,-.55],w:[1.24,.56,1.1]});
    const hood=(d,x,y,z,b)=>{const t=Math.atan2(x,z),f=(1+cos(t))/2,q=hypot(x/.475,z/.395),yr=1.140-.115*f*f,r=.108-.010*f,ring=hypot((q-1)*.43*max(.6,q),(y-yr)*.95)-r;return smin(smin(d,ring,.035),ell(x,y-.965,z+.400,.35,.200,.135),.06)};
    K.cloth({pic:K.paint(E=>{base(E);const d='#16264f';E.sides(b=>{star(E,40,.023);E.line('M-.7 .375L.7 .375',d,.007,{lift:-.9});});E.arms(()=>{star(E,70,.023,.85);for(const s of[-1,1])E.line(`M${arm(s,.262,-.3)}L${arm(s,.262,.3)}`,d,.007,{lift:-.9})});
      E.front(()=>{const q='M-.110 .625L.110 .625C.125 .56 .165 .535 .190 .505L.190 .425L-.190 .425L-.190 .505C-.165 .535 -.125 .56 -.110 .625Z';E.soft(q,.05,.26);E.line(q,d,.009,{lift:-1});E.stitch('M-.095 .610L.095 .610',d);E.star(.185,.835,.052,'#f3c878',.12,.56);E.star(.262,.745,.028,'#f0c989',-.2,.56);E.star(-.20,.70,.026,'#ffffff',.1);E.star(-.27,.565,.027,'#93b4f7',0);E.star(.255,.56,.026,'#93b4f7',.3);
        E.soft('M.03 .945C-.06 1.0 -.2 1.06 -.34 1.10',.06,.35);E.line('M.045 .925C-.06 .99 -.2 1.05 -.36 1.09',d,.011,{lift:-1});E.soft('M.05 .93C.10 .985 .2 1.03 .34 1.06',.045,.22);E.line('M.36 1.015C.25 1.0 .14 .965 .06 .918M-.38 1.02C-.27 1.0 -.12 .955 .04 .912',d,.008,{lift:-.8})});
      E.back(()=>{E.soft('M-.30 .93C-.15 .80 .15 .80 .30 .93',.07,.35);E.line('M-.31 .95C-.16 .795 .16 .795 .31 .95',d,.009,{lift:-1});E.soft('M-.2 1.05C-.1 .96 .1 .96 .2 1.05',.05,.25)})}),
      torso:(x,y,z)=>.048+.030*step(.72,.45,y)-.030*step(.41,.355,y)+(z>0?.012*step(.19,.165,abs(x))*step(.62,.60,y)*step(.425,.445,y):0),arm:(x,y,z)=>.046+.040*step(0,.22,along(x,y,z)),wrist:.290,cut:[(x,y)=>.335-y,(x,y)=>y-1.13],add:hood,s:.031,lo:[-.86,.27,-.68],w:[1.72,1.02,1.30]});
    const g=K.group(),m=K.mat('#eef0f8',.8),tip=K.mat('#e8c06f',.35,{metalness:.5});for(const s of[-1,1]){const a=[.070*s,.955,.150],L=[new Vector3(s*.085,.955,.485),new Vector3(s*.094,.90,.455),K.at(s*.096,.80,.085),K.at(s*.088,.735,.090)];g.add(K.tube(L,.0095,m,20,8));const b=K.ball(.0165,tip,12);b.position.copy(L[3]);b.scale.y=1.5;g.add(b)}K.bits(g)},
  // オンエア・スタジャン
  'outfit-stadium'(K){
    K.cloth({pic:K.paint(E=>{jeans(E,{c:'#363c4a',d:'#171a24',st:'#7d6a55'});E.sides(()=>E.rib('M-.6 .10L.6 .10L.6 .20L-.6 .20Z','#33373f',upRib(.09,.205,40)))},LOW),torso:.030,leg:(x,y)=>.046+.018*step(.19,.25,y)*step(.5,.3,y)+.006*sin(y*34+x*8),hem:.172,cut:[(x,y)=>y-.62],lo:[-.62,.08,-.55],w:[1.24,.62,1.1]});
    sneaker(K,{c:'#efece3',toe:'#e2ddd0',dark:'#cbc5b6',so:'#fbf9f3',lace:'#ffffff',in:'#b9b3a5'});
    const cr='#efe4c9',nv='#344c7c',d='#17264a';K.cloth({pic:K.paint(E=>{E.all(nv);E.weave('fleece',.13);E.arms(()=>{E.fill('M-1 .3L1 .3L1 1.4L-1 1.4Z',cr);for(let i=0;i<900;i++)E.dot((E.rnd()*2-1)*.9,.5+E.rnd()*.8,.004+E.rnd()*.012,E.rnd()<.5?'rgba(190,160,110,.06)':'rgba(255,255,255,.10)');for(const s of[-1,1]){for(const u of[.10,.20,.29])E.soft(`M${arm(s,u,-.17)}C${arm(s,u+.03,-.05)} ${arm(s,u+.01,.05)} ${arm(s,u+.03,.10)}`,.045,.10,'#7a5a28');E.rib(cuff(s,.352,.5),cr,armRib(s,.35,.5),'#8d7246',.5);for(const u of[.378,.402])E.line(`M${arm(s,u,-.3)}L${arm(s,u,.3)}`,nv,.0095)}});
        E.sides(b=>{E.rib('M-.68 .40L.68 .40L.68 .515L-.68 .515Z',cr,upRib(.40,.515),'#8d7246',.5);E.line('M-.68 .515L.68 .515','#0f1c3c',.006,{lift:-.9});for(const y of[.445,.470])E.line(`M-.68 ${y}L.68 ${y}`,nv,.0085);E.soft('M-.6 .535C-.3 .545 .3 .545 .6 .535',.05,.22)});
        E.front(()=>{E.soft('M.020 1.1L.020 .42',.030,.30);E.line('M.024 1.2L.024 .40',d,.008,{lift:-1});E.stitch('M-.045 1.2L-.045 .52',d);for(const s of[-1,1]){const q=`M${s*.215} .735L${s*.268} .745L${s*.335} .590L${s*.282} .578Z`;E.soft(q,.03,.25);E.fill(q,'#325699',.4);E.line(q,d,.007,{lift:-.9});E.line(`M${s*.248} .728L${s*.305} .600`,d,.007,{lift:-1})}mic(E,.205,.865,1.15,'#f3e7c8',d)});
        E.back(()=>{E.star(0,.79,.135,cr,0,.52);E.line('M-.20 .625L.20 .625',cr,.016);E.stitch('M-.20 .595L.20 .595',cr)})}),
      torso:(x,y)=>.052+.034*step(.80,.55,y)-.036*step(.535,.500,y),arm:(x,y,z)=>{const t=along(x,y,z);return .050+.026*step(.02,.24,t)-.036*step(.325,.360,t)+.007*sin(t*52)*step(.05,.12,t)*step(.34,.28,t)},wrist:.420,leg:.066,cut:[(x,y)=>.415-y,(x,y,z)=>y-1.15+.10*step(0,.4,z)],lo:[-.86,.36,-.58],w:[1.72,.92,1.16]});
    const g=K.group(),pearl=K.mat('#f3ecdc',.28),rim=K.mat('#b9ab8c',.35,{metalness:.3});for(const y of[.965,.865,.765,.665,.565,.455]){const b=K.group(),q=K.ball(.0215,pearl,16);q.scale.z=.55;b.add(q);const r=K.torus(.0215,.0040,rim,20);b.add(r);K.pin(g,b,-.012,y,y<.52?.058:.078)}
    // えり：輪を重ねた、ゴム編み
    const cm=K.mat(cr,.85),nm=K.mat(nv,.85);for(const[y,o,m,r]of[[0,.004,cm,.031],[.037,.012,nm,.0165],[.066,.006,cm,.027],[.098,.004,nm,.0165],[.122,-.012,cm,.022]])g.add(K.tube(K.neck(.985+y,1.110+y*.75,.410+o,.350+o),r,m,88,8,true));K.bits(g,{soft:1})},
  // 夜更かしラジオベスト
  'outfit-radio'(K){
    K.cloth({pic:K.paint(E=>{jeans(E,{c:'#575b61',d:'#2a2d33',st:null,kind:'fleece',grain:.12});E.sides(()=>E.line('M-.6 .245L.6 .245','#2a2d33',.009,{lift:-1}))},LOW),torso:.030,leg:(x,y)=>y<.245?.068+.006*sin((y-.14)*28):.046+.012*step(.5,.3,y)+.006*sin(y*32+x*9),hem:.140,round:.030,cut:[(x,y)=>y-.62],lo:[-.64,.08,-.55],w:[1.28,.62,1.1]});
    K.cloth({pic:K.paint(E=>{E.all('#fbfaf5');E.weave('knit',.05);E.arms(()=>{for(const s of[-1,1]){for(const u of[.13,.22,.29])E.soft(`M${arm(s,u,-.18)}C${arm(s,u+.035,-.06)} ${arm(s,u+.01,.05)} ${arm(s,u+.03,.11)}`,.045,.10,'#38405c');E.soft(`M${arm(s,.335,-.3)}L${arm(s,.335,.3)}`,.022,.25,'#38405c');E.line(`M${arm(s,.340,-.3)}L${arm(s,.340,.3)}`,'#b9bdca',.006,{lift:-1});E.stitch(`M${arm(s,.415,-.3)}L${arm(s,.415,.3)}`,'#c3c7d3')}});E.front(()=>{E.seam('M0 1.1L0 .75','#b9bdca')})}),
      torso:.026,arm:(x,y,z)=>{const t=along(x,y,z);return t>.337?.060:.040+.026*step(.02,.24,t)-.018*step(.29,.337,t)+.006*sin(t*48)*step(.05,.12,t)},wrist:.430,round:.028,cut:[(x,y)=>y-1.16,(x,y)=>.60-y],lo:[-.86,.50,-.50],w:[1.72,.78,1.0]});
    const gr='#3c6f55',d='#12402c';K.cloth({pic:K.paint(E=>{E.all(gr);E.sides(b=>{// ケーブル編み：たてに並ぶ「V」の編み目
          for(let i=-9;i<=9;i++){const X=i*.062;for(let j=0;j<24;j++){const Y=.49+j*.030,k=sin((i*7+j*3)*1.7)*.02;for(const s of[-1,1]){const q=`M${X} ${Y}C${X+s*.010} ${Y+.012} ${X+s*.022} ${Y+.020} ${X+s*.026} ${Y+.040}`;E.line(q,'#0f3a28',.0205,{lift:-.7});E.line(q,k>0?'#4b8568':'#437a5f',.0150,{lift:.75});E.line(`M${X+s*.004} ${Y+.006}C${X+s*.010} ${Y+.014} ${X+s*.018} ${Y+.020} ${X+s*.022} ${Y+.034}`,'#86b49c',.0035,{a:.5})}}E.line(`M${X+.031} .46L${X+.031} 1.3`,d,.0065,{lift:-1,a:.7})}
          E.rib('M-.68 .41L.68 .41L.68 .515L-.68 .515Z',gr,upRib(.40,.515,40),d,.7);E.line('M-.68 .517L.68 .517',d,.007,{lift:-1});for(const s of[-1,1]){const q=`M${s*.300} 1.32L${s*.330} 1.02L${s*.375} .80L${s*.47} .80L${s*.43} 1.32Z`;E.fill(q,'#386850',.35);for(let i=0;i<22;i++)E.line(`M${s*(.30+i*.0034)} ${1.22-i*.021}L${s*(.41+i*.0034)} ${1.235-i*.021}`,d,.0055,{a:.6,lift:-.6})}});
        E.front(()=>{const q='M-.032 .41L-.032 .800L-.240 1.18L-.165 1.20L.0 .895L.165 1.20L.240 1.18L.032 .800L.032 .41Z';E.soft(q,.03,.3);E.fill(q,'#3f745a',.45);for(let i=0;i<20;i++)E.line(`M-.030 ${.42+i*.0195}L.030 ${.42+i*.0195}`,d,.0045,{a:.5,lift:-.5});E.line(q,d,.006,{lift:-.9});mic(E,.225,.745,1.25,'#d9ae62','#5d4014')})}),
      torso:(x,y)=>.060+.022*step(.80,.55,y)-.030*step(.535,.500,y),leg:.066,cut:[(x,y)=>.415-y,(x,y,z)=>y-1.12,(x,y,z)=>min(abs(x)-(.430-.03*step(.8,1.05,y)),y-.80),(x,y,z)=>z>0?(.905-y+abs(x)*1.90)*-.46:-1],s:.030,lo:[-.62,.36,-.56],w:[1.24,.84,1.12]});
    const g=K.group(),wo=K.mat('#8a5a32',.45),wd=K.mat('#4c2d14',.5),wh=K.mat('#fdfcf7',.85,{side:2}),bk=K.mat('#25262c',.42),pd=K.mat('#3b3d46',.85),sv=K.mat('#8f949f',.3,{metalness:.6});
    for(const y of[.775,.685,.595,.462]){const b=K.group(),q=K.ball(.0225,wo,16);q.scale.z=.45;b.add(q);const r=K.torus(.0205,.0045,wo,20);r.position.z=.005;b.add(r);for(const[a,c]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const h=K.ball(.0036,wd,6);h.position.set(a*.0065,c*.0065,.0105);b.add(h)}K.pin(g,b,0,y,y<.52?.054:.080)}
    K.bits(g);
    // えり（とがった2枚）と、首にかけたヘッドホン
    const h=K.group();for(const s of[-1,1]){const tri=[[.010,1.075],[.300,1.120],[.205,.925],[.150,.880]],pt=(u,v)=>{const a=[tri[0][0]+(tri[1][0]-tri[0][0])*u,tri[0][1]+(tri[1][1]-tri[0][1])*u],b=[.125+(.265-.125)*u,.875+(.965-.875)*u];return[(a[0]+(b[0]-a[0])*v)*s,a[1]+(b[1]-a[1])*v]};
      h.add(patch(K,12,10,(u,v)=>{const[x,y]=pt(u,v),p=K.at(x,y,.062+.020*v*(1-.3*u));return p},.012,wh))}
    const R=K.neck(.93,1.170,.470,.415,48,3.6).filter((_,i)=>i>6&&i<42),e=k=>K.at(k*.262,.985,.118);R.unshift(e(1));R.push(e(-1));h.add(K.tube(R,.024,bk,70,10));for(const s of[-1,1]){const t=s*.60,c=K.group(),p=K.at(s*.232,.965,.128);const a=K.ball(.086,bk,24);a.scale.z=.40;c.add(a);const b=K.torus(.062,.027,pd,28);b.position.z=-.024;c.add(b);const e=K.torus(.050,.0055,sv,28);e.position.z=.030;c.add(e);c.position.copy(p);c.quaternion.setFromUnitVectors(new Vector3(0,0,1),new Vector3(sin(t)*.8,.10,cos(t)).normalize());h.add(c)}
    K.bits(h,{soft:1})},
  // ゲーマーセットアップ
  'outfit-gamer'(K){const bk='#393644',d='#15131d',cy='#6fdcf2',vi='#b07cf0',wh='#eeedf6';
    const st=(E,f)=>{for(const[o,c]of[[0,cy],[.030,vi]])E.line(f(o),c,.0165,{lift:.35})};
    K.cloth({pic:K.paint(E=>{E.all(bk);E.weave('fleece',.13);E.sides(()=>{E.seam('M0 .60L0 .30',d);for(const s of[-1,1]){st(E,o=>`M${s*(.445-o)} .62C${s*(.465-o)} .48 ${s*(.47-o)} .34 ${s*(.445-o)} .22`);E.soft(`M${s*.05} .33C${s*.13} .30 ${s*.2} .315 ${s*.28} .345`,.05,.2);E.soft(`M${s*.10} .255C${s*.18} .24 ${s*.26} .245 ${s*.33} .26`,.03,.2)}E.rib('M-.6 .08L.6 .08L.6 .222L-.6 .222Z',bk,upRib(.08,.222,44),d,.7);E.line('M-.6 .223L.6 .223',d,.007,{lift:-1})})},LOW),torso:.030,leg:(x,y)=>.046+.032*step(.215,.27,y)*step(.55,.35,y)+.006*sin(y*36+x*7),hem:.155,cut:[(x,y)=>y-.62],lo:[-.64,.08,-.56],w:[1.28,.62,1.12]});
    sneaker(K,{c:'#3a3745',so:cy,band:'#f7f7fb',toe:'#46434f',lace:'#f6f5fb',in:'#211f29'});
    K.cloth({pic:K.paint(E=>{E.all('#fbfaf8');E.weave('knit',.05);E.front(()=>{E.line('M-.30 1.10C-.2 .975 .2 .975 .30 1.10','#dcdce6',.020,{lift:.6});E.soft('M-.05 .9C.0 .8 .03 .7 .02 .6',.04,.08);E.line('M-.6 .462L.6 .462','#dcdce6',.006,{lift:-.6})})}),torso:(x,y)=>.034+.020*step(.7,.5,y),leg:.040,cut:[(x,y)=>y-1.15,(x,y)=>.430-y],lo:[-.60,.36,-.50],w:[1.2,.86,1.0]});
    K.cloth({pic:K.paint(E=>{E.all(bk);E.weave('fleece',.13);E.sides(()=>{for(const s of[-1,1])st(E,o=>`M${s*.20} ${1.205-o}L${s*.52} ${1.13-o}`)});E.arms(()=>{for(const s of[-1,1]){st(E,o=>`M${s*.25} ${1.205-o}L${arm(s,.08,.150-o)}L${arm(s,.350,.165-o)}`);for(const u of[.16,.25])E.soft(`M${arm(s,u,-.18)}C${arm(s,u+.03,-.07)} ${arm(s,u+.01,.0)} ${arm(s,u+.02,.05)}`,.045,.18);E.rib(cuff(s,.352,.5),bk,armRib(s,.35,.5),d,.7);for(const u of[.374,.400])E.line(`M${arm(s,u,-.3)}L${arm(s,u,.3)}`,wh,.0105)}});
        E.sides(b=>{E.rib('M-.68 .43L.68 .43L.68 .545L-.68 .545Z',bk,upRib(.43,.545),d,.7);E.line('M-.68 .545L.68 .545',d,.007,{lift:-1});for(const y of[.475,.503])E.line(`M-.68 ${y}L.68 ${y}`,wh,.0095)});
        E.front(()=>{for(const s of[-1,1]){const q=`M${s*.232} .735L${s*.330} .610`;E.soft(q,.05,.25);E.line(q,wh,.022,{lift:.3});E.line(q,d,.008,{lift:-1})}const X=.215,Y=.870;E.line(`M${X-.036} ${Y}L${X+.036} ${Y}M${X} ${Y-.036}L${X} ${Y+.036}`,wh,.034,{lift:.5});E.line(`M${X-.034} ${Y}L${X+.034} ${Y}M${X} ${Y-.034}L${X} ${Y+.034}`,bk,.016);for(const[a,b2,c]of[[.075,.022,cy],[.075,-.022,vi],[.053,0,vi],[.097,0,'#8f9bff']])E.dot(X+a,Y+b2,.0105,c,.6)});
        E.back(()=>{E.line('M-.10 .80L.10 .80M0 .70L0 .90',wh,.075,{lift:.4});E.line('M-.098 .80L.098 .80M0 .702L0 .898',bk,.045);for(const[a,b2,c]of[[.215,.045,cy],[.215,-.045,vi],[.17,0,vi],[.26,0,'#8f9bff']])E.dot(a,.80+b2,.021,c,.6)})}),
      torso:(x,y)=>.066+.034*step(.82,.60,y)-.034*step(.565,.530,y),arm:(x,y,z)=>{const t=along(x,y,z);return .052+.034*step(.02,.24,t)-.044*step(.325,.360,t)+.007*sin(t*50)*step(.05,.12,t)*step(.34,.28,t)},wrist:.420,leg:.072,cut:[(x,y)=>.445-y,(x,y,z)=>y-1.13+.03*step(0,.4,z),(x,y,z)=>z>0?(.115+.045*step(.75,1.05,y))-abs(x):-1],s:.030,lo:[-.88,.39,-.60],w:[1.76,.88,1.20]});
    // ファスナー：金具の歯・つまみ
    const g=K.group(),zp=K.mat('#d6d8e4',.3,{metalness:.55}),tp=K.mat('#1d1b26',.8);for(const s of[-1,1]){const X=y=>s*(.112+.045*step(.75,1.05,y)),L=Array.from({length:22},(_,i)=>{const y=.462+i*.0285;return K.at(X(y),y,(y>.56?.098:.070)-.018*step(.75,1.0,y)-.008)});g.add(K.tube(L,.0125,tp,40,6));for(let i=0;i<34;i++){const y=.466+i*.0180,b=K.ball(.0082,zp,8);b.scale.set(1.25,.62,1);b.position.copy(K.at(X(y),y,(y>.56?.098:.070)-.018*step(.75,1.0,y)+.003));g.add(b)}}
    {const y=.475,p=K.at(.112,y,.082),b=K.group(),a=K.ball(.017,zp,12),c=K.torus(.017,.0052,zp,18);c.position.set(0,-.032,.006);c.scale.y=1.45;b.add(a,c);b.position.copy(p);g.add(b)}
    const cm=K.mat(bk,.85),wm=K.mat(wh,.8);for(const[y,o,m,r]of[[0,.010,cm,.030],[.034,.022,wm,.0115],[.060,.016,cm,.027],[.090,.020,wm,.0115],[.112,.004,cm,.023]])g.add(K.tube(K.neck(.985+y,1.115+y*.75,.415+o,.360+o,60).filter((_,i)=>i>3&&i<57),r,m,88,8));K.bits(g,{soft:1})},
  ...D2,
  ...D3,
  ...D4,
  ...D5,
  ...D6,
};
// room.js の「テーマ」と同じ形でわたす。kind:'std'
// ベッドとお風呂では服をぬぐ。パジャマは着たまま、くつだけぬぐ
const PJ=['outfit-roomwear'];
export const clothes={names:Object.keys(D),wear(n,M){const K=drape(kit(M),M);D[n](K,M);for(const m of K.out){const b=m.userData.bone;(b?M.B[b]:M.g).add(m);if(b==='head'&&/^head-(?!glasses|headphone)/.test(n))m.position.y+=M.K?.hy||0;m.traverse(e=>{e.userData.of=n})}if(K.hide)K.hide.visible=false;return{lap:K.lap,step({bed,bath,busy,s=0}){bed=bed||bath;for(const m of K.out)m.visible=!bed&&!(busy&&m.userData.held)||bed&&!bath&&(PJ.includes(n)&&!/^leg/.test(m.userData.bone||''));if(K.hide)K.hide.visible=!!bed;K.sit(s)},off(){if(K.hide)K.hide.visible=true;K.end()}}}};
