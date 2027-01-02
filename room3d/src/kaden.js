// 家電：冷蔵庫・キッチン・テレビ・洗濯機。どの部屋でも使える標準の家具。色だけ、お部屋のテーマに合わせる
import {Group,Mesh,TorusGeometry,PlaneGeometry,SphereGeometry,MeshBasicMaterial,MeshStandardMaterial,DoubleSide} from 'three';
import {contact} from './real.js';
const {sin,cos,PI,max,min}=Math;
// 本体・さし色・とって・天板・足・お鍋・タオル
const LOOK={
  '':{body:'#f5ead3',tint:'#a9bd92',trim:'#fff8e8',pot:'#d9785a',towel:['#f3d9a0','#e79a7c','#a9bd92']},
  sweets:{body:'#fdeef0',tint:'#f3b3c0',trim:'#fffaf2',pot:'#f08ba0',towel:['#bfe6dc','#f7c3cd','#fbe3a8']},
  real:{body:'#efeeea',tint:'#e3e1dc',trim:'#f7f6f3',pot:'#3b4145',towel:['#d9cfbb','#8d9a86','#efe9dd']}, // リアルな見た目
  studio:{body:'#4a4a55',tint:'#33333c',trim:'#c9ccd4',pot:'#3a4670',towel:['#c9ccd4','#3a4670','#8fc3e0']},
};
// テーマごとの色と素材をひとまとめにする（家電・扉・吊るす家具で使う）
export const STEP=.42; // キッチンの踏み台の高さ
export const kits=({mat,col,wood,look=()=>null})=>{
  const steel=()=>mat('kd-steel',()=>({color:0xc4c8cf,roughness:.28,metalness:.65})),white=()=>col('#fffdf6',.5),gold=()=>mat('kd-gold',()=>({color:0xd9a95c,roughness:.35,metalness:.5}));
  const kit=id=>{const z=LOOK[id]?null:look(id),l=z||LOOK[id]||LOOK[''],s=id==='studio',r=id==='real';return{...l,zip:!!z,id:z||LOOK[id]?id:'',B:col(l.body,.32),T:col(l.tint,.32),R:col(l.trim,.4),top:z?col(z.top,.3):s?col('#26262d',.3):id==='sweets'?col('#e6b06a',.6):wood(),grip:s||r?steel():z||id==='sweets'?gold():wood(),leg:s||r?steel():z?col(z.leg,.42):wood()}};
  return{kit,steel,white,gold}};
export const kaden=({put,box,turn,tube,ball,mat,col,tex,wood,pad,look=()=>null})=>{
  const{kit,steel,white}=kits({mat,col,wood,look});
  const feet=(g,l,W,D,h=.09)=>{for(const x of[-1,1])for(const z of[-1,1])put(g,turn([[0,0],[.024,0,.008],[.036,h],[0,h]],l.leg,16),x*(W/2-.08),0,z*(D/2-.08))};
  const live=(g,x=0,y=0,z=0)=>{const q=new Group;q.userData.live=true;q.position.set(x,y,z);g.add(q);return q};
  return{
    // 冷蔵庫：下の扉がひらく。中にはケーキや牛乳
    fridge(id){const l=kit(id),g=new Group,W=.70,D=.58,Y=.09,M=.96,H=1.46,b=D-.08;g.add(contact(W,D,false,.6));feet(g,l,W,D);
      const zb=-.04,inn=mat('kd-inn'+l.id,()=>({color:0xf8fbfa,roughness:.6,emissive:0xfff3d0,emissiveIntensity:0}));
      put(g,box(W,M-Y,.05,.02,l.T),0,(Y+M)/2,-D/2+.025);for(const s of[-1,1])put(g,box(.05,M-Y,b,.022,l.T),s*(W/2-.025),(Y+M)/2,zb);put(g,box(W,.06,b,.024,l.T),0,Y+.03,zb);
      put(g,box(W,H-M,b,.07,l.T),0,(M+H)/2,zb);
      put(g,box(W-.10,M-Y-.05,.012,.004,inn),0,(Y+M)/2+.01,-D/2+.056,{ns:1});for(const s of[-1,1])put(g,box(.012,M-Y-.05,b-.06,.004,inn),s*(W/2-.056),(Y+M)/2+.01,zb+.01,{ns:1});put(g,box(W-.10,.012,b-.06,.004,inn),0,Y+.066,zb+.01,{ns:1});put(g,box(W-.10,.012,b-.06,.004,inn),0,M-.006,zb+.01,{ns:1});
      for(const y of[.38,.66])put(g,box(W-.12,.014,b-.09,.004,l.R),0,y,zb+.01,{ns:1});
      // 上の段：ケーキとプリン
      put(g,turn([[0,0],[.12,0,.01],[.125,.012,.006],[0,.012]],white(),30),-.13,.667,-.02);put(g,turn([[0,0],[.095,0,.01],[.095,.075,.015],[0,.075]],col('#fff6e6',.7),30),-.13,.679,-.02);put(g,turn([[0,.028],[.0965,.028],[.0965,.044],[0,.044]],col('#ef8296',.6),30),-.13,.679,-.02,{ns:1});for(let i=0;i<5;i++)put(g,ball(.019,col('#e2495a',.45),12),-.13+cos(i*1.257)*.058,.764,-.02+sin(i*1.257)*.058);
      for(const x of[.08,.20]){put(g,turn([[0,0],[.040,0,.008],[.052,.055],[0,.055]],col('#f7d37c',.4),22),x,.667,.02);put(g,turn([[0,.052],[.052,.052],[.044,.068,.006],[0,.068]],col('#8a4a22',.35),22),x,.667,.02)}
      // 中の段：牛乳とジャム、下の段：りんごとキャベツ
      put(g,turn([[0,0],[.045,0,.01],[.045,.13,.03],[.024,.175,.01],[.026,.20],[0,.20]],white(),24),-.21,.387,-.02);put(g,turn([[0,.195],[.029,.195,.004],[.029,.222,.006],[0,.222]],col('#7fb3d9',.5),20),-.21,.387,-.02);
      for(const[x,c]of[[-.08,'#d9485a'],[.02,'#f0b13c']]){put(g,turn([[0,0],[.038,0,.01],[.038,.075,.012],[0,.075]],col(c,.3),20),x,.387,.0);put(g,turn([[0,.07],[.041,.07,.004],[.041,.096,.006],[0,.096]],l.R,20),x,.387,.0)}
      put(g,box(.15,.10,.12,.014,col('#f3dca4',.8)),.19,.44,-.02);
      for(const[x,z,c]of[[-.20,.02,'#dd4f45'],[-.10,-.05,'#dd4f45'],[-.10,.07,'#f0b13c']])put(g,ball(.052,col(c,.4),18),x,.215,z);put(g,ball(.095,col('#a8cc7a',.8),20),.12,.25,-.02).scale.y=.85;
      // 扉
      const door=(y0,y1,q,k)=>{const h=y1-y0-.012,w=W-.004;put(q,box(w,h,.075,.034,l.B),w/2,(y0+y1)/2,0);put(q,tube([[w-.09,(y0+y1)/2+k*.5,.035],[w-.09,(y0+y1)/2+k*.5,.075],[w-.09,(y0+y1)/2-k*.5,.075],[w-.09,(y0+y1)/2-k*.5,.035]],.013,l.grip,18))};
      const q=live(g,-W/2+.002,0,D/2-.035);door(Y,M,q,.26);for(const[y,a]of[[.30,.13],[.62,.13]]){put(q,box(W-.16,a*.5,.06,.012,l.R),W/2,y,-.065);put(q,turn([[0,0],[.027,0,.006],[.027,.09,.02],[.014,.13],[0,.13]],col(y<.5?'#f0a24a':'#8fbf6a',.35),18),W/2-.12,y+.01,-.065);put(q,turn([[0,0],[.03,0,.006],[.03,.10,.01],[0,.10]],col(y<.5?'#d9485a':'#f6ecd6',.4),18),W/2+.02,y+.01,-.065)}
      const u=new Group;u.position.set(-W/2+.002,0,D/2-.035);door(M,H,u,.14);
      // マグネットとメモ
      put(u,box(.13,.15,.004,.001,col('#fff3c4',.9)),.20,1.20,.040,{r:[0,0,.06],ns:1});put(u,ball(.015,col('#d9785a',.4),12),.20,1.262,.043);for(let i=0;i<3;i++)put(u,box([.08,.09,.06][i],.006,.002,.0005,col('#b9a48a',.9)),.20,1.225-i*.028,.043,{r:[0,0,.06],ns:1});g.add(u);
      put(g,box(.30,.13,.22,.02,l.id==='studio'?col('#2b2b33',.5):col('#e9cfa2',.9)),-.12,H+.065,-.05);put(g,turn([[0,0],[.055,0,.01],[.062,.10,.01],[.054,.10],[.05,.02],[0,.02]],col(l.pot,.4),24),.18,H,-.05);
      g.userData.open=k=>{q.rotation.y=-1.95*k;inn.emissiveIntensity=k*.55};return g},
    // キッチン：左にコンロとお鍋、右に流し
    kitchen(id){const l=kit(id),g=new Group,W=1.26,D=.58,H=.74,P=-.32,pz=.07;g.add(contact(W,D,false,.6));put(g,box(W-.06,.09,D-.10,.01,col(l.id==='studio'?'#26262d':l.id==='real'?'#3a3937':'#8a6a48',.8)),0,.045,-.02);put(g,box(W,H-.13,D-.04,.03,l.B),0,.085+(H-.13)/2,-.02);
      const T=H,sx=.36;// 天板は流しの穴をあけて4枚
      const sw=.36,sd=.30,sz=.02;put(g,box(sx-sw/2+W/2+.02,.05,D+.02,.014,l.top),(-W/2-.02+sx-sw/2)/2,T-.025,0);put(g,box(W/2+.02-sx-sw/2,.05,D+.02,.014,l.top),(W/2+.02+sx+sw/2)/2,T-.025,0);put(g,box(sw+.01,.05,D/2+.01-sz-sd/2,.012,l.top),sx,T-.025,(D/2+.01+sz+sd/2)/2);put(g,box(sw+.01,.05,D/2+.01+sz-sd/2,.012,l.top),sx,T-.025,(-D/2-.01+sz-sd/2)/2);
      put(g,box(sw+.02,.012,sd+.02,.004,steel()),sx,T-.115,sz);for(const s of[-1,1]){put(g,box(.014,.11,sd+.02,.004,steel()),sx+s*sw/2,T-.06,sz);put(g,box(sw+.02,.11,.014,.004,steel()),sx,T-.06,sz+s*sd/2)}
      put(g,tube([[sx,T-.01,-.20],[sx,T+.17,-.20],[sx,T+.23,-.15],[sx,T+.21,-.07],[sx,T+.16,-.055]],.014,l.id==='sweets'?l.grip:steel(),26));for(const s of[-1,1])put(g,ball(.021,l.R,12),sx+s*.075,T+.018,-.20);
      put(g,box(W,.15,.03,.01,l.R),0,T+.075,-D/2+.015);
      // オーブンと引き出し
      const ow=.50;put(g,box(ow,.40,.03,.02,l.T),P+.01,.34,D/2-.035);const gl=mat('kd-oven'+l.id,()=>({color:0x4a2c1c,roughness:.25,emissive:0xff9a3c,emissiveIntensity:0}));put(g,box(ow-.13,.20,.012,.02,gl),P+.01,.32,D/2-.016);put(g,tube([[P-.17,.495,D/2-.02],[P-.17,.495,D/2+.02],[P+.19,.495,D/2+.02],[P+.19,.495,D/2-.02]],.011,l.grip,20));for(let i=0;i<4;i++)put(g,turn([[0,0],[.024,0,.004],[.021,.026,.006],[0,.026]],l.grip,18),P-.15+i*.107,.60,D/2-.045,{r:[PI/2,0,0]});
      for(const s of[-1,1]){put(g,box(.275,.42,.026,.018,l.T),sx-.02+s*.142,.335,D/2-.035);put(g,ball(.018,l.grip,14),sx-.02+s*.035,.40,D/2-.005)}put(g,box(.56,.10,.026,.016,l.T),sx-.02,.607,D/2-.035);put(g,ball(.018,l.grip,14),sx-.02,.607,D/2-.005);
      put(g,box(.17,.23,.012,.004,col(l.towel[1],.95)),sx+.10,.44,D/2+.014);put(g,box(.17,.035,.014,.003,col(l.towel[0],.95)),sx+.10,.37,D/2+.0145,{ns:1});
      // コンロ
      put(g,box(.50,.014,.40,.008,col('#33302e',.35)),P,T+.007,.0);const fl=live(g);const fm=new MeshBasicMaterial({color:0xffa53a,toneMapped:false});for(const r of[.075,.092]){const o=new Mesh(new TorusGeometry(r,.007,6,30),fm);o.rotation.x=PI/2;o.position.set(P,T+.026,pz);fl.add(o)}fl.visible=false;
      for(let i=0;i<4;i++){const a=i*PI/2+.4;put(g,box(.13,.010,.012,.003,steel()),P+cos(a)*.07,T+.034,pz+sin(a)*.07,{r:[0,-a,0]})}
      // お鍋（中はスープ）
      const Y=T+.04,pm=col(l.pot,.35),pt=turn([[0,0],[.125,0,.025],[.135,.125,.006],[.123,.125,.004],[.115,.02],[0,.02]],pm,40);put(g,pt,P,Y,pz);for(const s of[-1,1])put(g,tube([[P+s*.128,Y+.09,pz-.035],[P+s*.175,Y+.095,pz-.03],[P+s*.175,Y+.095,pz+.03],[P+s*.128,Y+.09,pz+.035]],.011,pm,16));
      const soup=live(g,P,Y+.088,pz);put(soup,turn([[0,0],[.121,0]].reverse(),mat('kd-soup',()=>({color:0xf3c978,roughness:.35,side:DoubleSide})),32),0,0,0,{ns:1});for(const[x,z,c]of[[.05,.02,'#ea8a3c'],[-.04,.05,'#9cc06a'],[-.05,-.04,'#ea8a3c'],[.03,-.06,'#fff3d8'],[.075,-.03,'#9cc06a']])put(soup,ball(.017,col(c,.6),10),x,.002,z,{ns:1}).scale.y=.5;
      const lid=(q)=>{put(q,turn([[0,.036],[.05,.034],[.105,.020,.02],[.138,0],[.138,-.008],[0,-.008]].reverse(),pm,40));put(q,ball(.020,l.grip,14),0,.050,0)},on=live(g,P,Y+.128,pz),off=live(g,.02,T+.135,-.205);lid(on);lid(off);off.rotation.x=1.35;off.visible=false;
      // まな板とにんじん
      const bz=.13,bx=.045;put(g,box(.20,.016,.26,.008,l.id==='studio'?col('#e9e2d2',.6):col('#edc98a',.7)),bx,T+.008,bz);const ca=turn([[0,0],[.010,.004],[.027,.12,.012],[0,.13]],col('#ea8a3c',.6),16);put(g,ca,bx-.035,T+.040,bz-.06,{r:[PI/2,0,.12]});for(let i=0;i<3;i++)put(g,turn([[0,0],[.022,0,.004],[.022,.012,.004],[0,.012]],col('#ef9a4c',.6),16),bx+.05,T+.016,bz-.06+i*.05);
      // 奥の調味料
      for(const[x,c,h]of[[-.58,'#f6ecd6',.10],[-.50,'#cf6f50',.085]]){put(g,turn([[0,0],[.030,0,.006],[.030,h,.008],[0,h]],col(c,.4),18),x,T,-.21);put(g,turn([[0,h],[.026,h,.004],[.024,h+.028,.008],[0,h+.028]],l.grip,18),x,T,-.21)}
      // 踏み台（お料理の間だけ出す）
      const q=live(g);put(q,box(.36,.032,.27,.014,l.T),0,STEP-.016,0);for(const s of[-1,1])put(q,box(.030,STEP-.03,.24,.008,l.grip),s*.145,(STEP-.03)/2,0);put(q,box(.27,.026,.15,.010,l.T),0,STEP*.48,.02);q.visible=false;g.userData.step=q;
      g.userData.pot=[P,Y+.12,pz];g.userData.cook=v=>{fl.visible=v>0;on.visible=!v;off.visible=!!v;gl.emissiveIntensity=v?.8:0};g.userData.stir=a=>{soup.rotation.y=a};return g},
    // テレビ：低い台の上の、レトロな形
    tv(id){const l=kit(id),r=l.id==='real',s=l.id==='studio'||r,g=new Group,W=1.10,D=.40,h=.40;g.add(contact(W,D,false,.55));for(const x of[-1,1])for(const z of[-1,1])put(g,turn([[0,0],[.017,0,.006],[.028,.14],[0,.14]],l.leg,16),x*(W/2-.09),0,z*(D/2-.07));put(g,box(W,h-.13,D,.03,s&&!r?l.B:l.zip||l.id==='sweets'?l.T:wood()),0,.13+(h-.13)/2,0);
      for(const x of[-1,1]){put(g,box(W/2-.06,h-.20,.024,.016,r?wood():l.id===''?l.B:l.R),x*(W/4-.008),.265,D/2);put(g,ball(.017,l.grip,14),x*.055,.265,D/2+.018)}
      const w=.92,H=.60,y=h+.045,b=s?col('#26262d',.3):l.id==='sweets'?l.B:l.T;for(const x of[-1,1])put(g,box(.10,.05,.20,.012,l.leg),x*.28,h+.022,0);put(g,r?box(w,H,.045,.02,b):box(w,H,.20,s?.025:.075,b),0,y+H/2,r?.058:-.02);put(g,box(.56,.40,r?.05:.10,.05,b),-.03,y+H/2,r?.02:-.14);
      const sx=s?0:-.085,sw=s?.86:.66,sh=s?.52:.47;put(g,box(sw+.035,sh+.035,.03,s?.012:.05,r?b:l.R),sx,y+H/2,.077);
      const t=tex(1280,200,(x,W2,h2)=>{for(let i=0;i<4;i++){x.save();x.translate(i*320,0);x.beginPath();x.rect(0,0,320,200);x.clip();const q=x.createLinearGradient(0,0,0,200);q.addColorStop(0,'#8fd0ea');q.addColorStop(1,'#fdf0c8');x.fillStyle=q;x.fillRect(0,0,320,200);x.fillStyle='#fff';for(const[a,b2,r]of[[50+i*7,44,17],[72+i*7,38,22],[96+i*7,46,16],[238-i*5,62,13],[255-i*5,57,17]]){x.beginPath();x.arc(a,b2,r,0,7);x.fill()}x.fillStyle='#a5cf7c';x.beginPath();x.ellipse(80,214,170,66,0,0,7);x.fill();x.fillStyle='#86b862';x.beginPath();x.ellipse(260,222,150,62,0,0,7);x.fill();
          // おどる、星の子
          const j=[0,-14,0,-14][i],a=[-.16,0,.16,0][i];x.translate(160,112+j);x.rotate(a);x.fillStyle='#ffd257';x.strokeStyle='#e09a34';x.lineWidth=5;x.lineJoin='round';x.beginPath();for(let k=0;k<10;k++){const r=k%2?33:58,u=k*PI/5-PI/2;x.lineTo(cos(u)*r,sin(u)*r)}x.closePath();x.stroke();x.fill();x.fillStyle='#5a3218';for(const e of[-13,13]){x.beginPath();x.ellipse(e,-5,4.5,6.5,0,0,7);x.fill()}x.fillStyle='#f2937f';for(const e of[-24,24]){x.beginPath();x.arc(e,8,6,0,7);x.fill()}x.strokeStyle='#5a3218';x.lineWidth=4;x.beginPath();x.arc(0,5,8,.2,PI-.2);x.stroke();
          x.restore();x.save();x.translate(i*320,0);x.fillStyle='#ef8296';x.font='700 34px sans-serif';for(const[a,b2]of[[60,96],[258,112]])x.fillText('♪',a,b2-[0,12,4,16][i]);x.restore()}});t.repeat.set(.25,1);
      const on=new MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.62,roughness:.4}),dk=mat('kd-off'+l.id,()=>({roughness:.22,map:tex(128,80,(x,w,h)=>{const q=x.createLinearGradient(0,0,w,h);q.addColorStop(0,'#5a6468');q.addColorStop(.45,'#343b3f');q.addColorStop(1,'#23282b');x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.10)';x.beginPath();x.moveTo(18,0);x.lineTo(52,0);x.lineTo(20,h);x.lineTo(-14,h);x.fill()})}));
      const q=live(g,sx,y+H/2,.0935),m=new Mesh(new PlaneGeometry(sw,sh),dk);m.receiveShadow=true;q.add(m);
      if(!s){for(const k of[0,1])put(g,turn([[0,0],[.040,0,.006],[.034,.030,.008],[0,.030]],l.grip,22),w/2-.085,y+H-.13-k*.12,.078,{r:[PI/2,0,0]});for(let k=0;k<4;k++)put(g,box(.085,.010,.008,.002,l.R),w/2-.085,y+.10+k*.030,.080,{ns:1});put(g,turn([[0,0],[.07,0,.01],[.045,.045,.02],[0,.05]],l.grip,24),0,y+H-.01,-.03);for(const k of[-1,1]){put(g,tube([[k*.02,y+H+.02,-.03],[k*.20,y+H+.27,-.05]],.006,steel(),4));put(g,ball(.016,l.R,12),k*.20,y+H+.275,-.05)}}
      g.userData.play=t0=>{m.material=t0==null?dk:on;if(t0!=null)t.offset.x=(Math.floor(t0*2.6)%4)*.25};g.userData.glow=n=>{on.emissiveIntensity=.62+n*.25};g.userData.off=()=>{t.dispose();on.dispose()};return g},
    // 洗濯機：まるい窓の中がくるくる回る
    washer(id){const l=kit(id),g=new Group,W=.62,H=.84,D=.56;g.add(contact(W,D,false,.6));feet(g,l,W,D,.06);put(g,box(W,H-.05,D,.055,l.B),0,.05+(H-.05)/2,0);put(g,box(W-.06,.115,.02,.012,l.T),0,H-.09,D/2);
      put(g,turn([[0,0],[.036,0,.006],[.030,.034,.008],[0,.034]],l.grip,24),-.19,H-.09,D/2+.008,{r:[PI/2,0,0]});const led=mat('kd-led',()=>({color:0x9fe0c0,emissive:0x7fe0b0,emissiveIntensity:.5,roughness:.4}));put(g,box(.13,.045,.008,.006,led),.02,H-.09,D/2+.010,{ns:1});for(const x of[.15,.21])put(g,ball(.013,l.R,12),x,H-.09,D/2+.010);
      const cy=.40,z=D/2;put(g,new Mesh(new TorusGeometry(.205,.030,14,56),l.T),0,cy,z+.008);put(g,new Mesh(new TorusGeometry(.176,.011,10,56),steel()),0,cy,z+.026);put(g,turn([[0,0],[.190,0],[.190,.006],[0,.006]],col('#7d8d96',.5),44),0,cy,z-.002,{r:[PI/2,0,0],ns:1});
      const dr=live(g,0,cy,z+.006);for(let i=0;i<8;i++){const a=i*PI/4;put(dr,ball(.008,col('#5a6870',.6),8),cos(a)*.155,sin(a)*.155,.002,{ns:1})}
      l.towel.concat('#fffdf6','#7fb3d9').forEach((c,i)=>{const a=i*1.257+.3,o=ball(.062,col(c,.95),18);put(dr,o,cos(a)*.092,sin(a)*.092,.012,{r:[0,0,a],ns:1});o.scale.set(.85,1.15,.42)});for(let i=0;i<9;i++){const a=i*2.4,r=.05+i%3*.045;put(dr,ball(.012+i%2*.006,white(),10),cos(a)*r,sin(a)*r,.040,{ns:1})}
      const gs=new Mesh(new SphereGeometry(.185,36,14,0,2*PI,0,PI/2),new MeshStandardMaterial({color:0xdff2fa,transparent:true,opacity:.24,roughness:.08,depthWrite:false}));gs.scale.y=.32;gs.rotation.x=PI/2;gs.position.set(0,cy,z+.012);gs.renderOrder=2;g.add(gs);put(g,box(.028,.09,.026,.010,l.grip),.213,cy,z+.036);
      // 上のタオルと洗剤
      l.towel.forEach((c,i)=>put(g,box(.25-i*.008,.045,.20-i*.006,.020,col(c,.95)),-.12,H+.022+i*.044,-.04,{r:[0,[.05,-.06,.03][i],0]}));put(g,turn([[0,0],[.046,0,.012],[.046,.12,.02],[.020,.15],[0,.15]],col(l.id==='studio'?'#8fc3e0':'#a9d3e6',.35),24),.15,H,-.05);put(g,turn([[0,.145],[.026,.145,.005],[.024,.185,.008],[0,.185]],l.R,20),.15,H,-.05);
      g.userData.spin=a=>{dr.rotation.z=-a;led.emissiveIntensity=a?.9:.35};return g},
  }};
