// 扉と、天井から吊るす家具（ペンダントライト・シャンデリア・植物）。家電とおなじで、どの部屋でも使える。色と形をテーマに合わせる
// 吊るす家具は、天井につく所が 0。下へ向かって作る
import {Group,Mesh,PlaneGeometry,TorusGeometry,MeshBasicMaterial,MeshStandardMaterial,PointLight,Color,DoubleSide} from 'three';
import {kits} from './kaden.js';
const {sin,cos,PI}=Math;
export const hangs=({put,box,turn,tube,ball,mat,col,tex,wood,pad,star,cloth,basket,leafTex,glow,look})=>{
  const{kit,steel,white,gold}=kits({mat,col,wood,look}),iron=()=>mat('iron2',()=>({color:0x2b2a28,roughness:.45,metalness:.5})),brass=()=>mat('brass2',()=>({color:0xc9a25a,roughness:.3,metalness:.75}));
  const live=(g,x=0,y=0,z=0)=>{const q=new Group;q.userData.live=true;q.position.set(x,y,z);g.add(q);return q};
  const ring=(r,t,m,n=64)=>{const o=new Mesh(new TorusGeometry(r,t,12,n),m);o.rotation.x=PI/2;return o};
  // 電球：昼は白く、夜は光る。shades＝いっしょに光る笠
  const OFF=new Color('#fff6e4'),ON=new Color('#ffdc9a');
  const lit=(g,bulb,spots,y,{power=3,tint=0xffcf9c,shades=[],r=.75}={})=>{const l=new PointLight(tint,power,9,1.5);l.position.y=y;l.visible=false;g.add(l);const W=spots.map(([x,h,z])=>{const w=glow(r);w.position.set(x,h,z);w.visible=false;g.add(w);return w});
    g.userData.night=n=>{const on=n>0&&g.position.y>-50;l.visible=on;l.intensity=power*n;W.forEach(w=>{w.visible=on;w.material.opacity=n});bulb.color.copy(OFF).lerp(ON,n);for(const s of shades){s.material.emissive.set(n?0xffb866:0);s.material.emissiveIntensity=.75*n}}};
  const bulbs=()=>new MeshBasicMaterial({color:OFF.clone(),toneMapped:false});
  const glass=(m,o={})=>{const q=new Mesh(m,new MeshStandardMaterial({color:0xeaf6fb,transparent:true,opacity:.22,roughness:.06,depthWrite:false,side:DoubleSide,...o}));q.renderOrder=2;return q};
  // ゆれ：ふだんは、ほんの少し。つかんで動かした時と、さわった時は大きく
  const rock=(g,a=.010,w=1)=>{g.userData.wind=0;g.userData.push=k=>{g.userData.wind=Math.min(1,g.userData.wind+k)};g.userData.sway=t=>{const q=g.userData.wind*=.975;g.rotation.z=sin(t*.9*w)*a+sin(t*4.1)*.13*q;g.rotation.x=sin(t*.7*w+1)*a*.7+sin(t*3.7+.6)*.07*q}};
  const rose=(g,m,r=.075)=>put(g,turn([[0,0],[r,0],[r,-.018,.006],[r*.35,-.045,.012],[0,-.045]].reverse(),m,28));
  const cord=(g,a,b,m,r=.006)=>put(g,tube([a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b],r,m,4),0,0,0,{t:.005});
  // 扉のむこう：お庭と小道
  const yard=()=>tex(256,576,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h*.62);q.addColorStop(0,'#8fcdf0');q.addColorStop(1,'#e6f5fb');x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='#fff';for(const[a,b,r]of[[52,96,20],[80,84,28],[110,98,20],[186,170,18],[208,162,24]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
    for(const[y,c,k]of[[330,'#b7d59a',26],[356,'#9cc57f',18]]){x.fillStyle=c;x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=8)x.lineTo(i,y+sin(i/w*5+y)*k);x.lineTo(w,h);x.fill()}
    for(const[a,b,r]of[[28,330,34],[60,344,26],[222,322,38],[196,346,24]]){x.fillStyle='#8d6a45';x.fillRect(a-4,b,8,44);x.fillStyle='#7cae63';x.beginPath();x.arc(a,b-8,r,0,7);x.fill();x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.arc(a-r*.3,b-8-r*.3,r*.45,0,7);x.fill()}
    x.fillStyle='#ecd9b4';x.beginPath();x.moveTo(118,372);x.quadraticCurveTo(160,440,48,h);x.lineTo(222,h);x.quadraticCurveTo(204,440,136,372);x.fill();x.fillStyle='rgba(190,150,100,.35)';for(let i=0;i<12;i++){const y=392+i*16;x.beginPath();x.ellipse(132+sin(i*2.1)*(8+i*3),y,5+i,2+i*.35,0,0,7);x.fill()}
    for(let i=0;i<46;i++){const s=i%2?-1:1,y=400+(i*37)%166,a=128+s*(60+(y-400)*.35+(i*23)%52);x.fillStyle=['#f6a5b4','#fff','#f8d36a','#c9a7e0'][i%4];x.beginPath();x.arc(a,y,3+(y-400)/60,0,7);x.fill()}});
  return{
    door(id){const l=kit(id),g=new Group,W=.84,H=2.02,F=.09,s=l.id==='studio',r=l.id==='real',sw=l.id==='sweets',cafe=!l.id,frame=s?col('#33333c',.4):sw?col('#fffaf2',.5):r?col('#f2efe8',.55):l.zip?l.top:wood();
      const sky=new Mesh(new PlaneGeometry(W,H),new MeshBasicMaterial({map:yard(),toneMapped:false}));sky.position.set(0,H/2,.012);g.add(sky);g.userData.night=n=>sky.material.color.set(n>.9?0x3a4880:n>0?0xf0b48a:0xffffff);
      for(const e of[-1,1])put(g,box(F,H+.02,.11,.014,frame),e*(W/2+F/2),H/2+.01,.055);put(g,box(W+F*2+(r?0:.07),r?F:.12,r?.11:.14,.016,frame),0,H+(r?F/2:.06),r?.055:.07);put(g,box(W+F*2,.022,.13,.008,s?steel():frame),0,.011,.065);
      if(sw){const c=col('#f3b3c0',.45);for(let i=0;i<7;i++)put(g,ball(.072,i%2?c:white(),16),-.45+i*.15,H+.125,.07).scale.set(1,.72,.7)}
      if(l.zip){const m=gold();put(g,turn([[0,0],[.055,0,.01],[.075,.05,.02],[.03,.10,.02],[0,.14]],m,24),0,H+.115,.07);for(const e of[-1,1])put(g,ball(.036,m,16),e*(W/2+.07),H+.145,.07);put(g,box(W+.20,.018,.15,.006,m),0,H+.115,.07)}
      if(s){const on=mat('kd-live',()=>({map:tex(256,80,(x,w,h)=>{x.fillStyle='#e23b4e';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='700 50px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('ON AIR',w/2,h/2+3)}),emissive:0xff3048,emissiveIntensity:.35,roughness:.4}));put(g,box(.44,.155,.06,.014,col('#26262d',.5)),0,H+.215,.045);const p=new Mesh(new PlaneGeometry(.39,.115),on);p.position.set(0,H+.215,.0765);g.add(p)}
      // ひらく所。左がわの蝶番を軸に、お部屋のほうへひらく
      const q=live(g,-W/2,0,.062);q.userData.merge=true;const D=.046,X=(w,h,d,ra,m,x,y,z=0,o)=>put(q,box(w,h,d,ra,m),x,y,z,o),m=s?col('#4a4a55',.45):sw?col('#8a5233',.5):r?wood():l.zip?l.B:wood(),b=W-.012,k=.11,t=.022;
      if(s){ // 防音の扉。まるい窓
        X(b,H-.03,D,.02,m,W/2,H/2+.006);const c=col('#3a3a44',.8);for(let i=0;i<3;i++)for(const e of[0,1])X(.335,.30,.02,.02,c,.235+e*.37,.30+i*.35,t);const y=1.56;const w=new Mesh(new TorusGeometry(.155,.022,14,56),steel());put(q,w,W/2,y,t+.004);put(q,turn([[0,0],[.15,0],[.15,.004],[0,.004]],mat('kd-port',()=>({color:0xa9d8ec,roughness:.1,emissive:0x5fa8c8,emissiveIntensity:.25})),40),W/2,y,t,{r:[PI/2,0,0],ns:1});
      }else if(sw){ // 板チョコの扉
        X(b,H-.03,D,.02,m,W/2,H/2+.006);const c=col('#9c6040',.42);for(let i=0;i<5;i++)for(const e of[0,1])X(.345,.325,.034,.05,c,.232+e*.376,.215+i*.378,t+.006);const a=col('#f3b3c0',.35);X(b+.016,.15,D+.05,.030,a,W/2,H-.085,.004);for(const[x,h,w]of[[.085,.16,.060],[.205,.07,.066],[.325,.22,.058],[.450,.09,.068],[.575,.17,.060],[.690,.06,.062],[.775,.12,.050]])for(const c of[put(q,tube([[x,H-.10,0],[x,H-.14-h*.5,0],[x,H-.14-h,0]],w,a,6)),put(q,ball(w,a,16),x,H-.14-h)]){c.position.z=t;c.scale.z=.42};
      }else if(r){ // すっきりした木の扉。細長いすりガラス
        X(.60,H-.03,D,.006,m,.306,H/2+.006);X(.095,H-.03,D,.006,m,b-.041,H/2+.006);for(const[y,h]of[[.14,.25],[H-.10,.17]])X(.13,h,D,.004,m,.665,y+.006);const a=glass(new PlaneGeometry(.13,H-.45),{opacity:.55,color:0xf4f8f6,roughness:.7});a.position.set(.665,(.265+H-.185)/2,.0);q.add(a);
      }else{ // 木のわく・ガラスの窓・下の板
        for(const x of[k/2+.006,b-k/2+.006])X(k,H-.03,D,.012,m,x,H/2+.006);const c=l.zip?l.T:wood(),z=b-k*2;for(const[y,h]of[[.11,.20],[.98,.13],[H-.085,.15]])X(z+.02,h,D*.96,.012,m,W/2,y+.006);X(z,.72,.018,.004,c,W/2,.56);if(l.zip){for(const[y,h]of[[.56,.58]]){for(const e of[-1,1]){X(.014,h,.014,.004,gold(),W/2+e*(z/2-.05),y,.016);X(z-.10,.014,.014,.004,gold(),W/2,y+e*h/2,.016)}}}else for(let i=-1;i<2;i++)X(.012,.70,.008,.002,mat('dark2',()=>({color:0x9a6230,roughness:.7})),W/2+i*.155,.56,.010,{ns:1});
        const gy=(1.045+H-.16)/2+.006,gh=H-.16-1.045;const a=glass(new PlaneGeometry(z,gh));a.position.set(W/2,gy,0);q.add(a);X(.026,gh+.02,.030,.006,m,W/2,gy);X(z+.02,.026,.030,.006,m,W/2,gy);
        if(cafe){ // リース
          const y=1.49,f=t+.020,K=1.28;for(const[rr,c,n,v]of[[.150,'#7f9c58',22,0],[.150,'#a3b878',18,.5],[.136,'#688a49',16,.2]])for(let i=0;i<n;i++){const u=(i+v)/n*2*PI;const e=put(q,ball(1,col(c,.7),8),W/2+cos(u)*rr*K,y+sin(u)*rr*K,f+(i%3)*.006,{r:[.3*sin(i*2),.3*cos(i*3),u+(i%2?.7:2.2)]});e.scale.set(.054,.022,.012)}
          put(q,(()=>{const o=new Mesh(new TorusGeometry(.143*K,.014,8,44),col('#9a7442',.8));return o})(),W/2,y,t+.008);for(const[u,c]of[[.6,'#f4efe0'],[1.0,'#d9785a'],[1.45,'#f4efe0'],[3.9,'#d9785a'],[4.4,'#f4efe0']])put(q,ball(.030,col(c,.7),12),W/2+cos(u)*.146*K,y+sin(u)*.146*K,f+.018);for(const e of[-1,1])put(q,pad(.10,.065,.035,col('#e6c98a',.8)),W/2+e*.045,y-.196,f+.016,{r:[0,0,e*.35]}),put(q,box(.022,.12,.010,.004,col('#e6c98a',.8)),W/2+e*.025,y-.262,f+.010,{r:[0,0,e*.25]})}
      }
      // とって
      const hx=b-.055,hy=s?1.05:1.0,hm=s?steel():r?iron():l.zip||sw?gold():brass();if(r||s){put(q,tube([[hx,hy-(s?.22:.0),t],[hx,hy-(s?.22:0),t+.05],[hx-(s?0:.12),hy+(s?.22:0),t+.05],[hx-(s?0:.12),hy+(s?.22:0),t+(s?0:.05)]],.011,hm,24));if(r)put(q,box(.035,.15,.010,.003,hm),hx,hy-.01,t+.003)}else if(sw){put(q,ball(.050,col('#e2495a',.3),20),hx,hy,t+.055);put(q,turn([[0,0],[.030,0,.004],[.014,.03]],hm,20),hx,hy,t,{r:[PI/2,0,0]})}else{put(q,turn([[0,0],[.032,0,.004],[.032,.008],[.012,.014],[.012,.036],[.034,.050,.014],[.030,.075,.012],[0,.080]],hm,26),hx,hy,t,{r:[PI/2,0,0]});put(q,box(.040,.14,.006,.002,hm),hx,hy-.02,t+.002)}
      g.userData.open=n=>{q.rotation.y=-1.45*n};return g},
    // ペンダントライト
    pendant(id){const l=kit(id),g=new Group,s=l.id==='studio',r=l.id==='real',sw=l.id==='sweets',L=.78,mt=s||r?iron():sw||l.zip?gold():brass(),b=bulbs();rose(g,mt);cord(g,[0,-.03,0],[0,-L,0],r||s?col('#2f2c29',.8):col('#8a6a48',.8));
      let m,Y=-L-.17;const dome=p=>turn(p,(l.zip?l.B:sw?col('#f3b3c0',.4):s?col('#33333c',.35):r?cloth(0xf3ece0):col('#a9bd92',.38)).clone(),56);
      if(r){m=dome([[.235,-L-.27],[.235,-L-.06],[.230,-L-.06],[.230,-L-.27],[.235,-L-.27]]);for(const e of[0,1,2])put(g,tube([[0,-L,0],[cos(e*2.1)*.12,-L-.03,sin(e*2.1)*.12],[cos(e*2.1)*.230,-L-.065,sin(e*2.1)*.230]],.004,mt,6),0,0,0,{t:.004})}
      else if(sw){ // さかさまのカップケーキ
        m=dome([[.245,-L-.30],[.235,-L-.22,.05],[.155,-L-.03,.04],[.03,-L,.01],[.02,-L-.01],[.145,-L-.045],[.225,-L-.22],[.238,-L-.30],[.245,-L-.30]]);for(let i=0;i<14;i++){const a=i/14*2*PI;put(g,ball(.052,white(),12),cos(a)*.222,-L-.295,sin(a)*.222).scale.y=.72}for(let i=0;i<26;i++){const a=i*2.4,d=.05+(i*7%10)*.019,R=.163+(d-.03)*.37;put(g,box(.034,.013,.013,.005,col(['#fff','#bfe6dc','#fbe3a8','#e2495a'][i%4],.5)),cos(a)*R,-L-d,sin(a)*R,{r:[0,-a+PI/2,i%2?.6:-.6],ns:1,t:.003})}put(g,ball(.045,col('#e2495a',.3),18),0,-L+.03,0)}
      else if(s){m=dome([[.095,-L-.36],[.095,-L,.012],[.0,-L],[.0,-L-.01],[.085,-L-.012],[.085,-L-.36],[.095,-L-.36]]);put(g,ring(.0955,.006,brass()),0,-L-.355,0);put(g,turn([[.0955,-L-.11],[.0975,-L-.105],[.0975,-L-.075],[.0955,-L-.07]],col('#8fc3e0',.35),48));Y=-L-.27}
      else{m=dome([[.255,-L-.24],[.235,-L-.17,.05],[.14,-L-.06,.05],[.045,-L-.035,.01],[.040,-L,.006],[0,-L],[0,-L-.04],[.13,-L-.075],[.225,-L-.18],[.245,-L-.24],[.255,-L-.24]]);put(g,ring(.251,.007,l.zip?gold():white()),0,-L-.24,0);put(g,turn([[0,0],[.046,0],[.046,.014],[0,.05]],mt,24),0,-L-.002,0);if(l.zip)for(let i=0;i<8;i++){const a=i*PI/4;put(g,ball(.018,mt,10),cos(a)*.251,-L-.262,sin(a)*.251)}}
      m.userData.live=true;m.material.side=DoubleSide;put(g,m);put(g,ball(s?.06:.052,b,20),0,Y,0,{ns:1,nl:1});lit(g,b,[[0,Y-.02,0]],-L-.36,{power:3,shades:s?[]:[m],r:1.1});rock(g,.008);return g},
    // シャンデリア
    chandelier(id){const l=kit(id),g=new Group,s=l.id==='studio',r=l.id==='real',sw=l.id==='sweets',cafe=!l.id,b=bulbs(),S=[];
      if(s){ // 光る輪を3つ
        rose(g,steel(),.10);for(const[R,y,x,z]of[[.50,-.62,0,0],[.35,-.84,.05,0],[.20,-1.04,-.03,.02]]){put(g,ring(R,.020,col('#33333c',.35),80),x,y+.012,z);put(g,ring(R,.015,b,80),x,y-.010,z,{ns:1,nl:1});for(let i=0;i<3;i++){const a=i*2.094+R*4;cord(g,[cos(a)*.05,-.03,sin(a)*.05],[x+cos(a)*R,y+.02,z+sin(a)*R],steel(),.0025)}S.push([x,y,z])}lit(g,b,S,-.95,{power:4.2,tint:0xffe3c4,r:1.2});rock(g,.006);return g}
      if(r){ // 真ちゅうの腕と、ガラスの玉
        const m=brass();rose(g,m);put(g,turn([[0,-.72],[.030,-.70,.01],[.030,-.60,.01],[.011,-.58],[.011,-.03],[0,-.03]],m,24));for(let i=0;i<6;i++){const a=i*PI/3+.26,h=i%2?-.56:-.68,R=i%2?.33:.46;put(g,tube([[0,-.64,0],[cos(a)*R*.5,(h-.64)/2,sin(a)*R*.5],[cos(a)*R,h,sin(a)*R]],.008,m,10));put(g,turn([[0,0],[.032,0,.004],[.032,.035],[0,.035]],m,20),cos(a)*R,h-.020,sin(a)*R);put(g,ball(.082,b,26),cos(a)*R,h-.095,sin(a)*R,{ns:1,nl:1});S.push([cos(a)*R,h-.095,sin(a)*R])}lit(g,b,S,-.95,{power:4.2,r:.62});rock(g,.006);return g}
      const m=cafe?mat('kd-rope',()=>({color:0xb98a52,roughness:.9})):gold(),N=cafe||sw?6:8,R=cafe?.44:.45,y=-.80;rose(g,cafe?brass():m,.085);
      // ろうそくの形の電球
      const candle=(a,R,h,c=white())=>{const x=cos(a)*R,z=sin(a)*R;put(g,turn([[0,0],[.045,0,.006],[.052,.018,.006],[.030,.022],[0,.022]],cafe?brass():m,22),x,h,z);put(g,turn([[0,0],[.021,0],[.021,.115,.006],[0,.115]],c,18),x,h+.020,z);put(g,turn([[0,0],[.011,.004],[.019,.026,.012],[.006,.062,.008],[0,.072]],b,16),x,h+.136,z,{ns:1,nl:1});S.push([x,h+.17,z])};
      if(cafe){ // 木の輪に、つる草をからめて
        const w=new Mesh(new TorusGeometry(R,.036,10,72),wood());w.rotation.x=PI/2;w.scale.z=.9;put(g,w,0,y,0);for(let i=0;i<4;i++){const a=i*PI/2+.785;cord(g,[0,-.34,0],[cos(a)*R,y+.02,sin(a)*R],m,.009);put(g,ball(.020,m,10),cos(a)*R,y+.036,sin(a)*R)}cord(g,[0,-.03,0],[0,-.36,0],m,.012);put(g,ball(.030,brass(),14),0,-.345,0);for(let i=0;i<N;i++)candle(i*PI/3+.26,R,y+.030);
        for(let i=0;i<64;i++){const a=i/64*2*PI+(i%3)*.03,k=i%4;const e=put(g,ball(1,col(['#7f9c58','#a3b878','#688a49','#8fae66'][k],.7),8),cos(a)*(R+(k-1.5)*.016),y-.030-(i%3)*.022,sin(a)*(R+(k-1.5)*.016),{r:[.4,-a,i%2?.9:-.9],ns:i%2});e.scale.set(.044,.013,.022)}}
      else{const A=sw?white():m;put(g,turn([[0,-1.02],[.022,-1.0,.01],[.050,-.95,.03],[.030,-.90,.02],[.075,-.84,.03],[.040,-.76,.02],[.020,-.68],[.050,-.60,.02],[.020,-.52],[.010,-.48],[.010,-.03],[0,-.03]],A,32));if(sw)put(g,ball(.050,col('#e2495a',.3),18),0,-1.045,0);
        for(let i=0;i<N;i++){const a=i/N*2*PI+.2,C=cos(a),Z=sin(a);put(g,tube([[C*.05,-.80,Z*.05],[C*.20,-.94,Z*.20],[C*.36,-.93,Z*.36],[C*R,-.83,Z*R],[C*(R+.005),-.775,Z*(R+.005)]],sw?.017:.011,sw&&i%2?col('#f3b3c0',.4):A,20));candle(a,R,-.785,sw?col(['#bfe6dc','#fbe3a8','#f7c3cd'][i%3],.5):white())}
        // ガラス玉（お菓子はキャンディ）の鎖
        const J=sw?['#f08ba0','#bfe6dc','#fbe3a8','#d9b8e8']:null,cr=mat('kd-crystal',()=>({color:0xe9f4fb,roughness:.05,metalness:.35,emissive:0x9fb6c8,emissiveIntensity:.25}));for(let i=0;i<N;i++){const a=i/N*2*PI+.2,e=(i+1)/N*2*PI+.2;for(let j=1;j<8;j++){const u=j/8,d=-.80-sin(u*PI)*.085,x=cos(a)*R*(1-u)+cos(e)*R*u,z=sin(a)*R*(1-u)+sin(e)*R*u;put(g,ball(j===4?.021:.013,J?col(J[(i+j)%4],.3):cr,8),x,d,z,{ns:1,t:.004})}put(g,turn([[0,-.075],[.017,-.045,.008],[.006,0],[0,.004]],J?col(J[i%4],.3):cr,8),cos(a)*R,-.825,sin(a)*R,{ns:1,t:.004});for(let j=1;j<7;j++){const u=j/7,w=R*(1-u)*.98+.02*u;put(g,ball(.0115,J?col(J[(i+j)%4],.3):cr,8),cos(a)*w,-.77+u*u*.33-sin(u*PI)*.05,sin(a)*w,{ns:1,t:.004})}}}
      lit(g,b,S,-.72,{power:4.2,r:.5});rock(g,.006);return g},
    // 吊るす植物
    planter(id){const l=kit(id),g=new Group,s=l.id==='studio',r=l.id==='real',sw=l.id==='sweets',cafe=!l.id,Y=-.98,rope=s?steel():l.zip?gold():col(r?'#d8c8a8':sw?'#fff6ea':'#d9c199',.95),pot=r?col('#d5d0c6',.8):s?col('#33333c',.45):l.zip?l.B:sw?col('#f7c3cd',.45):basket();
      rose(g,s?steel():l.zip||sw?gold():brass(),.05);put(g,ball(.022,rope,12),0,-.10,0);cord(g,[0,-.03,0],[0,-.10,0],rope,.006);
      put(g,turn([[0,Y],[.085,Y,.02],[.150,Y+.10,.05],[.158,Y+.19,.010],[.144,Y+.19,.006],[.132,Y+.13],[0,Y+.13]],pot,44));if(l.zip||sw)put(g,ring(.158,.010,l.zip?gold():white()),0,Y+.187,0);put(g,turn([[0,Y+.16],[.143,Y+.16]].reverse(),mat('soil2',()=>({color:0x4a3626,roughness:1,side:DoubleSide})),28),0,0,0,{ns:1,nl:1});
      const M=s?4:3;for(let i=0;i<M;i++){const a=i/M*2*PI+.5;if(s||l.zip)cord(g,[0,-.10,0],[cos(a)*.155,Y+.19,sin(a)*.155],rope,.004);else{const P=[[0,-.10,0],[cos(a)*.03,-.30,sin(a)*.03],[cos(a)*.155,Y+.20,sin(a)*.155],[cos(a)*.142,Y+.06,sin(a)*.142],[cos(a)*.03,Y-.02,sin(a)*.03]];put(g,tube(P,.0085,rope,28));put(g,ball(.019,rope,10),cos(a)*.05,-.36,sin(a)*.05)}}
      if(!s&&!l.zip){put(g,ball(.028,rope,12),0,Y-.03,0);for(let i=0;i<7;i++){const a=i*.9;cord(g,[0,Y-.04,0],[cos(a)*.022,Y-.17,sin(a)*.022],rope,.005)}}
      // 葉：鉢の上のこんもりと、ふちから下がるつる
      const G=(r?['#5f7d4b','#7d9560','#4f6c40']:['#86a058','#a3b878','#6f8f4c']).map(c=>mat('vine'+c,()=>({color:c,roughness:.6}))),leaf=(x,y,z,a,t,k,i)=>{const e=put(g,ball(1,G[i%3],8),x,y,z,{r:[t,-a,(i%2?.5:-.5)],ns:i%3>0,t:.005});e.scale.set(.050*k,.011,.034*k)};
      for(let i=0;i<46;i++){const a=i*2.4,k=Math.sqrt(i/46);leaf(cos(a)*.165*k,Y+.20+.13*(1-k*k)+(i%3)*.012,sin(a)*.165*k,a,.3*sin(i),1.05,i)}
      for(let v=0;v<9;v++){const a=v/9*2*PI+.2,n=[.40,.22,.50,.28,.36,.18,.46,.30,.24][v],C=cos(a),Z=sin(a),P=u=>{const o=.13+.085*Math.min(1,u*3.2)+.012*sin(u*9+v);return[C*o,Y+.19+.05*sin(Math.min(1,u*3.2)*PI)-n*u*u*.35-n*u*.65,Z*o]};put(g,tube([0,.15,.35,.6,.8,1].map(P),.004,G[2],16),0,0,0,{ns:1,t:.004});const q=Math.round(n*26);for(let i=1;i<=q;i++){const[x,y,z]=P(i/q);leaf(x+sin(i*2.3)*.020,y,z+cos(i*2.3)*.020,a+(i%2?.8:-.8),.5,.82-.25*i/q,i+v)}}
      if(!r)for(let i=0;i<(s?0:11);i++){const a=i*2.4+.5,k=.4+.6*((i*7)%10)/10,c=col(l.towel[i%3]==='#a9bd92'?'#fff6e0':l.towel[i%3],.7),x=cos(a)*.17*k,y=Y+.24+.11*(1-k*k),z=sin(a)*.17*k;for(let j=0;j<5;j++){const e=j*1.257;put(g,ball(.017,c,8),x+cos(e)*.020,y+.010,z+sin(e)*.020,{ns:1,t:.004}).scale.y=.6}put(g,ball(.011,col('#eebb48',.7),8),x,y+.018,z,{ns:1,t:.004})}
      rock(g,.014,.8);return g}
  }};
