// 1階の階段。2階（loft.js）へあがる。下が小さな棚と引き出しになっている「箱階段」で、天井まで届く
// 左（-x）がのぼり口で、右（+x）へあがっていく。奥（-z）を壁につける。色は、対になる家具（本棚）のテーマに合わせる
import {Group,Mesh,PlaneGeometry,TorusGeometry,MeshBasicMaterial} from 'three';
import {kits} from './kaden.js';
const {sin,cos,PI}=Math;
export const N=12,H=2.95,L=1.86,WD=.80,RUN=L/N,RISE=H/N,COL=3; // 段の数・高さ・長さ・はば・1段の奥行と高さ・棚1列の段の数
export const stairs=({put,box,turn,tube,ball,mat,col,tex,wood,basket,contact,cloth,look})=>{
  const{kit}=kits({mat,col,wood,look});
  return{
    steps(id){const l=kit(id),g=new Group,w=l.top,leg=l.leg,cr=l.id?l.T:col('#f6ead5',.7),bk=l.id?l.B:col('#ead9ba',.8),X=i=>-L/2+RUN*i,F=WD/2,C=L/(N/COL);
      g.add(contact(L,WD,false,.6));
      // 段：踏む板と、けこみ板
      for(let i=0;i<N;i++){const y=RISE*(i+1);put(g,box(RUN+.040,.042,WD+.02,.010,w),X(i+.5)-.006,y-.021,0);put(g,box(.022,RISE-.03,WD-.05,.003,cr),X(i)+.014,y-RISE/2-.018,0);
        // 棚の上の、段になっている所
        const e=i%COL;if(e)put(g,box(RUN,RISE*e,WD-.06,.003,cr),X(i+.5),y-.04-RISE*e/2,0)}
      // 柱と、奥の板・棚
      const top=j=>RISE*(j*COL+1)-.042;put(g,box(.034,.20,WD-.02,.006,w),-L/2+.017,.10,0);
      for(let j=0;j<4;j++){const h=top(j),x=-L/2+C*(j+.5);put(g,box(.036,h,WD-.02,.006,w),-L/2+C*(j+1)-(j===3?.018:0),h/2,0);put(g,box(C,h,.02,.003,bk),x,h/2,-F+.02);put(g,box(C,.05,WD-.04,.006,w),x,.025,0);if(j)put(g,box(C,.030,WD-.04,.006,w),x,h-.015,0)}
      const shelf=(j,y)=>put(g,box(C-.03,.030,WD-.05,.006,w),-L/2+C*(j+.5),y,0),
        drawer=(j,y,h,c=cr)=>{const x=-L/2+C*(j+.5);put(g,box(C-.050,h,WD-.08,.010,c),x,y+h/2,.012);put(g,turn([[0,0],[.022,0,.006],[.022,.016,.006],[0,.022]],l.grip,16),x,y+h/2,F-.028,{r:[PI/2,0,0]})};
      // 中身。下の列から：引き出し／かごと本／くま・植木と引き出し／花びんと本
      const book=(j,y,a,n,hh)=>{const CC=['#c9705f','#5f7ba6','#e3b65a','#7fa08a','#a86f86','#dc9c86'];let x=-L/2+C*j+a;for(let i=0;i<n;i++){const t=.026+(i*7%5)*.006,h=hh*(.82+(i*3%4)*.06);put(g,box(t,h,.19,.004,col(CC[(i*5+j)%6],.75)),x+t/2,y+h/2,.16);x+=t+.004}};
      drawer(0,.055,.140);
      drawer(1,.055,.20);drawer(1,.262,.20);shelf(1,.485);{const b=basket();put(g,box(.32,.20,.30,.03,b),-L/2+C*1.5,.605,.14);put(g,ball(.075,cloth('#e0998c'),14),-L/2+C*1.5-.07,.725,.16);put(g,ball(.07,cloth('#8fb3c9'),14),-L/2+C*1.5+.07,.72,.12)}
      drawer(2,.055,.24);shelf(2,.325);book(2,.34,.05,7,.30);put(g,ball(.055,cloth('#f0c766'),14),-L/2+C*2.5+.14,.395,.18);shelf(2,.79);
      {const x=-L/2+C*2.5,c=cloth('#c99a6a'),k=cloth('#f0dcbc'),d=col('#3a281e',.5),y=.805,o=(R,a,b,z,m=c,s=[1,1,1])=>put(g,ball(R,m,14),x+a,y+b,.15+z,{ns:1}).scale.set(...s);o(.095,0,.10,0,c,[1,1.05,.9]);o(.060,0,.10,.040,k,[1,1.05,.8]);o(.090,0,.255,.006);o(.040,0,.235,.078,k,[1,.8,.7]);o(.011,0,.248,.108,d);for(const e of[-1,1]){o(.034,e*.070,.326,0);o(.010,e*.034,.275,.086,d);o(.036,e*.104,.135,.024,c,[1,1.3,1]);o(.042,e*.064,.026,.074,c,[1,1,1.2])}}
      shelf(2,1.27);book(2,1.285,.08,8,.27);
      drawer(3,.055,.27);drawer(3,.332,.27);shelf(3,.62);{const x=-L/2+C*3.5;put(g,box(.30,.18,.28,.03,basket()),x,.735,.14);shelf(3,1.02);put(g,turn([[0,0],[.055,0,.01],[.085,.075,.03],[.040,.16,.02],[.050,.19,.01],[0,.18]],l.id?l.B:col('#8fb3c9',.3),26),x-.06,1.035,.16);for(let i=0;i<7;i++){const a=i*2.4,r=.045+(i%3)*.02,y=1.34+(i%4)*.028;put(g,tube([[x-.06,1.20,.16],[x-.06+cos(a)*r*.6,1.29,.16+sin(a)*r*.5],[x-.06+cos(a)*r,y,.16+sin(a)*r]],.0035,col('#7fae57',.7),5),0,0,0,{ns:1});put(g,ball(.021,col(['#f3a9b8','#fff3dd','#f0c766'][i%3],.7),10),x-.06+cos(a)*r,y,.16+sin(a)*r)}put(g,ball(.040,col('#e9bd62',.4),14),x+.13,1.075,.18);
        shelf(3,1.45);book(3,1.465,.06,9,.29);shelf(3,1.86);for(const e of[-1,1]){const q=put(g,turn([[0,0],[.060,0,.01],[.074,.11,.02],[.060,.135,.01],[.066,.16,.006],[0,.16]],cr,24),x+e*.10,1.875,.15);put(g,turn([[0,.16],[.070,.16,.006],[.064,.185,.008],[.016,.20],[0,.20]],w,20),x+e*.10,1.875,.15)}}
      // 手すり：のぼり口の近くから、天井の手前まで
      const px=i=>X(i+.5),P=[],R=.60;for(const i of[1,4,7])put(g,turn([[0,0],[.020,0,.004],[.020,.06,.006],[.014,.10,.01],[.022,.24,.04],[.014,.40,.02],[.018,R-.02],[0,R-.02]],cr,14),px(i),RISE*(i+1),F-.035);
      put(g,box(.072,RISE+R+.03,.072,.012,w),px(0),(RISE+R+.03)/2,F-.030);put(g,ball(.044,w,18),px(0),RISE+R+.062,F-.030);put(g,tube([[px(0),RISE+R,F-.032],[px(8.6),RISE*9.6+R-.05,F-.032]],.026,w,2));
      // 天井の穴のわくと、2階の灯り
      const hx=-L/2+L*.5,hw=L/2;for(const e of[-1,1])put(g,box(hw,.075,.060,.010,w),hx+hw/2,H-.040,e*(F-.030));put(g,box(.060,.075,WD,.010,w),hx+.030,H-.040,0);
      const gl=new MeshBasicMaterial({toneMapped:false,map:tex(64,16,(x,a,b)=>{const q=x.createLinearGradient(0,0,a,0);q.addColorStop(0,'#ffe9c4');q.addColorStop(1,'#d9a56b');x.fillStyle=q;x.fillRect(0,0,a,b)})}),p=new Mesh(new PlaneGeometry(hw-.05,WD-.10),gl);p.rotation.x=PI/2;p.position.set(hx+hw/2+.02,H-.012,0);p.userData.live=true;p.raycast=()=>{};g.add(p);g.userData.night=n=>gl.color.set(n>.9?'#ffdca0':n>0?'#f4dcbc':'#e9dcc6');
      g.userData.gate={x0:-L/2,run:RUN,rise:RISE,n:N};return g}}};
